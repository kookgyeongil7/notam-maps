/* KE 2001 ICN → HKG · 2026-12-14(월) 출발편
   출처: KOREAN AIR NOTAM PACKAGE 1·2·3 (PRINTED AT 13DEC26 1803Z) · OFP PLAN 2885 · Crewlink Doc. Package · SIGMET(aviationweather isigmet 13DEC 20:20Z경)
   좌표: NOTAM 본문 좌표 우선, 항로 웨이포인트는 OFP Nav Log LAT/LONG. */
window.NOTAM_FLIGHT = {
  id: "ke2001-2026-12-14",
  title: "KE 2001 (ICN → HKG)",
  badge: "NOTAM 3 지도",
  meta: "OFP PLAN 2885 · HL7586 (A333) · ETD 2310Z / 08:10 KST · ETA 0228Z / 10:28 HKT · FL340 → FL370(MANGI) → FL380(DALSU) · 파란선 OFP 항로 · 빨강 항로 영향 · 노랑 GPS/기상 위험 · 회색 항로 외",
  docTitle: "KE 2001 (ICN → HKG) NOTAM 3 지도",
  footer: "출처: KOREAN AIR NOTAM PACKAGE 1·2·3 · PRINTED AT 13DEC26 1803Z · SIGMET 13DEC 20:20Z",

  route: {
    name: "OFP PLAN 2885",
    note: "RKSI DCT BOPTA Z51 BEDES Y711 MANGI/N0482F380 Y711 MUGUS Y742 SALMI Q11 DRAKE A1 ELATO V522 ABBEY DCT VHHH",
    points: [
      { name: "RKSI", lat: 37.4633, lon: 126.44, major: true, label: true },
      { name: "BOPTA", lat: 36.735, lon: 126.6167 },
      { name: "MOXID", lat: 36.3867, lon: 126.7333 },
      { name: "BEDES", lat: 36.1517, lon: 126.8117 },
      { name: "ELPOS", lat: 35.9033, lon: 126.785 },
      { name: "TOC", lat: 35.79, lon: 126.77, label: true },
      { name: "MANGI", lat: 35.5033, lon: 126.7417, label: true },
      { name: "DALSU", lat: 35.125, lon: 126.7017, label: true },
      { name: "NULDI", lat: 34.42, lon: 126.6283 },
      { name: "DOTOL", lat: 34.255, lon: 126.61 },
      { name: "KIDOS", lat: 33.8417, lon: 126.5667 },
      { name: "REMOS", lat: 33.435, lon: 126.3917 },
      { name: "PANSI", lat: 33.0033, lon: 126.2067 },
      { name: "DOMKO", lat: 32.48, lon: 125.9833 },
      { name: "PONIK", lat: 32.0067, lon: 125.7833 },
      { name: "IKEDO", lat: 31.72, lon: 125.6633 },
      { name: "KANKA", lat: 31.5317, lon: 125.585 },
      { name: "BONSO", lat: 30.4783, lon: 125.1483 },
      { name: "MUGUS", lat: 30.0017, lon: 124.9533, label: true },
      { name: "SUBTA", lat: 28.9533, lon: 124.51 },
      { name: "SALMI", lat: 28.315, lon: 124.0, label: true },
      { name: "WP900", lat: 27.6183, lon: 123.6683, label: true },
      { name: "MUNNA", lat: 26.7883, lon: 123.0 },
      { name: "SCOOP", lat: 26.5467, lon: 122.8083 },
      { name: "METRO", lat: 26.1617, lon: 122.505 },
      { name: "DRAKE", lat: 25.615, lon: 122.0783, label: true },
      { name: "ANNNA", lat: 25.5717, lon: 122.0217 },
      { name: "APU", lat: 25.1767, lon: 121.5217, label: true },
      { name: "PIDGY", lat: 24.8333, lon: 121.0783 },
      { name: "HLG", lat: 24.56, lon: 120.7267 },
      { name: "HOMEI", lat: 24.235, lon: 120.3567 },
      { name: "WUCHI", lat: 24.2017, lon: 120.3183 },
      { name: "SWORD", lat: 24.0033, lon: 120.095 },
      { name: "MKG", lat: 23.595, lon: 119.6367, label: true },
      { name: "KADLO", lat: 22.955, lon: 118.5417, label: true },
      { name: "ANPOG", lat: 22.605, lon: 117.955 },
      { name: "ELATO", lat: 22.3333, lon: 117.5, label: true },
      { name: "MAGOG", lat: 22.2967, lon: 115.825 },
      { name: "TOD", lat: 22.29, lon: 115.77, label: true },
      { name: "ENPET", lat: 22.2933, lon: 115.69 },
      { name: "FISHA", lat: 22.2833, lon: 115.3367 },
      { name: "ABBEY", lat: 22.27, lon: 114.9233 },
      { name: "VHHH", lat: 22.3083, lon: 113.915, major: true, label: true }
    ]
  },

  alternate: { name: "ZGSZ (ALTN · 89NM)", lat: 22.6393, lon: 113.8106 },
  era: { name: "ZGSZ (3% ERA)", lat: 22.6393, lon: 113.8106 },

  types: {
    near: { label: "항로 근접/영향", color: "#ef4444" },
    risk: { label: "GPS/기상 위험", color: "#f59e0b" },
    off:  { label: "항로 이탈/무관", color: "#94a3b8" }
  },

  notams: [
    {
      id: "RKSI A1592/26",
      fir: "RKSI 인천 (DEP)",
      cat: "속도제한",
      type: "near",
      alt: "전 고도",
      valid: "31OCT26 15:00 ~ 23DEC26 15:00",
      desc: "서울 TMA 10,000ft 이하 250kt IAS 제한. SID 속도 준수, 성능상 불가 시 ATC에 최소안전속도 통보.",
      geo: {"shape": "circle", "lat": 37.5233, "lon": 126.44, "rnm": 7}
    },
    {
      id: "RKSI Z0286/26",
      fir: "RKSI 인천 (DEP)",
      cat: "스탠드 폐쇄",
      type: "off",
      alt: "지상",
      valid: "10JUN26 16:00 ~ 24DEC26 00:00",
      desc: "스탠드 711 폐쇄(임시시설 공사). 오늘 게이트 222(Spot 222) — 무관.",
      geo: {"shape": "circle", "lat": 37.4905, "lon": 126.5024, "rnm": 7}
    },
    {
      id: "RKSI Z1294/25",
      fir: "RKSI 인천 (DEP)",
      cat: "스탠드 폐쇄",
      type: "off",
      alt: "지상",
      valid: "24DEC25 16:00 ~ 12JAN27 15:00",
      desc: "스탠드 505 운영 제한 폐쇄. 게이트 222 무관.",
      geo: {"shape": "circle", "lat": 37.428, "lon": 126.4966, "rnm": 7}
    },
    {
      id: "RKSI Z0511/24",
      fir: "RKSI 인천 (DEP)",
      cat: "GPS 불안정",
      type: "risk",
      alt: "전 고도",
      valid: "30MAY24 01:15 ~ UFN",
      desc: "인천 FIR(인천·서울) GPS 간섭·상실 보고. 간섭 안내 시 EGPWS TERR OVRD/TERR OFF(인천 출·도착 한정).",
      geo: {"shape": "circle", "lat": 37.4041, "lon": 126.429, "rnm": 7}
    },
    {
      id: "RKSI COAD03/26",
      fir: "RKSI 인천 (DEP)",
      cat: "SID LNAV",
      type: "near",
      alt: "전 고도",
      valid: "09JUL26 00:00 ~ UFN",
      desc: "SID LNAV ARMING·400ft 이하 조기선회는 FMS NDB 업데이트로 해결. 프리플라이트에서 첫 웨이포인트 CONDITIONAL WAYPOINT 삽입 확인 필수.",
      geo: {"shape": "circle", "lat": 37.4449, "lon": 126.3734, "rnm": 7}
    },
    {
      id: "RKSI COAD04/26",
      fir: "RKSI 인천 (DEP)",
      cat: "제빙",
      type: "off",
      alt: "지상",
      valid: "31OCT26 00:00 ~ 30APR27 23:59",
      desc: "26/27 동절기 제빙액 KILFROST DF PLUS / ABC-S PLUS(Type 1,4).",
      geo: {"shape": "circle", "lat": 37.5058, "lon": 126.3906, "rnm": 7}
    },
    {
      id: "RKSI COAD01/25 · COAD02/22",
      fir: "RKSI 인천 (DEP)",
      cat: "회사 권고",
      type: "off",
      alt: "지상",
      valid: "UFN",
      desc: "출발 전 오버헤드 ELEC 패널 외부전원 분리 확인 / MARS 게이트 리드인 주의(솔리드=메인, 대시=사이드).",
      geo: {"shape": "circle", "lat": 37.5203, "lon": 126.4618, "rnm": 7}
    },
    {
      id: "RKSI COAD02/25",
      fir: "RKSI 인천 (DEP)",
      cat: "GPWS",
      type: "risk",
      alt: "전 고도",
      valid: "21MAY25 00:00 ~ UFN",
      desc: "GPS 간섭 통보 시 EGPWS TERR 경고 무시(OVRD/TERR OFF) — 인천 출·도착 한정.",
      geo: {"shape": "circle", "lat": 37.4725, "lon": 126.5092, "rnm": 7}
    },
    {
      id: "RKRR Z0764/26",
      fir: "RKRR 인천 FIR",
      cat: "NAVAID U/S",
      type: "near",
      alt: "전 고도",
      valid: "15OCT26 07:25 ~ 30DEC26 16:00",
      desc: "송탄 VORTAC SOT U/S. 대체 3705N12701E, SOT를 critical DME로 쓰는 항로는 DME/DME 불가.",
      geo: {"shape": "circle", "lat": 36.26, "lon": 127.6, "rnm": 7}
    },
    {
      id: "RKRR Z0925/26",
      fir: "RKRR 인천 FIR",
      cat: "GPS/접근",
      type: "risk",
      alt: "전 고도",
      valid: "07DEC26 01:12 ~ 14DEC26 01:00",
      desc: "KASS LPV 사용 불가(14DEC 01:00Z까지). 출발 2310Z가 이 구간 안 — LPV 대신 ILS/LNAV-VNAV.",
      geo: {"shape": "circle", "lat": 36.2272, "lon": 127.6624, "rnm": 7}
    },
    {
      id: "RKRR E5742/26",
      fir: "RKRR 인천 FIR",
      cat: "임시 제한구역",
      type: "near",
      alt: "7,000ft~FL430",
      valid: "13DEC 22:50 ~ 20DEC 02:30 (13일 2250-2330Z)",
      desc: "임시 제한구역 활성(35:00N 127:18E~128:22E). 이륙 2310Z가 창 안. 항로는 E126 계열로 구역 서쪽 약 60NM — 이탈 확인.",
      geo: {"shape": "polygon", "points": [[35.0, 127.3039], [35.0, 128.375], [34.825, 128.3583], [34.1464, 127.3036], [35.0, 127.3039]]}
    },
    {
      id: "RKRR E5740/26",
      fir: "RKRR 인천 FIR",
      cat: "임시 제한구역",
      type: "near",
      alt: "FL200~FL430",
      valid: "13~18DEC (2330-2359Z)",
      desc: "동일 구역 FL200~FL430 상향 활성(2330-2359Z). 23:30Z 이후 상승과 시간 겹침 — 횡적 분리 확인.",
      geo: {"shape": "polygon", "points": [[35.0, 127.3039], [35.0, 128.375], [34.825, 128.3583], [34.1464, 127.3036], [35.0, 127.3039]]}
    },
    {
      id: "RKRR D3767/26",
      fir: "RKRR 인천 FIR",
      cat: "금지구역",
      type: "off",
      alt: "SFC~UNL",
      valid: "06DEC26 15:00 ~ UFN",
      desc: "서울 P73-A(2NM)·P73-B(3.5NM) 활성 — 이륙 후 남동진 항로 무관.",
      geo: {"shape": "circle", "lat": 36.1647, "lon": 127.6566, "rnm": 7}
    },
    {
      id: "RKRR COAD01/26",
      fir: "RKRR 인천 FIR",
      cat: "CPDLC",
      type: "off",
      alt: "FL160~FL599",
      valid: "DLY 1500-1859Z",
      desc: "인천 FIR CPDLC 시험(LOG ON RKRR/RKDA). 출발 2310Z는 운영시간 밖.",
      geo: {"shape": "circle", "lat": 36.1408, "lon": 127.589, "rnm": 7}
    },
    {
      id: "RKRR CHINA SUP 16/21",
      fir: "RKRR 인천 FIR",
      cat: "ATS 배치",
      type: "off",
      alt: "전 고도",
      valid: "24MAR23 16:00 ~ UFN",
      desc: "AKARA-FUKUE 회랑 관제 이관(125E·SADLI) — 우리 항로 미사용.",
      geo: {"shape": "circle", "lat": 36.1816, "lon": 127.5334, "rnm": 7}
    },
    {
      id: "RJJJ P6268/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "임시구역(군)",
      type: "off",
      alt: "SFC~FL600",
      valid: "13DEC 22:00 ~ 14DEC 13:30",
      desc: "이와쿠니 ITRA 활성(SFC~FL600, 132E). 항로 동쪽 300NM 이상 — 무관.",
      geo: {"shape": "circle", "lat": 31.56, "lon": 134.0, "rnm": 7}
    },
    {
      id: "RJJJ P6251/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "임시구역(군)",
      type: "off",
      alt: "SFC~FL600",
      valid: "13~19DEC (2300/1500Z)",
      desc: "EAGLE-EAST 훈련구역(24:39~25:44N 129:39~130:55E) — 항로 남동쪽 이탈.",
      geo: {"shape": "polygon", "points": [[25.7453, 130.5003], [25.7108, 130.9244], [25.1539, 130.4914], [24.9464, 130.2981], [24.6639, 129.6653], [25.7453, 130.5003]]}
    },
    {
      id: "RJJJ P6160/26 · P6232/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "임시구역(군)",
      type: "off",
      alt: "SFC~FL600",
      valid: "13~19DEC",
      desc: "TIGER-CENTER·EAGLE-CENTER 훈련구역(24~28N 128~132E) — 항로 동쪽 250NM, 무관.",
      geo: {"shape": "polygon", "points": [[26.3692, 128.5783], [26.79, 129.0672], [27.6461, 130.5636], [27.6425, 130.9317], [27.6276, 132.0372], [27.4436, 131.9947], [26.1822, 130.8433], [26.3692, 128.5783]]}
    },
    {
      id: "RJJJ P6155/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "임시구역(군)",
      type: "off",
      alt: "SFC~FL600",
      valid: "13~19DEC",
      desc: "EAGLE-CENTER 훈련구역(24:23~25:53N 128:09~130:30E) — 항로 남동쪽, 무관.",
      geo: {"shape": "polygon", "points": [[25.8921, 128.5], [25.81, 129.0386], [25.7361, 129.4311], [25.7458, 130.4036], [25.7453, 130.5003], [24.6639, 129.6653], [24.38, 129.4603], [25.5186, 128.1647], [25.8921, 128.5]]}
    },
    {
      id: "RJJJ P5748/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "북한 미사일",
      type: "risk",
      alt: "SFC~UNL",
      valid: "16NOV26 02:36 ~ 15FEB27 15:00",
      desc: "북한 로켓 대비 자위대 요격미사일 배치(나하·미야코·이시가키·요나구니) — 후쿠오카 FIR 특별 주의.",
      geo: {"shape": "circle", "lat": 31.5272, "lon": 134.0624, "rnm": 7}
    },
    {
      id: "RJJJ Z2088/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "FL390",
      valid: "1910-2200Z",
      desc: "B576/Y741/Y743 북행 인천 진입편 SALMI·LIPLO FL390 불가 — 우리는 남행, 무관.",
      geo: {"shape": "circle", "lat": 31.4647, "lon": 134.0566, "rnm": 7}
    },
    {
      id: "RJJJ Q2975 · Q2974 · Q2973 · Q2970/26",
      fir: "RJJJ 후쿠오카 FIR",
      cat: "CDR/PACOTS",
      type: "off",
      alt: "전 고도",
      valid: "13~14DEC",
      desc: "PACOTS 트랙 1~3, CDR(Z13·Z14·Z16~Z18·Z21·Z25~Z27·Z29~Z34·Z40·Z41·Z101·Z102·Z162·Z171·Z182·Z262·L512) — 항로 미사용.",
      geo: {"shape": "circle", "lat": 31.4408, "lon": 133.989, "rnm": 7}
    },
    {
      id: "RCAA A4468/26 · A3367/26",
      fir: "RCAA 타이베이 FIR",
      cat: "차단구역 B",
      type: "near",
      alt: "SFC~FL450",
      valid: "14DEC 0120-0300Z (14일 SUSPENDED)",
      desc: "비행시험 차단구역 B(24:10N 120:31E~23:30N 120:00E) 및 대체항로. **14DEC는 구역 0200-0300Z·대체항로 0120-0300Z 모두 SUSPENDED** — 오늘 미적용. 새 NOTAM으로 재개 확인.",
      geo: {"shape": "polygon", "points": [[24.1667, 120.5167], [23.9, 120.4], [23.5, 120.0], [23.6333, 119.8333], [24.1667, 120.3667], [24.1667, 120.5167]]}
    },
    {
      id: "RCAA A4427/26",
      fir: "RCAA 타이베이 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "FL390",
      valid: "1800-2100Z",
      desc: "M750 북행 인천 진입편 ENVAR FL390 불가 — 우리 남행·FL380, 무관.",
      geo: {"shape": "circle", "lat": 24.56, "lon": 121.3, "rnm": 7}
    },
    {
      id: "RCAA A0135/25",
      fir: "RCAA 타이베이 FIR",
      cat: "NAVAID U/S",
      type: "off",
      alt: "전 고도",
      valid: "17JAN25 ~ 31DEC26",
      desc: "루다오 VOR GID U/S(DME 정상) — B591 구간은 NDB GI 사용, 항로 밖.",
      geo: {"shape": "circle", "lat": 24.5272, "lon": 121.3624, "rnm": 7}
    },
    {
      id: "RCAA AIP ENR 3.2 / 3.1-5",
      fir: "RCAA 타이베이 FIR",
      cat: "고도 제한",
      type: "off",
      alt: "FL290/FL300",
      valid: "UFN",
      desc: "ENVAR M750 FL290 제한, B576/SALMI 남행 FL300 불가 — 우리 항로 A1/Q11, 무관.",
      geo: {"shape": "circle", "lat": 24.4647, "lon": 121.3566, "rnm": 7}
    },
    {
      id: "RCAA AIP ENR 1.8.13",
      fir: "RCAA 타이베이 FIR",
      cat: "ADS-B",
      type: "near",
      alt: "FL290 이상",
      valid: "31DEC19 00:00 ~ UFN",
      desc: "타이베이 FIR FL290 이상 ADS-B OUT 필수(미장착 시 FL280 이하). 기재 장비(SUR/RSP180) 확인.",
      geo: {"shape": "circle", "lat": 24.4408, "lon": 121.289, "rnm": 7}
    },
    {
      id: "VHHK AIP SUP 21/26 · A2884/26",
      fir: "VHHK 홍콩 FIR",
      cat: "흐름관제",
      type: "off",
      alt: "FL390",
      valid: "1600-2030Z / 1700-2030Z",
      desc: "IKELA 5분 종방향 분리·IKELA FL390 불가 — 모두 홍콩→인천 북행편 대상, 우리는 남행 입항.",
      geo: {"shape": "circle", "lat": 21.46, "lon": 114.6, "rnm": 7}
    },
    {
      id: "VHHK A2532/26",
      fir: "VHHK 홍콩 FIR",
      cat: "FLAS",
      type: "off",
      alt: "전 고도",
      valid: "09NOV26 00:00 ~ UFN",
      desc: "A470·M503 FLAS 변경 — 항로 미사용.",
      geo: {"shape": "circle", "lat": 21.4272, "lon": 114.6624, "rnm": 7}
    },
    {
      id: "VHHH A2899/26",
      fir: "VHHH 홍콩 (DEST)",
      cat: "NAVAID U/S",
      type: "near",
      alt: "전 고도",
      valid: "14DEC 02:00 ~ 04:00Z",
      desc: "TUNG LUNG DVOR/DME 'TD' 116.1 U/S. **착륙 예정 0228Z가 정확히 이 창 안** — TD 기반 절차·정보 불가, RNAV/ATC 벡터 기준.",
      geo: {"shape": "circle", "lat": 22.3683, "lon": 113.915, "rnm": 7}
    },
    {
      id: "VHHH AIP SUP 27/25",
      fir: "VHHH 홍콩 (DEST)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "지상",
      valid: "주간 스케줄(UFN)",
      desc: "폐쇄 프로그램: 07R/25L 매주 월·수·토 1800-2359Z MAINT, 07L/25R 월·수·토 1800-2259Z STANDBY, 07C/25C 일·금 1800-2359Z MAINT. 14DEC는 월요일 — 우리 착륙 0228Z는 창 밖.",
      geo: {"shape": "circle", "lat": 22.3355, "lon": 113.9774, "rnm": 7}
    },
    {
      id: "VHHH AIP SUP 26/26",
      fir: "VHHH 홍콩 (DEST)",
      cat: "IPA 시험",
      type: "near",
      alt: "전 고도",
      valid: "DLY 0330-0430Z·0800-1000Z",
      desc: "독립평행접근 시험: 남쪽 활주로(07R/25L)는 RNP AR 승인 기재만 착륙. 비현지 운영사는 교통상황에 따라 배정. 우리 착륙 0228Z는 운영시간 밖.",
      geo: {"shape": "circle", "lat": 22.273, "lon": 113.9716, "rnm": 7}
    },
    {
      id: "VHHH COAD01/25",
      fir: "VHHH 홍콩 (DEST)",
      cat: "RNP AR 자격",
      type: "near",
      alt: "전 고도",
      valid: "20AUG25 00:00 ~ UFN",
      desc: "RNP(AR) 인증 A330: HL8002/8003/8025/8026/8027만. **HL7586 미인증** → RNP Z/Y (AR) 사용 불가, ILS/LNAV-VNAV 사용.",
      geo: {"shape": "circle", "lat": 22.2491, "lon": 113.904, "rnm": 7}
    },
    {
      id: "VHHH COAD02/22",
      fir: "VHHH 홍콩 (DEST)",
      cat: "유사 콜사인",
      type: "near",
      alt: "전 고도",
      valid: "31OCT25 00:00 ~ UFN",
      desc: "유사 콜사인 KE314/KE214, **KE2022/KE2002/KE2042**. 같은 기재가 12:35L KE2002로 이어짐 — 교신 혼동 특히 주의.",
      geo: {"shape": "circle", "lat": 22.2899, "lon": 113.8484, "rnm": 7}
    },
    {
      id: "VHHH AIC 30/24",
      fir: "VHHH 홍콩 (DEST)",
      cat: "접근 절차",
      type: "near",
      alt: "전 고도",
      valid: "11NOV24 00:00 ~ UFN",
      desc: "RWY25R ILS: **TOPUN 통과 후에만 ILS 모드 engage**. RNP Z RWY25R / LOC RWY25R 요청 가능.",
      geo: {"shape": "circle", "lat": 22.3508, "lon": 113.8656, "rnm": 7}
    },
    {
      id: "VHHH A2819/26 · A2554/26 · A2887/26",
      fir: "VHHH 홍콩 (DEST)",
      cat: "유도로/기타",
      type: "off",
      alt: "지상·SFC~296ft",
      valid: "02~17DEC / DLY 2200-2359Z",
      desc: "TWY Z(Z1~E) 코드 E 등급(A330 사용 가능) / 드론 운영 2200-2359Z(창 밖) / ILS 25R RNAV TRANSITION 차트.",
      geo: {"shape": "circle", "lat": 22.3653, "lon": 113.9368, "rnm": 7}
    },
    {
      id: "VHHH J1412/26",
      fir: "VHHH 홍콩 (DEST)",
      cat: "GPS RAIM",
      type: "risk",
      alt: "전 고도",
      valid: "12DEC26 16:00 ~ 15DEC26 16:00",
      desc: "RNP-0.3 RAIM — **NO GPS OUTAGES PREDICTED**.",
      geo: {"shape": "circle", "lat": 22.3175, "lon": 113.9842, "rnm": 7}
    },
    {
      id: "ZGSZ G5342/26",
      fir: "ZGSZ 선전 (ALTN)",
      cat: "조류",
      type: "near",
      alt: "0~450m",
      valid: "05DEC26 02:35 ~ 28FEB27 15:59",
      desc: "공항 반경 8km 조류·철새(집중 2200-0100Z·0900-1200Z, 남북 이동). 교체 착륙 시 조류 주의.",
      geo: {"shape": "circle", "lat": 22.6993, "lon": 113.8106, "rnm": 7}
    },
    {
      id: "ZGSZ G4980/26",
      fir: "ZGSZ 선전 (ALTN)",
      cat: "HUD CAT I",
      type: "near",
      alt: "전 고도",
      valid: "06NOV26 02:35 ~ 04MAY27 15:59",
      desc: "전 활주로 HUD SPECIAL CAT I U/S — HUD 저시정 접근 불가.",
      geo: {"shape": "circle", "lat": 22.6665, "lon": 113.873, "rnm": 7}
    },
    {
      id: "ZGSZ G5425 · G5424 · G5423/26",
      fir: "ZGSZ 선전 (ALTN)",
      cat: "접근 MOCA",
      type: "near",
      alt: "전 고도",
      valid: "10DEC26 01:50 ~ 23DEC26 15:59",
      desc: "RNP ILS/DME Z RWY34R·34L·33 중간접근 MOCA 530→**550m(QNH)** 상향.",
      geo: {"shape": "circle", "lat": 22.604, "lon": 113.8672, "rnm": 7}
    },
    {
      id: "ZGSZ G5483/26 · G5104/26 · G5105/26",
      fir: "ZGSZ 선전 (ALTN)",
      cat: "유도로·스탠드",
      type: "off",
      alt: "지상",
      valid: "13DEC26 17:00 ~ 14DEC26 22:00 (1700-2200Z)",
      desc: "TWY W1(W~343) DLY 1700-2200Z 폐쇄(우리 창 밖) / 다수 스탠드 폐쇄·날개폭 24m 제한.",
      geo: {"shape": "circle", "lat": 22.5801, "lon": 113.7996, "rnm": 7}
    },
    {
      id: "RKPC A1650/26 · A1628/26",
      fir: "RKPC 제주 (ERA)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "지상",
      valid: "05NOV26 ~ 28DEC26 (DLY 1400-2100Z)",
      desc: "13/31·07/25 **두 활주로 모두 1400-2100Z 폐쇄**(WIP, 사전통보 10/60분). 비행창 2310-0228Z는 창 밖 → 사용 가능.",
      geo: {"shape": "circle", "lat": 33.5709, "lon": 126.4931, "rnm": 7}
    },
    {
      id: "RKPC Z0446/26 · A1760/26",
      fir: "RKPC 제주 (ERA)",
      cat: "ILS U/S",
      type: "near",
      alt: "전 고도",
      valid: "05AUG26 16:00 ~ 14APR27 16:00",
      desc: "RWY07 ILS/DME 교체 U/S(ILS/LOC Z·Y CAT I/II 절차 U/S), TGS 이륙 불가·RVR 150m 미만 이륙 금지.",
      geo: {"shape": "circle", "lat": 33.5381, "lon": 126.5555, "rnm": 7}
    },
    {
      id: "ROAH H4556/26 · H4426/26",
      fir: "ROAH 나하 (ERA)",
      cat: "활주로·ILS",
      type: "near",
      alt: "지상·전 고도",
      valid: "14~18DEC 1400/2130 · 14-16일 ILS 1400/2100",
      desc: "RWY18L/36R 공사 폐쇄·ILS 36R U/S(14DEC 해당). 비행창은 창 밖 → 18R/36L(8,858ft) 사용, 정밀접근 제한.",
      geo: {"shape": "circle", "lat": 26.2558, "lon": 127.6459, "rnm": 7}
    },
    {
      id: "RJFF F1364/26 · F1329/26",
      fir: "RJFF 후쿠오카 (ERA)",
      cat: "활주로 폐쇄",
      type: "near",
      alt: "지상",
      valid: "04/08DEC26 ~ 31DEC26 (DLY 1330-2130Z)",
      desc: "14DEC 16L/34R·16R/34L **양쪽 모두 1330-2130Z 폐쇄**(사전허가 1시간 전). 비행창은 창 밖.",
      geo: {"shape": "circle", "lat": 33.6459, "lon": 130.4507, "rnm": 7}
    },
    {
      id: "RJFF F1318~F1321/26",
      fir: "RJFF 후쿠오카 (ERA)",
      cat: "ILS U/S",
      type: "near",
      alt: "전 고도",
      valid: "07DEC26 ~ 29JAN27 (14-18일 1330/2100)",
      desc: "34R ILS·34L/16R LOC·16L ILS-LOC/GP 모두 U/S(VMC ONLY) — 14DEC 해당. 교체 사용 시 정밀접근 불가.",
      geo: {"shape": "circle", "lat": 33.6131, "lon": 130.5131, "rnm": 7}
    },
    {
      id: "RORS M1540/26 · M1310/26",
      fir: "RORS 시모지시마 (ERA)",
      cat: "등화 U/S",
      type: "near",
      alt: "전 고도",
      valid: "~17FEB27 / ~15DEC26 10:30",
      desc: "RCLL U/S, RWY17 PALS 일부 U/S(900m 교대 점등) — 야간·저시동 제한.",
      geo: {"shape": "circle", "lat": 24.8867, "lon": 125.1453, "rnm": 7}
    },
    {
      id: "RCTP AIP AMDT 04/26 · A4294/26",
      fir: "RCTP 타이베이 (ERA)",
      cat: "활주로·조류",
      type: "near",
      alt: "지상·0~1,500ft",
      valid: "UFN / 2100-1100Z",
      desc: "05L/23R 0300-0330Z·05R/23L 0400-0430Z 폐쇄(창 밖) / 조류 집중 2100-1100Z, 접근경로 0-1,500ft.",
      geo: {"shape": "circle", "lat": 25.1377, "lon": 121.2328, "rnm": 7}
    },
    {
      id: "SECY COAD08/26",
      fir: "SECY 보안정보",
      cat: "보안경보",
      type: "off",
      alt: "전 고도",
      valid: "30NOV26 15:00 ~ 31DEC26 14:59",
      desc: "전 해외·국내 ALERT 4(MODERATE). ALERT 1·2·3·5 없음 — 통상 보안 임무.",
      geo: {"shape": "circle", "lat": 37.6265, "lon": 126.978, "rnm": 7}
    },
    {
      id: "RKRR SIGMET U05",
      fir: "SIGMET · RKRR",
      cat: "SEV TURB",
      type: "risk",
      alt: "FL130~FL260",
      valid: "13DEC 17:00 ~ 21:00Z",
      desc: "인천 FIR 심한난류(32~36N 124~130E, FL130-260). **출발 전 21:00Z 만료** — 상승 구간 최신 SIGMET 재확인.",
      geo: {"shape": "polygon", "points": [[33.25, 123.9831], [35.9667, 129.0333], [35.9167, 130.8667], [34.6333, 129.15], [32.4833, 127.4833], [32.45, 126.8167], [29.9667, 125.3833], [29.9833, 123.9831], [33.25, 123.9831]]}
    },
    {
      id: "RKRR SIGMET T05",
      fir: "SIGMET · RKRR",
      cat: "SEV ICE",
      type: "risk",
      alt: "FL110~FL170",
      valid: "13DEC 17:00 ~ 21:00Z",
      desc: "인천 FIR 심한착빙(31~37N 125~133E, FL110-170). 21:00Z 만료 — 이륙 전 확인.",
      geo: {"shape": "polygon", "points": [[37.4167, 133.5333], [37.15, 128.8333], [35.5, 127.1833], [33.7667, 125.3], [31.25, 126.4], [37.4167, 133.5333]]}
    },
    {
      id: "RCAA SIGMET 2",
      fir: "SIGMET · RCAA",
      cat: "EMBD TS",
      type: "risk",
      alt: "~FL410",
      valid: "13DEC 17:00 ~ 21:00Z",
      desc: "타이베이 FIR 내재 뇌우(23:30N 119E~26N 124E, 상단 FL410). **우리 항로(DRAKE~APU~HLG~MKG)와 동일 구역** — 21:00Z 만료되나 출발 전 갱신 SIGMET 필수.",
      geo: {"shape": "polygon", "points": [[23.5, 119.0], [26.0, 124.0], [24.0, 124.0], [22.0, 119.0], [23.5, 119.0]]}
    },
    {
      id: "RJJJ SIGMET A05",
      fir: "SIGMET · RJJJ",
      cat: "EMBD TS",
      type: "risk",
      alt: "~FL460",
      valid: "13DEC 17:10 ~ 21:10Z",
      desc: "후쿠오카 FIR 내재 뇌우(31~36N 134~140E) — 항로 동쪽 600NM, 무관.",
      geo: {"shape": "polygon", "points": [[31.4, 134.7167], [33.5333, 134.7], [36.2167, 139.85], [33.1333, 140.7833], [31.4, 134.7167]]}
    },
    {
      id: "RPHI SIGMET 5",
      fir: "SIGMET · RPHI",
      cat: "VA(화산재)",
      type: "off",
      alt: "SFC~FL090",
      valid: "13DEC 18:15 ~ 14DEC 00:15Z",
      desc: "마닐라 FIR 칸라온 화산재(10:25N 123:08E, 남서 이동) — 항로 남쪽 700NM, 무관.",
      geo: {"shape": "circle", "lat": 10.4167, "lon": 123.1333, "rnm": 35}
    },
    {
      id: "전 세계 TC SIGMET",
      fir: "SIGMET · 기타",
      cat: "태풍",
      type: "off",
      alt: "전 고도",
      valid: "13DEC",
      desc: "우리 FIR·ERA에 태풍 SIGMET 없음(TC BERTRAND·YANI는 모리셔스·오클랜드 해역).",
      geo: {"shape": "circle", "lat": 20.0, "lon": 135.0, "rnm": 120}
    }
  ]
};
