import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// 좌표가 아니라 "업장 이름 + 주소"로 Google 지도 길찾기를 연다.
// 사용자 현재 위치 → 해당 업장으로의 길찾기가 뜬다.
export function directionsUrl(b: {
  name: string;
  address?: string;
  suburb: string;
}): string {
  const destination = [b.name, b.address || b.suburb, "VIC, Australia"]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

const PLACEHOLDER_GRADIENTS: Record<string, string> = {
  bbq: "linear-gradient(135deg, #f4a45e 0%, #c0533f 100%)",
  korean: "linear-gradient(135deg, #f6c89f 0%, #e8744a 100%)",
  chicken: "linear-gradient(135deg, #ffd28a 0%, #e8a23a 100%)",
  cafe: "linear-gradient(135deg, #d8c3a5 0%, #9a6b46 100%)",
  dessert: "linear-gradient(135deg, #fbc2d6 0%, #e85f8a 100%)",
  mala: "linear-gradient(135deg, #ff9a8b 0%, #c0392b 100%)",
  kpop: "linear-gradient(135deg, #c9b6fb 0%, #8b5cf6 100%)",
  edu: "linear-gradient(135deg, #b8c6f6 0%, #4f6bd8 100%)",
  mart: "linear-gradient(135deg, #aecbfa 0%, #3478f6 100%)",
  bakery: "linear-gradient(135deg, #fde2a8 0%, #d99a2b 100%)",
  ramen: "linear-gradient(135deg, #ffd6a5 0%, #e8744a 100%)",
  beauty: "linear-gradient(135deg, #fcc6e0 0%, #d6478a 100%)",
};

export function placeholderGradient(key: string): string {
  for (const prefix of Object.keys(PLACEHOLDER_GRADIENTS)) {
    if (key.startsWith(prefix)) return PLACEHOLDER_GRADIENTS[prefix];
  }
  return "linear-gradient(135deg, #e7ded8 0%, #b9aca2 100%)";
}
