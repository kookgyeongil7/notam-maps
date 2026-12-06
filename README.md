# NOTAM 3 지도 (Korean Air flight briefings)

대한항공 비행편의 **OFP 항로 + NOTAM 3(통과 FIR) 구역**을 보기 위한 정적 지도입니다.
Leaflet 1.9.4 + OpenStreetMap 타일만 쓰는 순수 HTML/CSS/JS라 GitHub Pages에서 바로 뜹니다.

- 사이트: <https://kookgyeongil7.github.io/notam-maps/>
- 현재 비행편: **KE 460 (DAD → ICN)** · 2026-12-06 출발 · OFP PLAN 2567 · HL7584 (A330-333)
- 고정 주소(날짜별 보관): [`/ke460-2026-12-06.html`](https://kookgyeongil7.github.io/notam-maps/ke460-2026-12-06.html)

## 화면

- 상단: 편명 · NOTAM 3 지도 배지 · OFP/기재/ETD 요약
- 필터: `전체 (13)` · `항로 근접/영향 (6)` · `GPS/고위험 (2)` · `항로 이탈/무관 (5)` · `전체 항로 보기`
- 지도: 파란 선 = OFP 항로(웨이포인트 14개), 점선 = 교체공항 RKSS
- NOTAM 3 구역: 빨강 = 항로 근접/영향, 노랑 = GPS/고위험, 회색 = 항로 이탈/무관
- 구역을 누르면 지도 팝업이 뜨고 아래 목록의 해당 카드가 강조·스크롤됩니다. 카드를 누르면 지도가 그 구역으로 이동합니다.

## 구조

```
index.html                  현재 비행편 (루트 URL)
ke460-2026-12-06.html       날짜별 고정 주소
assets/map.css              다크 EFB 스타일
assets/map.js               공용 렌더러 (헤더·필터·지도·목록)
data/ke460-2026-12-06.js    비행편 데이터 (항로·구역)
.nojekyll                   GitHub Pages가 파일을 그대로 서빙하도록
```

## 새 비행편 추가

1. `data/<편명>-<YYYY-MM-DD>.js` 를 복사해 값만 바꿉니다.
   ```js
   window.NOTAM_FLIGHT = {
     id: "ke475-2026-12-07",
     title: "KE 475 (ICN → SGN)",
     badge: "NOTAM 3 지도",
     meta: "OFP … · 기재 · ETD …",
     route: { name, note, points: [{ name, lat, lon, major, label }] },
     alternate: { name, lat, lon },            // 없으면 생략
     types: { near: {...}, risk: {...}, off: {...} },
     notams: [ { id, fir, cat, type, alt, valid, desc, geo } ]
   };
   ```
2. 같은 HTML 한 장을 `data` 경로만 바꿔 새 파일로 저장합니다.
3. `index.html` 이 새 비행편을 가리키도록 `data` 경로를 바꾸면 루트 URL이 그 비행편이 됩니다.

### geo 형식

| shape | 쓰임 | 필드 |
|---|---|---|
| `circle` | 반경 구역 | `lat`, `lon`, `rnm`(해리) |
| `rings` | 동심원(예: P73-A 2NM / P73-B 3.5NM) | `lat`, `lon`, `rings:[2,3.5]` |
| `line` | 항로 구간 제한 | `points:[[lat,lon],…]` |
| `polygon` | NOTAM 본문 좌표 폴리곤 | `points:[[lat,lon],…]` |
| `point` | 지점 표시 | `lat`, `lon` |

### 데이터 출처·주의

- NOTAM 문구·유효기간: **KOREAN AIR NOTAM PACKAGE 3, PRINTED AT 06DEC26 1201Z**.
- 좌표: NOTAM 본문에 좌표가 있는 구역(P73 373507N1265834E, SOT, 타이베이 Area B 등)은 본문 값을 그대로 사용했습니다.
- 항로 웨이포인트 좌표는 OFP 항로도(PLAN 2567) 표시 위치를 기준으로 한 근사값입니다. 브리핑용 개관도이며,
  항행용 정밀 좌표는 AIP/FMS 데이터베이스를 확인하세요.
- 이 사이트는 브리핑 참고용입니다. 최종 판단은 당일 NOTAM·ATC·OFP 원문으로 합니다.

> GitHub Pages는 파일을 최대 10분 캐시합니다. 수정 직후 화면이 그대로면 잠시 뒤 새로고침하세요.
