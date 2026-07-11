"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Map as MapIcon, List, SearchX } from "lucide-react";
import FilterBar from "./FilterBar";
import BusinessCard from "@/components/common/BusinessCard";
import MapView from "@/components/map/MapView";
import { BUSINESSES } from "@/data/businesses";
import { DEFAULT_FILTERS } from "@/types/filters";
import type { ExploreFilters } from "@/types/filters";
import type { CategoryId } from "@/types/business";
import { filterBusinesses } from "@/lib/filterBusinesses";
import { cn } from "@/lib/utils";

const ALL_SUBURBS = Array.from(new Set(BUSINESSES.map((b) => b.suburb))).sort();

export default function ExploreClient() {
  const params = useSearchParams();
  const initialCategory = params.get("category") as CategoryId | null;

  const [filters, setFilters] = useState<ExploreFilters>({
    ...DEFAULT_FILTERS,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [view, setView] = useState<"list" | "map">("list");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = useMemo(() => filterBusinesses(BUSINESSES, filters), [filters]);

  const onChange = (next: Partial<ExploreFilters>) =>
    setFilters((prev) => ({ ...prev, ...next }));

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col">
      <FilterBar
        filters={filters}
        suburbs={ALL_SUBURBS}
        resultCount={results.length}
        onChange={onChange}
      />

      <div className="relative min-h-0 flex-1">
        {/* List view */}
        {view === "list" &&
          (results.length === 0 ? (
            <EmptyState onReset={() => setFilters(DEFAULT_FILTERS)} />
          ) : (
            <div className="h-full overflow-y-auto px-4 pb-24 pt-3">
              <div className="flex flex-col gap-2.5">
                {results.map((b) => (
                  <BusinessCard key={b.id} business={b} />
                ))}
              </div>
            </div>
          ))}

        {/* Map view */}
        {view === "map" && (
          <div className="absolute inset-0">
            <MapView
              businesses={results}
              selectedId={selectedId}
              onSelectAction={setSelectedId}
              showLocateButton
            />
          </div>
        )}

        {/* Floating list/map toggle */}
        <button
          onClick={() => setView((v) => (v === "list" ? "map" : "list"))}
          className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-xl transition-transform active:scale-95"
        >
          {view === "list" ? (
            <>
              <MapIcon size={17} /> Map view
            </>
          ) : (
            <>
              <List size={17} /> List view
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-8 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft text-brand">
        <SearchX size={28} />
      </span>
      <p className="text-sm font-semibold text-ink">No results found</p>
      <p className="text-xs text-muted">
        Try a different category or suburb.
      </p>
      <button
        onClick={onReset}
        className={cn(
          "mt-1 rounded-full bg-brand px-4 py-2 text-xs font-bold text-white"
        )}
      >
        Reset filters
      </button>
    </div>
  );
}
