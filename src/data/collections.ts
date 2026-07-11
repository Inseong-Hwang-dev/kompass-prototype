import { BUSINESSES } from "@/data/businesses";
import type { Business } from "@/types/business";

// 테마 컬렉션 — 업종을 가로지르는 큐레이션. 각 컬렉션은 독립 URL(/collection/[id])과
// OG 미리보기를 가져 친구에게 그대로 공유할 수 있다 (US-3).
export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string; // placeholderGradient 키
  businessIds: string[];
}

// businessIds는 실데이터(businesses.generated.json)의 실제 id를 참조한다.
export const COLLECTIONS: Collection[] = [
  {
    id: "best-korean-bbq",
    title: "Best Korean BBQ in Melbourne",
    subtitle: "Authentic Korean food over charcoal",
    description:
      "A curated list of places across Melbourne serving genuine charcoal-grilled Korean BBQ.",
    image: "bbq-1",
    businessIds: [
      "sura-korean-bbq",
      "madang-korean-bbq",
      "ssam-korean-bbq",
      "gamsa-korean-bbq",
      "moohan-korean-bbq",
    ],
  },
  {
    id: "first-timer-korean",
    title: "New to Korean food?",
    subtitle: "An easy starting point",
    description:
      "Approachable Korean restaurants for Melbourne locals and Korean food beginners who aren't sure what to order.",
    image: "korean-1",
    businessIds: [
      "soban-korean",
      "miss-korea-kitchen",
      "dae-jang-geum",
      "kimchi-hut",
      "koko-korean",
    ],
  },
  {
    id: "k-chicken",
    title: "Best K-Chicken",
    subtitle: "Korean fried & seasoned chicken",
    description:
      "Melbourne's K-chicken franchises and favourites serving crispy Korean-style fried chicken.",
    image: "chicken-1",
    businessIds: [
      "nene-chicken",
      "ok-chicken",
      "pelicana-chicken",
      "hello-chicken",
      "i-love-chicken",
    ],
  },
  {
    id: "settle-starter-pack",
    title: "Melbourne settling-in starter pack",
    subtitle: "Start here if you just arrived",
    description:
      "From Korean marts onward — the places newcomers to Melbourne tend to look for first.",
    image: "mart-1",
    businessIds: ["kt-mart", "korean-world", "little-korea", "ct-mart"],
  },
  {
    id: "cafe-hopping",
    title: "K-Cafe hopping",
    subtitle: "A tour of aesthetic cafes",
    description: "Melbourne's K-cafes known for Korean-style desserts and coffee.",
    image: "cafe-2",
    businessIds: ["the-glass-den", "three-drops-cafe", "heebi"],
  },
];

export const getCollection = (id: string): Collection | undefined =>
  COLLECTIONS.find((c) => c.id === id);

export const collectionBusinesses = (collection: Collection): Business[] =>
  collection.businessIds
    .map((id) => BUSINESSES.find((b) => b.id === id))
    .filter((b): b is Business => Boolean(b));
