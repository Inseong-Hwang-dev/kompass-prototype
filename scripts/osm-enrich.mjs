// osm-candidates.csv의 빈 suburb를 좌표로 역지오코딩해 채우고, 명백한 오탐을 제거한다.
import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const FILE = "data/osm-candidates.csv";
// 한식이 아닌데 섞여 들어온 명백한 오탐(중식 등)
const BLOCK = [
  "Hao Zi Wei Sichuan", "Taste Hunan", "Hong Kong Banjum", "Xu's Bibim",
  "Gu Sam Chinese-Korean Style BBQ", "Chunkytown", "Wagyu Fun", "466",
];

function parseCSV(text) {
  const rows = [];
  let f = "", rec = [], q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { rec.push(f); f = ""; }
    else if (c === "\n") { rec.push(f); rows.push(rec); rec = []; f = ""; }
    else if (c !== "\r") f += c;
  }
  if (f.length || rec.length) { rec.push(f); rows.push(rec); }
  return rows;
}
const quote = (s) => (/[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s);

async function reverse(lat, lng) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&lat=${lat}&lon=${lng}`;
  const res = await fetch(url, { headers: { "User-Agent": "kompass-map-data-pipeline" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  const a = j.address ?? {};
  return a.suburb || a.neighbourhood || a.city_district || a.town || a.city || a.municipality || "";
}

const rows = parseCSV(readFileSync(FILE, "utf8")).filter((r) => r.some((v) => v.trim() !== ""));
const header = rows[0];
const idx = Object.fromEntries(header.map((h, i) => [h.trim(), i]));
let geocoded = 0, dropped = 0, calls = 0;
const out = [header.map(quote).join(",")];

for (let r = 1; r < rows.length; r++) {
  const row = rows[r];
  const name = row[idx.name];
  if (BLOCK.includes(name)) { dropped++; continue; }
  if (!row[idx.suburb] && row[idx.lat] && row[idx.lng]) {
    try {
      if (calls > 0) await sleep(1100);
      const sub = await reverse(row[idx.lat], row[idx.lng]);
      calls++;
      if (sub) { row[idx.suburb] = sub; geocoded++; }
      if (!row[idx.address] && sub) row[idx.address] = `${sub} VIC`;
    } catch (e) { console.error(`  reverse 실패 ${name}: ${e.message}`); }
  }
  out.push(row.map((v) => quote(v ?? "")).join(","));
}

writeFileSync(FILE, out.join("\n") + "\n");
console.log(`완료: 서버브 ${geocoded}건 보강, 오탐 ${dropped}건 제거 → ${FILE}`);
