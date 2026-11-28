// Shared header: "Choose Subject" dropdown + "Go to Lesson" picker.
(function () {
  const header = document.getElementById("site-header");
  if (!header) return;

  header.innerHTML = `
    <a class="brand" href="index.html"><span class="logo">🔭</span> SimLab</a>
    <nav class="nav-actions">
      <div class="dropdown">
        <button class="btn btn-outline" id="subject-btn" aria-haspopup="true" aria-expanded="false">📚 Choose Subject ▾</button>
        <div class="dropdown-menu" id="subject-menu" role="menu">
          <a href="index.html" role="menuitem">🌐 All Subjects</a>
          ${SUBJECTS.map(s => `<a href="index.html?subject=${s.id}" role="menuitem">${s.icon} ${s.name}</a>`).join("")}
        </div>
      </div>
      <button class="btn btn-primary" id="lesson-btn">🚀 Go to Lesson</button>
    </nav>`;

  // Lesson picker modal
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.id = "lesson-modal";
  modal.innerHTML = `
    <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="lp-title">
      <div class="modal-head">
        <h2 id="lp-title">Go to a Lesson</h2>
        <button class="close" aria-label="Close">✕</button>
      </div>
      <div class="lp-controls">
        <select id="lp-subject" aria-label="Subject">
          <option value="">All subjects</option>
          ${SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join("")}
        </select>
        <input id="lp-search" type="search" placeholder="Search lessons…" aria-label="Search lessons">
      </div>
      <div id="lp-list" class="lp-list"></div>
    </div>`;
  document.body.appendChild(modal);

  const subjBtn = document.getElementById("subject-btn");
  const subjMenu = document.getElementById("subject-menu");
  subjBtn.addEventListener("click", e => {
    e.stopPropagation();
    const open = subjMenu.classList.toggle("open");
    subjBtn.setAttribute("aria-expanded", open);
  });
  document.addEventListener("click", () => { subjMenu.classList.remove("open"); subjBtn.setAttribute("aria-expanded", false); });

  const lpSubject = modal.querySelector("#lp-subject");
  const lpSearch = modal.querySelector("#lp-search");
  const lpList = modal.querySelector("#lp-list");

  function renderList() {
    const q = lpSearch.value.trim().toLowerCase();
    const subj = lpSubject.value;
    const groups = SUBJECTS.filter(s => !subj || s.id === subj).map(s => {
      const items = LESSONS.filter(l => l.subject === s.id && (!q || l.title.toLowerCase().includes(q)));
      if (!items.length) return "";
      return `<div class="lp-group"><h3 style="color:${s.color}">${s.icon} ${s.name}</h3>
        ${items.map(l => `<a class="lp-item" href="lesson.html?id=${l.id}"><span>${l.icon}</span>${l.title}</a>`).join("")}</div>`;
    }).join("");
    lpList.innerHTML = groups || `<p class="empty">No lessons match.</p>`;
  }

  function openModal() {
    const params = new URLSearchParams(location.search);
    const current = params.get("subject") || (lessonById(params.get("id") || "") || {}).subject || "";
    lpSubject.value = current;
    lpSearch.value = "";
    renderList();
    modal.classList.add("open");
    lpSearch.focus();
  }
  function closeModal() { modal.classList.remove("open"); }

  document.getElementById("lesson-btn").addEventListener("click", openModal);
  modal.querySelector(".close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  lpSubject.addEventListener("change", renderList);
  lpSearch.addEventListener("input", renderList);
})();
