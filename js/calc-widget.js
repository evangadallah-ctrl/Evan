// Floating calculator: a draggable mini scientific calculator available on simulation, practice and tool pages.
// Needs calc-core.js. API: CalcWidget.open(), CalcWidget.insert("9.81")
const CalcWidget = (() => {
  const KEY = "physlab-calcwidget";
  const st = Object.assign({ open: false, x: null, y: null, deg: true, hist: [], ans: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const CONSTS = [["g", "9.81", "gravity (m/s²)"], ["c", "3E8", "speed of light (m/s)"], ["G", "6.674E-11", "gravitational const."], ["h", "6.626E-34", "Planck's const."], ["e⁻", "1.602E-19", "electron charge (C)"], ["k", "8.99E9", "Coulomb's const."], ["Nₐ", "6.022E23", "Avogadro's number"], ["mₑ", "9.109E-31", "electron mass (kg)"]];
  const KEYS = [["DEG", "mode"], ["Ans", "Ans"], ["x²", "²"], ["C", "clear"], ["⌫", "back"],
    ["sin", "sin("], ["cos", "cos("], ["tan", "tan("], ["√", "√("], ["xʸ", "^"],
    ["7", "7"], ["8", "8"], ["9", "9"], ["÷", "÷"], ["(", "("],
    ["4", "4"], ["5", "5"], ["6", "6"], ["×", "×"], [")", ")"],
    ["1", "1"], ["2", "2"], ["3", "3"], ["−", "−"], ["π", "π"],
    ["0", "0"], [".", "."], ["EXP", "E"], ["+", "+"], ["=", "eq"]];
  let root, inp, out, histEl;

  function build() {
    const launch = document.createElement("button");
    launch.className = "cw-launch"; launch.innerHTML = "🖩 <span>Calculator</span>"; launch.title = "Open the calculator (C)";
    launch.onclick = () => toggle(true);
    document.body.appendChild(launch);
    root = document.createElement("div");
    root.className = "cw"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "Calculator");
    root.innerHTML = `
      <div class="cw-head"><span>🖩 Calculator</span><button class="cw-reset" title="Reset: clear the expression, answer and history">↺ Reset</button><a href="calculator.html" class="cw-full" title="Open the full calculator (graphing, lab data, vectors…)">⤢ Full</a><button class="cw-x" aria-label="Close calculator">✕</button></div>
      <div class="cw-screen"><input class="cw-in" spellcheck="false" autocomplete="off" placeholder="Type or tap: 2×9.8×5" aria-label="Expression"><div class="cw-out">0</div></div>
      <div class="cw-keys">${KEYS.map(([l, v]) => `<button data-k="${v}" class="${/^[0-9.]$/.test(v) ? "n" : v === "eq" ? "eq" : ["clear", "back"].includes(v) ? "w" : ["÷", "×", "−", "+"].includes(v) ? "op" : "f"}">${l}</button>`).join("")}</div>
      <div class="cw-foot"><select class="cw-const" aria-label="Insert a constant"><option value="">🔬 Insert constant…</option>${CONSTS.map(([s, v, n]) => `<option value="${v}">${s} = ${v.replace("E", "×10^")} — ${n}</option>`).join("")}</select></div>
      <div class="cw-hist"></div>`;
    document.body.appendChild(root);
    inp = root.querySelector(".cw-in"); out = root.querySelector(".cw-out"); histEl = root.querySelector(".cw-hist");
    root.querySelector(".cw-x").onclick = () => toggle(false);
    root.querySelector(".cw-reset").onclick = () => { inp.value = ""; st.hist = []; st.ans = 0; save(); drawHist(); out.textContent = "0"; out.className = "cw-out done"; inp.focus(); };
    root.querySelector(".cw-keys").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) press(b.dataset.k); });
    root.querySelector(".cw-const").onchange = e => { if (e.target.value) { insert(e.target.value); e.target.value = ""; } };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); press("eq"); } if (e.key === "Escape") toggle(false); e.stopPropagation(); });
    inp.addEventListener("input", preview);
    histEl.addEventListener("click", e => { const b = e.target.closest("[data-h]"); if (b) { inp.value = st.hist[+b.dataset.h][0]; preview(); inp.focus(); } });
    // dragging by the header
    const head = root.querySelector(".cw-head");
    head.addEventListener("pointerdown", e => {
      if (e.target.closest("button, a")) return;
      const r = root.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top;
      head.setPointerCapture(e.pointerId);
      const mv = ev => { st.x = Math.max(0, Math.min(innerWidth - r.width, ev.clientX - ox)); st.y = Math.max(0, Math.min(innerHeight - 60, ev.clientY - oy)); place(); };
      const up = () => { head.removeEventListener("pointermove", mv); head.removeEventListener("pointerup", up); save(); };
      head.addEventListener("pointermove", mv); head.addEventListener("pointerup", up);
    });
    document.addEventListener("keydown", e => {
      if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); toggle(!st.open); }
    });
    addEventListener("resize", place);
    drawHist(); mode(); place();
    if (st.open) toggle(true, true);
  }
  function place() {
    if (!root) return;
    if (st.x == null || innerWidth < 640) { root.style.left = ""; root.style.top = ""; root.classList.add("docked"); return; }
    root.classList.remove("docked");
    root.style.left = Math.min(st.x, innerWidth - 300) + "px"; root.style.top = Math.min(st.y, innerHeight - 120) + "px";
  }
  function toggle(open, quiet) {
    st.open = open; save();
    root.classList.toggle("open", open);
    document.querySelector(".cw-launch").classList.toggle("hidden", open);
    if (open && !quiet) setTimeout(() => inp.focus(), 50);
  }
  function mode() { const b = root.querySelector('[data-k="mode"]'); b.textContent = st.deg ? "DEG" : "RAD"; b.classList.toggle("on", !st.deg); }
  function insert(text) {
    if (!root) build();
    toggle(true, true);
    const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, a) + text + inp.value.slice(b);
    const pos = a + text.length; inp.focus(); inp.setSelectionRange(pos, pos);
    preview();
    root.classList.remove("ping"); void root.offsetWidth; root.classList.add("ping");
  }
  function preview() {
    const v = inp.value.trim(); if (!v) { out.textContent = "0"; out.className = "cw-out"; return; }
    try { const r = CalcCore.evaluate(v, { deg: st.deg, Ans: st.ans }); out.innerHTML = "= " + CalcCore.pretty(CalcCore.format(r)); out.className = "cw-out pre"; }
    catch (e) { out.className = "cw-out"; }
  }
  function press(k) {
    if (k === "mode") { st.deg = !st.deg; save(); mode(); preview(); return; }
    if (k === "clear") { inp.value = ""; preview(); inp.focus(); return; }
    if (k === "back") { const a = inp.selectionStart; if (a > 0) { inp.value = inp.value.slice(0, a - 1) + inp.value.slice(inp.selectionEnd); inp.setSelectionRange(a - 1, a - 1); } preview(); inp.focus(); return; }
    if (k === "eq") {
      const v = inp.value.trim(); if (!v) return;
      try {
        const r = CalcCore.evaluate(v, { deg: st.deg, Ans: st.ans });
        st.ans = r; st.hist.unshift([v, CalcCore.format(r)]); st.hist = st.hist.slice(0, 6); save();
        out.innerHTML = CalcCore.pretty(CalcCore.format(r)); out.className = "cw-out done";
        inp.value = ""; drawHist();
      } catch (e) { out.textContent = "⚠️ " + e.message; out.className = "cw-out err"; }
      inp.focus(); return;
    }
    if (inp.value === "" && /^[÷×−+^²]/.test(k) && st.hist.length) inp.value = "Ans";
    insert(k);
  }
  function drawHist() { histEl.innerHTML = st.hist.map(([e, r], i) => `<button data-h="${i}" title="Use again"><span>${e.replace(/</g, "&lt;")}</span><b>= ${r}</b></button>`).join(""); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  return { open: () => toggle(true), insert };
})();
