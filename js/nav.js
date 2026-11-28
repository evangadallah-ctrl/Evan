// Shared header with "Choose Quarter" dropdown and "Go to Lesson" picker.
(function () {
  const header = document.getElementById("site-header");
  header.innerHTML = `
    <a class="brand" href="index.html"><span class="brand-mark">⚛</span><span>Physics<b>Lab</b></span></a>
    <nav class="nav-actions">
      <div class="dropdown">
        <button class="btn btn-ghost-dark" id="quarter-btn" aria-haspopup="true" aria-expanded="false">📅 Choose Quarter <span class="caret">▾</span></button>
        <div class="dropdown-menu" id="quarter-menu" role="menu">
          <a href="index.html" role="menuitem"><span class="qdot" style="background:#64748b"></span>All quarters</a>
          ${QUARTERS.map(q => `<a href="index.html?q=${q.id}" role="menuitem"><span class="qdot" style="background:${q.color}"></span><span><b>${q.name}</b><small>${q.title}</small></span></a>`).join("")}
        </div>
      </div>
      <button class="btn btn-solid" id="lesson-btn">🚀 Go to Lesson</button>
    </nav>`;

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="lp-title">
      <div class="modal-head"><h2 id="lp-title">Go to a Lesson</h2><button class="close" aria-label="Close">✕</button></div>
      <div class="lp-controls">
        <div class="lp-tabs" id="lp-tabs">
          <button data-q="">All</button>${QUARTERS.map(q => `<button data-q="${q.id}" style="--qc:${q.color}">Q${q.id}</button>`).join("")}
        </div>
        <input id="lp-search" type="search" placeholder="Search lessons…" aria-label="Search lessons">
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
    tabs.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.q === String(curQ)));
    const term = search.value.trim().toLowerCase();
    list.innerHTML = QUARTERS.filter(q => !curQ || q.id === +curQ).map(q => {
      const items = LESSONS.filter(l => l.q === q.id && (!term || l.title.toLowerCase().includes(term)));
      if (!items.length) return "";
      return `<div class="lp-group"><h3 style="color:${q.color}">${q.name} · ${q.title}</h3>
        ${items.map(l => `<a class="lp-item" href="lesson.html?id=${l.id}"><span class="num" style="background:${q.color}">${q.id}.${l.num}</span>${l.title}<span class="go">→</span></a>`).join("")}</div>`;
    }).join("") || `<p class="empty">No lessons match “${search.value}”.</p>`;
  }
  function open() {
    const p = new URLSearchParams(location.search);
    curQ = p.get("q") || (lessonById(p.get("id") || "") || {}).q || "";
    search.value = ""; render(); modal.classList.add("open"); search.focus();
  }
  const close = () => modal.classList.remove("open");
  document.getElementById("lesson-btn").addEventListener("click", open);
  modal.querySelector(".close").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { curQ = b.dataset.q; render(); } });
  search.addEventListener("input", render);
})();
