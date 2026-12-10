/* KE 0486 PQC → ICN · 2026-12-10(목) 출발편
   출처: KOREAN AIR NOTAM PACKAGE 1·2·3 (PRINTED AT 10DEC26 1127Z) · OFP PLAN 5825 · Crewlink Doc. Package
   좌표: NOTAM 본문 좌표를 우선 사용, 항로 웨이포인트는 OFP Nav Log 의 LAT/LONG 사용. */
window.NOTAM_FLIGHT = {
  id: "ke486-2026-12-10",
  title: "KE 486 (PQC → ICN)",
  badge: "NOTAM 3 지도",
  meta: "OFP PLAN 5825 · HL7710 (333) · ETD 1645Z / 23:45 ICT · ETA 2128Z / 06:28 KST(+1) · FL350→FL370→FL330 · 파란선: OFP 항로 · 빨강/노랑: 항로 영향 · 회색: 항로 외",
  docTitle: "KE 486 (PQC → ICN) NOTAM 3 지도",
  footer: "출처: KOREAN AIR NOTAM PACKAGE 1·2·3 · PRINTED AT 10DEC26 1127Z",

  route: {
    name: "OFP PLAN 5825",
    note: "VVPQ OSOT3E OSOTA M753 TIA N639 VIBUN R575 NILIS R575 PAPRA A1 IKELA..MORTU..NOBAD..ENVAR M750 ANLOT B1 APU..DRAKE Q11 WP900 L4 LIPLO Y741 ATOTI Y722 OLMEN..RKSI",
    points: [
      { name: "VVPQ", lat: 10.1697, lon: 103.9933, major: true, label: true },
      { name: "OSOTA", lat: 10.5517, lon: 104.2633 },
      { name: "TIA", lat: 11.3433, lon: 104.9033, label: true },
      { name: "TOC", lat: 11.9500, lon: 105.0300, label: true },
      { name: "VIBUN", lat: 13.7967, lon: 105.4317, label: true },
      { name: "NILIS", lat: 14.0967, lon: 105.6933 },
      { name: "PAPRA", lat: 15.7667, lon: 107.1833, label: true },
      { name: "DAN", lat: 16.0533, lon: 108.1983 },
      { name: "BUNTA", lat: 16.8333, lon: 109.3950 },
      { name: "LENKO", lat: 17.4167, lon: 110.3000, label: true },
      { name: "IKELA", lat: 18.6617, lon: 112.2450, label: true },
      { name: "MORTU", lat: 19.7100, lon: 114.3850, label: true },
      { name: "NOBAD", lat: 20.2450, lon: 115.5100 },
      { name: "ENVAR", lat: 21.9917, lon: 117.5000, label: true },
      { name: "TONGA", lat: 23.1783, lon: 119.5917 },
      { name: "ANLOT", lat: 23.9067, lon: 120.4867, label: true },
      { name: "APU", lat: 25.1767, lon: 121.5217, label: true },
      { name: "DRAKE", lat: 25.6150, lon: 122.0783, label: true },
      { name: "MUNNA", lat: 26.7883, lon: 123.0000 },
      { name: "WP900", lat: 27.6183, lon: 123.6683, label: true },
      { name: "LIPLO", lat: 27.9917, lon: 124.0000, label: true },
      { name: "BOLUT", lat: 28.7733, lon: 124.7033 },
      { name: "ATOTI", lat: 30.0033, lon: 125.1983, label: true },
      { name: "TESIM", lat: 31.5900, lon: 125.8583, label: true },
      { name: "NIRAT", lat: 32.0650, lon: 126.0583 },
      { name: "CJU", lat: 33.3850, lon: 126.6233 },
      { name: "KAMIT", lat: 34.2533, lon: 126.7717 },
      { name: "SAMUL", lat: 35.1267, lon: 126.8650, label: true },
      { name: "PEBRI", lat: 36.3867, lon: 127.0033 },
      { name: "OLMEN", lat: 36.7367, lon: 126.9917 },
      { name: "TOD", lat: 36.8100, lon: 126.9300, label: true },
      { name: "RKSI", lat: 37.4633, lon: 126.4400, major: true, label: true }
    ]
  },

  alternate: { name: "RKSS (ALTN)", lat: 37.5583, lon: 126.7906 },
  era: { name: "ZSPD (3% ERA)", lat: 31.1443, lon: 121.8083 },

  types: {
    near: { label: "항로 근접/영향", color: "#ef4444" },
    risk: { label: "GPS/고위험", color: "#f59e0b" },
    off:  { label: "항로 이탈/무관", color: "#94a3b8" }
  },

  notams: [
    /* ---------- 출발 VVPQ (푸꾸옥) ---------- */
    {
      id: "VVPQ A4495/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "SFC",
      valid: "23NOV26 00:00 ~ 22FEB27 23:59",
      desc: "RWY 10R/28L TEMPO CLSD(AIP SUP 54/26 신설활주로 공사). 사용 가능 활주로는 10L/28R(10,827ft)뿐 — 이륙·이륙성능 계산 기준 확인.",
      geo: { shape: "circle", lat: 10.1697, lon: 103.9933, rnm: 6 }
    },
    {
      id: "VVPQ A4496/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "유도로 폐쇄",
      type: "near",
      alt: "지상",
      valid: "23NOV26 00:00 ~ 22FEB27 23:59",
      desc: "TAXIWAY S1·S2·S4·S5·S6·S8·S9 TEMPO CLSD — 이륙 전 지상이동 경로 제한.",
      geo: { shape: "circle", lat: 10.1697, lon: 103.9933, rnm: 2.5 }
    },
    {
      id: "VVPQ A4511/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "스탠드 제한",
      type: "near",
      alt: "지상",
      valid: "26NOV26 00:00 ~ 23FEB27 23:59",
      desc: "기존 APN 스탠드(3~14, 13A)·1C 확장 APN(15~19)은 TWY A1 경유 TAX OPS 절차 사용 불가(AIP SUP 54/26).",
      geo: { shape: "point", lat: 10.1750, lon: 103.9900 }
    },
    {
      id: "VVPQ AIP SUP 49/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "이륙성능",
      type: "near",
      alt: "지상",
      valid: "AIRAC AIP SUP 49/26 (WEF 15SEP26)",
      desc: "28L 이륙: BOEING OPT는 TODA 10,597ft 입력, FlySmart+는 활주로 끝 1ft 감소 입력. RWY ID 확인(A220만 TODC).",
      geo: { shape: "point", lat: 10.1600, lon: 103.9800 }
    },
    {
      id: "VVPQ J1409/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "GPS RAIM",
      type: "risk",
      alt: "전 고도",
      valid: "09DEC26 16:00 ~ 12DEC26 16:00",
      desc: "RNP-0.3 RAIM 예측 — 'NO GPS OUTAGES PREDICTED'. RNP 이륙/접근 사용에 지장 없음.",
      geo: { shape: "point", lat: 10.1550, lon: 104.0100 }
    },
    {
      id: "VVPQ COAD06/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "GPWS TERR DB",
      type: "off",
      alt: "전 고도",
      valid: "29OCT26 00:00 ~ UFN",
      desc: "신설 10L/28R TERR DB 미탑재 기재 한정(A330은 HL8001, B787 HL8574/8730, B737 5대) — 우리 기재 HL7710은 해당 없음.",
      geo: { shape: "point", lat: 10.1500, lon: 103.9800 }
    },
    {
      id: "VVPQ COAD01/24 · 02/24 · 03/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "회사 권고",
      type: "off",
      alt: "전 고도",
      valid: "UFN",
      desc: "① 일부 접근절차는 Ceiling 요구(RVR 앞에 소문자 ceiling 표기) ② KE488·KE468 유사 콜사인 주의 ③ RWY10R S8·S9 / 28L S1·S2 동일 TORA.",
      geo: { shape: "point", lat: 10.1400, lon: 104.0050 }
    },
    {
      id: "VVPQ A3540/26",
      fir: "VVPQ 푸꾸옥 (DEP)",
      cat: "주파수",
      type: "off",
      alt: "전 고도",
      valid: "01OCT26 00:00 ~ UFN",
      desc: "푸꾸옥 APP 주파수 — 주 120.375 / 예비 119.575 / 비상 121.5 (AIP SUP 50/26).",
      geo: { shape: "point", lat: 10.1350, lon: 104.0200 }
    },

    /* ---------- 항로 (VDPF·VVHM·VLVT·ZJSA·VHHK·RCAA·RJJJ·RKRR) ---------- */
    {
      id: "VDPF A0146/26",
      fir: "VDPF 프놈펜 FIR",
      cat: "위험구역(DANGER)",
      type: "near",
      alt: "GND ~ UNL",
      valid: "19OCT26 03:45 ~ 19JAN27 23:59",
      desc: "대형 DANGER AREA 활성(13:51N 102:46E ~ 14:26N 105:17E). 우리 항로는 VIBUN(13:47.8N 105:25.9E)으로 구역 동쪽 경계 약 8~10NM 밖 통과 — 이탈 여유 확인. L880/G474 편은 우회 필요.",
      geo: { shape: "polygon", points: [[13.862, 102.766], [13.835, 104.020], [13.940, 105.254], [14.161, 105.293], [14.348, 105.202], [14.201, 105.078], [14.440, 104.995], [14.506, 104.800], [14.341, 104.520], [14.401, 104.252], [14.335, 104.003], [14.360, 103.796], [14.448, 103.684], [13.332, 103.155], [13.862, 102.766]] }
    },
    {
      id: "VDPF A0215/26",
      fir: "VDPF 프놈펜 FIR",
      cat: "SSR 장비 제한",
      type: "off",
      alt: "전 고도",
      valid: "07DEC26 07:02 ~ 07MAR27 23:59",
      desc: "SSR 트랜스폰더 고장·미장착 항공기는 SSCA 사전 승인 없이 VDPF 진입·출발·운항 금지(우리 기재 정상).",
      geo: { shape: "circle", lat: 11.55, lon: 104.92, rnm: 120 }
    },
    {
      id: "VVHM A4780/26",
      fir: "VVHM 호치민 FIR",
      cat: "사격훈련",
      type: "off",
      alt: "GND ~ 500ft AMSL",
      valid: "10DEC 00:00-03:30, 07:00-09:00 / 11DEC 00:00-04:00",
      desc: "11:57N 109:16~18E 소구역 사격. 우리 출발 16:45Z는 창 밖이고 항로(109~110E는 16~17N)와도 무관.",
      geo: { shape: "polygon", points: [[11.963, 109.267], [11.963, 109.313], [11.942, 109.313], [11.942, 109.267]] }
    },
    {
      id: "VVHM A4517/26",
      fir: "VVHM 호치민 FIR",
      cat: "항로 중단",
      type: "off",
      alt: "전 고도",
      valid: "26NOV26 00:00 ~ 23DEC26 23:59",
      desc: "ATS RTE W18 일시 중단(VCA-XUTHO-QL) — 회사 항로 미포함, 우리는 M753/R575/A1 사용.",
      geo: { shape: "point", lat: 12.50, lon: 109.20 }
    },
    {
      id: "VLVT COAD02/08",
      fir: "VLVT 비엔티안 FIR",
      cat: "CIQ 커퓨",
      type: "off",
      alt: "지상",
      valid: "13AUG08 00:00 ~ UFN (1900-2300Z)",
      desc: "비엔티안 CIQ 커퓨 1900–2300Z. 우리 VLVT 통과는 17:26–17:58Z(커퓨 이전).",
      geo: { shape: "point", lat: 17.9883, lon: 102.5633 }
    },
    {
      id: "ZJSA A4848/26",
      fir: "ZJSA 싼야 FIR",
      cat: "흐름관제(CTOT)",
      type: "near",
      alt: "전 고도",
      valid: "21SEP26 01:38 ~ 20MAR27 15:59",
      desc: "싼야 FIR **통과편 전체에 CTOT(계산된 이륙시각) 절차** 적용. EET ZJSA 0113 → 17:58Z 진입(BUNTA~LENKO) — 출발 슬롯(CTOT) 준수 필요.",
      geo: { shape: "circle", lat: 17.00, lon: 111.00, rnm: 90 }
    },
    {
      id: "ZJSA A4027/26",
      fir: "ZJSA 싼야 FIR",
      cat: "항로",
      type: "off",
      alt: "전 고도",
      valid: "31AUG26 16:00 ~ UFN",
      desc: "RTE V5·V12 정기 FPL 제출 가능. 우리 항로(M753/R575)와 무관.",
      geo: { shape: "point", lat: 18.20, lon: 109.50 }
    },
    {
      id: "VHHK AIP SUP 21/26",
      fir: "VHHK 홍콩 FIR",
      cat: "흐름관제(5분 분리)",
      type: "near",
      alt: "전 고도",
      valid: "26OCT26 00:00 ~ UFN · DLY 1600-2030Z",
      desc: "A1 또는 PBN P901로 홍콩 FIR 통과 → ENVAR M750 → 인천 FIR 행 편은 **IKELA에서 동일고도 5분(또는 증가) 종방향 분리** 제공. 우리 IKELA 18:21Z(창 안) — ATFM 지연 가능, 연료·ETA 여유 반영됨(DISC 7,100lb).",
      geo: { shape: "line", points: [[18.6617, 112.2450], [21.9917, 117.5000]] }
    },
    {
      id: "VHHK A2884/26",
      fir: "VHHK 홍콩 FIR",
      cat: "흐름관제(FL390)",
      type: "near",
      alt: "FL390 불가",
      valid: "09DEC26 17:00 ~ 08MAR27 20:30 · DLY 1700-2030Z",
      desc: "IKELA 진입→ENVAR 통과→RKRR 진입 편은 **IKELA에서 FL390 불가**. 우리는 IKELA 18:21Z에 FL370 → 영향 없음(FL370 유지 근거).",
      geo: { shape: "point", lat: 18.6617, lon: 112.2450 }
    },
    {
      id: "VHHK A2808/26 · A2807/26 · A2817/26",
      fir: "VHHK 홍콩 FIR",
      cat: "주하이 에어쇼",
      type: "off",
      alt: "전 고도",
      valid: "07DEC 02:20 ~ 13DEC 07:00 (DEC 10-13 0300-0700Z)",
      desc: "주하이 에어쇼 제한구역 — 선전·마카오행 항로 및 SIERA 일시 중단. 우리 창(16:45–21:28Z)·항로 무관.",
      geo: { shape: "polygon", points: [[22.10, 113.30], [22.40, 113.60], [22.10, 113.90], [21.80, 113.60]] }
    },
    {
      id: "VHHK A2900/26",
      fir: "VHHK 홍콩 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "전 고도",
      valid: "10DEC26 16:00 ~ 18:00",
      desc: "A583 SABNO–TAMOT(광저우행) 10분 흐름관제. 우리는 A1/M750, 목적지 인천 → 무관.",
      geo: { shape: "point", lat: 21.50, lon: 114.50 }
    },
    {
      id: "RCAA A4427/26",
      fir: "RCAA 타이베이 FIR",
      cat: "흐름관제(FL390)",
      type: "near",
      alt: "FL390 불가",
      valid: "09DEC26 18:00 ~ 08MAR27 21:00 · DLY 1800-2100Z",
      desc: "M750 북행 인천 FIR 진입 편 **ENVAR에서 FL390 불가**. 우리 ENVAR 통과 19:03Z로 창 안이지만 계획고도 FL370 → 영향 없음.",
      geo: { shape: "point", lat: 21.9917, lon: 117.5000 }
    },
    {
      id: "RCAA A4442/26 · A3367/26",
      fir: "RCAA 타이베이 FIR",
      cat: "비행시험 공역차단",
      type: "off",
      alt: "SFC ~ FL450",
      valid: "DEC 1-4·7-11·14-18·21-23·29-31 매일 0200-0300Z (10·11일은 0200-0300Z 중단)",
      desc: "타이베이 Area B(SFC~FL450) 차단 및 A1/M750/W4 우회로. 우리 창(16:45–21:28Z)은 0120–0300Z 밖 → 미적용.",
      geo: { shape: "polygon", points: [[24.1667, 120.5167], [23.9000, 120.4000], [23.5000, 120.0000], [23.6333, 119.8333], [24.1667, 120.3667]] }
    },
    {
      id: "RCAA AIP ENR 3.2 · 3.1-5",
      fir: "RCAA 타이베이 FIR",
      cat: "고도제한 FL290/FL300",
      type: "off",
      alt: "FL290 / FL300",
      valid: "ENR3.2: 0000-1200·2300-2359Z / ENR3.1-5: UFN",
      desc: "ENVAR M750 진입 FL290 불가(0000–1200Z·2300–2359Z), B576/SALMI 경유 타이베이 진입 FL300 불가. 우리 ENVAR 19:03Z·FL370 → 무관.",
      geo: { shape: "point", lat: 22.30, lon: 117.60 }
    },
    {
      id: "RJJJ Z2085/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "흐름관제(FL390)",
      type: "near",
      alt: "FL390 불가",
      valid: "10DEC26 19:10 ~ 22:00",
      desc: "B576/Y741/Y743로 인천 FIR 진입 편 **SALMI·LIPLO에서 FL390 불가**. 우리 LIPLO 20:00Z·FL370 → 영향 없음.",
      geo: { shape: "point", lat: 27.9917, lon: 124.0000 }
    },
    {
      id: "RJJJ Q2919/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "RNAV 항로 폐쇄",
      type: "off",
      alt: "전 고도",
      valid: "10DEC26 12:30-14:30 / 21:00-23:00",
      desc: "미야코지마 감시레이더 정비로 Y59(KAZIK-AMMEK)·Y62(KAZIK-MJC) 일부 폐쇄. 우리는 Y741/Y722 사용 → 무관(21:00–23:00Z는 착륙 시각대와 겹치나 항로 밖).",
      geo: { shape: "point", lat: 24.78, lon: 125.30 }
    },
    {
      id: "RJJJ P6229/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "이와쿠니 ITRA",
      type: "off",
      alt: "SFC ~ FL600",
      valid: "10DEC26 21:00 ~ 11DEC26 13:30",
      desc: "이와쿠니 ITRA-E/N/S·S20~S33 활성. 우리 착륙 시각대와 겹치지만 위치(132E 일대)가 항로(124~127E) 동쪽 → 무관.",
      geo: { shape: "circle", lat: 34.14, lon: 132.24, rnm: 60 }
    },
    {
      id: "RJJJ P6064 · P6046 · P6032 · P6028",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "미군 훈련구역",
      type: "off",
      alt: "SFC ~ FL600",
      valid: "06DEC26 23:00 ~ 11/12DEC26 13:00~15:00Z",
      desc: "EAGLE/TIGER 계열(24~27N 128~131E) 활성. 우리 비행 창(16:45–21:28Z)은 23:00Z 이전 종료 → 미적용, 항로도 서쪽.",
      geo: { shape: "polygon", points: [[25.89, 128.50], [25.81, 129.04], [25.74, 129.43], [25.74, 130.40], [24.66, 129.67], [24.45, 128.87], [25.52, 128.16]] }
    },
    {
      id: "RJJJ Q2943 · Q2942 · Q2941 · Q2940 · Q2939",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "조건항로(CDR)",
      type: "off",
      alt: "MEA ~",
      valid: "10DEC 10:34 ~ 11DEC 22:00",
      desc: "Z16·Z17·Z18·Z21·Z101·Z102·Z162·Z171·Z182 / L512·Z13·Z14·Z25~Z27·Z40·Z41·Z262 / Z29·Z31·Z32·Z34 CDR 설정. 우리 항로 미사용.",
      geo: { shape: "point", lat: 33.00, lon: 131.00 }
    },
    {
      id: "RJJJ P5748/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "안내",
      type: "off",
      alt: "전 고도",
      valid: "16NOV26 02:36 ~ 15FEB27 15:00",
      desc: "북한 로켓 대비 일본 자위대 요격미사일(나하·미야코지마·이시가키·요나구니) 배치 관련 주의 공지 — 후쿠오카 FIR 운항편 안내.",
      geo: { shape: "point", lat: 26.20, lon: 127.60 }
    },
    {
      id: "RKRR Z0930/26",
      fir: "RKRR 인천 FIR",
      cat: "흐름관제(FL390)",
      type: "near",
      alt: "FL390 불가",
      valid: "10DEC26 19:30 ~ 09MAR27 22:00 · DLY 1930-2200Z",
      desc: "Y722/B576로 **ATOTI 경유 RKRR 진입** 편은 FL390 불가. 우리 ATOTI 20:15Z(창 안)·FL370 → 영향 없음.",
      geo: { shape: "point", lat: 30.0033, lon: 125.1983 }
    },
    {
      id: "RKRR Z0931/26",
      fir: "RKRR 인천 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "FL330 이하",
      valid: "10DEC26 19:30 ~ 09MAR27 22:00 · DLY 1930-2200Z",
      desc: "A593 SADLI 경유 인천 착륙편 FL330 이하·동일고도 5분 분리. 우리 항로(Y722 OLMEN)와 무관.",
      geo: { shape: "point", lat: 35.20, lon: 124.50 }
    },
    {
      id: "RKRR Z0934/26",
      fir: "RKRR 인천 FIR",
      cat: "조건항로(CDR2)",
      type: "off",
      alt: "FL150 ~ FL600",
      valid: "10DEC26 13:00 ~ 21:00",
      desc: "MASTA-UPGOS·RUGMA-ANROD·BOPTA-PONIK·KARBU-LANAT CDR2 사용 가능(FPL 미적용, ATC 요청). 우리 항로 미사용.",
      geo: { shape: "line", points: [[36.7350, 126.6167], [32.0067, 125.7833]] }
    },
    {
      id: "RKRR E5712/26",
      fir: "RKRR 인천 FIR",
      cat: "임시 제한구역",
      type: "off",
      alt: "FL190 ~ FL400",
      valid: "11DEC 00:00-06:00 / 12DEC 00:30-05:30",
      desc: "36:43N~37:13N 127:59E~128:41E 임시 제한구역(LANAT-PINEV 영향). 우리 착륙(21:28Z)은 창 이전, 항로도 서쪽.",
      geo: { shape: "polygon", points: [[37.10, 127.983], [37.20, 128.517], [37.217, 128.683], [36.917, 128.683], [36.717, 128.50], [36.933, 128.05]] }
    },
    {
      id: "RKRR Z0925/26",
      fir: "RKRR 인천 FIR",
      cat: "KASS LPV 불가",
      type: "risk",
      alt: "전 고도",
      valid: "07DEC26 01:12 ~ 14DEC26 01:00",
      desc: "KASS(한국형 SBAS) LPV 접근 불가 — RNP/LPV 대신 ILS·LNAV/VNAV 사용. 우리 창 포함.",
      geo: { shape: "point", lat: 36.20, lon: 127.50 }
    },
    {
      id: "RKRR Z0906/26 · Z0511/24",
      fir: "RKRR 인천 FIR",
      cat: "GPS 불안정",
      type: "risk",
      alt: "전 고도",
      valid: "30NOV26 05:05 ~ 31DEC26 15:00 / 30MAY24 ~ UFN",
      desc: "인천 FIR GPS 신호 간헐 불안정·상실 보고. ICN/GMP에서 GPS 간섭 시 EGPWS 지형경고 과다 → **TERR OFF**(A320NEO·A220 제외, COAD02/25) 절차 준비.",
      geo: { shape: "circle", lat: 36.40, lon: 126.60, rnm: 90 }
    },
    {
      id: "RKRR D3767/26",
      fir: "RKRR 인천 FIR",
      cat: "P73 활성",
      type: "off",
      alt: "SFC ~ UNL",
      valid: "06DEC26 15:00 ~ UFN",
      desc: "서울 P73-A(반경 2NM)·P73-B(3.5NM) 금지구역 활성(기준선 이남 제외). 도심 상공, 항로 외.",
      geo: { shape: "rings", lat: 37.5847, lon: 126.9761, rings: [2, 3.5] }
    },
    {
      id: "RKRR E5495/26 · E5496/26",
      fir: "RKRR 인천 FIR",
      cat: "임시 제한구역",
      type: "off",
      alt: "SFC ~ 10,000ft",
      valid: "01DEC26 02:00 ~ 31DEC26 04:00 (0200-0400Z)",
      desc: "원주(WJU) 반경 7NM(SFC~7,000ft)·3NM(7,000~10,000ft) 임시 제한. 0200–0400Z, 우리 착륙 21:28Z → 무관.",
      geo: { shape: "circle", lat: 37.4419, lon: 127.9642, rnm: 7 }
    },
    {
      id: "RKRR Z0764/26",
      fir: "RKRR 인천 FIR",
      cat: "NAVAID U/S",
      type: "off",
      alt: "전 고도",
      valid: "15OCT26 07:25 ~ 30DEC26 16:00",
      desc: "송탄 SOT VORTAC 116.9/CH116X U/S — 대체 좌표 3705N12701E 사용. SOT를 Critical DME로 쓰는 항로는 DME/DME 불가.",
      geo: { shape: "circle", lat: 37.0833, lon: 127.0167, rnm: 20 }
    },
    {
      id: "RKRR COAD01/26",
      fir: "RKRR 인천 FIR",
      cat: "CPDLC 시범",
      type: "off",
      alt: "FL160 ~ FL599",
      valid: "30SEP26 16:00 ~ 30SEP27 15:00 · DLY 1500-1859Z",
      desc: "인천 FIR CPDLC 시범운영(대구 RKDA·인천 RKRR). FIR 진입 15분 전 로그온 권고, 지상 출발편은 이륙 전 로그온(3~5분 전 연결).",
      geo: { shape: "circle", lat: 36.50, lon: 127.30, rnm: 80 }
    },

    /* ---------- 도착 RKSI (인천) ---------- */
    {
      id: "RKSI A1831/26",
      fir: "RKSI 인천 (DEST)",
      cat: "TDWR U/S",
      type: "off",
      alt: "지상",
      valid: "11DEC26 00:00 ~ 09:00",
      desc: "공항 기상레이더(TDWR) 정비로 사용 불가. 우리 착륙 21:28Z(06:28 KST)는 창(00:00Z=09:00 KST) 이전 → 영향 없음.",
      geo: { shape: "point", lat: 37.4400, lon: 126.4500 }
    },
    {
      id: "RKSI A1592/26",
      fir: "RKSI 인천 (DEST)",
      cat: "속도제한",
      type: "near",
      alt: "10,000ft 이하",
      valid: "31OCT26 15:00 ~ 23DEC26 15:00",
      desc: "서울 TMA 10,000ft 이하 **250kt IAS** 제한. 성능상 불가하면 최소안전속도 ATC 통보 — 강하 계획 반영.",
      geo: { shape: "circle", lat: 37.3000, lon: 126.7000, rnm: 45 }
    },
    {
      id: "RKSI Z0286/26 · Z1294/25",
      fir: "RKSI 인천 (DEST)",
      cat: "스탠드 폐쇄",
      type: "off",
      alt: "지상",
      valid: "Z0286 ~24DEC26 / Z1294 ~12JAN27",
      desc: "스탠드 711(Z0286)·505(Z1294) 폐쇄. 우리 게이트 241과 무관.",
      geo: { shape: "point", lat: 37.4720, lon: 126.4470 }
    },
    {
      id: "RKSI COAD03/26",
      fir: "RKSI 인천 (DEST)",
      cat: "SID 조건점",
      type: "near",
      alt: "전 고도",
      valid: "09JUL26 00:00 ~ UFN",
      desc: "RKSI SID LNAV ARMING·400ft 미만 조기선회 문제 해결 — 프리플라이트 시 **첫 웨이포인트에 조건점(CONDITIONAL WAYPOINT) 포함 여부 확인** 필수.",
      geo: { shape: "point", lat: 37.4550, lon: 126.4300 }
    },
    {
      id: "RKSI COAD01/25 · COAD02/22 · COAD02/25",
      fir: "RKSI 인천 (DEST)",
      cat: "회사 권고",
      type: "off",
      alt: "전 고도",
      valid: "UFN",
      desc: "① 도어클로즈·PBB 분리 전 외부전원 분리 확인 ② MARS 게이트(236R·239R·258R·266L/R) 리드인 라인 주의(주게이트 실선/사이드 점선) ③ GPS 간섭 시 TERR OFF.",
      geo: { shape: "point", lat: 37.4660, lon: 126.4490 }
    },
    {
      id: "RKSI COAD04/26",
      fir: "RKSI 인천 (DEST)",
      cat: "제빙액",
      type: "off",
      alt: "지상",
      valid: "31OCT26 00:00 ~ 30APR27 23:59",
      desc: "26/27 동절기 제빙/방빙액 — KAS/AAP: KILFROST DF PLUS, ABC-S PLUS (Type 1·4).",
      geo: { shape: "point", lat: 37.4600, lon: 126.4550 }
    },

    /* ---------- 교체 RKSS (김포) ---------- */
    {
      id: "RKSS A1825/26",
      fir: "RKSS 김포 (ALTN)",
      cat: "Ice shedding",
      type: "near",
      alt: "지상",
      valid: "10DEC26 21:00 ~ UFN",
      desc: "Ice shedding 절차 시행(Ice shedding 필요 시 ATC 통보, A320NEO·A220 외 기종은 출발활주로에서 ATC 지시로 실시). 교체 사용 검토 시각(≈21:46Z)과 겹침 — 김포 교체 시 지상 대기 가능성.",
      geo: { shape: "point", lat: 37.5583, lon: 126.7906 }
    },
    {
      id: "RKSS A1768/26",
      fir: "RKSS 김포 (ALTN)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "03DEC26 14:00 ~ 16JAN27 20:00 · DLY 1400-2000Z",
      desc: "RWY 14R/32L CLSD(WIP·커퓨). 교체 사용 예상 21:46Z는 창 밖 → 14L/32R(11,811ft) 사용 가능. 32L ILS U/S(AIP SUP 80/26)로 32R 착륙.",
      geo: { shape: "circle", lat: 37.5583, lon: 126.7906, rnm: 5 }
    },
    {
      id: "RKSS A1810/26 · A1809/26",
      fir: "RKSS 김포 (ALTN)",
      cat: "ILS 하향",
      type: "near",
      alt: "접근",
      valid: "08DEC26 14:00 ~ 22DEC26 20:00",
      desc: "ILS IM(14R) 교체로 **ILS CAT III 14R → CAT I 하향**, CAT III 불가. AIP SUP 80/26: ILS 32L U/S → 이륙 32L / 착륙 32R.",
      geo: { shape: "circle", lat: 37.5500, lon: 126.8000, rnm: 5 }
    },
    {
      id: "RKSS A1353/26 · COAD02/25",
      fir: "RKSS 김포 (ALTN)",
      cat: "지상이동",
      type: "off",
      alt: "지상",
      valid: "A1353: ~14DEC26 / COAD02/25: UFN",
      desc: "스탠드 17 폐쇄(A1353). 국제선 착륙 후 'TAXI VIA ROUTE 1'(D3, P6, N1, P5 앞 정지) — K-FILE 참조. 국제선 터미널 공사로 TAXI 경로 변동 주의.",
      geo: { shape: "point", lat: 37.5650, lon: 126.7950 }
    },

    /* ---------- 3% ERA ZSPD (상하이 푸둥) ---------- */
    {
      id: "ZSPD F5080/26 · F5082/26",
      fir: "ZSPD 상하이(3% ERA)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "SFC",
      valid: "10DEC26 17:30 ~ 22:30",
      desc: "**RWY 16R/34L·17R/35L 폐쇄**(교차는 TWY R6/R4/R3/R2·P4/P1 경유). 남는 활주로는 **17L/35R(13,123ft)·16L/34R(12,467ft)** — 3% ERA로는 사용 가능하나 CAT III(34L) 불가.",
      geo: { shape: "circle", lat: 31.1443, lon: 121.8083, rnm: 5 }
    },
    {
      id: "ZSPD F4915/26",
      fir: "ZSPD 상하이(3% ERA)",
      cat: "조류",
      type: "off",
      alt: "0 ~ 300m",
      valid: "25NOV26 09:18 ~ 31MAR27 15:59",
      desc: "공항 주변 조류(0–300m, 주야간) 집중 — 착륙·이륙 시 주의.",
      geo: { shape: "circle", lat: 31.1443, lon: 121.8083, rnm: 15 }
    },

    /* ---------- 기타 ERA ---------- */
    {
      id: "VVTS A4833 · A4836 · A4837/26",
      fir: "VVTS 호치민 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "10DEC26 18:00 ~ 13DEC26 23:00 · DLY 1800-2300",
      desc: "RWY 25L/07R 폐쇄 + 활주로등·ILS(25L/07R) U/S. 우리 창 후반(18:00–21:28Z) 해당 → 교체 시 **07L/25R(10,000ft)** 만 사용.",
      geo: { shape: "circle", lat: 10.8189, lon: 106.6522, rnm: 5 }
    },
    {
      id: "VVNB A4798/26",
      fir: "VVNB 하노이 (ERA)",
      cat: "활주로 공사",
      type: "off",
      alt: "SFC",
      valid: "10DEC26 18:00 ~ 22DEC26 23:00 · DLY 1800-2300",
      desc: "주활주로 **11R/29L 이착륙 불가**(공사). 우리 창 내 → 교체 시 **11L/29R(10,499ft)** 사용. B748 등 Code F는 주활주로 폐쇄 상태.",
      geo: { shape: "circle", lat: 21.2212, lon: 105.8072, rnm: 5 }
    },
    {
      id: "VVDN A4555 · A4557 · A4558 · A4559 · A4560/26",
      fir: "VVDN 다낭 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "01DEC26 00:00 ~ 29DEC26 23:59",
      desc: "주활주로 17L/35R 이착륙·유도 불가(등화·PAPI·ILS 35R·진입등 U/S) — **17R/35L(10,003ft)** 만 사용.",
      geo: { shape: "circle", lat: 16.0439, lon: 108.1994, rnm: 5 }
    },
    {
      id: "VDTI A0198/26 · A0216/26",
      fir: "VDTI 테코 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "A0198: 19NOV26 ~ 30DEC26 · DLY 1900-2200 / A0216: 09DEC26 ~ 06FEB27",
      desc: "유일 활주로 05/23이 1900–2200Z 폐쇄(재도장) → 창 내 19:00–20:00Z 사용 불가. AD OPS 2300–2000Z. ILS 05 CAT II→CAT I 하향.",
      geo: { shape: "circle", lat: 11.3600, lon: 104.9200, rnm: 5 }
    },
    {
      id: "VHHH AIP SUP 27/25 · AIP SUP 26/26",
      fir: "VHHH 홍콩 (ERA)",
      cat: "활주로 폐쇄/운영",
      type: "off",
      alt: "SFC",
      valid: "상시 · 07L/25R 목요일 MAINT 1800-2359Z",
      desc: "10DEC(목) 07L/25R MAINT 1800–2359Z. IPA 시범(0330–0430·0800–1000Z)은 창 밖. 교체 시 07C/07R 사용.",
      geo: { shape: "circle", lat: 22.3080, lon: 113.9185, rnm: 5 }
    },
    {
      id: "RCTP AIP AMDT 04/26 · A4294/26",
      fir: "RCTP 타이베이 (ERA)",
      cat: "활주로/조류",
      type: "off",
      alt: "SFC",
      valid: "상시 (05L/23R 0300-0330 · 05R/23L 0400-0430Z) / 조류 2100-1100",
      desc: "일일 폐쇄는 창 밖. 조류 집중(21:00–11:00Z, 0–1,500ft) — 우리 창과 겹침, 교체 시 조류 주의.",
      geo: { shape: "circle", lat: 25.0777, lon: 121.2328, rnm: 5 }
    },
    {
      id: "ROAH H4556 · H4460 · H4426 · H4419 · H4420/26",
      fir: "ROAH 나하 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "10DEC 해당: H4556 18L/36R 1400-2130Z 폐쇄",
      desc: "10DEC은 **18L/36R 폐쇄(1400–2130Z)** → 18R/36L(8,858ft)만. ILS 36R U/S(H4426은 11일부터). 교체 시 단일 활주로·등화 제한 유의.",
      geo: { shape: "circle", lat: 26.1958, lon: 127.6459, rnm: 5 }
    },
    {
      id: "RJFF F1364 · F1329 · F1318~F1321/26",
      fir: "RJFF 후쿠오카 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "10DEC 1330-2130Z (양 활주로)",
      desc: "10DEC은 **16R/34L(08-20)·16L/34R(04-07,10-31) 모두 1330–2130Z 폐쇄** + ILS 4개 모두 U/S(VMC only). 창 내 사용 불가(21:30Z 이후만 가능).",
      geo: { shape: "circle", lat: 33.5859, lon: 130.4506, rnm: 5 }
    },
    {
      id: "RORS M1540/26 · M1310/26",
      fir: "RORS 시모지시마 (ERA)",
      cat: "등화 U/S",
      type: "off",
      alt: "SFC",
      valid: "M1540: ~17FEB27 / M1310: ~15DEC26",
      desc: "17/35 RCLL U/S, PALS 17 일부 U/S(교대 점등, 진입등 900m) — 등화 제한 상태로 사용 가능.",
      geo: { shape: "circle", lat: 24.8267, lon: 125.1447, rnm: 5 }
    },
    {
      id: "RKPC A1650/26 · A1628/26 · Z0446/26",
      fir: "RKPC 제주 (ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "05NOV26 ~ 28DEC26 · DLY 1400-2100Z",
      desc: "13/31·07/25 모두 1400–2100Z 폐쇄 → 창(16:45–21:28Z) 내 사용 불가(21:00Z 이후 가능). ILS 07/DME 교체(Z0446)로 ILS Z/Y CAT I·II 절차만.",
      geo: { shape: "circle", lat: 33.5104, lon: 126.4911, rnm: 5 }
    },

    /* ---------- 기상 / OFP Release note ---------- */
    {
      id: "OFP CB (ZJSA)",
      fir: "싼야 FIR (LENKO 부근)",
      cat: "적란운(CB)",
      type: "risk",
      alt: "상단 FL330",
      valid: "TANNA 01:00 ~ LENKO 01:21 (17:45~18:06Z)",
      desc: "SIGWX·ASC 차트에 TANNA~LENKO 부근 **OCNL CB 상단 FL330**. 계획 순항 FL370은 상단 위이나, CB 수직 발달·선회류 주의, 15~20NM 회피 여유. ZJSA SIGMET 6(EMBD TS 상단 FL400)은 15:45Z 만료 → 출발 전 재확인.",
      geo: { shape: "polygon", points: [[17.41, 110.30], [19.00, 111.00], [19.20, 112.30], [17.80, 112.30], [17.30, 111.20]] }
    },
    {
      id: "OFP TURB (ATOTI~NIRAT)",
      fir: "RJJJ / RKRR 접경",
      cat: "심한 터뷸런스",
      type: "risk",
      alt: "FL320 ~ FL390",
      valid: "ATOTI 03:30 ~ NIRAT 03:44 (20:15~20:29Z)",
      desc: "ASC(터뷸런스) 차트에 **ATOTI~NIRAT 구간 SEV** 표시, RJJJ SIGMET R03(SEV TURB FL320/390, 14:01Z 만료)와 정합. 도착 전 강하 구간 — 시트벨트 사인·기내 브리핑, 착륙 전 재확인(ATIS/SIGMET).",
      geo: { shape: "line", points: [[30.0033, 125.1983], [32.0650, 126.0583]] }
    },
    {
      id: "OFP TURB (JP 동쪽)",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "심한 터뷸런스",
      type: "off",
      alt: "FL320 ~ FL390",
      valid: "RJJJ SIGMET R03: 10DEC 10:01 ~ 14:01Z",
      desc: "28:20N~37:00N 128:30E~147:00E SEV TURB(FL320/390). 항로 동쪽(일본 상공)이며 만료 14:01Z로 우리 창 이전 — 참고용.",
      geo: { shape: "polygon", points: [[28.33, 129.50], [30.50, 128.50], [34.50, 135.00], [37.00, 147.00], [32.00, 147.00]] }
    },
    {
      id: "OFP CB (일본 동쪽)",
      fir: "RJJJ / 서태평양",
      cat: "적란운(CB)",
      type: "off",
      alt: "상단 FL400",
      valid: "SIGWX 10DEC 18:00Z",
      desc: "홋카이도 동쪽 해상 OCNL CB 상단 FL400. 항로(124~127E)에서 동쪽으로 이탈 — 무관.",
      geo: { shape: "circle", lat: 42.50, lon: 146.50, rnm: 60 }
    }
  ]
};
