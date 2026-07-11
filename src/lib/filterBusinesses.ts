import type { Business } from "@/types/business";
import type { ExploreFilters } from "@/types/filters";
import { getCategory } from "@/data/categories";

export function filterBusinesses(businesses: Business[], filters: ExploreFilters): Business[] {
  const query = filters.query.trim().toLowerCase();

  const filtered = businesses.filter((b) => {
    if (filters.categories.length > 0 && !filters.categories.includes(b.category)) {
      return false;
    }

    if (filters.suburbs.length > 0 && !filters.suburbs.includes(b.suburb)) {
      return false;
    }

    if ((b.rating ?? 0) < filters.minRating) {
      return false;
    }

    if (filters.openOnly && !b.isOpen) {
      return false;
    }

    if (query) {
      const category = getCategory(b.category);
      const haystack = [
        b.name,
        b.suburb,
        b.address,
        b.description,
        category.label,
        ...(b.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  switch (filters.sort) {
    case "rating":
      return [...filtered].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case "reviews":
      return [...filtered].sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0));
    case "name":
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name, "ko"));
    case "relevance":
    default:
      return [...filtered].sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.hot !== b.hot) return a.hot ? -1 : 1;
        return (b.rating ?? 0) - (a.rating ?? 0);
      });
  }
}
