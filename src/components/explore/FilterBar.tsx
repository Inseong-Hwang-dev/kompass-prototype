"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SORT_OPTIONS } from "@/types/filters";
import type { ExploreFilters, SortOption } from "@/types/filters";
import type { CategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  filters: ExploreFilters;
  suburbs: string[];
  resultCount: number;
  onChange: (next: Partial<ExploreFilters>) => void;
}

export default function FilterBar({ filters, suburbs, resultCount, onChange }: FilterBarProps) {
  // 단일 선택: 같은 칩을 다시 누르면 해제, 다른 칩을 누르면 교체
  const selectCategory = (id: CategoryId) => {
    onChange({ categories: filters.categories[0] === id ? [] : [id] });
  };

  return (
    <div className="border-b border-line bg-paper/95 backdrop-blur">
      {/* Search */}
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2 rounded-2xl bg-surface px-3.5 py-2.5 shadow-sm ring-1 ring-line">
          <Search size={18} className="text-muted" />
          <input
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Search businesses, menu, suburb"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
          {filters.query && (
            <button onClick={() => onChange({ query: "" })} aria-label="Clear search">
              <X size={16} className="text-muted" />
            </button>
          )}
        </div>
      </div>

      {/* Category chips */}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-4">
        <button
          onClick={() => onChange({ categories: [] })}
          className={cn(
            "shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
            filters.categories.length === 0
              ? "border-transparent bg-ink text-white"
              : "border-line bg-surface text-ink"
          )}
        >
          All
        </button>
        {CATEGORIES.map((category) => {
          const active = filters.categories[0] === category.id;
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => selectCategory(category.id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                active
                  ? "border-transparent text-white"
                  : "border-line bg-surface text-ink"
              )}
              style={active ? { background: category.color } : undefined}
            >
              <Icon size={13} /> {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Suburb + sort + count */}
      <div className="flex items-center gap-2 px-4 py-3">
        <SlidersHorizontal size={15} className="text-muted" />
        <select
          value={filters.suburbs[0] ?? ""}
          onChange={(e) =>
            onChange({ suburbs: e.target.value ? [e.target.value] : [] })
          }
          className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink outline-none"
        >
          <option value="">All suburbs</option>
          {suburbs.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value as SortOption })}
          className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink outline-none"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <span className="ml-auto text-xs font-medium text-muted">
          <span className="font-bold text-brand">{resultCount}</span> results
        </span>
      </div>
    </div>
  );
}
