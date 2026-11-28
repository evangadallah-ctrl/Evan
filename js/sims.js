// Simulation engine + all simulations. Each sim is { controls, init, step, draw }.
// Canvas uses a fixed 800x450 logical coordinate system.
const W = 800, H = 450;

function runSim(sim, canvas, controlsEl, accent) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const state = { t: 0, accent };
  (sim.controls || []).forEach(c => { if (c.key) state[c.key] = c.value; });

  controlsEl.innerHTML = "";
  (sim.controls || []).forEach(c => {
    const wrap = document.createElement("div");
    wrap.className = "control";
    if (c.type === "slider") {
      wrap.innerHTML = `<label>${c.label}: <b></b></label><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}">`;
      const input = wrap.querySelector("input"), out = wrap.querySelector("b");
      const show = () => out.textContent = (c.format ? c.format(+input.value) : input.value) + (c.unit ? " " + c.unit : "");
      input.addEventListener("input", () => { state[c.key] = +input.value; show(); sim.onChange && sim.onChange(state, c.key); });
      show();
    } else if (c.type === "select") {
      wrap.innerHTML = `<label>${c.label}</label><select>${c.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select>`;
      const sel = wrap.querySelector("select");
      sel.value = c.value;
      sel.addEventListener("change", () => {
        state[c.key] = isNaN(+sel.value) ? sel.value : +sel.value;
        sim.onChange && sim.onChange(state, c.key);
      });
    } else if (c.type === "button") {
      wrap.className = "control control-btn";
      wrap.innerHTML = `<button class="btn btn-primary">${c.label}</button>`;
      const b = wrap.querySelector("button");
      b.addEventListener("click", () => { const r = c.action(state); if (typeof r === "string") b.textContent = r; });
    }
    controlsEl.appendChild(wrap);
  });

  sim.init && sim.init(state);
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    state.t += dt;
    sim.step && sim.step(state, dt);
    ctx.clearRect(0, 0, W, H);
    sim.draw(ctx, state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ---------- drawing helpers ----------
function txt(ctx, s, x, y, o = {}) {
  ctx.font = `${o.bold ? "bold " : ""}${o.size || 16}px system-ui, sans-serif`;
  ctx.fillStyle = o.color || "#223";
  ctx.textAlign = o.align || "left";
  ctx.textBaseline = o.base || "alphabetic";
  ctx.fillText(s, x, y);
}
function circle(ctx, x, y, r, fill, stroke) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
}
function line(ctx, x1, y1, x2, y2, color = "#333", w = 1) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(); ctx.lineWidth = 1;
}
function panel(ctx, x, y, w, h) {
  ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.strokeStyle = "#ccd";
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();
}
function legend(ctx, items, x, y, color) {
  for (const [c, label] of items) {
    circle(ctx, x + 5, y - 5, 5, c);
    txt(ctx, label, x + 15, y, { size: 13, color, bold: true });
    x += 30 + ctx.measureText(label).width;
  }
}
const rand = (a, b) => a + Math.random() * (b - a);

// ---------- simulations ----------
const SIMS = {};

// PROJECTILE MOTION
SIMS.projectile = {
  controls: [
    { type: "slider", key: "angle", label: "Angle", min: 5, max: 85, step: 1, value: 45, unit: "°" },
    { type: "slider", key: "speed", label: "Speed", min: 5, max: 30, step: 1, value: 20, unit: "m/s" },
    { type: "select", key: "g", label: "Planet", value: 9.8, options: [[9.8, "Earth (9.8)"], [1.62, "Moon (1.6)"], [3.7, "Mars (3.7)"]] },
    { type: "button", label: "🔥 Fire", action: s => {
      const a = s.angle * Math.PI / 180;
      s.balls.push({ x: 0, y: 0, vx: s.speed * Math.cos(a), vy: s.speed * Math.sin(a), trail: [], landed: false });
    } },
    { type: "button", label: "Clear", action: s => { s.balls = []; } }
  ],
  init: s => { s.balls = []; },
  step: (s, dt) => {
    const scale = s.g < 5 ? 1.5 : 7;
    for (const b of s.balls) {
      if (b.landed) continue;
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        b.vy -= s.g * h; b.x += b.vx * h; b.y += b.vy * h;
        if (b.y <= 0) { b.y = 0; b.landed = true; break; }
      }
      b.trail.push([b.x, b.y]);
      if (b.x * scale > W) b.landed = true;
    }
    s.scale = scale;
  },
  draw: (ctx, s) => {
    const gy = H - 40, ox = 50, sc = s.scale || 7;
    const sky = ctx.createLinearGradient(0, 0, 0, gy);
    sky.addColorStop(0, "#bfe3ff"); sky.addColorStop(1, "#eef8ff");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, gy);
    ctx.fillStyle = s.g === 9.8 ? "#6ab04c" : s.g < 2 ? "#bbb" : "#c46b3b"; ctx.fillRect(0, gy, W, 40);
    // distance marks
    for (let m = 0; m * sc < W; m += sc > 3 ? 10 : 50) {
      line(ctx, ox + m * sc, gy, ox + m * sc, gy + 8, "#fff");
      txt(ctx, m + "m", ox + m * sc, gy + 24, { size: 11, color: "#fff", align: "center" });
    }
    // cannon
    ctx.save(); ctx.translate(ox, gy); ctx.rotate(-s.angle * Math.PI / 180);
    ctx.fillStyle = "#444"; ctx.fillRect(0, -8, 45, 16); ctx.restore();
    circle(ctx, ox, gy, 14, "#333");
    s.balls.forEach((b, i) => {
      ctx.beginPath();
      b.trail.forEach(([x, y], j) => j ? ctx.lineTo(ox + x * sc, gy - y * sc) : ctx.moveTo(ox + x * sc, gy - y * sc));
      ctx.strokeStyle = "rgba(200,40,40,.5)"; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      circle(ctx, ox + b.x * sc, gy - b.y * sc, 7, "#d63031");
      if (b.landed) txt(ctx, b.x.toFixed(1) + " m", ox + b.x * sc, gy - 14 - (i % 3) * 14, { size: 12, align: "center", bold: true });
    });
    const a = s.angle * Math.PI / 180;
    panel(ctx, W - 230, 12, 218, 78);
    txt(ctx, `Predicted range: ${(s.speed ** 2 * Math.sin(2 * a) / s.g).toFixed(1)} m`, W - 220, 36, { size: 14 });
    txt(ctx, `Max height: ${((s.speed * Math.sin(a)) ** 2 / (2 * s.g)).toFixed(1)} m`, W - 220, 58, { size: 14 });
    txt(ctx, `Flight time: ${(2 * s.speed * Math.sin(a) / s.g).toFixed(2)} s`, W - 220, 80, { size: 14 });
  }
};

// PENDULUM
SIMS.pendulum = {
  controls: [
    { type: "slider", key: "L", label: "Length", min: 0.3, max: 2.4, step: 0.1, value: 1.5, unit: "m" },
    { type: "slider", key: "start", label: "Release angle", min: 5, max: 80, step: 1, value: 30, unit: "°" },
    { type: "slider", key: "damp", label: "Friction", min: 0, max: 0.5, step: 0.05, value: 0 },
    { type: "select", key: "g", label: "Gravity", value: 9.8, options: [[9.8, "Earth (9.8)"], [1.62, "Moon (1.6)"], [24.8, "Jupiter (24.8)"]] },
    { type: "button", label: "↺ Release", action: s => SIMS.pendulum.init(s) }
  ],
  init: s => { s.th = s.start * Math.PI / 180; s.w = 0; s.swings = 0; s.timer = 0; s.lastSign = 0; s.measured = null; s.trail = []; },
  onChange: (s, k) => { if (k === "start" || k === "L" || k === "g") SIMS.pendulum.init(s); },
  step: (s, dt) => {
    const n = 10, h = dt / n;
    for (let i = 0; i < n; i++) {
      s.w += (-(s.g / s.L) * Math.sin(s.th) - s.damp * s.w) * h;
      s.th += s.w * h;
    }
    s.timer += dt;
    const sign = Math.sign(s.w);
    if (s.lastSign > 0 && sign < 0) { s.swings++; if (s.swings >= 1) { s.measured = s.timer; s.timer = 0; } }
    s.lastSign = sign;
  },
  draw: (ctx, s) => {
    const px = 300, py = 40, sc = 160;
    ctx.fillStyle = "#f5f7fb"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#555"; ctx.fillRect(px - 60, py - 10, 120, 10);
    const bx = px + Math.sin(s.th) * s.L * sc, by = py + Math.cos(s.th) * s.L * sc;
    s.trail.push([bx, by]); if (s.trail.length > 60) s.trail.shift();
    s.trail.forEach(([x, y], i) => circle(ctx, x, y, 2, `rgba(47,125,225,${i / 60})`));
    ctx.setLineDash([3, 5]); line(ctx, px, py, px, py + s.L * sc + 20, "#aaa"); ctx.setLineDash([]);
    line(ctx, px, py, bx, by, "#333", 2);
    circle(ctx, bx, by, 18, "#2f7de1", "#1b4f91");
    panel(ctx, 560, 20, 220, 120);
    txt(ctx, "Period", 575, 46, { bold: true });
    txt(ctx, `Formula: ${(2 * Math.PI * Math.sqrt(s.L / s.g)).toFixed(2)} s`, 575, 72, { size: 14 });
    txt(ctx, `Measured: ${s.measured ? s.measured.toFixed(2) + " s" : "…"}`, 575, 96, { size: 14 });
    txt(ctx, `Angle: ${(s.th * 180 / Math.PI).toFixed(0)}°`, 575, 120, { size: 14 });
    txt(ctx, "T = 2π √(L / g)", 575, 180, { size: 20, color: "#2f7de1", bold: true });
  }
};

// OHM'S LAW
SIMS["ohms-law"] = {
  controls: [
    { type: "slider", key: "V", label: "Voltage (V)", min: 0, max: 9, step: 0.1, value: 4.5, unit: "V" },
    { type: "slider", key: "R", label: "Resistance (R)", min: 10, max: 1000, step: 10, value: 500, unit: "Ω" }
  ],
  init: s => { s.phase = 0; },
  step: (s, dt) => { s.phase += (s.V / s.R) * 4000 * dt; },
  draw: (ctx, s) => {
    const I = s.V / s.R * 1000; // mA
    ctx.fillStyle = "#fbfbfe"; ctx.fillRect(0, 0, W, H);
    // equation, letter size scales with value
    const vs = 30 + s.V * 6, is = 20 + 22 * Math.log10(1 + I), rs = 30 + s.R / 1000 * 50;
    txt(ctx, "V", 220, 120, { size: vs, bold: true, color: "#2f7de1", align: "center" });
    txt(ctx, "=", 300, 120, { size: 50, align: "center" });
    txt(ctx, "I", 380, 120, { size: is, bold: true, color: "#d63031", align: "center" });
    txt(ctx, "×", 450, 120, { size: 50, align: "center" });
    txt(ctx, "R", 530, 120, { size: rs, bold: true, color: "#27ae60", align: "center" });
    txt(ctx, `Current I = ${I.toFixed(1)} mA`, 620, 70, { size: 16, bold: true, color: "#d63031" });
    // circuit
    const x1 = 180, y1 = 200, x2 = 620, y2 = 400;
    ctx.strokeStyle = "#555"; ctx.lineWidth = 4; ctx.strokeRect(x1, y1, x2 - x1, y2 - y1); ctx.lineWidth = 1;
    // electrons moving
    const per = 2 * ((x2 - x1) + (y2 - y1));
    for (let d = 0; d < per; d += 40) {
      let p = (d + s.phase) % per, x, y;
      if (p < x2 - x1) { x = x1 + p; y = y1; }
      else if ((p -= x2 - x1) < y2 - y1) { x = x2; y = y1 + p; }
      else if ((p -= y2 - y1) < x2 - x1) { x = x2 - p; y = y2; }
      else { p -= x2 - x1; x = x1; y = y2 - p; }
      circle(ctx, x, y, 4, "#2f7de1");
    }
    // battery
    ctx.fillStyle = "#fbfbfe"; ctx.fillRect(330, y2 - 20, 140, 40);
    ctx.fillStyle = "#333"; ctx.fillRect(340, y2 - 18, 120, 36);
    ctx.fillStyle = "#e1b12c"; ctx.fillRect(340, y2 - 18, 120 * s.V / 9, 36);
    txt(ctx, `${s.V.toFixed(1)} V`, 400, y2 + 6, { size: 14, color: "#fff", align: "center", bold: true });
    // resistor zigzag
    ctx.fillStyle = "#fbfbfe"; ctx.fillRect(330, y1 - 20, 140, 40);
    ctx.beginPath(); ctx.moveTo(330, y1);
    const z = 6 + s.R / 1000 * 10;
    for (let i = 0; i <= z; i++) ctx.lineTo(330 + 140 * i / z, y1 + (i % 2 ? -15 : 15) * (i === z ? 0 : 1));
    ctx.lineTo(470, y1); ctx.strokeStyle = "#27ae60"; ctx.lineWidth = 4; ctx.stroke(); ctx.lineWidth = 1;
    // bulb
    const glow = Math.min(1, I / 90);
    const gr = ctx.createRadialGradient(x2, 300, 5, x2, 300, 80);
    gr.addColorStop(0, `rgba(255,230,80,${glow})`); gr.addColorStop(1, "rgba(255,230,80,0)");
    ctx.fillStyle = gr; ctx.fillRect(x2 - 80, 220, 160, 160);
    circle(ctx, x2, 300, 22, `rgba(255,${220 + 35 * glow | 0},${120 * (1 - glow) + 60 | 0},${0.3 + 0.7 * glow})`, "#555");
  }
};

// WAVES ON A STRING
SIMS.waves = {
  controls: [
    { type: "select", key: "mode", label: "Mode", value: "osc", options: [["osc", "Oscillate"], ["pulse", "Pulse"]] },
    { type: "slider", key: "A", label: "Amplitude", min: 0, max: 100, step: 5, value: 50, unit: "px" },
    { type: "slider", key: "f", label: "Frequency", min: 0.2, max: 3, step: 0.1, value: 1, unit: "Hz" },
    { type: "slider", key: "damp", label: "Damping", min: 0, max: 10, step: 1, value: 2 },
    { type: "button", label: "〰 Send pulse", action: s => { s.pulses.push({ t0: s.t, A: s.A }); } },
    { type: "button", label: "Restart", action: s => { s.pulses = []; s.t0 = s.t; } }
  ],
  init: s => { s.pulses = []; s.t0 = 0; },
  draw: (ctx, s) => {
    const v = 200, x0 = 60, len = 700, mid = 220;
    ctx.fillStyle = "#f7fbff"; ctx.fillRect(0, 0, W, H);
    for (let y = 60; y <= 380; y += 40) line(ctx, x0, y, x0 + len, y, "#e3ebf5");
    ctx.beginPath();
    let lead = 0;
    for (let i = 0; i <= 140; i++) {
      const x = i * len / 140;
      const decay = Math.exp(-s.damp * 0.0006 * x);
      let y = 0;
      if (s.mode === "osc") {
        const tt = s.t - s.t0 - x / v;
        if (tt > 0) y += s.A * decay * Math.sin(2 * Math.PI * s.f * tt);
        if (i === 0) lead = y;
      }
      for (const p of s.pulses) {
        const c = v * (s.t - p.t0);
        y += p.A * decay * Math.exp(-(((x - c) / 30) ** 2));
      }
      i ? ctx.lineTo(x0 + x, mid - y) : ctx.moveTo(x0 + x, mid - y);
    }
    ctx.strokeStyle = "#e74c3c"; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1;
    for (let i = 0; i <= 140; i += 10) circle(ctx, x0 + i * len / 140, mid, 2, "#aaa");
    // wrench/oscillator
    ctx.fillStyle = "#555"; ctx.fillRect(20, mid - lead - 10, 40, 20);
    line(ctx, 40, mid + 120, 40, mid - lead, "#555", 4);
    if (s.mode === "osc") {
      const wl = v / s.f;
      panel(ctx, 520, 330, 260, 90);
      txt(ctx, `Wavelength: ${(wl / 100).toFixed(2)} m`, 535, 356, { size: 14 });
      txt(ctx, `Speed: 2.00 m/s`, 535, 380, { size: 14 });
      txt(ctx, `Period: ${(1 / s.f).toFixed(2)} s`, 535, 404, { size: 14 });
      if (s.t - s.t0 > len / v) {
        ctx.setLineDash([4, 4]);
        line(ctx, x0 + 200, mid + 110, x0 + 200 + wl, mid + 110, "#2f7de1", 2);
        ctx.setLineDash([]);
        txt(ctx, "λ", x0 + 200 + wl / 2, mid + 132, { size: 18, color: "#2f7de1", align: "center", bold: true });
      }
    } else {
      txt(ctx, "Press \"Send pulse\" to make a wave pulse", 400, 400, { size: 15, align: "center", color: "#667" });
    }
  }
};

// GAS PARTICLES
SIMS.gas = {
  controls: [
    { type: "slider", key: "N", label: "Particles", min: 10, max: 200, step: 10, value: 60 },
    { type: "slider", key: "T", label: "Temperature", min: 50, max: 1000, step: 10, value: 300, unit: "K" },
    { type: "slider", key: "width", label: "Container width", min: 200, max: 520, step: 10, value: 480, unit: "px" }
  ],
  init: s => { s.ps = []; s.impulse = 0; s.P = 0; s.win = 0; SIMS.gas.sync(s); },
  sync: s => {
    while (s.ps.length < s.N) {
      const a = rand(0, 6.283), v = Math.sqrt(s.T) * rand(5, 9);
      s.ps.push({ x: rand(60, 60 + s.width - 20), y: rand(60, 380), vx: v * Math.cos(a), vy: v * Math.sin(a) });
    }
    s.ps.length = s.N;
  },
  onChange: (s, k) => {
    if (k === "N") SIMS.gas.sync(s);
    if (k === "T") {
      const avg = Math.sqrt(s.ps.reduce((m, p) => m + p.vx ** 2 + p.vy ** 2, 0) / s.ps.length);
      const target = Math.sqrt(s.T) * 7.2, f = target / (avg || 1);
      s.ps.forEach(p => { p.vx *= f; p.vy *= f; });
    }
  },
  step: (s, dt) => {
    const L = 50, R = 50 + s.width, T = 50, B = 400;
    for (const p of s.ps) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.x < L + 4) { p.x = L + 4; p.vx = Math.abs(p.vx); s.impulse += 2 * p.vx; }
      if (p.x > R - 4) { p.x = R - 4; s.impulse += 2 * Math.abs(p.vx); p.vx = -Math.abs(p.vx); }
      if (p.y < T + 4) { p.y = T + 4; p.vy = Math.abs(p.vy); s.impulse += 2 * p.vy; }
      if (p.y > B - 4) { p.y = B - 4; s.impulse += 2 * Math.abs(p.vy); p.vy = -Math.abs(p.vy); }
    }
    s.win += dt;
    if (s.win > 0.5) {
      const perim = 2 * (s.width + 350);
      s.P = s.P * 0.6 + 0.4 * (s.impulse / s.win / perim) * 0.9;
      s.impulse = 0; s.win = 0;
    }
  },
  draw: (ctx, s) => {
    ctx.fillStyle = "#fafafa"; ctx.fillRect(0, 0, W, H);
    const heat = (s.T - 50) / 950;
    ctx.fillStyle = `rgb(${200 + 55 * heat | 0},${200 - 60 * heat | 0},${255 - 200 * heat | 0})`;
    ctx.fillRect(50, 405, s.width, 20);
    txt(ctx, heat > 0.4 ? "🔥 heating" : heat < 0.2 ? "❄️ cold" : "", 50 + s.width / 2, 442, { size: 13, align: "center" });
    ctx.strokeStyle = "#333"; ctx.lineWidth = 3; ctx.strokeRect(50, 50, s.width, 350); ctx.lineWidth = 1;
    for (const p of s.ps) {
      const sp = Math.hypot(p.vx, p.vy) / (Math.sqrt(1000) * 9);
      circle(ctx, p.x, p.y, 4, `hsl(${240 - 240 * Math.min(1, sp)},80%,50%)`);
    }
    panel(ctx, 600, 50, 185, 150);
    txt(ctx, "Pressure", 615, 78, { bold: true });
    txt(ctx, `${s.P.toFixed(1)} kPa`, 615, 104, { size: 22, color: "#8e44ad", bold: true });
    txt(ctx, "Temperature", 615, 138, { bold: true });
    txt(ctx, `${s.T} K (${s.T - 273} °C)`, 615, 162, { size: 15 });
    txt(ctx, `${s.N} particles`, 615, 188, { size: 13, color: "#667" });
    // thermometer
    ctx.fillStyle = "#ddd"; ctx.fillRect(680, 230, 16, 150); circle(ctx, 688, 390, 14, "#e74c3c");
    ctx.fillStyle = "#e74c3c"; ctx.fillRect(683, 380 - 145 * heat, 10, 145 * heat + 5);
    txt(ctx, "blue = slow · red = fast", 600, 440, { size: 12, color: "#667" });
  }
};

// pH SCALE
SIMS["ph-scale"] = {
  controls: [
    { type: "select", key: "liquid", label: "Liquid", value: "lemon", options: [
      ["battery", "Battery acid (pH 1)"], ["lemon", "Lemon juice (pH 2)"], ["soda", "Soda (pH 2.5)"], ["coffee", "Coffee (pH 5)"],
      ["milk", "Milk (pH 6.5)"], ["water", "Pure water (pH 7)"], ["blood", "Blood (pH 7.4)"], ["soap", "Hand soap (pH 10)"],
      ["bleach", "Bleach (pH 12.5)"], ["drain", "Drain cleaner (pH 13.5)"]] },
    { type: "slider", key: "water", label: "Water added", min: 0, max: 0.99, step: 0.01, value: 0, format: v => Math.round(v * 100), unit: "%" }
  ],
  base: { battery: 1, lemon: 2, soda: 2.5, coffee: 5, milk: 6.5, water: 7, blood: 7.4, soap: 10, bleach: 12.5, drain: 13.5 },
  color: ph => `hsl(${Math.max(0, Math.min(14, ph)) / 14 * 280},75%,55%)`,
  pH: s => {
    const p0 = SIMS["ph-scale"].base[s.liquid], d = 1 - s.water;
    if (p0 < 7) return -Math.log10(10 ** -p0 * d + 1e-7 * (1 - d));
    if (p0 > 7) return 14 + Math.log10(10 ** -(14 - p0) * d + 1e-7 * (1 - d));
    return 7;
  },
  draw: (ctx, s) => {
    const S = SIMS["ph-scale"], ph = S.pH(s);
    ctx.fillStyle = "#fbfbfe"; ctx.fillRect(0, 0, W, H);
    // beaker
    const bx = 120, by = 90, bw = 200, bh = 300, fill = 0.35 + s.water * 0.6;
    ctx.fillStyle = S.color(ph); ctx.globalAlpha = 0.8;
    ctx.fillRect(bx, by + bh * (1 - fill), bw, bh * fill); ctx.globalAlpha = 1;
    ctx.strokeStyle = "#333"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx - 10, by); ctx.lineTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw + 10, by); ctx.stroke(); ctx.lineWidth = 1;
    // probe
    line(ctx, bx + bw - 40, 40, bx + bw - 40, by + bh - 30, "#555", 6);
    panel(ctx, bx + bw - 90, 20, 100, 44);
    txt(ctx, `pH ${ph.toFixed(2)}`, bx + bw - 40, 50, { size: 18, bold: true, align: "center" });
    // scale bar
    const sx = 420, sy = 60, sh = 330;
    for (let i = 0; i < sh; i++) { ctx.fillStyle = S.color(i / sh * 14); ctx.fillRect(sx, sy + i, 50, 1); }
    ctx.strokeStyle = "#333"; ctx.strokeRect(sx, sy, 50, sh);
    for (let p = 0; p <= 14; p += 1) txt(ctx, p, sx - 10, sy + p / 14 * sh + 5, { size: 12, align: "right" });
    const my = sy + ph / 14 * sh;
    ctx.fillStyle = "#222"; ctx.beginPath(); ctx.moveTo(sx + 55, my); ctx.lineTo(sx + 75, my - 10); ctx.lineTo(sx + 75, my + 10); ctx.fill();
    txt(ctx, "ACIDIC", sx + 25, sy - 10, { size: 13, bold: true, align: "center", color: "#c0392b" });
    txt(ctx, "BASIC", sx + 25, sy + sh + 22, { size: 13, bold: true, align: "center", color: "#6c3483" });
    const kind = ph < 6.95 ? "Acidic" : ph > 7.05 ? "Basic" : "Neutral";
    panel(ctx, 540, 120, 240, 140);
    txt(ctx, kind, 555, 152, { size: 24, bold: true, color: S.color(ph) });
    txt(ctx, `[H⁺] = ${(10 ** -ph).toExponential(1)} mol/L`, 555, 186, { size: 14 });
    txt(ctx, `[OH⁻] = ${(10 ** -(14 - ph)).toExponential(1)} mol/L`, 555, 210, { size: 14 });
    txt(ctx, "Adding water moves pH toward 7", 555, 244, { size: 12, color: "#667" });
  }
};

// BUILD AN ATOM
SIMS.atom = {
  controls: [
    { type: "slider", key: "p", label: "Protons", min: 0, max: 10, step: 1, value: 3 },
    { type: "slider", key: "n", label: "Neutrons", min: 0, max: 12, step: 1, value: 4 },
    { type: "slider", key: "e", label: "Electrons", min: 0, max: 10, step: 1, value: 3 }
  ],
  els: [["", "—"], ["H", "Hydrogen"], ["He", "Helium"], ["Li", "Lithium"], ["Be", "Beryllium"], ["B", "Boron"], ["C", "Carbon"], ["N", "Nitrogen"], ["O", "Oxygen"], ["F", "Fluorine"], ["Ne", "Neon"]],
  draw: (ctx, s) => {
    const cx = 280, cy = 225;
    ctx.fillStyle = "#0f1730"; ctx.fillRect(0, 0, W, H);
    [70, 140].forEach(r => { ctx.setLineDash([5, 6]); circle(ctx, cx, cy, r, null, "#4a5a8a"); ctx.setLineDash([]); });
    // nucleus
    const parts = [];
    for (let pp = s.p, nn = s.n; pp || nn;) { if (pp) { parts.push(1); pp--; } if (nn) { parts.push(0); nn--; } }
    parts.forEach((isP, i) => {
      const a = i * 2.4, r = 5 * Math.sqrt(i);
      circle(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), 8, isP ? "#e74c3c" : "#95a5a6", "#222");
    });
    // electrons
    for (let i = 0; i < s.e; i++) {
      const shell = i < 2 ? 0 : 1, idx = shell ? i - 2 : i, cnt = shell ? s.e - 2 : Math.min(2, s.e);
      const r = shell ? 140 : 70, a = idx / cnt * 6.283 + s.t * (shell ? 0.4 : 0.7);
      circle(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), 7, "#3498db", "#fff");
    }
    const el = SIMS.atom.els[s.p], charge = s.p - s.e, mass = s.p + s.n;
    panel(ctx, 500, 40, 280, 370);
    ctx.fillStyle = "#fff8e1"; ctx.fillRect(560, 60, 160, 150); ctx.strokeStyle = "#333"; ctx.strokeRect(560, 60, 160, 150);
    txt(ctx, s.p || "", 572, 84, { size: 16 });
    txt(ctx, el[0] || "?", 640, 160, { size: 64, bold: true, align: "center" });
    txt(ctx, el[1], 640, 196, { size: 16, align: "center" });
    txt(ctx, `Mass number: ${mass}`, 520, 250, { size: 16 });
    txt(ctx, `Net charge: ${charge > 0 ? "+" : ""}${charge}`, 520, 280, { size: 16, color: charge ? "#d35400" : "#223" });
    txt(ctx, charge === 0 ? "Neutral atom" : charge > 0 ? "Positive ion (cation)" : "Negative ion (anion)", 520, 310, { size: 15, bold: true });
    if (s.p) txt(ctx, `Isotope: ${el[1]}-${mass}`, 520, 340, { size: 15 });
    if (s.e > 10) txt(ctx, "Outer shell full!", 520, 370, { size: 13 });
    legend(ctx, [["#e74c3c", "proton"], ["#95a5a6", "neutron"], ["#3498db", "electron"]], 30, 430, "#ccd");
  }
};

// GRAPHING LINES
SIMS["graphing-lines"] = {
  controls: [
    { type: "slider", key: "m", label: "Slope (m)", min: -5, max: 5, step: 0.5, value: 1 },
    { type: "slider", key: "b", label: "y-intercept (b)", min: -8, max: 8, step: 1, value: 2 }
  ],
  draw: (ctx, s) => {
    const ox = 250, oy = 225, u = 20;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    for (let i = -10; i <= 10; i++) {
      line(ctx, ox + i * u, oy - 10 * u, ox + i * u, oy + 10 * u, i ? "#e6e6ee" : "#333", i ? 1 : 2);
      line(ctx, ox - 10 * u, oy + i * u, ox + 10 * u, oy + i * u, i ? "#e6e6ee" : "#333", i ? 1 : 2);
      if (i && i % 2 === 0) { txt(ctx, i, ox + i * u, oy + 16, { size: 10, align: "center", color: "#888" }); txt(ctx, -i, ox - 6, oy + i * u + 4, { size: 10, align: "right", color: "#888" }); }
    }
    ctx.save(); ctx.beginPath(); ctx.rect(ox - 10 * u, oy - 10 * u, 20 * u, 20 * u); ctx.clip();
    line(ctx, ox - 10 * u, oy - (s.m * -10 + s.b) * u, ox + 10 * u, oy - (s.m * 10 + s.b) * u, "#e67e22", 3);
    // rise/run triangle from intercept
    line(ctx, ox, oy - s.b * u, ox + u, oy - s.b * u, "#27ae60", 2);
    line(ctx, ox + u, oy - s.b * u, ox + u, oy - (s.b + s.m) * u, "#8e44ad", 2);
    ctx.restore();
    circle(ctx, ox, oy - s.b * u, 6, "#2f7de1");
    const fmt = v => (v % 1 ? v.toFixed(1) : v);
    const eq = `y = ${s.m === 0 ? "" : (s.m === 1 ? "" : s.m === -1 ? "-" : fmt(s.m)) + "x"}${s.m === 0 ? fmt(s.b) : s.b > 0 ? " + " + s.b : s.b < 0 ? " − " + -s.b : ""}`;
    panel(ctx, 500, 40, 280, 230);
    txt(ctx, eq, 640, 90, { size: 30, bold: true, align: "center", color: "#e67e22" });
    txt(ctx, `slope = rise / run = ${fmt(s.m)} / 1`, 515, 135, { size: 15 });
    txt(ctx, "— run", 515, 165, { size: 14, color: "#27ae60", bold: true });
    txt(ctx, "— rise", 590, 165, { size: 14, color: "#8e44ad", bold: true });
    txt(ctx, `y-intercept: (0, ${s.b})`, 515, 200, { size: 15, color: "#2f7de1" });
    const xi = s.m ? -s.b / s.m : null;
    txt(ctx, `x-intercept: ${xi === null ? (s.b ? "none" : "every x") : "(" + fmt(Math.round(xi * 100) / 100) + ", 0)"}`, 515, 230, { size: 15 });
    txt(ctx, s.m > 0 ? "Line goes UP ↗" : s.m < 0 ? "Line goes DOWN ↘" : "Horizontal line →", 515, 258, { size: 13, color: "#667" });
  }
};

// FRACTIONS
SIMS.fractions = {
  controls: [
    { type: "slider", key: "num", label: "Numerator", min: 0, max: 12, step: 1, value: 3 },
    { type: "slider", key: "den", label: "Denominator", min: 1, max: 12, step: 1, value: 4 },
    { type: "select", key: "shape", label: "Shape", value: "pie", options: [["pie", "🍕 Pie"], ["bar", "🍫 Bar"]] }
  ],
  draw: (ctx, s) => {
    ctx.fillStyle = "#fffaf3"; ctx.fillRect(0, 0, W, H);
    const wholes = Math.max(1, Math.ceil(s.num / s.den));
    let left = s.num;
    for (let w = 0; w < wholes; w++) {
      const filled = Math.min(s.den, left); left -= filled;
      if (s.shape === "pie") {
        const cx = 110 + w * 170, cy = 180, r = 75;
        for (let i = 0; i < s.den; i++) {
          ctx.beginPath(); ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, -Math.PI / 2 + i / s.den * 6.283, -Math.PI / 2 + (i + 1) / s.den * 6.283);
          ctx.closePath(); ctx.fillStyle = i < filled ? "#e67e22" : "#fff"; ctx.fill(); ctx.strokeStyle = "#333"; ctx.stroke();
        }
      } else {
        const x = 40, y = 70 + w * 70, bw = 460;
        for (let i = 0; i < s.den; i++) {
          ctx.fillStyle = i < filled ? "#8d5524" : "#fff";
          ctx.fillRect(x + i * bw / s.den, y, bw / s.den, 50); ctx.strokeStyle = "#333"; ctx.strokeRect(x + i * bw / s.den, y, bw / s.den, 50);
        }
      }
    }
    panel(ctx, 560, 300, 220, 130);
    txt(ctx, s.num, 620, 345, { size: 34, bold: true, align: "center" });
    line(ctx, 595, 357, 645, 357, "#333", 3);
    txt(ctx, s.den, 620, 392, { size: 34, bold: true, align: "center" });
    txt(ctx, `= ${(s.num / s.den).toFixed(3).replace(/\.?0+$/, "")}`, 660, 365, { size: 18 });
    txt(ctx, s.num === s.den ? "equals 1 whole" : s.num > s.den ? "greater than 1" : "less than 1", 660, 395, { size: 13, color: "#667" });
    txt(ctx, `Equivalent: ${s.num * 2}/${s.den * 2} = ${s.num * 3}/${s.den * 3}`, 40, 420, { size: 16, color: "#e67e22", bold: true });
  }
};

// UNIT CIRCLE
SIMS["unit-circle"] = {
  controls: [
    { type: "slider", key: "deg", label: "Angle θ", min: 0, max: 360, step: 1, value: 30, unit: "°" },
    { type: "button", label: "▶ Spin", action: s => { s.spin = !s.spin; return s.spin ? "⏸ Pause" : "▶ Spin"; } }
  ],
  init: s => { s.spin = false; },
  step: (s, dt) => {
    if (s.spin) {
      s.deg = (s.deg + 40 * dt) % 360;
      const el = document.querySelector("#controls input[type=range]");
      el.value = s.deg; el.dispatchEvent(new Event("input"));
    }
  },
  draw: (ctx, s) => {
    const cx = 170, cy = 225, r = 130, th = s.deg * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    line(ctx, cx - 160, cy, cx + 160, cy, "#999"); line(ctx, cx, cy - 160, cx, cy + 160, "#999");
    circle(ctx, cx, cy, r, null, "#333");
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 30, 0, -th, true); ctx.fillStyle = "rgba(230,126,34,.25)"; ctx.fill();
    const px = cx + r * c, py = cy - r * sn;
    line(ctx, cx, cy, px, py, "#333", 2);
    line(ctx, cx, cy, px, cy, "#2f7de1", 4);
    line(ctx, px, cy, px, py, "#d63031", 4);
    circle(ctx, px, py, 7, "#e67e22");
    // sine graph
    const gx = 360, gw = 400;
    line(ctx, gx, cy, gx + gw, cy, "#999"); line(ctx, gx, cy - r, gx, cy + r, "#999");
    [90, 180, 270, 360].forEach(d => txt(ctx, d + "°", gx + d / 360 * gw, cy + 18, { size: 11, align: "center", color: "#888" }));
    ctx.beginPath();
    for (let d = 0; d <= 360; d += 2) { const x = gx + d / 360 * gw, y = cy - r * Math.sin(d * Math.PI / 180); d ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = "rgba(214,48,49,.25)"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    for (let d = 0; d <= s.deg; d += 1) { const x = gx + d / 360 * gw, y = cy - r * Math.sin(d * Math.PI / 180); d ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = "#d63031"; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]); line(ctx, px, py, gx + s.deg / 360 * gw, py, "#e67e22"); ctx.setLineDash([]);
    circle(ctx, gx + s.deg / 360 * gw, py, 6, "#d63031");
    txt(ctx, `θ = ${Math.round(s.deg)}° = ${(th / Math.PI).toFixed(2)}π rad`, 20, 30, { size: 16, bold: true });
    txt(ctx, `cos θ = ${c.toFixed(3)}`, 20, 420, { size: 16, color: "#2f7de1", bold: true });
    txt(ctx, `sin θ = ${sn.toFixed(3)}`, 180, 420, { size: 16, color: "#d63031", bold: true });
    txt(ctx, `tan θ = ${Math.abs(c) < 1e-3 ? "undefined" : (sn / c).toFixed(3)}`, 340, 420, { size: 16, bold: true });
    txt(ctx, "y = sin θ", gx + gw - 60, 60, { size: 15, color: "#d63031" });
  }
};

// POPULATION GROWTH
SIMS.population = {
  controls: [
    { type: "select", key: "model", label: "Model", value: "logistic", options: [["logistic", "Logistic (limited food)"], ["exp", "Exponential (unlimited)"]] },
    { type: "slider", key: "r", label: "Birth rate", min: 0.1, max: 1, step: 0.05, value: 0.4 },
    { type: "slider", key: "K", label: "Carrying capacity", min: 50, max: 500, step: 10, value: 300 },
    { type: "button", label: "↺ Restart", action: s => SIMS.population.init(s) }
  ],
  init: s => { s.P = 10; s.time = 0; s.hist = [[0, 10]]; },
  onChange: s => SIMS.population.init(s),
  step: (s, dt) => {
    if (s.time >= 30) return;
    const h = dt * 1.5;
    s.P += (s.model === "exp" ? s.r * s.P : s.r * s.P * (1 - s.P / s.K)) * h;
    s.time += h; s.hist.push([s.time, s.P]);
  },
  draw: (ctx, s) => {
    const gx = 70, gy = 390, gw = 460, gh = 340, maxP = 600;
    ctx.fillStyle = "#f6fbf6"; ctx.fillRect(0, 0, W, H);
    line(ctx, gx, gy, gx + gw, gy, "#333", 2); line(ctx, gx, gy, gx, gy - gh, "#333", 2);
    for (let p = 100; p <= maxP; p += 100) { line(ctx, gx, gy - p / maxP * gh, gx + gw, gy - p / maxP * gh, "#e2ece2"); txt(ctx, p, gx - 8, gy - p / maxP * gh + 4, { size: 11, align: "right" }); }
    for (let t = 5; t <= 30; t += 5) txt(ctx, t, gx + t / 30 * gw, gy + 18, { size: 11, align: "center" });
    txt(ctx, "Time (generations)", gx + gw / 2, gy + 40, { size: 13, align: "center" });
    if (s.model === "logistic") {
      ctx.setLineDash([6, 6]); line(ctx, gx, gy - s.K / maxP * gh, gx + gw, gy - s.K / maxP * gh, "#c0392b", 2); ctx.setLineDash([]);
      txt(ctx, "carrying capacity K", gx + gw - 4, gy - s.K / maxP * gh - 6, { size: 12, align: "right", color: "#c0392b" });
    }
    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy - gh, gw, gh); ctx.clip();
    ctx.beginPath();
    s.hist.forEach(([t, p], i) => { const x = gx + t / 30 * gw, y = gy - p / maxP * gh; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
    ctx.strokeStyle = "#27ae60"; ctx.lineWidth = 3; ctx.stroke(); ctx.lineWidth = 1; ctx.restore();
    // rabbits
    panel(ctx, 560, 40, 225, 370);
    txt(ctx, `Population: ${Math.round(s.P)}`, 575, 70, { size: 18, bold: true, color: "#27ae60" });
    txt(ctx, `Generation: ${s.time.toFixed(1)}`, 575, 94, { size: 14 });
    const shown = Math.min(120, Math.round(s.P / 5));
    ctx.font = "16px system-ui"; ctx.textAlign = "left";
    for (let i = 0; i < shown; i++) ctx.fillText("🐇", 575 + (i % 10) * 20, 125 + Math.floor(i / 10) * 22);
    txt(ctx, "each 🐇 = 5 rabbits", 575, 400, { size: 12, color: "#667" });
  }
};

// MOON PHASES
SIMS["moon-phases"] = {
  controls: [
    { type: "slider", key: "speed", label: "Orbit speed", min: 0, max: 3, step: 0.1, value: 1 },
    { type: "button", label: "⏸ Pause", action: s => { s.paused = !s.paused; return s.paused ? "▶ Play" : "⏸ Pause"; } },
    { type: "button", label: "Next phase →", action: s => { s.th = (Math.floor(s.th / (Math.PI / 4) + 0.5) + 1) * Math.PI / 4 % (2 * Math.PI); } }
  ],
  init: s => { s.th = 0.3; s.paused = false; },
  step: (s, dt) => { if (!s.paused) s.th = (s.th + 0.35 * s.speed * dt) % (2 * Math.PI); },
  names: ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Third Quarter", "Waning Crescent"],
  phase: (ctx, cx, cy, r, th) => {
    circle(ctx, cx, cy, r, "#2d3142");
    const k = Math.cos(th), litRight = Math.sin(th) > 0;
    ctx.beginPath();
    if (litRight) {
      ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
      ctx.ellipse(cx, cy, r * Math.abs(k), r, 0, Math.PI / 2, k > 0 ? -Math.PI / 2 : 3 * Math.PI / 2, k > 0);
    } else {
      ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, true);
      ctx.ellipse(cx, cy, r * Math.abs(k), r, 0, Math.PI / 2, k > 0 ? 3 * Math.PI / 2 : -Math.PI / 2, k <= 0);
    }
    ctx.fillStyle = "#f5f0d6"; ctx.fill();
  },
  draw: (ctx, s) => {
    const M = SIMS["moon-phases"];
    ctx.fillStyle = "#0b1026"; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 60; i++) circle(ctx, (i * 137) % W, (i * 89) % H, 1, "rgba(255,255,255,.5)");
    // sunlight arrows from left
    for (let y = 40; y < 420; y += 45) { line(ctx, 10, y, 60, y, "#f9ca24", 2); txt(ctx, "▶", 58, y + 5, { size: 12, color: "#f9ca24" }); }
    txt(ctx, "Sunlight", 12, 25, { size: 13, color: "#f9ca24", bold: true });
    const ex = 260, ey = 225, R = 150;
    ctx.setLineDash([4, 6]); circle(ctx, ex, ey, R, null, "#556"); ctx.setLineDash([]);
    // earth: lit on left
    circle(ctx, ex, ey, 30, "#1e3799");
    ctx.beginPath(); ctx.arc(ex, ey, 30, Math.PI / 2, 3 * Math.PI / 2); ctx.fillStyle = "#4a90e2"; ctx.fill();
    txt(ctx, "Earth", ex, ey + 50, { size: 12, color: "#ccd", align: "center" });
    // moon (counter-clockwise, starting toward the sun)
    const mx = ex - R * Math.cos(s.th), my = ey + R * Math.sin(s.th);
    circle(ctx, mx, my, 16, "#2d3142");
    ctx.beginPath(); ctx.arc(mx, my, 16, Math.PI / 2, 3 * Math.PI / 2); ctx.fillStyle = "#f5f0d6"; ctx.fill();
    line(ctx, ex, ey, mx, my, "rgba(255,255,255,.2)");
    txt(ctx, "View from above (North Pole)", ex, 440, { size: 12, color: "#99a", align: "center" });
    // view from Earth
    panel(ctx, 500, 40, 280, 370);
    ctx.fillStyle = "#0b1026"; ctx.fillRect(520, 60, 240, 240);
    M.phase(ctx, 640, 180, 90, s.th);
    const idx = Math.floor(((s.th + Math.PI / 8) % (2 * Math.PI)) / (Math.PI / 4));
    txt(ctx, "What we see from Earth", 640, 325, { size: 13, align: "center", color: "#667" });
    txt(ctx, M.names[idx], 640, 358, { size: 22, bold: true, align: "center" });
    txt(ctx, `${Math.round((1 - Math.cos(s.th)) / 2 * 100)}% illuminated · day ${(s.th / (2 * Math.PI) * 29.5).toFixed(1)}`, 640, 388, { size: 13, align: "center" });
  }
};

// GREENHOUSE EFFECT
SIMS.greenhouse = {
  controls: [
    { type: "slider", key: "gas", label: "Greenhouse gases", min: 0, max: 100, step: 1, value: 33, unit: "%" },
    { type: "button", label: "Preset: pre-industrial", action: s => SIMS.greenhouse.preset(s, 28) },
    { type: "button", label: "Preset: today", action: s => SIMS.greenhouse.preset(s, 33) }
  ],
  preset: (s, v) => {
    s.gas = v; const el = document.querySelector("#controls input[type=range]");
    el.value = v; el.dispatchEvent(new Event("input"));
  },
  init: s => { s.ph = []; s.temp = 15; s.acc = 0; },
  step: (s, dt) => {
    const ground = 380;
    s.acc += dt;
    while (s.acc > 0.08) { s.acc -= 0.08; s.ph.push({ x: rand(20, 780), y: 0, vx: 0, vy: 220, ir: false }); }
    for (const p of s.ph) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (!p.ir && p.y >= ground) { p.ir = true; p.y = ground - 1; const a = rand(-2.6, -0.5); p.vx = 160 * Math.cos(a); p.vy = 160 * Math.sin(a); }
      else if (p.ir && p.y > 60 && p.y < ground - 10 && Math.random() < s.gas * 0.00045) {
        const a = rand(0, 6.283); p.vx = 160 * Math.cos(a); p.vy = 160 * Math.sin(a);
      }
      if (p.ir && p.y >= ground) { p.y = ground - 1; p.vy = -Math.abs(p.vy); }
    }
    s.ph = s.ph.filter(p => p.y > -5 && p.x > -5 && p.x < 805);
    const target = -18 + 50 * (1 - Math.exp(-s.gas / 30)) + s.gas * 0.12;
    s.temp += (target - s.temp) * Math.min(1, dt * 0.5);
  },
  draw: (ctx, s) => {
    const ground = 380;
    const sky = ctx.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, "#0c2461"); sky.addColorStop(1, "#82ccdd");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, ground);
    ctx.fillStyle = `rgba(150,150,150,${s.gas / 250})`; ctx.fillRect(0, 60, W, ground - 70);
    ctx.fillStyle = "#6ab04c"; ctx.fillRect(0, ground, W, H - ground);
    for (let i = 0; i < s.gas / 2; i++) { const x = (i * 97 + s.t * 10) % W, y = 80 + (i * 53) % 280; circle(ctx, x, y, 3, "rgba(255,255,255,.35)"); }
    for (const p of s.ph) {
      if (p.ir) circle(ctx, p.x, p.y, 3.5, "#ff4d4d");
      else circle(ctx, p.x, p.y, 3, "#ffe066");
    }
    const ir = s.ph.filter(p => p.ir).length;
    panel(ctx, 600, 15, 185, 110);
    txt(ctx, `${s.temp.toFixed(1)} °C`, 615, 50, { size: 26, bold: true, color: s.temp > 20 ? "#c0392b" : "#2f7de1" });
    txt(ctx, `Surface temperature`, 615, 72, { size: 12, color: "#667" });
    txt(ctx, `Trapped heat (IR): ${ir}`, 615, 98, { size: 13 });
    legend(ctx, [["#ffe066", "sunlight"], ["#ff4d4d", "infrared (heat)"]], 20, 420, "#fff");
  }
};
