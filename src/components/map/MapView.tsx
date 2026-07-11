"use client";

import dynamic from "next/dynamic";
import type { MapViewProps } from "./MapLibreMap";

// MapLibre는 window가 필요하므로 SSR 비활성 동적 로드.
const MapLibreMap = dynamic(() => import("./MapLibreMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#e8d9b6] text-sm text-muted">
      Loading map…
    </div>
  ),
});

export default function MapView(props: MapViewProps) {
  return <MapLibreMap {...props} />;
}
