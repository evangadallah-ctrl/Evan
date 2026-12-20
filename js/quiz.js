// Practice engine: builds every lesson's question list and renders the interactive quiz.
const TYPE_INFO = {
  mc: { label: "Multiple Choice", icon: "🔘", color: "#6366f1" },
  fib: { label: "Fill in the Blank", icon: "✍️", color: "#0ea5e9" },
  tf: { label: "True / False", icon: "⚖️", color: "#f59e0b" },
  num: { label: "Free Response", icon: "🧮", color: "#ec4899" },
  wr: { label: "Free Response", icon: "📝", color: "#ec4899" }
};
const LETTERS = "ABCDEFGH";

function seededShuffle(arr, seed) {
  const r = mulberry32(seed), a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- special generators ----------
const CONVERSIONS = [
  ["length", "cm", "m", 20, 900, 0], ["length", "m", "cm", 0.2, 9, 2], ["mass", "kg", "g", 0.2, 9, 2], ["mass", "g", "kg", 50, 5000, 0],
  ["temperature", "°C", "°F", -20, 100, 0], ["temperature", "°F", "°C", 0, 212, 0], ["temperature", "°C", "K", -50, 150, 0],
  ["speed", "km/h", "m/s", 18, 144, 0], ["speed", "m/s", "km/h", 2, 40, 0], ["length", "km", "m", 0.5, 40, 1], ["length", "mm", "m", 50, 5000, 0],
  ["time", "h", "s", 0.5, 5, 1], ["time", "min", "s", 1, 30, 0], ["energy", "kJ", "J", 0.5, 50, 1], ["power", "hp", "W", 1, 200, 0],
  ["length", "ft", "m", 3, 300, 0], ["length", "mi", "km", 1, 50, 0], ["mass", "lb", "kg", 2, 250, 0], ["speed", "mph", "m/s", 10, 80, 0]
];
function genConversion(rng) {
  const [cat, from, to, lo, hi, dec] = CONVERSIONS[Math.floor(rng() * CONVERSIONS.length)];
  const v = +(lo + rng() * (hi - lo)).toFixed(dec), ans = convert(v, from, to, cat);
  let steps;
  if (cat === "temperature") {
    const f = { "°C>°F": "°F = (°C × 9/5) + 32", "°F>°C": "°C = (°F − 32) × 5/9", "°C>K": "K = °C + 273.15" }[from + ">" + to];
    steps = `<ol class="steps"><li><span>Use the temperature formula</span><div>${f}</div></li><li><span>Substitute</span><div>${f.split("=")[1].replace(/°C|°F/, v)}</div></li><li><span>Answer</span><div><b>${fmtNum(ans)} ${to}</b></div></li></ol>`;
  } else {
    const k = convert(1, from, to, cat);
    steps = `<ol class="steps"><li><span>Find the conversion factor</span><div>1 ${from} = ${fmtNum(k, 6)} ${to}</div></li><li><span>Multiply by the factor</span><div>${v} ${from} × ${fmtNum(k, 6)} ${to}/${from}</div></li><li><span>Answer</span><div><b>${fmtNum(ans)} ${to}</b></div></li></ol>`;
  }
  return { q: `<b>Unit conversion:</b> Convert <b>${v} ${from}</b> to <b>${to}</b>.`, ans, unit: to, steps, hint: cat === "temperature" ? "Use the temperature conversion formula." : `How many ${to} are in 1 ${from}?` };
}
const SIGFIG_NUMS = ["0.00450", "1200", "1200.", "3.060", "45.0", "0.0702", "100.0", "5,000", "6.02 × 10²³", "0.000300", "2.50", "908", "70.10", "0.5", "1.0030"];
const sigCount = s => { s = s.replace(/,/g, ""); if (s.includes("×")) s = s.split("×")[0].trim(); const dec = s.includes("."); let d = s.replace(".", "").replace(/^0+/, ""); if (!dec) d = d.replace(/0+$/, ""); return d.length; };
function genSigFig(rng, i) {
  if (i % 2 === 0) {
    const n = SIGFIG_NUMS[Math.floor(rng() * SIGFIG_NUMS.length)], c = sigCount(n);
    return { q: `<b>Significant figures:</b> How many significant figures are in <b>${n}</b>?`, ans: c, unit: "", hint: "Leading zeros never count. Trailing zeros count only with a decimal point.",
      steps: `<ol class="steps"><li><span>Apply the rules</span><div>Ignore leading zeros; count captive zeros; count trailing zeros only if there is a decimal point.</div></li><li><span>Answer</span><div><b>${c} significant figures</b></div></li></ol>` };
  }
  const e = Math.floor(rng() * 9) - 4, m = +(1 + rng() * 8.9).toFixed(2), v = m * 10 ** e, std = (+v.toPrecision(3)).toString();
  return { q: `<b>Scientific notation:</b> Write <b>${(+v.toPrecision(3)).toLocaleString("en-US", { maximumFractionDigits: 10 })}</b> in scientific notation. (Type it like 4.5 × 10^3 or 4.5e3)`, ans: v, unit: "", hint: "Move the decimal until one non-zero digit is in front of it. Count the moves.",
    steps: `<ol class="steps"><li><span>Move the decimal point</span><div>Move it so the coefficient is between 1 and 10 → ${m}</div></li><li><span>Count the moves</span><div>${Math.abs(e)} place(s) to the ${e >= 0 ? "left (positive exponent)" : "right (negative exponent)"}</div></li><li><span>Answer</span><div><b>${m} × 10<sup>${e}</sup></b></div></li></ol>`, sci: true };
}

// ---------- build all questions for a lesson ----------
function buildQuestions(topicId, epoch = 0) {
  const bank = (typeof QBANK !== "undefined" && QBANK[topicId]) || {}, out = [], seed = hashStr(topicId);
  (bank.mc || []).forEach((m, i) => {
    const order = seededShuffle([0, 1, 2, 3].slice(0, m[1].length), seed + i);
    out.push({ key: "mc" + i, type: "mc", q: m[0], options: order.map(k => m[1][k]), answer: order.indexOf(0), hint: m[2], solution: `<p><b>Correct answer: ${m[1][0]}</b></p><p>${m[3]}</p>` });
  });
  // generated numeric questions
  const fs = formulasFor(topicId), gen = [];
  const make = (i, salt) => {
    const rng = mulberry32(seed + salt * 7919 + i * 104729 + epoch * 15485863);
    if (topicId === "units-dimensions") return genConversion(rng);
    if (topicId === "sig-figs") return genSigFig(rng, i);
    if (!fs.length) return null;
    const f = fs[i % fs.length], unk = Object.keys(f.solve), u = unk[Math.floor(i / fs.length) % unk.length];
    const p = genProblem(f, u, rng); if (!p) return null;
    return { q: p.q, ans: p.ans, unit: p.unit, steps: p.steps, hint: `Start with ${eqHTML(f)}${u !== firstSym(f) ? ` and rearrange it for <i>${f.vars[u][0]}</i>` : ""}.` };
  };
  const special = ["units-dimensions", "sig-figs"].includes(topicId);
  const nMC = special ? 5 : fs.length ? 6 : 0, nNum = special ? 8 : fs.length ? 12 : 0;
  for (let i = 0; i < nMC; i++) {
    const p = make(i + 3, 2); if (!p) continue;
    const opts = [p.ans], factors = [2, 0.5, 10, 0.1, 4, 1.5, 0.25, -1];
    const r = mulberry32(seed + i * 31 + epoch);
    for (const k of seededShuffle(factors, seed + i + epoch)) { const v = p.ans * k + (p.sci || p.unit === "" ? 0 : 0); if (opts.length < 4 && !opts.some(o => numClose(o, v, 0.01))) opts.push(v); }
    if (topicId === "sig-figs" && !p.sci) { opts.length = 1; [1, 2, 3, 4, 5, 6].filter(n => n !== p.ans).sort(() => r() - 0.5).slice(0, 3).forEach(n => opts.push(n)); }
    const show = v => p.sci ? fmtNum(v, 3) : withUnit(v, p.unit);
    const order = seededShuffle([0, 1, 2, 3], seed + 900 + i + epoch);
    gen.push({ key: "gmc" + i, type: "mc", gen: true, q: p.q, options: order.map(k => show(opts[k])), answer: order.indexOf(0), hint: p.hint, solution: p.steps });
  }
  out.push(...gen);
  (bank.fib || []).forEach((f, i) => out.push({ key: "fib" + i, type: "fib", q: f[0], accept: f[1], hint: f[2], solution: `<p><b>Answer: ${f[1][0]}</b></p><p>${f[3]}</p>` }));
  (bank.tf || []).forEach((t, i) => out.push({ key: "tf" + i, type: "tf", q: t[0], answer: t[1], hint: t[2], solution: `<p><b>The statement is ${t[1] ? "TRUE" : "FALSE"}.</b></p><p>${t[3]}</p>` }));
  for (let i = 0; i < nNum; i++) {
    const p = make(i, 1); if (!p) continue;
    out.push({ key: "num" + i, type: "num", gen: true, q: p.q, ans: p.ans, unit: p.unit, hint: p.hint, solution: p.steps, sci: p.sci });
  }
  (bank.wr || []).forEach((w, i) => out.push({ key: "wr" + i, type: "wr", q: w[0], keywords: w[1], need: w[2], hint: w[3], solution: `<p><b>Model answer:</b></p><p>${w[4]}</p>` }));
  if (typeof classQuestions === "function") out.push(...classQuestions(topicId));
  return out;
}
function countTypes(qs) {
  return { cls: qs.filter(q => q.cls).length, mc: qs.filter(q => q.type === "mc").length, fib: qs.filter(q => q.type === "fib").length, tf: qs.filter(q => q.type === "tf").length, frq: qs.filter(q => q.type === "num" || q.type === "wr").length };
}

// ---------- progress (saved in the browser) ----------
const Progress = {
  all() { try { return JSON.parse(localStorage.getItem("physlab-progress") || "{}"); } catch (e) { return {}; } },
  get(topic) { return this.all()[topic] || {}; },
  set(topic, key, val) { const a = this.all(); (a[topic] = a[topic] || {})[key] = val; try { localStorage.setItem("physlab-progress", JSON.stringify(a)); } catch (e) {} },
  correct(topic) { return Object.values(this.get(topic)).filter(v => v === "right").length; }
};

// ---------- answer checking ----------
const normText = s => s.toLowerCase().replace(/[^a-z0-9.%°\- ]/g, " ").replace(/\s+/g, " ").trim();
function checkAnswer(q, st) {
  if (q.type === "mc" || q.type === "tf") {
    if (st.sel == null) return { msg: "Choose an answer first.", none: true };
    return { ok: st.sel === q.answer };
  }
  if (q.type === "fib") {
    const v = normText(st.value || ""); if (!v) return { msg: "Type your answer in the box first.", none: true };
    return { ok: q.accept.some(a => normText(a) === v || (parseFloat(a) && parseFloat(a) === parseFloat(v))) };
  }
  if (q.type === "num" && q.exact) {
    const raw = (st.value || "").trim(); if (!raw) return { msg: "Type your answer first.", none: true };
    const norm = x => x.toLowerCase().replace(/\s+/g, "").replace(/[×*]/g, "x").replace(/\^/g, "").replace(/−/g, "-");
    if (q.exact.some(e => norm(e) === norm(raw))) return { ok: true };
    const pa = parseAnswer(raw), pe = parseAnswer(q.exact[0]);
    if (pa && pe && Math.abs(pa.value - pe.value) <= Math.abs(pe.value) * 1e-9 + 1e-15) {
      const sfOf = x => { const t = x.replace(/,/g, "").trim().split(/\s*[x×*]\s*10|e/i)[0].replace(/^[-+]/, ""); const dec = t.includes("."); let d = t.replace(".", "").replace(/^0+/, ""); if (!dec) d = d.replace(/0+$/, ""); return d.length; };
      if (sfOf(raw) === sfOf(q.exact[0])) return { ok: true };
      return { ok: false, msg: `The value is right, but it shows <b>${sfOf(raw)}</b> significant figures — the question needs <b>${sfOf(q.exact[0])}</b>. Keep (or drop) the zeros that show precision.` };
    }
    return { ok: false };
  }
  if (q.type === "num") {
    const p = parseAnswer(st.value || "");
    if (!p) return { msg: "Type a number, for example <b>12.5 m/s</b> or <b>3.0 × 10^8 m/s</b>.", none: true };
    if (q.sci && !/(x|×|\*)\s*10|e[-+]?\d/i.test(st.value)) return { ok: false, msg: "Write your answer in <b>scientific notation</b>, like 4.56 × 10^4 (type x10^ or e)." };
    // also accept an answer that is the true value correctly rounded at the precision the student wrote (≥ 2 significant figures)
    const roundedOK = (str, v, ignoreSign) => {
      const m = String(str).replace(/,/g, "").trim().match(/^[-+]?(\d*)\.?(\d*)(?:\s*(?:[x×*]\s*10\s*\^?\s*|e)([-+]?\d+))?/i);
      if (!m) return false;
      const digits = (m[1] + m[2]).replace(/^0+/, "");
      if (digits.replace(/0+$/, "").length < 2 && digits.length < 2) return false;
      const half = 0.5 * 10 ** (-(m[2] || "").length + (m[3] ? +m[3] : 0));
      return Math.abs(Math.abs(p.value) - Math.abs(v)) <= half * (1 + 1e-9) && (ignoreSign || Math.sign(p.value) === Math.sign(v));
    };
    if (!numClose(p.value, q.ans) && !roundedOK(st.value, q.ans)) {
      if (q.ans !== 0 && Math.sign(p.value) !== Math.sign(q.ans) && (numClose(-p.value, q.ans) || roundedOK(st.value, q.ans, true))) return { ok: false, msg: "The size is right but the <b>sign is wrong</b> — check the direction you chose as positive." };
      return { ok: false };
    }
    if (q.unit && !p.unit) return { ok: true, unitWarn: true };
    if (q.unit && p.unit && !unitMatches(p.unit, q.unit)) return { ok: false, msg: `Your number is right, but the unit <b>${p.unit}</b> is not correct for this quantity. Check the unit and try again.` };
    return { ok: true };
  }
  if (q.type === "wr") {
    const v = (st.value || "").trim(); if (v.length < 8) return { msg: "Write at least one full sentence.", none: true };
    const hits = q.keywords.filter(k => new RegExp(k, "i").test(v)).length;
    return { ok: hits >= q.need, msg: hits >= q.need ? "" : `Your answer is missing some key ideas (${hits}/${q.need} found). Add more detail.` };
  }
}

// ---------- confetti ----------
function confetti(el) {
  const r = el.getBoundingClientRect(), colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#22d3ee"];
  for (let i = 0; i < 28; i++) {
    const c = document.createElement("i"); c.className = "confetti";
    c.style.left = r.left + r.width / 2 + "px"; c.style.top = r.top + window.scrollY + "px"; c.style.background = colors[i % colors.length];
    c.style.setProperty("--dx", (Math.random() - 0.5) * 360 + "px"); c.style.setProperty("--dy", -(80 + Math.random() * 180) + "px"); c.style.setProperty("--r", Math.random() * 720 + "deg");
    document.body.appendChild(c); setTimeout(() => c.remove(), 1100);
  }
}

// ---------- quiz component ----------
// opts: { topic, states (shared map), onChange(), onEnd() }
function createQuiz(root, questions, opts = {}) {
  const states = opts.states || {}, saved = opts.topic ? Progress.get(opts.topic) : {};
  let i = 0;
  const S = q => {
    const st = states[q.key] || (states[q.key] = { tries: 0, status: saved[q.key] === "right" ? "done-before" : null });
    if (st.status === "given") { st.status = null; st.viewedSol = true; st.showSol = false; } // old "solution shown" → editable again
    if (!st.wrongVals) st.wrongVals = st.tries ? Array.from({ length: st.tries }, (_, k) => "old" + k) : [];
    return st;
  };
  // how many DIFFERENT wrong answers unlock the worked solution (true/false only has one wrong answer)
  const need = q => q.type === "tf" ? 1 : q.type === "mc" ? Math.min(3, q.options.length - 1) : 3;
  const unlocked = (q, st) => st.wrongVals.length >= need(q);
  const answerKey = (q, st) => q.type === "mc" || q.type === "tf" ? String(st.sel) : String(st.value || "").toLowerCase().replace(/\s+/g, " ").trim();
  const plain = h => String(h).replace(/<sup>(-?\d+)<\/sup>/g, "^$1").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  function finalLine(q) {
    const d = document.createElement("div"); d.innerHTML = q.solution;
    const lis = d.querySelectorAll("ol.steps > li");
    if (lis.length) { const last = lis[lis.length - 1].querySelector("div"); return last ? plain(last.innerHTML) : ""; }
    return "";
  }
  const MSG = {
    start: `<div class="fb neutral">Answer the question, then check your work.</div>`,
    changed: `<div class="fb neutral">Answer changed. Check the new answer when you are ready.</div>`
  };

  function answerHTML(q, st) {
    const locked = st.status === "right";
    if (q.type === "mc") return `<div class="qz-options">${q.options.map((o, k) => {
      let cls = st.sel === k ? "sel" : "";
      if (st.checked === k && st.lastOk === false) cls += " bad";
      if (st.status === "right" && st.sel === k) cls += " ok";
      return `<button class="qz-opt ${cls}" data-k="${k}" ${locked ? "disabled" : ""}><span>${LETTERS[k]}</span>${o}</button>`;
    }).join("")}</div>`;
    if (q.type === "tf") return `<div class="qz-options tf">${[true, false].map(v => {
      let cls = st.sel === v ? "sel" : "";
      if (st.checked === v && st.lastOk === false) cls += " bad";
      if (st.status === "right" && st.sel === v) cls += " ok";
      return `<button class="qz-opt ${cls}" data-v="${v}" ${locked ? "disabled" : ""}><span>${v ? "✔" : "✘"}</span>${v ? "True" : "False"}</button>`;
    }).join("")}</div>`;
    const box = st.lastOk === true || st.status === "right" ? "ok" : st.lastOk === false ? "bad" : "";
    if (q.type === "wr") return `<textarea class="qz-input ${box}" rows="4" placeholder="Type your answer in full sentences…" ${locked ? "disabled" : ""}>${st.value || ""}</textarea>`;
    const ph = q.type === "num" ? (q.exact ? "Type your answer exactly, e.g. 43.8" : q.unit ? `Your answer with unit, e.g. 12.5 ${q.unit}` : q.sci ? "e.g. 4.5 × 10^3" : "Your answer") : "Type the missing word…";
    return `<div class="qz-input-wrap"><input class="qz-input ${box}" type="text" value="${(st.value || "").replace(/"/g, "&quot;")}" placeholder="${ph}" ${locked ? "disabled" : ""} autocomplete="off">${q.type === "num" && q.unit ? `<span class="unit-tip">Include the unit!</span>` : ""}</div>`;
  }

  function render(animate) {
    const q = questions[i], st = S(q), t = TYPE_INFO[q.type];
    const canSol = unlocked(q, st); // unlocks ONLY after enough DIFFERENT wrong answers
    const triesLeft = Math.max(0, need(q) - st.wrongVals.length);
    const done = questions.filter(x => { const s2 = states[x.key]; return s2 && (s2.status === "right" || s2.status === "done-before"); }).length;
    const pct = Math.round(done / questions.length * 100);
    const vid = opts.video ? opts.video(q) : null;
    root.innerHTML = `
      <div class="qz ${animate ? "slide" : ""}">
        <div class="qz-progress" title="${done} of ${questions.length} correct"><div class="qz-progress-bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>
        <div class="qz-top">
          <span class="qz-count">Question <b>${i + 1}</b> of ${questions.length}</span>
          <span class="qz-type" style="--tc:${t.color}">${q.section ? q.section : `${t.icon} ${q.cls ? (q.type === "mc" ? "Class problem · choice" : "Class problem") : t.label}`}</span>${q.points ? `<span class="qz-pts">${q.points} pt${q.points > 1 ? "s" : ""}</span>` : ""}
          ${q.gen ? `<span class="qz-gen" title="Numbers are generated — press New numbers for a fresh set">🎲 generated</span>` : ""}
        </div>
        <div class="qz-map">${questions.map((x, k) => { const s = states[x.key] || {}; const c = s.status === "right" || (s.status === "done-before") ? "right" : s.viewedSol ? "given" : s.tries ? "tried" : ""; return `<button class="dot ${c} ${k === i ? "cur" : ""}" data-go="${k}" title="Question ${k + 1}">${k + 1}</button>`; }).join("")}</div>
        <div class="qz-q">${q.q.replace("___", '<span class="blank">______</span>')}</div>
        <div class="qz-answer-row ${vid ? "has-video" : ""}">
          <div><div class="qz-label">Your answer</div><div class="qz-answer">${answerHTML(q, st)}</div></div>
          ${vid ? `<a class="qz-video" href="https://www.youtube.com/results?search_query=${encodeURIComponent(vid + " physics")}" target="_blank" rel="noopener"><small>Related video</small><b>${vid}</b><span>YouTube · lesson videos</span><em>Watch on YouTube ↗</em></a>` : ""}
        </div>
        <div class="qz-status">${st.status === "right" ? (canSol ? "Worked solution is available." : "") : canSol ? "Worked solution is available." : `${triesLeft} distinct wrong value${triesLeft === 1 ? "" : "s"} remaining.`}</div>
        <div class="qz-feedback">${st.fb || MSG.start}</div>
        <div class="qz-hint ${st.showHint ? "" : "hidden"}">💡 <b>Hint:</b> ${q.hint || "Re-read the question carefully."}</div>
        <div class="qz-solution ${st.showSol ? "" : "hidden"}"><h4>📘 Worked Solution</h4>${q.solution}</div>
        <div class="qz-btns">
          <button class="btn qb prev" ${i === 0 ? "disabled" : ""}>◀ Previous</button>
          <button class="btn qb hint">💡 Hint</button>
          <button class="btn qb check" ${st.status === "right" ? "disabled" : ""}>✓ Check Answer</button>
          <button class="btn qb sol ${st.showSol ? "open" : ""}" ${canSol ? "" : "disabled"} title="${canSol ? (st.showSol ? "Hide the worked solution" : "Show the worked solution") : `Unlocks after ${triesLeft} more different wrong answer${triesLeft === 1 ? "" : "s"}`}">${canSol ? (st.showSol ? "🙈 Hide Solution" : "📘 Worked Solution") : "🔒 Worked Solution"}</button>
          <button class="btn qb next">${i === questions.length - 1 ? (opts.onEnd ? "Finish 🎉" : "Next ▶") : "Next ▶"}</button>
        </div>
      </div>`;
    const sol = root.querySelector(".qz-solution"), ol = sol.querySelector("ol.steps");
    if (ol) {
      const lis = [...ol.children];
      const work = document.createElement("div"); work.className = "sol-box sol-work"; work.innerHTML = `<small>Relationship and work</small>`;
      const fin = document.createElement("div"); fin.className = "sol-box sol-final"; fin.innerHTML = `<small>Final result and check</small>`;
      const last = lis.pop();
      if (lis.length) { const ol2 = document.createElement("ol"); ol2.className = "steps"; lis.forEach(li => ol2.appendChild(li)); work.appendChild(ol2); }
      const fd = document.createElement("div"); fd.className = "sol-final-text"; fd.innerHTML = last ? last.querySelector("div").innerHTML : ""; fin.appendChild(fd);
      ol.replaceWith(...(lis.length ? [work, fin] : [fin]));
    } else {
      const box = document.createElement("div"); box.className = "sol-box sol-work"; box.innerHTML = `<small>Explanation</small>`;
      [...sol.childNodes].filter(n => !(n.tagName === "H4")).forEach(n => box.appendChild(n)); sol.appendChild(box);
    }
    bind();
  }

  function bind() {
    const q = questions[i], st = S(q);
    root.querySelectorAll(".qz-opt").forEach(b => b.onclick = () => {
      const wasChecked = st.lastOk !== null && st.lastOk !== undefined;
      st.sel = q.type === "mc" ? +b.dataset.k : b.dataset.v === "true"; st.lastOk = null; st.checked = null; st.showSol = false;
      st.fb = wasChecked || st.fb ? MSG.changed : "";
      render(); opts.onSave && opts.onSave();
    });
    const inp = root.querySelector(".qz-input");
    if (inp) {
      let saveT;
      inp.oninput = () => {
        st.value = inp.value;
        if (st.lastOk === true || st.lastOk === false || (st.fb && st.fb !== MSG.changed)) {
          st.lastOk = null; inp.classList.remove("ok", "bad");
          st.fb = MSG.changed; root.querySelector(".qz-feedback").innerHTML = MSG.changed;
        }
        if (st.showSol) { // start typing → hide the solution again (the button stays unlocked)
          st.showSol = false;
          root.querySelector(".qz-solution").classList.add("hidden");
          const sb = root.querySelector(".qb.sol"); sb.classList.remove("open"); sb.innerHTML = "📘 Worked Solution"; sb.title = "Show the worked solution";
        } clearTimeout(saveT); saveT = setTimeout(() => opts.onSave && opts.onSave(), 400); };
      inp.onkeydown = e => { if (e.key === "Enter" && q.type !== "wr") check(); };
    }
    root.querySelector(".prev").onclick = () => { if (i > 0) { i--; render(true); } };
    root.querySelector(".next").onclick = () => { if (i < questions.length - 1) { i++; render(true); } else if (opts.onEnd) opts.onEnd(); };
    root.querySelector(".hint").onclick = () => { st.showHint = !st.showHint; render(); opts.onSave && opts.onSave(); };
    root.querySelector(".sol").onclick = () => {
      if (!unlocked(q, st)) return;
      st.showSol = !st.showSol;
      if (st.showSol && st.status !== "right") st.viewedSol = true; // in the exam, a viewed solution scores 0
      render(); opts.onChange && opts.onChange(); opts.onSave && opts.onSave();
    };
    root.querySelector(".check").onclick = check;
    root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { i = +b.dataset.go; render(true); });
  }

  function check() {
    const q = questions[i], st = S(q), r = checkAnswer(q, st);
    if (r.none) { st.fb = `<div class="fb info">${r.msg}</div>`; render(); return; }
    st.checked = st.sel; st.lastOk = r.ok;
    if (r.ok) {
      st.status = "right";
      const fl = finalLine(q);
      st.fb = `<div class="fb good">✓ <b>Correct.</b> ${fl}</div>` + (r.unitWarn ? `<div class="fb warn">⚠️ <b>Correct here, but you forgot the unit!</b> On the calculator this answer counts as right, but <b>on a test or exam an answer without a unit will be marked wrong.</b> Write it as <b>${q.answerText || withUnit(q.ans, q.unit)}</b>.</div>` : "");
      if (opts.topic) Progress.set(opts.topic, q.key, "right");
      render();
      confetti(root.querySelector(".check"));
    } else {
      const k = answerKey(q, st), repeat = st.wrongVals.includes(k);
      const wasLocked = !unlocked(q, st);
      if (!repeat) st.wrongVals.push(k);
      st.tries = st.wrongVals.length;
      const extra = r.msg ? `<div class="fb-detail">${r.msg}</div>` : "";
      if (repeat) st.fb = `<div class="fb bad">Not yet. You already tried that answer — it doesn't count again. Try a different value.${extra}</div>`;
      else if (wasLocked && unlocked(q, st)) st.fb = `<div class="fb bad">Not yet. Recheck your response.${extra}<div class="fb-detail">The <b>📘 Worked Solution</b> is now available — keep trying, or open it when you're ready.</div></div>`;
      else st.fb = `<div class="fb bad">Not yet. Recheck your response.${extra}</div>`;
      render();
      const box = root.querySelector(".qz-answer"); box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
    }
    opts.onChange && opts.onChange();
    opts.onSave && opts.onSave();
  }

  render();
  return { go: k => { i = k; render(true); } };
}
