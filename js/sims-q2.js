// ================= QUARTER 2: Accelerated Motion and Vectors =================

// ---------- Acceleration ----------
SIMS.acceleration = {
  controls: [
    { type: "slider", key: "a", label: "Gas (+) / Brake (−)", min: -5, max: 5, step: 0.5, value: 2, unit: "m/s²" },
    playBtn(), resetBtn("acceleration")
  ],
  init: s => { s.x = 0; s.v = 0; s.time = 0; s.data = [[0, 0]]; s.running = false; },
  preview: s => { s.v = 14; s.data = [[0, 0], [7, 14]]; s.time = 7; },
  step(s, dt) {
    if (!s.running) return;
    s.v = clamp(s.v + s.a * dt, -10, 40); s.x += s.v * dt; s.time += dt;
    if (s.time - s.data.at(-1)[0] > 0.1) s.data.push([s.time, s.v]);
  },
  draw(ctx, s) {
    const ry = 190, cx = 260, off = (s.x * 10) % 80;
    bg(ctx, "#e0f2fe");
    for (let i = -1; i < 12; i++) { const tx = i * 80 - (s.x * 4 % 80); circle(ctx, tx, ry - 50, 18, "#86efac"); rect(ctx, tx - 3, ry - 34, 6, 30, "#a16207"); }
    rect(ctx, 0, ry, W, 60, "#475569");
    for (let x = -off; x < W; x += 80) rect(ctx, x, ry + 27, 40, 5, "#fde047");
    car(ctx, cx, ry + 22, "#ef4444", 80, s.v < 0);
    arrow(ctx, cx, ry - 70, cx + s.v * 5, ry - 70, "#16a34a", 5, "velocity");
    arrow(ctx, cx, ry - 100, cx + s.a * 22, ry - 100, "#dc2626", 5, "acceleration");
    // speedometer
    const gx = 640, gy = 120, r = 80;
    circle(ctx, gx, gy, r + 8, "#0f172a");
    for (let k = 0; k <= 40; k += 5) {
      const ang = Math.PI * (1.15 - k / 40 * 1.3);
      line(ctx, gx + Math.cos(ang) * (r - 12), gy - Math.sin(ang) * (r - 12), gx + Math.cos(ang) * r, gy - Math.sin(ang) * r, "#fff", 2);
      if (k % 10 === 0) txt(ctx, k, gx + Math.cos(ang) * (r - 26), gy - Math.sin(ang) * (r - 26) + 4, { size: 11, color: "#fff", align: "center" });
    }
    const na = Math.PI * (1.15 - Math.abs(s.v) / 40 * 1.3);
    line(ctx, gx, gy, gx + Math.cos(na) * (r - 10), gy - Math.sin(na) * (r - 10), "#f43f5e", 3);
    circle(ctx, gx, gy, 6, "#f43f5e");
    txt(ctx, `${Math.abs(s.v).toFixed(1)} m/s${s.v < -0.05 ? " (R)" : ""}`, gx, gy + 40, { size: 14, color: "#fff", align: "center", bold: true });
    plot(ctx, { x: 60, y: 290, w: 460, h: 140, xMax: Math.max(20, Math.ceil(s.time / 5) * 5), yMin: -10, yMax: 40, xLabel: "time (s)", yLabel: "velocity (m/s)", series: [{ data: s.data, color: "#16a34a" }] });
    readout(ctx, 560, 290, 220, "DATA", [["Time", s.time.toFixed(1) + " s"], ["Velocity", s.v.toFixed(1) + " m/s", "#16a34a"], ["Acceleration", s.a.toFixed(1) + " m/s²", "#dc2626"]]);
    txt(ctx, s.a * s.v < 0 ? "Slowing down: a is opposite to v" : s.a === 0 ? "Constant velocity: a = 0" : "Speeding up: a is in the same direction as v", 670, 420, { size: 12, align: "center", bold: true, color: "#475569" });
  }
};

// ---------- Motion with Constant Acceleration ----------
SIMS["constant-acceleration"] = {
  controls: [
    { type: "slider", key: "vA", label: "Blue car velocity", min: 2, max: 15, step: 1, value: 8, unit: "m/s" },
    { type: "slider", key: "aB", label: "Red car acceleration", min: 0.5, max: 5, step: 0.5, value: 2, unit: "m/s²" },
    playBtn(), resetBtn("constant-acceleration")
  ],
  init: s => { s.time = 0; s.running = false; s.dA = []; s.dB = []; },
  onChange: s => { SIMS["constant-acceleration"].init(s); s.ui["btn:play"]("▶ Play"); },
  preview: s => { for (let t = 0; t <= 6; t += 0.2) { s.dA.push([t, 8 * t]); s.dB.push([t, t * t]); } s.time = 6; },
  step(s, dt) {
    if (!s.running) return;
    const tc = 2 * s.vA / s.aB;
    if (s.time >= tc * 1.25) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); return; }
    s.time += dt; s.dA.push([s.time, s.vA * s.time]); s.dB.push([s.time, 0.5 * s.aB * s.time ** 2]);
  },
  draw(ctx, s) {
    const tc = 2 * s.vA / s.aB, xc = s.vA * tc, maxX = xc * 1.6, sc = 660 / maxX, X = m => 60 + m * sc;
    const xA = s.vA * s.time, xB = 0.5 * s.aB * s.time ** 2;
    bg(ctx);
    [[70, "#3b82f6", xA, "Blue: constant velocity"], [140, "#ef4444", xB, "Red: accelerates from rest"]].forEach(([y, c, x, label]) => {
      rect(ctx, 40, y - 10, 720, 46, "#64748b", null, 4);
      line(ctx, 40, y + 13, 760, y + 13, "#cbd5e1", 1, [12, 10]);
      car(ctx, X(x), y + 30, c, 50);
      txt(ctx, label, 44, y - 16, { size: 12, bold: true, color: c });
    });
    line(ctx, X(xc), 40, X(xc), 190, "#16a34a", 2, [6, 4]);
    txt(ctx, `meet at ${xc.toFixed(0)} m`, X(xc) + 4, 50, { size: 12, color: "#16a34a", bold: true });
    for (let k = 0; k <= 4; k++) txt(ctx, (maxX * k / 4).toFixed(0) + " m", X(maxX * k / 4), 205, { size: 11, align: "center", color: "#94a3b8" });
    plot(ctx, { x: 60, y: 225, w: 440, h: 200, xMax: Math.ceil(tc * 1.25), yMin: 0, yMax: Math.ceil(maxX), xLabel: "time (s)", yLabel: "position (m)",
      series: [{ data: s.dA, color: "#3b82f6" }, { data: s.dB, color: "#ef4444" }] });
    readout(ctx, 520, 225, 260, `t = ${s.time.toFixed(1)} s`, [
      ["Blue: x = vt", xA.toFixed(1) + " m", "#3b82f6"],
      ["Red: x = ½at²", xB.toFixed(1) + " m", "#ef4444"],
      ["Red's velocity", (s.aB * s.time).toFixed(1) + " m/s", "#ef4444"],
      ["Catch-up time 2v/a", tc.toFixed(1) + " s", "#16a34a"]
    ]);
    if (s.time >= tc) txt(ctx, "🏁 Red caught up!", 650, 400, { size: 16, bold: true, align: "center", color: "#16a34a" });
  }
};

// ---------- Graphs for Constant Acceleration ----------
SIMS["acceleration-graphs"] = {
  controls: [
    { type: "slider", key: "v0", label: "Initial velocity v₀", min: -6, max: 6, step: 1, value: 5, unit: "m/s" },
    { type: "slider", key: "a", label: "Acceleration a", min: -3, max: 3, step: 0.5, value: -1, unit: "m/s²" },
    playBtn(), resetBtn("acceleration-graphs")
  ],
  init: s => { s.time = 0; s.running = false; },
  onChange: s => { s.time = 0; s.running = false; s.ui["btn:play"]("▶ Play"); },
  preview: s => { s.time = 10; },
  step(s, dt) {
    if (!s.running) return;
    if (s.time >= 10) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); return; }
    s.time = Math.min(10, s.time + dt);
  },
  draw(ctx, s) {
    const x = t => s.v0 * t + 0.5 * s.a * t * t, v = t => s.v0 + s.a * t;
    let lo = 0, hi = 0; for (let t = 0; t <= 10; t += 0.1) { lo = Math.min(lo, x(t)); hi = Math.max(hi, x(t)); }
    const st = niceStep(Math.max(10, hi - lo)); lo = Math.floor(lo / st) * st - (lo < 0 ? 0 : 0); hi = Math.ceil(hi / st) * st; if (hi - lo < 10) hi = lo + 10;
    const vm = Math.ceil(Math.max(Math.abs(v(0)), Math.abs(v(10)), 2));
    const xd = [], vd = [], ad = [];
    for (let t = 0; t <= s.time + 1e-9; t += 0.05) { xd.push([t, x(t)]); vd.push([t, v(t)]); ad.push([t, s.a]); }
    bg(ctx);
    // track
    const TX = m => 60 + (m - lo) / (hi - lo) * 680;
    rect(ctx, 50, 50, 700, 10, "#cbd5e1", null, 5);
    for (let m = lo; m <= hi + 1e-9; m += st) txt(ctx, m, TX(m), 80, { size: 11, align: "center", color: "#64748b" });
    circle(ctx, TX(x(s.time)), 40, 14, "#f59e0b", "#b45309", 2);
    arrow(ctx, TX(x(s.time)), 18, TX(x(s.time)) + v(s.time) * 6, 18, "#16a34a", 3);
    txt(ctx, `t = ${s.time.toFixed(1)} s`, 750, 30, { size: 14, bold: true, align: "right" });
    const g = { y: 120, w: 210, h: 280, xMax: 10, xLabel: "t (s)", xStep: 2 };
    plot(ctx, { ...g, x: 60, yMin: lo, yMax: hi, yLabel: "x (m): parabola", labelColor: "#f59e0b", series: [{ data: xd, color: "#f59e0b" }] });
    plot(ctx, { ...g, x: 320, yMin: -vm, yMax: vm, yLabel: "v (m/s): straight line", labelColor: "#16a34a", series: [{ data: vd, color: "#16a34a", fill: "rgba(22,163,74,.15)" }] });
    plot(ctx, { ...g, x: 580, yMin: -4, yMax: 4, yStep: 1, yLabel: "a (m/s²): flat", labelColor: "#dc2626", series: [{ data: ad, color: "#dc2626", fill: "rgba(220,38,38,.12)" }] });
    txt(ctx, "slope of v–t = a", 425, 430, { size: 12, align: "center", color: "#16a34a", bold: true });
    txt(ctx, `shaded area = displacement = ${x(s.time).toFixed(1)} m`, 425, 446, { size: 12, align: "center", color: "#16a34a" });
    txt(ctx, `x = ${x(s.time).toFixed(1)} m`, 165, 430, { size: 13, align: "center", bold: true, color: "#f59e0b" });
    txt(ctx, `v = ${v(s.time).toFixed(1)} m/s`, 425, 112, { size: 13, align: "center", bold: true, color: "#16a34a" });
  }
};

// ---------- Free Fall ----------
SIMS["free-fall"] = {
  controls: [
    { type: "slider", key: "h", label: "Drop height", min: 5, max: 100, step: 5, value: 20, unit: "m" },
    { type: "select", key: "g", label: "Planet", value: 9.8, options: [[9.8, "Earth (g = 9.8)"], [1.62, "Moon (g = 1.62)"], [3.7, "Mars (g = 3.7)"], [24.8, "Jupiter (g = 24.8)"]] },
    { type: "select", key: "air", label: "Air", value: "vacuum", options: [["vacuum", "Vacuum (no air)"], ["air", "With air resistance"]] },
    { type: "button", label: "⬇ Drop", action: s => { SIMS["free-fall"].init(s); s.running = true; } },
    { type: "button", label: "↺ Reset", secondary: true, action: s => SIMS["free-fall"].init(s) }
  ],
  init: s => { s.running = false; s.time = 0; s.obj = [{ y: 0, v: 0, vt: 45, land: null, strobe: [] }, { y: 0, v: 0, vt: 0.9, land: null, strobe: [] }]; s.lastStrobe = 0; },
  onChange: s => SIMS["free-fall"].init(s),
  preview: s => { s.running = true; },
  step(s, dt) {
    if (!s.running) return;
    const air = s.air === "air" && s.g !== 1.62;
    s.time += dt;
    const strobe = s.time - s.lastStrobe >= 0.25; if (strobe) s.lastStrobe = s.time;
    for (const o of s.obj) {
      if (o.land !== null) continue;
      for (let i = 0; i < 10; i++) {
        const a = air ? s.g * (1 - (o.v / o.vt) ** 2) : s.g;
        o.v += a * dt / 10; o.y += o.v * dt / 10;
      }
      if (o.y >= s.h) { o.y = s.h; o.land = s.time; }
      if (strobe) o.strobe.push(o.y);
    }
    if (s.obj.every(o => o.land !== null)) s.running = false;
  },
  draw(ctx, s) {
    const top = 50, bot = 410, sc = (bot - top) / s.h, Y = m => top + m * sc;
    bg(ctx, s.g === 1.62 ? "#1e293b" : s.g === 3.7 ? "#fed7aa" : s.g === 24.8 ? "#fde68a" : "#e0f2fe");
    ground(ctx, bot + 10, s.g === 1.62 ? "#94a3b8" : s.g === 3.7 ? "#c2410c" : "#4ade80");
    const dark = s.g === 1.62;
    for (let m = 0; m <= s.h; m += niceStep(s.h)) { line(ctx, 40, Y(m), 52, Y(m), dark ? "#cbd5e1" : "#475569", 2); txt(ctx, (s.h - m) + " m", 36, Y(m) + 4, { size: 11, align: "right", color: dark ? "#cbd5e1" : "#475569" }); }
    line(ctx, 46, Y(0), 46, Y(s.h), dark ? "#cbd5e1" : "#475569", 2);
    const xs = [170, 330];
    s.obj.forEach((o, i) => {
      o.strobe.forEach(y => i ? txt(ctx, "🪶", xs[i], Y(y) + 10, { size: 22, align: "center", color: "rgba(0,0,0,.25)" }) : circle(ctx, xs[i], Y(y), 12, "rgba(239,68,68,.25)"));
      if (i === 0) circle(ctx, xs[i], Y(o.y), 12, "#ef4444", "#991b1b", 2);
      else txt(ctx, "🪶", xs[i], Y(o.y) + 10, { size: 28, align: "center" });
      txt(ctx, i ? "Feather" : "Ball", xs[i], 34, { size: 13, bold: true, align: "center", color: dark ? "#fff" : "#0f172a" });
    });
    const air = s.air === "air" && s.g !== 1.62;
    readout(ctx, 470, 30, 310, "FREE FALL DATA", [
      ["Time", s.time.toFixed(2) + " s"],
      ["Ball speed", s.obj[0].v.toFixed(1) + " m/s", "#ef4444"],
      ["Feather speed", s.obj[1].v.toFixed(1) + " m/s", "#64748b"],
      ["Ball landed at", s.obj[0].land ? s.obj[0].land.toFixed(2) + " s" : "…", "#ef4444"],
      ["Feather landed at", s.obj[1].land ? s.obj[1].land.toFixed(2) + " s" : "…", "#64748b"],
      ["Predicted (no air) √(2h/g)", Math.sqrt(2 * s.h / s.g).toFixed(2) + " s", "#3b82f6"]
    ]);
    panel(ctx, 470, 230, 310, 110);
    txt(ctx, air ? "Air resistance slows the feather a lot." : "No air: everything falls together!", 486, 260, { size: 14, bold: true, color: air ? "#b45309" : "#16a34a" });
    txt(ctx, "Faded images are taken every 0.25 s.", 486, 288, { size: 13, color: "#475569" });
    txt(ctx, "The gaps grow because speed increases.", 486, 310, { size: 13, color: "#475569" });
    if (s.g === 1.62 && s.air === "air") txt(ctx, "(The Moon has no air.)", 486, 330, { size: 12, color: "#64748b" });
  }
};

// ---------- Vectors in Physics ----------
SIMS.vectors = {
  controls: [
    { type: "slider", key: "A", label: "Magnitude |A|", min: 0, max: 10, step: 0.5, value: 7 },
    { type: "slider", key: "th", label: "Direction θ", min: 0, max: 360, step: 5, value: 35, unit: "°" }
  ],
  draw(ctx, s) {
    const ox = 250, oy = 225, u = 20, th = s.th * DEG, ax = s.A * Math.cos(th), ay = s.A * Math.sin(th);
    bg(ctx, "#fff");
    for (let i = -10; i <= 10; i++) {
      line(ctx, ox + i * u, oy - 10 * u, ox + i * u, oy + 10 * u, i ? "#f1f5f9" : "#334155", i ? 1 : 2);
      line(ctx, ox - 10 * u, oy + i * u, ox + 10 * u, oy + i * u, i ? "#f1f5f9" : "#334155", i ? 1 : 2);
      if (i && i % 2 === 0) { txt(ctx, i, ox + i * u, oy + 15, { size: 10, align: "center", color: "#94a3b8" }); txt(ctx, -i, ox - 5, oy + i * u + 4, { size: 10, align: "right", color: "#94a3b8" }); }
    }
    txt(ctx, "+x", ox + 10 * u + 4, oy + 4, { size: 13, bold: true }); txt(ctx, "+y", ox - 8, oy - 10 * u - 6, { size: 13, bold: true });
    ctx.beginPath(); ctx.arc(ox, oy, 34, 0, -th, true); ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
    txt(ctx, "θ", ox + 42 * Math.cos(th / 2), oy - 42 * Math.sin(th / 2) + 5, { size: 15, bold: true, color: "#f59e0b", align: "center" });
    arrow(ctx, ox, oy, ox + ax * u, oy, "#dc2626", 4, "Aₓ");
    arrow(ctx, ox + ax * u, oy, ox + ax * u, oy - ay * u, "#16a34a", 4, "Aᵧ");
    arrow(ctx, ox, oy, ox + ax * u, oy - ay * u, "#2563eb", 5, "A", "mid");
    const quad = s.A === 0 ? "—" : s.th % 90 === 0 ? "on an axis" : ["I", "II", "III", "IV"][Math.floor((s.th % 360) / 90)];
    readout(ctx, 500, 30, 280, "VECTOR A", [["Magnitude", s.A.toFixed(1), "#2563eb"], ["Direction", s.th + "°", "#f59e0b"], ["Quadrant", quad]]);
    panel(ctx, 500, 160, 280, 140, "COMPONENTS");
    txt(ctx, "Aₓ = A cos θ", 514, 212, { size: 15, bold: true, color: "#dc2626" });
    txt(ctx, `= ${s.A} cos ${s.th}° = ${ax.toFixed(2)}`, 514, 234, { size: 14, color: "#dc2626" });
    txt(ctx, "Aᵧ = A sin θ", 514, 264, { size: 15, bold: true, color: "#16a34a" });
    txt(ctx, `= ${s.A} sin ${s.th}° = ${ay.toFixed(2)}`, 514, 286, { size: 14, color: "#16a34a" });
    panel(ctx, 500, 316, 280, 70);
    txt(ctx, "Check: A = √(Aₓ² + Aᵧ²)", 514, 344, { size: 14, bold: true });
    txt(ctx, `= √(${(ax * ax).toFixed(1)} + ${(ay * ay).toFixed(1)}) = ${Math.hypot(ax, ay).toFixed(2)}`, 514, 368, { size: 14, color: "#475569" });
  }
};

// ---------- Adding and Subtracting Vectors ----------
SIMS["vector-addition"] = {
  controls: [
    { type: "select", key: "op", label: "Operation", value: "add", options: [["add", "A + B"], ["sub", "A − B"]] },
    { type: "slider", key: "Am", label: "|A|", min: 0, max: 8, step: 0.5, value: 5 },
    { type: "slider", key: "Aa", label: "A angle", min: 0, max: 360, step: 5, value: 20, unit: "°" },
    { type: "slider", key: "Bm", label: "|B|", min: 0, max: 8, step: 0.5, value: 4 },
    { type: "slider", key: "Ba", label: "B angle", min: 0, max: 360, step: 5, value: 110, unit: "°" }
  ],
  draw(ctx, s) {
    const ox = 240, oy = 225, u = 22;
    const A = [s.Am * Math.cos(s.Aa * DEG), s.Am * Math.sin(s.Aa * DEG)], Bo = [s.Bm * Math.cos(s.Ba * DEG), s.Bm * Math.sin(s.Ba * DEG)];
    const B = s.op === "add" ? Bo : [-Bo[0], -Bo[1]], R = [A[0] + B[0], A[1] + B[1]];
    const P = (x, y) => [ox + x * u, oy - y * u];
    bg(ctx, "#fff");
    for (let i = -10; i <= 10; i++) {
      line(ctx, ox + i * u, 0, ox + i * u, H, i ? "#f1f5f9" : "#94a3b8", i ? 1 : 1.5);
      line(ctx, 0, oy + i * u, 465, oy + i * u, i ? "#f1f5f9" : "#94a3b8", i ? 1 : 1.5);
    }
    if (s.op === "sub") { arrow(ctx, ...P(0, 0), ...P(...Bo), "rgba(22,163,74,.3)", 3, "B"); }
    arrow(ctx, ...P(0, 0), ...P(...A), "#2563eb", 5, "A", "mid");
    arrow(ctx, ...P(...A), ...P(R[0], R[1]), "#16a34a", 5, s.op === "add" ? "B" : "−B", "mid");
    arrow(ctx, ...P(0, 0), ...P(...R), "#9333ea", 5, "R", "mid");
    const Rm = Math.hypot(...R), Ra = ((Math.atan2(R[1], R[0]) / DEG) + 360) % 360;
    panel(ctx, 480, 20, 300, 190, "COMPONENT METHOD");
    const rows = [["A", A, "#2563eb"], [s.op === "add" ? "B" : "−B", B, "#16a34a"], ["R", R, "#9333ea"]];
    txt(ctx, "x", 640, 70, { size: 14, bold: true, align: "right", color: "#64748b" }); txt(ctx, "y", 740, 70, { size: 14, bold: true, align: "right", color: "#64748b" });
    rows.forEach(([n, v, c], i) => {
      const y = 100 + i * 32; if (i === 2) line(ctx, 494, y - 22, 766, y - 22, "#cbd5e1", 2);
      txt(ctx, n, 500, y, { size: 16, bold: true, color: c });
      txt(ctx, v[0].toFixed(2), 640, y, { size: 15, align: "right", color: c }); txt(ctx, v[1].toFixed(2), 740, y, { size: 15, align: "right", color: c });
    });
    txt(ctx, "Add the x's, add the y's", 500, 196, { size: 12, color: "#64748b" });
    readout(ctx, 480, 226, 300, "RESULTANT R = " + (s.op === "add" ? "A + B" : "A − B"), [
      ["Magnitude √(Rₓ² + Rᵧ²)", Rm.toFixed(2), "#9333ea"], ["Direction tan⁻¹(Rᵧ/Rₓ)", Ra.toFixed(1) + "°", "#9333ea"]]);
    txt(ctx, s.op === "add" ? "Tip-to-tail: start B at the tip of A" : "A − B = A + (−B): flip B, then add", 630, 360, { size: 13, align: "center", bold: true, color: "#475569" });
  }
};

// ---------- Relative Motion ----------
SIMS["relative-motion"] = {
  controls: [
    { type: "slider", key: "vb", label: "Boat speed (in water)", min: 1, max: 8, step: 0.5, value: 4, unit: "m/s" },
    { type: "slider", key: "c", label: "River current", min: 0, max: 5, step: 0.5, value: 2, unit: "m/s" },
    { type: "slider", key: "h", label: "Heading (upstream +)", min: -60, max: 75, step: 1, value: 0, unit: "°" },
    playBtn(), resetBtn("relative-motion")
  ],
  init: s => { s.x = 0; s.y = 0; s.time = 0; s.trail = []; s.running = false; s.done = false; },
  preview: s => { for (let t = 0; t < 14; t += 0.5) s.trail.push([2 * t, 4 * t]); s.x = 28; s.y = 56; },
  step(s, dt) {
    if (!s.running || s.done) return;
    const vx = s.c - s.vb * Math.sin(s.h * DEG), vy = s.vb * Math.cos(s.h * DEG);
    s.x += vx * dt * 2; s.y += vy * dt * 2; s.time += dt * 2;
    s.trail.push([s.x, s.y]);
    if (s.y >= 100) { s.y = 100; s.done = true; s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); }
  },
  draw(ctx, s) {
    const top = 70, bot = 390, sc = (bot - top) / 100, X0 = 160, P = (x, y) => [X0 + x * sc, bot - y * sc];
    bg(ctx, "#86efac");
    rect(ctx, 0, top, W, bot - top, "#38bdf8");
    for (let i = 0; i < 40; i++) { const x = ((i * 113 + s.t * s.c * 30) % (W + 60)) - 30, y = top + 20 + (i * 47) % (bot - top - 40); line(ctx, x, y, x + 24, y, "rgba(255,255,255,.55)", 2); }
    txt(ctx, "River width = 100 m", 20, top - 14, { size: 13, bold: true, color: "#14532d" });
    line(ctx, X0, top, X0, bot, "rgba(255,255,255,.8)", 1, [6, 6]);
    ctx.beginPath(); s.trail.forEach(([x, y], i) => { const [px, py] = P(x, y); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
    ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
    const [bx, by] = P(s.x, s.y), hr = s.h * DEG;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(-hr);
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(10, 0); ctx.lineTo(8, 16); ctx.lineTo(-8, 16); ctx.lineTo(-10, 0); ctx.closePath();
    ctx.fillStyle = "#f97316"; ctx.fill(); ctx.strokeStyle = "#7c2d12"; ctx.stroke(); ctx.restore();
    const k = 24, wx = -s.vb * Math.sin(hr), wy = s.vb * Math.cos(hr);
    arrow(ctx, bx, by, bx + wx * k, by - wy * k, "#1e3a8a", 4); txt(ctx, "boat", bx + wx * k / 2 - 8, by - wy * k / 2, { size: 13, bold: true, color: "#1e3a8a", align: "right" });
    arrow(ctx, bx + wx * k, by - wy * k, bx + (wx + s.c) * k, by - wy * k, "#e0f2fe", 4, "current", "mid");
    arrow(ctx, bx, by, bx + (wx + s.c) * k, by - wy * k, "#7c3aed", 4); txt(ctx, "resultant", bx + (wx + s.c) * k / 2 + 10, by - wy * k / 2 + 14, { size: 13, bold: true, color: "#7c3aed" });
    const vx = s.c + wx, vy = wy, tcross = 100 / vy;
    readout(ctx, 520, 12, 270, "VELOCITY RELATIVE TO SHORE", [
      ["Resultant speed", Math.hypot(vx, vy).toFixed(2) + " m/s", "#7c3aed"],
      ["Across (vᵧ)", vy.toFixed(2) + " m/s"], ["Downstream (vₓ)", vx.toFixed(2) + " m/s"],
      ["Crossing time", tcross.toFixed(1) + " s"], ["Drift downstream", (vx * tcross).toFixed(1) + " m", Math.abs(vx) < 0.05 ? "#16a34a" : "#dc2626"]
    ]);
    if (s.done) txt(ctx, Math.abs(vx) < 0.05 ? "🎯 Landed straight across!" : `Landed ${Math.abs(vx * tcross).toFixed(1)} m ${vx > 0 ? "downstream" : "upstream"}`, 400, 430, { size: 16, bold: true, align: "center", color: "#14532d" });
    else txt(ctx, `t = ${s.time.toFixed(1)} s`, 400, 430, { size: 15, bold: true, align: "center", color: "#14532d" });
  }
};
