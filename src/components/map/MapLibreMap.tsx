"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass, LocateFixed, Loader2 } from "lucide-react";
import type { Business } from "@/types/business";
import { getCategory } from "@/data/categories";
import { directionsUrl } from "@/lib/utils";

// 표준 베이스맵 스타일 — OpenFreeMap "liberty" (구글 지도 느낌: 도로·거리·POI 라벨 포함, API 키 불필요).
// 그 위에 한인 업장 아이콘만 얹는다.
const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

const MELBOURNE: [number, number] = [144.9631, -37.8136];
// 호주 본토 + 태즈메이니아로 이동 제한 [[서,남],[동,북]]
const AU_BOUNDS: [[number, number], [number, number]] = [[110, -45], [156, -9]];

export interface MapViewProps {
  businesses: Business[];
  selectedId?: string | null;
  onSelectAction?: (id: string | null) => void;
  defaultCenter?: { lat: number; lng: number };
  defaultZoom?: number;
  className?: string;
  interactive?: boolean;
  autoFit?: boolean;
  showLocateButton?: boolean;
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// 업장 카테고리 아이콘 (지도 위 마커). icon-anchor: bottom.
const SH = `<ellipse cx='23' cy='45' rx='13' ry='3' fill='#000' opacity='0.12'/>`;
const wrap = (body: string) =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='46' height='48' viewBox='0 0 46 48'>${SH}${body}</svg>`;
const ICONS: Record<string, string> = {
  food: wrap(
    `<rect x='8' y='40' width='30' height='3' rx='1' fill='#cdbca0'/><rect x='12' y='27' width='3.5' height='14' fill='#b56a3a'/><rect x='30.5' y='27' width='3.5' height='14' fill='#b56a3a'/><rect x='15' y='28' width='16' height='13' fill='#f6ecd6'/><rect x='20' y='32' width='6' height='9' fill='#a8472f'/><line x1='23' y1='32' x2='23' y2='41' stroke='#7d3422' stroke-width='0.6'/><path d='M6 28 Q10 18 23 17 Q36 18 40 28 Q34 25 23 25 Q12 25 6 28 Z' fill='#46566a'/><path d='M9 21 Q23 18 37 21' stroke='#5a6a7e' stroke-width='1.4' fill='none'/><rect x='18.5' y='27' width='9' height='3.4' rx='0.6' fill='#3a2c25'/><circle cx='38' cy='31' r='2.4' fill='#d24b3a'/><rect x='37.4' y='28.4' width='1.2' height='1.6' fill='#caa24a'/>`
  ),
  cafe: wrap(
    `<ellipse cx='23' cy='42' rx='11' ry='2.4' fill='#e7d9bf'/><path d='M14 24 h18 l-2.2 16 q-0.5 3.5 -4 3.5 h-5.6 q-3.5 0 -4 -3.5 z' fill='#ffffff' stroke='#9a6b46' stroke-width='1.4'/><rect x='14.4' y='30' width='17.2' height='6' fill='#c98a52'/><rect x='14.4' y='30' width='17.2' height='6' fill='none' stroke='#9a6b46' stroke-width='0.6'/><rect x='12.5' y='20.5' width='21' height='4' rx='1.5' fill='#5b4636'/><rect x='20' y='17.5' width='6' height='3.5' rx='1' fill='#5b4636'/><path d='M19 11 q2 3 0 6 M27 11 q2 3 0 6' fill='none' stroke='#cfd8d6' stroke-width='1.8' stroke-linecap='round'/><path d='M23 32.6 q-1.2 -1.5 -2.4 -0.2 q-1 1.1 2.4 3 q3.4 -1.9 2.4 -3 q-1.2 -1.3 -2.4 0.2 z' fill='#e0653a'/>`
  ),
  mart: wrap(
    `<rect x='10' y='26' width='26' height='16' fill='#f6ecd6' stroke='#d6b878' stroke-width='0.8'/><rect x='13' y='30' width='9' height='9' fill='#bfe0ef' stroke='#9bc4d6' stroke-width='0.6'/><g fill='#e0653a'><circle cx='15.5' cy='33' r='1.2'/><circle cx='19' cy='33' r='1.2'/></g><rect x='25' y='30' width='7' height='12' fill='#9a6b46'/><circle cx='30.5' cy='36' r='0.7' fill='#e8d9b6'/><path d='M7 19 h32 l-1.5 6 h-29 z' fill='#d8533f'/><g fill='#fbe9d0'><rect x='12' y='19' width='4' height='6'/><rect x='22' y='19' width='4' height='6'/><rect x='32' y='19' width='4' height='6'/></g>`
  ),
  bakery: wrap(
    `<path d='M9 30 q14 -6 28 0 l-2.6 11 q-11 4 -22.8 0 z' fill='#cf9a52' stroke='#a8762f' stroke-width='0.9'/><path d='M11 34.5 q12 -5 24 0 M12.5 39 q10.5 -4 21 0' stroke='#a8762f' stroke-width='0.6' fill='none' opacity='0.6'/><ellipse cx='17' cy='28.5' rx='5.2' ry='3.7' fill='#e7b873' stroke='#c2842f' stroke-width='0.7'/><ellipse cx='28' cy='27.5' rx='5.6' ry='3.9' fill='#dfa861' stroke='#c2842f' stroke-width='0.7'/><path d='M14.5 28 l2 -1 M16.5 29 l2 -1 M25.5 27 l2 -1 M27.5 28 l2 -1' stroke='#9c6322' stroke-width='0.7' stroke-linecap='round'/>`
  ),
  dessert: wrap(
    `<path d='M12 32 q11 7 22 0 l-1.4 7 q-9.6 4 -19.2 0 z' fill='#f3f7f8' stroke='#bcd0d6' stroke-width='0.8'/><ellipse cx='23' cy='32' rx='11' ry='3.6' fill='#eaf2f4'/><path d='M14 32 Q23 15 32 32 Z' fill='#ffffff' stroke='#dfeaee' stroke-width='0.8'/><g fill='#7a2f3a'><circle cx='20' cy='25' r='1.5'/><circle cx='24' cy='23' r='1.5'/><circle cx='26.5' cy='27' r='1.5'/><circle cx='22' cy='28.5' r='1.4'/></g><circle cx='23' cy='18' r='2.4' fill='#d83a4f'/><path d='M23 16 q2 -3 4 -3' stroke='#5a8a3a' stroke-width='1' fill='none'/><rect x='32.5' y='25' width='1.6' height='12' rx='0.8' transform='rotate(18 32.5 25)' fill='#c9ccd0'/>`
  ),
  education: wrap(
    `<rect x='11' y='34' width='24' height='5' rx='1' fill='#d8533f'/><rect x='13' y='29' width='22' height='5' rx='1' fill='#5b8fd0'/><rect x='12' y='24' width='23' height='5' rx='1' fill='#e0a93f'/><path d='M14 19 L23 15 L32 19 L23 23 Z' fill='#2e3440'/><path d='M17 20.3 v3 q6 2.5 12 0 v-3' fill='#3b4350'/><circle cx='23' cy='19' r='1' fill='#e6c25a'/><path d='M23 19 q6 1 6 4.5' stroke='#e0a93f' stroke-width='0.8' fill='none'/><circle cx='29' cy='24' r='1.3' fill='#e0a93f'/>`
  ),
  kpop: wrap(
    `<ellipse cx='23' cy='43' rx='6' ry='1.8' fill='#9aa0a6'/><rect x='22' y='27' width='2' height='16' fill='#6b7178'/><circle cx='23' cy='23' r='6.2' fill='#8b5cf6'/><path d='M18.5 23 a4.5 4.5 0 0 1 9 0 z' fill='#b9a3f0'/><g stroke='#5b3fb0' stroke-width='0.5'><line x1='19' y1='21.5' x2='27' y2='21.5'/><line x1='19' y1='23.5' x2='27' y2='23.5'/></g><path d='M32 14 l1 2.6 2.6 1 -2.6 1 -1 2.6 -1 -2.6 -2.6 -1 2.6 -1 z' fill='#f0c64a'/><path d='M13 17 l0.7 1.8 1.8 0.7 -1.8 0.7 -0.7 1.8 -0.7 -1.8 -1.8 -0.7 1.8 -0.7 z' fill='#e0653a'/>`
  ),
  beauty: wrap(
    `<rect x='20' y='30' width='4' height='13' rx='2' fill='#d6478a'/><circle cx='22' cy='21' r='10' fill='#d6478a'/><circle cx='22' cy='21' r='7.4' fill='#fbe1ec'/><path d='M18 18 a5 5 0 0 1 7 -1' stroke='#ffffff' stroke-width='1.6' fill='none' opacity='0.85'/><rect x='31' y='33' width='4' height='8' rx='1' fill='#caa24a'/><path d='M31 33 h4 l-1 -4 q-1 -1.4 -2 0 z' fill='#d83a6a'/><path d='M33 19 l0.8 2 2 0.8 -2 0.8 -0.8 2 -0.8 -2 -2 -0.8 2 -0.8 z' fill='#f0a6c4'/>`
  ),
};

function loadImg(map: maplibregl.Map, id: string, svg: string, pixelRatio = 2): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image(); // SVG 본래 width/height 비율 유지
    img.onload = () => {
      if (!map.hasImage(id)) map.addImage(id, img, { pixelRatio });
      resolve();
    };
    img.onerror = () => resolve();
    img.src = "data:image/svg+xml," + encodeURIComponent(svg);
  });
}

function popupHTML(p: Record<string, unknown>): string {
  const cat = String(p.shortLabel ?? "");
  const color = String(p.color ?? "#e8744a");
  const rating = p.rating ? `<span style="color:#b8362a;font-weight:600">★ ${p.rating}</span> · ` : "";
  return `<div style="min-width:170px">
    <div style="font-size:11px;color:${color};font-weight:700">${esc(cat)}</div>
    <div style="font-weight:700;font-size:14px;margin:2px 0;color:#2b2622">${esc(String(p.name ?? ""))}</div>
    <div style="font-size:12px;color:#8d8378">${rating}${esc(String(p.suburb ?? ""))}</div>
    <div style="display:flex;gap:6px;margin-top:8px">
      <a href="/business/${esc(String(p.id ?? ""))}" style="flex:1;text-align:center;background:#b8362a;color:#fff;border-radius:8px;padding:6px;font-size:12px;font-weight:600;text-decoration:none">Details</a>
      <a href="${esc(String(p.dir ?? ""))}" target="_blank" rel="noreferrer" style="flex:1;text-align:center;background:#fff;color:#2b2622;border:1px solid #ece4dd;border-radius:8px;padding:6px;font-size:12px;font-weight:600;text-decoration:none">Directions</a>
    </div>
  </div>`;
}

function toFeatureCollection(businesses: Business[]): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: businesses.map((b) => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [b.longitude, b.latitude] },
      properties: {
        id: b.id,
        name: b.name,
        suburb: b.suburb,
        category: b.category,
        shortLabel: getCategory(b.category).shortLabel,
        color: getCategory(b.category).color,
        rating: b.rating ?? "",
        dir: directionsUrl(b),
      },
    })),
  };
}

export default function MapLibreMap({
  businesses,
  onSelectAction,
  defaultCenter,
  defaultZoom = 13,
  className,
  interactive = true,
  autoFit = true,
  showLocateButton = false,
}: MapViewProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const loadedRef = useRef(false);
  const bizRef = useRef(businesses);
  const onSelectRef = useRef(onSelectAction);
  const [locating, setLocating] = useState(false);
  const [bearing, setBearing] = useState(0);
  useEffect(() => {
    onSelectRef.current = onSelectAction;
  }, [onSelectAction]);

  const pushData = useCallback(() => {
    const map = mapRef.current;
    if (!map || !loadedRef.current) return;
    const data = toFeatureCollection(bizRef.current);
    (map.getSource("biz") as maplibregl.GeoJSONSource | undefined)?.setData(data);
    popupRef.current?.remove();
    popupRef.current = null;
    onSelectRef.current?.(null);
    if (bizRef.current.length === 1) {
      const b = bizRef.current[0];
      map.setCenter([b.longitude, b.latitude]);
      map.setZoom(defaultZoom);
    } else if (autoFit && bizRef.current.length > 1) {
      const bounds = new maplibregl.LngLatBounds();
      bizRef.current.forEach((b) => bounds.extend([b.longitude, b.latitude]));
      map.fitBounds(bounds, { padding: 48, maxZoom: 15, animate: false });
    }
  }, [autoFit, defaultZoom]);

  useEffect(() => {
    if (!elRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: elRef.current,
      style: MAP_STYLE_URL,
      center: defaultCenter ? [defaultCenter.lng, defaultCenter.lat] : MELBOURNE,
      zoom: defaultZoom,
      minZoom: 4,
      maxBounds: AU_BOUNDS,
      interactive,
      attributionControl: false,
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
    if (interactive) {
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    }

    const syncBearing = () => setBearing(map.getBearing());
    map.on("rotate", syncBearing);
    map.on("rotateend", syncBearing);

    map.on("load", async () => {
      await Promise.all(Object.entries(ICONS).map(([k, svg]) => loadImg(map, `ic-${k}`, svg)));

      map.addSource("biz", {
        type: "geojson",
        data: toFeatureCollection(bizRef.current),
        cluster: true,
        clusterRadius: 50,
        clusterMaxZoom: 14,
      });
      map.addLayer({
        id: "clusters",
        type: "circle",
        source: "biz",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": "#2f9e92",
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 3,
          "circle-radius": ["step", ["get", "point_count"], 15, 10, 20, 30, 26],
        },
      });
      map.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "biz",
        filter: ["has", "point_count"],
        layout: {
          "text-field": ["get", "point_count_abbreviated"],
          "text-font": ["Noto Sans Bold"],
          "text-size": 12,
        },
        paint: { "text-color": "#f4ecd8" },
      });
      // 업장 = 카테고리별 아이콘
      map.addLayer({
        id: "biz-icons",
        type: "symbol",
        source: "biz",
        filter: ["!", ["has", "point_count"]],
        layout: {
          "icon-image": ["concat", "ic-", ["get", "category"]],
          // z13 이하로는 1.1로 고정(더 안 작아짐) → z19까지 커짐
          "icon-size": ["interpolate", ["linear"], ["zoom"], 13, 1.1, 16, 1.6, 19, 2.0],
          "icon-anchor": "bottom",
          "icon-allow-overlap": true,
          // 업장 이름 라벨 (아이콘 아래, 겹치면 자동 숨김)
          "text-field": ["get", "name"],
          "text-font": ["Noto Sans Bold"],
          "text-size": ["interpolate", ["linear"], ["zoom"], 13, 11, 18, 13],
          "text-anchor": "top",
          "text-offset": [0, 0.4],
          "text-optional": true,
          "text-max-width": 8,
        },
        paint: {
          "text-color": "#3a352c",
          "text-halo-color": "#f7f1e0",
          "text-halo-width": 1.6,
        },
      });

      map.on("click", "clusters", (e) => {
        const f = map.queryRenderedFeatures(e.point, { layers: ["clusters"] })[0];
        const clusterId = f.properties?.cluster_id;
        const src = map.getSource("biz") as maplibregl.GeoJSONSource;
        src.getClusterExpansionZoom(clusterId).then((zoom) => {
          map.easeTo({ center: (f.geometry as GeoJSON.Point).coordinates as [number, number], zoom });
        });
      });
      const openPopup = (e: maplibregl.MapLayerMouseEvent) => {
        const f = e.features?.[0];
        if (!f) return;
        const p = f.properties as Record<string, unknown>;
        onSelectRef.current?.(String(p.id));
        popupRef.current?.remove();
        const popup = new maplibregl.Popup({
          offset: 14,
          closeButton: true,
          closeOnClick: false,
        })
          .setLngLat((f.geometry as GeoJSON.Point).coordinates as [number, number])
          .setHTML(popupHTML(p))
          .addTo(map);
        popup.on("close", () => {
          if (popupRef.current === popup) popupRef.current = null;
          onSelectRef.current?.(null);
        });
        popupRef.current = popup;
      };
      map.on("click", "biz-icons", openPopup);
      ["biz-icons", "clusters"].forEach((layer) => {
        map.on("mouseenter", layer, () => (map.getCanvas().style.cursor = "pointer"));
        map.on("mouseleave", layer, () => (map.getCanvas().style.cursor = ""));
      });

      loadedRef.current = true;
      pushData();
    });

    mapRef.current = map;
    return () => {
      popupRef.current?.remove();
      popupRef.current = null;
      map.off("rotate", syncBearing);
      map.off("rotateend", syncBearing);
      map.remove();
      mapRef.current = null;
      loadedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bizRef.current = businesses;
    pushData();
  }, [businesses, pushData]);

  const locate = () => {
    const map = mapRef.current;
    if (!map || !navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        map.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 14 });
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 5000 }
    );
  };

  const resetNorth = () => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ bearing: 0, pitch: 0, duration: 450 });
    setBearing(0);
  };

  const isRotated = Math.abs(bearing) > 1;

  return (
    <div className={`relative h-full w-full ${className ?? ""}`}>
      <div ref={elRef} className="h-full w-full" />
      {interactive && isRotated && (
        <button
          type="button"
          onClick={resetNorth}
          aria-label="Reset map to north"
          className="absolute left-3 top-3 z-[11] flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface/95 px-3 text-xs font-black text-ink shadow-md backdrop-blur transition-colors hover:text-brand"
        >
          <Compass
            size={16}
            className="text-brand"
            style={{ transform: `rotate(${-bearing}deg)` }}
          />
          N
        </button>
      )}
      {showLocateButton && interactive && (
        <button
          type="button"
          onClick={locate}
          aria-label="Go to current location"
          className="absolute bottom-3 left-3 z-[11] flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface/95 text-ink shadow-md backdrop-blur transition-colors hover:text-brand"
        >
          {locating ? <Loader2 size={16} className="animate-spin" /> : <LocateFixed size={16} />}
        </button>
      )}
    </div>
  );
}
