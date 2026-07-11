import Link from "next/link";
import { Star, MapPin } from "lucide-react";
import type { Business } from "@/types/business";
import { getCategory } from "@/data/categories";
import { placeholderGradient, cn } from "@/lib/utils";

interface BusinessCardProps {
  business: Business;
  variant?: "row" | "tile";
}

export default function BusinessCard({ business, variant = "row" }: BusinessCardProps) {
  const category = getCategory(business.category);
  const Icon = category.icon;

  if (variant === "tile") {
    return (
      <Link
        href={`/business/${business.id}`}
        className="group block w-40 shrink-0 overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-line transition-shadow hover:shadow-md"
      >
        <div
          className="relative h-28 w-full"
          style={{ background: placeholderGradient(business.images[0] ?? "") }}
        >
          {business.hot && (
            <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
              HOT
            </span>
          )}
        </div>
        <div className="p-3">
          <span
            className="flex items-center gap-1 text-[11px] font-semibold"
            style={{ color: category.color }}
          >
            <Icon size={12} /> {category.shortLabel}
          </span>
          <h3 className="mt-0.5 truncate text-sm font-bold text-ink">{business.name}</h3>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted">
            {business.rating != null && (
              <>
                <Star size={12} className="fill-amber-400 text-amber-400" />
                <span className="font-semibold text-ink">{business.rating}</span>
                <span className="truncate">· </span>
              </>
            )}
            <span className="truncate">{business.suburb}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/business/${business.id}`}
      className="group flex gap-3 rounded-2xl bg-surface p-3 shadow-sm ring-1 ring-line transition-shadow hover:shadow-md"
    >
      <div
        className="relative h-20 w-20 shrink-0 rounded-xl"
        style={{ background: placeholderGradient(business.images[0] ?? "") }}
      >
        <span
          className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface text-white shadow"
          style={{ background: category.color }}
        >
          <Icon size={13} strokeWidth={2.5} />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold" style={{ color: category.color }}>
            {category.shortLabel}
          </span>
          {business.featured && (
            <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand">
              Featured
            </span>
          )}
        </div>
        <h3 className="mt-0.5 truncate text-sm font-bold text-ink">{business.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
          <MapPin size={12} /> {business.suburb}
        </p>
        <div className="mt-1.5 flex items-center gap-2 text-xs">
          {business.rating != null && (
            <span className="flex items-center gap-0.5">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="font-semibold text-ink">{business.rating}</span>
              {business.reviewCount != null && (
                <span className="text-muted">({business.reviewCount})</span>
              )}
            </span>
          )}
          <span
            className={cn(
              "flex items-center gap-1 font-medium",
              business.isOpen ? "text-emerald-600" : "text-muted"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                business.isOpen ? "bg-emerald-500" : "bg-stone-400"
              )}
            />
            {business.isOpen ? "Open" : "Closed"}
          </span>
        </div>
      </div>
    </Link>
  );
}
