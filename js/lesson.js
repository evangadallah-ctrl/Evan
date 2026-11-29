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

  window.simState = runSim(SIMS[lesson.id], $("sim-canvas"), $("controls"));
})();
