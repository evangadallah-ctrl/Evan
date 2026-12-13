(function () {
  const $ = id => document.getElementById(id);
  const lesson = lessonById(new URLSearchParams(location.search).get("id")) || LESSONS[0];
  const q = quarterById(lesson.q);
  document.body.style.setProperty("--qc", q.color);
  document.title = `${lesson.title} · PhysicsLab`;

  $("breadcrumb").innerHTML = `<a href="index.html">All lessons</a> › <a href="index.html?q=${q.id}">${q.name}: ${q.title}</a> › ${lesson.title}`;
  $("lesson-badge").textContent = `${q.name} · Lesson ${lesson.num}`;
  $("lesson-title").textContent = lesson.title;
  $("practice-btn").href = `practice.html?id=${lesson.id}`;
  $("goals").innerHTML = lesson.goals.map(g => `<li>${g}</li>`).join("");
  $("try").innerHTML = lesson.tryThis.map(g => `<li>${g}</li>`).join("");

  const i = LESSONS.indexOf(lesson), prev = LESSONS[i - 1], next = LESSONS[i + 1];
  if (prev) { $("prev-btn").href = `lesson.html?id=${prev.id}`; $("prev-btn").title = prev.title; } else $("prev-btn").classList.add("disabled");
  if (next) { $("next-btn").href = `lesson.html?id=${next.id}`; $("next-btn").title = next.title; } else $("next-btn").classList.add("disabled");

  $("q-list-title").textContent = `📚 ${q.name} lessons`;
  $("q-list").innerHTML = LESSONS.filter(l => l.q === q.id).map(l =>
    `<a href="lesson.html?id=${l.id}" class="${l === lesson ? "current" : ""}"><span>${q.id}.${l.num}</span>${l.title}</a>`).join("");

  const sim = SIMS[lesson.id];
  const st = window.simState = runSim(sim, $("sim-canvas"), $("controls"));

  // ---------- toolbar: pause, speed, calculator, picture, full screen ----------
  const pauseBtn = $("tb-pause");
  const setFrozen = f => { st.frozen = f; pauseBtn.textContent = f ? "▶ Resume" : "⏸ Pause"; pauseBtn.classList.toggle("on", f); };
  pauseBtn.onclick = () => setFrozen(!st.frozen);
  document.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => {
    st.timeScale = +b.dataset.sp; document.querySelectorAll("[data-sp]").forEach(x => x.classList.toggle("on", x === b));
    if (st.frozen) setFrozen(false);
  });
  $("tb-calc").onclick = () => CalcWidget.open();
  $("tb-lab").onclick = () => $("lab").scrollIntoView({ behavior: "smooth", block: "start" });
  $("tb-shot").onclick = () => { const a = document.createElement("a"); a.href = $("sim-canvas").toDataURL("image/png"); a.download = `${lesson.id}.png`; a.click(); };
  const full = () => { const p = $("sim-panel"); if (document.fullscreenElement) document.exitFullscreen(); else if (p.requestFullscreen) p.requestFullscreen().catch(() => {}); };
  $("tb-full").onclick = full;
  document.addEventListener("fullscreenchange", () => { $("tb-full").textContent = document.fullscreenElement ? "✕ Exit full screen" : "⛶ Full screen"; });
  document.addEventListener("keydown", e => {
    if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName) && e.key === " ") return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === " ") { e.preventDefault(); setFrozen(!st.frozen); }
    if (e.key.toLowerCase() === "f") full();
  });

  // ---------- lab notebook ----------
  if (sim.measure) createLab(sim, st, $("lab"), lesson.id, lesson.title); else $("lab").remove();
})();
