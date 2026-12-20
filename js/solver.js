(function () {
  const $ = id => document.getElementById(id);
  const p = new URLSearchParams(location.search);
  let lesson = p.get("lesson") || "", cur = formulaById(p.get("f")) || (lesson && formulasFor(lesson)[0]) || FORMULAS[0], unknown = firstSym(cur), probSeed = Date.now() % 100000;

  const withF = TOPICS.filter(t => formulasFor(t.id).length);
  $("lesson-sel").innerHTML = `<option value="">All lessons (${FORMULAS.length} formulas)</option>` +
    [1, 2, 3, 4].map(q => `<optgroup label="Quarter ${q}">${withF.filter(t => t.q === q).map(t => `<option value="${t.id}">${q}.${t.num} ${t.title}</option>`).join("")}</optgroup>`).join("");
  $("lesson-sel").value = lesson;
  $("lesson-sel").onchange = e => { lesson = e.target.value; const fs = lesson ? formulasFor(lesson) : FORMULAS; if (!fs.includes(cur)) pick(fs[0]); renderList(); };
  $("f-search").oninput = renderList;
  $("new-probs").onclick = () => { probSeed++; renderProblems(); };

  function renderList() {
    const term = $("f-search").value.toLowerCase();
    const fs = (lesson ? formulasFor(lesson) : FORMULAS).filter(f => !term || f.name.toLowerCase().includes(term));
    $("f-list").innerHTML = fs.map(f => {
      const t = topicById(f.lessons[0]);
      return `<button class="f-item ${f === cur ? "active" : ""}" data-f="${f.id}" style="--qc:${Q_COLORS[t.q]}"><span>${f.name}</span><b>${eqHTML(f)}</b></button>`;
    }).join("") || `<p class="muted">No formulas found.</p>`;
    $("f-list").querySelectorAll("[data-f]").forEach(b => b.onclick = () => { pick(formulaById(b.dataset.f)); renderList(); });
  }
  function pick(f) { cur = f; unknown = firstSym(f); renderSolver(); renderProblems(); history.replaceState(null, "", `?f=${f.id}${lesson ? "&lesson=" + lesson : ""}`); }

  function unitSelect(v, k) {
    if (!v[3]) return v[2] ? `<span class="unit-fixed">${v[2]}</span>` : "";
    return `<select data-u="${k}">${UNITS[v[3]].units.map(u => `<option ${u[0] === v[2] ? "selected" : ""}>${u[0]}</option>`).join("")}</select>`;
  }
  function renderSolver() {
    const f = cur, t = topicById(f.lessons[0]);
    const known = Object.keys(f.vars).filter(k => k !== unknown);
    $("solver").innerHTML = `
      <div class="sv-head" style="--qc:${Q_COLORS[t.q]}">
        <div><span class="qbadge">${f.lessons.map(l => topicById(l).title).join(" · ")}</span><h2>${f.name}</h2></div>
        <div class="big-eq">${eqHTML(f)}</div>
      </div>
      <div class="sv-row"><span class="sv-label">Solve for:</span>${Object.keys(f.solve).map(k => `<button class="chip ${k === unknown ? "active" : ""}" data-s="${k}"><i>${f.vars[k][0]}</i> <small>${f.vars[k][1]}</small></button>`).join("")}</div>
      ${unknown !== firstSym(f) ? `<div class="sv-rearranged">Rearranged: ${eqHTML(f, unknown)}</div>` : ""}
      <div class="sv-inputs">${known.map(k => { const v = f.vars[k]; return `
        <label class="sv-in"><span><i>${v[0]}</i> — ${v[1]}</span>
          <div><input type="text" inputmode="decimal" data-k="${k}" placeholder="value" value="${k === "g" && v === G ? "9.8" : ""}">${unitSelect(v, k)}</div></label>`; }).join("")}
      </div>
      <div class="sv-btns"><button class="btn btn-solid btn-lg" id="solve">🧮 Solve step by step</button><button class="btn btn-ghost" id="example">🎲 Example values</button><button class="btn btn-ghost" id="clear">Clear</button></div>
      <div id="sv-out"></div>`;
    $("solver").querySelectorAll("[data-s]").forEach(b => b.onclick = () => { unknown = b.dataset.s; renderSolver(); });
    $("solve").onclick = solve;
    $("clear").onclick = renderSolver;
    $("example").onclick = () => {
      const pr = genProblem(f, unknown, mulberry32(Date.now() % 1e9));
      if (!pr) return;
      known.forEach(k => { const inp = $("solver").querySelector(`[data-k="${k}"]`); inp.value = +pr.values[k].toPrecision(4); const s = $("solver").querySelector(`[data-u="${k}"]`); if (s) s.value = f.vars[k][2]; });
      solve();
    };
    $("solver").querySelectorAll("input").forEach(i => i.onkeydown = e => { if (e.key === "Enter") solve(); });
  }
  function solve() {
    const f = cur, values = {}, conv = [], missing = [];
    for (const k of Object.keys(f.vars)) {
      if (k === unknown) continue;
      const inp = $("solver").querySelector(`[data-k="${k}"]`), pa = parseAnswer(inp.value);
      if (!pa || inp.value.trim() === "") { missing.push(f.vars[k][0]); inp.classList.add("bad"); continue; }
      inp.classList.remove("bad");
      let v = pa.value; const sel = $("solver").querySelector(`[data-u="${k}"]`);
      if (sel && sel.value !== f.vars[k][2]) {
        const si = convert(v, sel.value, f.vars[k][2], f.vars[k][3]);
        conv.push(`<i>${f.vars[k][0]}</i>: ${fmtNum(v)} ${sel.value} = ${fmtNum(si)} ${f.vars[k][2]}`); v = si;
      }
      values[k] = v;
    }
    const out = $("sv-out");
    if (missing.length) { out.innerHTML = `<div class="fb bad">Please enter a value for: <b>${missing.join(", ")}</b></div>`; return; }
    const ans = f.solve[unknown][1](values);
    if (!isFinite(ans)) { out.innerHTML = `<div class="fb bad">These values don't give a real answer (for example, dividing by zero or the square root of a negative number). Check your numbers.</div>`; return; }
    const r = solutionSteps(f, unknown, values, conv), u = f.vars[unknown];
    let extra = "";
    if (u[3] && UNITS[u[3]].units.length > 1) extra = `<div class="also">Also equal to: ${UNITS[u[3]].units.filter(x => x[0] !== u[2]).slice(0, 4).map(x => `<span>${fmtNum(convert(ans, u[2], x[0], u[3]))} ${x[0]}</span>`).join("")}</div>`;
    out.innerHTML = `<div class="answer-big">${u[0]} = ${withUnit(ans, u[2])}</div>${r.html}${extra}${f.note ? `<p class="muted">${f.note}</p>` : ""}`;
  }

  function renderProblems() {
    const f = cur, solvable = Object.keys(f.solve), list = [];
    for (let i = 0; i < 5; i++) { const pr = genProblem(f, solvable[i % solvable.length], mulberry32(probSeed * 977 + i * 31337)); if (pr) list.push(pr); }
    $("probs").innerHTML = list.map((pr, i) => `
      <div class="prob" data-i="${i}">
        <div class="prob-q"><span class="pnum">${i + 1}</span><div class="pq">${pr.q}</div></div>
        <div class="prob-row"><input type="text" placeholder="${pr.unit ? "Answer with unit, e.g. 12 " + pr.unit : "Your answer"}"><button class="btn btn-ghost chk">✓ Check</button><button class="btn btn-solid show">👁 Show answer</button></div>
        <div class="prob-fb"></div>
        <div class="prob-ans hidden"><div class="answer-big sm">${pr.formula.vars[pr.unknown][0]} = ${withUnit(pr.ans, pr.unit)}</div>${pr.steps}</div>
      </div>`).join("");
    $("probs").querySelectorAll(".prob").forEach(el => {
      const pr = list[+el.dataset.i], inp = el.querySelector("input"), fb = el.querySelector(".prob-fb");
      el.querySelector(".show").onclick = e => { const a = el.querySelector(".prob-ans"); a.classList.toggle("hidden"); e.target.textContent = a.classList.contains("hidden") ? "👁 Show answer" : "🙈 Hide answer"; };
      const chk = () => {
        const r = checkAnswer({ type: "num", ans: pr.ans, unit: pr.unit }, { value: inp.value });
        inp.classList.remove("ok", "bad");
        if (r.none) { fb.innerHTML = `<div class="fb info">${r.msg}</div>`; return; }
        inp.classList.add(r.ok ? "ok" : "bad");
        fb.innerHTML = r.ok ? `<div class="fb good">✅ Correct!</div>${r.unitWarn ? `<div class="fb warn">⚠️ <b>Correct here, but you forgot the unit!</b> On the calculator this answer counts as right, but <b>on a test or exam an answer without a unit will be marked wrong.</b> Write it as <b>${withUnit(pr.ans, pr.unit)}</b>.</div>` : ""}` : `<div class="fb bad">❌ Not quite. ${r.msg || "Try again or press Show answer."}</div>`;
        if (r.ok) confetti(el.querySelector(".chk"));
      };
      el.querySelector(".chk").onclick = chk; inp.onkeydown = e => { if (e.key === "Enter") chk(); };
    });
  }
  renderList(); renderSolver(); renderProblems();
})();
