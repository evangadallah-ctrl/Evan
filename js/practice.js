(function () {
  const app = document.getElementById("app");
  const id = new URLSearchParams(location.search).get("id");
  const topic = topicById(id);
  if (!topic) return renderHub();

  // ---------- one lesson ----------
  const color = Q_COLORS[topic.q];
  document.body.style.setProperty("--qc", color);
  document.title = `${topic.title} · Practice · PhysicsLab`;
  const idx = TOPICS.indexOf(topic), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
  let epoch = 0, tab = "all";
  const states = {};
  let questions = buildQuestions(topic.id, epoch);
  const fs = formulasFor(topic.id);

  app.innerHTML = `
    <section class="lesson-banner" style="--qc:${color}">
      <div class="banner-inner">
        <div>
          <span class="qbadge">Quarter ${topic.q} · Lesson ${topic.num}</span>
          <h1>${topic.title}</h1>
          <p>${Q_TITLES[topic.q]}</p>
        </div>
        <div class="banner-actions">
          <button class="btn btn-white" onclick="openLessonPicker()">📚 Review · All Lessons</button>
          ${topic.sim ? `<a class="btn btn-white-o" href="lesson.html?id=${topic.id}">🧪 Open Simulation</a>` : ""}
          ${fs.length ? `<a class="btn btn-white-o" href="solver.html?lesson=${topic.id}">🧮 Equation Solver</a>` : ""}
        </div>
      </div>
      <div class="banner-nav">
        ${prev ? `<a href="practice.html?id=${prev.id}">◀ ${prev.title}</a>` : "<span></span>"}
        ${next ? `<a href="practice.html?id=${next.id}">${next.title} ▶</a>` : "<span></span>"}
      </div>
    </section>
    <div class="practice-layout">
      <div>
        <div class="type-tabs" id="type-tabs"></div>
        <div id="quiz"></div>
      </div>
      <aside class="practice-side">
        <div class="side-card score-card"><h2>🏆 Your progress</h2><div id="score"></div></div>
        ${fs.length ? `<div class="side-card"><h2>📐 Formulas for this lesson</h2>${fs.map(f => `<a class="formula-mini" href="solver.html?f=${f.id}"><span>${f.name}</span><b>${eqHTML(f)}</b></a>`).join("")}</div>` : ""}
        <div class="side-card tips"><h2>ℹ️ How it works</h2><ul>
          <li><b class="g">Green box</b> = correct, <b class="r">red box</b> = incorrect.</li>
          <li>The <b>Worked Solution</b> unlocks after <b>3 incorrect tries</b> (or a correct answer).</li>
          <li>Number answers without a unit are counted, but remember: <b>on a quiz or test you need the unit!</b></li>
          <li>🎲 Generated questions get new numbers when you press <b>New numbers</b>.</li></ul></div>
      </aside>
    </div>`;

  function renderTabs() {
    const c = countTypes(questions);
    const defs = [["all", "🌈 All", questions.length], ["mc", "🔘 Multiple Choice", c.mc], ["fib", "✍️ Fill in the Blank", c.fib], ["tf", "⚖️ True / False", c.tf], ["frq", "🧮 Free Response", c.frq]];
    document.getElementById("type-tabs").innerHTML = defs.filter(d => d[2]).map(([k, l, n]) => `<button data-t="${k}" class="${tab === k ? "active" : ""}">${l}<span>${n}</span></button>`).join("") +
      (questions.some(q => q.gen) ? `<button class="regen" id="regen" title="Make new numbers for the generated calculation questions">🎲 New numbers</button>` : "");
    document.querySelectorAll("#type-tabs [data-t]").forEach(b => b.onclick = () => { tab = b.dataset.t; renderTabs(); renderQuiz(); });
    const rg = document.getElementById("regen");
    if (rg) rg.onclick = () => { epoch++; questions.filter(q => q.gen).forEach(q => delete states[q.key]); questions = buildQuestions(topic.id, epoch); renderQuiz(); };
  }
  function renderQuiz() {
    const list = questions.filter(q => tab === "all" || q.type === tab || (tab === "frq" && (q.type === "num" || q.type === "wr")));
    createQuiz(document.getElementById("quiz"), list, { topic: topic.id, states, onChange: renderScore, onEnd: next ? () => { if (confirm(`Great work! Go to the next lesson: ${next.title}?`)) location.href = `practice.html?id=${next.id}`; } : null });
    renderScore();
  }
  function renderScore() {
    const total = questions.length, right = questions.filter(q => (states[q.key] && states[q.key].status === "right") || Progress.get(topic.id)[q.key] === "right").length;
    const pct = Math.round(right / total * 100), c = countTypes(questions);
    document.getElementById("score").innerHTML = `
      <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
      <p><b>${right}</b> of ${total} correct</p>
      <div class="type-counts"><span>🔘 ${c.mc} MC</span><span>✍️ ${c.fib} blanks</span><span>⚖️ ${c.tf} T/F</span><span>🧮 ${c.frq} FRQ</span></div>`;
  }
  renderTabs(); renderQuiz();

  // ---------- review hub (all lessons) ----------
  function renderHub() {
    app.innerHTML = `
      <section class="tool-hero" style="--g1:#ec4899;--g2:#f59e0b">
        <h1>✏️ Practice &amp; Review</h1>
        <p>Choose any lesson from the whole year. Every lesson has lots of multiple choice, fill-in-the-blank, true/false and free-response questions with hints and worked solutions.</p>
        <button class="btn btn-white" onclick="openLessonPicker()">📚 Review · All Lessons</button>
      </section>
      <div class="hub">${[1, 2, 3, 4].map(q => `
        <section class="hub-quarter" style="--qc:${Q_COLORS[q]}">
          <h2><span class="qbadge">Quarter ${q}</span> ${Q_TITLES[q]}</h2>
          <div class="hub-grid">${TOPICS.filter(t => t.q === q).map(t => {
            const qs = buildQuestions(t.id), c = countTypes(qs), done = Progress.correct(t.id), pct = Math.round(done / qs.length * 100);
            return `<a class="hub-card" href="practice.html?id=${t.id}">
              <span class="hub-num">${q}.${t.num}</span>
              <h3>${t.title}</h3>
              <div class="type-counts"><span>🔘 ${c.mc}</span><span>✍️ ${c.fib}</span><span>⚖️ ${c.tf}</span><span>🧮 ${c.frq}</span></div>
              <div class="bar"><i style="width:${pct}%"></i></div>
              <small>${done} / ${qs.length} correct</small>
            </a>`;
          }).join("")}</div>
        </section>`).join("")}</div>`;
  }
})();
