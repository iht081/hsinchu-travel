// ===== 演算法比較實驗：隨機排 vs 貪婪（逐站挑）vs 整天最佳化 =====
// 依賴 script.js 裡的 CATS、PLACES、SLOTS、START、timing、schedule、stopScore、optimize、typeOf

// 1) 隨機排：只要種類符合就隨機挑，不看距離、營業時間與偏好
function randomPlan(o) {
  const used = new Set();
  return SLOTS.map((s) => {
    if (o.pace === "relax" && s.opt) return null;
    const pool = PLACES.filter((p) => typeOf(p.cat) === s.kind && o.picked.has(p.cat) && !used.has(p.id));
    if (!pool.length) return null;
    const p = pool[Math.floor(Math.random() * pool.length)];
    used.add(p.id);
    return p.id;
  });
}

// 2) 貪婪：一個時段一個時段挑「當下」分數最高的（先前版本的做法）
function greedyPlan(o) {
  const used = new Set();
  let prev = START, t = START.t;
  return SLOTS.map((s) => {
    if (o.pace === "relax" && s.opt) return null;
    let best = null, top = -Infinity;
    PLACES.forEach((p) => {
      if (typeOf(p.cat) !== s.kind || !o.picked.has(p.cat) || used.has(p.id)) return;
      const r = timing(prev, p, s, t, o.pace);
      if (!r.ok) return;
      const sc = stopScore(r, s, o);
      if (sc > top) { top = sc; best = r; }
    });
    if (!best) return null;
    used.add(best.p.id); prev = best.p; t = best.end;
    return best.p.id;
  });
}

// 評估一份行程
function evaluate(ids, o) {
  const rows = schedule(ids, o).filter(Boolean);
  const n = rows.length;
  return {
    stops: n,
    km: rows.reduce((a, r) => a + r.dist, 0),
    conflict: rows.some((r) => !r.ok) ? 1 : 0, // 至少一站不在營業時段內
    fit: n ? rows.filter((r) => r.p.fit.includes(o.who)).length / n : 0,
    cover: o.picked.size ? new Set(rows.map((r) => r.p.cat)).size / o.picked.size : 0, // 涵蓋了幾成已選分類
    outdoorRain: o.rain === "rain" ? rows.filter((r) => !r.p.rain).length : 0,
  };
}

// 3 種分類組合 × 3 種同行 × 2 種天氣 × 2 種節奏 = 36 組條件；隨機排每組重複 runs 次取平均
function runExperiment(runs = 200) {
  const sets = [
    ["古蹟人文", "自然風景", "正餐", "點心小吃"],
    CATS.map((c) => c.name),
    ["古蹟人文", "親子休閒", "正餐", "甜點飲品"],
  ];
  const names = ["隨機排", "貪婪（逐站挑）", "整天最佳化"];
  const acc = names.map(() => ({ stops: 0, km: 0, conflict: 0, fit: 0, cover: 0, rainOut: 0, n: 0, rainN: 0 }));
  for (const set of sets) for (const who of ["F", "G", "C"]) for (const rain of ["sun", "rain"]) for (const pace of ["full", "relax"]) {
    const o = { who, rain, pace, picked: new Set(set) };
    const results = [
      Array.from({ length: runs }, () => evaluate(randomPlan(o), o)),
      [evaluate(greedyPlan(o), o)],
      [evaluate(optimize(o), o)],
    ];
    results.forEach((list, k) => {
      const mean = (key) => list.reduce((a, r) => a + r[key], 0) / list.length;
      const a = acc[k];
      a.stops += mean("stops"); a.km += mean("km"); a.conflict += mean("conflict"); a.fit += mean("fit"); a.cover += mean("cover"); a.n++;
      if (rain === "rain") { a.rainOut += mean("outdoorRain"); a.rainN++; }
    });
  }
  return names.map((name, k) => {
    const a = acc[k];
    return { name, stops: a.stops / a.n, km: a.km / a.n, conflict: (a.conflict / a.n) * 100,
             fit: (a.fit / a.n) * 100, cover: (a.cover / a.n) * 100, rainOut: a.rainOut / a.rainN };
  });
}

function showResults() {
  $("#status").textContent = "計算中…";
  setTimeout(() => {
    const rows = runExperiment();
    $("#result-body").innerHTML = rows.map((r) =>
      `<tr><td>${r.name}</td><td>${r.stops.toFixed(1)}</td><td>${r.km.toFixed(1)}</td>
       <td>${(r.km / r.stops).toFixed(2)}</td><td>${r.conflict.toFixed(0)}%</td>
       <td>${r.fit.toFixed(0)}%</td><td>${r.cover.toFixed(0)}%</td><td>${r.rainOut.toFixed(2)}</td></tr>`).join("");
    $("#status").textContent = "完成。每次執行，隨機排的數字會略有不同。";
  }, 30);
}
$("#run")?.addEventListener("click", showResults);
