// ===== 資料：分類與景點／美食 =====
const CATS = [
  { name: "古蹟人文", type: "spot" },
  { name: "自然風景", type: "spot" },
  { name: "親子休閒", type: "spot" },
  { name: "正餐", type: "food" },
  { name: "點心小吃", type: "food" },
  { name: "甜點飲品", type: "food" },
];

// 停留時間（分）、雨天可行（1＝室內或有遮蔽）、營業時段（時）、適合對象（F 親子／G 朋友／C 情侶）
// ※ 以下數值皆為示意，請自行查證後修改
const TAGS = {
  東門城: [45, 0, 0, 24, "FGC"],
  新竹都城隍廟: [40, 1, 6, 21, "FGC"],
  新竹車站: [30, 1, 5, 23, "GC"],
  十七公里海岸線: [90, 0, 0, 24, "FGC"],
  新竹漁港: [60, 0, 0, 24, "FGC"],
  香山濕地: [60, 0, 0, 24, "GC"],
  青草湖: [60, 0, 0, 24, "FGC"],
  新竹動物園: [90, 0, 9, 17, "F"],
  玻璃工藝博物館: [60, 1, 9, 17, "GC"],
  遠東巨城: [120, 1, 11, 22, "FGC"],
  新竹米粉: [45, 1, 10, 21, "FGC"],
  貢丸湯: [40, 1, 10, 21, "FGC"],
  港邊海鮮: [75, 1, 11, 21, "FGC"],
  麥當勞: [40, 1, 6, 24, "F"],
  肉圓: [30, 1, 10, 20, "FGC"],
  廟口小吃: [45, 1, 10, 21, "FGC"],
  傳統冰品: [40, 1, 11, 22, "FGC"],
  在地咖啡小館: [60, 1, 10, 20, "GC"],
};

// 照片檔名與座標（座標為概略位置，請用 Google 地圖對照後自行校正）
const GEO = {
  東門城: ["dongmen.jpg", 24.8039, 120.9715],
  新竹都城隍廟: ["chenghuang.jpg", 24.8041, 120.9665],
  新竹車站: ["station.jpg", 24.8017, 120.9717],
  十七公里海岸線: ["coast17.jpg", 24.8330, 120.9130],
  新竹漁港: ["fishport.jpg", 24.8505, 120.9180],
  香山濕地: ["xiangshan.jpg", 24.7670, 120.9020],
  青草湖: ["qingcao.jpg", 24.7770, 121.0000],
  新竹動物園: ["zoo.jpg", 24.8008, 120.9815],
  玻璃工藝博物館: ["glass.jpg", 24.8028, 120.9800],
  遠東巨城: ["bigcity.jpg", 24.8093, 120.9738],
  新竹米粉: ["mifen.jpg", 24.8049, 120.9672],
  貢丸湯: ["gongwan.jpg", 24.8036, 120.9660],
  港邊海鮮: ["seafood.jpg", 24.8498, 120.9172],
  麥當勞: ["mcdonalds.jpg", 24.8023, 120.9708],
  肉圓: ["bawan.jpg", 24.8043, 120.9650],
  廟口小吃: ["miaokou.jpg", 24.8047, 120.9668],
  傳統冰品: ["ice.jpg", 24.8029, 120.9690],
  在地咖啡小館: ["cafe.jpg", 24.8030, 120.9735],
};

const PLACES = [
  { cat: "古蹟人文", glyph: "城", name: "東門城", desc: "市區保存下來的古城門，周圍有護城河與公園，適合漫步。" },
  { cat: "古蹟人文", glyph: "廟", name: "新竹都城隍廟", desc: "市區的信仰中心，周邊小吃聚集，是逛吃的起點。" },
  { cat: "古蹟人文", glyph: "站", name: "新竹車站", desc: "百年歷史的巴洛克式站體，是旅人抵達新竹的第一站。" },
  { cat: "自然風景", glyph: "海", name: "十七公里海岸線", desc: "沿著海岸騎車、散步，是欣賞夕陽與海風的好地方。" },
  { cat: "自然風景", glyph: "港", name: "新竹漁港", desc: "看漁船、吹海風的休閒港口，周邊有海鮮餐廳。" },
  { cat: "自然風景", glyph: "濕", name: "香山濕地", desc: "潮間帶生態豐富，適合安靜散步與賞鳥。" },
  { cat: "自然風景", glyph: "湖", name: "青草湖", desc: "市區邊緣的湖光山色，適合悠閒散步。" },
  { cat: "親子休閒", glyph: "園", name: "新竹動物園", desc: "位於新竹公園內，歷史悠久的市立動物園，適合親子同遊。" },
  { cat: "親子休閒", glyph: "玻", name: "玻璃工藝博物館", desc: "以玻璃工藝為主題的室內展館，適合雨天或想安靜參觀時。" },
  { cat: "親子休閒", glyph: "購", name: "遠東巨城", desc: "新竹市區的大型購物中心，逛街、用餐、休息都方便，適合親子同遊與雨天備案。" },
  { cat: "正餐", glyph: "粉", name: "新竹米粉", desc: "新竹代表名產，冬季強風適合曬米粉，可選炒米粉或湯米粉。" },
  { cat: "正餐", glyph: "丸", name: "貢丸湯", desc: "口感紮實有嚼勁的新竹貢丸，搭配熱湯是經典吃法。" },
  { cat: "正餐", glyph: "鮮", name: "港邊海鮮", desc: "靠近漁港的海鮮餐廳，適合安排在海邊行程之後享用。" },
  { cat: "正餐", glyph: "麥", name: "麥當勞", desc: "方便快速的連鎖速食，趕行程或帶小朋友用餐時很實用。" },
  { cat: "點心小吃", glyph: "圓", name: "肉圓", desc: "外皮軟 Q、內餡鹹香，是城隍廟周邊常見的在地小吃。" },
  { cat: "點心小吃", glyph: "口", name: "廟口小吃", desc: "城隍廟周邊的傳統攤販，一次嘗到多種在地味。" },
  { cat: "甜點飲品", glyph: "冰", name: "傳統冰品", desc: "清爽的冰品與甜湯，逛累了最適合坐下來休息。" },
  { cat: "甜點飲品", glyph: "咖", name: "在地咖啡小館", desc: "城中散落許多安靜的咖啡小館，適合午後歇腳。" },
].map((p, i) => {
  const g = GEO[p.name], t = TAGS[p.name];
  return { id: i + 1, ...p, img: g[0], lat: g[1], lng: g[2],
    min: t[0], rain: !!t[1], open: t[2] * 60, close: t[3] * 60, fit: t[4] };
});

// ===== 小工具 =====
const $ = (sel) => document.querySelector(sel);
const typeOf = (cat) => CATS.find((c) => c.name === cat).type;
const chip = (label, v, on, kind) =>
  `<button class="chip" type="button" data-kind="${kind}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
const refocus = (b) => $(`[data-kind="${b.dataset.kind}"][data-v="${b.dataset.v}"]`)?.focus();

// ===== 探索：類型 → 分類 → 分組卡片 =====
const state = { type: "all", cat: "all" };
const TYPES = [["all", "全部"], ["spot", "景點"], ["food", "美食"]];

const gmap = (p) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + " 新竹")}`;
const mapLink = (p) => `<a class="map-btn" href="${gmap(p)}" target="_blank" rel="noopener">在地圖開啟 →</a>`;

const card = (p) =>
  `<article class="card">
   <div class="thumb" data-glyph="${p.glyph}"><img src="images/${p.img}" alt="${p.name}" loading="lazy"></div>
   <div class="card-body"><h4>${p.name}</h4><p>${p.desc}</p>${mapLink(p)}</div></article>`;

function renderExplore() {
  $("#typeFilter").innerHTML = TYPES.map(([v, l]) => chip(l, v, state.type === v, "type")).join("");

  const subs = CATS.filter((c) => c.type === state.type);
  $("#catFilter").innerHTML = state.type === "all" ? "" :
    [["all", "全部"], ...subs.map((c) => [c.name, c.name])]
      .map(([v, l]) => chip(l, v, state.cat === v, "cat")).join("");

  const groups = CATS.filter((c) =>
    (state.type === "all" || c.type === state.type) && (state.cat === "all" || c.name === state.cat));
  $("#cards").innerHTML = groups.map((g) =>
    `<h3 class="group">${g.name}</h3>
     <div class="cards">${PLACES.filter((p) => p.cat === g.name).map(card).join("")}</div>`).join("");
}

$("#explore")?.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  if (b.dataset.kind === "type") { state.type = b.dataset.v; state.cat = "all"; }
  else state.cat = b.dataset.v;
  renderExplore();
  refocus(b);
});

// ===== 一日行程：選元素 → 自動排行程 → 可手動調整 =====
const SLOTS = [
  // at：餐點的目標時間；from：景點最早開始時間；until：景點盡量排到的時間；opt：輕鬆節奏時略過（單位：分鐘，從 00:00 起算）
  { label: "上午", kind: "spot", from: 570, until: 705, pref: ["古蹟人文", "親子休閒"] },
  { label: "午餐", kind: "food", at: 720, pref: ["正餐"] },
  { label: "下午", kind: "spot", from: 780, until: 915, pref: ["古蹟人文", "親子休閒", "自然風景"] },
  { label: "下午茶", kind: "food", at: 930, opt: true, pref: ["點心小吃", "甜點飲品"] },
  { label: "傍晚", kind: "spot", opt: true, from: 990, until: 1065, pref: ["自然風景"] },
  { label: "晚餐", kind: "food", at: 1080, pref: ["正餐"] },
];
const picked = new Set(["古蹟人文", "自然風景", "正餐", "點心小吃"]);
let plan = []; // 每個時段放一個景點／餐點的 id，null 代表自由安排

const PREFS = [
  ["who", "同行", [["F", "親子"], ["G", "朋友"], ["C", "情侶"]]],
  ["rain", "天氣", [["sun", "晴天"], ["rain", "雨天"]]],
  ["pace", "節奏", [["full", "充實"], ["relax", "輕鬆"]]],
];
const WHO = { F: "親子", G: "朋友", C: "情侶" };
const prefs = { who: "G", rain: "sun", pace: "full" };
const START = { name: "新竹車站", lat: 24.8017, lng: 120.9717, t: 570 }; // 09:30 從新竹車站出發

// 兩點的直線距離（公里）
function km(a, b) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const hhmm = (t) => {
  const m = Math.round(t / 5) * 5;
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
};

const distCache = {};
const distance = (a, b) => (distCache[(a.id || 0) + "_" + (b.id || 0)] ??= km(a, b));

// 估算某一站的開始／結束時間，並檢查營業時段
// 車程 = 直線距離 × 1.4（道路係數）÷ 25 km/h，再加 5 分鐘緩衝
function timing(prev, p, slot, prevEnd, pace = prefs.pace) {
  const dist = distance(prev, p);
  const travel = dist < 0.05 ? 0 : Math.round((dist * 3.36) / 5) * 5 + 5;
  const floor = slot.at || slot.from || 0;
  const free = Math.max(0, floor - (prevEnd + travel));
  const arrive = Math.max(prevEnd + travel, floor);
  const start = Math.max(arrive, p.open);
  const stay = Math.round((p.min * (pace === "relax" ? 1.3 : 1)) / 5) * 5;
  const end = start + stay;
  return { p, from: prev.name, dist, travel, free, start, end, ok: start - arrive <= 60 && end <= p.close };
}

// 依目前的 plan 重新計算整天的時間表（手動更換後也會重算）
function schedule(ids, o = prefs) {
  let prev = START, t = START.t;
  return SLOTS.map((s, i) => {
    const p = PLACES.find((x) => x.id === ids[i]);
    if (!p) return null;
    const r = timing(prev, p, s, t, o.pace);
    prev = p; t = r.end;
    return r;
  });
}

function renderPicker() {
  const rows = [["spot", "景點"], ["food", "美食"]].map(([t, l]) =>
    `<div class="pick-row"><span class="row-label">${l}</span>` +
    CATS.filter((c) => c.type === t).map((c) => chip(c.name, c.name, picked.has(c.name), "pick")).join("") +
    `</div>`);
  PREFS.forEach(([k, l, opts]) => rows.push(
    `<div class="pick-row"><span class="row-label">${l}</span>` +
    opts.map(([v, n]) => chip(n, v, prefs[k] === v, "pref-" + k)).join("") + `</div>`));
  $("#picker").innerHTML = rows.join("");
}

// ===== 排程演算法：整天路線最佳化 =====
const COVER_BONUS = 6; // 涵蓋一個「尚未出現的已選分類」的加分（可調整）

// 某一站的分數：分類偏好、同行對象、雨天、時間吻合度、離上一站的距離
function stopScore(r, s, o) {
  const p = r.p;
  let score = (s.pref.includes(p.cat) ? 5 : 0) + (p.fit.includes(o.who) ? 2 : 0) - r.dist * 0.8;
  if (o.rain === "rain" && !p.rain) score -= 8;
  if (s.until) score -= Math.abs(r.end - s.until) / 60; // 盡量排滿到下一餐之前
  return score;
}

// 深度優先搜尋所有可行的排法，取「整天總分」最高者（營業時間不符的直接排除）
// 每涵蓋一個「尚未出現的已選分類」加 COVER_BONUS 分，避免行程全擠在市區、忽略使用者勾選的元素
// noise > 0 時加入小幅隨機擾動，讓「換一組」得到不同但仍然不錯的行程
function optimize(o, noise = 0) {
  const cand = SLOTS.map((s) => PLACES.filter((p) => typeOf(p.cat) === s.kind && o.picked.has(p.cat)));
  const nz = {}, noiseOf = (i, id) => (noise ? (nz[i * 100 + id] ??= Math.random() * noise) : 0);
  const ids = [], used = new Set(), cnt = {};
  let best = { score: -Infinity, ids: SLOTS.map(() => null) };
  (function dfs(i, prev, t, score) {
    if (score + (7 + COVER_BONUS + noise) * (SLOTS.length - i) <= best.score) return; // 剪枝：就算每站都滿分也贏不了
    if (i === SLOTS.length) { best = { score, ids: ids.slice() }; return; }
    const s = SLOTS[i], skip = o.pace === "relax" && s.opt;
    if (!skip) {
      for (const p of cand[i]) {
        if (used.has(p.id)) continue;
        const r = timing(prev, p, s, t, o.pace);
        if (!r.ok) continue;
        const bonus = cnt[p.cat] || !s.pref.includes(p.cat) ? 0 : COVER_BONUS; // 只有該時段本來就適合的分類才加分（午餐不會因此排進咖啡館）
        ids[i] = p.id; used.add(p.id); cnt[p.cat] = (cnt[p.cat] || 0) + 1;
        dfs(i + 1, p, r.end, score + stopScore(r, s, o) + bonus + noiseOf(i, p.id));
        cnt[p.cat]--; used.delete(p.id);
      }
    }
    ids[i] = null;
    dfs(i + 1, prev, t, skip ? score : score - 4); // 留白：輕鬆節奏略過的時段不扣分，其餘扣 4 分
  })(0, START, START.t, 0);
  return best.ids;
}

function buildPlan(vary = false) {
  $("#plan-msg").textContent = picked.size ? "" : "請至少選擇一個想包含的元素。";
  plan = optimize({ ...prefs, picked }, vary ? 1.5 : 0);
  renderPlan();
}

function renderPlan() {
  const sched = schedule(plan);
  let total = 0, count = 0;
  $("#plan-list").innerHTML = SLOTS.map((s, i) => {
    const r = sched[i], p = r && r.p;
    if (r) { total += r.dist; count++; }
    const options = PLACES.filter((x) => typeOf(x.cat) === s.kind)
      .map((x) => `<option value="${x.id}"${x.id === plan[i] ? " selected" : ""}>${x.name}</option>`).join("");
    const why = r ? [
      p.fit.includes(prefs.who) ? `適合${WHO[prefs.who]}同行` : "",
      prefs.rain === "rain" ? (p.rain ? "雨天也能逛" : "⚠ 戶外，下雨較不方便") : "",
      r.dist >= 0.05 ? `距${r.from}約 ${r.dist.toFixed(1)} 公里・車程約 ${r.travel} 分鐘` : "",
      r.free >= 20 ? `前面約有 ${r.free} 分鐘的自由時間` : "",
      r.ok ? "" : "⚠ 可能未營業或已打烊",
    ].filter(Boolean).join("・") : "";
    return `<li><span class="when">${i + 1} ${s.label}</span>
      <div><strong>${p ? p.name : "自由安排"}</strong>
      <p>${p ? p.desc : "這個時段留給你自己決定。"}</p>
      ${r ? `<p class="why"><b>${hhmm(r.start)}–${hhmm(r.end)}</b>${why}</p>` : ""}${p ? mapLink(p) : ""}</div>
      <select data-i="${i}" aria-label="${s.label}的安排"><option value="">自由安排</option>${options}</select></li>`;
  }).join("");
  $("#plan-sum").textContent = count ? `共 ${count} 站・移動約 ${total.toFixed(1)} 公里（直線距離估算）` : "";
  // 一鍵在 Google 地圖開啟整天路線（Maps URLs 不需要 API key，手機會直接開啟 Google 地圖）
  const names = sched.filter(Boolean).map((r) => r.p.name + " 新竹");
  const route = $("#route-link");
  route.hidden = names.length < 2;
  if (names.length >= 2) {
    const q = encodeURIComponent;
    route.href = "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" + q(names[0]) +
      "&destination=" + q(names[names.length - 1]) +
      (names.length > 2 ? "&waypoints=" + names.slice(1, -1).map(q).join("%7C") : "");
  }
  updateMap();
}

$("#picker")?.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  const kind = b.dataset.kind, v = b.dataset.v;
  if (kind === "pick") picked.has(v) ? picked.delete(v) : picked.add(v);
  else prefs[kind.slice(5)] = v; // pref-who / pref-rain / pref-pace
  renderPicker();
  refocus(b);
  buildPlan(); // 條件改變就重新排行程
});
$("#build")?.addEventListener("click", () => buildPlan(true));
$("#plan-list")?.addEventListener("change", (e) => {
  const i = Number(e.target.dataset.i);
  plan[i] = e.target.value ? Number(e.target.value) : null;
  renderPlan();
  $(`#plan-list select[data-i="${i}"]`).focus();
});

// ===== 地圖（Leaflet + OpenStreetMap）=====
let map, layer;

function initMap() {
  if (typeof L === "undefined") {
    $("#map").innerHTML =
      '<div class="map-fallback">地圖需要連上網路才能顯示，請稍後再試，或使用下方的「在 Google 地圖開啟」連結。</div>';
    return;
  }
  map = L.map("map", { scrollWheelZoom: false }).setView([24.805, 120.97], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  layer = L.layerGroup().addTo(map);
}

// 依目前行程更新標記（編號 = 時段順序）與連線
function updateMap() {
  if (!map) return;
  layer.clearLayers();
  const pts = [];
  plan.forEach((id, i) => {
    const p = PLACES.find((x) => x.id === id);
    if (!p) return;
    pts.push([p.lat, p.lng]);
    const icon = L.divIcon({ className: "pin", html: `<span>${i + 1}</span>`, iconSize: [28, 28], iconAnchor: [14, 14] });
    const note = typeOf(p.cat) === "food" ? "（周邊區域）" : "";
    L.marker([p.lat, p.lng], { icon }).bindPopup(p.name + note).addTo(layer);
  });
  if (pts.length > 1) L.polyline(pts, { color: "#85642f", weight: 3, dashArray: "6 8" }).addTo(layer);
  if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 15 });
}

// ===== 初始化 =====（實驗頁 experiment.html 沒有這些元素，所以先檢查）
if ($("#cards")) {
  // 照片載入失敗（還沒放照片）時移除 <img>，露出文字圖示
  $("#cards").addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.remove(); }, true);
  initMap();
  renderExplore();
  renderPicker();
  buildPlan();
}

// ===== 全螢幕按鈕 =====
// 只有支援全螢幕功能的瀏覽器（例如 Android Chrome）才會顯示；
// 已經從主畫面以全螢幕／獨立視窗開啟時也不需要這個按鈕。
const fsBtn = $("#fs");
const installed = window.matchMedia && matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;
if (fsBtn && document.fullscreenEnabled && !installed) {
  fsBtn.hidden = false;
  fsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  });
  document.addEventListener("fullscreenchange", () => {
    fsBtn.textContent = document.fullscreenElement ? "退出全螢幕" : "全螢幕";
  });
}
