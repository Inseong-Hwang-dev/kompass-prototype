import type { CategoryId } from "@/types/business";

export type SortOption = "relevance" | "rating" | "reviews" | "name";

export interface ExploreFilters {
  query: string;
  categories: CategoryId[];
  suburbs: string[];
  minRating: number;
  openOnly: boolean;
  sort: SortOption;
}

export const DEFAULT_FILTERS: ExploreFilters = {
  query: "",
  categories: [],
  suburbs: [],
  minRating: 0,
  openOnly: false,
  sort: "relevance",
};

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "relevance", label: "Relevance" },
  { id: "rating", label: "Highest rated" },
  { id: "reviews", label: "Most reviewed" },
  { id: "name", label: "Name" },
];

export const RATING_OPTIONS = [0, 4.0, 4.5];
