/* KE NOTAM 3 지도 — 공용 렌더러
   data/*.js 가 window.NOTAM_FLIGHT 를 정의하면 이 스크립트가 페이지를 그린다.
   새 비행편 추가: data/<편명>-<날짜>.js 작성 + 페이지 HTML 한 장 복사(데이터 경로만 교체). */
(function () {
  "use strict";

  var data = window.NOTAM_FLIGHT;
  if (!data || typeof L === "undefined") return;

  var TYPES = data.types || {};
  var TYPE_ORDER = ["near", "risk", "off"];
  var MOBILE_BREAK = 760;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function colorOf(type) {
    return (TYPES[type] && TYPES[type].color) || "#94a3b8";
  }
  function labelOf(type) {
    return (TYPES[type] && TYPES[type].label) || type;
  }
  function isMobile() {
    return window.innerWidth < MOBILE_BREAK;
  }

  /* ---------------- shell ---------------- */
  var app = document.getElementById("app");
  app.innerHTML =
    '<header class="header">' +
      '<div class="title-row">' +
        '<span class="plane" aria-hidden="true">✈️</span>' +
        '<span class="flight">' + esc(data.title) + "</span>" +
        '<span class="badge">' + esc(data.badge) + "</span>" +
      "</div>" +
      '<div class="meta">' + esc(data.meta) + "</div>" +
    "</header>" +
    '<nav class="filters" id="filters" aria-label="NOTAM 필터"></nav>' +
    '<div class="layout">' +
      '<div class="map-pane"><div id="map" role="application" aria-label="NOTAM 3 지도"></div></div>' +
      '<section class="list-pane">' +
        '<div class="list-head"><span>NOTAM 3 구역 목록</span>' +
          '<span class="list-count" id="listCount"></span></div>' +
        '<div class="list" id="list"></div>' +
        '<div class="foot">' + (data.footer ? esc(data.footer) : "출처: KOREAN AIR NOTAM PACKAGE 3") + "<br>" +
          "지도 © OpenStreetMap contributors · Leaflet 1.9.4</div>" +
      "</section>" +
    "</div>";

  var filtersEl = document.getElementById("filters");
  var listEl = document.getElementById("list");
  var listCountEl = document.getElementById("listCount");

  /* ---------------- filters ---------------- */
  var counts = { all: data.notams.length };
  TYPE_ORDER.forEach(function (t) {
    counts[t] = data.notams.filter(function (n) { return n.type === t; }).length;
  });

  var FILTERS = [{ key: "all", label: "전체" }].concat(
    TYPE_ORDER.filter(function (t) { return counts[t] > 0; })
      .map(function (t) { return { key: t, label: labelOf(t) }; })
  );

  var filter = "all";
  var filterButtons = {};

  FILTERS.forEach(function (f) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pill" + (f.key === "all" ? " active" : "");
    b.dataset.f = f.key;
    b.setAttribute("aria-pressed", f.key === "all" ? "true" : "false");
    b.textContent = f.label + " (" + counts[f.key] + ")";
    b.addEventListener("click", function () { setFilter(f.key); });
    filtersEl.appendChild(b);
    filterButtons[f.key] = b;
  });

  var resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "pill reset";
  resetBtn.textContent = "전체 항로 보기";
  resetBtn.addEventListener("click", resetView);
  filtersEl.appendChild(resetBtn);

  /* ---------------- map ---------------- */
  var map = L.map("map", {
    zoomControl: true,
    minZoom: 3,
    maxZoom: 13,
    worldCopyJump: true,
    zoomSnap: 0.25
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.control.scale({ position: "bottomleft", imperial: false, maxWidth: 110 }).addTo(map);

  var routePts = data.route.points.map(function (p) { return [p.lat, p.lon]; });

  // OFP 항로: 어두운 케이싱 + 파란 본선
  L.polyline(routePts, { color: "#0b111b", weight: 7, opacity: 0.35, lineCap: "round" }).addTo(map);
  var routeLine = L.polyline(routePts, {
    color: "#38bdf8", weight: 3.2, opacity: 0.98, lineCap: "round", lineJoin: "round"
  }).addTo(map);
  routeLine.bindTooltip(data.route.name || "OFP", { sticky: true, className: "wp-label" });

  // 교체공항(RKSS) 점선
  if (data.alternate) {
    var last = data.route.points[data.route.points.length - 1];
    var altLine = L.polyline(
      [[last.lat, last.lon], [data.alternate.lat, data.alternate.lon]],
      { color: "#cbd5e1", weight: 1.6, opacity: 0.85, dashArray: "5 5" }
    ).addTo(map);
    altLine.bindTooltip(data.alternate.name, { permanent: true, direction: "right", className: "altn-label" });
  }

  // 3% ERA 공항
  if (data.era) {
    L.circleMarker([data.era.lat, data.era.lon], {
      radius: 5, color: "#a78bfa", weight: 1.6, fillColor: "#a78bfa", fillOpacity: 0.55
    }).addTo(map).bindTooltip(data.era.name, { permanent: true, direction: "left", className: "altn-label" });
  }

  // 웨이포인트
  data.route.points.forEach(function (p) {
    var marker = L.circleMarker([p.lat, p.lon], {
      radius: p.major ? 5.5 : 3.4,
      color: "#0b111b",
      weight: 1.4,
      fillColor: p.major ? "#ffffff" : "#38bdf8",
      fillOpacity: 1
    }).addTo(map);
    marker.bindTooltip(p.name, {
      permanent: !!(p.label || p.major),
      direction: "right",
      offset: [4, 0],
      className: "wp-label" + (p.major ? " major" : "")
    });
  });

  /* ---------------- NOTAM 구역 ---------------- */
  var groups = {};
  TYPE_ORDER.forEach(function (t) {
    groups[t] = L.layerGroup().addTo(map);
  });

  var selection = null;
  var suppressPopupClose = false;

  function baseStyle(n) {
    var c = colorOf(n.type);
    return { color: c, weight: 1.6, opacity: 0.9, fillColor: c, fillOpacity: 0.14 };
  }
  var SELECTED_STYLE = { weight: 3, opacity: 1, fillOpacity: 0.3 };

  data.notams.forEach(function (n) {
    var g = n.geo || {};
    var shapes = [];
    var style = baseStyle(n);

    if (g.shape === "circle") {
      shapes.push(L.circle([g.lat, g.lon], L.extend({ radius: g.rnm * 1852 }, style)));
      n._center = L.latLng(g.lat, g.lon);
    } else if (g.shape === "rings") {
      g.rings.forEach(function (r) {
        shapes.push(L.circle([g.lat, g.lon], L.extend({ radius: r * 1852 }, style)));
      });
      n._center = L.latLng(g.lat, g.lon);
    } else if (g.shape === "line") {
      shapes.push(L.polyline(g.points, L.extend({ weight: 7, opacity: 0.4, lineCap: "round" }, {
        color: colorOf(n.type)
      })));
      n._center = L.latLng(g.points[Math.floor(g.points.length / 2)]);
    } else if (g.shape === "polygon") {
      shapes.push(L.polygon(g.points, style));
      n._center = L.latLng(g.points[0]);
    } else {
      shapes.push(L.circleMarker([g.lat, g.lon], L.extend({ radius: 7 }, style)));
      n._center = L.latLng(g.lat, g.lon);
    }

    n._shapes = shapes;
    n._style = style;

    shapes.forEach(function (s) {
      s.addTo(groups[n.type]);
      s.on("click", function (e) {
        if (e.originalEvent) L.DomEvent.stopPropagation(e);
        select(n, { fromMap: true });
      });
    });
  });

  function popupHtml(n) {
    return (
      '<div class="nt-pop-id">' + esc(n.id) + "</div>" +
      '<div class="nt-pop-sub">' + esc(n.fir) + " · " + esc(n.cat) + "</div>" +
      '<div class="nt-pop-sub">유효: ' + esc(n.valid) + " · 고도: " + esc(n.alt) + "</div>" +
      '<div class="nt-pop-desc">' + esc(n.desc) + "</div>"
    );
  }

  var popup = L.popup({
    className: "nt-popup",
    maxWidth: 320,
    autoPanPadding: [18, 18],
    closeButton: true
  });

  map.on("popupclose", function () {
    if (suppressPopupClose) return;
    clearSelection();
  });
  map.on("click", function () { clearSelection(); });

  function openPopup(n) {
    suppressPopupClose = true;
    popup.setLatLng(n._center).setContent(popupHtml(n)).openOn(map);
    setTimeout(function () { suppressPopupClose = false; }, 0);
  }

  function updateStyles() {
    data.notams.forEach(function (n) {
      var selected = selection === n;
      n._shapes.forEach(function (s) {
        if (selected) s.setStyle(SELECTED_STYLE); else s.setStyle(n._style);
        if (s.bringToFront && selected) s.bringToFront();
      });
    });
  }

  /* ---------------- list ---------------- */
  function visibleNotams() {
    return filter === "all"
      ? data.notams
      : data.notams.filter(function (n) { return n.type === filter; });
  }

  var cards = {};

  function renderList() {
    var items = visibleNotams();
    listCountEl.textContent = items.length + "건";
    listEl.innerHTML = "";
    cards = {};

    items.forEach(function (n) {
      var card = document.createElement("div");
      card.className = "card" + (selection === n ? " selected" : "");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.innerHTML =
        '<div class="card-top">' +
          '<div class="card-left">' +
            '<span class="notam-id">' + esc(n.id) + "</span>" +
            '<span class="tag ' + n.type + '">' + esc(labelOf(n.type)) + "</span>" +
          "</div>" +
          '<span class="tag-cat">' + esc(n.cat) + "</span>" +
        "</div>" +
        '<div class="card-meta">' + esc(n.fir) + " · " + esc(n.alt) + " · " + esc(n.valid) + "</div>" +
        '<div class="card-desc">' + esc(n.desc) + "</div>";

      function activate() { select(n, { fromList: true, pan: true }); }
      card.addEventListener("click", activate);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); activate(); }
      });

      listEl.appendChild(card);
      cards[n.id] = card;
    });
  }

  function pickZoom(n) {
    var g = n.geo || {};
    var r = g.rnm || (g.rings ? g.rings[g.rings.length - 1] : 0);
    if (g.shape === "polygon") return 7;
    if (g.shape === "line") return 6;
    if (g.shape === "point") return 8;
    if (r && r <= 10) return 9;
    if (r && r <= 30) return 7;
    return 6;
  }

  function select(n, opts) {
    opts = opts || {};
    selection = n;
    updateStyles();
    openPopup(n);
    if (opts.pan) {
      map.flyTo(n._center, Math.max(map.getZoom(), pickZoom(n)), { duration: 0.6 });
    }
    if (cards[n.id]) {
      Object.keys(cards).forEach(function (id) { cards[id].classList.remove("selected"); });
      cards[n.id].classList.add("selected");
      if (opts.fromMap && !isMobile()) {
        cards[n.id].scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
    if (opts.fromList && isMobile()) {
      document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function clearSelection() {
    if (!selection) return;
    selection = null;
    updateStyles();
    Object.keys(cards).forEach(function (id) { cards[id].classList.remove("selected"); });
    if (map.hasLayer(popup)) map.closePopup(popup);
  }

  function setFilter(key) {
    filter = key;
    Object.keys(filterButtons).forEach(function (k) {
      var on = k === key;
      filterButtons[k].classList.toggle("active", on);
      filterButtons[k].setAttribute("aria-pressed", on ? "true" : "false");
    });

    TYPE_ORDER.forEach(function (t) { map.removeLayer(groups[t]); });
    var show = key === "all" ? TYPE_ORDER : [key];
    show.forEach(function (t) { map.addLayer(groups[t]); });

    if (selection && key !== "all" && selection.type !== key) {
      selection = null;
      map.closePopup(popup);
      updateStyles();
    }
    renderList();
  }

  var routeBounds = L.latLngBounds(routePts).pad(0.04);
  if (data.alternate) routeBounds.extend([data.alternate.lat, data.alternate.lon]);

  function resetView() {
    clearSelection();
    map.fitBounds(routeBounds, { padding: [20, 20] });
  }

  /* ---------------- start ---------------- */
  setFilter("all");
  map.fitBounds(routeBounds, { padding: [20, 20] });

  // 레이아웃이 확정된 뒤 한 번 더 맞춘다(모바일 주소창·데스크톱 그리드 높이 반영)
  function fitRoute() { map.invalidateSize(); map.fitBounds(routeBounds, { padding: [20, 20] }); }
  setTimeout(fitRoute, 150);
  window.addEventListener("load", function () { setTimeout(fitRoute, 50); });

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { map.invalidateSize(); }, 150);
  });
})();
