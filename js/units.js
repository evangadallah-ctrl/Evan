// Units used across the course. Each unit: [symbol, name, factor to base unit].
const UNITS = {
  length: { name: "Length", icon: "📏", color: "#3b82f6", base: "m", units: [["m", "meter", 1], ["cm", "centimeter", 0.01], ["mm", "millimeter", 0.001], ["km", "kilometer", 1000], ["µm", "micrometer", 1e-6], ["nm", "nanometer", 1e-9], ["in", "inch", 0.0254], ["ft", "foot", 0.3048], ["yd", "yard", 0.9144], ["mi", "mile", 1609.344]] },
  mass: { name: "Mass", icon: "⚖️", color: "#8b5cf6", base: "kg", units: [["kg", "kilogram", 1], ["g", "gram", 0.001], ["mg", "milligram", 1e-6], ["t", "metric ton", 1000], ["lb", "pound", 0.45359237], ["oz", "ounce", 0.028349523125]] },
  time: { name: "Time", icon: "⏱️", color: "#f59e0b", base: "s", units: [["s", "second", 1], ["ms", "millisecond", 0.001], ["min", "minute", 60], ["h", "hour", 3600], ["day", "day", 86400], ["yr", "year", 31557600]] },
  speed: { name: "Speed / Velocity", icon: "🚗", color: "#ef4444", base: "m/s", units: [["m/s", "meters per second", 1], ["km/h", "kilometers per hour", 1 / 3.6], ["cm/s", "centimeters per second", 0.01], ["mph", "miles per hour", 0.44704], ["ft/s", "feet per second", 0.3048], ["knot", "knot", 0.514444]] },
  acceleration: { name: "Acceleration", icon: "🚀", color: "#ec4899", base: "m/s²", units: [["m/s²", "meters per second squared", 1], ["cm/s²", "centimeters per second squared", 0.01], ["ft/s²", "feet per second squared", 0.3048], ["g", "Earth gravity (g)", 9.80665]] },
  force: { name: "Force / Weight", icon: "💪", color: "#14b8a6", base: "N", units: [["N", "newton", 1], ["kN", "kilonewton", 1000], ["dyn", "dyne", 1e-5], ["lbf", "pound-force", 4.4482216]] },
  energy: { name: "Energy / Work", icon: "⚡", color: "#eab308", base: "J", units: [["J", "joule", 1], ["kJ", "kilojoule", 1000], ["MJ", "megajoule", 1e6], ["cal", "calorie", 4.184], ["kcal", "kilocalorie (food Calorie)", 4184], ["kWh", "kilowatt-hour", 3.6e6], ["eV", "electron-volt", 1.602176634e-19], ["ft·lb", "foot-pound", 1.3558179]] },
  power: { name: "Power", icon: "🔋", color: "#f97316", base: "W", units: [["W", "watt", 1], ["kW", "kilowatt", 1000], ["MW", "megawatt", 1e6], ["hp", "horsepower", 745.7]] },
  momentum: { name: "Momentum / Impulse", icon: "🎱", color: "#6366f1", base: "kg·m/s", units: [["kg·m/s", "kilogram meter per second", 1], ["N·s", "newton-second", 1], ["g·cm/s", "gram centimeter per second", 1e-5]] },
  temperature: { name: "Temperature", icon: "🌡️", color: "#dc2626", base: "°C", units: [["°C", "Celsius"], ["°F", "Fahrenheit"], ["K", "Kelvin"]] },
  area: { name: "Area", icon: "⬛", color: "#0ea5e9", base: "m²", units: [["m²", "square meter", 1], ["cm²", "square centimeter", 1e-4], ["mm²", "square millimeter", 1e-6], ["km²", "square kilometer", 1e6], ["ft²", "square foot", 0.09290304], ["in²", "square inch", 6.4516e-4]] },
  volume: { name: "Volume", icon: "🧊", color: "#06b6d4", base: "m³", units: [["m³", "cubic meter", 1], ["L", "liter", 0.001], ["mL", "milliliter", 1e-6], ["cm³", "cubic centimeter", 1e-6], ["gal", "US gallon", 0.003785411784], ["ft³", "cubic foot", 0.028316846592]] },
  density: { name: "Density", icon: "🧱", color: "#a16207", base: "kg/m³", units: [["kg/m³", "kilograms per cubic meter", 1], ["g/cm³", "grams per cubic centimeter", 1000], ["g/mL", "grams per milliliter", 1000], ["kg/L", "kilograms per liter", 1000]] },
  pressure: { name: "Pressure", icon: "🎈", color: "#84cc16", base: "Pa", units: [["Pa", "pascal", 1], ["kPa", "kilopascal", 1000], ["atm", "atmosphere", 101325], ["bar", "bar", 1e5], ["psi", "pounds per square inch", 6894.757], ["mmHg", "millimeters of mercury", 133.322]] },
  angle: { name: "Angle", icon: "📐", color: "#10b981", base: "°", units: [["°", "degree", 1], ["rad", "radian", 180 / Math.PI], ["rev", "revolution", 360]] },
  frequency: { name: "Frequency", icon: "〰️", color: "#a855f7", base: "Hz", units: [["Hz", "hertz", 1], ["kHz", "kilohertz", 1000], ["rpm", "revolutions per minute", 1 / 60]] }
};

function convert(value, from, to, cat) {
  if (cat === "temperature") {
    const c = from === "°C" ? value : from === "°F" ? (value - 32) * 5 / 9 : value - 273.15;
    return to === "°C" ? c : to === "°F" ? c * 9 / 5 + 32 : c + 273.15;
  }
  const u = UNITS[cat].units, f = u.find(x => x[0] === from)[2], t = u.find(x => x[0] === to)[2];
  return value * f / t;
}

// Nicely formatted number (3–4 significant figures, scientific when very big/small)
function fmtNum(x, sig = 4) {
  if (!isFinite(x)) return "—";
  if (x === 0) return "0";
  const a = Math.abs(x);
  if (a >= 1e6 || a < 1e-3) {
    const e = Math.floor(Math.log10(a)), m = x / 10 ** e;
    return `${+m.toPrecision(Math.min(sig, 3))} × 10<sup>${e}</sup>`;
  }
  return (+x.toPrecision(sig)).toLocaleString("en-US", { maximumFractionDigits: 10 });
}
const fmtPlain = (x, sig = 4) => fmtNum(x, sig).replace(/ × 10<sup>(-?\d+)<\/sup>/, "e$1").replace(/,/g, "");

// ---------- Answer checking: numbers + units ----------
const UNIT_ALIASES = {
  "m": ["m", "meter", "meters", "metre", "metres"], "cm": ["cm", "centimeter", "centimeters"], "mm": ["mm", "millimeter", "millimeters"],
  "km": ["km", "kilometer", "kilometers"], "s": ["s", "sec", "secs", "second", "seconds"], "min": ["min", "mins", "minute", "minutes"],
  "h": ["h", "hr", "hrs", "hour", "hours"], "kg": ["kg", "kilogram", "kilograms", "kgs"], "g": ["g", "gram", "grams"],
  "m/s": ["m/s", "ms-1", "m/sec", "meterspersecond", "meter/second", "meters/second", "mps"],
  "m/s²": ["m/s2", "m/s/s", "ms-2", "m/sec2", "meterspersecondsquared", "m/s^2"],
  "km/h": ["km/h", "kmh", "kph", "km/hr", "kmh-1"], "mph": ["mph", "mi/h", "milesperhour"],
  "N": ["n", "newton", "newtons", "kgm/s2"], "J": ["j", "joule", "joules", "nm", "n·m"], "kJ": ["kj", "kilojoule", "kilojoules"],
  "W": ["w", "watt", "watts", "j/s"], "kW": ["kw", "kilowatt", "kilowatts"], "hp": ["hp", "horsepower"],
  "kg·m/s": ["kgm/s", "kgms-1", "ns", "newtonsecond", "newtonseconds"], "N·s": ["ns", "kgm/s", "kgms-1", "newtonsecond", "newtonseconds"],
  "°": ["°", "deg", "degree", "degrees", "o"], "%": ["%", "percent"], "°C": ["°c", "c", "degc", "celsius", "degreescelsius"],
  "°F": ["°f", "f", "degf", "fahrenheit", "degreesfahrenheit"], "K": ["k", "kelvin", "kelvins"],
  "kg/m³": ["kg/m3", "kgm-3"], "g/cm³": ["g/cm3", "g/cc", "gcm-3", "g/ml"], "L": ["l", "liter", "liters", "litre", "litres"],
  "mL": ["ml", "milliliter", "milliliters"], "m²": ["m2", "squaremeters", "sqm"], "m³": ["m3", "cubicmeters"], "ft": ["ft", "feet", "foot"],
  "in": ["in", "inch", "inches"], "mi": ["mi", "mile", "miles"], "lb": ["lb", "lbs", "pound", "pounds"], "cal": ["cal", "calorie", "calories"]
};
const normUnit = u => u.toLowerCase().replace(/\s+/g, "").replace(/[\^·⋅*.]/g, "").replace(/²/g, "2").replace(/³/g, "3").replace(/[µμ]/g, "u").replace(/^per/, "/");
function unitMatches(given, expected) {
  const g = normUnit(given), list = (UNIT_ALIASES[expected] || [expected]).map(normUnit);
  return list.includes(g) || g === normUnit(expected);
}
// Parse "12.5 m/s", "3x10^8 m/s", "3e8", "-4.0 m"
function parseAnswer(str) {
  const s = String(str).trim().replace(/,/g, "").replace(/−/g, "-");
  const m = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)\s*(?:(?:[x×*]|\*\*)\s*10\s*\^?\s*([-+]?\d+))?\s*(.*)$/i);
  if (!m) return null;
  let v = parseFloat(m[1]);
  if (m[2] !== undefined) v *= 10 ** +m[2];
  return { value: v, unit: m[3].trim() };
}
function numClose(a, b, tol = 0.025) {
  if (b === 0) return Math.abs(a) < 0.01;
  return Math.abs(a - b) / Math.abs(b) <= tol;
}
