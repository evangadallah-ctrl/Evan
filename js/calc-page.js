// Physics Calculator page: Scientific · Graphing · Lab Data · Vectors · Kinematics. Every tab has a ↺ Reset button.
(() => {
"use strict";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KEY = "physlab-calc";
const DEF = { deg: true, fmt: "norm", digits: 3, M: 0, vars: { A: 0, B: 0, C: 0, D: 0 }, ans: 0, hist: [], fns: ["0.5*9.8*x^2", "20x-4.9x^2", "", ""], win: [-2, 10, -10, 60], gdeg: false, vmode: "polar", vecs: null };
let S = Object.assign(JSON.parse(JSON.stringify(DEF)), (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem(KEY + "-at", String(Date.now())); } catch (e) {} if (typeof calcBar !== "undefined" && calcBar) calcBar.saved(); };
let calcBar;
const num = v => { const p = parseAnswer(String(v).trim()); return p && String(v).trim() !== "" ? p.value : NaN; };
const F = (v, d) => CalcCore.pretty(CalcCore.format(v, d ? "sig" : S.fmt, d || S.digits));
function resetBtn(pane, label, fn) {
  const b = document.createElement("button");
  b.className = "btn reset-btn"; b.innerHTML = `↺ Reset ${label}`; b.title = `Clear the ${label} and start again`;
  b.onclick = () => { fn(); save(); flash(b); };
  $(pane).prepend(Object.assign(document.createElement("div"), { className: "pane-top" })); $(pane).querySelector(".pane-top").appendChild(b);
}
function flash(el) { el.classList.remove("pressed"); void el.offsetWidth; el.classList.add("pressed"); }

// ---------------- tabs ----------------
function showTab(t) {
  if (!document.getElementById("pane-" + t)) t = "sci";
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === "pane-" + t));
  document.querySelectorAll("#calc-tabs [data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === t));
  history.replaceState(null, "", "#" + t);
  if (t === "graph") requestAnimationFrame(drawGraph);
  if (t === "lab") { maybeLoadSim(); requestAnimationFrame(drawLab); }
  if (t === "vec") requestAnimationFrame(drawVec);
}
$("calc-tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) showTab(b.dataset.tab); };

// =====================================================================
// 1) SCIENTIFIC
// =====================================================================
let second = false, justDone = false, stoMode = false;
const KEYS = [
  ["2nd", "2nd", "fn"], ["mode", "DEG", "fn"], ["fmt", "FMT", "fn"], ["MC", "MC", "mem"], ["MR", "MR", "mem"], ["M+", "M+", "mem"],
  ["sin(", "sin", "fn", "asin(", "sin⁻¹"], ["cos(", "cos", "fn", "acos(", "cos⁻¹"], ["tan(", "tan", "fn", "atan(", "tan⁻¹"], ["ln(", "ln", "fn", "exp(", "eˣ"], ["log(", "log", "fn", "10^(", "10ˣ"], ["M-", "M−", "mem"],
  ["²", "x²", "fn", "^3", "x³"], ["^", "xʸ", "fn", "!", "n!"], ["√(", "√", "fn", "cbrt(", "∛"], ["(", "(", "fn"], [")", ")", "fn"], ["÷", "÷", "op"],
  ["7", "7"], ["8", "8"], ["9", "9"], ["π", "π", "fn"], ["e", "e", "fn"], ["×", "×", "op"],
  ["4", "4"], ["5", "5"], ["6", "6"], ["Ans", "Ans", "fn"], ["STO", "STO", "mem"], ["−", "−", "op"],
  ["1", "1"], ["2", "2"], ["3", "3"], ["E", "EXP", "fn", "1/(", "1/x"], ["DEL", "⌫", "warn"], ["+", "+", "op"],
  ["0", "0"], [".", "."], ["neg", "±", "fn", "abs(", "|x|"], ["%", "%", "fn"], ["AC", "AC", "danger"], ["=", "=", "eq"]
];
function drawKeys() {
  $("keys").innerHTML = KEYS.map(([v, l, c = "num", v2, l2]) => {
    const useAlt = second && v2;
    const lab = v === "mode" ? (S.deg ? "DEG" : "RAD") : v === "fmt" ? S.fmt.toUpperCase() : useAlt ? l2 : l;
    return `<button class="key ${c} ${v === "2nd" && second ? "on" : ""} ${v === "STO" && stoMode ? "on" : ""}" data-v="${useAlt ? v2 : v}">${lab}</button>`;
  }).join("");
}
function badges() {
  $("b-angle").textContent = S.deg ? "DEG" : "RAD"; $("b-fmt").textContent = S.fmt === "sig" ? `SIG ${S.digits}` : S.fmt.toUpperCase();
  $("b-2nd").classList.toggle("hidden", !second); $("b-mem").classList.toggle("hidden", !S.M);
  document.querySelectorAll("#fmt-seg [data-f]").forEach(b => b.classList.toggle("on", b.dataset.f === S.fmt));
  document.querySelectorAll("#ang-seg [data-a]").forEach(b => b.classList.toggle("on", (b.dataset.a === "deg") === S.deg));
  $("digits").value = S.digits;
}
const env = () => ({ deg: S.deg, Ans: S.ans, M: S.M, ...S.vars });
function preview() {
  const v = $("expr").value.trim();
  if (!v || justDone) { $("prev").innerHTML = "&nbsp;"; return; }
  try { $("prev").innerHTML = "= " + F(CalcCore.evaluate(v, env())); $("prev").className = "calc-prev"; } catch (e) { $("prev").innerHTML = "&nbsp;"; }
}
function insertSci(text) {
  const inp = $("expr");
  if (justDone) { inp.value = /^[÷×−+^²!%]/.test(text) ? "Ans" : ""; justDone = false; }
  const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
  inp.value = inp.value.slice(0, a) + text + inp.value.slice(b);
  const p = a + text.length; inp.focus(); inp.setSelectionRange(p, p); preview();
}
function equals() {
  const v = $("expr").value.trim(); if (!v) return;
  try {
    const r = CalcCore.evaluate(v, env());
    S.ans = r; S.hist.unshift([v, CalcCore.format(r, S.fmt, S.digits)]); S.hist = S.hist.slice(0, 30); save();
    $("res").innerHTML = F(r); $("res").classList.remove("err", "pop"); void $("res").offsetWidth; $("res").classList.add("pop");
    $("prev").innerHTML = "&nbsp;"; justDone = true; drawHist(); drawVars();
  } catch (e) { $("res").textContent = "⚠️ " + e.message; $("res").classList.add("err"); }
}
function pressSci(v) {
  if (stoMode) {
    stoMode = false;
    if ("ABCD".includes(v)) { S.vars[v] = S.ans; save(); drawVars(); toastCalc(`Stored ${CalcCore.format(S.ans)} in ${v}`); }
    drawKeys(); return;
  }
  switch (v) {
    case "2nd": second = !second; drawKeys(); badges(); return;
    case "mode": S.deg = !S.deg; save(); drawKeys(); badges(); preview(); return;
    case "fmt": { const o = ["norm", "sci", "eng", "sig"]; S.fmt = o[(o.indexOf(S.fmt) + 1) % 4]; save(); drawKeys(); badges(); if (justDone) $("res").innerHTML = F(S.ans); preview(); return; }
    case "AC": $("expr").value = ""; $("res").textContent = "0"; $("prev").innerHTML = "&nbsp;"; justDone = false; $("expr").focus(); return;
    case "DEL": { const i = $("expr"), a = i.selectionStart; if (justDone) { justDone = false; } if (a > 0) { i.value = i.value.slice(0, a - 1) + i.value.slice(i.selectionEnd); i.setSelectionRange(a - 1, a - 1); } preview(); i.focus(); return; }
    case "=": equals(); return;
    case "neg": { const i = $("expr"); i.value = i.value ? `−(${justDone ? "Ans" : i.value})` : "−"; justDone = false; preview(); return; }
    case "MC": S.M = 0; save(); badges(); drawVars(); toastCalc("Memory cleared"); return;
    case "MR": insertSci("M"); return;
    case "M+": case "M-": { let x = S.ans; const t = $("expr").value.trim(); if (t && !justDone) { try { x = CalcCore.evaluate(t, env()); } catch (e) {} } S.M += v === "M+" ? x : -x; save(); badges(); drawVars(); toastCalc(`M = ${CalcCore.format(S.M)}`); return; }
    case "STO": stoMode = true; drawKeys(); toastCalc("Store Ans in… press A, B, C or D (in the variables panel)"); return;
  }
  insertSci(v);
  if (second) { second = false; drawKeys(); badges(); }
}
function drawHist() {
  $("hist").innerHTML = S.hist.length ? S.hist.map(([e, r], i) => `<button data-h="${i}"><span>${esc(e)}</span><b>= ${esc(r)}</b></button>`).join("") : `<p class="muted small">Your calculations appear here. Click one to use it again.</p>`;
}
function drawVars() {
  $("vars").innerHTML = [["Ans", S.ans], ["M", S.M], ...Object.entries(S.vars)].map(([k, v]) => `<button data-var="${k}" class="${stoMode && "ABCD".includes(k) ? "sto" : ""}"><b>${k}</b><span>${CalcCore.format(v)}</span></button>`).join("");
}
const CONSTS = [["g", "9.81", "m/s²", "gravity on Earth"], ["c", "3.00E8", "m/s", "speed of light"], ["G", "6.674E-11", "N·m²/kg²", "gravitational constant"], ["h", "6.626E-34", "J·s", "Planck's constant"], ["e⁻", "1.602E-19", "C", "elementary charge"], ["k", "8.99E9", "N·m²/C²", "Coulomb's constant"], ["Nₐ", "6.022E23", "/mol", "Avogadro's number"], ["mₑ", "9.109E-31", "kg", "electron mass"], ["atm", "101325", "Pa", "1 atmosphere"], ["hp", "746", "W", "1 horsepower"], ["R", "8.314", "J/(mol·K)", "gas constant"], ["σ", "5.67E-8", "W/m²K⁴", "Stefan–Boltzmann"]];
$("consts").innerHTML = CONSTS.map(([s, v, u, n], i) => `<button data-c="${i}"><b>${s}</b><span>${v.replace(/E(-?\d+)/, " × 10<sup>$1</sup>")} ${u}</span><small>${n}</small></button>`).join("");
$("consts").onclick = e => { const b = e.target.closest("[data-c]"); if (b) insertSci(CONSTS[+b.dataset.c][1]); };
$("keys").onclick = e => { const b = e.target.closest("[data-v]"); if (b) { flash(b); pressSci(b.dataset.v); } };
$("hist").onclick = e => { const b = e.target.closest("[data-h]"); if (b) { $("expr").value = S.hist[+b.dataset.h][0]; justDone = false; preview(); $("expr").focus(); } };
$("hist-clear").onclick = () => { S.hist = []; save(); drawHist(); };
$("vars").onclick = e => { const b = e.target.closest("[data-var]"); if (!b) return; if (stoMode) pressSci(b.dataset.var); else insertSci(b.dataset.var); };
$("fmt-seg").onclick = e => { const b = e.target.closest("[data-f]"); if (b) { S.fmt = b.dataset.f; save(); badges(); drawKeys(); if (justDone) $("res").innerHTML = F(S.ans); preview(); } };
$("ang-seg").onclick = e => { const b = e.target.closest("[data-a]"); if (b) { S.deg = b.dataset.a === "deg"; save(); badges(); drawKeys(); preview(); } };
$("digits").onchange = e => { S.digits = Math.max(1, Math.min(12, +e.target.value || 3)); save(); badges(); if (justDone) $("res").innerHTML = F(S.ans); preview(); };
$("expr").addEventListener("input", () => { justDone = false; preview(); });
$("expr").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
  else if (e.key === "Escape") pressSci("AC");
  else if (justDone && e.key.length === 1) { const op = /[-+*/^%!]/.test(e.key); $("expr").value = op ? "Ans" : ""; justDone = false; }
});
let toastT;
function toastCalc(m) { let t = document.querySelector(".calc-toast"); if (!t) { t = document.createElement("div"); t.className = "calc-toast"; document.body.appendChild(t); } t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); }
resetBtn("pane-sci", "calculator", () => {
  Object.assign(S, { M: 0, vars: { A: 0, B: 0, C: 0, D: 0 }, ans: 0, hist: [] });
  second = false; stoMode = false; justDone = false;
  $("expr").value = ""; $("res").textContent = "0"; $("prev").innerHTML = "&nbsp;";
  drawKeys(); badges(); drawHist(); drawVars(); toastCalc("↺ Calculator reset — memory, variables and history cleared");
});

// =====================================================================
// 2) GRAPHING
// =====================================================================
const GCOL = ["#6366f1", "#ec4899", "#10b981", "#f59e0b"];
const gcv = $("graph"), gctx = gcv.getContext("2d");
let gW = 800, gH = 480, mouse = null;
function drawFnInputs() {
  $("fns").innerHTML = S.fns.map((f, i) => `<div class="fn-row" style="--c:${GCOL[i]}"><span>y<sub>${i + 1}</sub> =</span><input data-fn="${i}" value="${esc(f)}" placeholder="e.g. 2x+1" spellcheck="false"><i class="fn-err" id="fe${i}"></i></div>`).join("");
}
function winInputs() { ["xmin", "xmax", "ymin", "ymax"].forEach((k, i) => $(k).value = +S.win[i].toPrecision(6)); }
const compiled = () => S.fns.map(f => { if (!f.trim()) return null; try { const c = CalcCore.compile(f); c({ x: 1, deg: S.gdeg }); return c; } catch (e) { return "err:" + e.message; } });
function drawGraph() {
  if (!$("pane-graph").classList.contains("active")) return;
  const dpr = devicePixelRatio || 1, w = gcv.parentElement.clientWidth;
  gW = w; gH = Math.max(320, Math.min(560, Math.round(w * 0.6)));
  gcv.width = gW * dpr; gcv.height = gH * dpr; gcv.style.height = gH + "px"; gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const [x0, x1, y0, y1] = S.win, X = x => (x - x0) / (x1 - x0) * gW, Y = y => gH - (y - y0) / (y1 - y0) * gH;
  gctx.fillStyle = "#fff"; gctx.fillRect(0, 0, gW, gH);
  const step = v => { const r = v / 8, p = 10 ** Math.floor(Math.log10(r)), n = r / p; return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p; };
  const sx = step(x1 - x0), sy = step(y1 - y0);
  gctx.lineWidth = 1; gctx.font = "11px system-ui"; gctx.fillStyle = "#64748b";
  for (let x = Math.ceil(x0 / sx) * sx; x <= x1; x += sx) { gctx.strokeStyle = Math.abs(x) < sx / 1e6 ? "#334155" : "#eef2f7"; gctx.beginPath(); gctx.moveTo(X(x), 0); gctx.lineTo(X(x), gH); gctx.stroke(); if (Math.abs(x) > sx / 1e6) { gctx.textAlign = "center"; gctx.fillText(+x.toPrecision(6), X(x), Math.min(gH - 4, Math.max(12, Y(0) + 14))); } }
  for (let y = Math.ceil(y0 / sy) * sy; y <= y1; y += sy) { gctx.strokeStyle = Math.abs(y) < sy / 1e6 ? "#334155" : "#eef2f7"; gctx.beginPath(); gctx.moveTo(0, Y(y)); gctx.lineTo(gW, Y(y)); gctx.stroke(); if (Math.abs(y) > sy / 1e6) { gctx.textAlign = "right"; gctx.fillText(+y.toPrecision(6), Math.max(30, Math.min(gW - 4, X(0) - 5)), Y(y) + 4); } }
  const fs = compiled();
  fs.forEach((f, i) => {
    const errEl = $("fe" + i); if (errEl) errEl.textContent = typeof f === "string" ? "⚠️ " + f.slice(4) : "";
    if (typeof f !== "function") return;
    gctx.strokeStyle = GCOL[i]; gctx.lineWidth = 2.6; gctx.beginPath(); let pen = false, lastY = null;
    for (let px = 0; px <= gW; px += 1) {
      const x = x0 + px / gW * (x1 - x0), y = f({ x, deg: S.gdeg });
      if (!isFinite(y) || (lastY !== null && Math.abs(y - lastY) > (y1 - y0) * 3)) { pen = false; lastY = isFinite(y) ? y : null; continue; }
      const py = Math.max(-1e4, Math.min(1e4, Y(y)));
      pen ? gctx.lineTo(px, py) : gctx.moveTo(px, py); pen = true; lastY = y;
    }
    gctx.stroke();
  });
  // trace
  if (mouse) {
    const x = x0 + mouse.x / gW * (x1 - x0);
    gctx.strokeStyle = "rgba(15,23,42,.35)"; gctx.setLineDash([4, 4]); gctx.beginPath(); gctx.moveTo(mouse.x, 0); gctx.lineTo(mouse.x, gH); gctx.stroke(); gctx.setLineDash([]);
    const vals = fs.map((f, i) => { if (typeof f !== "function") return ""; const y = f({ x, deg: S.gdeg }); if (isFinite(y)) { gctx.fillStyle = GCOL[i]; gctx.beginPath(); gctx.arc(mouse.x, Y(y), 5, 0, 7); gctx.fill(); } return `<span style="color:${GCOL[i]}">y${i + 1} = <b>${isFinite(y) ? CalcCore.format(y, "sig", 5) : "—"}</b></span>`; }).filter(Boolean);
    $("trace").innerHTML = `x = <b>${CalcCore.format(x, "sig", 5)}</b> ${vals.join(" ")}`;
  }
  keyPoints(fs); valueTable(fs);
}
function keyPoints(fs) {
  const [x0, x1] = S.win, out = [], N = 800, tiny = (x1 - x0) * 1e-9;
  const kf = v => CalcCore.pretty(CalcCore.format(Math.abs(v) < tiny ? 0 : v, "sig", 4));
  fs.forEach((f, i) => {
    if (typeof f !== "function") return;
    const e = x => f({ x, deg: S.gdeg }), roots = [], ext = [];
    let px = x0, py = e(px), pd = null;
    for (let k = 1; k <= N; k++) {
      const x = x0 + (x1 - x0) * k / N, y = e(x);
      if (isFinite(y) && isFinite(py)) {
        if (y === 0) roots.push(x);
        else if (py * y < 0) { let a = px, b = x; for (let it = 0; it < 50; it++) { const m = (a + b) / 2; (e(a) * e(m) <= 0) ? b = m : a = m; } if (Math.abs(e((a + b) / 2)) < Math.abs(y - py)) roots.push((a + b) / 2); }
        const d = y - py;
        if (pd !== null && pd * d < 0) { // refine the turning point with a ternary search
          let a = px - (x1 - x0) / N, c = x; const isMax = pd > 0;
          for (let it = 0; it < 60; it++) { const m1 = a + (c - a) / 3, m2 = c - (c - a) / 3; (isMax ? e(m1) < e(m2) : e(m1) > e(m2)) ? a = m1 : c = m2; }
          const xm = (a + c) / 2; ext.push([xm, e(xm), isMax ? "max" : "min"]);
        }
        pd = d;
      }
      px = x; py = y;
    }
    const y0v = e(0);
    out.push(`<div class="kp" style="--c:${GCOL[i]}"><b>y${i + 1}</b>
      ${isFinite(y0v) && x0 <= 0 && x1 >= 0 ? `<span>y-intercept: (0, ${kf(y0v)})</span>` : ""}
      ${roots.filter((r, k, arr) => !k || Math.abs(r - arr[k - 1]) > (x1 - x0) / 400).slice(0, 4).map(r => `<span>zero: x = ${kf(r)}</span>`).join("")}
      ${ext.slice(0, 3).map(([x, y, t]) => `<span>${t}: (${kf(x)}, ${kf(y)})</span>`).join("")}
      ${!roots.length && !ext.length && !(isFinite(y0v) && x0 <= 0 && x1 >= 0) ? `<span class="muted">nothing special in this window</span>` : ""}</div>`);
  });
  const valid = fs.map((f, i) => [f, i]).filter(([f]) => typeof f === "function");
  if (valid.length >= 2) {
    const [[f, i], [g, j]] = valid, d = x => f({ x, deg: S.gdeg }) - g({ x, deg: S.gdeg }), hits = [];
    let px = x0, pv = d(px);
    for (let k = 1; k <= N; k++) { const x = x0 + (x1 - x0) * k / N, v = d(x); if (isFinite(v) && isFinite(pv) && pv * v <= 0 && pv !== v) { let a = px, b = x; for (let it = 0; it < 50; it++) { const m = (a + b) / 2; d(a) * d(m) <= 0 ? b = m : a = m; } hits.push((a + b) / 2); } px = x; pv = v; }
    if (hits.length) out.push(`<div class="kp" style="--c:#0f172a"><b>y${i + 1} ∩ y${j + 1}</b>${hits.slice(0, 3).map(x => `<span>meet at (${CalcCore.format(x, "sig", 4)}, ${CalcCore.format(f({ x, deg: S.gdeg }), "sig", 4)})</span>`).join("")}</div>`);
  }
  $("keypts").innerHTML = out.join("") || `<p class="muted small">Enter a function to see zeros, maximums, minimums and intersections.</p>`;
}
function valueTable(fs) {
  const st = num($("t-start").value) || 0, sp = num($("t-step").value) || 1, act = fs.map((f, i) => [f, i]).filter(([f]) => typeof f === "function");
  if (!act.length) { $("vtable").innerHTML = ""; return; }
  let h = `<table><tr><th>x</th>${act.map(([, i]) => `<th style="color:${GCOL[i]}">y${i + 1}</th>`).join("")}</tr>`;
  for (let k = 0; k < 11; k++) { const x = st + k * sp; h += `<tr><td>${+x.toPrecision(8)}</td>${act.map(([f]) => { const y = f({ x, deg: S.gdeg }); return `<td>${isFinite(y) ? CalcCore.format(y, "sig", 5) : "—"}</td>`; }).join("")}</tr>`; }
  $("vtable").innerHTML = h + "</table>";
}
function fitY() {
  const fs = compiled().filter(f => typeof f === "function"); if (!fs.length) return;
  let lo = Infinity, hi = -Infinity; const [x0, x1] = S.win;
  fs.forEach(f => { for (let k = 0; k <= 200; k++) { const y = f({ x: x0 + (x1 - x0) * k / 200, deg: S.gdeg }); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } } });
  if (!isFinite(lo)) return; if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.1; S.win[2] = lo - pad; S.win[3] = hi + pad; save(); winInputs(); drawGraph();
}
function zoom(f, cx, cy) {
  const [x0, x1, y0, y1] = S.win; cx = cx ?? (x0 + x1) / 2; cy = cy ?? (y0 + y1) / 2;
  S.win = [cx - (cx - x0) * f, cx + (x1 - cx) * f, cy - (cy - y0) * f, cy + (y1 - cy) * f]; save(); winInputs(); drawGraph();
}
$("fns").addEventListener("input", e => { const i = e.target.dataset.fn; if (i != null) { S.fns[+i] = e.target.value; save(); drawGraph(); } });
document.querySelector(".examples").onclick = e => { const b = e.target.closest("[data-ex]"); if (!b) return; let i = S.fns.findIndex(f => !f.trim()); if (i < 0) i = 3; S.fns[i] = b.dataset.ex; save(); drawFnInputs(); fitY(); };
["xmin", "xmax", "ymin", "ymax"].forEach((k, i) => $(k).onchange = e => { const v = +e.target.value; if (isFinite(v)) { S.win[i] = v; if (S.win[0] < S.win[1] && S.win[2] < S.win[3]) { save(); drawGraph(); } } });
$("g-zin").onclick = () => zoom(0.6); $("g-zout").onclick = () => zoom(1 / 0.6); $("g-fit").onclick = fitY;
$("g-reset").onclick = () => { S.win = [...DEF.win]; save(); winInputs(); drawGraph(); };
["t-start", "t-step"].forEach(k => $(k).oninput = () => valueTable(compiled()));
let drag = null;
gcv.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, win: [...S.win] }; gcv.setPointerCapture(e.pointerId); });
gcv.addEventListener("pointermove", e => {
  const r = gcv.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
  if (drag) { const [x0, x1, y0, y1] = drag.win, dx = (e.clientX - drag.x) / gW * (x1 - x0), dy = (e.clientY - drag.y) / gH * (y1 - y0); S.win = [x0 - dx, x1 - dx, y0 + dy, y1 + dy]; winInputs(); }
  drawGraph();
});
gcv.addEventListener("pointerup", () => { drag = null; save(); });
gcv.addEventListener("pointerleave", () => { mouse = null; drawGraph(); });
gcv.addEventListener("wheel", e => { e.preventDefault(); const r = gcv.getBoundingClientRect(), [x0, x1, y0, y1] = S.win; zoom(e.deltaY > 0 ? 1.15 : 0.87, x0 + (e.clientX - r.left) / gW * (x1 - x0), y1 - (e.clientY - r.top) / gH * (y1 - y0)); }, { passive: false });
addEventListener("resize", () => { drawGraph(); drawLab(); drawVec(); });
const gAng = document.createElement("div"); gAng.className = "seg-row"; gAng.innerHTML = `<span>Angles in graphs</span><div class="seg" id="g-ang-seg"><button data-g="rad">Radians</button><button data-g="deg">Degrees</button></div>`;
document.querySelector(".graph-side .side-card").appendChild(gAng);
const syncGAng = () => { document.querySelectorAll("#g-ang-seg [data-g]").forEach(b => b.classList.toggle("on", (b.dataset.g === "deg") === S.gdeg)); $("g-ang").textContent = S.gdeg ? "degrees" : "radians"; };
$("g-ang-seg").onclick = e => { const b = e.target.closest("[data-g]"); if (b) { S.gdeg = b.dataset.g === "deg"; save(); syncGAng(); drawGraph(); } };
resetBtn("pane-graph", "graph", () => { S.fns = ["", "", "", ""]; S.win = [-10, 10, -10, 10]; S.gdeg = false; $("t-start").value = 0; $("t-step").value = 1; drawFnInputs(); winInputs(); syncGAng(); drawGraph(); });

// =====================================================================
// 3) LAB DATA
// =====================================================================
let LD = (() => { try { return JSON.parse(localStorage.getItem("physlab-calc-lab")); } catch (e) { return null; } })() || { title: "My data", columns: ["x", "y"], rows: [["", ""], ["", ""], ["", ""], ["", ""], ["", ""]], x: 0, y: 1, fit: "lin" };
const saveLD = () => { try { localStorage.setItem("physlab-calc-lab", JSON.stringify(LD)); } catch (e) {} calcBar && calcBar.saved(); };
function maybeLoadSim(force) {
  let d; try { d = JSON.parse(localStorage.getItem("physlab-labdata")); } catch (e) {}
  if (!d || !d.rows || (!force && d.at === LD.fromSim)) { if (force) toastCalc("No simulation data yet — record data in a simulation's 📓 Lab notebook first."); return; }
  LD = { title: `${d.title} (simulation data)`, columns: d.columns, rows: d.rows.map(r => r.map(v => +(+v).toPrecision(8))), x: d.x || 0, y: d.y || 1, fit: "lin", fromSim: d.at };
  saveLD(); drawLabTable(); drawLab(); toastCalc(`Loaded ${d.rows.length} rows from ${d.title}`);
}
function drawLabTable() {
  $("ld-title").textContent = "📊 " + LD.title;
  $("ld-table").innerHTML = `<thead><tr><th>#</th>${LD.columns.map((c, j) => `<th><input data-col="${j}" value="${esc(c)}" aria-label="Column name"></th>`).join("")}<th></th></tr></thead><tbody>${LD.rows.map((r, i) => `<tr><td>${i + 1}</td>${LD.columns.map((_, j) => `<td><input data-r="${i}" data-c="${j}" value="${r[j] ?? ""}" inputmode="decimal"></td>`).join("")}<td><button class="del" data-delrow="${i}" aria-label="Delete row">✕</button></td></tr>`).join("")}</tbody>`;
  const opts = LD.columns.map((c, j) => `<option value="${j}">${esc(c)}</option>`).join("");
  $("ld-x").innerHTML = opts; $("ld-y").innerHTML = opts; $("ld-x").value = LD.x; $("ld-y").value = LD.y; $("ld-fit").value = LD.fit;
}
const colVals = j => LD.rows.map(r => num(r[j])).filter(v => isFinite(v));
function stats(a) {
  const n = a.length; if (!n) return null;
  const s = [...a].sort((p, q) => p - q), mean = a.reduce((p, q) => p + q, 0) / n, sd = n > 1 ? Math.sqrt(a.reduce((p, q) => p + (q - mean) ** 2, 0) / (n - 1)) : 0;
  return { n, mean, median: n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, min: s[0], max: s[n - 1], range: s[n - 1] - s[0], sd, se: sd / Math.sqrt(n), sum: a.reduce((p, q) => p + q, 0) };
}
function quadFit(xs, ys) {
  const n = xs.length; if (n < 3) return null;
  const S_ = k => xs.reduce((p, x) => p + x ** k, 0), T = k => xs.reduce((p, x, i) => p + x ** k * ys[i], 0);
  const m = [[S_(4), S_(3), S_(2), T(2)], [S_(3), S_(2), S_(1), T(1)], [S_(2), S_(1), n, T(0)]];
  for (let c = 0; c < 3; c++) { let p = c; for (let r = c + 1; r < 3; r++) if (Math.abs(m[r][c]) > Math.abs(m[p][c])) p = r; [m[c], m[p]] = [m[p], m[c]]; if (Math.abs(m[c][c]) < 1e-12) return null; for (let r = 0; r < 3; r++) if (r !== c) { const f = m[r][c] / m[c][c]; for (let k = c; k < 4; k++) m[r][k] -= f * m[c][k]; } }
  const a = m[0][3] / m[0][0], b = m[1][3] / m[1][1], c = m[2][3] / m[2][2], my = ys.reduce((p, q) => p + q, 0) / n;
  const ssr = ys.reduce((p, y, i) => p + (y - (a * xs[i] ** 2 + b * xs[i] + c)) ** 2, 0), sst = ys.reduce((p, y) => p + (y - my) ** 2, 0);
  return { a, b, c, r2: sst ? 1 - ssr / sst : 1 };
}
function drawLab() {
  if (!$("pane-lab").classList.contains("active")) return;
  const cv = $("ld-canvas"), ctx = cv.getContext("2d"), dpr = devicePixelRatio || 1, w = cv.parentElement.clientWidth - 40, h = Math.round(Math.max(260, w * 0.62));
  cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const pts = LD.rows.map(r => [num(r[LD.x]), num(r[LD.y])]).filter(([x, y]) => isFinite(x) && isFinite(y)), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
  // stats
  $("ld-stats").innerHTML = LD.columns.map((c, j) => { const s = stats(colVals(j)); return s ? `<div class="st-col"><h3>${esc(c)}</h3>${[["n", s.n], ["Mean", s.mean], ["Median", s.median], ["Min", s.min], ["Max", s.max], ["Range", s.range], ["Std. deviation", s.sd], ["Std. error", s.se], ["Sum", s.sum]].map(([k, v]) => `<div><span>${k}</span><b>${k === "n" ? v : CalcCore.format(v, "sig", 4)}</b></div>`).join("")}</div>` : `<div class="st-col"><h3>${esc(c)}</h3><p class="muted small">no numbers yet</p></div>`; }).join("");
  if (pts.length < 1) { ctx.fillStyle = "#94a3b8"; ctx.font = "15px system-ui"; ctx.textAlign = "center"; ctx.fillText("Type or load data to see a graph", w / 2, h / 2); $("ld-fitout").innerHTML = ""; return; }
  const pad = { l: 56, r: 16, t: 16, b: 40 };
  let x0 = Math.min(...xs, LD.fit === "prop" ? 0 : Infinity), x1 = Math.max(...xs), y0 = Math.min(...ys, LD.fit === "prop" ? 0 : Infinity), y1 = Math.max(...ys);
  if (x0 === x1) { x0 -= 1; x1 += 1; } if (y0 === y1) { y0 -= 1; y1 += 1; }
  const px = (x1 - x0) * .05, py = (y1 - y0) * .08; x0 -= px; x1 += px; y0 -= py; y1 += py;
  const X = v => pad.l + (v - x0) / (x1 - x0) * (w - pad.l - pad.r), Y = v => h - pad.b - (v - y0) / (y1 - y0) * (h - pad.t - pad.b);
  ctx.font = "11px system-ui"; ctx.lineWidth = 1;
  for (let k = 0; k <= 5; k++) { const xv = x0 + (x1 - x0) * k / 5, yv = y0 + (y1 - y0) * k / 5; ctx.strokeStyle = "#eef2f7"; ctx.beginPath(); ctx.moveTo(X(xv), pad.t); ctx.lineTo(X(xv), h - pad.b); ctx.moveTo(pad.l, Y(yv)); ctx.lineTo(w - pad.r, Y(yv)); ctx.stroke(); ctx.fillStyle = "#64748b"; ctx.textAlign = "center"; ctx.fillText(CalcCore.format(xv, "sig", 3), X(xv), h - pad.b + 15); ctx.textAlign = "right"; ctx.fillText(CalcCore.format(yv, "sig", 3), pad.l - 6, Y(yv) + 4); }
  ctx.fillStyle = "#334155"; ctx.font = "bold 12px system-ui"; ctx.textAlign = "center"; ctx.fillText(LD.columns[LD.x], (pad.l + w - pad.r) / 2, h - 6);
  ctx.save(); ctx.translate(14, (pad.t + h - pad.b) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(LD.columns[LD.y], 0, 0); ctx.restore();
  ctx.fillStyle = "#7c3aed"; pts.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(X(x), Y(y), 4.5, 0, 7); ctx.fill(); });
  let fn = null, html = "";
  if (LD.fit === "lin") { const f = linearFit(xs, ys); if (f) { fn = x => f.m * x + f.b; html = `<div class="fit-eq">y = <b>${CalcCore.format(f.m, "sig", 4)}</b>·x ${f.b < 0 ? "−" : "+"} <b>${CalcCore.format(Math.abs(f.b), "sig", 4)}</b></div><div class="fit-chips"><span>slope m = ${CalcCore.format(f.m, "sig", 4)}</span><span>intercept b = ${CalcCore.format(f.b, "sig", 4)}</span><span>r = ${f.r.toFixed(4)}</span><span>R² = ${f.r2.toFixed(4)}</span></div><p class="muted small">The <b>slope</b> has units of (${esc(LD.columns[LD.y])}) ÷ (${esc(LD.columns[LD.x])}). On a position–time graph it's the velocity; on a velocity–time graph it's the acceleration.</p>`; } }
  if (LD.fit === "prop" && xs.length) { const sxx = xs.reduce((p, x) => p + x * x, 0); if (sxx) { const k = xs.reduce((p, x, i) => p + x * ys[i], 0) / sxx, my = ys.reduce((p, q) => p + q, 0) / ys.length, r2 = 1 - ys.reduce((p, y, i) => p + (y - k * xs[i]) ** 2, 0) / (ys.reduce((p, y) => p + (y - my) ** 2, 0) || 1); fn = x => k * x; html = `<div class="fit-eq">y = <b>${CalcCore.format(k, "sig", 4)}</b>·x</div><div class="fit-chips"><span>k = ${CalcCore.format(k, "sig", 4)}</span><span>R² = ${r2.toFixed(4)}</span></div>`; } }
  if (LD.fit === "quad") { const q = quadFit(xs, ys); if (q) { fn = x => q.a * x * x + q.b * x + q.c; html = `<div class="fit-eq">y = <b>${CalcCore.format(q.a, "sig", 4)}</b>x² ${q.b < 0 ? "−" : "+"} <b>${CalcCore.format(Math.abs(q.b), "sig", 4)}</b>x ${q.c < 0 ? "−" : "+"} <b>${CalcCore.format(Math.abs(q.c), "sig", 4)}</b></div><div class="fit-chips"><span>a = ${CalcCore.format(q.a, "sig", 4)}</span><span>2a = ${CalcCore.format(2 * q.a, "sig", 4)}</span><span>R² = ${q.r2.toFixed(4)}</span></div><p class="muted small">For distance vs. time with constant acceleration, Δx = ½at² + v₀t, so <b>acceleration = 2a</b>.</p>`; } else html = `<p class="muted small">A quadratic fit needs at least 3 points.</p>`; }
  if (fn) { ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.2; ctx.setLineDash([7, 5]); ctx.beginPath(); for (let k = 0; k <= 200; k++) { const x = x0 + (x1 - x0) * k / 200, y = fn(x); k ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); } ctx.stroke(); ctx.setLineDash([]); }
  $("ld-fitout").innerHTML = html || (LD.fit !== "none" ? `<p class="muted small">Enter at least 2 points with different x values for a best-fit line.</p>` : "");
}
$("ld-table").addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.col != null) { LD.columns[+t.dataset.col] = t.value; const opts = LD.columns.map((c, j) => `<option value="${j}">${esc(c)}</option>`).join(""); $("ld-x").innerHTML = opts; $("ld-y").innerHTML = opts; $("ld-x").value = LD.x; $("ld-y").value = LD.y; }
  else if (t.dataset.r != null) LD.rows[+t.dataset.r][+t.dataset.c] = t.value;
  saveLD(); drawLab();
});
$("ld-table").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.r != null) { const r = +e.target.dataset.r, c = +e.target.dataset.c; if (r === LD.rows.length - 1) { LD.rows.push(LD.columns.map(() => "")); drawLabTable(); } const n = document.querySelector(`[data-r="${r + 1}"][data-c="${c}"]`); if (n) n.focus(); } });
$("ld-table").addEventListener("click", e => { const d = e.target.closest("[data-delrow]"); if (d) { LD.rows.splice(+d.dataset.delrow, 1); if (!LD.rows.length) LD.rows.push(LD.columns.map(() => "")); saveLD(); drawLabTable(); drawLab(); } });
$("ld-addrow").onclick = () => { LD.rows.push(LD.columns.map(() => "")); saveLD(); drawLabTable(); };
$("ld-addcol").onclick = () => { LD.columns.push("col " + (LD.columns.length + 1)); LD.rows.forEach(r => r.push("")); saveLD(); drawLabTable(); drawLab(); };
$("ld-x").onchange = e => { LD.x = +e.target.value; saveLD(); drawLab(); };
$("ld-y").onchange = e => { LD.y = +e.target.value; saveLD(); drawLab(); };
$("ld-fit").onchange = e => { LD.fit = e.target.value; saveLD(); drawLab(); };
$("ld-sim").onclick = () => maybeLoadSim(true);
$("ld-example").onclick = () => { LD = { title: "Example: ball dropped from rest", columns: ["time (s)", "distance fallen (m)"], rows: [[0, 0], [0.2, 0.21], [0.4, 0.77], [0.6, 1.79], [0.8, 3.12], [1.0, 4.93], [1.2, 7.02]], x: 0, y: 1, fit: "quad" }; saveLD(); drawLabTable(); drawLab(); toastCalc("Example loaded — the quadratic fit finds g = 2a ≈ 9.8 m/s²"); };
$("ld-paste").onclick = () => $("ld-pastebox").classList.toggle("hidden");
$("ld-pasteok").onclick = () => {
  const lines = $("ld-pastetext").value.trim().split(/\r?\n/).map(l => l.split(/[,\t;]+/).map(x => x.trim())).filter(l => l.some(Boolean));
  if (!lines.length) return;
  const header = lines[0].some(v => isNaN(num(v)));
  const cols = header ? lines[0] : lines[0].map((_, j) => "col " + (j + 1)), rows = (header ? lines.slice(1) : lines).map(r => cols.map((_, j) => r[j] ?? ""));
  LD = { title: "Pasted data", columns: cols, rows: rows.length ? rows : [cols.map(() => "")], x: 0, y: Math.min(1, cols.length - 1), fit: "lin" };
  saveLD(); drawLabTable(); drawLab(); $("ld-pastebox").classList.add("hidden"); $("ld-pastetext").value = ""; toastCalc(`Loaded ${rows.length} rows`);
};
const clearLab = () => { LD = { title: "My data", columns: ["x", "y"], rows: [["", ""], ["", ""], ["", ""], ["", ""], ["", ""]], x: 0, y: 1, fit: "lin", fromSim: LD.fromSim }; saveLD(); drawLabTable(); drawLab(); };
$("ld-clear").onclick = () => { if (confirm("Clear all the data in the table?")) clearLab(); };
function errCalc() {
  const m = num($("pe-m").value), a = num($("pe-a").value);
  $("pe-out").innerHTML = isFinite(m) && isFinite(a) && a !== 0 ? `<ol class="steps"><li><span>Formula</span><div>% error = |measured − accepted| ÷ accepted × 100</div></li><li><span>Substitute</span><div>|${m} − ${a}| ÷ ${a} × 100</div></li><li><span>Answer</span><div><b>${CalcCore.format(Math.abs(m - a) / Math.abs(a) * 100, "sig", 3)}%</b></div></li></ol>` : "";
  const p = num($("pd-a").value), q = num($("pd-b").value);
  $("pd-out").innerHTML = isFinite(p) && isFinite(q) && p + q !== 0 ? `<ol class="steps"><li><span>Formula</span><div>% diff = |v₁ − v₂| ÷ ((v₁ + v₂) ÷ 2) × 100</div></li><li><span>Substitute</span><div>|${p} − ${q}| ÷ ${CalcCore.format((p + q) / 2, "sig", 4)} × 100</div></li><li><span>Answer</span><div><b>${CalcCore.format(Math.abs(p - q) / Math.abs((p + q) / 2) * 100, "sig", 3)}%</b></div></li></ol>` : "";
}
["pe-m", "pe-a", "pd-a", "pd-b"].forEach(k => $(k).oninput = errCalc);
resetBtn("pane-lab", "lab data", () => { clearLab(); ["pe-m", "pe-a", "pd-a", "pd-b"].forEach(k => $(k).value = ""); errCalc(); toastCalc("↺ Lab data cleared"); });

// =====================================================================
// 4) VECTORS
// =====================================================================
const VCOL = ["#2563eb", "#16a34a", "#f59e0b", "#ec4899", "#0891b2", "#7c3aed"];
const defVecs = () => [{ a: 5, b: 30, sign: 1 }, { a: 4, b: 120, sign: 1 }];
if (!Array.isArray(S.vecs)) S.vecs = defVecs();
const toXY = v => S.vmode === "polar" ? [v.a * Math.cos(v.b * Math.PI / 180), v.a * Math.sin(v.b * Math.PI / 180)] : [v.a, v.b];
function drawVecRows() {
  document.querySelectorAll("#vec-mode [data-m]").forEach(b => b.classList.toggle("on", b.dataset.m === S.vmode));
  const [la, lb] = S.vmode === "polar" ? ["magnitude", "angle (°)"] : ["x", "y"];
  $("vec-rows").innerHTML = S.vecs.map((v, i) => `<div class="vec-row" style="--c:${VCOL[i % 6]}"><b>${String.fromCharCode(65 + i)}</b>
    <select data-vs="${i}" aria-label="Add or subtract"><option value="1" ${v.sign > 0 ? "selected" : ""}>＋ add</option><option value="-1" ${v.sign < 0 ? "selected" : ""}>− subtract</option></select>
    <label>${la}<input data-va="${i}" value="${v.a}" inputmode="decimal"></label><label>${lb}<input data-vb="${i}" value="${v.b}" inputmode="decimal"></label>
    <button class="del" data-vdel="${i}" aria-label="Remove vector">✕</button></div>`).join("");
}
function drawVec() {
  if (!$("pane-vec").classList.contains("active")) return;
  const vs = S.vecs.map((v, idx) => ({ ...v, idx, a: num(v.a), b: num(v.b) })).filter(v => isFinite(v.a) && isFinite(v.b));
  const snap0 = x => Math.abs(x) < 1e-9 ? 0 : x;
  const comps = vs.map(v => { const [x, y] = toXY(v); return [snap0(x * v.sign), snap0(y * v.sign)]; });
  const Rx = snap0(comps.reduce((p, c) => p + c[0], 0)), Ry = snap0(comps.reduce((p, c) => p + c[1], 0)), R = Math.hypot(Rx, Ry), th = ((Math.atan2(Ry, Rx) * 180 / Math.PI) + 360) % 360;
  // canvas
  const cv = $("vec-canvas"), ctx = cv.getContext("2d"), dpr = devicePixelRatio || 1, w = cv.parentElement.clientWidth - 40, h = Math.round(Math.max(300, Math.min(520, w * 0.8)));
  cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px"; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const tips = [[0, 0]]; comps.forEach(c => tips.push([tips.at(-1)[0] + c[0], tips.at(-1)[1] + c[1]]));
  const xsA = tips.map(t => t[0]), ysA = tips.map(t => t[1]);
  const ext = Math.max(1, ...xsA.map(Math.abs), ...ysA.map(Math.abs)) * 1.2, sc = Math.min(w, h) / 2 / ext;
  const cx = w / 2 - (Math.max(...xsA) + Math.min(...xsA)) / 2 * sc * 0.0, cy = h / 2;
  const P = (x, y) => [cx + x * sc, cy - y * sc];
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
  const step = (() => { const r = ext / 5, p = 10 ** Math.floor(Math.log10(r)), n = r / p; return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p; })();
  ctx.lineWidth = 1; ctx.font = "10px system-ui"; ctx.fillStyle = "#94a3b8";
  for (let k = -Math.ceil(w / 2 / sc / step); k <= Math.ceil(w / 2 / sc / step); k++) { const [x] = P(k * step, 0); ctx.strokeStyle = k ? "#f1f5f9" : "#94a3b8"; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); if (k) { ctx.textAlign = "center"; ctx.fillText(+(k * step).toPrecision(4), x, cy + 13); } }
  for (let k = -Math.ceil(h / 2 / sc / step); k <= Math.ceil(h / 2 / sc / step); k++) { const [, y] = P(0, k * step); ctx.strokeStyle = k ? "#f1f5f9" : "#94a3b8"; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); if (k) { ctx.textAlign = "right"; ctx.fillText(+(k * step).toPrecision(4), cx - 4, y + 4); } }
  const arrowV = (x1, y1, x2, y2, col, lw, label) => {
    const [a, b] = P(x1, y1), [c, d] = P(x2, y2), ang = Math.atan2(d - b, c - a), L = Math.hypot(c - a, d - b); if (L < 2) return;
    const hs = Math.min(14, L / 2); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c - Math.cos(ang) * hs * .7, d - Math.sin(ang) * hs * .7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(c, d); ctx.lineTo(c - hs * Math.cos(ang - .42), d - hs * Math.sin(ang - .42)); ctx.lineTo(c - hs * Math.cos(ang + .42), d - hs * Math.sin(ang + .42)); ctx.fill();
    if (label) { ctx.font = "bold 14px system-ui"; ctx.textAlign = "center"; ctx.fillText(label, (a + c) / 2 - Math.sin(ang) * 14, (b + d) / 2 + Math.cos(ang) * 14); }
  };
  comps.forEach((c, i) => arrowV(tips[i][0], tips[i][1], tips[i + 1][0], tips[i + 1][1], VCOL[vs[i].idx % 6], 4, (vs[i].sign < 0 ? "−" : "") + String.fromCharCode(65 + vs[i].idx)));
  if (comps.length) { ctx.setLineDash([5, 4]); arrowV(0, 0, Rx, 0, "#dc2626", 2); arrowV(Rx, 0, Rx, Ry, "#dc2626", 2); ctx.setLineDash([]); arrowV(0, 0, Rx, Ry, "#7c3aed", 5, "R"); }
  $("vec-res").innerHTML = comps.length ? `<div class="vr-big">R = <b>${CalcCore.format(R, "sig", 4)}</b> at <b>${CalcCore.format(th, "sig", 4)}°</b></div><div class="fit-chips"><span>Rₓ = ${CalcCore.format(Rx, "sig", 4)}</span><span>Rᵧ = ${CalcCore.format(Ry, "sig", 4)}</span>${vs.length >= 2 ? (() => { const [a, b] = comps, dot = snap0(a[0] * b[0] + a[1] * b[1]), ang = Math.acos(Math.max(-1, Math.min(1, dot / (Math.hypot(...a) * Math.hypot(...b) || 1)))) * 180 / Math.PI; return `<span>A·B = ${CalcCore.format(dot, "sig", 4)}</span><span>angle between A and B = ${CalcCore.format(ang, "sig", 4)}°</span>`; })() : ""}</div>` : "";
  // steps table
  $("vec-steps").innerHTML = comps.length ? `<table class="vec-table"><tr><th>Vector</th><th>x-component</th><th>y-component</th></tr>${comps.map((c, i) => { const v = vs[i], n = (v.sign < 0 ? "−" : "") + String.fromCharCode(65 + v.idx); return `<tr style="color:${VCOL[v.idx % 6]}"><td><b>${n}</b></td><td>${S.vmode === "polar" ? `${v.sign < 0 ? "−" : ""}${v.a} cos ${v.b}° = ` : ""}<b>${CalcCore.format(c[0], "sig", 4)}</b></td><td>${S.vmode === "polar" ? `${v.sign < 0 ? "−" : ""}${v.a} sin ${v.b}° = ` : ""}<b>${CalcCore.format(c[1], "sig", 4)}</b></td></tr>`; }).join("")}<tr class="sum"><td><b>R</b></td><td>Rₓ = <b>${CalcCore.format(Rx, "sig", 4)}</b></td><td>Rᵧ = <b>${CalcCore.format(Ry, "sig", 4)}</b></td></tr></table>
    <ol class="steps"><li><span>Add the components</span><div>Rₓ = ${CalcCore.format(Rx, "sig", 4)}, Rᵧ = ${CalcCore.format(Ry, "sig", 4)}</div></li><li><span>Magnitude</span><div>R = √(Rₓ² + Rᵧ²) = <b>${CalcCore.format(R, "sig", 4)}</b></div></li><li><span>Direction</span><div>θ = tan⁻¹(Rᵧ ÷ Rₓ), adjusted for the quadrant = <b>${CalcCore.format(th, "sig", 4)}°</b></div></li></ol>` : `<p class="muted">Enter at least one vector.</p>`;
}
$("vec-rows").addEventListener("input", e => {
  const t = e.target, i = +(t.dataset.va ?? t.dataset.vb ?? t.dataset.vs);
  if (t.dataset.va != null) S.vecs[i].a = t.value; if (t.dataset.vb != null) S.vecs[i].b = t.value; if (t.dataset.vs != null) S.vecs[i].sign = +t.value;
  save(); drawVec();
});
$("vec-rows").addEventListener("click", e => { const d = e.target.closest("[data-vdel]"); if (d) { S.vecs.splice(+d.dataset.vdel, 1); save(); drawVecRows(); drawVec(); } });
$("vec-add").onclick = () => { if (S.vecs.length >= 6) return toastCalc("Up to 6 vectors"); S.vecs.push({ a: 3, b: S.vmode === "polar" ? 270 : -2, sign: 1 }); save(); drawVecRows(); drawVec(); };
$("vec-ex").onclick = () => { S.vmode = "polar"; S.vecs = [{ a: 6, b: 0, sign: 1 }, { a: 8, b: 90, sign: 1 }]; save(); drawVecRows(); drawVec(); toastCalc("Hiker: 6 km east + 8 km north → 10 km at 53.1°"); };
$("vec-mode").onclick = e => {
  const b = e.target.closest("[data-m]"); if (!b || b.dataset.m === S.vmode) return;
  S.vecs = S.vecs.map(v => { const a = num(v.a), bb = num(v.b); if (!isFinite(a) || !isFinite(bb)) return v; if (S.vmode === "polar") { const [x, y] = toXY({ a, b: bb }); return { a: +x.toPrecision(5), b: +y.toPrecision(5), sign: v.sign }; } return { a: +Math.hypot(a, bb).toPrecision(5), b: +(((Math.atan2(bb, a) * 180 / Math.PI) + 360) % 360).toPrecision(5), sign: v.sign }; });
  S.vmode = b.dataset.m; save(); drawVecRows(); drawVec();
};
resetBtn("pane-vec", "vectors", () => { S.vmode = "polar"; S.vecs = defVecs(); drawVecRows(); drawVec(); toastCalc("↺ Vectors reset"); });

// =====================================================================
// 5) KINEMATICS (SUVAT)
// =====================================================================
const KV = [["dx", "Δx", "displacement", "m"], ["v0", "v₀", "initial velocity", "m/s"], ["v", "v", "final velocity", "m/s"], ["a", "a", "acceleration", "m/s²"], ["t", "t", "time", "s"]];
$("kin-grid").innerHTML = KV.map(([k, s, n, u]) => `<label class="kin-in"><span><i>${s}</i> ${n}</span><div><input id="k-${k}" inputmode="decimal" placeholder="?"><em>${u}</em></div></label>`).join("");
function solveKin() {
  const known = {}; KV.forEach(([k]) => { const v = num($("k-" + k).value); if (isFinite(v)) known[k] = v; });
  const out = $("kin-out"), n = Object.keys(known).length;
  KV.forEach(([k]) => $("k-" + k).classList.remove("solved", "bad"));
  if (n < 3) { out.innerHTML = `<div class="fb bad">Enter at least <b>3</b> of the 5 values (you entered ${n}).</div>`; return; }
  const V = { ...known }, steps = [], sym = { dx: "Δx", v0: "v₀", v: "v", a: "a", t: "t" }, f = x => CalcCore.format(x, "sig", 4), has = k => k in V;
  const add = (k, val, eq, sub, note) => { V[k] = val; steps.push({ k, eq, sub, val, note }); };
  for (let guard = 0; guard < 6 && Object.keys(V).length < 5; guard++) {
    if (!has("v") && has("v0") && has("a") && has("t")) add("v", V.v0 + V.a * V.t, "v = v₀ + at", `v = ${f(V.v0)} + (${f(V.a)})(${f(V.t)})`);
    else if (!has("v0") && has("v") && has("a") && has("t")) add("v0", V.v - V.a * V.t, "v₀ = v − at", `v₀ = ${f(V.v)} − (${f(V.a)})(${f(V.t)})`);
    else if (!has("a") && has("v") && has("v0") && has("t")) { if (!V.t) break; add("a", (V.v - V.v0) / V.t, "a = (v − v₀) ÷ t", `a = (${f(V.v)} − ${f(V.v0)}) ÷ ${f(V.t)}`); }
    else if (!has("t") && has("v") && has("v0") && has("a") && V.a) add("t", (V.v - V.v0) / V.a, "t = (v − v₀) ÷ a", `t = (${f(V.v)} − ${f(V.v0)}) ÷ ${f(V.a)}`);
    else if (!has("dx") && has("v0") && has("t") && has("a")) add("dx", V.v0 * V.t + 0.5 * V.a * V.t ** 2, "Δx = v₀t + ½at²", `Δx = (${f(V.v0)})(${f(V.t)}) + ½(${f(V.a)})(${f(V.t)})²`);
    else if (!has("dx") && has("v0") && has("v") && has("t")) add("dx", 0.5 * (V.v0 + V.v) * V.t, "Δx = ½(v₀ + v)t", `Δx = ½(${f(V.v0)} + ${f(V.v)})(${f(V.t)})`);
    else if (!has("dx") && has("v") && has("t") && has("a")) add("dx", V.v * V.t - 0.5 * V.a * V.t ** 2, "Δx = vt − ½at²", `Δx = (${f(V.v)})(${f(V.t)}) − ½(${f(V.a)})(${f(V.t)})²`);
    else if (!has("dx") && has("v") && has("v0") && has("a") && V.a) add("dx", (V.v ** 2 - V.v0 ** 2) / (2 * V.a), "Δx = (v² − v₀²) ÷ 2a", `Δx = (${f(V.v)}² − ${f(V.v0)}²) ÷ (2 × ${f(V.a)})`);
    else if (!has("t") && !has("v") && has("dx") && has("v0") && has("a")) {
      let t;
      if (V.a === 0) t = V.v0 ? V.dx / V.v0 : NaN;
      else { const D = V.v0 ** 2 + 2 * V.a * V.dx; if (D < 0) { out.innerHTML = `<div class="fb bad">No real time: the object never reaches Δx = ${f(V.dx)} m.</div>`; return; } const all = [(-V.v0 + Math.sqrt(D)) / V.a, (-V.v0 - Math.sqrt(D)) / V.a].sort((p, q) => p - q), pos = all.filter(x => x > 1e-9); t = pos.length ? pos[0] : all.find(x => x >= -1e-9); }
      if (!isFinite(t)) { out.innerHTML = `<div class="fb bad">No positive time solves this.</div>`; return; }
      add("t", t, "Δx = v₀t + ½at² (quadratic in t)", `½(${f(V.a)})t² + (${f(V.v0)})t − ${f(V.dx)} = 0 → quadratic formula`, "The quadratic formula gives two roots; the first positive time is used (t = 0 would just be the starting moment).");
    }
    else if (!has("v") && has("v0") && has("a") && has("dx")) { const q = V.v0 ** 2 + 2 * V.a * V.dx; if (q < 0) { out.innerHTML = `<div class="fb bad">No real answer: v² = v₀² + 2aΔx would be negative. The object never reaches that displacement.</div>`; return; } add("v", Math.sqrt(q), "v = √(v₀² + 2aΔx)", `v = √(${f(V.v0)}² + 2(${f(V.a)})(${f(V.dx)}))`, "The square root gives ±; the positive value is shown (choose the sign that matches the direction of motion)."); }
    else if (!has("v0") && has("v") && has("a") && has("dx")) { const q = V.v ** 2 - 2 * V.a * V.dx; if (q < 0) { out.innerHTML = `<div class="fb bad">No real answer for these values.</div>`; return; } const r = Math.sqrt(q), pick = V.a ? ([r, -r].find(c => (V.v - c) / V.a > 0) ?? r) : r; add("v0", pick, "v₀ = ±√(v² − 2aΔx)", `v₀ = ±√(${f(V.v)}² − 2(${f(V.a)})(${f(V.dx)}))`, "The sign is chosen so that the time comes out positive."); }
    else if (!has("a") && has("v") && has("v0") && has("dx") && V.dx) add("a", (V.v ** 2 - V.v0 ** 2) / (2 * V.dx), "a = (v² − v₀²) ÷ 2Δx", `a = (${f(V.v)}² − ${f(V.v0)}²) ÷ (2 × ${f(V.dx)})`);
    else if (!has("a") && has("dx") && has("v0") && has("t") && V.t) add("a", 2 * (V.dx - V.v0 * V.t) / V.t ** 2, "a = 2(Δx − v₀t) ÷ t²", `a = 2(${f(V.dx)} − (${f(V.v0)})(${f(V.t)})) ÷ ${f(V.t)}²`);
    else if (!has("v0") && has("dx") && has("t") && has("a") && V.t) add("v0", (V.dx - 0.5 * V.a * V.t ** 2) / V.t, "v₀ = (Δx − ½at²) ÷ t", `v₀ = (${f(V.dx)} − ½(${f(V.a)})(${f(V.t)})²) ÷ ${f(V.t)}`);
    else if (!has("v0") && has("dx") && has("v") && has("t") && V.t) add("v0", 2 * V.dx / V.t - V.v, "v₀ = 2Δx ÷ t − v", `v₀ = 2(${f(V.dx)}) ÷ ${f(V.t)} − ${f(V.v)}`);
    else if (!has("t") && has("dx") && has("v0") && has("v") && V.v0 + V.v) add("t", 2 * V.dx / (V.v0 + V.v), "t = 2Δx ÷ (v₀ + v)", `t = 2(${f(V.dx)}) ÷ (${f(V.v0)} + ${f(V.v)})`);
    else if (!has("t") && has("dx") && has("v") && has("a")) {
      const D = V.v ** 2 - 2 * V.a * V.dx; if (D < 0) { out.innerHTML = `<div class="fb bad">No real answer for these values.</div>`; return; }
      const r = Math.sqrt(D), v0 = V.a ? ([r, -r].find(c => (V.v - c) / V.a > 0) ?? r) : r; add("v0", v0, "v₀ = ±√(v² − 2aΔx)", `v₀ = ±√(${f(V.v)}² − 2(${f(V.a)})(${f(V.dx)}))`, "The sign is chosen so that the time comes out positive.");
    }
    else break;
  }
  if (Object.keys(V).length < 5) { out.innerHTML = `<div class="fb bad">These values can't be solved together — check that they're consistent.</div>`; return; }
  KV.forEach(([k]) => { if (!(k in known)) { $("k-" + k).value = +V[k].toPrecision(5); $("k-" + k).classList.add("solved"); } });
  out.innerHTML = `<div class="kin-known"><b>Given:</b> ${Object.keys(known).map(k => `${sym[k]} = ${f(known[k])} ${KV.find(x => x[0] === k)[3]}`).join(", ")}</div>
    <ol class="steps">${steps.map(s => `<li><span>Find ${sym[s.k]} using ${s.eq}</span><div>${s.sub}<br><b>${sym[s.k]} = ${f(s.val)} ${KV.find(x => x[0] === s.k)[3]}</b>${s.note ? `<br><small class="muted">${s.note}</small>` : ""}</div></li>`).join("")}</ol>
    <div class="kin-sum">${KV.map(([k, s, n, u]) => `<span class="${k in known ? "" : "new"}"><i>${s}</i> = <b>${f(V[k])}</b> ${u}</span>`).join("")}</div>`;
}
$("kin-solve").onclick = solveKin;
$("kin-grid").addEventListener("keydown", e => { if (e.key === "Enter") solveKin(); });
$("kin-grid").addEventListener("input", e => e.target.classList.remove("solved"));
const clearKin = () => { KV.forEach(([k]) => { $("k-" + k).value = ""; $("k-" + k).classList.remove("solved"); }); $("kin-out").innerHTML = `<p class="muted">Your step-by-step solution will appear here.</p>`; };
$("kin-clear").onclick = clearKin;
$("kin-ff").onclick = () => { $("k-a").value = -9.81; $("k-a").classList.remove("solved"); toastCalc("a = −9.81 m/s² (up is positive). Add two more values."); };
$("kin-ex").onclick = () => { clearKin(); $("k-v0").value = 0; $("k-a").value = 3; $("k-t").value = 4; solveKin(); };
resetBtn("pane-kin", "kinematics", () => { clearKin(); toastCalc("↺ Kinematics solver reset"); });

// ---------------- Saved work · Reset · Export PDF ----------------
calcBar = createWorkBar($("calc-workbar"), {
  resetLabel: "Reset", resetTitle: "Reset the calculator tab you are on",
  onReset() {
    const t = document.querySelector(".tab-pane.active"), b = t && t.querySelector(".reset-btn");
    if (b && confirm(`Reset the ${document.querySelector("#calc-tabs .active").textContent.trim()} tab?`)) b.click();
  },
  onExport() {
    const pane = document.querySelector(".tab-pane.active"), name = document.querySelector("#calc-tabs .active").textContent.trim();
    const clone = pane.cloneNode(true);
    // canvases → images, inputs → their values
    const srcC = pane.querySelectorAll("canvas"), dstC = clone.querySelectorAll("canvas");
    dstC.forEach((c, i) => { const img = document.createElement("img"); try { img.src = srcC[i].toDataURL("image/png"); } catch (e) {} c.replaceWith(img); });
    const srcI = pane.querySelectorAll("input, textarea, select"), dstI = clone.querySelectorAll("input, textarea, select");
    dstI.forEach((el, i) => { const o = srcI[i]; const sp = document.createElement("b"); sp.textContent = o.tagName === "SELECT" ? (o.options[o.selectedIndex] || {}).text || "" : o.value; if (o.type === "checkbox") sp.textContent = o.checked ? "☑" : "☐"; el.replaceWith(sp); });
    let extra = "";
    if (pane.id === "pane-sci") extra = `<h2>History</h2><table><tr><th style="text-align:left">Expression</th><th>Answer</th></tr>${S.hist.map(([e, r]) => `<tr><td style="text-align:left">${esc(e)}</td><td>${esc(r)}</td></tr>`).join("") || "<tr><td colspan=2>No calculations yet</td></tr>"}</table>`;
    printDocument(`Physics Calculator — ${name}`, `<h1>Physics Calculator — ${name}</h1><div class="meta"><span>Date: <b>${new Date().toLocaleDateString()}</b></span></div><div class="name">Name: <span>&nbsp;</span></div>${pane.id === "pane-sci" ? extra : clone.innerHTML}`);
  }
});
try { const at = +localStorage.getItem(KEY + "-at"); if (at) calcBar.saved(at); } catch (e) {}
try { const lt = localStorage.getItem("physlab-calc-lab"); if (lt) {} } catch (e) {}

// ---------------- start ----------------
drawKeys(); badges(); drawHist(); drawVars(); preview();
drawFnInputs(); winInputs(); syncGAng();
drawLabTable(); errCalc();
drawVecRows();
showTab((location.hash || "#sci").slice(1));
document.addEventListener("keydown", e => {
  if (!$("pane-sci").classList.contains("active") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey) return;
  if (/^[0-9.+\-*/()^%!]$/.test(e.key) || e.key === "Enter" || e.key === "Backspace") { $("expr").focus(); if (e.key === "Enter") { e.preventDefault(); equals(); } }
});
})();
