// Shared header: tool links, "Choose Quarter" dropdown and "Review · All Lessons" picker.
(function () {
  const header = document.getElementById("site-header");
  const page = location.pathname.split("/").pop() || "index.html";
  const links = [
    ["index.html", "🧪", "Simulations", "lesson.html"], ["practice.html", "✏️", "Practice"], ["solver.html", "🧮", "Equation Solver"],
    ["converter.html", "🔁", "Unit Converter"], ["calculator.html", "🖩", "Calculator"], ["formulas.html", "📐", "Formulas"]
  ];
  header.innerHTML = `
    <div class="header-row">
      <a class="brand" href="index.html"><span class="brand-mark">⚛</span><span>Physics<b>Lab</b></span></a>
      <nav class="main-links">${links.map(([href, ic, label, also]) => `<a href="${href}" class="${page === href || page === also ? "active" : ""}"><span>${ic}</span>${label}</a>`).join("")}</nav>
      <div class="nav-actions">
        <div class="dropdown">
          <button class="btn btn-ghost-dark" id="quarter-btn" aria-haspopup="true" aria-expanded="false">📅 Quarter <span class="caret">▾</span></button>
          <div class="dropdown-menu" id="quarter-menu" role="menu">
            ${[1, 2, 3, 4].map(q => `<a href="index.html?q=${q}" role="menuitem"><span class="qdot" style="background:${Q_COLORS[q]}"></span><span><b>Quarter ${q} simulations</b><small>${Q_TITLES[q]}</small></span></a>`).join("")}
            <a href="practice.html" role="menuitem"><span class="qdot" style="background:#ec4899"></span><span><b>Practice all quarters</b><small>Review every lesson</small></span></a>
          </div>
        </div>
        <button class="btn btn-rainbow" id="lesson-btn">📚 Review · All Lessons</button>
      </div>
    </div>`;

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="lp-title">
      <div class="modal-head"><h2 id="lp-title">📚 Review · All Lessons</h2><button class="close" aria-label="Close">✕</button></div>
      <div class="lp-controls">
        <div class="lp-tabs" id="lp-tabs"><button data-q="">All</button>${[1, 2, 3, 4].map(q => `<button data-q="${q}" style="--qc:${Q_COLORS[q]}">Quarter ${q}</button>`).join("")}</div>
        <input id="lp-search" type="search" placeholder="Search all ${TOPICS.length} lessons…" aria-label="Search lessons">
      </div>
      <div id="lp-list" class="lp-list"></div>
    </div>`;
  document.body.appendChild(modal);

  const qBtn = document.getElementById("quarter-btn"), qMenu = document.getElementById("quarter-menu");
  qBtn.addEventListener("click", e => { e.stopPropagation(); qBtn.setAttribute("aria-expanded", qMenu.classList.toggle("open")); });
  document.addEventListener("click", () => { qMenu.classList.remove("open"); qBtn.setAttribute("aria-expanded", false); });

  const search = modal.querySelector("#lp-search"), list = modal.querySelector("#lp-list"), tabs = modal.querySelector("#lp-tabs");
  let curQ = "";
  function render() {
    const mex = !search.value.trim() || /mid|mex|exam|test/i.test(search.value) ? `<a class="lp-mex" href="practice.html?id=midterm">🎯 <b>Midterm (MEX) Practice Exam</b><small>Class lessons 1.3 – 3.4 · 100 points</small><span>Start ▶</span></a>` : "";
    tabs.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.q === String(curQ)));
    const term = search.value.trim().toLowerCase();
    list.innerHTML = mex + [1, 2, 3, 4].filter(q => !curQ || q === +curQ).map(q => {
      const items = TOPICS.filter(t => t.q === q && (!term || t.title.toLowerCase().includes(term) || (t.cls && t.cls.startsWith(term))));
      if (!items.length) return "";
      return `<div class="lp-group"><h3 style="color:${Q_COLORS[q]}">Quarter ${q} · ${Q_TITLES[q]}</h3>
        ${items.map(t => `<div class="lp-item"><span class="num" style="background:${Q_COLORS[q]}">${q}.${t.num}</span><span class="lp-title">${t.title}${t.cls ? ` <em class="cls-chip">📘 Class ${t.cls}</em>` : ""}</span>
          <span class="lp-acts"><a href="practice.html?id=${t.id}" class="mini pr">✏️ Practice</a>${t.sim ? `<a href="lesson.html?id=${t.id}" class="mini sm">🧪 Simulation</a>` : ""}${typeof formulasFor === "function" && formulasFor(t.id).length ? `<a href="formulas.html#${t.id}" class="mini fm">📐</a>` : ""}</span></div>`).join("")}</div>`;
    }).join("") || mex || `<p class="empty">No lessons match “${search.value}”.</p>`;
  }
  function open() {
    const p = new URLSearchParams(location.search), t = topicById(p.get("id") || "");
    curQ = p.get("q") || (t ? t.q : ""); search.value = ""; render(); modal.classList.add("open"); search.focus();
  }
  const close = () => modal.classList.remove("open");
  window.openLessonPicker = open;
  document.getElementById("lesson-btn").addEventListener("click", open);
  modal.querySelector(".close").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { curQ = b.dataset.q; render(); } });
  search.addEventListener("input", render);
})();
