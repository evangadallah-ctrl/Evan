// "● Saved work · Reset · Export PDF" bar, shared by Practice and the Calculator.
// createWorkBar(mount, { onReset, onExport, resetLabel }) → { saved(time?) }
function createWorkBar(mount, opts = {}) {
  mount.classList.add("workbar");
  mount.innerHTML = `
    <span class="wb-saved" title="Your work is saved automatically in this browser"><i class="wb-dot"></i><b>Saved work</b><small></small></span>
    <span class="wb-gap"></span>
    <button class="wb-btn wb-reset" title="${opts.resetTitle || "Clear your work and start again"}">${opts.resetLabel || "Reset"}</button>
    <button class="wb-btn wb-pdf" title="Download or print your work as a PDF">Export PDF</button>`;
  const sv = mount.querySelector(".wb-saved");
  mount.querySelector(".wb-reset").onclick = () => opts.onReset && opts.onReset();
  mount.querySelector(".wb-pdf").onclick = () => opts.onExport && opts.onExport();
  return {
    saved(t = Date.now()) {
      sv.querySelector("small").textContent = new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      sv.classList.remove("flash"); void sv.offsetWidth; sv.classList.add("flash");
    }
  };
}

// Print a document (the browser's print window lets you "Save as PDF"). No pop-ups: uses a hidden frame.
function printDocument(title, bodyHtml) {
  const css = `
    *{box-sizing:border-box} body{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0f172a;margin:28px 34px;font-size:12.5px;line-height:1.45}
    h1{font-size:21px;margin:0 0 4px} h2{font-size:15px;margin:18px 0 8px;padding-bottom:4px;border-bottom:2px solid #7c3aed;color:#4c1d95}
    .meta{display:flex;flex-wrap:wrap;gap:6px 22px;color:#475569;margin-bottom:10px} .meta b{color:#0f172a}
    .name{margin:10px 0 16px;font-size:13px} .name span{display:inline-block;min-width:240px;border-bottom:1px solid #64748b}
    .q{break-inside:avoid;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin:0 0 10px}
    .qh{display:flex;justify-content:space-between;gap:10px;font-weight:700;margin-bottom:4px} .qh small{font-weight:600;color:#64748b}
    .st{font-weight:800;padding:2px 8px;border-radius:999px;font-size:11px;white-space:nowrap} .ok{background:#dcfce7;color:#166534} .bad{background:#fee2e2;color:#991b1b} .none{background:#f1f5f9;color:#475569} .given{background:#fef3c7;color:#92400e}
    .ans{margin:6px 0;padding:6px 9px;border-radius:8px;background:#f8fafc} .ans b{color:#4c1d95}
    .sol{margin-top:6px;padding:8px 10px;border-left:3px solid #7c3aed;background:#faf5ff;border-radius:0 8px 8px 0}
    .sol ol{margin:4px 0 0;padding-left:18px} .sol li span{font-weight:700;color:#6d28d9;margin-right:4px} .sol li span::after{content:":"} .sol li div{display:inline}
    .opts{margin:4px 0 0 0;padding-left:18px} .opts li.c{font-weight:700;color:#166534} .opts li.p{text-decoration:underline}
    .gf{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0} .gf b{display:block;font-size:10px;text-transform:uppercase;color:#64748b}
    .gv{display:inline-block;border:1px solid #cbd5e1;border-radius:6px;padding:1px 6px;margin:2px} .gv small{color:#64748b;margin-left:4px}
    .cls-ref{font-size:10.5px;color:#64748b;font-weight:700} .gf-topic{font-weight:800;color:#4c1d95;margin-right:4px}
    table{border-collapse:collapse;width:100%;margin:6px 0} th,td{border:1px solid #e2e8f0;padding:4px 6px;text-align:right} th{background:#f5f3ff}
    img{max-width:100%;border:1px solid #e2e8f0;border-radius:8px} .muted{color:#64748b}
    .score{font-size:15px;font-weight:800;color:#166534} .foot{margin-top:18px;color:#94a3b8;font-size:10.5px;text-align:center}
    button,select,.reset-btn,.pane-top,.del,.hidden{display:none!important}
    @page{margin:14mm}`;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>${css}</style></head><body>${bodyHtml}<div class="foot">PhysicsLab · exported ${new Date().toLocaleString()}</div></body></html>`;
  const f = document.createElement("iframe");
  f.setAttribute("aria-hidden", "true");
  f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
  document.body.appendChild(f);
  f.onload = () => { setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} setTimeout(() => f.remove(), 60000); }, 150); };
  f.srcdoc = html;
}
