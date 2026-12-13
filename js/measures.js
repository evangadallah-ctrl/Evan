// Live measurements for every simulation: SIMS[id].measure(s) → [[label, value, unit], ...]
// Used by the lab notebook (record / graph / export) and the floating calculator.
(() => {
  const M = (id, fn) => { if (SIMS[id]) SIMS[id].measure = s => { try { return fn(s).filter(r => r && isFinite(r[1])); } catch (e) { return []; } }; };
  const g = 9.8;

  // ---------- Quarter 1 ----------
  M("measurement", s => [["True length", s.L, "cm"], ["Your reading", s.reading, "cm"], ["Difference", s.reading - s.L, "cm"], ["Percent error", Math.abs(s.reading - s.L) / s.L * 100, "%"]]);
  M("describing-motion", s => [["Time", s.time, "s"], ["Position", s.x, "m"], ["Distance", s.dist, "m"], ["Displacement", s.x, "m"], ["Velocity", s.running ? s.v : 0, "m/s"]]);
  M("speed-velocity", s => {
    const R = 30, dx = R * (Math.cos(s.th) - 1), dy = R * Math.sin(s.th), disp = Math.hypot(dx, dy);
    return [["Time", s.time, "s"], ["Speed", s.speed, "m/s"], ["Distance", s.dist, "m"], ["Displacement", disp, "m"], ["Average speed", s.time ? s.dist / s.time : 0, "m/s"], ["Average velocity", s.time ? disp / s.time : 0, "m/s"]];
  });
  M("position-time", s => [["Time", s.time, "s"], ["Position", s.x, "m"], ["Velocity", Math.abs(s.x) >= 10 ? 0 : s.v, "m/s"]]);
  M("equations-motion", s => [["Time", s.time, "s"], ["Position", SIMS["equations-motion"].pos(s, s.time), "m"], ["Velocity", s.v0 + s.a * s.time, "m/s"], ["Acceleration", s.a, "m/s²"]]);

  // ---------- Quarter 2 ----------
  M("acceleration", s => [["Time", s.time, "s"], ["Position", s.x, "m"], ["Velocity", s.v, "m/s"], ["Acceleration", s.a, "m/s²"]]);
  M("constant-acceleration", s => [["Time", s.time, "s"], ["Blue position", s.vA * s.time, "m"], ["Red position", 0.5 * s.aB * s.time ** 2, "m"], ["Red velocity", s.aB * s.time, "m/s"], ["Gap", s.vA * s.time - 0.5 * s.aB * s.time ** 2, "m"]]);
  M("acceleration-graphs", s => [["Time", s.time, "s"], ["Position", s.v0 * s.time + 0.5 * s.a * s.time ** 2, "m"], ["Velocity", s.v0 + s.a * s.time, "m/s"], ["Acceleration", s.a, "m/s²"]]);
  M("free-fall", s => [["Time", s.time, "s"], ["Ball fallen", s.obj[0].y, "m"], ["Ball speed", s.obj[0].v, "m/s"], ["Feather fallen", s.obj[1].y, "m"], ["Feather speed", s.obj[1].v, "m/s"], ["g", s.g, "m/s²"]]);
  M("vectors", s => [["Magnitude A", s.A, ""], ["Angle θ", s.th, "°"], ["Aₓ", s.A * Math.cos(s.th * Math.PI / 180), ""], ["Aᵧ", s.A * Math.sin(s.th * Math.PI / 180), ""]]);
  M("vector-addition", s => {
    const r = Math.PI / 180, sg = s.op === "add" ? 1 : -1;
    const Rx = s.Am * Math.cos(s.Aa * r) + sg * s.Bm * Math.cos(s.Ba * r), Ry = s.Am * Math.sin(s.Aa * r) + sg * s.Bm * Math.sin(s.Ba * r);
    return [["Rₓ", Rx, ""], ["Rᵧ", Ry, ""], ["|R|", Math.hypot(Rx, Ry), ""], ["Direction of R", ((Math.atan2(Ry, Rx) / r) + 360) % 360, "°"]];
  });
  M("relative-motion", s => {
    const r = Math.PI / 180, vx = s.c - s.vb * Math.sin(s.h * r), vy = s.vb * Math.cos(s.h * r);
    return [["Time", s.time, "s"], ["Across", s.y, "m"], ["Downstream drift", s.x, "m"], ["Resultant speed", Math.hypot(vx, vy), "m/s"], ["Crossing time", 100 / vy, "s"]];
  });

  // ---------- Quarter 3 ----------
  M("projectile-motion", s => {
    const b = s.balls.at(-1), a = s.angle * Math.PI / 180, vy0 = s.speed * Math.sin(a);
    const T = (vy0 + Math.sqrt(vy0 ** 2 + 2 * g * s.h)) / g;
    return [["Time", b ? b.t : 0, "s"], ["x", b ? b.x : 0, "m"], ["y", b ? b.y : s.h, "m"], ["vₓ", b ? b.vx : s.speed * Math.cos(a), "m/s"], ["vᵧ", b ? b.vy : vy0, "m/s"], ["Predicted range", s.speed * Math.cos(a) * T, "m"]];
  });
  M("projectile-applications", s => {
    const b = s.ball; return [["Time", b ? b.t : 0, "s"], ["x", b ? b.x : 0, "m"], ["y", b ? b.y : 0, "m"], ["Target distance", s.D, "m"], ["Target height", s.Ht, "m"], ["Hits", s.hits, ""], ["Shots", s.shots, ""]];
  });
  M("newtons-laws", s => [["Time", s.time, "s"], ["Net force", s.F, "N"], ["Mass", s.m, "kg"], ["Acceleration", s.F / s.m, "m/s²"], ["Velocity", s.v, "m/s"], ["Position", s.x, "m"]]);
  M("applying-newtons-laws", s => {
    const F = SIMS["applying-newtons-laws"].forces(s);
    return [["Angle", s.ang, "°"], ["Weight mg", F.W_, "N"], ["mg sin θ", F.par, "N"], ["Normal force", F.N, "N"], ["Friction", F.f, "N"], ["Acceleration", F.a, "m/s²"], ["Speed", s.v, "m/s"], ["Distance", s.d, "m"]];
  });
  M("friction", s => {
    const c = SIMS.friction.calc(s);
    return [["Applied force", s.F, "N"], ["Normal force", c.N, "N"], ["Friction", c.f, "N"], ["Net force", s.F - c.f, "N"], ["Speed", s.v, "m/s"], ["Position", s.x, "m"]];
  });
  M("work", s => [["Force", s.F, "N"], ["Angle", s.th, "°"], ["Distance moved", s.moved, "m"], ["F cos θ", s.F * Math.cos(s.th * Math.PI / 180), "N"], ["Work", s.F * s.moved * Math.cos(s.th * Math.PI / 180), "J"]]);
  M("work-energy", s => [["Position", s.x, "m"], ["Speed", s.v, "m/s"], ["Work done", s.F * Math.min(s.x, s.d), "J"], ["Kinetic energy", 0.5 * s.m * s.v ** 2, "J"]]);

  // ---------- Quarter 4 ----------
  M("work-energy-review", s => {
    const { th, Lr } = SIMS["work-energy-review"].geo(s), y = s.d < Lr ? s.h - s.d * Math.sin(th) : 0;
    const PE = s.m * g * y, KE = 0.5 * s.m * s.v ** 2;
    return [["Distance slid", s.d, "m"], ["Height", y, "m"], ["Speed", s.v, "m/s"], ["PE", PE, "J"], ["KE", KE, "J"], ["Thermal", s.Eth, "J"], ["Total", PE + KE + s.Eth, "J"]];
  });
  M("energy-conservation", s => {
    const y = SIMS["energy-conservation"].y(s, s.x), PE = s.m * g * y, KE = 0.5 * s.m * s.speed ** 2;
    return [["Position", s.x, "m"], ["Height", y, "m"], ["Speed", s.speed, "m/s"], ["PE", PE, "J"], ["KE", KE, "J"], ["Thermal", s.Eth, "J"], ["Total", PE + KE + s.Eth, "J"]];
  });
  M("power", s => [["Time", s.time, "s"], ["Height", s.y, "m"], ["Mass", s.m, "kg"], ["Power", s.P, "W"], ["Work done (mgh)", s.m * g * s.y, "J"], ["Lift speed", s.P / (s.m * g), "m/s"]]);
  M("momentum", s => {
    const mA = MOM_OBJS[s.A][1], mB = MOM_OBJS[s.B][1];
    return [["Mass A", mA, "kg"], ["Velocity A", s.vA, "m/s"], ["Momentum A", mA * s.vA, "kg·m/s"], ["Mass B", mB, "kg"], ["Velocity B", s.vB, "m/s"], ["Momentum B", mB * s.vB, "kg·m/s"]];
  });
  M("impulse", s => {
    const dt = s.dt || (s.surf === "wall" ? 0.05 : 0.4), m = s.run ? s.run.m : s.m, v = s.run ? s.run.v : s.v, Fp = Math.PI * m * v / (2 * dt);
    const F = s.phase === "collide" ? Fp * Math.sin(Math.PI * s.tau / dt) : 0, J = s.phase === "collide" || s.phase === "done" ? m * v * (1 - Math.cos(Math.PI * Math.min(s.tau, dt) / dt)) / 2 : 0;
    return [["Collision time", s.tau || 0, "s"], ["Force now", F, "N"], ["Impulse so far", J, "N·s"], ["Δp (total)", m * v, "kg·m/s"], ["Stopping time Δt", dt, "s"], ["Average force", m * v / dt, "N"]];
  });
  M("momentum-conservation", s => [["v₁", s.v1, "m/s"], ["v₂", s.v2, "m/s"], ["p₁", s.m1 * s.v1, "kg·m/s"], ["p₂", s.m2 * s.v2, "kg·m/s"], ["Total p", s.m1 * s.v1 + s.m2 * s.v2, "kg·m/s"], ["Total KE", 0.5 * s.m1 * s.v1 ** 2 + 0.5 * s.m2 * s.v2 ** 2, "J"]]);
  M("collisions", s => [["x₁", s.x1, "m"], ["x₂", s.x2, "m"], ["v₁", s.v1, "m/s"], ["v₂", s.v2, "m/s"], ["Total p", s.m1 * s.v1 + s.m2 * s.v2, "kg·m/s"], ["Total KE", 0.5 * s.m1 * s.v1 ** 2 + 0.5 * s.m2 * s.v2 ** 2, "J"]]);
  M("momentum-lab", s => {
    const m1 = s.active ? s.trial.m1 : s.m1, m2 = s.active ? s.trial.m2 : s.m2;
    return [["v₁", s.v1, "m/s"], ["v₂", s.v2, "m/s"], ["Total p", m1 * s.v1 + m2 * s.v2, "kg·m/s"], ["Trials recorded", s.rows.length, ""]];
  });
})();
