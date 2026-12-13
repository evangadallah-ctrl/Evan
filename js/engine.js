// Simulation engine + drawing helpers.
// Every simulation is { controls, init(s), step(s, dt), draw(ctx, s), onChange(s, key) } on an 800x450 canvas.
const W = 800, H = 450, SIMS = {};

function makeState(sim) {
  const s = { t: 0, ui: {} };
  (sim.controls || []).forEach(c => { if (c.key) s[c.key] = c.value; });
  s.set = (k, v) => { s[k] = v; if (s.ui[k]) s.ui[k](v); };
  s.change = (k, v) => { s.set(k, v); sim.onChange && sim.onChange(s, k); };
  s.setPlaying = on => { s.running = on; s.ui["btn:play"] && s.ui["btn:play"](on ? "⏸ Pause" : "▶ Play"); };
  return s;
}

function runSim(sim, canvas, controlsEl) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const s = makeState(sim);

  controlsEl.innerHTML = "";
  (sim.controls || []).forEach(c => {
    const el = document.createElement("div");
    el.className = "control";
    if (c.type === "slider") {
      el.innerHTML = `<label>${c.label} <b></b></label><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">`;
      const input = el.querySelector("input"), out = el.querySelector("b");
      const show = () => out.textContent = (c.format ? c.format(+input.value) : input.value) + (c.unit ? " " + c.unit : "");
      s.ui[c.key] = v => { input.value = v; show(); };
      input.addEventListener("input", () => { s[c.key] = +input.value; show(); sim.onChange && sim.onChange(s, c.key); });
      show();
    } else if (c.type === "select") {
      el.innerHTML = `<label>${c.label}</label><select>${c.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`;
      const sel = el.querySelector("select");
      sel.value = c.value;
      s.ui[c.key] = v => sel.value = v;
      sel.addEventListener("change", () => {
        s[c.key] = isNaN(+sel.value) ? sel.value : +sel.value;
        sim.onChange && sim.onChange(s, c.key);
      });
    } else if (c.type === "button") {
      el.className = "control control-btn";
      el.innerHTML = `<button class="btn ${c.secondary ? "btn-ghost" : "btn-solid pulse"}">${c.label}</button>`;
      const b = el.querySelector("button");
      if (c.id) s.ui["btn:" + c.id] = label => b.textContent = label;
      b.addEventListener("click", () => {
        controlsEl.querySelectorAll(".pulse").forEach(x => x.classList.remove("pulse"));
        b.classList.remove("pressed"); void b.offsetWidth; b.classList.add("pressed");
        const r = c.action(s); if (typeof r === "string") b.textContent = r;
      });
    }
    controlsEl.appendChild(el);
  });
  [...controlsEl.querySelectorAll(".pulse")].slice(1).forEach(b => b.classList.remove("pulse"));

  sim.init && sim.init(s);
  if (sim.drag) attachDrag(sim, s, canvas, controlsEl);
  let last = performance.now();
  s.timeScale = 1; s.frozen = false; s.canvas = canvas;
  (function frame(now) {
    const real = Math.min(0.05, (now - last) / 1000); last = now;
    if (!s.frozen) {
      // slow motion: smaller steps; fast forward: several normal steps (keeps physics accurate)
      const sc = s.timeScale || 1, reps = sc > 1 ? Math.round(sc) : 1, dt = real * Math.min(sc, 1);
      for (let r = 0; r < reps; r++) {
        s.t += dt;
        sim.step && sim.step(s, dt);
        if (s.dragging && sim.drag.tick) sim.drag.tick(s, dt);
      }
      s.simTime = (s.simTime || 0) + dt * reps;
    }
    ctx.clearRect(0, 0, W, H);
    sim.draw(ctx, s);
    if (sim.drag) drawDragLayer(ctx, sim, s);
    if (s.frozen) { ctx.fillStyle = "rgba(15,23,42,.55)"; ctx.beginPath(); ctx.roundRect(W / 2 - 70, 14, 140, 34, 17); ctx.fill(); txt(ctx, "⏸ PAUSED", W / 2, 37, { size: 15, bold: true, color: "#fff", align: "center" }); }
    else if (s.timeScale !== 1) { ctx.fillStyle = "rgba(124,58,237,.85)"; ctx.beginPath(); ctx.roundRect(12, H - 40, 86, 28, 14); ctx.fill(); txt(ctx, (s.timeScale < 1 ? "🐢 " : "🐇 ") + (s.timeScale === 0.25 ? "¼" : s.timeScale === 0.5 ? "½" : s.timeScale) + "×", 55, H - 21, { size: 13, bold: true, color: "#fff", align: "center" }); }
    s.onFrame && s.onFrame();
    requestAnimationFrame(frame);
  })(last);
  return s;
}

// ---------- cursor / touch dragging ----------
// sim.drag = { hint, handles(s) -> [[x,y],...], hit(s,x,y) -> target|null, move(s,x,y,target), end(s,target), tick(s,dt), overlay(ctx,s) }
function attachDrag(sim, s, canvas, controlsEl) {
  const hint = document.createElement("div");
  hint.className = "sim-hint";
  hint.innerHTML = `✋ <b>Drag with your mouse or finger:</b> ${sim.drag.hint}`;
  controlsEl.parentNode.insertBefore(hint, controlsEl);
  canvas.style.touchAction = "none";
  const pos = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  canvas.addEventListener("pointerdown", e => {
    const [x, y] = pos(e), t = sim.drag.hit(s, x, y);
    if (t == null) return;
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    s.dragging = t; canvas.style.cursor = "grabbing";
    controlsEl.querySelectorAll(".pulse").forEach(b => b.classList.remove("pulse"));
    sim.drag.move(s, x, y, t);
  });
  canvas.addEventListener("pointermove", e => {
    const [x, y] = pos(e);
    if (s.dragging != null) sim.drag.move(s, x, y, s.dragging);
    else canvas.style.cursor = sim.drag.hit(s, x, y) != null ? "grab" : "default";
  });
  const up = () => { if (s.dragging == null) return; const t = s.dragging; s.dragging = null; canvas.style.cursor = "grab"; sim.drag.end && sim.drag.end(s, t); };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
}
function drawDragLayer(ctx, sim, s) {
  if (s.dragging != null && sim.drag.overlay) sim.drag.overlay(ctx, s);
  if (s.dragging != null || !sim.drag.handles) return;
  const pulse = (Math.sin(s.t * 4) + 1) / 2;
  sim.drag.handles(s).forEach(([x, y]) => {
    circle(ctx, x, y, 11 + pulse * 6, null, `rgba(99,102,241,${0.7 - pulse * 0.5})`, 3);
    circle(ctx, x, y, 5, "rgba(99,102,241,.85)", "#fff", 2);
  });
}
const near = (x, y, px, py, r = 18) => Math.hypot(x - px, y - py) <= r;

// Draw one still frame (used for the lesson preview cards).
function renderStill(sim, canvas, warmup = 1.2) {
  canvas.width = W / 2; canvas.height = H / 2;
  const ctx = canvas.getContext("2d");
  ctx.scale(0.5, 0.5);
  const s = makeState(sim);
  s.preview = true;
  sim.init && sim.init(s);
  if (sim.preview) sim.preview(s);
  for (let t = 0; t < warmup; t += 0.05) { s.t += 0.05; sim.step && sim.step(s, 0.05); }
  sim.draw(ctx, s);
}

// Play / reset helpers shared by many sims
const playBtn = () => ({ type: "button", id: "play", label: "▶ Play", action: s => { s.running = !s.running; return s.running ? "⏸ Pause" : "▶ Play"; } });
const resetBtn = (sim) => ({ type: "button", label: "↺ Reset", secondary: true, action: s => { SIMS[sim].init(s); s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); } });

// ---------- drawing helpers ----------
const FONT = "Inter, system-ui, -apple-system, Segoe UI, sans-serif";
function txt(ctx, str, x, y, o = {}) {
  ctx.font = `${o.bold ? "700 " : o.semi ? "600 " : ""}${o.size || 15}px ${FONT}`;
  ctx.fillStyle = o.color || "#1e293b";
  ctx.textAlign = o.align || "left";
  ctx.textBaseline = o.base || "alphabetic";
  ctx.fillText(str, x, y);
}
function circle(ctx, x, y, r, fill, stroke, lw = 1) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); ctx.lineWidth = 1; }
}
function line(ctx, x1, y1, x2, y2, color = "#334155", w = 1, dash) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  if (dash) ctx.setLineDash(dash);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
  ctx.lineWidth = 1; ctx.setLineDash([]);
}
function rect(ctx, x, y, w, h, fill, stroke, r = 0) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
}
function panel(ctx, x, y, w, h, title) {
  ctx.save(); ctx.shadowColor = "rgba(15,23,42,.12)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
  rect(ctx, x, y, w, h, "rgba(255,255,255,.96)", null, 10); ctx.restore();
  rect(ctx, x, y, w, h, null, "#e2e8f0", 10);
  if (title) txt(ctx, title, x + 14, y + 24, { size: 13, bold: true, color: "#64748b" });
}
// rows: [label, value, color]
function readout(ctx, x, y, w, title, rows) {
  const h = 38 + rows.length * 24;
  panel(ctx, x, y, w, h, title);
  rows.forEach(([k, v, c], i) => {
    txt(ctx, k, x + 14, y + 52 + i * 24, { size: 14, color: "#475569" });
    txt(ctx, v, x + w - 14, y + 52 + i * 24, { size: 14, bold: true, align: "right", color: c || "#0f172a" });
  });
  return h;
}
function arrow(ctx, x1, y1, x2, y2, color, w = 3, label, labelPos = "end") {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return;
  const a = Math.atan2(y2 - y1, x2 - x1), hs = Math.min(12, len * 0.5);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * hs * 0.8, y2 - Math.sin(a) * hs * 0.8);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - hs * Math.cos(a - 0.45), y2 - hs * Math.sin(a - 0.45));
  ctx.lineTo(x2 - hs * Math.cos(a + 0.45), y2 - hs * Math.sin(a + 0.45));
  ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  if (label) {
    const lx = labelPos === "mid" ? (x1 + x2) / 2 : x2, ly = labelPos === "mid" ? (y1 + y2) / 2 : y2;
    txt(ctx, label, lx + Math.cos(a) * 10 + (Math.abs(Math.cos(a)) < 0.3 ? 10 : 0), ly + Math.sin(a) * 10 - 6, { size: 14, bold: true, color, align: Math.cos(a) < -0.3 ? "right" : "left" });
  }
}
// Graph: o = {x,y,w,h,xMax,yMin,yMax,xLabel,yLabel,series:[{data:[[t,v]],color}], step}
function plot(ctx, o) {
  rect(ctx, o.x, o.y, o.w, o.h, "#fff", "#e2e8f0", 6);
  const X = t => o.x + t / o.xMax * o.w, Y = v => o.y + o.h - (v - o.yMin) / (o.yMax - o.yMin) * o.h;
  const ys = o.yStep || niceStep(o.yMax - o.yMin);
  for (let v = Math.ceil(o.yMin / ys) * ys; v <= o.yMax + 1e-9; v += ys) {
    line(ctx, o.x, Y(v), o.x + o.w, Y(v), Math.abs(v) < 1e-9 ? "#94a3b8" : "#f1f5f9", Math.abs(v) < 1e-9 ? 1.5 : 1);
    txt(ctx, Math.abs(v) >= 10000 ? +(v / 1000).toFixed(1) + "k" : +v.toFixed(2), o.x - 5, Y(v) + 4, { size: 10, align: "right", color: "#94a3b8" });
  }
  const xs = o.xStep || niceStep(o.xMax);
  for (let t = xs; t <= o.xMax + 1e-9; t += xs) txt(ctx, +t.toFixed(2), X(t), o.y + o.h + 13, { size: 10, align: "center", color: "#94a3b8" });
  if (o.yLabel) txt(ctx, o.yLabel, o.x + 6, o.y + 16, { size: 12, bold: true, color: o.labelColor || "#475569" });
  if (o.xLabel) txt(ctx, o.xLabel, o.x + o.w - 4, o.y + o.h - 6, { size: 11, align: "right", color: "#94a3b8" });
  ctx.save(); ctx.beginPath(); ctx.rect(o.x, o.y, o.w, o.h); ctx.clip();
  (o.series || []).forEach(sr => {
    if (sr.fill && sr.data.length) {
      ctx.beginPath(); ctx.moveTo(X(sr.data[0][0]), Y(0));
      sr.data.forEach(([t, v]) => ctx.lineTo(X(t), Y(v)));
      ctx.lineTo(X(sr.data[sr.data.length - 1][0]), Y(0)); ctx.closePath();
      ctx.fillStyle = sr.fill; ctx.fill();
    }
    ctx.beginPath();
    sr.data.forEach(([t, v], i) => i ? ctx.lineTo(X(t), Y(v)) : ctx.moveTo(X(t), Y(v)));
    ctx.strokeStyle = sr.color; ctx.lineWidth = sr.width || 2.5; if (sr.dash) ctx.setLineDash(sr.dash);
    ctx.stroke(); ctx.lineWidth = 1; ctx.setLineDash([]);
  });
  ctx.restore();
  return { X, Y };
}
function niceStep(range) {
  const raw = range / 5, p = 10 ** Math.floor(Math.log10(raw)), n = raw / p;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * p;
}
// Vertical energy/quantity bars: items [[label, value, color]]
function bars(ctx, x, y, w, h, title, items, max) {
  panel(ctx, x, y, w, h, title);
  const bw = Math.min(46, (w - 30) / items.length - 12), base = y + h - 34, top = y + 44;
  const mx = max || Math.max(1, ...items.map(i => Math.abs(i[1])));
  items.forEach(([label, v, c], i) => {
    const bx = x + 18 + i * ((w - 36) / items.length) + ((w - 36) / items.length - bw) / 2;
    const bh = Math.min(1, Math.abs(v) / mx) * (base - top);
    rect(ctx, bx, base - bh, bw, bh, c, null, 3);
    txt(ctx, label, bx + bw / 2, base + 16, { size: 12, bold: true, align: "center", color: c });
    txt(ctx, fmt(v), bx + bw / 2, base - bh - 6, { size: 11, align: "center", color: "#475569" });
  });
  line(ctx, x + 12, base, x + w - 12, base, "#94a3b8");
}
function car(ctx, x, y, color, w = 70, flip = false) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  rect(ctx, -w / 2, -22, w, 16, color, null, 5);
  rect(ctx, -w / 4, -36, w / 2, 16, color, null, 6);
  rect(ctx, -w / 4 + 6, -32, w / 4 - 8, 10, "#dbeafe", null, 2);
  rect(ctx, 2, -32, w / 4 - 8, 10, "#dbeafe", null, 2);
  circle(ctx, -w / 3.2, -6, 7, "#1e293b"); circle(ctx, w / 3.2, -6, 7, "#1e293b");
  circle(ctx, -w / 3.2, -6, 3, "#cbd5e1"); circle(ctx, w / 3.2, -6, 3, "#cbd5e1");
  ctx.restore();
}
function person(ctx, x, y, color = "#0f172a", dir = 1, t = 0) {
  const sw = Math.sin(t * 8) * 8;
  circle(ctx, x, y - 62, 9, color);
  line(ctx, x, y - 52, x, y - 24, color, 4);
  line(ctx, x, y - 24, x + sw, y, color, 4); line(ctx, x, y - 24, x - sw, y, color, 4);
  line(ctx, x, y - 46, x + 10 * dir, y - 32, color, 4); line(ctx, x, y - 46, x - 6 * dir, y - 32, color, 4);
}
function ground(ctx, y, color = "#cbd5e1") { ctx.fillStyle = color; ctx.fillRect(0, y, W, H - y); line(ctx, 0, y, W, y, "#94a3b8", 2); }
function bg(ctx, c = "#f8fafc") { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); }
function fmt(v, d = 1) { return Math.abs(v) >= 1000 ? Math.round(v).toLocaleString() : (+v.toFixed(d)).toString(); }
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const DEG = Math.PI / 180;
