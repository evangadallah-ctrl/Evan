(function () {
  const $ = id => document.getElementById(id);
  let cat = "length", from = "cm", to = "m", val = 100;
  const QUICK = [["length", "cm", "m"], ["length", "m", "cm"], ["mass", "kg", "g"], ["mass", "g", "kg"], ["temperature", "°C", "°F"], ["temperature", "°F", "°C"], ["temperature", "°C", "K"],
    ["speed", "km/h", "m/s"], ["speed", "m/s", "km/h"], ["speed", "mph", "m/s"], ["length", "km", "m"], ["length", "mm", "m"], ["time", "min", "s"], ["time", "h", "s"],
    ["energy", "kJ", "J"], ["energy", "cal", "J"], ["power", "hp", "W"], ["power", "kW", "W"], ["force", "lbf", "N"], ["mass", "lb", "kg"], ["length", "ft", "m"], ["angle", "°", "rad"], ["volume", "L", "m³"], ["density", "g/cm³", "kg/m³"]];
  $("quick").innerHTML = `<span class="quick-label">⚡ Quick:</span>` + QUICK.map(([c, f, t], i) => `<button data-q="${i}" style="--cc:${UNITS[c].color}">${f} → ${t}</button>`).join("");
  $("quick").onclick = e => { const b = e.target.closest("[data-q]"); if (!b) return; [cat, from, to] = QUICK[+b.dataset.q]; render(); };
  $("cats").innerHTML = Object.entries(UNITS).map(([k, c]) => `<button data-c="${k}" style="--cc:${c.color}"><span>${c.icon}</span>${c.name}</button>`).join("");
  $("cats").onclick = e => { const b = e.target.closest("[data-c]"); if (!b) return; cat = b.dataset.c; from = UNITS[cat].units[0][0]; to = UNITS[cat].units[1][0]; render(); };

  function opts(sel) { return UNITS[cat].units.map(u => `<option value="${u[0]}" ${u[0] === sel ? "selected" : ""}>${u[0]} — ${u[1]}</option>`).join(""); }
  function render() {
    const c = UNITS[cat];
    document.querySelectorAll("#cats [data-c]").forEach(b => b.classList.toggle("active", b.dataset.c === cat));
    $("conv").style.setProperty("--cc", c.color);
    $("conv").innerHTML = `
      <h2>${c.icon} ${c.name}</h2>
      <div class="conv-row">
        <div class="conv-side"><label>From</label><input id="cv-val" type="text" inputmode="decimal" value="${val}"><select id="cv-from">${opts(from)}</select></div>
        <button class="swap" id="swap" title="Swap units">⇄</button>
        <div class="conv-side"><label>To</label><div class="conv-result" id="cv-res"></div><select id="cv-to">${opts(to)}</select></div>
      </div>
      <div id="cv-steps" class="cv-steps"></div>`;
    $("cv-val").oninput = e => { const p = parseAnswer(e.target.value); if (p) { val = p.value; update(); } };
    $("cv-from").onchange = e => { from = e.target.value; update(); };
    $("cv-to").onchange = e => { to = e.target.value; update(); };
    $("swap").onclick = () => { [from, to] = [to, from]; render(); };
    update();
  }
  function update() {
    const r = convert(val, from, to, cat);
    $("cv-res").innerHTML = `${fmtNum(r, 6)} <small>${to}</small>`;
    $("cv-res").classList.remove("pop"); void $("cv-res").offsetWidth; $("cv-res").classList.add("pop");
    let steps;
    if (cat === "temperature") {
      const formulas = { "°C>°F": "°F = (°C × 9/5) + 32", "°F>°C": "°C = (°F − 32) × 5/9", "°C>K": "K = °C + 273.15", "K>°C": "°C = K − 273.15", "°F>K": "K = (°F − 32) × 5/9 + 273.15", "K>°F": "°F = (K − 273.15) × 9/5 + 32" };
      steps = from === to ? "Same unit — no conversion needed." : `<b>Formula:</b> ${formulas[from + ">" + to]}<br><b>Answer:</b> ${fmtNum(val, 6)} ${from} = <b>${fmtNum(r, 6)} ${to}</b>`;
    } else {
      const k = convert(1, from, to, cat);
      steps = `<b>Step 1:</b> Conversion factor: 1 ${from} = ${fmtNum(k, 6)} ${to}<br><b>Step 2:</b> Multiply: ${fmtNum(val, 6)} ${from} × ${fmtNum(k, 6)} ${to}/${from}<br><b>Answer:</b> <b>${fmtNum(r, 6)} ${to}</b>`;
    }
    $("cv-steps").innerHTML = steps;
    $("table").innerHTML = UNITS[cat].units.map(u => `<div class="${u[0] === to ? "hl" : ""}"><b>${fmtNum(convert(val, from, u[0], cat), 6)}</b><span>${u[0]}</span><small>${u[1]}</small></div>`).join("");
  }
  render();

  // practice conversions (reuses the practice engine)
  const qs = buildQuestions("units-dimensions").filter(q => q.type === "num" || (q.type === "mc" && q.gen));
  createQuiz($("conv-quiz"), qs, { topic: "units-dimensions" });
})();
