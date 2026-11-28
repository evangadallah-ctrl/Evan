(function () {
  const id = new URLSearchParams(location.search).get("id");
  const lesson = lessonById(id) || LESSONS[0];
  const subject = subjectById(lesson.subject);
  const $ = x => document.getElementById(x);

  document.title = `${lesson.title} – SimLab`;
  $("lesson-title").innerHTML = `${lesson.icon} ${lesson.title}`;
  $("breadcrumb").innerHTML = `<a href="index.html">All Simulations</a> › <a href="index.html?subject=${subject.id}" style="color:${subject.color}">${subject.name}</a> › ${lesson.title}`;
  $("goals").innerHTML = lesson.goals.map(g => `<li>${g}</li>`).join("");
  $("summary").textContent = lesson.summary;
  $("levels").textContent = lesson.levels.join(", ");

  // Prev / next within the same subject
  const same = LESSONS.filter(l => l.subject === lesson.subject);
  const i = same.indexOf(lesson);
  const prev = same[(i - 1 + same.length) % same.length];
  const next = same[(i + 1) % same.length];
  $("prev-btn").href = `lesson.html?id=${prev.id}`; $("prev-btn").title = prev.title;
  $("next-btn").href = `lesson.html?id=${next.id}`; $("next-btn").title = next.title;

  $("related").innerHTML = same.filter(l => l !== lesson)
    .map(l => `<a href="lesson.html?id=${l.id}">${l.icon} ${l.title}</a>`).join("") || "<p>More coming soon.</p>";

  const canvas = $("sim-canvas");
  const sim = SIMS[lesson.id];
  if (sim) runSim(sim, canvas, $("controls"), subject.color);
})();
