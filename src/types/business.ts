export type CategoryId =
  | "food"
  | "cafe"
  | "mart"
  | "bakery"
  | "dessert"
  | "education"
  | "kpop"
  | "beauty";

// 업종은 8개지만, 추가로 필요한 정보의 "성격"은 4개 그룹으로 묶인다.
// 이 그룹이 Detail에서 어떤 확장 필드를 보여줄지 결정한다.
export type CategoryGroup = "food" | "service" | "education" | "retail";

// --- 업종별 확장(Detail) 스키마 -------------------------------------------
// 공통 필드는 Business에, 업종 성격에 따라 달라지는 정보는 `detail`에 둔다.
// `kind`로 판별되는 discriminated union이라 렌더링 시 타입이 좁혀진다.

export type PriceBand = "$" | "$$" | "$$$";
export type SpiceLevel = 0 | 1 | 2 | 3;
export type Dietary = "vegetarian" | "vegan" | "halal" | "glutenFree";

export interface SignatureMenuItem {
  name: string;
  price?: string;
}

// 음식 성격(맛집·카페·베이커리·디저트): 발견형 정보가 중요
export interface FoodDetail {
  kind: "food";
  signatureMenu?: SignatureMenuItem[];
  spiceLevel?: SpiceLevel;
  dietary?: Dietary[];
  priceBand?: PriceBand;
}

export type BookingType = "phone" | "kakao" | "link";

export interface BookingAction {
  type: BookingType;
  value: string; // 전화번호 / 카톡 ID / 예약 링크
  label?: string;
}

// 서비스 성격(미용·뷰티): 실용형 정보(서비스·예약·언어)가 중요
export interface ServiceDetail {
  kind: "service";
  servicesOffered?: string[];
  booking?: BookingAction;
}

export interface ClassInfo {
  name: string;
  schedule?: string;
  ageGroup?: string;
}

// 교육 성격(학원·K-POP 댄스): 수업/등록 정보가 중요
export interface EducationDetail {
  kind: "education";
  classes?: ClassInfo[];
}

export type BusinessDetail = FoodDetail | ServiceDetail | EducationDetail;

// --- 공통 스키마 -----------------------------------------------------------
export interface Business {
  id: string;
  name: string;
  category: CategoryId;
  suburb: string;
  address: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  instagram?: string;
  description: string;
  images: string[];
  // 평점·리뷰는 출처에 따라 없을 수 있다(예: OSM). 없으면 UI에서 숨김.
  rating?: number;
  reviewCount?: number;
  isOpen: boolean;
  featured?: boolean;
  hot?: boolean;
  tags?: string[];
  // 전 업종 공통 차별 정보 (한인 커뮤니티 핵심): 응대 가능 언어
  languagesSpoken?: string[];
  // 업종 성격별 확장 정보
  detail?: BusinessDetail;
  // 데이터 출처(라이선스 추적용) — 예: "OpenStreetMap (ODbL)"
  source?: string;
}
