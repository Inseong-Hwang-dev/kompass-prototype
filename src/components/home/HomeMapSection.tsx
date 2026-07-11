"use client";

import { useState } from "react";
import Link from "next/link";
import { Hand } from "lucide-react";
import MapView from "@/components/map/MapView";
import { BUSINESSES } from "@/data/businesses";

export default function HomeMapSection() {
  const [active, setActive] = useState(false);

  return (
    <section className="px-4 pb-6">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-base font-bold text-ink">View on map</h2>
        <Link href="/explore" className="text-xs font-medium text-muted">
          Filter search
        </Link>
      </div>
      <div className="relative h-[70vh] overflow-hidden rounded-2xl shadow-sm ring-1 ring-line">
        <MapView
          key={active ? "active" : "inactive"}
          businesses={BUSINESSES}
          interactive={active}
          autoFit
          showLocateButton={active}
        />
        {!active && (
          <button
            onClick={() => setActive(true)}
            aria-label="Activate map"
            className="absolute inset-0 flex items-center justify-center bg-ink/5"
          >
            <span className="flex items-center gap-2 rounded-full bg-ink/90 px-4 py-2.5 text-sm font-bold text-white shadow-lg">
              <Hand size={16} /> Tap to move the map
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
