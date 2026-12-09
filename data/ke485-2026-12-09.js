/* KE 0485 ICN → PQC · 2026-12-09(수) 출발편
   출처: KOREAN AIR NOTAM PACKAGE 1·2·3 (PRINTED AT 09DEC26 0517Z) · OFP PLAN 4604 · Crewlink Doc. Package
   좌표: NOTAM 본문 좌표를 우선 사용, 항로 웨이포인트는 OFP Nav Log 의 LAT/LONG 사용. */
window.NOTAM_FLIGHT = {
  id: "ke485-2026-12-09",
  title: "KE 485 (ICN → PQC)",
  badge: "NOTAM 3 지도",
  meta: "OFP PLAN 4604 · HL7554 (333) · ETD 0925Z / 18:25 KST · ETA 1455Z / 22:55 ICT · 파란선: OFP 항로 · 빨강/노랑: 항로 영향 · 회색: 항로 외",
  docTitle: "KE 485 (ICN → PQC) NOTAM 3 지도",
  footer: "출처: KOREAN AIR NOTAM PACKAGE 1·2·3 · PRINTED AT 09DEC26 0517Z",

  route: {
    name: "OFP PLAN 4604",
    note: "RKSI..BOPTA Z51 BEDES Y711 MUGUS Y742 SALMI Q11 TACLE Q12 KABAM N892 MIMUX N500 TSH W17 TUNPO TUNP3F VVPQ",
    points: [
      { name: "RKSI", lat: 37.4602, lon: 126.4407, major: true, label: true },
      { name: "BOPTA", lat: 36.7350, lon: 126.6167, label: true },
      { name: "BEDES", lat: 36.1517, lon: 126.8117 },
      { name: "MANGI", lat: 35.5033, lon: 126.7417 },
      { name: "TOC", lat: 35.3700, lon: 126.7300, label: true },
      { name: "DALSU", lat: 35.1250, lon: 126.7017 },
      { name: "NULDI", lat: 34.4200, lon: 126.6283, label: true },
      { name: "KIDOS", lat: 33.8417, lon: 126.5667 },
      { name: "PANSI", lat: 33.0033, lon: 126.2067 },
      { name: "PONIK", lat: 32.0067, lon: 125.7833 },
      { name: "KANKA", lat: 31.5317, lon: 125.5850 },
      { name: "MUGUS", lat: 30.0017, lon: 124.9533, label: true },
      { name: "SUBTA", lat: 28.9533, lon: 124.5100 },
      { name: "SALMI", lat: 28.3150, lon: 124.0000, label: true },
      { name: "MUNNA", lat: 26.7883, lon: 123.0000 },
      { name: "DRAKE", lat: 25.6150, lon: 122.0783, label: true },
      { name: "TINHO", lat: 24.3533, lon: 122.0283 },
      { name: "TACLE", lat: 22.9933, lon: 121.5883, label: true },
      { name: "ZUBAT", lat: 21.7833, lon: 120.5583 },
      { name: "KABAM", lat: 21.0000, lon: 119.8800, label: true },
      { name: "MIGUG", lat: 15.2733, lon: 114.0000, label: true },
      { name: "MONBO", lat: 14.5000, lon: 113.4283 },
      { name: "MIMUX", lat: 11.3050, lon: 111.1033, label: true },
      { name: "PTH", lat: 10.9283, lon: 108.0717 },
      { name: "TSH", lat: 10.8183, lon: 106.6500, label: true },
      { name: "TUNPO", lat: 10.0617, lon: 104.5900, label: true },
      { name: "GUKNU", lat: 10.2967, lon: 103.8183 },
      { name: "VVPQ", lat: 10.1697, lon: 103.9933, major: true, label: true }
    ]
  },

  alternate: { name: "VDTI (ALTN)", lat: 11.3600, lon: 104.9200 },
  era: { name: "VVDN (3% ERA)", lat: 16.0439, lon: 108.1994 },

  types: {
    near: { label: "항로 근접/영향", color: "#ef4444" },
    risk: { label: "GPS/고위험", color: "#f59e0b" },
    off:  { label: "항로 이탈/무관", color: "#94a3b8" }
  },

  notams: [
    /* ---------- 출발 ICN ---------- */
    {
      id: "RKSI A1819/26",
      fir: "RKSI 인천 (DEP)",
      cat: "장애물(크레인)",
      type: "near",
      alt: "지상 ~ 258ft AMSL",
      valid: "08DEC26 00:17 ~ 09DEC26 16:00",
      desc: "임시 크레인 372935.88N 1263027.52E, 반경 60M, 높이 78.6M/257.9FT AMSL. 출발 창(08:25~10:25Z) 전체 겹침 — 이륙·SID 상승 시 주의.",
      geo: { shape: "circle", lat: 37.4933, lon: 126.5076, rnm: 1 }
    },
    {
      id: "RKSI A1677/26",
      fir: "RKSI 인천 (DEP)",
      cat: "조류 집중",
      type: "near",
      alt: "SFC~500ft",
      valid: "13NOV26 09:00 ~ 09DEC26 09:00",
      desc: "계절 조류(기러기·두루미, 최대 4kg, 50~500마리). 출발 09:25Z 보다 25분 앞(09:00Z)에 종료 — 이륙 직후 조류 충돌 주의.",
      geo: { shape: "circle", lat: 37.4602, lon: 126.4407, rnm: 12 }
    },
    {
      id: "RKSI COAD03/26",
      fir: "RKSI 인천 (DEP)",
      cat: "SID 조건점",
      type: "near",
      alt: "전 고도",
      valid: "09JUL26 00:00 ~ UFN",
      desc: "RKSI SID LNAV ARMING·400ft 미만 조기 선회 문제 해결됨. 프리플라이트 시 첫 웨이포인트에 조건점(CONDITIONAL WAYPOINT) 포함 여부 확인 필수.",
      geo: { shape: "point", lat: 37.4550, lon: 126.4300 }
    },
    {
      id: "RKSI Z0286/26 · Z1294/25",
      fir: "RKSI 인천 (DEP)",
      cat: "스탠드 폐쇄",
      type: "off",
      alt: "지상",
      valid: "Z0286: ~24DEC26 00:00 / Z1294: ~12JAN27 15:00",
      desc: "스탠드 711(Z0286)·505(Z1294) 폐쇄. 우리 게이트 264와 무관.",
      geo: { shape: "point", lat: 37.4720, lon: 126.4470 }
    },
    {
      id: "RKSI COAD02/22",
      fir: "RKSI 인천 (DEP)",
      cat: "MARS 게이트",
      type: "off",
      alt: "지상",
      valid: "24JAN22 06:00 ~ UFN",
      desc: "MARS 게이트(236R·239R·258R·266L/R 등) 진입 시 메인/사이드 리드인 라인 혼동 주의 — 주게이트 실선, 사이드 점선. 게이트 264는 해당 없음.",
      geo: { shape: "point", lat: 37.4660, lon: 126.4490 }
    },

    /* ---------- 인천 FIR / 항로 ---------- */
    {
      id: "RKRR Z0906/26",
      fir: "RKRR 인천 FIR",
      cat: "GPS 불안정",
      type: "risk",
      alt: "전 고도",
      valid: "30NOV26 05:05 ~ 31DEC26 15:00",
      desc: "인천 FIR 내 GPS 신호 간헐 불안정/상실 보고. EGPWS 지형경고 과다 시 TERR OFF 절차(COAD02/25) 적용.",
      geo: { shape: "circle", lat: 36.40, lon: 126.60, rnm: 90 }
    },
    {
      id: "RKRR Z0929/26",
      fir: "RKRR 인천 FIR",
      cat: "조건항로(CDR2)",
      type: "near",
      alt: "FL150~FL600",
      valid: "09DEC26 13:00 ~ 21:00",
      desc: "BOPTA-PONIK 등 CDR2 사용 가능(1300-2100Z). 우리 BOPTA 통과 09:32Z → 창 이전이라 해당 없음. FPL에는 미적용, 필요 시 ATC 요청.",
      geo: { shape: "line", points: [[36.7350, 126.6167], [32.0067, 125.7833]] }
    },
    {
      id: "RKRR Z0670/26 · Z0671/26",
      fir: "RKRR 인천 FIR",
      cat: "흐름관제(FL390)",
      type: "off",
      alt: "FL330/FL390",
      valid: "09SEP26 19:30 ~ 09DEC26 22:00 (1930-2200Z)",
      desc: "Y722/B576 ATOTI 진입 FL390 불가, A593 SADLI 착륙편 FL330 이하·5분 분리. 우리 항로·시간대(09:25-14:55Z) 모두 무관.",
      geo: { shape: "circle", lat: 31.30, lon: 125.40, rnm: 30 }
    },
    {
      id: "RKRR D3767/26",
      fir: "RKRR 인천 FIR",
      cat: "P73 활성",
      type: "off",
      alt: "SFC~UNL",
      valid: "06DEC26 15:00 ~ UFN",
      desc: "서울 P73-A(반경 2NM)·P73-B(3.5NM) 금지구역 활성(기준선 이남 제외). 도심 상공, 항로 외.",
      geo: { shape: "rings", lat: 37.5847, lon: 126.9761, rings: [2, 3.5] }
    },
    {
      id: "RKRR E5495/26 · E5496/26",
      fir: "RKRR 인천 FIR",
      cat: "임시 제한구역",
      type: "off",
      alt: "SFC~10,000ft",
      valid: "01DEC26 02:00 ~ 31DEC26 04:00 (0200-0400Z)",
      desc: "원주(WJU) 반경 7NM(SFC~7000ft)·3NM(7000~10000ft) 임시 제한. 야간(0200-0400Z), 우리 창 무관.",
      geo: { shape: "circle", lat: 37.4419, lon: 127.9642, rnm: 7 }
    },
    {
      id: "RKRR Z0764/26",
      fir: "RKRR 인천 FIR",
      cat: "NAVAID U/S",
      type: "off",
      alt: "전 고도",
      valid: "15OCT26 07:25 ~ 30DEC26 16:00",
      desc: "송탄 SOT VORTAC 116.9/CH116X U/S — 대체 3705N12701E. SOT를 Critical DME로 쓰는 항로는 DME/DME 불가.",
      geo: { shape: "circle", lat: 37.0833, lon: 127.0167, rnm: 20 }
    },
    {
      id: "RKRR CHINA SUP 16/21",
      fir: "RKRR / 상하이 ACC",
      cat: "관제이관",
      type: "off",
      alt: "전 고도",
      valid: "24MAR23 16:00 ~ UFN",
      desc: "AKARA-FUKUE 회랑 인천↔상하이 ACC 이관: 서경 125E 기준, SADLI/125E에서 주파수 변경. 우리 항로는 동쪽으로 이탈.",
      geo: { shape: "point", lat: 33.00, lon: 125.00 }
    },

    /* ---------- 후쿠오카 / 타이베이 / 마닐라 ---------- */
    {
      id: "RJJJ Z1622/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "흐름관제(FL390)",
      type: "near",
      alt: "FL390 불가",
      valid: "10SEP26 19:10 ~ 09DEC26 22:00 (1910-2200Z)",
      desc: "B576/Y741/Y743 인천 진입 시 SALMI·LIPLO FL390 불가. 우리 SALMI 통과 10:56Z → 창 이전, 계획 FL360이라 무관.",
      geo: { shape: "circle", lat: 28.3150, lon: 124.0000, rnm: 25 }
    },
    {
      id: "RJJJ P6180/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "군 훈련공역",
      type: "off",
      alt: "SFC~FL600",
      valid: "08DEC26 22:00 ~ 09DEC26 13:30",
      desc: "이와쿠니 ITRA(ITRA-E/N/S 계열) 활성 — 09DEC 13:30Z까지. 이와쿠니(34N 132E) 일대, 우리 항로 동쪽 외곽.",
      geo: { shape: "circle", lat: 34.14, lon: 132.24, rnm: 45 }
    },
    {
      id: "RJJJ P6064 · P6046 · P6032 · P6028",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "미군 활동구역",
      type: "off",
      alt: "SFC~FL600",
      valid: "06DEC26 23:00 ~ 11/12DEC26 13:00~15:00Z",
      desc: "EAGLE-CENTER/EAST·TIGER-CENTER/EAST/WEST (24~27N 128~130E). 우리 항로는 122~124E로 서쪽, 미적용.",
      geo: { shape: "polygon", points: [[25.89, 128.50], [25.81, 129.04], [25.74, 129.43], [25.74, 130.40], [24.66, 129.67], [24.45, 128.87], [25.52, 128.16]] }
    },
    {
      id: "RJJJ Y1368/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "전 고도",
      valid: "09DEC26 03:30 ~ 16:00",
      desc: "타이베이(RCTP) 출발편 대상 출발허가시각(CTOT) 발부. 우리는 통과편이라 무관.",
      geo: { shape: "point", lat: 27.50, lon: 128.50 }
    },
    {
      id: "RCAA A4427/26",
      fir: "RCAA 타이베이 FIR",
      cat: "흐름관제(FL390)",
      type: "off",
      alt: "FL390 불가",
      valid: "09DEC26 18:00 ~ 08MAR27 21:00 (1800-2100Z)",
      desc: "M750 북행 ENVAR FL390 불가. ENVAR는 우리 항로 밖이고 시간대도 무관.",
      geo: { shape: "point", lat: 22.9167, lon: 117.5000 }
    },
    {
      id: "RCAA A3367/26",
      fir: "RCAA 타이베이 FIR",
      cat: "비행시험 차단",
      type: "off",
      alt: "SFC~FL450",
      valid: "DEC 1-4·7-11·14-18·21-23·29-31 매일 0200-0300Z",
      desc: "타이베이 Area B(SFC~FL450) 차단 및 A1/M750/W4 우회로. 우리 창(09:25-14:55Z)·항로 모두 미해당.",
      geo: { shape: "polygon", points: [[24.1667, 120.5167], [23.9000, 120.4000], [23.5000, 120.0000], [23.6333, 119.8333], [24.1667, 120.3667]] }
    },
    {
      id: "RCAA AIP ENR 3.2",
      fir: "RCAA 타이베이 FIR",
      cat: "고도제한 FL290",
      type: "off",
      alt: "FL290 불가",
      valid: "UFN · 0000-1200 / 2300-2359Z",
      desc: "ENVAR RNAV M750 진입 시 FL290 불가. 우리 항로 미사용.",
      geo: { shape: "point", lat: 22.9167, lon: 117.5000 }
    },
    {
      id: "RPHI B6502 · B6503 · B6504 · B6505/26",
      fir: "RPHI 마닐라 FIR",
      cat: "화산 경보(VA)",
      type: "off",
      alt: "SFC~FL110",
      valid: "09DEC26 00:08 ~ 10DEC26 01:00",
      desc: "Taal(LVL1)·Bulusan(LVL1)·Mayon(LVL3)·Kanlaon(LVL2) 화산 경보 — 저고도(SFC~FL110) 회피 권고. 우리는 FL360으로 14~22N 통과, 화산은 남쪽.",
      geo: { shape: "polygon", points: [[14.02, 120.98], [13.25, 123.70], [12.77, 124.05], [10.40, 123.12], [14.02, 120.98]] }
    },

    /* ---------- 도착 PQC ---------- */
    {
      id: "VVPQ A4495/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "SFC",
      valid: "23NOV26 00:00 ~ 22FEB27 23:59",
      desc: "RWY 10R/28L TEMPO 폐쇄 — 도착은 10L/28R(10,827ft) 사용. AIP SUP 54/26 신설 활주로 공사.",
      geo: { shape: "circle", lat: 10.1697, lon: 103.9933, rnm: 6 }
    },
    {
      id: "VVPQ A4496/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "유도로 폐쇄",
      type: "near",
      alt: "지상",
      valid: "23NOV26 00:00 ~ 22FEB27 23:59",
      desc: "TWY S1·S2·S4·S5·S6·S8·S9 TEMPO 폐쇄 — 착륙 후 지상이동 경로 제한.",
      geo: { shape: "circle", lat: 10.1697, lon: 103.9933, rnm: 2.5 }
    },
    {
      id: "VVPQ A4511/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "스탠드 제한",
      type: "near",
      alt: "지상",
      valid: "26NOV26 00:00 ~ 23FEB27 23:59",
      desc: "기존 APN 스탠드(3~14, 13A)와 1C 확장 APN(15~19)은 TWY A1 경유 TAX OPS 절차 사용 불가.",
      geo: { shape: "point", lat: 10.1750, lon: 103.9900 }
    },
    {
      id: "VVPQ J1408/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "GPS RAIM",
      type: "risk",
      alt: "전 고도",
      valid: "08DEC26 16:00 ~ 11DEC26 16:00",
      desc: "RNP-0.3 RAIM 예측 — 'NO GPS OUTAGES PREDICTED'. RNP 접근 사용에 지장 없음.",
      geo: { shape: "point", lat: 10.1600, lon: 104.0100 }
    },
    {
      id: "VVPQ COAD06/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "GPWS TERR DB",
      type: "off",
      alt: "전 고도",
      valid: "29OCT26 00:00 ~ UFN",
      desc: "신설 10L/28R TERR DB 미탑재 기재 한정(A330은 HL8001만) — 우리 기재 HL7554는 해당 없음.",
      geo: { shape: "point", lat: 10.1500, lon: 103.9800 }
    },
    {
      id: "VVPQ A3540/26",
      fir: "VVPQ 푸꾸옥 (DEST)",
      cat: "주파수",
      type: "off",
      alt: "전 고도",
      valid: "01OCT26 00:00 ~ UFN",
      desc: "푸꾸옥 APP 주파수 — 주 120.375, 예비 119.575, 비상 121.5 (AIP SUP 50/26).",
      geo: { shape: "point", lat: 10.1400, lon: 104.0200 }
    },

    /* ---------- 교체 / 3% ERA ---------- */
    {
      id: "VDTI A0198/26",
      fir: "VDTI 테코(ALTN)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "19NOV26 09:31 ~ 30DEC26 22:00 · DLY 1900-2200",
      desc: "RWY 05/23 RCL·EDGE 도장 작업으로 1900-2200Z 폐쇄. 교체 사용 예상 15:23Z → 창 밖.",
      geo: { shape: "circle", lat: 11.3600, lon: 104.9200, rnm: 5 }
    },
    {
      id: "VVDN A4555/26 외 6건",
      fir: "VVDN 다낭(3% ERA)",
      cat: "활주로 폐쇄",
      type: "off",
      alt: "SFC",
      valid: "01DEC26 00:00 ~ 29DEC26 23:59",
      desc: "3% ERA 다낭 주활주로 17L/35R 폐쇄(등화·PAPI·ILS 35R·진입등 U/S, TWY E2/E3/E7/G2 폐쇄) — 17R/35L(10,003ft)만 사용.",
      geo: { shape: "circle", lat: 16.0439, lon: 108.1994, rnm: 5 }
    },
    {
      id: "ZJSA A4848/26",
      fir: "ZJSA 싼야 FIR",
      cat: "흐름관제(CTOT)",
      type: "near",
      alt: "전 고도",
      valid: "21SEP26 01:38 ~ 20MAR27 15:59",
      desc: "싼야 FIR 통과 전 항공기 CTOT(계산된 이륙시각) 절차 적용. EET ZJSA 0346(≈13:11Z) 진입 — 출발 슬롯 준수 필요.",
      geo: { shape: "circle", lat: 17.00, lon: 112.50, rnm: 60 }
    },
    {
      id: "VVHM A4517/26",
      fir: "VVHM 호치민 FIR",
      cat: "항로 중단",
      type: "off",
      alt: "전 고도",
      valid: "26NOV26 00:00 ~ 23DEC26 23:59",
      desc: "ATS RTE W18 일시 중단(VCA-XUTHO-QL). 우리는 W17 TSH-TUNPO 사용 → 무관.",
      geo: { shape: "line", points: [[10.8183, 106.6500], [10.0617, 104.5900]] }
    },

    /* ---------- 기상 위험구역(OFP Release note) ---------- */
    {
      id: "OFP TURB",
      fir: "출발 상승 구간",
      cat: "중간 터뷸런스",
      type: "risk",
      alt: "상단 FL400",
      valid: "RKSI 00:00~NULDI 00:32 (09:25~09:57Z)",
      desc: "MOD TURB TOP FL400 — 인천 출발~NULDI(00:32) 구간. 이륙 후 상승 중 착좌·시트벨트 계획.",
      geo: { shape: "line", points: [[37.4602, 126.4407], [34.4200, 126.6283]] }
    },
    {
      id: "OFP CB-1",
      fir: "타이베이~남중국해",
      cat: "적란운(CB)",
      type: "risk",
      alt: "상단 FL370",
      valid: "SALMI 01:31 ~ DRAKE 01:59 (10:56~11:24Z)",
      desc: "OCNL CB TOP FL370 — SALMI~DRAKE 구간. 계획 순항 FL360과 같은 고도까지 발달, 10~20NM 회피 여유 필요.",
      geo: { shape: "line", points: [[28.3150, 124.0000], [25.6150, 122.0783]] }
    },
    {
      id: "OFP CB-2",
      fir: "베트남 남부(도착 전)",
      cat: "적란운(CB)",
      type: "risk",
      alt: "상단 FL440",
      valid: "TSH 04:57 ~ GUKNU 05:25 (14:22~14:50Z)",
      desc: "OCNL CB TOP FL440 — TSH~GUKNU 구간. 도착 강하 직전 강한 CB, VVPQ TEMPO TSRA(11-15Z)와 연계.",
      geo: { shape: "line", points: [[10.8183, 106.6500], [10.2967, 103.8183]] }
    }
  ]
};
