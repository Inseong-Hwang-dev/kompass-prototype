# Kompass — Prototype v4 (Mobile-First)

멜버른 한인 업장을 지도 기반으로 소개하는 **모바일 우선** 정적 웹사이트.
주 멜버른 대한민국 총영사관 디지털 공공외교 프로젝트.

> 핵심 사용자 니즈: **"요즘 멜버른에서 갈 만한 한국 업장을 한눈에 보고 싶다."**

## v3 → v4 무엇이 달라졌나

v3는 데스크톱(사이드 내비) 우선이었고, v4는 디자이너 피드백("Mobile First")에 따라
**모바일 화면을 먼저 설계**했습니다.

- 하단 탭 내비게이션 (홈 / 탐색 / 스토리 / 소개)
- 탐색 화면은 **리스트 우선 + 지도 토글** 단일 화면 구조 (모바일 핵심 플로우)
- 폰 너비 프레임(`.app-shell`)으로 데스크톱에서도 모바일 뷰 확인 가능

## 기술 스택

- **Next.js 16** (App Router, `output: "export"` 정적 빌드) · **TypeScript** · **Tailwind CSS v4**
- **@vis.gl/react-google-maps** — Google Maps JS API
- 데이터는 정적(`src/data/*.ts`) — 코드 수정 없이 분기별 업데이트 가능한 구조

## 페이지

| 경로 | 설명 | 우선순위 |
|------|------|----------|
| `/` | Home — 정체성 + 큐레이션 + 진입점 | MVP |
| `/explore` | Explore — 리스트/지도 토글, 카테고리·지역·검색 필터 | MVP (핵심) |
| `/business/[id]` | Business Detail — 홍보 품질 핵심 | MVP |
| `/about` | About — 프로젝트 목적·공공외교 | MVP |
| `/stories`, `/stories/[id]` | Stories/Blog — 제작 과정 콘텐츠 | 2차 |
| `/suggest` | 신규 업장 제보 (업종별 확장 필드) | 2차 |

## 설계 원칙 반영

- **큐레이션 우선**: 홈 시각 우선순위 = 추천(오늘의 픽) > 둘러보기 > 필터
- **모바일 우선**: 모든 흐름을 모바일 화면 기준으로 설계
- **단일 주요 액션**: 화면마다 핵심 CTA 1개 (홈=지도 둘러보기, 상세=길찾기)
- **호주 범위 제한**: 지도 줌/이동을 호주 본토+태즈메이니아로 `restriction` 적용
- **업종별 확장 필드**: 음식(추천 메뉴·가격대) vs 서비스(제공 서비스·사용 가능 언어)

## 실행

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 정적 빌드 → out/ (Cloudflare Pages 등에 배포)
```

### 환경 변수

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=...      # .env.local — 지도
NEXT_PUBLIC_SUGGEST_ENDPOINT=...         # 제보 폼 POST 대상(Formspree 등). 미설정 시 데모 폴백
NEXT_PUBLIC_SITE_URL=https://...         # OG 절대 URL용(기본 https://pinkmap.pages.dev)
```

> ⚠️ Google API 키는 도메인 referrer 제한 + 사용량 버짓을 반드시 설정하세요(키 도난 시 과금 위험).

> 제보 폼은 정적 사이트라 백엔드 없이 **외부 폼 서비스**(예: [Formspree](https://formspree.io))로 제출합니다.
> `NEXT_PUBLIC_SUGGEST_ENDPOINT`에 엔드포인트 URL을 넣으면 그 주소로 `multipart/form-data`를 POST하고,
> 비워두면 제출된 것처럼 보이는 데모 동작으로 폴백합니다.

## 후속 작업(미구현)

- 실제 이미지 연동(현재는 카테고리별 그라데이션 플레이스홀더)
- 데이터 파이프라인: Notion/Sheets → GitHub Actions → `businesses.json`(현재 정적 TS 손편집)
