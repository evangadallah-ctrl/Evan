(function () {
  const $ = id => document.getElementById(id);
  let curQ = new URLSearchParams(location.search).get("q") || "";

  $("stats").innerHTML = [[LESSONS.length, "simulations"], [QUARTERS.length, "quarters"], ["100%", "free & in-browser"]]
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");

  $("quarter-tabs").innerHTML = `<button data-q="">All</button>` +
    QUARTERS.map(q => `<button data-q="${q.id}" style="--qc:${q.color}">${q.name}</button>`).join("");
  $("quarter-tabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    curQ = b.dataset.q; render();
  });
  $("search").addEventListener("input", render);

  function render() {
    const url = new URL(location); curQ ? url.searchParams.set("q", curQ) : url.searchParams.delete("q"); history.replaceState(null, "", url);
    document.querySelectorAll("#quarter-tabs button").forEach(b => b.classList.toggle("active", b.dataset.q === String(curQ)));
    const term = $("search").value.trim().toLowerCase();
    const html = QUARTERS.filter(q => !curQ || q.id === +curQ).map(q => {
      const items = LESSONS.filter(l => l.q === q.id && (!term || (l.title + " " + l.summary).toLowerCase().includes(term)));
      if (!items.length) return "";
      return `<section class="quarter" style="--qc:${q.color}">
        <div class="quarter-head">
          <span class="qbadge">${q.name}</span>
          <h2>${q.title}</h2>
          <span class="qcount">${items.length} lesson${items.length > 1 ? "s" : ""}</span>
        </div>
        <div class="grid">${items.map(card).join("")}</div>
      </section>`;
    }).join("");
    $("course").innerHTML = html || `<p class="empty">No lessons match “${$("search").value}”.</p>`;
    document.querySelectorAll("canvas[data-sim]").forEach(c => { try { renderStill(SIMS[c.dataset.sim], c); } catch (e) { console.error(c.dataset.sim, e); } });
  }

  function card(l) {
    return `<a class="card" href="lesson.html?id=${l.id}">
      <div class="thumb"><canvas data-sim="${l.id}"></canvas><span class="num">${l.q}.${l.num}</span></div>
      <div class="card-body">
        <h3>${l.title}</h3>
        <p>${l.summary}</p>
        <span class="open">Open simulation →</span>
      </div>
    </a>`;
  }
  render();
})();
