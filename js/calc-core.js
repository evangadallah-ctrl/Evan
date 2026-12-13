// CalcCore — safe math engine (no eval) shared by the Calculator page, the floating calculator and the graphing tab.
// compile("2sin(x)+3") returns a fast function(env); env = { deg, Ans, M, x, A, B, C, D }.
const CalcCore = (() => {
  const FUNCS = {
    sin: (x, e) => Math.sin(e.deg ? x * Math.PI / 180 : x), cos: (x, e) => Math.cos(e.deg ? x * Math.PI / 180 : x), tan: (x, e) => Math.tan(e.deg ? x * Math.PI / 180 : x),
    asin: (x, e) => Math.asin(x) * (e.deg ? 180 / Math.PI : 1), acos: (x, e) => Math.acos(x) * (e.deg ? 180 / Math.PI : 1), atan: (x, e) => Math.atan(x) * (e.deg ? 180 / Math.PI : 1),
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, log: Math.log10, ln: Math.log, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
    exp: Math.exp, round: Math.round, floor: Math.floor, ceil: Math.ceil
  };
  const NAMES = [...Object.keys(FUNCS), "pi", "Ans", "M", "x", "e", "A", "B", "C", "D"].sort((a, b) => b.length - a.length);
  function normalize(s) {
    return String(s).replace(/×/g, "*").replace(/·/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt")
      .replace(/sin⁻¹/g, "asin").replace(/cos⁻¹/g, "acos").replace(/tan⁻¹/g, "atan").replace(/³/g, "^3").replace(/\*\*/g, "^");
  }
  function tokenize(src) {
    const s = normalize(src), t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === " ") { i++; continue; }
      const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(E[-+]?\d+)?/);
      if (num) { t.push({ k: "n", v: parseFloat(num[0]) }); i += num[0].length; continue; }
      const id = NAMES.find(n => s.startsWith(n, i));
      if (id) { t.push({ k: "id", v: id }); i += id.length; continue; }
      if ("+-*/^()!%²,".includes(c)) { t.push({ k: "op", v: c }); i++; continue; }
      throw new Error(`I don't understand “${c}”`);
    }
    return t;
  }
  const cache = new Map();
  function compile(src) {
    if (cache.has(src)) return cache.get(src);
    const t = tokenize(src); let p = 0;
    const peek = () => t[p], eat = v => (t[p] && t[p].v === v ? (p++, true) : false);
    const expr = () => { let f = term(); while (peek() && (peek().v === "+" || peek().v === "-")) { const o = t[p++].v, a = f, b = term(); f = o === "+" ? e => a(e) + b(e) : e => a(e) - b(e); } return f; };
    const term = () => {
      let f = unary();
      for (;;) {
        const n = peek(); if (!n) break;
        if (n.v === "*" || n.v === "/") { p++; const a = f, b = unary(); f = n.v === "*" ? e => a(e) * b(e) : e => a(e) / b(e); }
        else if (n.k === "n" || n.k === "id" || n.v === "(") { const a = f, b = unary(); f = e => a(e) * b(e); }
        else break;
      }
      return f;
    };
    const unary = () => { if (eat("-")) { const a = unary(); return e => -a(e); } if (eat("+")) return unary(); return power(); };
    const power = () => { const b = postfix(); if (eat("^")) { const x = unary(); return e => b(e) ** x(e); } return b; };
    const postfix = () => {
      let f = primary();
      for (;;) {
        if (eat("!")) { const a = f; f = e => { const v = a(e); if (v < 0 || v % 1 || v > 170) return NaN; let r = 1; for (let k = 2; k <= v; k++) r *= k; return r; }; }
        else if (eat("%")) { const a = f; f = e => a(e) / 100; }
        else if (eat("²")) { const a = f; f = e => a(e) ** 2; }
        else break;
      }
      return f;
    };
    const primary = () => {
      const n = t[p++]; if (!n) throw new Error("The expression is incomplete");
      if (n.k === "n") { const v = n.v; return () => v; }
      if (n.v === "(") { const f = expr(); if (!eat(")")) throw new Error("Missing “)”"); return f; }
      if (n.k === "id") {
        if (n.v === "pi") return () => Math.PI;
        if (n.v === "e") return () => Math.E;
        if (["Ans", "M", "x", "A", "B", "C", "D"].includes(n.v)) { const k = n.v; return e => (e[k] ?? 0); }
        const fn = FUNCS[n.v];
        if (!eat("(")) { // allow "sin 30" style: function applied to the next factor
          const a = postfix(); return e => fn(a(e), e);
        }
        const a = expr(); if (!eat(")")) throw new Error("Missing “)”");
        return e => fn(a(e), e);
      }
      throw new Error(`Unexpected “${n.v}”`);
    };
    const f = expr();
    if (p < t.length) throw new Error("Check your expression near “" + t[p].v + "”");
    if (cache.size > 300) cache.clear();
    cache.set(src, f);
    return f;
  }
  const evaluate = (src, env = {}) => compile(src)(env);

  // number formatting: mode = norm | sci | eng | sig ; digits = significant figures for sig/sci/eng
  function format(v, mode = "norm", digits = 4) {
    if (typeof v !== "number" || Number.isNaN(v)) return "Error";
    if (!isFinite(v)) return v > 0 ? "∞" : "−∞";
    if (v === 0) return "0";
    const a = Math.abs(v);
    if (mode === "sci" || (mode === "norm" && (a >= 1e10 || a < 1e-6))) {
      const e = Math.floor(Math.log10(a)); let m = v / 10 ** e;
      m = +m.toPrecision(mode === "sci" ? digits : 10);
      if (Math.abs(m) >= 10) return format(v, mode, digits);
      return `${m} × 10^${e}`;
    }
    if (mode === "eng") { let e = Math.floor(Math.log10(a)); e -= ((e % 3) + 3) % 3; return `${+(v / 10 ** e).toPrecision(digits)} × 10^${e}`; }
    if (mode === "sig") { const s = v.toPrecision(digits); return s.includes("e") ? format(+s, "sci", digits) : s; }
    return String(+v.toPrecision(12));
  }
  const pretty = s => String(s).replace(/ × 10\^(-?\d+)/, " × 10<sup>$1</sup>");
  return { compile, evaluate, format, pretty, FUNCS };
})();
