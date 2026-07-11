// 마스터 CSV(Google Sheets export) → 검증 → 지오코딩 → data/businesses.generated.json
//
// 사용:
//   node scripts/build-data.mjs                       # data/businesses.template.csv
//   CSV_PATH=data/x.csv node scripts/build-data.mjs   # 로컬 CSV
//   SHEET_CSV_URL=https://… node scripts/build-data.mjs  # 게시된 시트 CSV
//
// 검증 실패 시 비정상 종료(코드 1) → CI에서 PR 생성이 차단된다.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { dirname } from "node:path";

const OUT = "src/data/businesses.generated.json";
const VALID_CATEGORIES = [
  "food", "cafe", "mart", "bakery", "dessert", "education", "kpop", "beauty",
];
const GROUP = {
  food: "food", cafe: "food", bakery: "food", dessert: "food",
  mart: "retail", education: "education", kpop: "education", beauty: "service",
};

// --- CSV 파서 (따옴표·콤마·개행 처리) -------------------------------------
function parseCSV(text) {
  const rows = [];
  let field = "", record = [], inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { record.push(field); field = ""; }
    else if (c === "\n") { record.push(field); rows.push(record); record = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field.length || record.length) { record.push(field); rows.push(record); }
  return rows;
}

function toObjects(rows) {
  const header = rows[0].map((h) => h.trim());
  return rows.slice(1)
    .filter((r) => r.some((v) => v.trim() !== ""))
    .map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] ?? "").trim()])));
}

// --- 필드 헬퍼 -------------------------------------------------------------
const list = (s) => (s ? s.split(",").map((x) => x.trim()).filter(Boolean) : undefined);
const semi = (s) => (s ? s.split(";").map((x) => x.trim()).filter(Boolean) : []);

function slugify(name) {
  return name.toLowerCase().trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}

function buildDetail(group, row) {
  if (group === "food") {
    const d = { kind: "food" };
    const menu = semi(row.signatureMenu).map((p) => {
      const [name, price] = p.split("|").map((x) => x.trim());
      return price ? { name, price } : { name };
    });
    if (menu.length) d.signatureMenu = menu;
    if (row.spiceLevel !== "") d.spiceLevel = Number(row.spiceLevel);
    const dietary = list(row.dietary);
    if (dietary) d.dietary = dietary;
    if (row.priceBand) d.priceBand = row.priceBand;
    return Object.keys(d).length > 1 ? d : undefined;
  }
  if (group === "service") {
    const d = { kind: "service" };
    const services = list(row.servicesOffered);
    if (services) d.servicesOffered = services;
    if (row.booking) {
      const [type, value, label] = row.booking.split("|").map((x) => x.trim());
      if (type && value) d.booking = label ? { type, value, label } : { type, value };
    }
    return Object.keys(d).length > 1 ? d : undefined;
  }
  if (group === "education") {
    const d = { kind: "education" };
    const classes = semi(row.classes).map((p) => {
      const [name, schedule, ageGroup] = p.split("|").map((x) => x?.trim());
      const c = { name };
      if (schedule) c.schedule = schedule;
      if (ageGroup) c.ageGroup = ageGroup;
      return c;
    });
    if (classes.length) d.classes = classes;
    return Object.keys(d).length > 1 ? d : undefined;
  }
  return undefined; // retail
}

// --- 지오코딩 (lat/lng 없는 행만) -----------------------------------------
async function geocode(address) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(address)}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "kompass-map-data-pipeline (data refresh)" },
  });
  if (!res.ok) throw new Error(`geocode HTTP ${res.status}`);
  const data = await res.json();
  if (!data[0]) throw new Error("주소를 좌표로 변환하지 못함");
  return { lat: Number(data[0].lat), lng: Number(data[0].lon) };
}

// --- 메인 -----------------------------------------------------------------
async function main() {
  const csv = process.env.SHEET_CSV_URL
    ? await (await fetch(process.env.SHEET_CSV_URL)).text()
    : readFileSync(process.env.CSV_PATH ?? "data/businesses.template.csv", "utf8");

  const rows = toObjects(parseCSV(csv));
  const errors = [];
  const seen = new Map();
  const idSeen = new Map(); // 슬러그 충돌 방지
  const out = [];
  let geocoded = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const where = `행 ${i + 2} (${row.name || "이름없음"})`;

    if ((row.status || "").trim() === "폐업") continue; // 폐업 제외

    const hasCoords = row.lat && row.lng && !Number.isNaN(Number(row.lat)) && !Number.isNaN(Number(row.lng));
    if (!row.name) errors.push(`${where}: name 누락`);
    if (!VALID_CATEGORIES.includes(row.category))
      errors.push(`${where}: category 허용값 아님 → "${row.category}"`);
    if (!row.suburb) errors.push(`${where}: suburb 누락`);
    // 주소는 좌표가 없을 때만 필수(좌표가 있으면 지오코딩 불필요)
    if (!row.address && !hasCoords) errors.push(`${where}: address 누락(좌표도 없음)`);
    if (row.spiceLevel !== "" && row.spiceLevel !== undefined) {
      const n = Number(row.spiceLevel);
      if (!Number.isInteger(n) || n < 0 || n > 3)
        errors.push(`${where}: spiceLevel은 0–3 정수 → "${row.spiceLevel}"`);
    }

    // 중복 키: 정규화 상호 + 서버브
    const key = `${slugify(row.name)}@${slugify(row.suburb)}`;
    if (seen.has(key)) errors.push(`${where}: 중복 (행 ${seen.get(key)}과 동일)`);
    else seen.set(key, i + 2);

    if (errors.length) continue; // 에러 행은 좌표 처리 생략

    // 좌표
    let lat = Number(row.lat), lng = Number(row.lng);
    if (!row.lat || !row.lng || Number.isNaN(lat) || Number.isNaN(lng)) {
      try {
        if (geocoded > 0) await sleep(1100); // Nominatim 1 req/s
        ({ lat, lng } = await geocode(row.address));
        geocoded++;
        console.log(`  지오코딩: ${row.name} → ${lat}, ${lng}`);
      } catch (e) {
        errors.push(`${where}: 지오코딩 실패 — ${e.message}`);
        continue;
      }
    }

    const group = GROUP[row.category];
    let id = slugify(row.name);
    if (idSeen.has(id)) { const n = idSeen.get(id) + 1; idSeen.set(id, n); id = `${id}-${n}`; }
    else idSeen.set(id, 1);
    const business = {
      id,
      name: row.name,
      category: row.category,
      suburb: row.suburb,
      address: row.address,
      latitude: lat,
      longitude: lng,
      phone: row.phone || undefined,
      website: row.website || undefined,
      instagram: row.instagram || undefined,
      description: row.description || "",
      images: [],
      rating: row.rating ? Number(row.rating) : undefined,
      reviewCount: row.reviewCount ? Number(row.reviewCount) : undefined,
      isOpen: true,
      tags: list(row.tags),
      languagesSpoken: list(row.languagesSpoken),
      detail: buildDetail(group, row),
      source: row.source || undefined,
    };
    // undefined 키 제거
    out.push(JSON.parse(JSON.stringify(business)));
  }

  if (errors.length) {
    console.error(`\n❌ 검증 실패 (${errors.length}건):`);
    for (const e of errors) console.error("  - " + e);
    process.exit(1);
  }

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`\n✅ ${out.length}곳 → ${OUT} (지오코딩 ${geocoded}건)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
