// Formula library: used by the Formulas page, the Equation Solver and generated practice problems.
// vars:  sym: [label (HTML), name, SI unit, unit kind (UNITS key or null), random min, random max, decimals]
// solve: sym: [right-hand side template using {sym}, function(values) -> number]
const RAD = Math.PI / 180;
const sind = a => Math.sin(a * RAD), cosd = a => Math.cos(a * RAD), tand = a => Math.tan(a * RAD);
const asind = x => Math.asin(x) / RAD, acosd = x => Math.acos(x) / RAD, atand = x => Math.atan(x) / RAD;
const G = ["g", "acceleration due to gravity", "m/s²", "acceleration", 9.81, 9.81, 2];
const FORMULAS = [];
function F(id, lessons, name, vars, solve, note) { FORMULAS.push({ id, lessons, name, vars, solve, note }); }

// ---------- Quarter 1 ----------
F("density", ["units-dimensions"], "Density",
  { rho: ["ρ", "density", "kg/m³", "density", 500, 8000, 0], m: ["m", "mass", "kg", "mass", 1, 50, 1], V: ["V", "volume", "m³", "volume", 0.002, 0.05, 3] },
  { rho: ["{m} / {V}", V => V.m / V.V], m: ["{rho} × {V}", V => V.rho * V.V], V: ["{m} / {rho}", V => V.m / V.rho] });
F("percent-error", ["measurement", "momentum-lab"], "Percent error",
  { E: ["% error", "percent error", "%", null, 1, 15, 1], xm: ["x<sub>measured</sub>", "measured value", "", null, 9, 12, 2], xa: ["x<sub>accepted</sub>", "accepted value", "", null, 9.8, 9.8, 2] },
  { E: ["|{xm} − {xa}| / {xa} × 100", V => Math.abs(V.xm - V.xa) / V.xa * 100] });
F("slope", ["graphing-tools", "position-time"], "Slope of a line",
  { m: ["m", "slope", "", null, -5, 5, 1], y2: ["y<sub>2</sub>", "second y-value", "", null, 10, 40, 0], y1: ["y<sub>1</sub>", "first y-value", "", null, 0, 9, 0], x2: ["x<sub>2</sub>", "second x-value", "", null, 6, 12, 0], x1: ["x<sub>1</sub>", "first x-value", "", null, 0, 5, 0] },
  { m: ["({y2} − {y1}) / ({x2} − {x1})", V => (V.y2 - V.y1) / (V.x2 - V.x1)], y2: ["{y1} + {m}({x2} − {x1})", V => V.y1 + V.m * (V.x2 - V.x1)] });
F("displacement", ["describing-motion"], "Displacement",
  { dx: ["Δx", "displacement", "m", "length", -50, 50, 0], xf: ["x<sub>f</sub>", "final position", "m", "length", -40, 60, 0], xi: ["x<sub>i</sub>", "initial position", "m", "length", -20, 30, 0] },
  { dx: ["{xf} − {xi}", V => V.xf - V.xi], xf: ["{xi} + {dx}", V => V.xi + V.dx], xi: ["{xf} − {dx}", V => V.xf - V.dx] });
F("avg-speed", ["speed-velocity", "describing-motion"], "Average speed",
  { v: ["v", "average speed", "m/s", "speed", 2, 30, 1], d: ["d", "distance", "m", "length", 20, 600, 0], t: ["t", "time", "s", "time", 4, 60, 1] },
  { v: ["{d} / {t}", V => V.d / V.t], d: ["{v} × {t}", V => V.v * V.t], t: ["{d} / {v}", V => V.d / V.v] });
F("avg-velocity", ["speed-velocity"], "Average velocity",
  { v: ["v<sub>avg</sub>", "average velocity", "m/s", "speed", -15, 25, 1], dx: ["Δx", "displacement", "m", "length", -200, 400, 0], dt: ["Δt", "time interval", "s", "time", 4, 50, 1] },
  { v: ["{dx} / {dt}", V => V.dx / V.dt], dx: ["{v} × {dt}", V => V.v * V.dt], dt: ["{dx} / {v}", V => V.dx / V.v] });
F("position-constant-v", ["position-time", "equations-motion"], "Position at constant velocity",
  { x: ["x", "final position", "m", "length", 0, 200, 0], x0: ["x<sub>0</sub>", "starting position", "m", "length", -20, 20, 0], v: ["v", "velocity", "m/s", "speed", -6, 12, 1], t: ["t", "time", "s", "time", 2, 20, 1] },
  { x: ["{x0} + {v}{t}", V => V.x0 + V.v * V.t], x0: ["{x} − {v}{t}", V => V.x - V.v * V.t], v: ["({x} − {x0}) / {t}", V => (V.x - V.x0) / V.t], t: ["({x} − {x0}) / {v}", V => (V.x - V.x0) / V.v] });
F("position-equation", ["equations-motion"], "Position equation (constant acceleration)",
  { x: ["x", "final position", "m", "length", 0, 300, 0], x0: ["x<sub>0</sub>", "initial position", "m", "length", -10, 20, 0], v0: ["v<sub>0</sub>", "initial velocity", "m/s", "speed", 0, 15, 1], a: ["a", "acceleration", "m/s²", "acceleration", 0.5, 4, 1], t: ["t", "time", "s", "time", 2, 10, 1] },
  { x: ["{x0} + {v0}{t} + ½{a}{t}²", V => V.x0 + V.v0 * V.t + 0.5 * V.a * V.t ** 2], x0: ["{x} − {v0}{t} − ½{a}{t}²", V => V.x - V.v0 * V.t - 0.5 * V.a * V.t ** 2],
    v0: ["({x} − {x0} − ½{a}{t}²) / {t}", V => (V.x - V.x0 - 0.5 * V.a * V.t ** 2) / V.t], a: ["2({x} − {x0} − {v0}{t}) / {t}²", V => 2 * (V.x - V.x0 - V.v0 * V.t) / V.t ** 2] });
F("velocity-equation", ["equations-motion", "constant-acceleration"], "Velocity equation",
  { vf: ["v<sub>f</sub>", "final velocity", "m/s", "speed", 5, 40, 1], vi: ["v<sub>i</sub>", "initial velocity", "m/s", "speed", 0, 15, 1], a: ["a", "acceleration", "m/s²", "acceleration", 0.5, 5, 1], t: ["t", "time", "s", "time", 2, 12, 1] },
  { vf: ["{vi} + {a}{t}", V => V.vi + V.a * V.t], vi: ["{vf} − {a}{t}", V => V.vf - V.a * V.t], a: ["({vf} − {vi}) / {t}", V => (V.vf - V.vi) / V.t], t: ["({vf} − {vi}) / {a}", V => (V.vf - V.vi) / V.a] });

// ---------- Quarter 2 ----------
F("acceleration", ["acceleration", "acceleration-graphs"], "Acceleration",
  { a: ["a", "acceleration", "m/s²", "acceleration", -5, 8, 1], vf: ["v<sub>f</sub>", "final velocity", "m/s", "speed", 10, 40, 0], vi: ["v<sub>i</sub>", "initial velocity", "m/s", "speed", 0, 9, 0], t: ["t", "time", "s", "time", 2, 15, 1] },
  { a: ["({vf} − {vi}) / {t}", V => (V.vf - V.vi) / V.t], vf: ["{vi} + {a}{t}", V => V.vi + V.a * V.t], vi: ["{vf} − {a}{t}", V => V.vf - V.a * V.t], t: ["({vf} − {vi}) / {a}", V => (V.vf - V.vi) / V.a] });
F("displacement-accel", ["constant-acceleration", "acceleration-graphs"], "Displacement with constant acceleration",
  { dx: ["Δx", "displacement", "m", "length", 10, 300, 0], vi: ["v<sub>i</sub>", "initial velocity", "m/s", "speed", 0, 15, 1], a: ["a", "acceleration", "m/s²", "acceleration", 0.5, 5, 1], t: ["t", "time", "s", "time", 2, 12, 1] },
  { dx: ["{vi}{t} + ½{a}{t}²", V => V.vi * V.t + 0.5 * V.a * V.t ** 2], vi: ["({dx} − ½{a}{t}²) / {t}", V => (V.dx - 0.5 * V.a * V.t ** 2) / V.t], a: ["2({dx} − {vi}{t}) / {t}²", V => 2 * (V.dx - V.vi * V.t) / V.t ** 2] });
F("timeless", ["constant-acceleration"], "Velocity–displacement equation",
  { vf: ["v<sub>f</sub>", "final velocity", "m/s", "speed", 10, 40, 1], vi: ["v<sub>i</sub>", "initial velocity", "m/s", "speed", 0, 10, 1], a: ["a", "acceleration", "m/s²", "acceleration", 0.5, 5, 1], dx: ["Δx", "displacement", "m", "length", 10, 200, 0] },
  { vf: ["√({vi}² + 2{a}{dx})", V => Math.sqrt(V.vi ** 2 + 2 * V.a * V.dx)], vi: ["√({vf}² − 2{a}{dx})", V => Math.sqrt(V.vf ** 2 - 2 * V.a * V.dx)],
    a: ["({vf}² − {vi}²) / (2{dx})", V => (V.vf ** 2 - V.vi ** 2) / (2 * V.dx)], dx: ["({vf}² − {vi}²) / (2{a})", V => (V.vf ** 2 - V.vi ** 2) / (2 * V.a)] });
F("average-velocity-dx", ["constant-acceleration", "acceleration-graphs"], "Displacement from average velocity (area under v–t)",
  { dx: ["Δx", "displacement", "m", "length", 10, 300, 0], vi: ["v<sub>i</sub>", "initial velocity", "m/s", "speed", 0, 12, 1], vf: ["v<sub>f</sub>", "final velocity", "m/s", "speed", 13, 35, 1], t: ["t", "time", "s", "time", 2, 15, 1] },
  { dx: ["½({vi} + {vf}){t}", V => 0.5 * (V.vi + V.vf) * V.t], t: ["2{dx} / ({vi} + {vf})", V => 2 * V.dx / (V.vi + V.vf)], vf: ["2{dx} / {t} − {vi}", V => 2 * V.dx / V.t - V.vi] });
F("freefall-v", ["free-fall"], "Free-fall speed after time t",
  { v: ["v", "speed", "m/s", "speed", 5, 50, 1], g: G, t: ["t", "time", "s", "time", 0.5, 5, 1] },
  { v: ["{g}{t}", V => V.g * V.t], t: ["{v} / {g}", V => V.v / V.g] });
F("freefall-h", ["free-fall", "projectile-applications"], "Free-fall distance",
  { h: ["h", "height (distance fallen)", "m", "length", 2, 120, 1], g: G, t: ["t", "time", "s", "time", 0.5, 5, 1] },
  { h: ["½{g}{t}²", V => 0.5 * V.g * V.t ** 2], t: ["√(2{h} / {g})", V => Math.sqrt(2 * V.h / V.g)] });
F("freefall-vh", ["free-fall", "energy-conservation"], "Speed after falling a height h",
  { v: ["v", "speed", "m/s", "speed", 5, 40, 1], g: G, h: ["h", "height", "m", "length", 1, 80, 1] },
  { v: ["√(2{g}{h})", V => Math.sqrt(2 * V.g * V.h)], h: ["{v}² / (2{g})", V => V.v ** 2 / (2 * V.g)] });
F("x-component", ["vectors", "vector-addition"], "x-component of a vector",
  { Ax: ["A<sub>x</sub>", "x-component", "", null, 1, 20, 1], A: ["A", "magnitude", "", null, 5, 30, 1], th: ["θ", "angle", "°", "angle", 10, 80, 0] },
  { Ax: ["{A} cos {th}", V => V.A * cosd(V.th)], A: ["{Ax} / cos {th}", V => V.Ax / cosd(V.th)] });
F("y-component", ["vectors", "vector-addition"], "y-component of a vector",
  { Ay: ["A<sub>y</sub>", "y-component", "", null, 1, 20, 1], A: ["A", "magnitude", "", null, 5, 30, 1], th: ["θ", "angle", "°", "angle", 10, 80, 0] },
  { Ay: ["{A} sin {th}", V => V.A * sind(V.th)], A: ["{Ay} / sin {th}", V => V.Ay / sind(V.th)] });
F("magnitude", ["vectors", "vector-addition"], "Magnitude from components (Pythagorean theorem)",
  { A: ["A", "magnitude", "", null, 10, 30, 1], Ax: ["A<sub>x</sub>", "x-component", "", null, 2, 20, 1], Ay: ["A<sub>y</sub>", "y-component", "", null, 2, 20, 1] },
  { A: ["√({Ax}² + {Ay}²)", V => Math.hypot(V.Ax, V.Ay)], Ax: ["√({A}² − {Ay}²)", V => Math.sqrt(V.A ** 2 - V.Ay ** 2)], Ay: ["√({A}² − {Ax}²)", V => Math.sqrt(V.A ** 2 - V.Ax ** 2)] });
F("direction", ["vectors", "vector-addition"], "Direction from components",
  { th: ["θ", "angle", "°", "angle", 10, 80, 0], Ay: ["A<sub>y</sub>", "y-component", "", null, 2, 20, 1], Ax: ["A<sub>x</sub>", "x-component", "", null, 2, 20, 1] },
  { th: ["tan⁻¹({Ay} / {Ax})", V => atand(V.Ay / V.Ax)], Ay: ["{Ax} tan {th}", V => V.Ax * tand(V.th)], Ax: ["{Ay} / tan {th}", V => V.Ay / tand(V.th)] });
F("relative-1d", ["relative-motion"], "Relative velocity (same line)",
  { vAB: ["v<sub>AB</sub>", "velocity of A relative to B", "m/s", "speed", -10, 20, 1], vA: ["v<sub>A</sub>", "velocity of A", "m/s", "speed", 5, 30, 1], vB: ["v<sub>B</sub>", "velocity of B", "m/s", "speed", -10, 20, 1] },
  { vAB: ["{vA} − {vB}", V => V.vA - V.vB], vA: ["{vAB} + {vB}", V => V.vAB + V.vB], vB: ["{vA} − {vAB}", V => V.vA - V.vAB] });
F("relative-perp", ["relative-motion"], "Resultant velocity (perpendicular velocities)",
  { vR: ["v<sub>R</sub>", "resultant velocity", "m/s", "speed", 3, 12, 1], vb: ["v<sub>boat</sub>", "boat velocity", "m/s", "speed", 2, 10, 1], vc: ["v<sub>current</sub>", "current velocity", "m/s", "speed", 0.5, 5, 1] },
  { vR: ["√({vb}² + {vc}²)", V => Math.hypot(V.vb, V.vc)], vb: ["√({vR}² − {vc}²)", V => Math.sqrt(V.vR ** 2 - V.vc ** 2)], vc: ["√({vR}² − {vb}²)", V => Math.sqrt(V.vR ** 2 - V.vb ** 2)] });
F("crossing-time", ["relative-motion"], "River crossing time (heading straight across)",
  { t: ["t", "crossing time", "s", "time", 5, 100, 1], w: ["w", "river width", "m", "length", 20, 300, 0], vb: ["v<sub>boat</sub>", "boat speed across", "m/s", "speed", 1, 8, 1] },
  { t: ["{w} / {vb}", V => V.w / V.vb], w: ["{vb} × {t}", V => V.vb * V.t], vb: ["{w} / {t}", V => V.w / V.t] });

// ---------- Quarter 3 ----------
F("range", ["projectile-motion"], "Range (level ground)",
  { R: ["R", "range", "m", "length", 10, 100, 1], v: ["v<sub>0</sub>", "launch speed", "m/s", "speed", 8, 30, 1], th: ["θ", "launch angle", "°", "angle", 15, 75, 0], g: G },
  { R: ["{v}² sin(2{th}) / {g}", V => V.v ** 2 * sind(2 * V.th) / V.g], v: ["√({R}{g} / sin(2{th}))", V => Math.sqrt(V.R * V.g / sind(2 * V.th))] });
F("flight-time", ["projectile-motion"], "Time of flight (level ground)",
  { T: ["T", "time of flight", "s", "time", 1, 5, 2], v: ["v<sub>0</sub>", "launch speed", "m/s", "speed", 8, 30, 1], th: ["θ", "launch angle", "°", "angle", 15, 75, 0], g: G },
  { T: ["2{v} sin {th} / {g}", V => 2 * V.v * sind(V.th) / V.g], v: ["{T}{g} / (2 sin {th})", V => V.T * V.g / (2 * sind(V.th))] });
F("max-height", ["projectile-motion"], "Maximum height",
  { H: ["H", "maximum height", "m", "length", 2, 40, 1], v: ["v<sub>0</sub>", "launch speed", "m/s", "speed", 8, 30, 1], th: ["θ", "launch angle", "°", "angle", 15, 75, 0], g: G },
  { H: ["({v} sin {th})² / (2{g})", V => (V.v * sind(V.th)) ** 2 / (2 * V.g)], v: ["√(2{g}{H}) / sin {th}", V => Math.sqrt(2 * V.g * V.H) / sind(V.th)] });
F("horizontal-distance", ["projectile-applications", "projectile-motion"], "Horizontal distance",
  { x: ["x", "horizontal distance", "m", "length", 5, 100, 1], vx: ["v<sub>x</sub>", "horizontal velocity", "m/s", "speed", 3, 30, 1], t: ["t", "time in the air", "s", "time", 0.5, 5, 1] },
  { x: ["{vx}{t}", V => V.vx * V.t], vx: ["{x} / {t}", V => V.x / V.t], t: ["{x} / {vx}", V => V.x / V.vx] });
F("newton2", ["newtons-laws", "applying-newtons-laws"], "Newton's second law",
  { F: ["F<sub>net</sub>", "net force", "N", "force", 5, 500, 0], m: ["m", "mass", "kg", "mass", 1, 100, 1], a: ["a", "acceleration", "m/s²", "acceleration", 0.5, 10, 1] },
  { F: ["{m}{a}", V => V.m * V.a], m: ["{F} / {a}", V => V.F / V.a], a: ["{F} / {m}", V => V.F / V.m] });
F("weight", ["newtons-laws", "applying-newtons-laws"], "Weight",
  { Fg: ["F<sub>g</sub>", "weight", "N", "force", 10, 1000, 0], m: ["m", "mass", "kg", "mass", 1, 100, 1], g: G },
  { Fg: ["{m}{g}", V => V.m * V.g], m: ["{Fg} / {g}", V => V.Fg / V.g] });
F("incline-accel", ["applying-newtons-laws"], "Acceleration down a frictionless incline",
  { a: ["a", "acceleration", "m/s²", "acceleration", 1, 9, 2], g: G, th: ["θ", "incline angle", "°", "angle", 10, 60, 0] },
  { a: ["{g} sin {th}", V => V.g * sind(V.th)], th: ["sin⁻¹({a} / {g})", V => asind(V.a / V.g)] });
F("incline-normal", ["applying-newtons-laws", "friction"], "Normal force on an incline",
  { N: ["N", "normal force", "N", "force", 10, 900, 0], m: ["m", "mass", "kg", "mass", 1, 80, 1], g: G, th: ["θ", "incline angle", "°", "angle", 10, 60, 0] },
  { N: ["{m}{g} cos {th}", V => V.m * V.g * cosd(V.th)], m: ["{N} / ({g} cos {th})", V => V.N / (V.g * cosd(V.th))] });
F("net-force", ["applying-newtons-laws", "friction"], "Net force with friction",
  { Fn: ["F<sub>net</sub>", "net force", "N", "force", 5, 200, 0], Fa: ["F<sub>applied</sub>", "applied force", "N", "force", 100, 400, 0], f: ["f", "friction force", "N", "force", 10, 90, 0] },
  { Fn: ["{Fa} − {f}", V => V.Fa - V.f], Fa: ["{Fn} + {f}", V => V.Fn + V.f], f: ["{Fa} − {Fn}", V => V.Fa - V.Fn] });
F("friction", ["friction"], "Friction force",
  { f: ["f", "friction force", "N", "force", 5, 300, 0], mu: ["μ", "coefficient of friction", "", null, 0.1, 0.8, 2], N: ["N", "normal force", "N", "force", 20, 800, 0] },
  { f: ["{mu}{N}", V => V.mu * V.N], mu: ["{f} / {N}", V => V.f / V.N], N: ["{f} / {mu}", V => V.f / V.mu] });
F("friction-flat", ["friction"], "Friction on a level surface",
  { f: ["f", "friction force", "N", "force", 5, 300, 0], mu: ["μ", "coefficient of friction", "", null, 0.1, 0.8, 2], m: ["m", "mass", "kg", "mass", 2, 80, 1], g: G },
  { f: ["{mu}{m}{g}", V => V.mu * V.m * V.g], mu: ["{f} / ({m}{g})", V => V.f / (V.m * V.g)], m: ["{f} / ({mu}{g})", V => V.f / (V.mu * V.g)] });
F("work", ["work", "work-energy"], "Work",
  { W: ["W", "work", "J", "energy", 10, 2000, 0], F: ["F", "force", "N", "force", 5, 200, 0], d: ["d", "displacement", "m", "length", 1, 30, 1], th: ["θ", "angle between force and motion", "°", "angle", 0, 60, 0] },
  { W: ["{F}{d} cos {th}", V => V.F * V.d * cosd(V.th)], F: ["{W} / ({d} cos {th})", V => V.W / (V.d * cosd(V.th))], d: ["{W} / ({F} cos {th})", V => V.W / (V.F * cosd(V.th))], th: ["cos⁻¹({W} / ({F}{d}))", V => acosd(V.W / (V.F * V.d))] });
F("kinetic-energy", ["work-energy", "work-energy-review", "energy-conservation"], "Kinetic energy",
  { KE: ["KE", "kinetic energy", "J", "energy", 10, 5000, 0], m: ["m", "mass", "kg", "mass", 0.5, 80, 1], v: ["v", "speed", "m/s", "speed", 1, 25, 1] },
  { KE: ["½{m}{v}²", V => 0.5 * V.m * V.v ** 2], m: ["2{KE} / {v}²", V => 2 * V.KE / V.v ** 2], v: ["√(2{KE} / {m})", V => Math.sqrt(2 * V.KE / V.m)] });
F("work-energy-theorem", ["work-energy", "work-energy-review"], "Work–energy theorem",
  { W: ["W<sub>net</sub>", "net work", "J", "energy", 10, 2000, 0], KEf: ["KE<sub>f</sub>", "final kinetic energy", "J", "energy", 100, 3000, 0], KEi: ["KE<sub>i</sub>", "initial kinetic energy", "J", "energy", 0, 90, 0] },
  { W: ["{KEf} − {KEi}", V => V.KEf - V.KEi], KEf: ["{KEi} + {W}", V => V.KEi + V.W], KEi: ["{KEf} − {W}", V => V.KEf - V.W] });

// ---------- Quarter 4 ----------
F("potential-energy", ["work-energy-review", "energy-conservation"], "Gravitational potential energy",
  { PE: ["PE", "potential energy", "J", "energy", 10, 5000, 0], m: ["m", "mass", "kg", "mass", 0.5, 80, 1], g: G, h: ["h", "height", "m", "length", 0.5, 50, 1] },
  { PE: ["{m}{g}{h}", V => V.m * V.g * V.h], m: ["{PE} / ({g}{h})", V => V.PE / (V.g * V.h)], h: ["{PE} / ({m}{g})", V => V.PE / (V.m * V.g)] });
F("energy-friction", ["work-energy-review"], "Energy with friction (block sliding down from rest)",
  { KEf: ["KE<sub>f</sub>", "final kinetic energy", "J", "energy", 50, 2000, 0], PEi: ["PE<sub>i</sub>", "initial potential energy", "J", "energy", 300, 3000, 0], Wf: ["W<sub>friction</sub>", "energy lost to friction", "J", "energy", 10, 250, 0] },
  { KEf: ["{PEi} − {Wf}", V => V.PEi - V.Wf], PEi: ["{KEf} + {Wf}", V => V.KEf + V.Wf], Wf: ["{PEi} − {KEf}", V => V.PEi - V.KEf] });
F("conservation-energy", ["energy-conservation"], "Mechanical energy is conserved",
  { E: ["E", "total mechanical energy", "J", "energy", 100, 5000, 0], KE: ["KE", "kinetic energy", "J", "energy", 50, 2000, 0], PE: ["PE", "potential energy", "J", "energy", 50, 2000, 0] },
  { E: ["{KE} + {PE}", V => V.KE + V.PE], KE: ["{E} − {PE}", V => V.E - V.PE], PE: ["{E} − {KE}", V => V.E - V.KE] });
F("power", ["power"], "Power",
  { P: ["P", "power", "W", "power", 10, 5000, 0], W: ["W", "work", "J", "energy", 100, 20000, 0], t: ["t", "time", "s", "time", 2, 60, 1] },
  { P: ["{W} / {t}", V => V.W / V.t], W: ["{P} × {t}", V => V.P * V.t], t: ["{W} / {P}", V => V.W / V.P] });
F("power-fv", ["power"], "Power from force and velocity",
  { P: ["P", "power", "W", "power", 10, 5000, 0], F: ["F", "force", "N", "force", 10, 800, 0], v: ["v", "velocity", "m/s", "speed", 0.5, 20, 1] },
  { P: ["{F}{v}", V => V.F * V.v], F: ["{P} / {v}", V => V.P / V.v], v: ["{P} / {F}", V => V.P / V.F] });
F("momentum", ["momentum"], "Momentum",
  { p: ["p", "momentum", "kg·m/s", "momentum", 5, 30000, 0], m: ["m", "mass", "kg", "mass", 0.1, 2000, 1], v: ["v", "velocity", "m/s", "speed", 1, 40, 1] },
  { p: ["{m}{v}", V => V.m * V.v], m: ["{p} / {v}", V => V.p / V.v], v: ["{p} / {m}", V => V.p / V.m] });
F("impulse", ["impulse"], "Impulse",
  { J: ["J", "impulse", "N·s", "momentum", 1, 5000, 0], F: ["F", "average force", "N", "force", 10, 5000, 0], dt: ["Δt", "contact time", "s", "time", 0.01, 0.5, 2] },
  { J: ["{F}{dt}", V => V.F * V.dt], F: ["{J} / {dt}", V => V.J / V.dt], dt: ["{J} / {F}", V => V.J / V.F] });
F("impulse-momentum", ["impulse"], "Impulse–momentum theorem",
  { F: ["F", "average force", "N", "force", 10, 20000, 0], m: ["m", "mass", "kg", "mass", 0.1, 1500, 1], dv: ["Δv", "change in velocity", "m/s", "speed", 1, 30, 1], dt: ["Δt", "time interval", "s", "time", 0.02, 0.8, 2] },
  { F: ["{m}{dv} / {dt}", V => V.m * V.dv / V.dt], dv: ["{F}{dt} / {m}", V => V.F * V.dt / V.m], dt: ["{m}{dv} / {F}", V => V.m * V.dv / V.F], m: ["{F}{dt} / {dv}", V => V.F * V.dt / V.dv] });
F("total-momentum", ["momentum-conservation", "momentum-lab", "collisions"], "Total momentum of two objects",
  { p: ["p<sub>total</sub>", "total momentum", "kg·m/s", "momentum", 1, 100, 1], m1: ["m<sub>1</sub>", "mass 1", "kg", "mass", 0.5, 10, 1], v1: ["v<sub>1</sub>", "velocity 1", "m/s", "speed", 1, 8, 1], m2: ["m<sub>2</sub>", "mass 2", "kg", "mass", 0.5, 10, 1], v2: ["v<sub>2</sub>", "velocity 2", "m/s", "speed", -6, 6, 1] },
  { p: ["{m1}{v1} + {m2}{v2}", V => V.m1 * V.v1 + V.m2 * V.v2], v2: ["({p} − {m1}{v1}) / {m2}", V => (V.p - V.m1 * V.v1) / V.m2] });
F("recoil", ["momentum-conservation"], "Recoil (start from rest)",
  { v2: ["v<sub>2</sub>", "velocity of object 2", "m/s", "speed", -20, 20, 1], m1: ["m<sub>1</sub>", "mass 1", "kg", "mass", 0.1, 10, 2], v1: ["v<sub>1</sub>", "velocity of object 1", "m/s", "speed", 2, 400, 0], m2: ["m<sub>2</sub>", "mass 2", "kg", "mass", 1, 80, 1] },
  { v2: ["−{m1}{v1} / {m2}", V => -V.m1 * V.v1 / V.m2], v1: ["−{m2}{v2} / {m1}", V => -V.m2 * V.v2 / V.m1] });
F("inelastic", ["collisions", "momentum-conservation"], "Perfectly inelastic collision (objects stick)",
  { vf: ["v<sub>f</sub>", "final velocity", "m/s", "speed", -5, 10, 2], m1: ["m<sub>1</sub>", "mass 1", "kg", "mass", 0.5, 2000, 1], v1: ["v<sub>1</sub>", "velocity 1", "m/s", "speed", 1, 20, 1], m2: ["m<sub>2</sub>", "mass 2", "kg", "mass", 0.5, 2000, 1], v2: ["v<sub>2</sub>", "velocity 2", "m/s", "speed", -10, 5, 1] },
  { vf: ["({m1}{v1} + {m2}{v2}) / ({m1} + {m2})", V => (V.m1 * V.v1 + V.m2 * V.v2) / (V.m1 + V.m2)], v1: ["(({m1} + {m2}){vf} − {m2}{v2}) / {m1}", V => ((V.m1 + V.m2) * V.vf - V.m2 * V.v2) / V.m1] });
F("elastic-1", ["collisions"], "Elastic collision: object 1 after (object 2 at rest)",
  { v1f: ["v<sub>1f</sub>", "final velocity of object 1", "m/s", "speed", -5, 5, 2], m1: ["m<sub>1</sub>", "mass 1", "kg", "mass", 0.5, 10, 1], m2: ["m<sub>2</sub>", "mass 2", "kg", "mass", 0.5, 10, 1], v1: ["v<sub>1i</sub>", "initial velocity of object 1", "m/s", "speed", 1, 10, 1] },
  { v1f: ["({m1} − {m2}) / ({m1} + {m2}) × {v1}", V => (V.m1 - V.m2) / (V.m1 + V.m2) * V.v1] });
F("elastic-2", ["collisions"], "Elastic collision: object 2 after (object 2 at rest)",
  { v2f: ["v<sub>2f</sub>", "final velocity of object 2", "m/s", "speed", 0, 10, 2], m1: ["m<sub>1</sub>", "mass 1", "kg", "mass", 0.5, 10, 1], m2: ["m<sub>2</sub>", "mass 2", "kg", "mass", 0.5, 10, 1], v1: ["v<sub>1i</sub>", "initial velocity of object 1", "m/s", "speed", 1, 10, 1] },
  { v2f: ["2{m1} / ({m1} + {m2}) × {v1}", V => 2 * V.m1 / (V.m1 + V.m2) * V.v1] });
F("percent-difference", ["momentum-lab"], "Percent difference",
  { D: ["% difference", "percent difference", "%", null, 1, 10, 1], a: ["p<sub>before</sub>", "momentum before", "kg·m/s", "momentum", 0.5, 3, 2], b: ["p<sub>after</sub>", "momentum after", "kg·m/s", "momentum", 0.5, 3, 2] },
  { D: ["|{a} − {b}| / (({a} + {b}) / 2) × 100", V => Math.abs(V.a - V.b) / ((V.a + V.b) / 2) * 100] });

// One-sentence real-world situation for each formula (used in generated free-response problems)
const PROBLEM_CONTEXT = {
  "density": "A solid block of material is measured in the lab.", "percent-error": "A student measures a value in the lab and compares it with the accepted value.",
  "slope": "Two points are read from a straight-line graph.", "displacement": "A runner moves along a straight track marked in meters.",
  "avg-speed": "A car travels along a road.", "avg-velocity": "A cyclist rides along a straight road.",
  "position-constant-v": "A cart rolls at a constant velocity along a straight track.", "position-equation": "A car accelerates uniformly along a straight road.",
  "velocity-equation": "A car speeds up at a constant rate on a straight road.", "acceleration": "A car changes its velocity on a straight road.",
  "displacement-accel": "A sled accelerates uniformly down a straight slope.", "timeless": "A plane accelerates uniformly down a runway.",
  "average-velocity-dx": "A train speeds up uniformly on a straight track.", "freefall-v": "A rock is dropped from rest off a cliff (ignore air resistance).",
  "freefall-h": "A ball is dropped from rest off a bridge (ignore air resistance).", "freefall-vh": "A stone falls from rest (ignore air resistance).",
  "x-component": "A vector is drawn on an x–y grid, measured from the +x axis.", "y-component": "A vector is drawn on an x–y grid, measured from the +x axis.",
  "magnitude": "A hiker's displacement is described by its x and y components.", "direction": "A vector's x and y components are known.",
  "relative-1d": "Two cars drive along the same straight highway.", "relative-perp": "A boat heads straight across a river while the current pushes it downstream.",
  "crossing-time": "A boat heads straight across a river.", "range": "A ball is launched from level ground (ignore air resistance).",
  "flight-time": "A soccer ball is kicked from level ground (ignore air resistance).", "max-height": "A ball is launched from level ground (ignore air resistance).",
  "horizontal-distance": "A ball rolls off a table and flies through the air.", "newton2": "A net force acts on a cart on a frictionless floor.",
  "weight": "An object is near Earth's surface.", "incline-accel": "A block slides down a frictionless ramp.", "incline-normal": "A box rests on a ramp.",
  "net-force": "A student pushes a crate across the floor while friction acts on it.", "friction": "A box slides across a rough surface.",
  "friction-flat": "A crate slides across a level floor.", "work": "A person pulls a wagon with a rope.", "kinetic-energy": "A ball is moving through the air.",
  "work-energy-theorem": "A force does work on a moving cart.", "potential-energy": "A box is lifted onto a high shelf.",
  "energy-friction": "A block slides from rest down a rough ramp.", "conservation-energy": "A roller-coaster car moves along a frictionless track.",
  "power": "A motor lifts a heavy load.", "power-fv": "An engine pushes a car at a steady speed.", "momentum": "An object moves in a straight line.",
  "impulse": "A bat hits a baseball.", "impulse-momentum": "A moving object is brought to a stop by a constant force.",
  "total-momentum": "Two carts move along a straight track.", "recoil": "Two objects start at rest and push apart, like a cannon firing a ball.",
  "inelastic": "Two carts collide and stick together.", "elastic-1": "A cart hits a second cart that is at rest. The collision is elastic.",
  "elastic-2": "A cart hits a second cart that is at rest. The collision is elastic.", "percent-difference": "In a momentum lab, the total momentum is measured before and after a collision."
};
const formulaById = id => FORMULAS.find(f => f.id === id);
const formulasFor = lesson => FORMULAS.filter(f => f.lessons.includes(lesson));

// ---------- display + solving helpers ----------
const firstSym = f => Object.keys(f.solve)[0];
function fillTemplate(tpl, f, values) {
  return tpl.replace(/\{(\w+)\}/g, (_, k) => {
    if (!values) return `<i>${f.vars[k][0]}</i>`;
    const v = values[k], s = fmtNum(v);
    return v < 0 ? `(${s})` : s;
  });
}
function eqHTML(f, sym = firstSym(f)) { return `<i>${f.vars[sym][0]}</i> = ${fillTemplate(f.solve[sym][0], f)}`; }
function withUnit(v, unit) { return `${fmtNum(v)}${unit ? (unit === "°" || unit === "%" ? "" : " ") + unit : ""}`; }

// Build step-by-step solution HTML. values are in SI (base) units. conversions: optional list of strings.
function solutionSteps(f, unknown, values, conversions = []) {
  const ans = f.solve[unknown][1](values), u = f.vars[unknown];
  const steps = [];
  const given = Object.keys(f.vars).filter(k => k !== unknown && k in values).map(k => `<i>${f.vars[k][0]}</i> = ${withUnit(values[k], f.vars[k][2])}`).join(", ");
  steps.push(["List what you know", `${given}. Find <i>${u[0]}</i> (${u[1]}).`]);
  if (conversions.length) steps.push(["Convert to SI units", conversions.join("<br>")]);
  steps.push(["Write the formula", eqHTML(f)]);
  if (unknown !== firstSym(f)) steps.push([`Rearrange to solve for ${u[0]}`, eqHTML(f, unknown)]);
  steps.push(["Substitute the values", `<i>${u[0]}</i> = ${fillTemplate(f.solve[unknown][0], f, values)}`]);
  steps.push(["Calculate the answer", `<b><i>${u[0]}</i> = ${withUnit(ans, u[2])}</b>`]);
  return { ans, html: `<ol class="steps">${steps.map(([t, b]) => `<li><span>${t}</span><div>${b}</div></li>`).join("")}</ol>`, f };
}

// Seeded random numbers so practice questions stay the same when you go back
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hashStr = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// Generate a numeric word problem for a formula
function genProblem(f, unknown, rng) {
  for (let tries = 0; tries < 40; tries++) {
    const values = {};
    for (const [k, v] of Object.entries(f.vars)) {
      if (k === unknown) continue;
      let x = v[4] + rng() * (v[5] - v[4]);
      x = +x.toFixed(v[6]);
      if (x === 0) x = v[5] > 0 ? +(v[5] / 2).toFixed(v[6]) : -1;
      values[k] = x;
    }
    const ans = f.solve[unknown][1](values);
    if (!isFinite(ans) || Math.abs(ans) < 1e-6) continue;
    if (["m", "t", "dt", "T", "h", "H", "R", "d", "KE", "PE", "N", "A", "rho", "V", "P", "f", "mu", "Fg"].includes(unknown) && ans <= 0) continue;
    if (unknown === "th" && (ans <= 0 || ans >= 90)) continue;
    if (unknown === "mu" && ans > 1.5) continue;
    values[unknown] = ans;
    const u = f.vars[unknown];
    const known = Object.keys(f.vars).filter(k => k !== unknown);
    const given = known.map(k => `<span class="gv"><i>${f.vars[k][0]}</i> = ${withUnit(values[k], f.vars[k][2])}<small>${f.vars[k][1]}</small></span>`).join("");
    const ctx = PROBLEM_CONTEXT[f.id] || f.name + ".";
    const q = `<div class="gf-ctx"><span class="gf-topic">${f.name}</span> ${ctx}</div>
      <div class="gf"><div class="gf-given"><b>Given</b><div>${given}</div></div>
      <div class="gf-find"><b>Find</b><span><i>${u[0]}</i> — the ${u[1]}${u[2] ? ` (in ${u[2]})` : ""}</span></div></div>`;
    return { q, ans, unit: u[2], values, steps: solutionSteps(f, unknown, values).html, formula: f, unknown };
  }
  return null;
}
