/* KE 0460 DAD → ICN · 2026-12-06(일) 출발편
   출처: KOREAN AIR NOTAM PACKAGE 3 (PRINTED AT 06DEC26 1201Z) · OFP PLAN 2567 · Crewlink Doc. Package
   좌표: NOTAM 본문 좌표를 우선 사용, 항로 웨이포인트는 OFP 항로도 기준. */
window.NOTAM_FLIGHT = {
  id: "ke460-2026-12-06",
  title: "KE 460 (DAD → ICN)",
  badge: "NOTAM 3 지도",
  meta: "OFP 06DEC26 1201Z · HL7584 (333) · ETD 1715Z / 00:15 ICT · 파란선: OFP 항로 · 빨강/노랑: NOTAM 3 구역",
  docTitle: "KE 460 (DAD → ICN) NOTAM 3 지도",

  route: {
    name: "OFP PLAN 2567",
    note: "VVDN BUNT2G BUNTA A1 IKELA..MORTU..NOBAD..ENVAR M750 ANLOT B1 APU..DRAKE Q11 WP900 L4 LIPLO Y741 ATOTI Y722 OLMEN..RKSI",
    points: [
      { name: "VVDN", lat: 16.0439, lon: 108.1994, major: true, label: true },
      { name: "BUNTA", lat: 16.67, lon: 109.10 },
      { name: "IKELA", lat: 18.67, lon: 111.50, label: true },
      { name: "MORTU", lat: 19.65, lon: 112.90 },
      { name: "NOBAD", lat: 20.55, lon: 114.50 },
      { name: "ENVAR", lat: 22.92, lon: 117.50, label: true },
      { name: "ANLOT", lat: 24.30, lon: 119.50 },
      { name: "APU", lat: 25.18, lon: 121.52, label: true },
      { name: "DRAKE", lat: 27.00, lon: 123.50 },
      { name: "WP900", lat: 29.00, lon: 124.50 },
      { name: "LIPLO", lat: 30.00, lon: 125.00, label: true },
      { name: "ATOTI", lat: 31.30, lon: 125.40, label: true },
      { name: "OLMEN", lat: 35.10, lon: 126.10 },
      { name: "RKSI", lat: 37.4602, lon: 126.4407, major: true, label: true }
    ]
  },

  alternate: { name: "RKSS (ALTN)", lat: 37.5583, lon: 126.7906 },

  types: {
    near: { label: "항로 근접/영향", color: "#ef4444" },
    risk: { label: "GPS/고위험", color: "#f59e0b" },
    off:  { label: "항로 이탈/무관", color: "#94a3b8" }
  },

  notams: [
    {
      id: "ZJSA A4848/26",
      fir: "ZJSA 싼야 FIR",
      cat: "흐름관제(CTOT)",
      type: "near",
      alt: "전 고도",
      valid: "21SEP26~20MAR27",
      desc: "싼야 FIR 통과 항공기는 CTOT(계산된 이륙시각) 절차 적용. 출발 슬롯 준수 — EET ZJSA 00:16.",
      geo: { shape: "circle", lat: 17.80, lon: 110.30, rnm: 40 }
    },
    {
      id: "VHHK AIP SUP 21/26",
      fir: "VHHK 홍콩 FIR",
      cat: "종적분리 5분",
      type: "near",
      alt: "순항 고도",
      valid: "매일 1600-2030Z",
      desc: "A1/PBN P901 → ENVAR M750 인천행 항공기는 IKELA에서 5분 이상 종적분리. 통과 ≈1755Z(적용 시간대).",
      geo: { shape: "circle", lat: 18.67, lon: 111.50, rnm: 25 }
    },
    {
      id: "VHHK A2117/26",
      fir: "VHHK 홍콩 FIR",
      cat: "고도제한 FL390",
      type: "near",
      alt: "FL390 불가",
      valid: "매일 1700-2030Z",
      desc: "IKELA 진입·ENVAR 경유 RKRR 진입 시 IKELA FL390 불가. 계획 FL370 → 해당 없음.",
      geo: { shape: "line", points: [[18.67, 111.50], [22.92, 117.50]] }
    },
    {
      id: "RCAA A3295/26",
      fir: "RCAA 타이베이 FIR",
      cat: "고도제한 FL390",
      type: "near",
      alt: "FL390 불가",
      valid: "매일 1800-2100Z",
      desc: "M750 북행 인천 진입 시 ENVAR FL390 불가. 계획 FL370 → 해당 없음.",
      geo: { shape: "circle", lat: 22.92, lon: 117.50, rnm: 25 }
    },
    {
      id: "RJJJ Z1622/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "고도제한 FL390",
      type: "near",
      alt: "FL390 불가",
      valid: "매일 1910-2200Z",
      desc: "B576/Y741/Y743 인천 진입 시 SALMI·LIPLO FL390 불가. LIPLO 통과 ≈1937Z, 계획 FL370 → 해당 없음.",
      geo: { shape: "circle", lat: 30.00, lon: 125.00, rnm: 25 }
    },
    {
      id: "RKRR Z0670/26",
      fir: "RKRR 인천 FIR",
      cat: "고도제한 FL390",
      type: "near",
      alt: "FL390 불가",
      valid: "09SEP26~09DEC26 · 1930-2200Z",
      desc: "Y722/B576 ATOTI 경유 RKRR 진입 시 FL390 불가. ATOTI 통과 ≈1944Z, 계획 FL370 → 해당 없음.",
      geo: { shape: "circle", lat: 31.30, lon: 125.40, rnm: 25 }
    },
    {
      id: "RKRR Z0906/26",
      fir: "RKRR 인천 FIR",
      cat: "GPS 불안정",
      type: "risk",
      alt: "전 고도",
      valid: "30NOV26~31DEC26 15:00Z",
      desc: "인천 FIR 내 GPS 신호 간헐 불안정/상실 보고. EGPWS 과다경고 시 TERR OFF 절차 유의.",
      geo: { shape: "circle", lat: 36.40, lon: 126.60, rnm: 90 }
    },
    {
      id: "VVDN A4555/26",
      fir: "VVDN 다낭",
      cat: "활주로 폐쇄",
      type: "risk",
      alt: "SFC",
      valid: "01DEC26~29DEC26 23:59Z",
      desc: "주활주로 17L/35R 폐쇄 — 17R/35L(10,003ft)만 사용. ILS 35R·PAPI·진입등 U/S, TWY E2/E3/E7/G2 폐쇄.",
      geo: { shape: "circle", lat: 16.0439, lon: 108.1994, rnm: 5 }
    },
    {
      id: "RKRR D3767/26",
      fir: "RKRR 인천 FIR",
      cat: "P73 활성",
      type: "off",
      alt: "SFC~UNL",
      valid: "06DEC 1500Z~UFN",
      desc: "서울 P73-A(반경 2NM)·P73-B(3.5NM) 금지구역 활성(기준선 이남 제외). 항로 외 도심 상공.",
      geo: { shape: "rings", lat: 37.5847, lon: 126.9761, rings: [2, 3.5] }
    },
    {
      id: "RKRR D3764/26",
      fir: "RKRR 인천 FIR",
      cat: "P73 해제",
      type: "off",
      alt: "SFC~UNL",
      valid: "06DEC 1500Z~UFN",
      desc: "기존 P73 금지구역 DEACTIVATED — 위 D3767로 A/B 재설정.",
      geo: { shape: "point", lat: 37.6150, lon: 127.0150 }
    },
    {
      id: "RKRR Z0764/26",
      fir: "RKRR 인천 FIR",
      cat: "NAVAID U/S",
      type: "off",
      alt: "전 고도",
      valid: "15OCT26~30DEC26 16:00Z",
      desc: "송탄 SOT VORTAC 116.9/CH116X U/S — 대체 3705N12701E. SOT를 Critical DME로 쓰는 항로 DME/DME 불가.",
      geo: { shape: "circle", lat: 37.0833, lon: 127.0167, rnm: 20 }
    },
    {
      id: "RCAA A3367/26",
      fir: "RCAA 타이베이 FIR",
      cat: "비행시험 차단",
      type: "off",
      alt: "SFC~FL450",
      valid: "DEC 1-4·7-11·14-18·21-23·29-31 매일 0200-0300Z",
      desc: "타이베이 Area B(SFC~FL450) 차단 및 우회로(A1·M750·B1 등). 우리 창 1715-2111Z 미겹침.",
      geo: {
        shape: "polygon",
        points: [[24.1667, 120.5167], [23.9000, 120.4000], [23.5000, 120.0000], [23.6333, 119.8333], [24.1667, 120.3667]]
      }
    },
    {
      id: "RJJJ P6114/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "군/훈련구역",
      type: "off",
      alt: "SFC~FL600",
      valid: "06DEC 2100Z~07DEC 1330Z",
      desc: "이와쿠니 ITRA(P6114) 및 US MIL ACT(P6083·P6082 OCTAGON, 06DEC 2330Z~0430Z). 우리 통과(1930-2045Z) 후 시작.",
      geo: { shape: "circle", lat: 34.10, lon: 132.20, rnm: 30 }
    }
  ]
};
