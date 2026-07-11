import type { Business } from "@/types/business";

// 실데이터(OSM)는 공통 필드만 있고 평점·detail·사진이 없다. 데모/큐레이션을 위해
// 대표 업장 일부에만 손으로 큐레이션 정보를 덧입힌다(오버레이). 평점 등은 예시값.
export const ENRICHMENTS: Record<string, Partial<Business>> = {
  "soban-korean": {
    featured: true, hot: true, rating: 4.6, reviewCount: 128, images: ["korean-1"],
    languagesSpoken: ["Korean", "English"], tags: ["Home-style", "Set meals"],
    detail: { kind: "food", signatureMenu: [{ name: "Soft Tofu Stew" }, { name: "Stir-fried Pork" }], priceBand: "$$" },
  },
  "sura-korean-bbq": {
    featured: true, hot: true, rating: 4.5, reviewCount: 210, images: ["bbq-1"],
    languagesSpoken: ["Korean", "English"], tags: ["Charcoal BBQ", "Groups"],
    detail: { kind: "food", signatureMenu: [{ name: "Marinated LA Galbi", price: "$36" }, { name: "Pork Belly" }], spiceLevel: 1, priceBand: "$$$" },
  },
  "madang-korean-bbq": {
    featured: true, rating: 4.4, reviewCount: 96, images: ["bbq-2"],
    languagesSpoken: ["Korean", "English"],
    detail: { kind: "food", signatureMenu: [{ name: "Assorted BBQ Platter" }], priceBand: "$$$" },
  },
  "miss-korea-kitchen": {
    featured: true, rating: 4.3, reviewCount: 74, images: ["korean-2"],
    languagesSpoken: ["Korean", "English"],
  },
  "gamsa-korean-bbq": {
    hot: true, rating: 4.5, reviewCount: 150, images: ["bbq-3"],
  },
  "kt-mart": {
    featured: true, rating: 4.2, reviewCount: 167, images: ["mart-1"],
    languagesSpoken: ["Korean", "English", "中文"], tags: ["Groceries", "Lunch boxes"],
  },
  "skin-story-korea": {
    featured: true, rating: 4.6, reviewCount: 54, images: ["beauty-1"],
    languagesSpoken: ["Korean", "English"],
    detail: { kind: "service", servicesOffered: ["Skin care", "K-beauty treatments"], booking: { type: "kakao", value: "skinstory", label: "Book via KakaoTalk" } },
  },
  "the-glass-den": {
    hot: true, rating: 4.4, reviewCount: 63, images: ["cafe-1"], tags: ["Brunch", "Dessert"],
  },
  "nene-chicken": {
    hot: true, rating: 4.2, reviewCount: 188, images: ["chicken-1"], tags: ["Chicken", "Delivery"],
  },
};
