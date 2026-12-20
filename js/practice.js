(function () {
  const app = document.getElementById("app");
  const $ = x => document.getElementById(x);
  const id = new URLSearchParams(location.search).get("id");
  const isExam = id === "midterm";
  const topic = isExam ? null : topicById(id);
  if (!isExam && !topic) return renderHub();

  // ---------- saved work (answers, tries, hints… restored when you come back) ----------
  const KEYW = "physlab-work-" + id;
  const work = (() => { try { return JSON.parse(localStorage.getItem(KEYW)) || {}; } catch (e) { return {}; } })();
  let epoch = work.epoch || 0, version = work.version || 1;
  const states = work.states || {};
  let bar;
  function saveWork() {
    try { localStorage.setItem(KEYW, JSON.stringify({ epoch, version, states, at: Date.now() })); bar && bar.saved(); }
    catch (e) { /* storage full or blocked */ }
  }

  // ---------- the midterm exam (same format as the real MEX) ----------
  const SECTIONS = [
    { k: "mc", label: "🔘 Multiple choice", n: 20, pts: 1 }, { k: "tf", label: "⚖️ True / False", n: 10, pts: 1 },
    { k: "fib", label: "✍️ Fill in the blank", n: 10, pts: 1 }, { k: "sr", label: "📝 Short response", n: 10, pts: 1 },
    { k: "ps", label: "🧮 Problem solving", n: 10, pts: 4 }, { k: "ct", label: "🧠 Critical thinking", n: 2, pts: 5 }
  ];
  function buildExam(ver) {
    const pools = { mc: [], tf: [], fib: [], sr: [], ps: [], ct: [] };
    MIDTERM.lessons.forEach(L => buildQuestions(L, ver).forEach(q => {
      const x = { ...q, key: `${L}:${q.key}`, lesson: L };
      if (q.cls) { if (q.type === "num" && !q.exact && !q.sci) pools.ps.push(x); else if (q.type === "mc") pools.ct.push(x); }
      else if (q.type === "mc" && !q.gen) pools.mc.push(x);
      else if (q.type === "tf") pools.tf.push(x);
      else if (q.type === "fib") pools.fib.push(x);
      else if (q.type === "wr") pools.sr.push(x);
    }));
    const pick = (pool, n, salt) => { // spread across lessons, seeded by the exam version
      const by = {}; seededShuffle(pool, hashStr("mex" + ver + salt)).forEach(q => (by[q.lesson] = by[q.lesson] || []).push(q));
      const lessons = seededShuffle(Object.keys(by), hashStr("order" + ver + salt)), out = [];
      while (out.length < n && lessons.some(l => by[l].length)) for (const l of lessons) { if (by[l].length && out.length < n) out.push(by[l].shift()); }
      return out;
    };
    return SECTIONS.flatMap(sec => pick(pools[sec.k], sec.n, sec.k).map(q => ({ ...q, sec: sec.k, points: sec.pts, section: `${sec.label} · ${(topicById(q.lesson) || {}).cls ? "Lesson " + topicById(q.lesson).cls : ""}` })));
  }
  const earned = q => { const s = states[q.key]; if (!s || s.status !== "right" || s.viewedSol) return 0; return s.tries ? q.points / 2 : q.points; };

  // ---------- page ----------
  let tab = "all";
  let questions = isExam ? buildExam(version) : buildQuestions(topic.id, epoch);
  const fs = isExam ? [] : formulasFor(topic.id);
  const color = isExam ? "#7c3aed" : Q_COLORS[topic.q];
  document.body.style.setProperty("--qc", color);
  document.title = `${isExam ? MIDTERM.title : topic.title} · Practice · PhysicsLab`;
  const idx = isExam ? -1 : TOPICS.indexOf(topic), prev = TOPICS[idx - 1], next = isExam ? null : TOPICS[idx + 1];

  app.innerHTML = `
    <section class="lesson-banner ${isExam ? "exam-banner" : ""}" style="--qc:${color}">
      <div class="banner-inner">
        <div>
          ${isExam ? `<span class="qbadge">Lessons 1.3 – 3.4 · 100 points</span><h1>🎯 Midterm (MEX) Practice Exam</h1><p>Same format as the real exam: 20 multiple choice, 10 true/false, 10 fill-in, 10 short response, 40 points of problem solving and 10 points of critical thinking.</p>`
            : `<span class="qbadge">Quarter ${topic.q} · Lesson ${topic.num}</span>${topic.cls ? `<span class="qbadge cls">📘 Class lesson ${topic.cls}</span>` : ""}<h1>${topic.title}</h1><p>${Q_TITLES[topic.q]}</p>`}
        </div>
        <div class="banner-actions">
          <button class="btn btn-white" onclick="openLessonPicker()">📚 Review · All Lessons</button>
          ${isExam ? `<button class="btn btn-white-o" id="new-exam">🎲 New exam version</button>` : ""}
          ${!isExam && topic.sim ? `<a class="btn btn-white-o" href="lesson.html?id=${topic.id}">🧪 Open Simulation</a>` : ""}
          ${fs.length ? `<a class="btn btn-white-o" href="solver.html?lesson=${topic.id}">🧮 Equation Solver</a>` : ""}
        </div>
      </div>
      ${isExam ? "" : `<div class="banner-nav">
        ${prev ? `<a href="practice.html?id=${prev.id}">◀ ${prev.title}</a>` : "<span></span>"}
        ${next ? `<a href="practice.html?id=${next.id}">${next.title} ▶</a>` : "<span></span>"}
      </div>`}
    </section>
    <div id="workbar"></div>
    <div class="practice-layout">
      <div>
        <div class="type-tabs" id="type-tabs"></div>
        <div id="quiz"></div>
      </div>
      <aside class="practice-side">
        <div class="side-card score-card"><h2>🏆 ${isExam ? "Exam score" : "Your progress"}</h2><div id="score"></div></div>
        ${fs.length ? `<div class="side-card"><h2>📐 Formulas for this lesson</h2>${fs.map(f => `<a class="formula-mini" href="solver.html?f=${f.id}"><span>${f.name}</span><b>${eqHTML(f)}</b></a>`).join("")}</div>` : ""}
        <div class="side-card tips"><h2>ℹ️ How it works</h2><ul>
          <li><b class="g">Green box</b> = correct, <b class="r">red box</b> = incorrect.</li>
          <li>The <b>Worked Solution</b> unlocks after <b>3 different wrong answers</b> (typing the same wrong answer again doesn't count). It never opens by itself, and it hides again when you change your answer.</li>
          <li>📘 <b>Class problems</b> come from your lesson slides. Use <b>g = 9.81 m/s²</b>.</li>
          <li>Rounding answers are checked digit by digit, using the class rule: an exact 5 rounds to make the kept digit <b>even</b>.</li>
          <li>Number answers without a unit are counted here, but <b>on the exam you need the unit!</b></li>
          ${isExam ? `<li>Points: full marks for a correct first try, half marks after a wrong try, 0 if you opened the solution.</li>` : ""}
          <li>Your work is <b>saved automatically</b>. Use <b>Export PDF</b> to print it or save it.</li></ul></div>
      </aside>
    </div>`;

  bar = createWorkBar($("workbar"), {
    resetTitle: isExam ? "Clear all your exam answers" : "Clear all your answers for this lesson",
    onReset() {
      if (!confirm(`Reset ${isExam ? "the whole practice exam" : `“${topic.title}”`}? All your answers, tries and progress here will be cleared.`)) return;
      Object.keys(states).forEach(k => delete states[k]);
      try { const all = Progress.all(); delete all[id]; localStorage.setItem("physlab-progress", JSON.stringify(all)); } catch (e) {}
      epoch = 0; questions = isExam ? buildExam(version) : buildQuestions(topic.id, epoch);
      saveWork(); renderTabs(); renderQuiz();
    },
    onExport: exportPDF
  });
  if (work.at) bar.saved(work.at);
  if (isExam) $("new-exam").onclick = () => {
    if (Object.keys(states).length && !confirm("Start a new exam version? Your current answers will be cleared.")) return;
    Object.keys(states).forEach(k => delete states[k]); version++; questions = buildExam(version); tab = "all"; saveWork(); renderTabs(); renderQuiz();
  };

  function filtered() {
    if (tab === "all") return questions;
    if (isExam) return questions.filter(q => q.sec === tab);
    if (tab === "cls") return questions.filter(q => q.cls);
    return questions.filter(q => !q.cls && (q.type === tab || (tab === "frq" && (q.type === "num" || q.type === "wr"))));
  }
  function renderTabs() {
    let defs;
    if (isExam) defs = [["all", "🌈 Whole exam", questions.length], ...SECTIONS.map(s => [s.k, s.label, questions.filter(q => q.sec === s.k).length])];
    else {
      const c = countTypes(questions.filter(q => !q.cls));
      defs = [["all", "🌈 All", questions.length], ["cls", "📘 Class problems", questions.filter(q => q.cls).length], ["mc", "🔘 Multiple Choice", c.mc], ["fib", "✍️ Fill in the Blank", c.fib], ["tf", "⚖️ True / False", c.tf], ["frq", "🧮 Free Response", c.frq]];
    }
    $("type-tabs").innerHTML = defs.filter(d => d[2]).map(([k, l, n]) => `<button data-t="${k}" class="${tab === k ? "active" : ""} ${k === "cls" ? "cls-tab" : ""}">${l}<span>${n}</span></button>`).join("") +
      (!isExam && questions.some(q => q.gen) ? `<button class="regen" id="regen" title="Make new numbers for the generated calculation questions">🎲 New numbers</button>` : "");
    document.querySelectorAll("#type-tabs [data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; renderTabs(); renderQuiz(); });
    const rg = $("regen");
    if (rg) rg.onclick = () => { epoch++; questions.filter(q => q.gen).forEach(q => delete states[q.key]); questions = buildQuestions(topic.id, epoch); saveWork(); renderQuiz(); };
  }
  function renderQuiz() {
    createQuiz($("quiz"), filtered(), {
      topic: id, states, onChange: renderScore, onSave: saveWork,
      video: q => isExam ? (topicById(q.lesson) || {}).title : topic.title,
      onEnd: isExam ? () => { renderScore(); alert(`Exam finished! Your score: ${scoreText()}`); } : next ? () => { if (confirm(`Great work! Go to the next lesson: ${next.title}?`)) location.href = `practice.html?id=${next.id}`; } : null
    });
    renderScore();
  }
  const scoreText = () => `${questions.reduce((a, q) => a + earned(q), 0)} / ${questions.reduce((a, q) => a + q.points, 0)} points`;
  function renderScore() {
    if (isExam) {
      const total = questions.reduce((a, q) => a + q.points, 0), got = questions.reduce((a, q) => a + earned(q), 0), pct = Math.round(got / total * 100);
      const answered = questions.filter(q => states[q.key] && (states[q.key].status === "right" || states[q.key].viewedSol)).length;
      $("score").innerHTML = `<div class="ring" style="--p:${pct}"><span>${got}</span></div><p><b>${got}</b> of ${total} points · ${answered}/${questions.length} done</p>
        <div class="sec-scores">${SECTIONS.map(s => { const qs = questions.filter(q => q.sec === s.k); return `<div><span>${s.label}</span><b>${qs.reduce((a, q) => a + earned(q), 0)} / ${qs.reduce((a, q) => a + q.points, 0)}</b></div>`; }).join("")}</div>`;
      return;
    }
    const total = questions.length, right = questions.filter(q => (states[q.key] && states[q.key].status === "right") || Progress.get(id)[q.key] === "right").length;
    const pct = Math.round(right / total * 100), c = countTypes(questions);
    $("score").innerHTML = `
      <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
      <p><b>${right}</b> of ${total} correct</p>
      <div class="type-counts">${c.cls ? `<span>📘 ${c.cls} class</span>` : ""}<span>🔘 ${c.mc} MC</span><span>✍️ ${c.fib} blanks</span><span>⚖️ ${c.tf} T/F</span><span>🧮 ${c.frq} FRQ</span></div>`;
  }

  // ---------- Export PDF ----------
  function exportPDF() {
    const withSol = confirm("Include the correct answers and worked solutions?\n\nOK = yes (answer key / review sheet)\nCancel = questions and your answers only");
    const esc = t => String(t ?? "").replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    const list = questions;
    let lastSec = null, n = 0;
    const items = list.map(q => {
      const s = states[q.key] || {}; n++;
      const status = s.status === "right" ? `<span class="st ok">✓ Correct${s.tries ? ` (after ${s.tries} wrong ${s.tries > 1 ? "tries" : "try"})` : ""}</span>` : s.viewedSol ? `<span class="st given">Solution viewed after ${s.tries} wrong tries</span>` : s.tries ? `<span class="st bad">✗ ${s.tries} wrong ${s.tries > 1 ? "tries" : "try"}</span>` : `<span class="st none">Not answered</span>`;
      let mine = "—", correct = "";
      if (q.type === "mc") { mine = s.sel != null ? esc(q.options[s.sel]).replace(/&lt;(\/?(sup|sub|i|b))&gt;/g, "<$1>") : "—"; correct = q.options[q.answer]; }
      else if (q.type === "tf") { mine = s.sel == null ? "—" : s.sel ? "True" : "False"; correct = q.answer ? "True" : "False"; }
      else if (q.type === "fib") { mine = esc(s.value) || "—"; correct = q.accept[0]; }
      else if (q.type === "num") { mine = esc(s.value) || "—"; correct = q.answerText || (q.exact ? q.exact[0] : withUnit(q.ans, q.unit)); }
      else if (q.type === "wr") { mine = esc(s.value) || "—"; correct = "see the model answer below"; }
      const head = isExam && q.sec !== lastSec ? `<h2>${SECTIONS.find(x => x.k === q.sec).label} (${SECTIONS.find(x => x.k === q.sec).n} × ${q.points} pt${q.points > 1 ? "s" : ""})</h2>` : "";
      lastSec = q.sec;
      const opts = q.type === "mc" ? `<ol class="opts" type="A">${q.options.map((o, k) => `<li class="${withSol && k === q.answer ? "c" : ""} ${s.sel === k ? "p" : ""}">${o}</li>`).join("")}</ol>` : "";
      return `${head}<div class="q"><div class="qh"><span>${n}. ${q.points ? `<small>${q.points} pt${q.points > 1 ? "s" : ""}</small>` : ""}</span>${status}</div>
        <div>${q.q.replace("___", "______")}</div>${opts}
        <div class="ans">Your answer: <b>${mine}</b>${withSol ? `<br>Correct answer: <b>${correct}</b>` : ""}</div>
        ${withSol ? `<div class="sol"><b>Worked solution</b>${q.solution}</div>` : ""}</div>`;
    }).join("");
    const title = isExam ? MIDTERM.title : `${topic.title} — Practice`;
    const right = list.filter(q => (states[q.key] || {}).status === "right").length;
    printDocument(title, `
      <h1>${title}</h1>
      <div class="meta"><span>${isExam ? "Lessons <b>1.3 – 3.4</b>" : `Quarter <b>${topic.q}</b>${topic.cls ? ` · Class lesson <b>${topic.cls}</b>` : ""}`}</span><span>Date: <b>${new Date().toLocaleDateString()}</b></span><span>Questions: <b>${list.length}</b></span>
        <span class="score">${isExam ? `Score: ${scoreText()}` : `Correct: ${right} / ${list.length}`}</span></div>
      <div class="name">Name: <span>&nbsp;</span> &nbsp; Class: <span style="min-width:90px">&nbsp;</span></div>
      ${items}`);
  }

  renderTabs(); renderQuiz();

  // ---------- review hub (all lessons) ----------
  function renderHub() {
    const mexQs = MIDTERM.lessons.length;
    let mexWork = {}; try { mexWork = JSON.parse(localStorage.getItem("physlab-work-midterm")) || {}; } catch (e) {}
    const mexDone = Object.values(mexWork.states || {}).filter(s => s.status === "right" || s.viewedSol).length;
    app.innerHTML = `
      <section class="tool-hero" style="--g1:#ec4899;--g2:#f59e0b">
        <h1>✏️ Practice &amp; Review</h1>
        <p>Choose any lesson from the whole year. Every lesson has multiple choice, fill-in-the-blank, true/false and free-response questions, plus 📘 class problems from your lesson slides, all with hints and worked solutions.</p>
        <button class="btn btn-white" onclick="openLessonPicker()">📚 Review · All Lessons</button>
      </section>
      <a class="exam-card" href="practice.html?id=midterm">
        <span class="ec-icon">🎯</span>
        <span class="ec-body"><b>Midterm (MEX) Practice Exam</b><small>Class lessons 1.3 – 3.4 (${mexQs} lessons) · 62 questions · 100 points · same sections as the real exam</small></span>
        <span class="ec-go">${mexDone ? `${mexDone}/62 done · Continue ▶` : "Start ▶"}</span>
      </a>
      <div class="hub">${[1, 2, 3, 4].map(q => `
        <section class="hub-quarter" style="--qc:${Q_COLORS[q]}">
          <h2><span class="qbadge">Quarter ${q}</span> ${Q_TITLES[q]}</h2>
          <div class="hub-grid">${TOPICS.filter(t => t.q === q).map(t => {
            const qs = buildQuestions(t.id), c = countTypes(qs), done = Progress.correct(t.id), pct = Math.round(done / qs.length * 100);
            return `<a class="hub-card" href="practice.html?id=${t.id}">
              <span class="hub-num">${q}.${t.num}${t.cls ? ` <em class="cls-chip">📘 Class ${t.cls}</em>` : ""}</span>
              <h3>${t.title}</h3>
              <div class="type-counts">${c.cls ? `<span>📘 ${c.cls}</span>` : ""}<span>🔘 ${c.mc}</span><span>✍️ ${c.fib}</span><span>⚖️ ${c.tf}</span><span>🧮 ${c.frq}</span></div>
              <div class="bar"><i style="width:${pct}%"></i></div>
              <small>${done} / ${qs.length} correct</small>
            </a>`;
          }).join("")}</div>
        </section>`).join("")}</div>`;
  }
})();
