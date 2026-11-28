(function () {
  const state = { subjects: new Set(), levels: new Set(), q: "", sort: "alpha", view: "grid" };

  const params = new URLSearchParams(location.search);
  if (params.get("subject")) state.subjects.add(params.get("subject"));

  const $ = id => document.getElementById(id);

  // Subject pills in hero
  $("subject-pills").innerHTML =
    `<button class="pill" data-subject="">All</button>` +
    SUBJECTS.map(s => `<button class="pill" data-subject="${s.id}" style="--c:${s.color}">${s.icon} ${s.name}</button>`).join("");
  $("subject-pills").addEventListener("click", e => {
    const b = e.target.closest(".pill"); if (!b) return;
    state.subjects.clear();
    if (b.dataset.subject) state.subjects.add(b.dataset.subject);
    syncChecks(); render();
  });

  // Checkbox filters
  $("subject-filters").innerHTML = SUBJECTS.map(s =>
    `<label class="check"><input type="checkbox" value="${s.id}" data-group="subjects"> <span class="dot" style="background:${s.color}"></span>${s.name}
     <span class="count">${LESSONS.filter(l => l.subject === s.id).length}</span></label>`).join("");
  $("level-filters").innerHTML = LEVELS.map(lv =>
    `<label class="check"><input type="checkbox" value="${lv}" data-group="levels"> ${lv}
     <span class="count">${LESSONS.filter(l => l.levels.includes(lv)).length}</span></label>`).join("");

  $("filters").addEventListener("change", e => {
    const cb = e.target; if (!cb.dataset.group) return;
    cb.checked ? state[cb.dataset.group].add(cb.value) : state[cb.dataset.group].delete(cb.value);
    render();
  });
  $("clear-filters").addEventListener("click", () => {
    state.subjects.clear(); state.levels.clear(); state.q = ""; $("search").value = "";
    syncChecks(); render();
  });
  $("search").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });
  $("sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $("grid-view").addEventListener("click", () => setView("grid"));
  $("list-view").addEventListener("click", () => setView("list"));
  $("filter-toggle").addEventListener("click", () => $("filters").classList.toggle("open"));

  function setView(v) {
    state.view = v;
    $("grid-view").classList.toggle("active", v === "grid");
    $("list-view").classList.toggle("active", v === "list");
    $("grid").classList.toggle("list", v === "list");
  }

  function syncChecks() {
    document.querySelectorAll("#filters input[type=checkbox]").forEach(cb => {
      cb.checked = state[cb.dataset.group].has(cb.value);
    });
    document.querySelectorAll(".pill").forEach(p => {
      const s = p.dataset.subject;
      p.classList.toggle("active", s ? (state.subjects.size === 1 && state.subjects.has(s)) : state.subjects.size === 0);
    });
    const url = new URL(location);
    if (state.subjects.size === 1) url.searchParams.set("subject", [...state.subjects][0]);
    else url.searchParams.delete("subject");
    history.replaceState(null, "", url);
  }

  function render() {
    syncChecks();
    let list = LESSONS.filter(l =>
      (!state.subjects.size || state.subjects.has(l.subject)) &&
      (!state.levels.size || l.levels.some(lv => state.levels.has(lv))) &&
      (!state.q || (l.title + " " + l.summary).toLowerCase().includes(state.q)));
    list.sort(state.sort === "newest" ? (a, b) => b.added - a.added || a.title.localeCompare(b.title)
                                      : (a, b) => a.title.localeCompare(b.title));

    $("result-count").textContent = `${list.length} simulation${list.length === 1 ? "" : "s"}`;
    $("grid").innerHTML = list.length ? list.map(card).join("") :
      `<p class="empty">No simulations match your filters. <button class="link-btn" onclick="document.getElementById('clear-filters').click()">Clear filters</button></p>`;
  }

  function card(l) {
    const s = subjectById(l.subject);
    return `<a class="card" href="lesson.html?id=${l.id}">
      <div class="thumb" style="--c:${s.color}"><span>${l.icon}</span>${l.added >= 2026 ? `<em class="badge">NEW</em>` : ""}</div>
      <div class="card-body">
        <span class="tag" style="color:${s.color}">${s.name}</span>
        <h3>${l.title}</h3>
        <p>${l.summary}</p>
        <small>${l.levels.join(" · ")}</small>
      </div>
    </a>`;
  }

  render();
})();
