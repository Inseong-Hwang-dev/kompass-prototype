"use client";

import { useState } from "react";
import MapView from "@/components/map/MapView";
import type { Business } from "@/types/business";

export default function LocationMap({ business }: { business: Business }) {
  const [selectedId, setSelectedId] = useState<string | null>(business.id);

  return (
    <MapView
      businesses={[business]}
      selectedId={selectedId}
      onSelectAction={setSelectedId}
      defaultCenter={{ lat: business.latitude, lng: business.longitude }}
      defaultZoom={15}
      autoFit={false}
    />
  );
}
