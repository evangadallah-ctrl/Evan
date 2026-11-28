// ================= QUARTER 3: Projectile Motion, Forces, and Work =================

// shared projectile scene
const PROJ = {
  G: 400, OX: 60, SC: 7,
  P: (x, y) => [PROJ.OX + x * PROJ.SC, PROJ.G - y * PROJ.SC],
  scene(ctx, h, angle) {
    const sky = ctx.createLinearGradient(0, 0, 0, PROJ.G);
    sky.addColorStop(0, "#bae6fd"); sky.addColorStop(1, "#f0f9ff");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, PROJ.G);
    ground(ctx, PROJ.G, "#86efac");
    for (let m = 0; m <= 100; m += 10) { const [x] = PROJ.P(m, 0); line(ctx, x, PROJ.G, x, PROJ.G + 8, "#166534", 2); txt(ctx, m + " m", x, PROJ.G + 22, { size: 11, align: "center", color: "#166534" }); }
    const [tx, ty] = PROJ.P(0, h);
    if (h > 0) rect(ctx, tx - 22, ty, 44, PROJ.G - ty, "#a8a29e", "#57534e");
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(-angle * DEG); rect(ctx, -4, -9, 48, 18, "#334155", null, 4); ctx.restore();
    circle(ctx, tx, ty, 13, "#1e293b");
  },
  launch(s, h) { const a = s.angle * DEG; return { x: 0, y: h, vx: s.speed * Math.cos(a), vy: s.speed * Math.sin(a), t: 0, trail: [], done: false }; },
  move(b, dt, stopFn) {
    for (let i = 0; i < 5; i++) {
      const h = dt / 5;
      b.vy -= 9.8 * h; b.x += b.vx * h; b.y += b.vy * h; b.t += h;
      if (stopFn(b)) { b.done = true; break; }
    }
    b.trail.push([b.x, b.y]);
  },
  drawBall(ctx, b, color = "#ef4444") {
    ctx.beginPath(); b.trail.forEach(([x, y], i) => { const [px, py] = PROJ.P(x, y); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.strokeStyle = color + "99"; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
    const [px, py] = PROJ.P(b.x, b.y); circle(ctx, px, py, 8, color, "#7f1d1d", 2);
    return [px, py];
  }
};

// ---------- Projectile Motion ----------
SIMS["projectile-motion"] = {
  controls: [
    { type: "slider", key: "angle", label: "Launch angle", min: 0, max: 90, step: 1, value: 45, unit: "°" },
    { type: "slider", key: "speed", label: "Launch speed", min: 5, max: 30, step: 1, value: 20, unit: "m/s" },
    { type: "slider", key: "h", label: "Launch height", min: 0, max: 30, step: 1, value: 0, unit: "m" },
    { type: "button", label: "🔥 Fire", action: s => { s.balls.push(PROJ.launch(s, s.h)); if (s.balls.length > 6) s.balls.shift(); } },
    { type: "button", label: "Clear", secondary: true, action: s => { s.balls = []; } }
  ],
  init: s => { s.balls = []; },
  preview: s => { s.balls.push(PROJ.launch(s, s.h)); },
  step(s, dt) { s.balls.forEach(b => !b.done && PROJ.move(b, dt, b => b.y <= 0 || b.x > 105)); s.balls.forEach(b => { if (b.y < 0) b.y = 0; }); },
  draw(ctx, s) {
    PROJ.scene(ctx, s.h, s.angle);
    s.balls.forEach((b, i) => {
      const [px, py] = PROJ.drawBall(ctx, b);
      if (b.done && b.y <= 0) txt(ctx, b.x.toFixed(1) + " m", px, py - 14 - (i % 3) * 14, { size: 12, bold: true, align: "center" });
    });
    const b = s.balls.at(-1);
    if (b) {
      const [px, py] = PROJ.P(b.x, b.y), k = 3;
      arrow(ctx, px, py, px + b.vx * k, py, "#dc2626", 3, "vₓ");
      arrow(ctx, px, py, px, py - b.vy * k, "#16a34a", 3, "vᵧ");
      arrow(ctx, px, py, px + b.vx * k, py - b.vy * k, "#2563eb", 3);
    }
    const a = s.angle * DEG, vx = s.speed * Math.cos(a), vy = s.speed * Math.sin(a);
    const T = (vy + Math.sqrt(vy * vy + 2 * 9.8 * s.h)) / 9.8;
    readout(ctx, 520, 14, 265, "PREDICTED", [["vₓ = v cos θ (constant)", vx.toFixed(1) + " m/s", "#dc2626"], ["vᵧ₀ = v sin θ", vy.toFixed(1) + " m/s", "#16a34a"],
      ["Flight time", T.toFixed(2) + " s"], ["Max height", (s.h + vy * vy / 19.6).toFixed(1) + " m"], ["Range", (vx * T).toFixed(1) + " m"]]);
    if (b) readout(ctx, 520, 186, 265, "LAST BALL (LIVE)", [["t", b.t.toFixed(2) + " s"], ["vₓ", b.vx.toFixed(1) + " m/s", "#dc2626"], ["vᵧ", b.vy.toFixed(1) + " m/s", "#16a34a"]]);
  }
};

// ---------- Projectile Motion Applications ----------
SIMS["projectile-applications"] = {
  controls: [
    { type: "slider", key: "angle", label: "Launch angle", min: 5, max: 85, step: 1, value: 40, unit: "°" },
    { type: "slider", key: "speed", label: "Launch speed", min: 5, max: 35, step: 0.5, value: 20, unit: "m/s" },
    { type: "select", key: "hint", label: "Hint", value: "off", options: [["off", "Hide needed speed"], ["on", "Show needed speed"]] },
    { type: "button", label: "🔥 Fire", action: s => { s.ball = PROJ.launch(s, 0); s.shots++; s.msg = ""; } },
    { type: "button", label: "🎯 New target", secondary: true, action: s => SIMS["projectile-applications"].newTarget(s) }
  ],
  newTarget: s => { s.D = Math.round(rand(25, 90)); s.Ht = Math.round(rand(0, 1) < 0.4 ? 0 : rand(3, 25)); s.ball = null; s.msg = ""; },
  init: s => { s.D = 60; s.Ht = 12; s.ball = null; s.hits = 0; s.shots = 0; s.msg = ""; },
  step(s, dt) {
    const b = s.ball; if (!b || b.done) return;
    PROJ.move(b, dt, b => (b.vy < 0 && b.y <= s.Ht && Math.abs(b.x - s.D) <= 4) || b.y <= 0 || b.x > 108);
    if (b.done) {
      const hit = Math.abs(b.x - s.D) <= 1.6 && Math.abs(b.y - s.Ht) < 1.5;
      if (hit) { s.hits++; s.msg = "🎯 HIT! Press New target"; }
      else s.msg = b.x < s.D ? `Too short by ${(s.D - b.x).toFixed(1)} m` : `Too far by ${(b.x - s.D).toFixed(1)} m`;
    }
  },
  draw(ctx, s) {
    PROJ.scene(ctx, 0, s.angle);
    const [tx, ty] = PROJ.P(s.D, s.Ht);
    if (s.Ht > 0) rect(ctx, tx - 32, ty, 64, PROJ.G - ty, "#d6d3d1", "#78716c");
    rect(ctx, tx - 28, ty - 8, 56, 8, "#fff", "#dc2626");
    rect(ctx, tx - 11, ty - 8, 22, 8, "#dc2626");
    txt(ctx, `${s.D} m away, ${s.Ht} m high`, tx, ty - 16, { size: 12, bold: true, align: "center", color: "#7f1d1d" });
    if (s.ball) PROJ.drawBall(ctx, s.ball, "#f97316");
    readout(ctx, 20, 14, 230, "SCORE", [["Hits / Shots", `${s.hits} / ${s.shots}`, "#16a34a"]]);
    if (s.msg) txt(ctx, s.msg, 400, 40, { size: 20, bold: true, align: "center", color: s.msg.startsWith("🎯") ? "#16a34a" : "#b45309" });
    if (s.hint === "on") {
      const a = s.angle * DEG, den = 2 * Math.cos(a) ** 2 * (s.D * Math.tan(a) - s.Ht);
      const v = den > 0 ? Math.sqrt(9.8 * s.D * s.D / den) : NaN;
      panel(ctx, 470, 14, 315, 92, "HINT");
      txt(ctx, "v = √( g·D² / (2cos²θ·(D·tanθ − h)) )", 484, 62, { size: 13, color: "#475569" });
      txt(ctx, isNaN(v) ? "Angle too low to reach it!" : `Needed speed at ${s.angle}°: ${v.toFixed(1)} m/s`, 484, 88, { size: 15, bold: true, color: "#2563eb" });
    }
  }
};

// ---------- Newton's Laws of Motion ----------
SIMS["newtons-laws"] = {
  controls: [
    { type: "slider", key: "F", label: "Applied force", min: -50, max: 50, step: 5, value: 20, unit: "N" },
    { type: "slider", key: "m", label: "Cart mass", min: 1, max: 20, step: 1, value: 5, unit: "kg" },
    playBtn(), resetBtn("newtons-laws")
  ],
  init: s => { s.x = 0; s.v = 0; s.time = 0; s.data = [[0, 0]]; s.running = false; },
  preview: s => { s.v = 6; s.data = [[0, 0], [1.5, 6]]; s.time = 1.5; },
  step(s, dt) {
    if (!s.running) return;
    s.v = clamp(s.v + s.F / s.m * dt, -30, 30); s.x += s.v * dt; s.time += dt;
    if (s.time - s.data.at(-1)[0] > 0.1) s.data.push([s.time, s.v]);
  },
  draw(ctx, s) {
    const ty = 200, cx = 360, off = ((s.x * 40) % 60 + 60) % 60, a = s.F / s.m;
    bg(ctx, "#f8fafc");
    rect(ctx, 0, ty, W, 14, "#94a3b8");
    for (let x = -off; x < W; x += 60) line(ctx, x, ty, x, ty + 14, "#64748b", 2);
    txt(ctx, "frictionless track", 790, ty + 32, { size: 11, align: "right", color: "#94a3b8" });
    const cw = 60 + s.m * 3;
    rect(ctx, cx - cw / 2, ty - 50, cw, 40, "#3b82f6", "#1e3a8a", 6);
    txt(ctx, s.m + " kg", cx, ty - 24, { size: 14, bold: true, color: "#fff", align: "center" });
    circle(ctx, cx - cw / 3, ty - 6, 8, "#1e293b"); circle(ctx, cx + cw / 3, ty - 6, 8, "#1e293b");
    if (s.F !== 0) {
      const side = s.F > 0 ? -1 : 1, hx = cx + side * cw / 2;
      person(ctx, hx + side * 26, ty, "#475569", -side, 0);
      arrow(ctx, cx, ty - 66, cx + s.F * 2.2, ty - 66, "#dc2626", 5, `F = ${Math.abs(s.F)} N`);
      arrow(ctx, hx + side * 26, ty - 46, hx + side * (26 + Math.abs(s.F) * 1.2), ty - 46, "#f59e0b", 3, "reaction");
    }
    arrow(ctx, cx, ty - 110, cx + s.v * 6, ty - 110, "#16a34a", 4, "v");
    plot(ctx, { x: 60, y: 260, w: 430, h: 160, xMax: Math.max(10, Math.ceil(s.time / 5) * 5), yMin: -30, yMax: 30, xLabel: "time (s)", yLabel: "velocity (m/s)", series: [{ data: s.data, color: "#16a34a" }] });
    readout(ctx, 520, 250, 265, "F = m·a", [["Net force F", s.F + " N", "#dc2626"], ["Mass m", s.m + " kg"], ["a = F / m", a.toFixed(2) + " m/s²", "#2563eb"], ["Velocity", s.v.toFixed(2) + " m/s", "#16a34a"]]);
    txt(ctx, s.F === 0 ? "1st law: no net force → constant velocity" : "2nd law: net force → acceleration", 652, 420, { size: 12, bold: true, align: "center", color: "#475569" });
    if (s.F !== 0) txt(ctx, "3rd law: the cart pushes back on the person (orange)", 400, 30, { size: 13, align: "center", color: "#b45309", bold: true });
  }
};

// ---------- Applying Newton's Laws (incline) ----------
SIMS["applying-newtons-laws"] = {
  controls: [
    { type: "slider", key: "ang", label: "Ramp angle", min: 0, max: 60, step: 1, value: 30, unit: "°" },
    { type: "slider", key: "m", label: "Mass", min: 1, max: 20, step: 1, value: 5, unit: "kg" },
    { type: "slider", key: "mu", label: "Friction coefficient μ", min: 0, max: 1, step: 0.05, value: 0.2 },
    playBtn(), resetBtn("applying-newtons-laws")
  ],
  init: s => { s.d = 0; s.v = 0; s.running = false; },
  onChange: (s, k) => { if (k === "ang") SIMS["applying-newtons-laws"].init(s), s.ui["btn:play"]("▶ Play"); },
  forces: s => {
    const th = s.ang * DEG, g = 9.8, W_ = s.m * g, par = W_ * Math.sin(th), N = W_ * Math.cos(th), fmax = s.mu * N;
    const slides = par > fmax + 1e-9 || s.v > 0;
    const f = slides ? fmax : par, a = slides ? (par - fmax) / s.m : 0;
    return { th, W_, par, perp: N, N, f, a: Math.max(0, a), slides };
  },
  step(s, dt) {
    if (!s.running) return;
    const F = SIMS["applying-newtons-laws"].forces(s);
    s.v += F.a * dt; s.d += s.v * dt;
    if (s.d >= 9) { s.d = 9; s.v = 0; s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); }
  },
  draw(ctx, s) {
    const F = SIMS["applying-newtons-laws"].forces(s), th = F.th, L = 440, px = 42;
    const bx0 = 40, by0 = 410, topX = bx0, topY = by0 - L * Math.sin(th), endX = bx0 + L * Math.cos(th);
    bg(ctx);
    ctx.beginPath(); ctx.moveTo(topX, topY); ctx.lineTo(endX, by0); ctx.lineTo(bx0, by0); ctx.closePath();
    ctx.fillStyle = "#e7e5e4"; ctx.fill(); ctx.strokeStyle = "#78716c"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    ground(ctx, by0, "#d6d3d1");
    ctx.beginPath(); ctx.arc(endX, by0, 40, Math.PI, Math.PI + th); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    txt(ctx, s.ang + "°", endX - 56, by0 - 10, { size: 13, bold: true, color: "#b45309", align: "right" });
    const dn = [Math.cos(th), Math.sin(th)], nn = [Math.sin(th), -Math.cos(th)], d = 0.4 + s.d;
    const sx = topX + dn[0] * d * px, sy = topY + dn[1] * d * px, half = 22;
    const cx = sx + nn[0] * half, cy = sy + nn[1] * half;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(th); rect(ctx, -half - 4, -half, 2 * half + 8, 2 * half, "#3b82f6", "#1e3a8a", 4); ctx.restore();
    const k = 100 / F.W_;
    arrow(ctx, cx, cy, cx, cy + F.W_ * k, "#7c3aed", 4, "mg");
    arrow(ctx, cx, cy, cx + nn[0] * F.N * k, cy + nn[1] * F.N * k, "#16a34a", 4, "N");
    if (F.f > 0.01) arrow(ctx, cx, cy, cx - dn[0] * F.f * k, cy - dn[1] * F.f * k, "#dc2626", 4, "f");
    arrow(ctx, cx, cy, cx + dn[0] * F.par * k, cy + dn[1] * F.par * k, "rgba(124,58,237,.5)", 2, "mg sin θ");
    arrow(ctx, cx, cy, cx - nn[0] * F.perp * k, cy - nn[1] * F.perp * k, "rgba(124,58,237,.5)", 2, "mg cos θ");
    readout(ctx, 500, 14, 285, "FREE-BODY ANALYSIS", [
      ["Weight mg", F.W_.toFixed(1) + " N", "#7c3aed"], ["Along ramp mg sin θ", F.par.toFixed(1) + " N"], ["Normal N = mg cos θ", F.N.toFixed(1) + " N", "#16a34a"],
      ["Max friction μN", (s.mu * F.N).toFixed(1) + " N", "#dc2626"], ["Friction now", F.f.toFixed(1) + " N", "#dc2626"],
      ["a = g(sin θ − μ cos θ)", F.a.toFixed(2) + " m/s²", "#2563eb"], ["Speed", s.v.toFixed(2) + " m/s"]
    ]);
    txt(ctx, F.slides ? "mg sin θ > μN → the block slides" : "mg sin θ ≤ μN → static friction holds it", 642, 236, { size: 13, bold: true, align: "center", color: F.slides ? "#2563eb" : "#dc2626" });
  }
};

// ---------- Friction ----------
SIMS.friction = {
  controls: [
    { type: "slider", key: "F", label: "Applied force", min: 0, max: 300, step: 5, value: 0, unit: "N" },
    { type: "slider", key: "m", label: "Crate mass", min: 5, max: 50, step: 5, value: 30, unit: "kg" },
    { type: "slider", key: "us", label: "Static μₛ", min: 0.05, max: 1, step: 0.05, value: 0.5 },
    { type: "slider", key: "uk", label: "Kinetic μₖ", min: 0.05, max: 1, step: 0.05, value: 0.3 },
    { type: "button", label: "↺ Reset", secondary: true, action: s => SIMS.friction.init(s) }
  ],
  init: s => { s.x = 0; s.v = 0; },
  preview: s => { s.F = 120; s.x = 0; },
  onChange: (s, k) => { if (k === "uk" && s.uk > s.us) s.set("uk", s.us); if (k === "us" && s.uk > s.us) s.set("uk", s.us); },
  calc: s => {
    const N = s.m * 9.8, fs = s.us * N, fk = s.uk * N;
    const moving = s.v > 1e-6 || s.F > fs;
    return { N, fs, fk, moving, f: moving ? fk : s.F };
  },
  step(s, dt) {
    const c = SIMS.friction.calc(s);
    if (c.moving) { s.v = Math.max(0, s.v + (s.F - c.fk) / s.m * dt); if (s.F <= c.fk && s.v === 0) s.v = 0; }
    s.v = Math.min(s.v, 15); s.x += s.v * dt;
  },
  draw(ctx, s) {
    const c = SIMS.friction.calc(s), fy = 220, cx = 300, off = (s.x * 40) % 50;
    bg(ctx);
    rect(ctx, 0, fy, W, 20, "#a16207");
    for (let x = -off; x < W; x += 50) line(ctx, x, fy, x + 20, fy + 20, "#78350f", 2);
    const sz = 60 + s.m * 0.8;
    rect(ctx, cx - sz / 2, fy - sz, sz, sz, "#d97706", "#78350f", 4);
    line(ctx, cx - sz / 2, fy - sz, cx + sz / 2, fy, "#92400e", 2); line(ctx, cx + sz / 2, fy - sz, cx - sz / 2, fy, "#92400e", 2);
    txt(ctx, s.m + " kg", cx, fy - sz / 2 + 5, { size: 14, bold: true, color: "#fff", align: "center" });
    if (s.F > 0) person(ctx, cx - sz / 2 - 26, fy, "#334155", 1, s.v > 0.1 ? s.t : 0);
    const k = 0.6;
    arrow(ctx, cx + sz / 2, fy - sz / 2, cx + sz / 2 + s.F * k, fy - sz / 2, "#2563eb", 5, "F");
    arrow(ctx, cx - sz / 2, fy - 8, cx - sz / 2 - c.f * k, fy - 8, "#dc2626", 5, "f");
    arrow(ctx, cx, fy - sz, cx, fy - sz - 50, "#16a34a", 3, "N");
    arrow(ctx, cx, fy - sz / 2, cx, fy - sz / 2 + 50, "#7c3aed", 3);
    txt(ctx, c.moving ? "SLIDING: kinetic friction" : "NOT MOVING: static friction", cx, 50, { size: 18, bold: true, align: "center", color: c.moving ? "#2563eb" : "#dc2626" });
    // friction vs applied force graph
    const curve = [[0, 0], [c.fs, c.fs], [c.fs, c.fk], [300, c.fk]];
    const g = plot(ctx, { x: 60, y: 270, w: 380, h: 150, xMax: 300, yMin: 0, yMax: 300, xLabel: "applied force (N)", yLabel: "friction force (N)", series: [{ data: curve, color: "#dc2626" }] });
    circle(ctx, g.X(s.F), g.Y(c.f), 7, "#2563eb", "#fff", 2);
    readout(ctx, 500, 250, 285, "FORCES", [["Normal N = mg", c.N.toFixed(0) + " N", "#16a34a"], ["Max static μₛN", c.fs.toFixed(0) + " N"], ["Kinetic μₖN", c.fk.toFixed(0) + " N"],
      ["Friction now", c.f.toFixed(0) + " N", "#dc2626"], ["Net force", (s.F - c.f).toFixed(0) + " N", "#2563eb"], ["Speed", s.v.toFixed(2) + " m/s"]]);
  }
};

// ---------- Work ----------
SIMS.work = {
  controls: [
    { type: "slider", key: "F", label: "Force", min: 0, max: 100, step: 5, value: 50, unit: "N" },
    { type: "slider", key: "th", label: "Rope angle θ", min: 0, max: 180, step: 5, value: 30, unit: "°" },
    { type: "slider", key: "d", label: "Distance", min: 1, max: 10, step: 1, value: 6, unit: "m" },
    { type: "button", label: "▶ Pull", action: s => { s.moved = 0; s.running = true; } },
    { type: "button", label: "↺ Reset", secondary: true, action: s => SIMS.work.init(s) }
  ],
  init: s => { s.moved = 0; s.running = false; },
  onChange: s => SIMS.work.init(s),
  preview: s => { s.moved = 3; },
  step(s, dt) { if (s.running) { s.moved = Math.min(s.d, s.moved + 3 * dt); if (s.moved >= s.d) s.running = false; } },
  draw(ctx, s) {
    const fy = 250, sc = 50, x0 = 100, bx = x0 + s.moved * sc, th = s.th * DEG, Wk = s.F * s.moved * Math.cos(th);
    bg(ctx);
    ground(ctx, fy, "#e2e8f0");
    rect(ctx, x0 + 30, fy + 26, s.d * sc, 6, "#cbd5e1", null, 3);
    arrow(ctx, x0 + 30, fy + 50, x0 + 30 + s.d * sc, fy + 50, "#64748b", 2, `d = ${s.d} m`, "mid");
    rect(ctx, bx, fy - 60, 60, 60, "#f59e0b", "#92400e", 6);
    const hx = bx + 60, hy = fy - 30, k = 1.4;
    line(ctx, hx, hy, hx + Math.cos(th) * 140, hy - Math.sin(th) * 140, "#78716c", 2, [3, 3]);
    arrow(ctx, hx, hy, hx + Math.cos(th) * s.F * k, hy - Math.sin(th) * s.F * k, "#2563eb", 5, "F");
    arrow(ctx, hx, hy, hx + Math.cos(th) * s.F * k, hy, "#dc2626", 3, "F cos θ");
    ctx.beginPath(); ctx.arc(hx, hy, 30, -th, 0); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    txt(ctx, "θ", hx + 36, hy - 8, { size: 14, bold: true, color: "#b45309" });
    arrow(ctx, bx + 30, fy - 120, bx + 110, fy - 120, "#16a34a", 3, "motion");
    panel(ctx, 40, 330, 720, 100);
    txt(ctx, "W = F · d · cos θ", 60, 364, { size: 20, bold: true });
    txt(ctx, `W = ${s.F} × ${s.moved.toFixed(1)} × cos ${s.th}° = ${Wk.toFixed(1)} J`, 60, 400, { size: 20, bold: true, color: "#2563eb" });
    const kind = Math.abs(Math.cos(th)) < 1e-6 ? ["Zero work: the force is perpendicular to the motion", "#64748b"] : Math.cos(th) > 0 ? ["Positive work: the force helps the motion", "#16a34a"] : ["Negative work: the force opposes the motion", "#dc2626"];
    txt(ctx, kind[0], 740, 364, { size: 14, bold: true, align: "right", color: kind[1] });
    readout(ctx, 560, 20, 225, "WORK", [["Along motion F cos θ", (s.F * Math.cos(th)).toFixed(1) + " N", "#dc2626"], ["Distance moved", s.moved.toFixed(1) + " m"], ["Work done", Wk.toFixed(1) + " J", "#2563eb"]]);
  }
};

// ---------- Work and Energy ----------
SIMS["work-energy"] = {
  controls: [
    { type: "slider", key: "F", label: "Push force", min: 5, max: 50, step: 5, value: 20, unit: "N" },
    { type: "slider", key: "m", label: "Cart mass", min: 1, max: 10, step: 1, value: 4, unit: "kg" },
    { type: "slider", key: "d", label: "Push distance", min: 1, max: 8, step: 1, value: 5, unit: "m" },
    playBtn(), resetBtn("work-energy")
  ],
  init: s => { s.x = 0; s.v = 0; s.running = false; },
  onChange: s => { SIMS["work-energy"].init(s); s.ui["btn:play"]("▶ Play"); },
  preview: s => { s.x = 3; s.v = Math.sqrt(2 * 20 * 3 / 4); },
  step(s, dt) {
    if (!s.running) return;
    for (let i = 0; i < 10; i++) { const h = dt / 10; if (s.x < s.d) s.v += s.F / s.m * h; s.x += s.v * h; }
    if (s.x > 15) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); }
  },
  draw(ctx, s) {
    const fy = 180, sc = 32, x0 = 60, X = m => x0 + m * sc, Wd = s.F * Math.min(s.x, s.d), KE = 0.5 * s.m * s.v * s.v;
    bg(ctx);
    ground(ctx, fy, "#e2e8f0");
    rect(ctx, X(0), fy, s.d * sc + 40, 8, "rgba(37,99,235,.25)");
    txt(ctx, `push zone (${s.d} m)`, X(0), fy + 26, { size: 12, bold: true, color: "#2563eb" });
    for (let m = 0; m <= 15; m += 5) txt(ctx, m + " m", X(m) + 40, fy + 44, { size: 11, align: "center", color: "#94a3b8" });
    const cx = Math.min(X(s.x), W - 80);
    rect(ctx, cx, fy - 46, 80, 36, "#8b5cf6", "#4c1d95", 6);
    txt(ctx, s.m + " kg", cx + 40, fy - 22, { size: 13, bold: true, color: "#fff", align: "center" });
    circle(ctx, cx + 18, fy - 8, 8, "#1e293b"); circle(ctx, cx + 62, fy - 8, 8, "#1e293b");
    if (s.x < s.d) { person(ctx, cx - 22, fy, "#334155", 1, s.running ? s.t : 0); arrow(ctx, cx - 70, fy - 70, cx - 70 + s.F * 2, fy - 70, "#2563eb", 4, "F"); }
    arrow(ctx, cx + 40, fy - 70, cx + 40 + s.v * 8, fy - 70, "#16a34a", 3, "v");
    const pred = Math.sqrt(2 * s.F * s.d / s.m);
    bars(ctx, 40, 240, 260, 195, "ENERGY (J)", [["Work", Wd, "#2563eb"], ["KE", KE, "#16a34a"]], Math.max(10, s.F * s.d));
    readout(ctx, 320, 240, 460, "WORK–ENERGY THEOREM: W = ΔKE", [
      ["Work done W = F·d", Wd.toFixed(1) + " J", "#2563eb"], ["Kinetic energy ½mv²", KE.toFixed(1) + " J", "#16a34a"],
      ["Speed now", s.v.toFixed(2) + " m/s"], ["Predicted final speed √(2Fd/m)", pred.toFixed(2) + " m/s", "#7c3aed"]
    ]);
    txt(ctx, "After the push zone there is no force, so the KE stays constant.", 550, 410, { size: 13, align: "center", color: "#475569" });
  }
};
