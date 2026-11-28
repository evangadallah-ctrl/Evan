// ================= QUARTER 1: Foundations of Physics and Motion =================

// ---------- Measurement and Numerical Precision ----------
SIMS.measurement = {
  controls: [
    { type: "select", key: "ruler", label: "Ruler", value: "cm", options: [["cm", "Ruler A: 1 cm marks"], ["mm", "Ruler B: 1 mm marks"]] },
    { type: "slider", key: "reading", label: "Your reading", min: 0, max: 15, step: 0.01, value: 7, unit: "cm", format: v => v.toFixed(2) },
    { type: "button", label: "🔄 New object", action: s => SIMS.measurement.newObj(s) }
  ],
  objects: [["pencil", "#facc15"], ["key", "#94a3b8"], ["crayon", "#ef4444"], ["eraser", "#f472b6"]],
  newObj: s => { s.L = Math.round(rand(3.2, 13.8) * 100) / 100; s.obj = SIMS.measurement.objects[Math.floor(rand(0, 4))]; },
  init: s => { s.L = 9.37; s.obj = SIMS.measurement.objects[0]; },
  drawRuler(ctx, x0, y, pxPerCm, from, to, ruler, clipW) {
    rect(ctx, x0 - 10, y, clipW + 20, 60, "#fef3c7", "#d97706", 4);
    for (let mm = Math.ceil(from * 10); mm <= to * 10; mm++) {
      const x = x0 + (mm / 10 - from) * pxPerCm;
      if (mm % 10 === 0) { line(ctx, x, y, x, y + 26, "#78350f", 2); txt(ctx, mm / 10, x, y + 44, { size: 13, align: "center", color: "#78350f", bold: true }); }
      else if (ruler === "mm") line(ctx, x, y, x, y + (mm % 5 === 0 ? 18 : 11), "#92400e", 1);
    }
  },
  draw(ctx, s) {
    const M = SIMS.measurement, x0 = 60, sc = 45;
    bg(ctx);
    txt(ctx, "Line the object up at 0 and read where it ends", 60, 32, { size: 14, color: "#64748b" });
    // object
    const [name, col] = s.obj;
    if (name === "pencil") {
      rect(ctx, x0, 66, s.L * sc - 24, 22, col, "#a16207", 3);
      ctx.beginPath(); ctx.moveTo(x0 + s.L * sc - 24, 66); ctx.lineTo(x0 + s.L * sc, 77); ctx.lineTo(x0 + s.L * sc - 24, 88); ctx.fillStyle = "#fde68a"; ctx.fill();
      rect(ctx, x0, 66, 16, 22, "#f9a8d4", null, 3);
    } else rect(ctx, x0, 64, s.L * sc, 26, col, "#334155", 8);
    M.drawRuler(ctx, x0, 92, sc, 0, 15, s.ruler, 15 * sc);
    // reading line
    const rx = x0 + s.reading * sc;
    line(ctx, rx, 50, rx, 160, "#dc2626", 2);
    txt(ctx, "your reading", rx, 46, { size: 11, color: "#dc2626", align: "center", bold: true });
    // zoom
    const zc = 170, zx = 60, zy = 210, zw = 380, from = s.L - 1.1;
    panel(ctx, zx - 10, zy - 32, zw + 20, 150, "🔍 MAGNIFIED VIEW");
    ctx.save(); ctx.beginPath(); ctx.rect(zx, zy, zw, 110); ctx.clip();
    rect(ctx, zx - 50, zy + 6, (s.L - from) * zc + 50, 30, col, "#334155", 6);
    M.drawRuler(ctx, zx, zy + 38, zc, from, from + zw / zc, s.ruler, zw);
    const zr = zx + (s.reading - from) * zc;
    line(ctx, zr, zy, zr, zy + 110, "#dc2626", 2);
    ctx.restore();
    // analysis
    const div = s.ruler === "cm" ? 1 : 0.1, unc = div / 2, dec = s.ruler === "cm" ? 1 : 2;
    const recorded = s.L.toFixed(dec), sig = recorded.replace(".", "").replace(/^0+/, "").length;
    const ok = Math.abs(s.reading - s.L) <= unc;
    readout(ctx, 480, 180, 300, "PRECISION", [
      ["Smallest division", div + " cm"],
      ["Record to (1 estimated digit)", (div / 10) + " cm"],
      ["Uncertainty (½ division)", "± " + unc + " cm"],
      ["A good recording", recorded + " cm"],
      ["Significant figures", sig],
      ["Your reading", s.reading.toFixed(dec) + " cm", ok ? "#16a34a" : "#dc2626"]
    ]);
    txt(ctx, ok ? "✓ Within the uncertainty" : "✗ Outside the uncertainty. Try again!", 630, 375, { size: 15, bold: true, align: "center", color: ok ? "#16a34a" : "#dc2626" });
    txt(ctx, `Write it as: ${recorded} ± ${unc} cm`, 250, 400, { size: 18, bold: true, align: "center", color: "#3b82f6" });
  }
};

// ---------- Describing Motion ----------
SIMS["describing-motion"] = {
  controls: [
    { type: "slider", key: "v", label: "Walking velocity", min: -5, max: 5, step: 0.5, value: 2, unit: "m/s" },
    playBtn(), resetBtn("describing-motion")
  ],
  init: s => { s.x = 0; s.dist = 0; s.time = 0; s.hist = [[0, 0]]; s.running = false; },
  preview: s => { s.x = 8; s.dist = 16; s.hist = [[0, 0], [3, 12], [5, 8]]; },
  step(s, dt) {
    if (!s.running || s.time > 40) return;
    const nx = clamp(s.x + s.v * dt, -18, 18);
    s.dist += Math.abs(nx - s.x); s.x = nx; s.time += dt;
    s.hist.push([s.time, s.x]);
  },
  draw(ctx, s) {
    const X = m => 400 + m * 19, ly = 210;
    bg(ctx);
    ground(ctx, ly + 30, "#e2e8f0");
    line(ctx, X(-20), ly, X(20), ly, "#334155", 3);
    for (let m = -20; m <= 20; m += 2) {
      line(ctx, X(m), ly - (m % 10 ? 6 : 10), X(m), ly + (m % 10 ? 6 : 10), "#334155", 2);
      txt(ctx, m, X(m), ly + 26, { size: 12, align: "center", color: m ? "#475569" : "#0f172a", bold: !m });
    }
    txt(ctx, "position (m)", X(20), ly + 46, { size: 12, align: "right", color: "#94a3b8" });
    txt(ctx, "START", X(0), ly - 104, { size: 11, align: "center", bold: true, color: "#64748b" });
    line(ctx, X(0), ly - 98, X(0), ly, "#64748b", 1, [4, 4]);
    person(ctx, X(s.x), ly, "#0f172a", s.v >= 0 ? 1 : -1, s.running ? s.t : 0);
    arrow(ctx, X(0), ly - 84, X(s.x), ly - 84, "#3b82f6", 4, "displacement", "mid");
    // path history
    txt(ctx, "Path taken (time goes down) ↓", 20, 285, { size: 12, color: "#64748b", bold: true });
    ctx.beginPath();
    s.hist.forEach(([t, x], i) => { const y = 292 + Math.min(150, t * 6); i ? ctx.lineTo(X(x), y) : ctx.moveTo(X(x), y); });
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1;
    readout(ctx, 20, 16, 250, "MOTION", [
      ["Time", s.time.toFixed(1) + " s"],
      ["Position", s.x.toFixed(1) + " m"],
      ["Distance traveled", s.dist.toFixed(1) + " m", "#f59e0b"],
      ["Displacement", (s.x >= 0 ? "+" : "") + s.x.toFixed(1) + " m", "#3b82f6"]
    ]);
    panel(ctx, 560, 16, 220, 86);
    txt(ctx, "Distance: total path length", 574, 46, { size: 13, color: "#f59e0b", bold: true });
    txt(ctx, "Displacement: change in", 574, 70, { size: 13, color: "#3b82f6", bold: true });
    txt(ctx, "position (has a direction)", 574, 88, { size: 13, color: "#3b82f6", bold: true });
  }
};

// ---------- Speed and Velocity ----------
SIMS["speed-velocity"] = {
  controls: [
    { type: "slider", key: "speed", label: "Speed", min: 0, max: 20, step: 1, value: 10, unit: "m/s" },
    playBtn(), resetBtn("speed-velocity")
  ],
  init: s => { s.th = 0; s.dist = 0; s.time = 0; s.running = false; },
  preview: s => { s.th = 1; },
  step(s, dt) {
    if (!s.running) return;
    s.th += s.speed / 30 * dt; s.dist += s.speed * dt; s.time += dt;
  },
  draw(ctx, s) {
    const cx = 250, cy = 225, R = 150, sc = 5;
    bg(ctx, "#ecfdf5");
    circle(ctx, cx, cy, R + 24, "#475569"); circle(ctx, cx, cy, R - 24, "#bbf7d0");
    ctx.setLineDash([12, 10]); circle(ctx, cx, cy, R, null, "#fff", 2); ctx.setLineDash([]);
    line(ctx, cx + R - 24, cy, cx + R + 24, cy, "#fff", 4);
    txt(ctx, "START", cx + R + 30, cy + 5, { size: 12, bold: true, color: "#334155" });
    const px = cx + R * Math.cos(s.th), py = cy - R * Math.sin(s.th);
    const vx = -Math.sin(s.th), vy = -Math.cos(s.th);
    line(ctx, cx + R, cy, px, py, "#8b5cf6", 2, [5, 5]);
    ctx.save(); ctx.translate(px, py + 0); ctx.rotate(Math.atan2(vy, vx)); car(ctx, 0, 14, "#ef4444", 50); ctx.restore();
    arrow(ctx, px, py, px + vx * s.speed * 6, py + vy * s.speed * 6, "#2563eb", 4, "v");
    txt(ctx, "R = 30 m", cx, cy + 5, { size: 14, align: "center", color: "#166534", bold: true });
    const dx = R * (Math.cos(s.th) - 1) / sc, dy = R * Math.sin(s.th) / sc, disp = Math.hypot(dx, dy);
    const dir = ((Math.atan2(-vy, vx) / DEG) + 360) % 360;
    readout(ctx, 470, 16, 310, "SPEED vs VELOCITY", [
      ["Speed (scalar)", s.speed.toFixed(1) + " m/s", "#0f172a"],
      ["Velocity (vector)", `${s.speed.toFixed(1)} m/s at ${dir.toFixed(0)}°`, "#2563eb"],
      ["   vₓ", (vx * s.speed).toFixed(1) + " m/s", "#2563eb"],
      ["   vᵧ", (-vy * s.speed).toFixed(1) + " m/s", "#2563eb"]
    ]);
    readout(ctx, 470, 166, 310, `AFTER ${s.time.toFixed(1)} s`, [
      ["Distance", s.dist.toFixed(1) + " m"],
      ["Displacement", disp.toFixed(1) + " m", "#8b5cf6"],
      ["Average speed", (s.time ? s.dist / s.time : 0).toFixed(2) + " m/s"],
      ["Average velocity", (s.time ? disp / s.time : 0).toFixed(2) + " m/s", "#8b5cf6"],
      ["Laps", (s.th / (2 * Math.PI)).toFixed(2)]
    ]);
    txt(ctx, "Constant speed, but the velocity keeps changing direction!", 625, 420, { size: 12, align: "center", color: "#166534", bold: true });
  }
};

// ---------- Position-Time Graphs ----------
SIMS["position-time"] = {
  controls: [
    { type: "slider", key: "v", label: "Velocity", min: -4, max: 4, step: 0.5, value: 1.5, unit: "m/s" },
    playBtn(), resetBtn("position-time")
  ],
  init: s => { s.x = -6; s.time = 0; s.data = [[0, -6]]; s.running = false; },
  preview: s => { s.data = [[0, -6], [4, 0], [8, 0], [12, -4], [14, 2]]; s.x = 2; s.time = 14; },
  step(s, dt) {
    if (!s.running) return;
    if (s.time >= 20) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); return; }
    s.x = clamp(s.x + s.v * dt, -10, 10); s.time += dt; s.data.push([s.time, s.x]);
  },
  draw(ctx, s) {
    const X = m => 400 + m * 34, ty = 120;
    bg(ctx);
    rect(ctx, 50, ty, 700, 8, "#cbd5e1", null, 4);
    for (let m = -10; m <= 10; m += 2) txt(ctx, m, X(m), ty + 24, { size: 11, align: "center", color: "#64748b" });
    person(ctx, X(s.x), ty, "#3b82f6", s.v >= 0 ? 1 : -1, s.running && Math.abs(s.x) < 10 ? s.t : 0);
    txt(ctx, "x (m)", 760, ty + 24, { size: 11, color: "#94a3b8" });
    plot(ctx, { x: 60, y: 160, w: 560, h: 260, xMax: 20, yMin: -10, yMax: 10, xLabel: "time (s)", yLabel: "position x (m)", series: [{ data: s.data, color: "#3b82f6", width: 3 }] });
    const sl = s.data.length > 5 ? (s.data.at(-1)[1] - s.data.at(-6)[1]) / (s.data.at(-1)[0] - s.data.at(-6)[0]) : 0;
    readout(ctx, 636, 160, 150, "NOW", [["t", s.time.toFixed(1) + " s"], ["x", s.x.toFixed(1) + " m"], ["slope", sl.toFixed(1) + " m/s", "#f59e0b"]]);
    panel(ctx, 636, 300, 150, 120);
    txt(ctx, "slope = velocity", 650, 326, { size: 13, bold: true, color: "#f59e0b" });
    txt(ctx, "↗ moving forward", 650, 352, { size: 12, color: "#475569" });
    txt(ctx, "→ at rest", 650, 374, { size: 12, color: "#475569" });
    txt(ctx, "↘ moving backward", 650, 396, { size: 12, color: "#475569" });
  }
};

// ---------- Equations of Motion ----------
SIMS["equations-motion"] = {
  controls: [
    { type: "slider", key: "x0", label: "Start position x₀", min: -10, max: 20, step: 1, value: 0, unit: "m" },
    { type: "slider", key: "v0", label: "Initial velocity v₀", min: -5, max: 10, step: 1, value: 4, unit: "m/s" },
    { type: "slider", key: "a", label: "Acceleration a", min: -3, max: 3, step: 0.5, value: 1, unit: "m/s²" },
    playBtn(), resetBtn("equations-motion")
  ],
  init: s => { s.time = 0; s.running = false; },
  onChange: s => { s.time = 0; s.running = false; s.ui["btn:play"]("▶ Play"); },
  pos: (s, t) => s.x0 + s.v0 * t + 0.5 * s.a * t * t,
  step(s, dt) {
    if (!s.running) return;
    const x = SIMS["equations-motion"].pos(s, s.time + dt);
    if (s.time >= 10 || x > 105 || x < -25) { s.running = false; s.ui["btn:play"] && s.ui["btn:play"]("▶ Play"); return; }
    s.time += dt;
  },
  draw(ctx, s) {
    const E = SIMS["equations-motion"], X = m => 60 + (m + 20) * 5.8, ry = 200;
    bg(ctx, "#f0f9ff");
    rect(ctx, 0, ry, W, 50, "#475569");
    for (let m = -20; m <= 100; m += 10) { line(ctx, X(m), ry + 50, X(m), ry + 60, "#334155", 2); txt(ctx, m, X(m), ry + 76, { size: 12, align: "center", color: "#334155" }); }
    for (let x = 0; x < W; x += 40) line(ctx, x, ry + 25, x + 20, ry + 25, "#facc15", 2);
    // predicted positions each second
    for (let t = 1; t <= 10; t++) {
      const x = E.pos(s, t); if (x < -20 || x > 100) continue;
      line(ctx, X(x), ry - 30, X(x), ry, "#f59e0b", 2);
      txt(ctx, t + "s", X(x), ry - 34, { size: 11, align: "center", bold: true, color: "#b45309" });
    }
    const x = E.pos(s, s.time), v = s.v0 + s.a * s.time;
    car(ctx, X(x), ry + 22, "#3b82f6", 54, v < 0);
    arrow(ctx, X(x), ry - 50, X(x) + v * 8, ry - 50, "#16a34a", 3, "v");
    txt(ctx, "Orange flags = predicted position at each second", 400, 120, { size: 13, align: "center", color: "#b45309" });
    panel(ctx, 40, 300, 720, 130);
    const t = s.time.toFixed(1), sg = n => n < 0 ? `(${n})` : n;
    txt(ctx, "x = x₀ + v₀t + ½at²", 60, 334, { size: 20, bold: true, color: "#0f172a" });
    txt(ctx, `x = ${sg(s.x0)} + ${sg(s.v0)}(${t}) + ½(${s.a})(${t})² = ${x.toFixed(1)} m`, 60, 366, { size: 18, color: "#3b82f6", bold: true });
    txt(ctx, `v = v₀ + at = ${sg(s.v0)} + ${sg(s.a)}(${t}) = ${v.toFixed(1)} m/s`, 60, 398, { size: 18, color: "#16a34a", bold: true });
    txt(ctx, `t = ${t} s`, 740, 334, { size: 20, bold: true, align: "right", color: "#64748b" });
  }
};
