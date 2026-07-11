import type { CategoryId, CategoryGroup } from "@/types/business";
import {
  Utensils,
  Coffee,
  ShoppingBag,
  Croissant,
  IceCream,
  GraduationCap,
  Music,
  Scissors,
  LucideIcon,
} from "lucide-react";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  // 어떤 확장 Detail을 쓰는지 결정하는 그룹
  group: CategoryGroup;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "food",
    label: "Food / BBQ",
    shortLabel: "Food",
    icon: Utensils,
    color: "#e8744a",
    bg: "#fdece4",
    group: "food",
  },
  {
    id: "cafe",
    label: "K-Cafe",
    shortLabel: "Cafe",
    icon: Coffee,
    color: "#9a6b46",
    bg: "#f3eae1",
    group: "food",
  },
  {
    id: "mart",
    label: "Korean Mart",
    shortLabel: "Mart",
    icon: ShoppingBag,
    color: "#3478f6",
    bg: "#e7f0ff",
    group: "retail",
  },
  {
    id: "bakery",
    label: "Bakery",
    shortLabel: "Bakery",
    icon: Croissant,
    color: "#d99a2b",
    bg: "#fbf1de",
    group: "food",
  },
  {
    id: "dessert",
    label: "Dessert",
    shortLabel: "Dessert",
    icon: IceCream,
    color: "#e85f8a",
    bg: "#fdeaf0",
    group: "food",
  },
  {
    id: "education",
    label: "School / Academy",
    shortLabel: "Academy",
    icon: GraduationCap,
    color: "#4f6bd8",
    bg: "#e9edfc",
    group: "education",
  },
  {
    id: "kpop",
    label: "K-POP Dance",
    shortLabel: "K-POP",
    icon: Music,
    color: "#8b5cf6",
    bg: "#f0eafd",
    group: "education",
  },
  {
    id: "beauty",
    label: "Beauty / Salon",
    shortLabel: "Beauty",
    icon: Scissors,
    color: "#d6478a",
    bg: "#fbe7f1",
    group: "service",
  },
];

export const getCategory = (id: CategoryId): CategoryMeta =>
  CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const categoryGroup = (id: CategoryId): CategoryGroup => getCategory(id).group;
