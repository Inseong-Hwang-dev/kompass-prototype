import Link from "next/link";
import { CATEGORIES } from "@/data/categories";

export default function CategoryNav() {
  return (
    <div className="grid grid-cols-4 gap-2">
      {CATEGORIES.map((category) => {
        const Icon = category.icon;
        return (
          <Link
            key={category.id}
            href={`/explore?category=${category.id}`}
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-surface py-3 shadow-sm ring-1 ring-line transition-transform active:scale-95"
          >
            <span
              className="flex h-11 w-11 items-center justify-center rounded-full"
              style={{ background: category.bg, color: category.color }}
            >
              <Icon size={20} strokeWidth={2.2} />
            </span>
            <span className="text-[11px] font-semibold text-ink">{category.shortLabel}</span>
          </Link>
        );
      })}
    </div>
  );
}
