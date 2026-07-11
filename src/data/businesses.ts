import type { Business } from "@/types/business";
import generated from "./businesses.generated.json";
import { ENRICHMENTS } from "./enrichments";

// 실데이터: data/businesses.generated.json (OSM, 데이터 파이프라인 산출물).
// 대표 업장 일부에 큐레이션 정보를 덧입혀(ENRICHMENTS) 화면을 구성한다.
// 출처: © OpenStreetMap 기여자 (ODbL).
export const BUSINESSES: Business[] = (generated as unknown as Business[]).map(
  (b) => (ENRICHMENTS[b.id] ? { ...b, ...ENRICHMENTS[b.id] } : b)
);
