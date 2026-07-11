# 데이터 파이프라인 (E6) — 한인 업장 수집·운영

> 비개발자가 코드 없이 추가·수정·폐업 처리하고, 2년+ 정확하게 유지하기 위한 흐름.
> 결정: 마스터 = **Google Sheets**, 시드 = **공식 리스트 + OSM 자동 추출 + 제보 폼**.

```
[공식 리스트]┐
[OSM 추출]  ├─→ [Google Sheets 마스터] ─→ [GitHub Action] ─→ businesses.generated.json ─→ 앱 배포
[제보 폼 E7]┘        (사람이 검수)        (지오코딩+검증+변환)
```

## 1. 원칙·제약
- **Google Places를 DB로 쓰지 않는다.** Places 콘텐츠는 캐싱 제한이 있고, 본 프로젝트는 *Google = 길찾기 전용* 제약을 따른다. 평점·사진은 저장하지 않는다(필요 시 런타임 링크).
- **사진은 점주 제공/직접 촬영만.** 무단 저장 금지(현재 카테고리 그라데이션 플레이스홀더).
- **공개 영업정보만** 저장. 점주 개인정보는 동의 필요.

## 2. 마스터 시트 컬럼
한 행 = 한 업장. `data/businesses.template.csv`가 헤더 템플릿이다.

| 구분 | 컬럼 |
|---|---|
| 공통 | `name` `category` `suburb` `address` `lat` `lng` `phone` `website` `instagram` `description` `languagesSpoken` `tags` |
| 음식 | `signatureMenu`(`이름\|가격;` 구분) `spiceLevel`(0–3) `dietary`(쉼표) `priceBand`(`$`/`$$`/`$$$`) |
| 서비스 | `servicesOffered`(쉼표) `booking`(`type\|value\|label`, type=phone/kakao/link) |
| 교육 | `classes`(`이름\|일정\|대상;` 구분) `ageGroup` |
| 운영 | `source` `koreanRunBasis` `status`(후보/검증됨/폐업) `verifiedDate` |

- `category` 허용값: food, cafe, mart, bakery, dessert, education, kpop, beauty
- `lat/lng`는 비워도 됨 → 빌드 시 주소로 **지오코딩**해서 채움(비개발자는 주소만 입력)
- `id`는 빌드 시 `name`(+필요 시 `suburb`)로 슬러그 자동 생성

## 3. 빌드 (GitHub Action)
워크플로: `.github/workflows/build-data.yml` · 스크립트: `scripts/build-data.mjs`

1. **트리거**: 수동(dispatch) + 주간 스케줄
2. 시트를 **CSV로 가져오기**(`SHEET_CSV_URL` 시크릿 = 시트 "웹에 게시" CSV URL)
3. **지오코딩**: `lat/lng` 없는 행만 OSM Nominatim으로 채움(1 req/s)
4. **검증**: 필수 필드·`category` 허용값·`spiceLevel` 범위·중복(name+suburb) → **실패 시 종료(비정상 코드)** → PR 생성 안 됨(불량 데이터 차단)
5. **변환**: `status≠폐업`만 `src/data/businesses.generated.json`으로 출력
6. **PR 생성** → 리뷰 후 머지 → 배포

로컬 실행:
```bash
npm run data:build                       # data/businesses.template.csv 사용
CSV_PATH=data/my.csv npm run data:build  # 다른 CSV
SHEET_CSV_URL=https://… npm run data:build  # 게시된 시트에서 직접
```

## 4. 시드 3종 투입
- **공식(총영사관·KOCHAM·한인회)** — 검증된 한인운영 리스트를 시트에 `status=검증됨`으로 입력. **1순위 시드.**
- **OSM 자동 추출** — Overpass(`cuisine=korean`, 한인마트 등) → 후보 CSV → 시트에 `status=후보` 임포트 → 사람이 한인운영 확인 후 승격. 좌표/주소 보강·누락 발견용.
- **제보 폼(E7)** — Formspree 수신함 → 주기적으로 시트에 `후보`로 이관 → 검수.

## 5. 한인운영 판별 기준
다음 중 1개 이상 + `koreanRunBasis`에 근거 기록: 한국어 간판/메뉴 · 공식/커뮤니티 리스트 언급 · 점주 한국계 · 한국어 응대.

## 6. 유지보수
- **분기 검수**: `검증됨` 항목 영업 여부 재확인 → 폐업 토글(폐업률 높음)
- 중복 키: 정규화 상호 + 서버브
- `verifiedDate` 오래된 항목 우선 재검증

## 7. 앱 연동 (적용됨)
앱은 이제 파이프라인 출력 `src/data/businesses.generated.json`(실데이터, 현재 OSM 115곳)을 사용한다.
`src/data/businesses.ts`가 이 JSON을 읽고, `src/data/enrichments.ts`의 큐레이션 오버레이(대표 업장 일부에
평점·detail·featured 등)를 덧입혀 `BUSINESSES`로 내보낸다.

- **평점/리뷰**는 출처에 따라 없을 수 있어 스키마에서 optional → 없으면 UI에서 숨김.
- **출처**는 `Business.source`로 각 항목에 기록(예: `OpenStreetMap (ODbL)`), 푸터·About에 크레딧 표기.
- 데이터를 늘리려면 시트에 행을 추가하고 파이프라인을 다시 돌리면 generated.json이 갱신된다.
