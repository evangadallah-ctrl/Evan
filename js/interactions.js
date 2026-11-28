// Cursor dragging + extra play/animate buttons for simulations.
// Loaded after the sims-q*.js files so it can extend them.
const snap = (v, step) => Math.round(v / step) * step;
const ctrl = (sim, key) => SIMS[sim].controls.find(c => c.key === key);
function wrapStep(id, extra) {
  const old = SIMS[id].step;
  SIMS[id].step = (s, dt) => { old && old(s, dt); extra(s, dt); };
}
function toggleBtn(label, onLabel, key) {
  return { type: "button", id: key, label, action: s => { s[key] = !s[key]; return s[key] ? onLabel : label; } };
}

// ======================= QUARTER 1 =======================
// Measurement: drag the red reading line; auto-measure animation
SIMS.measurement.controls.splice(2, 0, toggleBtn("▶ Auto-measure", "⏸ Stop", "auto"));
wrapStep("measurement", (s, dt) => {
  if (!s.auto) return;
  const target = s.L, d = target - s.reading;
  if (Math.abs(d) < 0.005) { s.auto = false; s.ui["btn:auto"] && s.ui["btn:auto"]("▶ Auto-measure"); return; }
  s.set("reading", +(s.reading + Math.sign(d) * Math.min(Math.abs(d), 3 * dt)).toFixed(2));
});
SIMS.measurement.drag = {
  hint: "slide the red line along the ruler or in the magnified view to take your reading.",
  handles: s => [[60 + s.reading * 45, 50]],
  hit: (s, x, y) => {
    if (y >= 40 && y <= 165 && x >= 50 && x <= 740) return "main";
    if (y >= 205 && y <= 322 && x >= 60 && x <= 440) return "zoom";
    return null;
  },
  move: (s, x, y, t) => {
    s.auto = false;
    const v = t === "main" ? (x - 60) / 45 : s.L - 1.1 + (x - 60) / 170;
    s.set("reading", +clamp(v, 0, 15).toFixed(2));
  }
};

// Describing Motion: drag the walker
SIMS["describing-motion"].drag = {
  hint: "grab the person and walk them left and right. Watch the distance and displacement.",
  handles: s => [[400 + s.x * 19, 140]],
  hit: (s, x, y) => Math.abs(x - (400 + s.x * 19)) < 26 && y > 125 && y < 220 ? "p" : null,
  move: (s, x) => {
    if (s.running) s.setPlaying(false);
    const nx = clamp((x - 400) / 19, -18, 18);
    s.dist += Math.abs(nx - s.x); s.x = nx;
  },
  tick: (s, dt) => { if (s.time < 40) { s.time += dt; s.hist.push([s.time, s.x]); } }
};

// Position-Time Graphs: drag the person to draw the graph
SIMS["position-time"].drag = {
  hint: "grab the person and move them. The graph is drawn as you move!",
  handles: s => [[400 + s.x * 34, 48]],
  hit: (s, x, y) => Math.abs(x - (400 + s.x * 34)) < 26 && y > 35 && y < 135 ? "p" : null,
  move: (s, x) => { if (s.running) s.setPlaying(false); s.x = clamp((x - 400) / 34, -10, 10); },
  tick: (s, dt) => { if (s.time < 20) { s.time += dt; s.data.push([s.time, s.x]); } }
};

// Equations of Motion: drag the car to choose x₀
SIMS["equations-motion"].drag = {
  hint: "drag the car to set its starting position x₀, then press Play.",
  handles: s => s.time === 0 ? [[60 + (s.x0 + 20) * 5.8, 176]] : [],
  hit: (s, x, y) => !s.running && Math.abs(x - (60 + (SIMS["equations-motion"].pos(s, s.time) + 20) * 5.8)) < 36 && y > 165 && y < 240 ? "car" : null,
  move: (s, x) => s.change("x0", clamp(Math.round((x - 60) / 5.8 - 20), -10, 20))
};

// ======================= QUARTER 2 =======================
// Vectors: drag the tip; spin animation
SIMS.vectors.controls.push(toggleBtn("▶ Spin", "⏸ Stop", "spin"));
wrapStep("vectors", (s, dt) => { if (s.spin) { s.ang = ((s.ang || s.th) + 45 * dt) % 360; s.set("th", Math.round(s.ang)); } });
const vecTip = s => [250 + s.A * Math.cos(s.th * DEG) * 20, 225 - s.A * Math.sin(s.th * DEG) * 20];
SIMS.vectors.drag = {
  hint: "drag the tip of vector A (or click anywhere on the grid) to change its size and direction.",
  handles: s => [vecTip(s)],
  hit: (s, x, y) => x < 460 ? "tip" : null,
  move: (s, x, y) => {
    s.spin = false; s.ui["btn:spin"] && s.ui["btn:spin"]("▶ Spin");
    const dx = (x - 250) / 20, dy = (225 - y) / 20;
    s.set("A", clamp(snap(Math.hypot(dx, dy), 0.5), 0, 10));
    s.set("th", (snap(Math.atan2(dy, dx) / DEG, 5) + 360) % 360); s.ang = s.th;
  }
};

// Vector addition: drag A's tip and the resultant tip (moves B); rotate B animation
SIMS["vector-addition"].controls.push(toggleBtn("▶ Rotate B", "⏸ Stop", "spin"));
wrapStep("vector-addition", (s, dt) => { if (s.spin) { s.bang = ((s.bang ?? s.Ba) + 40 * dt) % 360; s.set("Ba", Math.round(s.bang)); } });
const VA = { ox: 240, oy: 225, u: 22 };
function vaVecs(s) {
  const A = [s.Am * Math.cos(s.Aa * DEG), s.Am * Math.sin(s.Aa * DEG)], Bo = [s.Bm * Math.cos(s.Ba * DEG), s.Bm * Math.sin(s.Ba * DEG)];
  const B = s.op === "add" ? Bo : [-Bo[0], -Bo[1]];
  return { A, R: [A[0] + B[0], A[1] + B[1]] };
}
const vaP = v => [VA.ox + v[0] * VA.u, VA.oy - v[1] * VA.u];
SIMS["vector-addition"].drag = {
  hint: "drag the tip of A (blue) or the tip of B (green) to change the vectors.",
  handles: s => { const { A, R } = vaVecs(s); return [vaP(A), vaP(R)]; },
  hit: (s, x, y) => { const { A, R } = vaVecs(s); return near(x, y, ...vaP(R), 22) ? "B" : near(x, y, ...vaP(A), 22) ? "A" : null; },
  move: (s, x, y, t) => {
    s.spin = false; s.ui["btn:spin"] && s.ui["btn:spin"]("▶ Rotate B");
    const v = [(x - VA.ox) / VA.u, (VA.oy - y) / VA.u];
    let vec = v;
    if (t === "B") { const { A } = vaVecs(s); vec = [v[0] - A[0], v[1] - A[1]]; if (s.op === "sub") vec = [-vec[0], -vec[1]]; }
    const m = clamp(snap(Math.hypot(...vec), 0.5), 0, 8), a = (snap(Math.atan2(vec[1], vec[0]) / DEG, 5) + 360) % 360;
    s.set(t + "m", m); s.set(t + "a", a); if (t === "B") s.bang = a;
  }
};

// Relative motion: drag the boat's nose to steer
SIMS["relative-motion"].drag = {
  hint: "before you press Play, drag above the boat to steer its heading.",
  handles: s => { const sc = 3.2, bx = 160 + s.x * sc, by = 390 - s.y * sc; return s.running ? [] : [[bx - Math.sin(s.h * DEG) * 50, by - Math.cos(s.h * DEG) * 50]]; },
  hit: (s, x, y) => { const bx = 160 + s.x * 3.2, by = 390 - s.y * 3.2; return !s.running && Math.hypot(x - bx, y - by) < 90 && y < by ? "h" : null; },
  move: (s, x, y) => {
    const bx = 160 + s.x * 3.2, by = 390 - s.y * 3.2;
    s.set("h", clamp(Math.round(Math.atan2(bx - x, by - y) / DEG), -60, 75));
  }
};

// ======================= QUARTER 3 =======================
// Projectiles: slingshot aiming. Drag from the cannon, release to fire.
function aimDrag(id, getH, fire) {
  const launch = s => PROJ.P(0, getH(s));
  SIMS[id].drag = {
    hint: "drag from the cannon toward where you want to aim, then let go to fire! Drag farther for more speed.",
    handles: s => { const [lx, ly] = launch(s); return [[lx + Math.cos(s.angle * DEG) * 46, ly - Math.sin(s.angle * DEG) * 46]]; },
    hit: (s, x, y) => { const [lx, ly] = launch(s); return Math.hypot(x - lx, y - ly) < 160 && x > lx - 30 ? "aim" : null; },
    move: (s, x, y) => {
      const [lx, ly] = launch(s), fx = x - lx, fy = ly - y;
      const c = ctrl(id, "angle");
      s.set("angle", clamp(Math.round(Math.atan2(fy, Math.max(fx, 0.01)) / DEG), c.min, c.max));
      s.set("speed", clamp(snap(Math.hypot(fx, fy) / 4, ctrl(id, "speed").step), 5, ctrl(id, "speed").max));
    },
    overlay: (ctx, s) => {
      const [lx, ly] = launch(s), a = s.angle * DEG, vx = s.speed * Math.cos(a);
      let vy = s.speed * Math.sin(a), x = 0, y = getH(s);
      ctx.beginPath(); ctx.moveTo(lx, ly);
      for (let i = 0; i < 200 && y >= 0; i++) { x += vx * 0.03; vy -= 9.8 * 0.03; y += vy * 0.03; ctx.lineTo(...PROJ.P(x, Math.max(0, y))); }
      ctx.strokeStyle = "rgba(99,102,241,.8)"; ctx.lineWidth = 2; ctx.setLineDash([3, 6]); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
      panel(ctx, lx + 20, ly - 90, 150, 50);
      txt(ctx, `${s.angle}°  ·  ${s.speed} m/s`, lx + 95, ly - 60, { size: 15, bold: true, align: "center", color: "#4f46e5" });
    },
    end: s => fire(s)
  };
}
aimDrag("projectile-motion", s => s.h, s => { s.balls.push(PROJ.launch(s, s.h)); if (s.balls.length > 6) s.balls.shift(); });
aimDrag("projectile-applications", () => 0, s => { s.ball = PROJ.launch(s, 0); s.shots++; s.msg = ""; });

// Newton's laws: drag on the track to push the cart (force follows your pull)
SIMS["newtons-laws"].drag = {
  hint: "click and drag left or right anywhere on the scene to push the cart with your hand.",
  hit: () => "push",
  move: (s, x, y) => {
    if (s.pushX0 == null) { s.pushX0 = x; s.F0 = s.F; }
    s.set("F", clamp(snap((x - s.pushX0) / 3, 5), -50, 50));
    if (!s.running) s.setPlaying(true);
  },
  end: s => { s.pushX0 = null; s.set("F", 0); }
};

// Incline: drag the top of the ramp
SIMS["applying-newtons-laws"].drag = {
  hint: "drag the top corner of the ramp up or down to change the angle.",
  handles: s => [[40, 410 - 440 * Math.sin(s.ang * DEG)]],
  hit: (s, x, y) => x < 120 && y < 412 ? "top" : null,
  move: (s, x, y) => s.change("ang", clamp(Math.round(Math.asin(clamp((410 - y) / 440, 0, 1)) / DEG), 0, 60))
};

// Friction: "push harder" animation ramps the force up slowly
SIMS.friction.controls.splice(4, 0, toggleBtn("▶ Push harder slowly", "⏸ Stop pushing", "ramp"));
wrapStep("friction", (s, dt) => {
  if (!s.ramp) { s.rf = null; return; }
  s.rf = Math.min(300, (s.rf ?? s.F) + 30 * dt); s.set("F", snap(s.rf, 5));
  if (s.rf >= 300) { s.ramp = false; s.ui["btn:ramp"] && s.ui["btn:ramp"]("▶ Push harder slowly"); }
});
SIMS.friction.drag = {
  hint: "drag right from the crate to push it. The farther you drag, the harder you push.",
  handles: s => { const sz = 60 + s.m * 0.8; return [[300 + sz / 2 + s.F * 0.6, 220 - sz / 2]]; },
  hit: (s, x, y) => y < 225 && y > 60 ? "push" : null,
  move: (s, x) => { s.ramp = false; const sz = 60 + s.m * 0.8; s.rf = clamp(snap((x - 300 - sz / 2) / 0.6, 5), 0, 300); s.set("F", s.rf); }
};

// Work: drag the force arrow tip (angle + size)
SIMS.work.drag = {
  hint: "drag the tip of the blue force arrow to change the force and the rope angle.",
  handles: s => { const hx = 160 + s.moved * 50, hy = 220; return [[hx + Math.cos(s.th * DEG) * s.F * 1.4, hy - Math.sin(s.th * DEG) * s.F * 1.4]]; },
  hit: (s, x, y) => { const hx = 160 + s.moved * 50; return Math.hypot(x - hx, y - 220) < 170 && y < 245 ? "tip" : null; },
  move: (s, x, y) => {
    const hx = 160 + s.moved * 50, dx = x - hx, dy = 220 - y;
    s.change("th", clamp(snap(Math.atan2(Math.max(dy, 0), dx) / DEG, 5), 0, 180));
    s.change("F", clamp(snap(Math.hypot(dx, dy) / 1.4, 5), 0, 100));
  }
};

// ======================= QUARTER 4 =======================
// Energy skater: drag the skater anywhere on the track, let go to release
ctrl("energy-conservation", "x0").max = 9.5;
SIMS["energy-conservation"].drag = {
  hint: "pick up the skater, drop them anywhere on the track and watch them go!",
  handles: s => [[400 + s.x * 36, 420 - SIMS["energy-conservation"].y(s, s.x) * 30 - 70]],
  hit: (s, x, y) => { const sy = 420 - SIMS["energy-conservation"].y(s, s.x) * 30; return Math.abs(x - (400 + s.x * 36)) < 30 && y > sy - 85 && y < sy + 10 ? "sk" : null; },
  move: (s, x) => { s.change("x0", clamp(snap((x - 400) / 36, 0.5), -9.5, 9.5)); },
  end: s => s.setPlaying(true)
};

// Momentum: add play/pause
SIMS.momentum.controls.push({ type: "button", id: "play", label: "⏸ Pause", action: s => { s.paused = !s.paused; return s.paused ? "▶ Play" : "⏸ Pause"; } });
{
  const old = SIMS.momentum.step;
  SIMS.momentum.step = (s, dt) => { if (!s.paused) old(s, dt); };
}

// Collisions: drag the carts to position them before playing
SIMS.collisions.drag = {
  hint: "before you press Play, drag the carts to new starting positions.",
  handles: s => s.running || s.hit ? [] : [[TRACK.X(s.x1), TRACK.y - 50], [TRACK.X(s.x2), TRACK.y - 50]],
  hit: (s, x, y) => {
    if (s.running || s.hit || y < TRACK.y - 70 || y > TRACK.y + 10) return null;
    return Math.abs(x - TRACK.X(s.x1)) < 45 ? 1 : Math.abs(x - TRACK.X(s.x2)) < 45 ? 2 : null;
  },
  move: (s, x, y, t) => {
    const m = (x - 400) / 70, gap = TRACK.halfW(s.m1) + TRACK.halfW(s.m2) + 0.1;
    if (t === 1) s.x1 = clamp(m, -5.2 + TRACK.halfW(s.m1), s.x2 - gap);
    else s.x2 = clamp(m, s.x1 + gap, 5.2 - TRACK.halfW(s.m2));
  }
};

// Momentum conservation: drag carts closer to compress the spring more
SIMS["momentum-conservation"].drag = {
  hint: "before release, drag either cart toward the middle to compress the spring and store more energy.",
  handles: s => s.released ? [] : [[TRACK.X(s.x1), TRACK.y - 50], [TRACK.X(s.x2), TRACK.y - 50]],
  hit: (s, x, y) => !s.released && y > TRACK.y - 70 && y < TRACK.y + 10 && (Math.abs(x - TRACK.X(s.x1)) < 45 || Math.abs(x - TRACK.X(s.x2)) < 45) ? "c" : null,
  move: (s, x) => s.change("E", clamp(Math.round(30 - Math.abs(x - 400) / 6), 2, 30)),
  end: s => { SIMS["momentum-conservation"].release(s); }
};
