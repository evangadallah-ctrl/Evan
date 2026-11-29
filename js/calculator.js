// Safe scientific calculator (no eval): tokenizer + recursive-descent parser.
const Calc = (() => {
  function tokenize(s) {
    const t = []; let i = 0;
    s = s.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√/g, "sqrt");
    while (i < s.length) {
      const c = s[i];
      if (c === " ") { i++; continue; }
      const num = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(E[-+]?\d+)?/);
      if (num) { t.push({ k: "n", v: parseFloat(num[0]) }); i += num[0].length; continue; }
      const id = s.slice(i).match(/^(asin|acos|atan|sin|cos|tan|log|ln|sqrt|abs|pi|Ans|e)/);
      if (id) { t.push({ k: "id", v: id[0] }); i += id[0].length; continue; }
      if ("+-*/^()!%²".includes(c)) { t.push({ k: "op", v: c }); i++; continue; }
      throw new Error("Unexpected “" + c + "”");
    }
    return t;
  }
  function evaluate(str, deg, ans) {
    const t = tokenize(str); let p = 0;
    const peek = () => t[p], eat = v => { if (t[p] && t[p].v === v) { p++; return true; } return false; };
    const toRad = x => deg ? x * Math.PI / 180 : x, fromRad = x => deg ? x * 180 / Math.PI : x;
    const F = { sin: x => Math.sin(toRad(x)), cos: x => Math.cos(toRad(x)), tan: x => Math.tan(toRad(x)), asin: x => fromRad(Math.asin(x)), acos: x => fromRad(Math.acos(x)), atan: x => fromRad(Math.atan(x)), log: Math.log10, ln: Math.log, sqrt: Math.sqrt, abs: Math.abs };
    function expr() { let v = term(); while (peek() && (peek().v === "+" || peek().v === "-")) { const o = t[p++].v; const r = term(); v = o === "+" ? v + r : v - r; } return v; }
    function term() {
      let v = unary();
      for (;;) {
        const n = peek(); if (!n) break;
        if (n.v === "*" || n.v === "/") { p++; const r = unary(); v = n.v === "*" ? v * r : v / r; }
        else if (n.k === "n" || n.k === "id" || n.v === "(") v *= unary(); // implicit multiplication: 2π, 3(4)
        else break;
      }
      return v;
    }
    function unary() { if (eat("-")) return -unary(); if (eat("+")) return unary(); return power(); }
    function power() { const b = postfix(); if (eat("^")) return b ** unary(); return b; }
    function postfix() {
      let v = primary();
      for (;;) {
        if (eat("!")) { if (v < 0 || v % 1) throw new Error("! needs a whole number"); let r = 1; for (let k = 2; k <= v; k++) r *= k; v = r; }
        else if (eat("%")) v /= 100; else if (eat("²")) v = v * v; else break;
      }
      return v;
    }
    function primary() {
      const n = t[p++]; if (!n) throw new Error("Incomplete expression");
      if (n.k === "n") return n.v;
      if (n.v === "(") { const v = expr(); eat(")"); return v; }
      if (n.k === "id") {
        if (n.v === "pi") return Math.PI; if (n.v === "e") return Math.E; if (n.v === "Ans") return ans;
        if (!eat("(")) throw new Error(n.v + " needs brackets"); const v = expr(); eat(")"); return F[n.v](v);
      }
      throw new Error("Unexpected “" + n.v + "”");
    }
    const v = expr(); if (p < t.length) throw new Error("Check your expression");
    return v;
  }
  return { evaluate };
})();

(function () {
  const $ = id => document.getElementById(id);
  let expr = "", deg = true, second = false, ans = 0, justDone = false;
  const hist = [];
  const KEYS = [
    ["mode", "DEG", "fn"], ["sin(", "sin", "fn", "asin(", "sin⁻¹"], ["cos(", "cos", "fn", "acos(", "cos⁻¹"], ["tan(", "tan", "fn", "atan(", "tan⁻¹"], ["AC", "AC", "danger"],
    ["2nd", "2nd", "fn"], ["log(", "log", "fn", "10^(", "10ˣ"], ["ln(", "ln", "fn", "e^(", "eˣ"], ["√(", "√", "fn", "abs(", "|x|"], ["DEL", "⌫", "warn"],
    ["²", "x²", "fn", "^3", "x³"], ["^", "xʸ", "fn", "!", "n!"], ["(", "(", "fn"], [")", ")", "fn"], ["÷", "÷", "op"],
    ["7", "7"], ["8", "8"], ["9", "9"], ["π", "π", "fn"], ["×", "×", "op"],
    ["4", "4"], ["5", "5"], ["6", "6"], ["e", "e", "fn"], ["−", "−", "op"],
    ["1", "1"], ["2", "2"], ["3", "3"], ["E", "EXP", "fn", "1/(", "1/x"], ["+", "+", "op"],
    ["0", "0"], [".", "."], ["neg", "±", "fn", "%", "%"], ["Ans", "Ans", "fn"], ["=", "=", "eq"]
  ];
  function drawKeys() {
    $("keys").innerHTML = KEYS.map(([v, l, c = "num", v2, l2]) => `<button class="key ${c} ${v === "2nd" && second ? "on" : ""}" data-v="${second && v2 ? v2 : v}">${v === "mode" ? (deg ? "DEG" : "RAD") : second && l2 ? l2 : l}</button>`).join("");
  }
  function show(res) { $("expr").textContent = expr || " "; if (res !== undefined) $("res").textContent = res; $("mode").textContent = deg ? "DEG" : "RAD"; }
  const fmt = v => { if (!isFinite(v)) return "Error"; const a = Math.abs(v); if (a !== 0 && (a >= 1e10 || a < 1e-6)) return v.toExponential(6).replace(/\.?0+e/, "e").replace("e", " × 10^"); return String(+v.toPrecision(12)); };
  function press(v) {
    if (v === "mode") { deg = !deg; drawKeys(); show(); return; }
    if (v === "2nd") { second = !second; drawKeys(); return; }
    if (v === "AC") { expr = ""; show("0"); return; }
    if (v === "DEL") { expr = expr.slice(0, -1); show(); return; }
    if (v === "neg") { expr = expr ? `−(${expr})` : "−"; show(); return; }
    if (v === "=") {
      if (!expr) return;
      try {
        const r = Calc.evaluate(expr, deg, ans); ans = r;
        hist.unshift([expr, fmt(r)]); hist.length = Math.min(hist.length, 12); drawHist();
        show(fmt(r)); $("res").classList.remove("pop"); void $("res").offsetWidth; $("res").classList.add("pop"); justDone = true;
      } catch (e) { show("Error: " + e.message); }
      return;
    }
    if (justDone && /^[\d.(πe√]|^(sin|cos|tan|log|ln|asin|acos|atan|abs|1\/)/.test(v)) expr = "";
    if (justDone && /^[+×÷−^²!%E]/.test(v)) expr = "Ans";
    justDone = false;
    expr += v; if (second && v !== "2nd") { second = false; drawKeys(); }
    show();
  }
  function drawHist() { $("hist").innerHTML = hist.map(([e, r], i) => `<button data-h="${i}"><span>${e}</span><b>= ${r}</b></button>`).join(""); $("hist").querySelectorAll("[data-h]").forEach(b => b.onclick = () => { expr = hist[+b.dataset.h][0]; justDone = false; show(); }); }
  const CONSTS = [["g", "9.8", "m/s²", "gravity on Earth"], ["c", "3.00E8", "m/s", "speed of light"], ["G", "6.674E-11", "N·m²/kg²", "gravitational constant"], ["h", "6.626E-34", "J·s", "Planck's constant"], ["e⁻", "1.602E-19", "C", "elementary charge"], ["k", "8.99E9", "N·m²/C²", "Coulomb's constant"], ["Nₐ", "6.022E23", "/mol", "Avogadro's number"], ["mₑ", "9.109E-31", "kg", "electron mass"], ["atm", "101325", "Pa", "1 atmosphere"], ["hp", "746", "W", "1 horsepower"]];
  $("consts").innerHTML = CONSTS.map(([s, v, u, n], i) => `<button data-c="${i}"><b>${s}</b><span>${v.replace(/E(-?\d+)/, " × 10<sup>$1</sup>")} ${u}</span><small>${n}</small></button>`).join("");
  $("consts").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { if (justDone) expr = ""; justDone = false; expr += CONSTS[+b.dataset.c][1]; show(); } };
  $("keys").onclick = e => { const b = e.target.closest("[data-v]"); if (!b) return; b.classList.remove("hit"); void b.offsetWidth; b.classList.add("hit"); press(b.dataset.v); };
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    const map = { "*": "×", "/": "÷", "-": "−", Enter: "=", "=": "=", Backspace: "DEL", Escape: "AC" };
    const k = map[e.key] || e.key;
    if (/^[\d.+()^!%]$/.test(k) || ["×", "÷", "−", "=", "DEL", "AC"].includes(k)) { e.preventDefault(); press(k); }
  });
  drawKeys(); show("0");
})();
