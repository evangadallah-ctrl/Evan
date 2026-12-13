// Lab notebook for simulations: live readouts, record data (manual or automatic), table, graph with best-fit line, CSV export,
// and "Analyze in Calculator". Needs engine.js (sim state), calc-core.js and calc-widget.js.
function linearFit(xs, ys) {
  const n = xs.length; if (n < 2) return null;
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; syy += (ys[i] - my) ** 2; }
  if (sxx === 0) return null;
  const m = sxy / sxx, b = my - m * mx, r = syy === 0 ? 1 : sxy / Math.sqrt(sxx * syy);
  return { m, b, r, r2: r * r };
}
const fmtLab = v => (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0)) ? v.toExponential(3) : String(+v.toFixed(Math.abs(v) >= 100 ? 1 : 3));

function createLab(sim, s, mount, lessonId, title) {
  if (!sim.measure) return;
  const base = sim.measure(s);
  const cols = ["Sim time", ...base.map(r => r[0])], units = ["s", ...base.map(r => r[2])];
  const lab = { rows: [], auto: false, every: 0.25, lastRec: -1, xCol: 0, yCol: Math.min(2, cols.length - 1) };
  const ti = cols.findIndex((c, i) => i > 0 && /^time$/i.test(c)); if (ti > 0) { lab.xCol = ti; lab.yCol = ti + 1 < cols.length ? ti + 1 : 1; }
  mount.innerHTML = `
    <div class="lab-head">
      <h2>📓 Lab notebook <small>measure · record · graph · analyze</small></h2>
      <div class="lab-btns">
        <button class="btn btn-solid lb-rec" title="Record one row of data (R)">● Record</button>
        <button class="btn lb-auto" title="Record automatically while the simulation runs">⏺ Auto-record</button>
        <select class="lb-every" aria-label="Auto-record interval"><option value="0.1">every 0.1 s</option><option value="0.25" selected>every 0.25 s</option><option value="0.5">every 0.5 s</option><option value="1">every 1 s</option></select>
        <button class="btn btn-ghost lb-clear">🗑 Clear</button>
        <button class="btn btn-ghost lb-csv">⬇ CSV</button>
        <button class="btn btn-ghost lb-analyze" title="Open this data in the Calculator's Lab Data tab">🧮 Analyze in Calculator</button>
      </div>
    </div>
    <div class="lab-grid">
      <div class="lab-live"><h3>📡 Live readings <small>click a value to use it in the calculator</small></h3><div class="live-list"></div></div>
      <div class="lab-graph">
        <div class="lg-controls"><label>Y <select class="lb-y">${cols.map((c, i) => `<option value="${i}">${c}</option>`).join("")}</select></label><span>vs</span><label>X <select class="lb-x">${cols.map((c, i) => `<option value="${i}">${c}</option>`).join("")}</select></label></div>
        <canvas class="lb-canvas" width="560" height="260"></canvas>
        <div class="lb-fit"></div>
      </div>
      <div class="lab-table"><h3>🧾 Data table <small class="lb-count">0 rows</small></h3><div class="lt-wrap"><table><thead><tr><th>#</th>${cols.map((c, i) => `<th>${c}${units[i] ? `<small> (${units[i]})</small>` : ""}</th>`).join("")}<th></th></tr></thead><tbody></tbody></table></div></div>
    </div>`;
  const q = sel => mount.querySelector(sel);
  q(".lb-x").value = lab.xCol; q(".lb-y").value = lab.yCol;
  const live = q(".live-list"), tbody = q("tbody"), canvas = q(".lb-canvas"), ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1; canvas.width = 560 * dpr; canvas.height = 260 * dpr; ctx.scale(dpr, dpr);

  function current() { return [s.simTime || 0, ...sim.measure(s).map(r => r[1])]; }
  function record(flash = true) {
    if (lab.rows.length >= 2000) { lab.auto = false; syncAuto(); return; }
    lab.rows.push(current());
    drawTable(); drawGraph();
    if (flash) { const b = q(".lb-rec"); b.classList.remove("pressed"); void b.offsetWidth; b.classList.add("pressed"); }
  }
  function syncAuto() { const b = q(".lb-auto"); b.classList.toggle("on", lab.auto); b.textContent = lab.auto ? "⏹ Stop auto-record" : "⏺ Auto-record"; }
  function drawLive() {
    const m = sim.measure(s);
    live.innerHTML = m.map(([l, v, u]) => `<button class="live-row" data-v="${+v.toPrecision(6)}" title="Insert ${l} into the calculator"><span>${l}</span><b>${fmtLab(v)}</b><i>${u}</i></button>`).join("");
  }
  function drawTable() {
    q(".lb-count").textContent = `${lab.rows.length} row${lab.rows.length === 1 ? "" : "s"}`;
    const rows = lab.rows.slice(-200);
    const off = lab.rows.length - rows.length;
    tbody.innerHTML = rows.map((r, i) => `<tr><td>${off + i + 1}</td>${r.map(v => `<td>${fmtLab(v)}</td>`).join("")}<td><button class="del" data-del="${off + i}" aria-label="Delete row">✕</button></td></tr>`).join("") ||
      `<tr><td colspan="${cols.length + 2}" class="empty-row">No data yet — press <b>● Record</b> (or <b>R</b>), or turn on <b>⏺ Auto-record</b> and play the simulation.</td></tr>`;
    const wrap = q(".lt-wrap"); wrap.scrollTop = wrap.scrollHeight;
  }
  function drawGraph() {
    const Wd = 560, Hd = 260, pad = { l: 52, r: 14, t: 14, b: 34 };
    ctx.clearRect(0, 0, Wd, Hd);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, Wd, Hd);
    const xs = lab.rows.map(r => r[lab.xCol]), ys = lab.rows.map(r => r[lab.yCol]);
    const fitEl = q(".lb-fit");
    if (xs.length < 1) { ctx.fillStyle = "#94a3b8"; ctx.font = "14px system-ui"; ctx.textAlign = "center"; ctx.fillText("Record some data to see a graph", Wd / 2, Hd / 2); fitEl.innerHTML = ""; return; }
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (x0 === x1) { x0 -= 1; x1 += 1; } if (y0 === y1) { y0 -= 1; y1 += 1; }
    const py = (y1 - y0) * 0.08; y0 -= py; y1 += py;
    const X = v => pad.l + (v - x0) / (x1 - x0) * (Wd - pad.l - pad.r), Y = v => Hd - pad.b - (v - y0) / (y1 - y0) * (Hd - pad.t - pad.b);
    ctx.strokeStyle = "#e2e8f0"; ctx.fillStyle = "#64748b"; ctx.font = "11px system-ui"; ctx.lineWidth = 1;
    for (let k = 0; k <= 4; k++) {
      const yv = y0 + (y1 - y0) * k / 4, xv = x0 + (x1 - x0) * k / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, Y(yv)); ctx.lineTo(Wd - pad.r, Y(yv)); ctx.stroke();
      ctx.textAlign = "right"; ctx.fillText(fmtLab(yv), pad.l - 6, Y(yv) + 4);
      ctx.textAlign = "center"; ctx.fillText(fmtLab(xv), X(xv), Hd - pad.b + 16);
    }
    ctx.fillStyle = "#334155"; ctx.font = "bold 11px system-ui"; ctx.textAlign = "center";
    ctx.fillText(`${cols[lab.xCol]}${units[lab.xCol] ? ` (${units[lab.xCol]})` : ""}`, (pad.l + Wd - pad.r) / 2, Hd - 4);
    ctx.save(); ctx.translate(12, (pad.t + Hd - pad.b) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(`${cols[lab.yCol]}${units[lab.yCol] ? ` (${units[lab.yCol]})` : ""}`, 0, 0); ctx.restore();
    const qc = getComputedStyle(document.body).getPropertyValue("--qc").trim() || "#6366f1";
    if (xs.length > 1) { ctx.strokeStyle = qc; ctx.globalAlpha = .35; ctx.lineWidth = 2; ctx.beginPath(); xs.forEach((x, i) => i ? ctx.lineTo(X(x), Y(ys[i])) : ctx.moveTo(X(x), Y(ys[i]))); ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.fillStyle = qc; xs.forEach((x, i) => { ctx.beginPath(); ctx.arc(X(x), Y(ys[i]), 3.5, 0, 7); ctx.fill(); });
    const fit = linearFit(xs, ys);
    if (fit) {
      ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(X(x0), Y(fit.m * x0 + fit.b)); ctx.lineTo(X(x1), Y(fit.m * x1 + fit.b)); ctx.stroke(); ctx.setLineDash([]);
      const su = units[lab.yCol] && units[lab.xCol] ? `${units[lab.yCol]}/${units[lab.xCol]}` : "";
      fitEl.innerHTML = `<span class="fit-tag">Best-fit line</span> y = <b>${fmtLab(fit.m)}</b>x ${fit.b < 0 ? "−" : "+"} <b>${fmtLab(Math.abs(fit.b))}</b>
        <span class="chip-s">slope = ${fmtLab(fit.m)} ${su}</span><span class="chip-s">R² = ${fit.r2.toFixed(4)}</span>
        <button class="mini-btn" data-ins="${+fit.m.toPrecision(6)}">use slope in 🖩</button>`;
    } else fitEl.innerHTML = `<span class="muted">Record at least 2 points with different X values for a best-fit line.</span>`;
  }
  function csv() {
    const head = cols.map((c, i) => `"${c}${units[i] ? ` (${units[i]})` : ""}"`).join(",");
    return [head, ...lab.rows.map(r => r.map(v => +v.toPrecision(8)).join(","))].join("\n");
  }
  q(".lb-rec").onclick = () => record();
  q(".lb-auto").onclick = () => { lab.auto = !lab.auto; lab.lastRec = -1; syncAuto(); if (lab.auto && s.ui["btn:play"] && !s.running && "running" in s) { /* hint */ toastLab("Auto-record is on — press ▶ Play in the simulation to collect data."); } };
  q(".lb-every").onchange = e => { lab.every = +e.target.value; };
  q(".lb-clear").onclick = () => { if (!lab.rows.length || confirm(`Delete all ${lab.rows.length} rows?`)) { lab.rows = []; drawTable(); drawGraph(); } };
  q(".lb-csv").onclick = () => {
    if (!lab.rows.length) return toastLab("Record some data first.");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv()], { type: "text/csv" })); a.download = `${lessonId}-data.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 500);
  };
  q(".lb-analyze").onclick = () => {
    if (lab.rows.length < 1) return toastLab("Record some data first, then analyze it.");
    try { localStorage.setItem("physlab-labdata", JSON.stringify({ title, lesson: lessonId, columns: cols.map((c, i) => c + (units[i] ? ` (${units[i]})` : "")), rows: lab.rows, x: lab.xCol, y: lab.yCol, at: Date.now() })); } catch (e) {}
    window.open("calculator.html#lab", "_blank");
  };
  q(".lb-x").onchange = e => { lab.xCol = +e.target.value; drawGraph(); };
  q(".lb-y").onchange = e => { lab.yCol = +e.target.value; drawGraph(); };
  tbody.addEventListener("click", e => { const d = e.target.closest("[data-del]"); if (d) { lab.rows.splice(+d.dataset.del, 1); drawTable(); drawGraph(); } });
  live.addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (b && typeof CalcWidget !== "undefined") CalcWidget.insert(b.dataset.v); });
  q(".lb-fit").addEventListener("click", e => { const b = e.target.closest("[data-ins]"); if (b && typeof CalcWidget !== "undefined") CalcWidget.insert(b.dataset.ins); });
  document.addEventListener("keydown", e => { if (e.key.toLowerCase() === "r" && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) record(); });
  function toastLab(msg) { const t = q(".lab-msg") || Object.assign(document.createElement("div"), { className: "lab-msg" }); t.textContent = msg; mount.querySelector(".lab-head").appendChild(t); clearTimeout(t._h); t._h = setTimeout(() => t.remove(), 3500); }

  let lastLive = 0;
  const prev = s.onFrame;
  s.onFrame = () => {
    prev && prev();
    const now = performance.now();
    if (now - lastLive > 150) { lastLive = now; drawLive(); }
    const moving = !("running" in s) || s.running || s.dragging != null || s.active || s.phase === "approach" || s.phase === "collide" || (s.released && !s.stoppedRec) ||
      (s.balls && s.balls.some(b => !b.done)) || (s.ball && !s.ball.done);
    if (lab.auto && moving && !s.frozen && (s.simTime || 0) - lab.lastRec >= lab.every - 1e-9) { lab.lastRec = s.simTime || 0; record(false); }
  };
  drawLive(); drawTable(); drawGraph();
  return lab;
}
