// ================= QUARTER 4: Energy, Momentum, and Collisions =================

// ---------- Work and Energy Reinforcement (ramp with friction) ----------
SIMS["work-energy-review"] = {
  controls: [
    { type: "slider", key: "h", label: "Ramp height", min: 1, max: 8, step: 0.5, value: 5, unit: "m" },
    { type: "slider", key: "m", label: "Mass", min: 1, max: 10, step: 1, value: 2, unit: "kg" },
    { type: "slider", key: "mu", label: "Friction μ", min: 0, max: 0.5, step: 0.05, value: 0.1 },
    playBtn(), resetBtn("work-energy-review")
  ],
  init: s => { s.d = 0; s.v = 0; s.Eth = 0; s.running = false; s.stopped = false; },
  onChange: s => { SIMS["work-energy-review"].init(s); s.ui["btn:play"]("▶ Play"); },
  preview: s => { s.d = 6; },
  geo: s => { const th = 30 * DEG, Lr = s.h / Math.sin(th); return { th, Lr }; },
  step(s, dt) {
    if (!s.running || s.stopped) return;
    const { th, Lr } = SIMS["work-energy-review"].geo(s), g = 9.8;
    for (let i = 0; i < 20; i++) {
      const h = dt / 20, onRamp = s.d < Lr;
      const N = s.m * g * (onRamp ? Math.cos(th) : 1), a = (onRamp ? g * Math.sin(th) : 0) - s.mu * N / s.m;
      s.v += a * h;
      if (s.v <= 0 && !onRamp) { s.v = 0; s.stopped = true; break; }
      const ds = Math.max(0, s.v) * h; s.d += ds; s.Eth += s.mu * N * ds;
    }
    const xmax = Lr * Math.cos(th) + 13;
    if (s.d - Lr + Lr * Math.cos(th) > xmax - 1) s.stopped = true;
    if (s.stopped) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); }
  },
  draw(ctx, s) {
    const { th, Lr } = SIMS["work-energy-review"].geo(s), sc = 24, x0 = 30, gy = 390, g = 9.8;
    bg(ctx);
    const rx = Lr * Math.cos(th);
    ctx.beginPath(); ctx.moveTo(x0, gy - s.h * sc); ctx.lineTo(x0 + rx * sc, gy); ctx.lineTo(x0, gy); ctx.closePath();
    ctx.fillStyle = "#e7e5e4"; ctx.fill(); ctx.strokeStyle = "#78716c"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    ground(ctx, gy, "#d6d3d1");
    txt(ctx, `h = ${s.h} m`, x0 + 6, gy - s.h * sc - 10, { size: 12, bold: true, color: "#57534e" });
    let px, py, y;
    if (s.d < Lr) { px = x0 + s.d * Math.cos(th) * sc; py = gy - (s.h - s.d * Math.sin(th)) * sc; y = s.h - s.d * Math.sin(th); }
    else { px = x0 + (rx + s.d - Lr) * sc; py = gy; y = 0; }
    ctx.save(); ctx.translate(px, py); ctx.rotate(s.d < Lr ? th : 0); rect(ctx, -2, -26, 34, 26, "#3b82f6", "#1e3a8a", 4); ctx.restore();
    const E0 = s.m * g * s.h, PE = s.m * g * y, KE = 0.5 * s.m * s.v * s.v, Eth = Math.min(s.Eth, E0);
    bars(ctx, 520, 14, 265, 230, "ENERGY (J)", [["PE", PE, "#3b82f6"], ["KE", KE, "#16a34a"], ["Thermal", Eth, "#dc2626"], ["Total", PE + KE + Eth, "#475569"]], E0);
    readout(ctx, 520, 256, 265, "CHECK", [["Start: mgh", E0.toFixed(1) + " J"], ["Speed", s.v.toFixed(2) + " m/s", "#16a34a"],
      ["Work by friction", "−" + Eth.toFixed(1) + " J", "#dc2626"], ["No-friction speed √(2gh)", Math.sqrt(2 * g * s.h).toFixed(2) + " m/s"]]);
    if (s.stopped) txt(ctx, s.v === 0 ? "Stopped: all energy became thermal." : "Reached the wall.", 260, 40, { size: 15, bold: true, align: "center", color: "#b45309" });
  }
};

// ---------- Conservation of Energy (skater) ----------
SIMS["energy-conservation"] = {
  controls: [
    { type: "select", key: "track", label: "Track", value: "u", options: [["u", "U-shaped ramp"], ["w", "Double valley"]] },
    { type: "slider", key: "x0", label: "Release point", min: -9.5, max: -2, step: 0.5, value: -9, unit: "m" },
    { type: "slider", key: "m", label: "Skater mass", min: 30, max: 90, step: 5, value: 60, unit: "kg" },
    { type: "slider", key: "mu", label: "Friction", min: 0, max: 0.2, step: 0.01, value: 0 },
    playBtn(), resetBtn("energy-conservation")
  ],
  y: (s, x) => s.track === "u" ? 0.08 * x * x : 3 + 3 * Math.cos(Math.PI * x / 5) + 0.02 * x * x,
  init: s => { s.x = s.x0; s.dir = 1; s.Eth = 0; s.speed = 0; s.running = false; s.trail = []; },
  onChange: (s, k) => { if (k !== "mu") { SIMS["energy-conservation"].init(s); s.ui["btn:play"]("▶ Play"); } },
  preview: s => { s.running = true; },
  step(s, dt) {
    if (!s.running) return;
    const E = SIMS["energy-conservation"], g = 9.8, Etot = s.m * g * E.y(s, s.x0);
    for (let i = 0; i < 30; i++) {
      const h = dt / 30, sl = (E.y(s, s.x + 1e-4) - E.y(s, s.x - 1e-4)) / 2e-4, cs = 1 / Math.sqrt(1 + sl * sl);
      let Ek = Etot - s.m * g * E.y(s, s.x) - s.Eth;
      if (Ek <= 0) { Ek = 0; if (sl * s.dir > 0) s.dir = -s.dir; }
      s.speed = Math.sqrt(2 * Ek / s.m);
      const ds = Math.max(s.speed, 0.05) * h;
      s.x = clamp(s.x + s.dir * ds * cs, -10, 10);
      s.Eth = Math.min(Etot - s.m * g * E.y(s, s.x), s.Eth + s.mu * s.m * g * cs * s.speed * h);
    }
  },
  draw(ctx, s) {
    const E = SIMS["energy-conservation"], X = x => 400 + x * 36, Y = y => 420 - y * 30, g = 9.8;
    bg(ctx, "#eff6ff");
    for (let y = 0; y <= 8; y += 2) { line(ctx, 30, Y(y), 770, Y(y), "#dbeafe"); txt(ctx, y + " m", 26, Y(y) + 4, { size: 10, align: "right", color: "#94a3b8" }); }
    ctx.beginPath();
    for (let x = -10; x <= 10.001; x += 0.1) { const px = X(x), py = Y(E.y(s, x)); x > -10 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.lineTo(X(10), H); ctx.lineTo(X(-10), H); ctx.closePath(); ctx.fillStyle = "#cbd5e1"; ctx.fill();
    ctx.beginPath();
    for (let x = -10; x <= 10.001; x += 0.1) { const px = X(x), py = Y(E.y(s, x)); x > -10 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.strokeStyle = "#475569"; ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = 1;
    const y0 = E.y(s, s.x0), Etot = s.m * g * y0;
    line(ctx, 30, Y(y0 - s.Eth / (s.m * g)), 770, Y(y0 - s.Eth / (s.m * g)), "#f59e0b", 1.5, [6, 5]);
    txt(ctx, "max height possible", 766, Y(y0 - s.Eth / (s.m * g)) - 5, { size: 11, color: "#b45309", align: "right" });
    const sx = X(s.x), sy = Y(E.y(s, s.x));
    person(ctx, sx, sy - 8, "#7c3aed", s.dir, 0);
    rect(ctx, sx - 14, sy - 9, 28, 5, "#0f172a", null, 2);
    const PE = s.m * g * E.y(s, s.x), KE = Math.max(0, Etot - PE - s.Eth);
    bars(ctx, 280, 8, 240, 168, "", [["PE", PE, "#3b82f6"], ["KE", KE, "#16a34a"], ["Thermal", s.Eth, "#dc2626"], ["Total", Etot, "#475569"]], Etot || 1);
    txt(ctx, `ENERGY (J) · speed ${s.speed.toFixed(1)} m/s · height ${E.y(s, s.x).toFixed(1)} m`, 400, 196, { size: 12, bold: true, align: "center", color: "#475569" });
  }
};

// ---------- Power ----------
SIMS.power = {
  controls: [
    { type: "slider", key: "m", label: "Crate mass", min: 50, max: 500, step: 25, value: 200, unit: "kg" },
    { type: "slider", key: "P", label: "Motor power", min: 500, max: 10000, step: 250, value: 2000, unit: "W" },
    { type: "button", label: "⬆ Lift 10 m", action: s => { s.y = 0; s.time = 0; s.running = true; } },
    { type: "button", label: "Clear table", secondary: true, action: s => { s.log = []; } }
  ],
  init: s => { s.y = 0; s.time = 0; s.running = false; s.log = []; },
  preview: s => { s.y = 6; },
  step(s, dt) {
    if (!s.running) return;
    const v = s.P / (s.m * 9.8);
    s.y = Math.min(10, s.y + v * dt); s.time += dt;
    if (s.y >= 10) { s.running = false; s.log.unshift([s.m, s.P, s.time]); s.log.length = Math.min(s.log.length, 5); }
  },
  draw(ctx, s) {
    const gy = 410, sc = 30, bx = 180, top = gy - 10 * sc - 40, v = s.P / (s.m * 9.8), Wk = s.m * 9.8 * 10;
    bg(ctx, "#f1f5f9");
    ground(ctx, gy, "#cbd5e1");
    rect(ctx, 60, top - 20, 30, gy - top + 20, "#f59e0b", "#b45309");
    rect(ctx, 60, top - 30, 220, 18, "#f59e0b", "#b45309");
    rect(ctx, 220, top - 66, 70, 36, "#334155", null, 6);
    txt(ctx, `${s.P} W`, 255, top - 43, { size: 12, bold: true, color: "#fff", align: "center" });
    const cy = gy - s.y * sc;
    line(ctx, bx, top - 12, bx, cy - 50, "#1e293b", 2);
    const cw = 40 + s.m / 12;
    rect(ctx, bx - cw / 2, cy - 50, cw, 50, "#a16207", "#713f12", 4);
    txt(ctx, s.m + " kg", bx, cy - 20, { size: 13, bold: true, color: "#fff", align: "center" });
    line(ctx, 320, gy, 320, gy - 10 * sc, "#64748b", 2);
    for (let m = 0; m <= 10; m += 2) txt(ctx, m + " m", 328, gy - m * sc + 4, { size: 11, color: "#64748b" });
    readout(ctx, 400, 14, 385, "P = W / t", [
      ["Work W = mgh", Wk.toFixed(0) + " J"], ["Power", `${s.P} W = ${(s.P / 746).toFixed(2)} hp`, "#7c3aed"],
      ["Lift speed v = P / (mg)", v.toFixed(2) + " m/s"], ["Predicted time W / P", (Wk / s.P).toFixed(2) + " s", "#2563eb"], ["Timer", s.time.toFixed(2) + " s", "#16a34a"]
    ]);
    panel(ctx, 400, 186, 385, 66 + Math.max(1, s.log.length) * 26, "PREVIOUS LIFTS");
    ["Mass", "Power", "Time"].forEach((h, i) => txt(ctx, h, 520 + i * 110, 236, { size: 12, bold: true, align: "right", color: "#64748b" }));
    s.log.forEach(([m, P, t], i) => [m + " kg", P + " W", t.toFixed(2) + " s"].forEach((v, j) => txt(ctx, v, 520 + j * 110, 262 + i * 26, { size: 14, align: "right" })));
    if (!s.log.length) txt(ctx, "Lift the crate to record a result", 592, 262, { size: 13, align: "center", color: "#94a3b8" });
  }
};

// ---------- Momentum ----------
const MOM_OBJS = { truck: ["🚚 Truck", 3000], car: ["🚗 Car", 1200], horse: ["🐎 Horse", 500], person: ["🏃 Runner", 70], ball: ["⚾ Baseball", 0.15] };
SIMS.momentum = {
  controls: [
    { type: "select", key: "A", label: "Object A", value: "truck", options: Object.entries(MOM_OBJS).map(([k, v]) => [k, `${v[0]} (${v[1]} kg)`]) },
    { type: "slider", key: "vA", label: "Velocity of A", min: -40, max: 40, step: 1, value: 2, unit: "m/s" },
    { type: "select", key: "B", label: "Object B", value: "ball", options: Object.entries(MOM_OBJS).map(([k, v]) => [k, `${v[0]} (${v[1]} kg)`]) },
    { type: "slider", key: "vB", label: "Velocity of B", min: -40, max: 40, step: 1, value: 40, unit: "m/s" }
  ],
  init: s => { s.xA = 100; s.xB = 300; },
  step(s, dt) { s.xA = ((s.xA + s.vA * dt * 8) % 840 + 840) % 840; s.xB = ((s.xB + s.vB * dt * 8) % 840 + 840) % 840; },
  draw(ctx, s) {
    const [nA, mA] = MOM_OBJS[s.A], [nB, mB] = MOM_OBJS[s.B], pA = mA * s.vA, pB = mB * s.vB;
    bg(ctx);
    [[90, nA, s.xA, s.vA, "#2563eb"], [210, nB, s.xB, s.vB, "#dc2626"]].forEach(([y, n, x, v, c]) => {
      rect(ctx, 0, y + 30, W, 4, "#cbd5e1");
      ctx.save(); ctx.translate(x - 20, y + 20); if (v < 0) ctx.scale(-1, 1);
      txt(ctx, n.split(" ")[0], 0, 0, { size: 40, align: "center" }); ctx.restore();
      arrow(ctx, x - 20, y - 30, x - 20 + v * 3, y - 30, c, 4, `${v} m/s`);
    });
    const mx = Math.max(Math.abs(pA), Math.abs(pB), 1);
    panel(ctx, 40, 280, 720, 150, "MOMENTUM p = m·v (kg·m/s)");
    const cx = 400, half = 300;
    line(ctx, cx, 300, cx, 420, "#94a3b8", 2);
    [[pA, nA, mA, s.vA, "#2563eb", 330], [pB, nB, mB, s.vB, "#dc2626", 385]].forEach(([p, n, m, v, c, y]) => {
      const w = p / mx * half;
      rect(ctx, Math.min(cx, cx + w), y - 14, Math.abs(w), 28, c, null, 4);
      txt(ctx, `${n}: ${m} × ${v} = ${fmt(p, 2)}`, p >= 0 ? cx - 10 : cx + 10, y + 5, { size: 13, bold: true, align: p >= 0 ? "right" : "left", color: c });
    });
    txt(ctx, "← negative (left)", 60, 422, { size: 11, color: "#94a3b8" }); txt(ctx, "positive (right) →", 740, 422, { size: 11, color: "#94a3b8", align: "right" });
    const ratio = Math.abs(pB) > 0 ? Math.abs(pA / pB) : Infinity;
    txt(ctx, isFinite(ratio) && ratio > 0 ? `A has ${ratio >= 1 ? fmt(ratio, 1) + "×" : fmt(1 / ratio, 1) + "× less"} the momentum of B` : "", 400, 30, { size: 15, bold: true, align: "center", color: "#475569" });
  }
};

// ---------- Impulse ----------
SIMS.impulse = {
  controls: [
    { type: "select", key: "surf", label: "Stopping surface", value: "wall", options: [["wall", "Concrete wall (Δt = 0.05 s)"], ["cushion", "Crash cushion (Δt = 0.40 s)"]] },
    { type: "slider", key: "m", label: "Car mass", min: 500, max: 2000, step: 100, value: 1000, unit: "kg" },
    { type: "slider", key: "v", label: "Speed", min: 5, max: 30, step: 1, value: 15, unit: "m/s" },
    { type: "button", label: "💥 Crash", action: s => { SIMS.impulse.start(s); } },
    { type: "button", label: "↺ Reset", secondary: true, action: s => SIMS.impulse.init(s) }
  ],
  init: s => { s.phase = "ready"; s.x = 0; s.tau = 0; s.data = []; s.ghost = null; s.ghostLabel = ""; },
  start(s) {
    if (s.data.length) { s.ghost = s.data; s.ghostLabel = s.lastLabel; }
    s.phase = "approach"; s.x = 0; s.tau = 0; s.data = [[0, 0]]; s.dt = s.surf === "wall" ? 0.05 : 0.4;
    s.lastLabel = s.surf === "wall" ? "wall" : "cushion"; s.run = { m: s.m, v: s.v };
  },
  preview: s => { s.x = 300; s.phase = "approach"; s.dt = 0.05; s.run = { m: 1000, v: 15 }; s.data = []; },
  step(s, dt) {
    if (s.phase === "approach") { s.x += 260 * dt; if (s.x >= 330) { s.x = 330; s.phase = s.preview ? "approach" : "collide"; } }
    else if (s.phase === "collide") {
      s.tau = Math.min(s.dt, s.tau + s.dt / 1.5 * dt);
      const Fp = Math.PI * s.run.m * s.run.v / (2 * s.dt);
      s.data.push([s.tau, Fp * Math.sin(Math.PI * s.tau / s.dt)]);
      if (s.tau >= s.dt) { s.phase = "done"; s.data.push([s.dt, 0]); }
    }
  },
  draw(ctx, s) {
    const gy = 170, wallX = 560, cushionW = 80;
    bg(ctx);
    ground(ctx, gy, "#cbd5e1");
    rect(ctx, wallX, 30, 40, gy - 30, "#78716c", "#44403c");
    for (let y = 40; y < gy; y += 20) line(ctx, wallX, y, wallX + 40, y, "#57534e");
    const dt = s.dt || (s.surf === "wall" ? 0.05 : 0.4), cushion = (s.phase === "ready" ? s.surf : s.lastLabel) === "cushion";
    let travel = 0;
    if (s.phase === "collide" || s.phase === "done") { const T = s.dt, tt = s.tau; travel = s.run.v * (tt / 2 + T / (2 * Math.PI) * Math.sin(Math.PI * tt / T)) * 11; }
    const front = cushion ? wallX - cushionW : wallX;
    if (cushion) rect(ctx, wallX - cushionW + travel, gy - 60, cushionW - travel, 60, "#fbbf24", "#b45309", 6);
    const carFront = s.phase === "ready" ? 160 : Math.min(front, 230 + s.x * (front - 230) / 330) + travel;
    car(ctx, carFront - 45, gy, "#ef4444", 90 - (cushion ? 0 : Math.min(25, travel * 2.5)));
    if (s.phase === "collide" || s.phase === "done") txt(ctx, "SLOW MOTION", 300, 40, { size: 14, bold: true, color: "#dc2626", align: "center" });
    const m = s.run ? s.run.m : s.m, v = s.run ? s.run.v : s.v, J = m * v, Fp = Math.PI * J / (2 * dt);
    const peak = Math.max(Fp, s.ghost ? Math.max(...s.ghost.map(d => d[1])) : 0);
    const series = [];
    if (s.ghost) series.push({ data: s.ghost, color: "#94a3b8", dash: [6, 4], fill: "rgba(148,163,184,.15)" });
    series.push({ data: s.data, color: "#dc2626", fill: "rgba(220,38,38,.18)" });
    plot(ctx, { x: 70, y: 210, w: 420, h: 210, xMax: 0.5, xStep: 0.1, yMin: 0, yMax: peak * 1.1 || 1, xLabel: "time (s)", yLabel: "force (N)", series });
    if (s.ghost) txt(ctx, `grey dashed = previous crash (${s.ghostLabel})`, 480, 236, { size: 11, align: "right", color: "#64748b" });
    readout(ctx, 510, 210, 275, "IMPULSE J = FΔt = Δp", [
      ["Δp = mv", fmt(J) + " kg·m/s"], ["Stopping time Δt", dt + " s"],
      ["Average force Δp/Δt", fmt(J / dt) + " N", "#dc2626"], ["Peak force", fmt(Fp) + " N", "#dc2626"],
      ["Impulse (area)", fmt(J) + " N·s", "#2563eb"]
    ]);
    txt(ctx, "Same impulse, longer time → smaller force", 648, 400, { size: 12, bold: true, align: "center", color: "#475569" });
  }
};

// ---------- shared cart track for momentum sims ----------
const TRACK = {
  X: m => 400 + m * 70, y: 170,
  draw(ctx, label) {
    rect(ctx, 20, TRACK.y, 760, 12, "#94a3b8", null, 4);
    rect(ctx, 20, TRACK.y - 30, 10, 42, "#475569"); rect(ctx, 770, TRACK.y - 30, 10, 42, "#475569");
    for (let m = -5; m <= 5; m++) txt(ctx, m, TRACK.X(m), TRACK.y + 28, { size: 10, align: "center", color: "#94a3b8" });
    if (label) txt(ctx, label, 400, TRACK.y + 46, { size: 11, align: "center", color: "#94a3b8" });
  },
  cart(ctx, x, m, color, label) {
    const w = 50 + m * 8, px = TRACK.X(x);
    rect(ctx, px - w / 2, TRACK.y - 34, w, 30, color, "#1e293b", 5);
    txt(ctx, label || m + " kg", px, TRACK.y - 14, { size: 13, bold: true, color: "#fff", align: "center" });
    circle(ctx, px - w / 3, TRACK.y - 3, 6, "#1e293b"); circle(ctx, px + w / 3, TRACK.y - 3, 6, "#1e293b");
    return w;
  },
  halfW: m => (50 + m * 8) / 2 / 70
};

// ---------- Conservation of Momentum (explosion) ----------
SIMS["momentum-conservation"] = {
  controls: [
    { type: "slider", key: "m1", label: "Left cart mass", min: 0.5, max: 5, step: 0.5, value: 1, unit: "kg" },
    { type: "slider", key: "m2", label: "Right cart mass", min: 0.5, max: 5, step: 0.5, value: 3, unit: "kg" },
    { type: "slider", key: "E", label: "Spring energy", min: 2, max: 30, step: 1, value: 12, unit: "J" },
    { type: "button", label: "💥 Release", action: s => { SIMS["momentum-conservation"].init(s); SIMS["momentum-conservation"].release(s); } },
    { type: "button", label: "↺ Reset", secondary: true, action: s => SIMS["momentum-conservation"].init(s) }
  ],
  init: s => { s.v1 = 0; s.v2 = 0; s.released = false; s.x1 = -TRACK.halfW(s.m1) - 0.15; s.x2 = TRACK.halfW(s.m2) + 0.15; },
  onChange: s => SIMS["momentum-conservation"].init(s),
  release: s => { s.released = true; s.v1 = -Math.sqrt(2 * s.E * s.m2 / (s.m1 * (s.m1 + s.m2))); s.v2 = Math.sqrt(2 * s.E * s.m1 / (s.m2 * (s.m1 + s.m2))); },
  preview: s => { SIMS["momentum-conservation"].release(s); },
  step(s, dt) {
    if (!s.released) return;
    s.x1 = Math.max(-5.3 + TRACK.halfW(s.m1), s.x1 + s.v1 * dt * 0.6);
    s.x2 = Math.min(5.3 - TRACK.halfW(s.m2), s.x2 + s.v2 * dt * 0.6);
  },
  draw(ctx, s) {
    bg(ctx);
    TRACK.draw(ctx, "position (m)");
    const w1 = TRACK.cart(ctx, s.x1, s.m1, "#2563eb"), w2 = TRACK.cart(ctx, s.x2, s.m2, "#dc2626");
    if (!s.released) {
      const a = TRACK.X(s.x1) + w1 / 2, b = TRACK.X(s.x2) - w2 / 2;
      ctx.beginPath(); for (let i = 0; i <= 10; i++) ctx.lineTo(a + (b - a) * i / 10, TRACK.y - 19 + (i % 2 ? -8 : 8) * (i % 10 ? 1 : 0));
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
      txt(ctx, "compressed spring", 400, TRACK.y - 50, { size: 12, align: "center", color: "#475569" });
    } else {
      arrow(ctx, TRACK.X(s.x1), TRACK.y - 60, TRACK.X(s.x1) + s.v1 * 25, TRACK.y - 60, "#2563eb", 4, s.v1.toFixed(2) + " m/s");
      arrow(ctx, TRACK.X(s.x2), TRACK.y - 60, TRACK.X(s.x2) + s.v2 * 25, TRACK.y - 60, "#dc2626", 4, s.v2.toFixed(2) + " m/s");
    }
    const p1 = s.m1 * s.v1, p2 = s.m2 * s.v2;
    panel(ctx, 40, 240, 440, 190, "MOMENTUM (kg·m/s)");
    const cx = 260, mx = Math.max(1, Math.abs(p1), Math.abs(p2)), sc = 170 / mx;
    line(ctx, cx, 262, cx, 420, "#94a3b8", 2);
    [["Left p₁", p1, "#2563eb", 300], ["Right p₂", p2, "#dc2626", 350], ["Total", p1 + p2, "#16a34a", 400]].forEach(([n, p, c, y]) => {
      rect(ctx, Math.min(cx, cx + p * sc), y - 8, Math.abs(p * sc), 18, c, null, 4);
      txt(ctx, `${n} = ${(Math.abs(p) < 0.005 ? 0 : p).toFixed(2)}`, cx, y - 14, { size: 12, bold: true, color: c, align: "center" });
    });
    readout(ctx, 500, 240, 285, "BEFORE → AFTER", [["Total p before", "0.00", "#16a34a"], ["Total p after", (Math.abs(p1 + p2) < 0.005 ? 0 : p1 + p2).toFixed(2), "#16a34a"],
      ["m₁v₁", p1.toFixed(2)], ["−m₂v₂", (-p2).toFixed(2)], ["Speed ratio v₁ : v₂", s.released ? `${(Math.abs(s.v1 / s.v2)).toFixed(2)} : 1` : "—"]]);
  }
};

// ---------- collision physics shared ----------
function collide1D(m1, v1, m2, v2, e) {
  const P = m1 * v1 + m2 * v2;
  return [(P - m2 * e * (v1 - v2)) / (m1 + m2), (P + m1 * e * (v1 - v2)) / (m1 + m2)];
}
const BUMPERS = [["1", "Elastic (bouncy)"], ["0.5", "Partly inelastic"], ["0", "Perfectly inelastic (sticky)"]];

// ---------- Collisions ----------
SIMS.collisions = {
  controls: [
    { type: "select", key: "e", label: "Bumper", value: 1, options: BUMPERS },
    { type: "slider", key: "m1", label: "Blue mass", min: 0.5, max: 5, step: 0.5, value: 2, unit: "kg" },
    { type: "slider", key: "u1", label: "Blue velocity", min: 0, max: 4, step: 0.5, value: 2, unit: "m/s" },
    { type: "slider", key: "m2", label: "Red mass", min: 0.5, max: 5, step: 0.5, value: 2, unit: "kg" },
    { type: "slider", key: "u2", label: "Red velocity", min: -4, max: 2, step: 0.5, value: 0, unit: "m/s" },
    playBtn(), resetBtn("collisions")
  ],
  init: s => { s.x1 = -3; s.x2 = 1.5; s.v1 = s.u1; s.v2 = s.u2; s.hit = false; s.running = false; s.after = null; },
  onChange: s => { SIMS.collisions.init(s); s.ui["btn:play"]("▶ Play"); },
  preview: s => { s.running = true; },
  step(s, dt) {
    if (!s.running) return;
    for (let i = 0; i < 5; i++) {
      const h = dt / 5 * 0.8;
      s.x1 += s.v1 * h; s.x2 += s.v2 * h;
      const gap = s.x2 - s.x1 - TRACK.halfW(s.m1) - TRACK.halfW(s.m2);
      if (!s.hit && gap <= 0 && s.v1 > s.v2) { [s.v1, s.v2] = collide1D(s.m1, s.v1, s.m2, s.v2, s.e); s.hit = true; s.after = [s.v1, s.v2]; }
    }
    if (s.x1 - TRACK.halfW(s.m1) < -5.3 || s.x2 + TRACK.halfW(s.m2) > 5.3 || s.x1 > 5.3 || s.x2 < -5.3) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); }
  },
  draw(ctx, s) {
    bg(ctx);
    TRACK.draw(ctx);
    TRACK.cart(ctx, s.x1, s.m1, "#2563eb"); TRACK.cart(ctx, s.x2, s.m2, "#dc2626");
    arrow(ctx, TRACK.X(s.x1), TRACK.y - 56, TRACK.X(s.x1) + s.v1 * 30, TRACK.y - 56, "#2563eb", 4);
    arrow(ctx, TRACK.X(s.x2), TRACK.y - 56, TRACK.X(s.x2) + s.v2 * 30, TRACK.y - 56, "#dc2626", 4);
    const [a1, a2] = s.after || collide1D(s.m1, s.u1, s.m2, s.u2, s.e);
    const pB = s.m1 * s.u1 + s.m2 * s.u2, pA = s.m1 * a1 + s.m2 * a2;
    const kB = 0.5 * s.m1 * s.u1 ** 2 + 0.5 * s.m2 * s.u2 ** 2, kA = 0.5 * s.m1 * a1 ** 2 + 0.5 * s.m2 * a2 ** 2;
    panel(ctx, 40, 230, 720, 200, s.hit ? "RESULTS" : "PREDICTION (press Play to test)");
    const cols = [230, 360, 500, 640];
    ["", "Before", "After", "Change"].forEach((h, i) => i && txt(ctx, h, cols[i - 1] + 80, 284, { size: 14, bold: true, align: "right", color: "#64748b" }));
    const rows = [["Blue velocity (m/s)", s.u1, a1, "#2563eb"], ["Red velocity (m/s)", s.u2, a2, "#dc2626"], ["Total momentum (kg·m/s)", pB, pA, "#16a34a"], ["Total KE (J)", kB, kA, "#f59e0b"]];
    rows.forEach(([n, b, a, c], i) => {
      const y = 316 + i * 28;
      txt(ctx, n, 60, y, { size: 14, bold: true, color: c });
      txt(ctx, b.toFixed(2), cols[0] + 80, y, { size: 14, align: "right" }); txt(ctx, a.toFixed(2), cols[1] + 80, y, { size: 14, align: "right" });
      txt(ctx, (a - b >= 0 ? "+" : "") + (a - b).toFixed(2), cols[2] + 80, y, { size: 14, align: "right", color: Math.abs(a - b) < 0.005 ? "#16a34a" : "#475569" });
    });
    txt(ctx, `Momentum is conserved. ${+s.e === 1 ? "KE is conserved (elastic)." : `KE lost: ${(kB - kA).toFixed(2)} J (${kB ? ((kB - kA) / kB * 100).toFixed(0) : 0}%)`}`, 400, 424, { size: 13, align: "center", bold: true, color: "#475569" });
  }
};

// ---------- Momentum Conservation Laboratory ----------
SIMS["momentum-lab"] = {
  controls: [
    { type: "select", key: "e", label: "Bumper", value: 1, options: BUMPERS },
    { type: "slider", key: "m1", label: "Glider 1 mass", min: 0.1, max: 1, step: 0.05, value: 0.25, unit: "kg", format: v => v.toFixed(2) },
    { type: "slider", key: "m2", label: "Glider 2 mass (at rest)", min: 0.1, max: 1, step: 0.05, value: 0.5, unit: "kg", format: v => v.toFixed(2) },
    { type: "slider", key: "u1", label: "Launch velocity", min: 0.2, max: 2, step: 0.1, value: 1, unit: "m/s", format: v => v.toFixed(1) },
    { type: "button", label: "▶ Run trial", action: s => SIMS["momentum-lab"].run(s) },
    { type: "button", label: "Clear data", secondary: true, action: s => { s.rows = []; } }
  ],
  init: s => { s.rows = []; s.active = false; s.x1 = -4; s.x2 = 0; s.v1 = 0; s.v2 = 0; },
  run(s) {
    if (s.active) return;
    const noise = () => 1 + rand(-0.03, 0.03);
    s.active = true; s.hit = false; s.x1 = -4; s.x2 = 0.5; s.v1 = s.u1; s.v2 = 0;
    const [a1, a2] = collide1D(s.m1, s.u1, s.m2, 0, s.e);
    s.trial = { m1: s.m1, m2: s.m2, v1: s.u1 * noise(), a1: a1 * noise(), a2: a2 * noise() };
  },
  preview: s => { s.rows = [{ m1: .25, m2: .5, v1: 1.01, a1: -.33, a2: .66 }]; s.x1 = -1.5; s.x2 = 0.5; },
  step(s, dt) {
    if (!s.active) return;
    s.x1 += s.v1 * dt * 1.5; s.x2 += s.v2 * dt * 1.5;
    const sz = (60 + (s.trial.m1 + s.trial.m2) * 40) / 2 / 70;
    if (!s.hit && s.x2 - s.x1 <= sz) { s.hit = true; [s.v1, s.v2] = collide1D(s.m1, s.v1, s.m2, 0, s.e); }
    if (s.x2 > 5 || s.x1 < -5.2 || (s.hit && Math.abs(s.v1) < 0.01 && Math.abs(s.v2) < 0.01)) {
      s.active = false; s.rows.push(s.trial); if (s.rows.length > 6) s.rows.shift();
    }
  },
  draw(ctx, s) {
    bg(ctx);
    const ty = 100, X = m => 400 + m * 70;
    rect(ctx, 20, ty, 760, 16, "#cbd5e1", "#64748b", 3);
    for (let x = 30; x < 780; x += 14) circle(ctx, x, ty + 4, 1.5, "#64748b");
    txt(ctx, "AIR TRACK (almost no friction)", 400, ty + 34, { size: 11, align: "center", color: "#94a3b8", bold: true });
    [-2.5, 2.5].forEach((g, i) => {
      line(ctx, X(g) - 14, ty - 60, X(g) - 14, ty, "#334155", 3); line(ctx, X(g) + 14, ty - 60, X(g) + 14, ty, "#334155", 3); line(ctx, X(g) - 14, ty - 60, X(g) + 14, ty - 60, "#334155", 3);
      txt(ctx, `gate ${i + 1}`, X(g), ty - 66, { size: 11, align: "center", color: "#334155", bold: true });
    });
    [[s.x1, s.active ? s.trial.m1 : s.m1, "#2563eb", "1"], [s.x2, s.active ? s.trial.m2 : s.m2, "#dc2626", "2"]].forEach(([x, m, c, n]) => {
      const w = 30 + m * 40; rect(ctx, X(x) - w / 2, ty - 26, w, 26, c, "#1e293b", 4);
      txt(ctx, n, X(x), ty - 8, { size: 13, bold: true, color: "#fff", align: "center" });
    });
    // data table
    panel(ctx, 20, 160, 760, 280, "DATA TABLE  (velocities from photogates, ±3% measurement error)");
    const hd = ["Trial", "m₁ (kg)", "m₂ (kg)", "v₁ (m/s)", "v₁′ (m/s)", "v₂′ (m/s)", "p before", "p after", "% diff"];
    const cx = [70, 140, 210, 290, 375, 460, 560, 650, 750];
    hd.forEach((h, i) => txt(ctx, h, cx[i], 210, { size: 12, bold: true, align: "right", color: "#475569" }));
    line(ctx, 34, 218, 766, 218, "#cbd5e1", 2);
    s.rows.forEach((r, i) => {
      const pb = r.m1 * r.v1, pa = r.m1 * r.a1 + r.m2 * r.a2, pd = Math.abs(pa - pb) / ((Math.abs(pa) + Math.abs(pb)) / 2) * 100;
      const vals = [i + 1, r.m1.toFixed(2), r.m2.toFixed(2), r.v1.toFixed(2), r.a1.toFixed(2), r.a2.toFixed(2), pb.toFixed(3), pa.toFixed(3), pd.toFixed(1) + "%"];
      vals.forEach((v, j) => txt(ctx, v, cx[j], 244 + i * 28, { size: 13, align: "right", color: j === 8 ? (pd < 5 ? "#16a34a" : "#dc2626") : "#0f172a", bold: j === 8 }));
    });
    if (!s.rows.length) txt(ctx, "Press “Run trial” to collect data", 400, 290, { size: 15, align: "center", color: "#94a3b8" });
    txt(ctx, "p = m₁v₁ (before)  ·  p = m₁v₁′ + m₂v₂′ (after)  ·  % diff = |after − before| ÷ average × 100", 400, 428, { size: 11, align: "center", color: "#64748b" });
  }
};
