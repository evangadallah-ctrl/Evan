/* Reminder Calendar — everything is stored privately in this browser (localStorage). */
(() => {
"use strict";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DAY = 86400000, MIN = 60000;

// ---------------- data ----------------
const CATEGORIES = [
  { id: "homework", name: "Homework", icon: "📚", color: "#3b82f6" },
  { id: "test", name: "Test / Quiz", icon: "📝", color: "#ef4444" },
  { id: "project", name: "Project", icon: "🧪", color: "#8b5cf6" },
  { id: "class", name: "Class / School", icon: "🏫", color: "#0ea5e9" },
  { id: "work", name: "Work", icon: "💼", color: "#64748b" },
  { id: "personal", name: "Personal", icon: "⭐", color: "#f59e0b" },
  { id: "health", name: "Health", icon: "💊", color: "#10b981" },
  { id: "birthday", name: "Birthday", icon: "🎂", color: "#ec4899" },
  { id: "bills", name: "Bills / Payments", icon: "💳", color: "#14b8a6" },
  { id: "other", name: "Other", icon: "📌", color: "#a855f7" }
];
const OTHER_CAT = { id: "other", name: "Other", icon: "📌", color: "#a855f7" };
const CAT_SUGGESTIONS = [
  { name: "Exam", icon: "🎓", color: "#e11d48", rem: [10080, 4320, 1440, 60] }, { name: "Study session", icon: "🧠", color: "#6366f1", rem: [30] },
  { name: "Sports / Practice", icon: "⚽", color: "#16a34a", rem: [60] }, { name: "Music", icon: "🎵", color: "#d946ef", rem: [60] },
  { name: "Club / Meeting", icon: "🤝", color: "#0891b2", rem: [1440, 30] }, { name: "Reading", icon: "📖", color: "#b45309", rem: [1440] },
  { name: "Chores", icon: "🧹", color: "#78716c", rem: [60] }, { name: "Travel", icon: "✈️", color: "#0284c7", rem: [10080, 1440] },
  { name: "Gaming", icon: "🎮", color: "#7c3aed", rem: [15] }, { name: "Volunteering", icon: "💚", color: "#059669", rem: [1440] }
];
const EMOJIS = ["🎓", "📚", "📝", "🧪", "🧠", "📐", "🔬", "💻", "🏫", "⚽", "🏀", "🎵", "🎨", "📖", "🤝", "🧹", "✈️", "🎮", "💚", "💼", "⭐", "💊", "🎂", "💳", "📌", "🔔", "🏃", "🍎", "🎤", "🛒", "🏠", "❤️", "🔥", "📅", "🗳️", "🎯"];
const PALETTE = ["#ef4444", "#e11d48", "#ec4899", "#d946ef", "#a855f7", "#7c3aed", "#6366f1", "#3b82f6", "#0ea5e9", "#06b6d4", "#14b8a6", "#10b981", "#16a34a", "#84cc16", "#eab308", "#f59e0b", "#f97316", "#b45309", "#78716c", "#64748b"];
let cats;
function loadCats() {
  const saved = load("rc-cats", null);
  cats = Array.isArray(saved) && saved.length ? saved.filter(c => c && c.id && c.name) : CATEGORIES.map(c => ({ ...c }));
  if (!cats.some(c => c.id === "other")) cats.push({ ...OTHER_CAT });
}
const catById = id => cats.find(c => c.id === id) || cats.find(c => c.id === "other") || OTHER_CAT;
const REMINDER_PRESETS = [[0, "At due time"], [5, "5 min"], [15, "15 min"], [30, "30 min"], [60, "1 hour"], [120, "2 hours"], [1440, "1 day"], [2880, "2 days"], [4320, "3 days"], [10080, "1 week"]];
const DEFAULT_SETTINGS = { defaultReminders: [1440, 60], allDayTime: "08:00", sound: true, theme: "auto", weekStart: 0, h24: false, view: "month", hiddenCats: [], showDone: true, bannerDismissed: false };

// Data is saved in TWO places in this browser (localStorage + IndexedDB) plus daily snapshots,
// so a reload, an update of the website or a damaged entry never wipes your reminders.
let storageOK = true;
const load = (k, d) => {
  let raw = null;
  try { raw = localStorage.getItem(k); } catch (e) { storageOK = false; return d; }
  if (raw == null) return d;
  try { const v = JSON.parse(raw); return v ?? d; }
  catch (e) { try { localStorage.setItem(k + "-damaged-" + Date.now(), raw); } catch (e2) {} return d; } // keep the damaged copy, never overwrite silently
};
const save = (k, v) => {
  try { localStorage.setItem(k, JSON.stringify(v)); }
  catch (e) { storageOK = false; if (!save.warned) { save.warned = true; setTimeout(() => toast("⚠️ Your browser is not letting this site save (private/incognito mode or storage full). Your reminders are still kept in backup storage — download a backup in ⚙️ Settings to be safe.", "bad", 12000), 50); } }
  persistSoon();
};
const DB = {
  db: null,
  open() {
    return new Promise(res => {
      try {
        const r = indexedDB.open("reminder-calendar", 1);
        r.onupgradeneeded = () => { const d = r.result; if (!d.objectStoreNames.contains("kv")) d.createObjectStore("kv"); if (!d.objectStoreNames.contains("snapshots")) d.createObjectStore("snapshots"); };
        r.onsuccess = () => { DB.db = r.result; res(DB.db); };
        r.onerror = () => res(null); r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
  },
  req(store, mode, fn) {
    return new Promise(res => {
      if (!DB.db) return res(undefined);
      try { const tx = DB.db.transaction(store, mode), r = fn(tx.objectStore(store)); tx.oncomplete = () => res(r && r.result); tx.onerror = tx.onabort = () => res(undefined); }
      catch (e) { res(undefined); }
    });
  },
  put: (store, k, v) => DB.req(store, "readwrite", s => s.put(v, k)),
  get: (store, k) => DB.req(store, "readonly", s => s.get(k)),
  del: (store, k) => DB.req(store, "readwrite", s => s.delete(k)),
  keys: store => DB.req(store, "readonly", s => s.getAllKeys())
};
let lastSaved = (() => { try { return +(localStorage.getItem("rc-savedAt") || 0); } catch (e) { return 0; } })(), persistTimer = null, ready = false;
const bundle = () => ({ app: "reminder-calendar", version: 2, savedAt: lastSaved, events, settings, cats, fired, snoozes });
function persistSoon() { if (!ready) return; clearTimeout(persistTimer); persistTimer = setTimeout(persistNow, 150); }
async function persistNow() {
  clearTimeout(persistTimer);
  lastSaved = Date.now();
  try { localStorage.setItem("rc-savedAt", String(lastSaved)); } catch (e) {}
  const b = bundle();
  await DB.put("kv", "state", b);
  const day = "day-" + ymd(new Date());
  if (events.length) await DB.put("snapshots", day, b);   // one automatic snapshot per day
  showSaved();
}
async function snapshot(reason) { await DB.put("snapshots", `before-${reason}-${Date.now()}`, bundle()); pruneSnapshots(); }
async function pruneSnapshots() {
  const keys = ((await DB.keys("snapshots")) || []).map(String).sort();
  const days = keys.filter(k => k.startsWith("day-")), other = keys.filter(k => !k.startsWith("day-"));
  for (const k of days.slice(0, Math.max(0, days.length - 14))) await DB.del("snapshots", k);
  for (const k of other.slice(0, Math.max(0, other.length - 10))) await DB.del("snapshots", k);
}
function showSaved() {
  const el = document.getElementById("saved"); if (!el) return;
  el.innerHTML = storageOK ? `✓ Saved <small>${new Date(lastSaved).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</small>` : "⚠️ Backup only";
  el.className = "saved " + (storageOK ? "ok" : "warn"); el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
}
function applyBundle(b) {
  if (!b || !Array.isArray(b.events)) return false;
  events = b.events; settings = { ...DEFAULT_SETTINGS, ...(b.settings || {}) };
  if (Array.isArray(b.cats) && b.cats.length) cats = b.cats;
  fired = b.fired || fired; snoozes = b.snoozes || snoozes;
  ["rc-events", "rc-settings", "rc-cats", "rc-fired", "rc-snoozes"].forEach((k, i) => { try { localStorage.setItem(k, JSON.stringify([events, settings, cats, fired, snoozes][i])); } catch (e) {} });
  return true;
}
let events = load("rc-events", []);
let settings = { ...DEFAULT_SETTINGS, ...load("rc-settings", {}) };
let fired = load("rc-fired", {});        // reminder key -> timestamp fired
let snoozes = load("rc-snoozes", []);    // [{key, evId, date, at}]
loadCats();
const saveEvents = () => save("rc-events", events), saveSettings = () => save("rc-settings", settings), saveCats = () => save("rc-cats", cats);

// ---------------- dates ----------------
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYMD = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addMonths = (d, n) => { const x = new Date(d); const day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + n); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
const startOfWeek = d => addDays(d, -((d.getDay() - settings.weekStart + 7) % 7));
const sameDay = (a, b) => ymd(a) === ymd(b);
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const fmtTime = hm => { if (!hm) return ""; const [h, m] = hm.split(":").map(Number); if (settings.h24) return `${pad(h)}:${pad(m)}`; return `${(h % 12) || 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`; };
const fmtDate = d => d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: d.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined });
function relTime(ms) {
  const a = Math.abs(ms), past = ms < 0;
  let s;
  if (a < MIN) s = "less than a minute";
  else if (a < 3600000) s = `${Math.round(a / MIN)} min`;
  else if (a < DAY) { const h = Math.round(a / 3600000); s = `${h} hour${h > 1 ? "s" : ""}`; }
  else { const d = Math.round(a / DAY); s = d >= 14 ? `${Math.round(d / 7)} weeks` : `${d} day${d > 1 ? "s" : ""}`; }
  return past ? `${s} ago` : `in ${s}`;
}
const remLabel = m => { const p = REMINDER_PRESETS.find(x => x[0] === m); if (p) return m === 0 ? p[1] : p[1] + " before"; if (m % 10080 === 0) return `${m / 10080} weeks before`; if (m % 1440 === 0) return `${m / 1440} days before`; if (m % 60 === 0) return `${m / 60} hours before`; return `${m} min before`; };

// due moment of an occurrence
function dueAt(ev, dateStr) { const d = parseYMD(dateStr); const [h, m] = (ev.allDay ? settings.allDayTime : (ev.time || "09:00")).split(":").map(Number); d.setHours(h, m, 0, 0); return d; }
const occKey = (ev, dateStr) => `${ev.id}|${dateStr}`;
const isDone = (ev, dateStr) => ev.repeat && ev.repeat !== "none" ? (ev.doneDates || []).includes(dateStr) : !!ev.done;

// expand an event into occurrences between from and to (Dates, inclusive by day)
function occurrences(ev, from, to) {
  const out = [], start = parseYMD(ev.date), until = ev.until ? parseYMD(ev.until) : null, f = ymd(from), t = ymd(to);
  if (!ev.repeat || ev.repeat === "none") { if (ev.date >= f && ev.date <= t) out.push(ev.date); return out; }
  let d = new Date(start), i = 0;
  // fast-forward for daily-type repeats
  if (["daily", "weekdays", "weekly", "biweekly"].includes(ev.repeat) && from > start) {
    const step = ev.repeat === "weekly" ? 7 : ev.repeat === "biweekly" ? 14 : 1;
    const jumps = Math.floor((from - start) / DAY / step) - 1;
    if (jumps > 0) d = addDays(start, jumps * step);
  }
  while (i++ < 2000) {
    const s = ymd(d);
    if (s > t || (until && d > until)) break;
    const ok = ev.repeat !== "weekdays" || (d.getDay() > 0 && d.getDay() < 6);
    if (s >= f && ok && !(ev.skipDates || []).includes(s)) out.push(s);
    if (ev.repeat === "daily" || ev.repeat === "weekdays") d = addDays(d, 1);
    else if (ev.repeat === "weekly") d = addDays(d, 7);
    else if (ev.repeat === "biweekly") d = addDays(d, 14);
    else if (ev.repeat === "monthly") d = addMonths(start, i);
    else if (ev.repeat === "yearly") d = addMonths(start, 12 * i);
  }
  return out;
}
const q = () => ($("#search").value || "").trim().toLowerCase();
const visible = ev => !settings.hiddenCats.includes(catById(ev.cat).id) && (!settings.focusCat || catById(ev.cat).id === settings.focusCat) && (!q() || (ev.title + " " + (ev.notes || "") + " " + (ev.location || "")).toLowerCase().includes(q()));
function occsInRange(from, to, includeDone = settings.showDone) {
  const list = [];
  for (const ev of events) if (visible(ev)) for (const ds of occurrences(ev, from, to)) {
    const done = isDone(ev, ds); if (done && !includeDone) continue;
    list.push({ ev, date: ds, due: dueAt(ev, ds), done });
  }
  return list.sort((a, b) => a.date !== b.date ? (a.date < b.date ? -1 : 1) : a.ev.allDay !== b.ev.allDay ? (a.ev.allDay ? -1 : 1) : a.due - b.due);
}

// ---------------- state ----------------
let cursor = new Date(); cursor.setHours(0, 0, 0, 0);
let view = settings.view;

// ---------------- rendering ----------------
function render() {
  document.documentElement.dataset.theme = settings.theme === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : settings.theme;
  $("#theme-btn").textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
  $$("#views button").forEach(b => b.classList.toggle("active", b.dataset.v === view));
  renderCatBar();
  ({ month: renderMonth, week: () => renderTime(7), day: () => renderTime(1), agenda: renderAgenda })[view]();
  if (!events.length && view !== "agenda") $("#main").insertAdjacentHTML("afterbegin", `<div class="welcome">${emptyState()}</div>`);
  renderSide();
  updateBadge();
}

function chip(o, extra = "") {
  const c = catById(o.ev.cat), od = !o.done && o.due < Date.now();
  return `<div class="ev ${o.done ? "done" : ""} ${od ? "overdue" : ""} prio-${o.ev.priority || "medium"} ${extra}" style="--c:${c.color}" data-ev="${o.ev.id}" data-date="${o.date}" draggable="${!o.ev.repeat || o.ev.repeat === "none"}" title="${esc(o.ev.title)}">
    <span class="ev-t">${o.ev.allDay ? "" : `<b>${fmtTime(o.ev.time)}</b> `}${c.icon} ${esc(o.ev.title)}${(o.ev.tasks || []).length ? ` <i class="tp">${o.ev.tasks.filter(t => t.done).length}/${o.ev.tasks.length}</i>` : ""}</span></div>`;
}

function renderMonth() {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1), gridStart = startOfWeek(first), end = addDays(gridStart, 41);
  $("#title").textContent = `${MONTHS[cursor.getMonth()]} ${cursor.getFullYear()}`;
  const occ = occsInRange(gridStart, end), byDay = {};
  occ.forEach(o => (byDay[o.date] = byDay[o.date] || []).push(o));
  const today = ymd(new Date());
  let html = `<div class="month"><div class="dow">${[0, 1, 2, 3, 4, 5, 6].map(i => `<div>${DOW[(i + settings.weekStart) % 7]}</div>`).join("")}</div><div class="mgrid">`;
  for (let i = 0; i < 42; i++) {
    const d = addDays(gridStart, i), s = ymd(d), list = byDay[s] || [];
    html += `<div class="cell ${d.getMonth() !== cursor.getMonth() ? "other" : ""} ${s === today ? "today" : ""} ${d.getDay() === 0 || d.getDay() === 6 ? "wkend" : ""}" data-day="${s}">
      <div class="cell-h"><span class="dn">${d.getDate()}</span>${list.length ? `<span class="cnt">${list.length}</span>` : ""}</div>
      ${list.slice(0, 3).map(o => chip(o)).join("")}${list.length > 3 ? `<button class="more" data-more="${s}">+${list.length - 3} more</button>` : ""}
    </div>`;
  }
  $("#main").innerHTML = html + `</div></div>`;
}

function renderTime(n) {
  const start = n === 7 ? startOfWeek(cursor) : new Date(cursor), end = addDays(start, n - 1), today = ymd(new Date());
  $("#title").textContent = n === 7
    ? `${start.toLocaleDateString(undefined, { month: "short", day: "numeric" })} – ${end.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`
    : cursor.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const occ = occsInRange(start, end), days = [...Array(n)].map((_, i) => addDays(start, i));
  const HH = 48;
  let html = `<div class="tview" style="--n:${n}"><div class="th"><div></div>${days.map(d => `<div class="${ymd(d) === today ? "today" : ""}" data-goday="${ymd(d)}"><small>${DOW[d.getDay()]}</small><b>${d.getDate()}</b></div>`).join("")}</div>
    <div class="allday"><div class="lab">all-day</div>${days.map(d => `<div data-day="${ymd(d)}">${occ.filter(o => o.date === ymd(d) && o.ev.allDay).map(o => chip(o)).join("")}</div>`).join("")}</div>
    <div class="tbody" id="tbody"><div class="hours">${[...Array(24)].map((_, h) => `<div style="height:${HH}px">${h ? fmtTime(pad(h) + ":00").replace(":00", "") : ""}</div>`).join("")}</div>`;
  days.forEach(d => {
    const s = ymd(d), list = occ.filter(o => o.date === s && !o.ev.allDay);
    // simple overlap columns
    const cols = []; list.forEach(o => { const st = toMin(o.ev.time), en = Math.max(st + 30, o.ev.end ? toMin(o.ev.end) : st + 60); o._st = st; o._en = en; let c = 0; while (cols[c] && cols[c] > st) c++; cols[c] = en; o._c = c; });
    const nc = Math.max(1, cols.length);
    html += `<div class="dcol ${s === today ? "today" : ""}" data-col="${s}">${[...Array(24)].map((_, h) => `<div class="slot" style="height:${HH}px" data-slot="${s}|${h}"></div>`).join("")}
      ${list.map(o => `<div class="tev-wrap" style="top:${o._st / 60 * HH}px;height:${Math.max(22, (o._en - o._st) / 60 * HH - 2)}px;left:calc(${o._c / nc * 100}% + 2px);width:calc(${100 / nc}% - 4px)">${chip(o, "tev")}</div>`).join("")}
      ${s === today ? `<div class="now" style="top:${(new Date().getHours() * 60 + new Date().getMinutes()) / 60 * HH}px"></div>` : ""}</div>`;
  });
  $("#main").innerHTML = html + `</div></div>`;
  const tb = $("#tbody"); tb.scrollTop = 7 * HH;
}
const toMin = hm => { const [h, m] = (hm || "09:00").split(":").map(Number); return h * 60 + m; };

function renderAgenda() {
  const now = new Date(), from = addDays(now, -30), to = addDays(now, 90);
  $("#title").textContent = "Agenda";
  const occ = occsInRange(from, to, true);
  const overdue = occ.filter(o => !o.done && o.due < now);
  const upcoming = occ.filter(o => o.due >= now || (o.done && o.due >= addDays(now, -1)) || (o.ev.allDay && o.date === ymd(now))).filter(o => settings.showDone || !o.done);
  const groups = {}; upcoming.forEach(o => (groups[o.date] = groups[o.date] || []).push(o));
  const row = o => {
    const c = catById(o.ev.cat), ms = o.due - now;
    return `<div class="arow ${o.done ? "done" : ""}" style="--c:${c.color}" data-ev="${o.ev.id}" data-date="${o.date}">
      <button class="tick ${o.done ? "on" : ""}" data-tick="${o.ev.id}|${o.date}" title="${o.done ? "Mark not done" : "Mark done"}">✔</button>
      <div class="a-main"><b>${c.icon} ${esc(o.ev.title)}</b><small>${o.ev.allDay ? "All day" : fmtTime(o.ev.time) + (o.ev.end ? " – " + fmtTime(o.ev.end) : "")}${o.ev.location ? " · 📍 " + esc(o.ev.location) : ""}${o.ev.repeat && o.ev.repeat !== "none" ? " · 🔁" : ""} · 🔔 ${(o.ev.reminders || []).length}${(o.ev.tasks || []).length ? ` · ☑️ ${o.ev.tasks.filter(t => t.done).length}/${o.ev.tasks.length}` : ""}</small></div>
      <span class="badge ${o.done ? "ok" : ms < 0 ? "bad" : ms < DAY ? "soon" : ""}">${o.done ? "Done" : ms < 0 ? "Overdue " + relTime(ms).replace(" ago", "") : "Due " + relTime(ms)}</span>
      <span class="pri p-${o.ev.priority || "medium"}"></span></div>`;
  };
  let html = `<div class="agenda">`;
  if (overdue.length) html += `<section class="ag-sec overdue-sec"><h2>⚠️ Overdue (${overdue.length})</h2>${overdue.map(row).join("")}</section>`;
  const keys = Object.keys(groups).sort();
  html += keys.length ? keys.map(k => { const d = parseYMD(k), t = sameDay(d, now) ? "Today" : sameDay(d, addDays(now, 1)) ? "Tomorrow" : ""; return `<section class="ag-sec"><h2>${t ? `<span class="tag">${t}</span>` : ""}${fmtDate(d)}</h2>${groups[k].map(row).join("")}</section>`; }).join("")
    : (overdue.length ? "" : emptyState());
  $("#main").innerHTML = html + `</div>`;
}
function emptyState() {
  return `<div class="empty"><div class="big">🗓️</div><h2>No reminders yet</h2><p>Add your homework, tests, projects, birthdays and bills, and you'll get notified before each due date.</p>
    <button class="btn primary" data-act="new">＋ Add your first reminder</button> <button class="btn ghost" data-act="samples">✨ Add example reminders</button></div>`;
}

function renderSide() {
  // mini month
  const m = new Date(cursor.getFullYear(), cursor.getMonth(), 1), gs = startOfWeek(m), today = ymd(new Date());
  const has = new Set(occsInRange(gs, addDays(gs, 41), false).map(o => o.date));
  $("#mini").innerHTML = `<div class="mini-h"><button data-mini="-1">‹</button><b>${MONTHS[m.getMonth()].slice(0, 3)} ${m.getFullYear()}</b><button data-mini="1">›</button></div>
    <div class="mini-g">${[0, 1, 2, 3, 4, 5, 6].map(i => `<span class="mdow">${DOW[(i + settings.weekStart) % 7][0]}</span>`).join("")}${[...Array(42)].map((_, i) => { const d = addDays(gs, i), s = ymd(d); return `<button class="${d.getMonth() !== m.getMonth() ? "o" : ""} ${s === today ? "t" : ""} ${s === ymd(cursor) ? "sel" : ""} ${has.has(s) ? "has" : ""}" data-goday="${s}">${d.getDate()}</button>`; }).join("")}</div>`;
  // stats
  const now = new Date(), all = occsInRange(addDays(now, -30), addDays(now, 7), true);
  const overdue = all.filter(o => !o.done && o.due < now).length, todayN = all.filter(o => o.date === today && !o.done).length;
  const weekN = all.filter(o => !o.done && o.due >= now && o.due < addDays(now, 7)).length, doneN = all.filter(o => o.done).length;
  $("#stats").innerHTML = [["⚠️", overdue, "Overdue", "s-red"], ["📅", todayN, "Today", "s-blue"], ["🗓️", weekN, "Next 7 days", "s-purple"], ["✅", doneN, "Completed", "s-green"]]
    .map(([i, n, l, c]) => `<button class="stat ${c}" data-stat="${l}"><span>${i}</span><b>${n}</b><small>${l}</small></button>`).join("");
  // upcoming
  const up = occsInRange(now, addDays(now, 60), false).filter(o => o.due >= now || o.ev.allDay && o.date === today).filter((o, i, arr) => arr.findIndex(x => x.ev === o.ev) === i).slice(0, 6);
  $("#upcoming").innerHTML = up.length ? up.map(o => { const c = catById(o.ev.cat), ms = o.due - now; return `<button class="up" style="--c:${c.color}" data-ev="${o.ev.id}" data-date="${o.date}"><span class="up-i">${c.icon}</span><span><b>${esc(o.ev.title)}</b><small>${fmtDate(parseYMD(o.date))}${o.ev.allDay ? "" : " · " + fmtTime(o.ev.time)}</small></span><em class="${ms < DAY ? "soon" : ""}">${relTime(ms).replace("in ", "")}</em></button>`; }).join("") : `<p class="muted">Nothing due soon 🎉</p>`;
  // categories
  $("#cats").innerHTML = cats.map(c => `<label class="cat" style="--c:${c.color}"><input type="checkbox" data-cat="${c.id}" ${settings.hiddenCats.includes(c.id) ? "" : "checked"}><span class="sw"></span>${c.icon} ${esc(c.name)}<small>${events.filter(e => catById(e.cat).id === c.id).length}</small></label>`).join("") +
    `<button class="btn ghost w add-cat-side" data-act="cat-new">＋ New category</button><button class="link" data-act="cat-manage">✏️ Edit categories</button>`;
  renderCountdown();
  $("#show-done").checked = settings.showDone;
  renderNotifCard();
}

function renderNotifCard() {
  const st = notifStatus();
  const txt = { granted: ["🔔 Notifications are ON", "You'll get a notification before each due date while this site (or the installed app) is open.", "on"], denied: ["🔕 Notifications are blocked", "Allow notifications for this site in your browser's settings (click the 🔒 icon next to the address).", "off"], default: ["🔔 Notifications are off", "Turn them on to be reminded before due dates.", "off"], unsupported: ["⚠️ Not supported", "This browser can't show notifications. You'll still see reminders inside the page. Tip: use “Add to my calendar app”.", "off"] }[st];
  $("#notif-card").innerHTML = `<h3>${txt[0]}</h3><p class="muted">${txt[1]}</p>
    ${st === "default" ? `<button class="btn primary w" data-act="enable">Enable notifications</button>` : ""}
    ${st === "granted" ? `<button class="btn ghost w" data-act="test">🔔 Send a test notification</button>` : ""}
    <button class="btn ghost w" data-act="ics-all">📅 Export all to my calendar app</button>`;
  $("#notif-card").className = "card notif-card " + txt[2];
  $("#notif-banner").classList.toggle("hidden", !(st === "default" && !settings.bannerDismissed));
}

// ---------------- editor ----------------
let editing = null, formRems = [], formPrio = "medium", formCat = "homework", formTasks = [], remsTouched = false;
function openEditor(ev, presetDate, presetTime) {
  editing = ev || null;
  const f = $("#ev-form");
  f.reset();
  $("#ev-heading").textContent = ev ? "Edit reminder" : "New reminder";
  f.title.value = ev ? ev.title : "";
  f.date.value = ev ? ev.date : presetDate || ymd(cursor);
  f.allDay.checked = ev ? !!ev.allDay : !presetTime && false;
  f.time.value = ev ? ev.time || "" : presetTime || "23:59";
  f.end.value = ev ? ev.end || "" : "";
  f.repeat.value = ev ? ev.repeat || "none" : "none";
  f.until.value = ev ? ev.until || "" : "";
  f.location.value = ev ? ev.location || "" : "";
  f.notes.value = ev ? ev.notes || "" : "";
  formRems = ev ? [...(ev.reminders || [])] : [...settings.defaultReminders];
  formPrio = ev ? ev.priority || "medium" : "medium";
  formCat = ev ? catById(ev.cat).id : (settings.focusCat || (cats.find(c => c.id === "homework") || cats[0]).id);
  formTasks = ev ? (ev.tasks || []).map(t => ({ ...t })) : [];
  remsTouched = !!ev;
  if (!ev && catById(formCat).rem) formRems = [...catById(formCat).rem];
  ["#ev-delete", "#ev-done", "#ev-ics"].forEach(s => $(s).classList.toggle("hidden", !ev));
  if (ev) $("#ev-done").textContent = isDone(ev, ev.date) && (!ev.repeat || ev.repeat === "none") ? "↩ Mark not done" : "✔ Mark done";
  if (ev && ev.repeat && ev.repeat !== "none") $("#ev-done").classList.add("hidden");
  drawForm();
  openModal("#ev-modal");
  setTimeout(() => f.title.focus(), 50);
}
function drawForm() {
  const f = $("#ev-form");
  $("#cat-pick").innerHTML = cats.map(c => `<button type="button" class="pill ${c.id === formCat ? "on" : ""}" style="--c:${c.color}" data-pick="${c.id}">${c.icon} ${esc(c.name)}</button>`).join("") +
    `<button type="button" class="pill add" data-act="cat-new" data-from="editor">＋ New category</button>`;
  $("#task-list").innerHTML = formTasks.map((t, i) => `<li class="${t.done ? "done" : ""}"><label><input type="checkbox" data-ftask="${i}" ${t.done ? "checked" : ""}> <span>${esc(t.t)}</span></label><button type="button" class="x" data-fdel="${i}" aria-label="Remove step">✕</button></li>`).join("");
  $$("#prio button").forEach(b => b.classList.toggle("on", b.dataset.p === formPrio));
  const all = [...new Set([...REMINDER_PRESETS.map(p => p[0]), ...formRems])].sort((a, b) => a - b);
  $("#rem-chips").innerHTML = all.map(m => `<button type="button" class="${formRems.includes(m) ? "on" : ""}" data-rem="${m}">${formRems.includes(m) ? "✓ " : ""}${remLabel(m)}</button>`).join("");
  $$(".time-f").forEach(el => el.classList.toggle("hidden", f.allDay.checked));
  $(".until-f").classList.toggle("hidden", f.repeat.value === "none");
}
$("#ev-form").addEventListener("click", e => {
  const p = e.target.closest("[data-pick]"); if (p) { formCat = p.dataset.pick; const cr = catById(formCat).rem; if (!remsTouched && cr) formRems = [...cr]; drawForm(); }
  const ft = e.target.closest("[data-ftask]"); if (ft) { formTasks[+ft.dataset.ftask].done = ft.checked; return; }
  const fd = e.target.closest("[data-fdel]"); if (fd) { formTasks.splice(+fd.dataset.fdel, 1); drawForm(); return; }
  const r = e.target.closest("[data-rem]"); if (r) { remsTouched = true; const m = +r.dataset.rem; formRems = formRems.includes(m) ? formRems.filter(x => x !== m) : [...formRems, m]; drawForm(); }
  const pr = e.target.closest("[data-p]"); if (pr) { formPrio = pr.dataset.p; drawForm(); }
});
$("#ev-form").addEventListener("change", e => { if (["allDay", "repeat"].includes(e.target.name)) drawForm(); });
const addTask = () => { const i = $("#task-in"), v = i.value.trim(); if (v) { formTasks.push({ t: v.slice(0, 200), done: false }); i.value = ""; drawForm(); } i.focus(); };
$("#task-add").onclick = addTask;
$("#task-in").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); addTask(); } });
$("#cr-add").onclick = () => { remsTouched = true; const m = Math.round(+$("#cr-n").value * +$("#cr-u").value); if (m > 0 && !formRems.includes(m)) { formRems.push(m); drawForm(); } };
$("#ev-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, data = {
    title: f.title.value.trim(), cat: formCat, date: f.date.value, allDay: f.allDay.checked, time: f.allDay.checked ? "" : (f.time.value || "09:00"),
    end: f.allDay.checked ? "" : f.end.value, priority: formPrio, reminders: [...formRems].sort((a, b) => b - a), repeat: f.repeat.value,
    until: f.repeat.value === "none" ? "" : f.until.value, location: f.location.value.trim(), notes: f.notes.value.trim(), tasks: formTasks
  };
  if (!data.title || !data.date) return;
  if (editing) {
    const changedTime = editing.date !== data.date || editing.time !== data.time || editing.allDay !== data.allDay || JSON.stringify(editing.reminders) !== JSON.stringify(data.reminders);
    Object.assign(editing, data);
    if (changedTime) { clearFired(editing.id); editing.remFrom = Date.now(); }
    toast(`✏️ Updated “${esc(data.title)}”`);
  } else {
    events.push({ id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created: Date.now(), remFrom: Date.now(), done: false, doneDates: [], ...data });
    const due = dueAt(data, data.date);
    toast(`✅ Added “${esc(data.title)}” — due ${relTime(due - Date.now())}${data.reminders.length ? ` · ${data.reminders.length} reminder${data.reminders.length > 1 ? "s" : ""}` : ""}`, "good");
    if (notifStatus() === "default") setTimeout(() => toast(`🔔 Want a notification before it's due? <button class="btn white sm" data-act="enable">Enable notifications</button>`, "info", 9000), 600);
  }
  saveEvents(); closeModals(); render(); checkReminders();
});
$("#ev-delete").onclick = () => {
  if (!editing) return;
  const isRep = editing.repeat && editing.repeat !== "none";
  if (!confirm(isRep ? `Delete ALL repeats of “${editing.title}”?` : `Delete “${editing.title}”?`)) return;
  snapshot("delete");
  const removed = editing; events = events.filter(e => e !== editing); saveEvents(); closeModals(); render();
  toast(`🗑 Deleted “${esc(removed.title)}” <button class="btn white sm" data-undo>Undo</button>`, "", 7000, () => { events.push(removed); saveEvents(); render(); });
};
$("#ev-done").onclick = () => { if (editing) { toggleDone(editing, editing.date); closeModals(); } };
$("#ev-ics").onclick = () => { if (editing) downloadICS([editing], editing.title); };

function toggleDone(ev, dateStr) {
  if (ev.repeat && ev.repeat !== "none") {
    ev.doneDates = ev.doneDates || [];
    ev.doneDates = ev.doneDates.includes(dateStr) ? ev.doneDates.filter(d => d !== dateStr) : [...ev.doneDates, dateStr];
  } else ev.done = !ev.done;
  saveEvents(); render();
  if (isDone(ev, dateStr)) { toast(`🎉 Nice! “${esc(ev.title)}” is done.`, "good"); celebrate(); }
}

// quick view
function openView(ev, dateStr) {
  const c = catById(ev.cat), due = dueAt(ev, dateStr), done = isDone(ev, dateStr), ms = due - Date.now();
  const rep = { daily: "Every day", weekdays: "Every weekday", weekly: "Every week", biweekly: "Every 2 weeks", monthly: "Every month", yearly: "Every year" }[ev.repeat];
  $("#view-sheet").innerHTML = `
    <div class="vhead" style="--c:${c.color}"><span class="vcat">${c.icon} ${c.name}</span><button class="icon-btn" data-close aria-label="Close">✕</button>
      <h2 class="${done ? "strike" : ""}">${esc(ev.title)}</h2>
      <div class="vdue ${done ? "ok" : ms < 0 ? "bad" : ms < DAY ? "soon" : ""}">${done ? "✅ Completed" : ms < 0 ? `⚠️ Overdue — was due ${relTime(ms)}` : `⏳ Due ${relTime(ms)}`}</div></div>
    <div class="vbody">
      <p>📅 <b>${fmtDate(parseYMD(dateStr))}</b> ${ev.allDay ? "· All day" : `· ${fmtTime(ev.time)}${ev.end ? " – " + fmtTime(ev.end) : ""}`}</p>
      ${rep ? `<p>🔁 ${rep}${ev.until ? " until " + fmtDate(parseYMD(ev.until)) : ""}</p>` : ""}
      <p>🚩 Priority: <b class="p-txt-${ev.priority || "medium"}">${ev.priority || "medium"}</b></p>
      <p>🔔 ${(ev.reminders || []).length ? ev.reminders.map(remLabel).join(", ") : "No reminders"}</p>
      ${ev.location ? `<p>📍 ${esc(ev.location)}</p>` : ""}
      ${(ev.tasks || []).length ? `<div class="vtasks"><div class="vt-head"><b>☑️ Checklist</b><span>${ev.tasks.filter(t => t.done).length}/${ev.tasks.length}</span></div><div class="bar"><i style="width:${ev.tasks.filter(t => t.done).length / ev.tasks.length * 100}%"></i></div>${ev.tasks.map((t, i) => `<label class="${t.done ? "done" : ""}"><input type="checkbox" data-vtask="${i}" ${t.done ? "checked" : ""}> ${esc(t.t)}</label>`).join("")}</div>` : ""}
      ${ev.notes ? `<div class="vnotes">${esc(ev.notes).replace(/\n/g, "<br>").replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')}</div>` : ""}
    </div>
    <div class="sheet-foot">
      <button class="btn ${done ? "ghost" : "success"}" data-vact="done">${done ? "↩ Not done" : "✔ Mark done"}</button>
      ${rep ? `<button class="btn ghost" data-vact="skip" title="Remove only this date">Skip this date</button>` : ""}
      <span class="spacer"></span>
      <button class="btn ghost" data-vact="ics" title="Add to your phone or computer calendar">📅 Add to calendar app</button>
      <button class="btn ghost" data-vact="gcal">Google Calendar</button>
      <button class="btn primary" data-vact="edit">✏️ Edit</button>
    </div>`;
  $("#view-sheet").onchange = e => {
    const vt = e.target.closest("[data-vtask]"); if (!vt) return;
    ev.tasks[+vt.dataset.vtask].done = vt.checked; saveEvents(); render();
    if (ev.tasks.every(t => t.done)) toast("🎉 Checklist complete!", "good");
    openView(ev, dateStr);
  };
  $("#view-sheet").onclick = e => {
    const a = e.target.closest("[data-vact]"); if (!a) return;
    const act = a.dataset.vact;
    if (act === "done") { toggleDone(ev, dateStr); closeModals(); }
    if (act === "edit") { closeModals(); openEditor(ev); }
    if (act === "ics") downloadICS([ev], ev.title);
    if (act === "gcal") window.open(googleLink(ev, dateStr), "_blank", "noopener");
    if (act === "skip") { ev.skipDates = [...(ev.skipDates || []), dateStr]; saveEvents(); closeModals(); render(); toast("⏭ Skipped that date."); }
  };
  openModal("#view-modal");
}

// ---------------- category bar (top) ----------------
function renderCatBar() {
  const n = id => events.filter(e => catById(e.cat).id === id).length;
  $("#catbar").innerHTML = `<button class="pill all ${!settings.focusCat ? "on" : ""}" data-focus="">🌈 All <small>${events.length}</small></button>` +
    cats.map(c => `<button class="pill ${settings.focusCat === c.id ? "on" : ""}" style="--c:${c.color}" data-focus="${c.id}">${c.icon} ${esc(c.name)}${n(c.id) ? ` <small>${n(c.id)}</small>` : ""}</button>`).join("") +
    `<button class="pill add" data-act="cat-new">＋ New category</button>`;
}
$("#catbar").addEventListener("click", e => {
  const b = e.target.closest("[data-focus]"); if (!b) return;
  settings.focusCat = settings.focusCat === b.dataset.focus ? "" : b.dataset.focus; saveSettings(); render();
});

// ---------------- category editor ----------------
let catEditing = null, catBackToEditor = false, catDraft = null;
function openCatEditor(cat, fromEditor) {
  catEditing = cat; catBackToEditor = !!fromEditor;
  catDraft = cat ? { ...cat, rem: cat.rem ? [...cat.rem] : null } : { name: "", icon: "🎓", color: "#e11d48", rem: null };
  drawCatEditor(); openModal("#cat-modal");
  setTimeout(() => { const i = $("#cat-name"); if (i) i.focus(); }, 60);
}
function drawCatEditor() {
  const d = catDraft;
  $("#cat-body").innerHTML = `
    <div class="cat-preview"><span class="pill on big" style="--c:${d.color}">${d.icon} ${esc(d.name || "Category name")}</span></div>
    ${!catEditing ? `<div class="field"><span class="lbl">⚡ Quick picks</span><div class="sugg">${CAT_SUGGESTIONS.filter(s => !cats.some(c => c.name.toLowerCase() === s.name.toLowerCase())).map((s, i) => `<button type="button" class="pill" style="--c:${s.color}" data-sugg="${CAT_SUGGESTIONS.indexOf(s)}">${s.icon} ${s.name}</button>`).join("")}</div></div>` : ""}
    <label>Name <input id="cat-name" maxlength="30" value="${esc(d.name)}" placeholder="e.g. Exams"></label>
    <div class="field"><span class="lbl">Emoji <input id="cat-emoji" class="emoji-in" maxlength="4" value="${esc(d.icon)}" aria-label="Type any emoji"></span><div class="emoji-grid">${EMOJIS.map(x => `<button type="button" class="${x === d.icon ? "on" : ""}" data-emoji="${x}">${x}</button>`).join("")}</div></div>
    <div class="field"><span class="lbl">Color</span><div class="palette">${PALETTE.map(c => `<button type="button" class="${c === d.color ? "on" : ""}" style="--c:${c}" data-color="${c}" aria-label="${c}"></button>`).join("")}<label class="custom-color" title="Any color"><input type="color" id="cat-color" value="${d.color}"></label></div></div>
    <div class="field"><span class="lbl">🔔 Default reminders for this category <small>(optional — used for new items)</small></span>
      <div class="chips">${REMINDER_PRESETS.map(([m]) => `<button type="button" class="${(d.rem || []).includes(m) ? "on" : ""}" data-crem="${m}">${(d.rem || []).includes(m) ? "✓ " : ""}${remLabel(m)}</button>`).join("")}</div></div>`;
  $("#cat-delete").classList.toggle("hidden", !catEditing || catEditing.id === "other");
  $("#cat-heading").textContent = catEditing ? "Edit category" : "＋ New category";
}
$("#cat-body").addEventListener("input", e => {
  if (e.target.id === "cat-name") { catDraft.name = e.target.value; $(".cat-preview").innerHTML = `<span class="pill on big" style="--c:${catDraft.color}">${catDraft.icon} ${esc(catDraft.name || "Category name")}</span>`; }
  if (e.target.id === "cat-emoji" && e.target.value.trim()) { catDraft.icon = e.target.value.trim(); $(".cat-preview").innerHTML = `<span class="pill on big" style="--c:${catDraft.color}">${catDraft.icon} ${esc(catDraft.name || "Category name")}</span>`; }
  if (e.target.id === "cat-color") { catDraft.color = e.target.value; drawCatEditor(); }
});
$("#cat-body").addEventListener("click", e => {
  const em = e.target.closest("[data-emoji]"); if (em) { catDraft.icon = em.dataset.emoji; drawCatEditor(); }
  const co = e.target.closest("[data-color]"); if (co) { catDraft.color = co.dataset.color; drawCatEditor(); }
  const cr = e.target.closest("[data-crem]"); if (cr) { const m = +cr.dataset.crem, r = catDraft.rem || []; catDraft.rem = r.includes(m) ? r.filter(x => x !== m) : [...r, m].sort((a, b) => b - a); if (!catDraft.rem.length) catDraft.rem = null; drawCatEditor(); }
  const sg = e.target.closest("[data-sugg]"); if (sg) { const s = CAT_SUGGESTIONS[+sg.dataset.sugg]; catDraft = { name: s.name, icon: s.icon, color: s.color, rem: [...s.rem] }; drawCatEditor(); }
});
$("#cat-save").onclick = () => {
  const name = (catDraft.name || "").trim();
  if (!name) { $("#cat-name").focus(); $("#cat-name").classList.add("shake"); setTimeout(() => $("#cat-name").classList.remove("shake"), 500); return; }
  if (cats.some(c => c !== catEditing && c.name.toLowerCase() === name.toLowerCase())) { toast(`There is already a category called “${esc(name)}”.`, "bad"); return; }
  let cat;
  if (catEditing) { Object.assign(catEditing, { name, icon: catDraft.icon, color: catDraft.color, rem: catDraft.rem }); cat = catEditing; toast(`✏️ Updated ${cat.icon} ${esc(name)}`, "good"); }
  else {
    cat = { id: "c-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 20) + "-" + Date.now().toString(36).slice(-4), name, icon: catDraft.icon, color: catDraft.color, rem: catDraft.rem };
    const oi = cats.findIndex(c => c.id === "other"); cats.splice(oi < 0 ? cats.length : oi, 0, cat);
    toast(`🎉 Added the ${cat.icon} <b>${esc(name)}</b> category!`, "good");
  }
  saveCats();
  $("#cat-modal").classList.remove("open");
  if (catBackToEditor && $("#ev-modal").classList.contains("open")) { formCat = cat.id; if (!remsTouched && cat.rem) formRems = [...cat.rem]; drawForm(); }
  else if ($("#mgr-modal").classList.contains("open")) drawCatManager();
  render();
};
$("#cat-delete").onclick = () => {
  const c = catEditing; if (!c || c.id === "other") return;
  const n = events.filter(e => e.cat === c.id).length;
  if (!confirm(`Delete the “${c.name}” category?${n ? ` Its ${n} item(s) will move to “Other” — nothing is deleted.` : ""}`)) return;
  snapshot("delete-category");
  events.forEach(e => { if (e.cat === c.id) e.cat = "other"; });
  cats = cats.filter(x => x !== c); settings.hiddenCats = settings.hiddenCats.filter(x => x !== c.id); if (settings.focusCat === c.id) settings.focusCat = "";
  saveCats(); saveEvents(); saveSettings(); $("#cat-modal").classList.remove("open");
  if ($("#mgr-modal").classList.contains("open")) drawCatManager();
  render(); toast(`🗑 Deleted the ${c.icon} ${esc(c.name)} category.`);
};
$("#cat-cancel").onclick = () => $("#cat-modal").classList.remove("open");
function openCatManager() { closeModals(); drawCatManager(); openModal("#mgr-modal"); }
function drawCatManager() {
  $("#mgr-body").innerHTML = cats.map((c, i) => `<div class="mgr-row" style="--c:${c.color}">
      <span class="pill on">${c.icon} ${esc(c.name)}</span><small>${events.filter(e => e.cat === c.id).length} item(s)${c.rem ? " · 🔔 " + c.rem.map(remLabel).join(", ") : ""}</small>
      <span class="spacer"></span>
      <button class="icon-btn" data-mup="${i}" ${i === 0 ? "disabled" : ""} aria-label="Move up">↑</button><button class="icon-btn" data-mdown="${i}" ${i === cats.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
      <button class="btn ghost sm" data-medit="${i}">✏️ Edit</button></div>`).join("") +
    `<button class="btn primary w" data-act="cat-new">＋ New category</button>
     <button class="btn ghost w" id="cats-reset">↩ Add back any missing built-in categories</button>`;
  $("#cats-reset").onclick = () => { let n = 0; CATEGORIES.forEach(d => { if (!cats.some(c => c.id === d.id)) { cats.splice(cats.length - 1, 0, { ...d }); n++; } }); saveCats(); drawCatManager(); render(); toast(n ? `Added back ${n} built-in categories.` : "All built-in categories are already there."); };
}
$("#mgr-body").addEventListener("click", e => {
  const up = e.target.closest("[data-mup]"), dn = e.target.closest("[data-mdown]"), ed = e.target.closest("[data-medit]");
  if (up) { const i = +up.dataset.mup; [cats[i - 1], cats[i]] = [cats[i], cats[i - 1]]; saveCats(); drawCatManager(); render(); }
  if (dn) { const i = +dn.dataset.mdown; [cats[i + 1], cats[i]] = [cats[i], cats[i + 1]]; saveCats(); drawCatManager(); render(); }
  if (ed) openCatEditor(cats[+ed.dataset.medit]);
});

// ---------------- countdown to next big deadline ----------------
function renderCountdown() {
  const now = new Date(), occ = occsInRange(now, addDays(now, 120), false).filter(o => o.due > now);
  const big = occ.find(o => o.ev.priority === "high" || /exam|test|quiz|final|midterm/i.test(catById(o.ev.cat).name + " " + o.ev.title)) || occ[0];
  const el = $("#countdown");
  if (!big) { el.classList.add("hidden"); return; }
  el.classList.remove("hidden");
  const c = catById(big.ev.cat), ms = big.due - now, d = Math.floor(ms / DAY), h = Math.floor(ms % DAY / 3600000), m = Math.floor(ms % 3600000 / MIN);
  el.style.setProperty("--c", c.color);
  el.innerHTML = `<small>⏳ Next big deadline</small><b data-ev="${big.ev.id}" data-date="${big.date}">${c.icon} ${esc(big.ev.title)}</b>
    <div class="cd">${[[d, "days"], [h, "hours"], [m, "min"]].map(([n, l]) => `<span><b>${n}</b><i>${l}</i></span>`).join("")}</div>
    <small>${fmtDate(parseYMD(big.date))}${big.ev.allDay ? "" : " · " + fmtTime(big.ev.time)}</small>`;
}
$("#countdown").addEventListener("click", () => { const b = $("#countdown [data-ev]"); if (b) { const ev = events.find(x => x.id === b.dataset.ev); if (ev) openView(ev, b.dataset.date); } });

// ---------------- quick add ("Math exam Friday 9am") ----------------
function parseQuick(text) {
  let s = " " + text.trim() + " ", date = null, time = null, allDay = false;
  const now = new Date(), take = re => { const m = s.match(re); if (m) s = s.replace(m[0], " "); return m; };
  const wd = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"], wdShort = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const mons = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  let m;
  if ((m = take(/\s(?:at\s)?(\d{1,2})(?::(\d{2}))?\s?(am|pm)\b/i))) { let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; time = `${pad(h)}:${pad(+(m[2] || 0))}`; }
  else if ((m = take(/\s(?:at\s)?([01]?\d|2[0-3]):([0-5]\d)\b/))) time = `${pad(+m[1])}:${m[2]}`;
  else if (take(/\s(?:at\s)?noon\b/i)) time = "12:00";
  else if (take(/\s(?:at\s)?midnight\b/i)) time = "23:59";
  else if ((m = take(/\sat\s(\d{1,2})\b/i))) { let h = +m[1]; if (h < 7) h += 12; time = `${pad(h)}:00`; }
  if (take(/\s(today|tonight)\b/i)) { date = new Date(now); if (!time && /tonight/i.test(text)) time = "20:00"; }
  else if (take(/\s(tomorrow|tmr|tmrw)\b/i)) date = addDays(now, 1);
  else if ((m = take(/\sin\s(\d+)\s(day|days|week|weeks)\b/i))) date = addDays(now, +m[1] * (/week/i.test(m[2]) ? 7 : 1));
  else if ((m = take(/\s(?:on\s)?(next\s)?(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)\b/i))) {
    const k = m[2].toLowerCase().slice(0, 3), target = wdShort.indexOf(k === "tue" ? "tue" : k);
    let diff = (target - now.getDay() + 7) % 7; if (diff === 0) diff = 7; if (m[1]) diff += diff < 7 ? 7 : 0;
    date = addDays(now, diff);
  }
  else if ((m = take(/\s(?:on\s)?(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s(\d{1,2})(?:st|nd|rd|th)?\b/i)) || (m = take(/\s(?:on\s)?(\d{1,2})(?:st|nd|rd|th)?\s(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\b/i))) {
    const mon = mons.indexOf((isNaN(m[1]) ? m[1] : m[2]).toLowerCase().slice(0, 3)), day = +(isNaN(m[1]) ? m[2] : m[1]);
    date = new Date(now.getFullYear(), mon, day); if (date < addDays(now, -1)) date.setFullYear(date.getFullYear() + 1);
  }
  else if ((m = take(/\s(?:on\s)?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/))) { date = new Date(m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : now.getFullYear(), +m[1] - 1, +m[2]); if (!m[3] && date < addDays(now, -1)) date.setFullYear(date.getFullYear() + 1); }
  // category from keywords
  const low = text.toLowerCase();
  let cat = cats.find(c => c.id !== "other" && new RegExp("\\b" + c.name.toLowerCase().split(/[\s/]+/)[0].replace(/s$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?\\b").test(low));
  const KW = [[/\b(exam|final|midterm)s?\b/, ["exam", "test"]], [/\b(test|quiz)\b/, ["test"]], [/\b(hw|homework|worksheet|assignment)\b/, ["homework"]], [/\b(project|presentation|essay|report)\b/, ["project"]], [/\b(birthday|bday)\b/, ["birthday"]], [/\b(bill|pay|rent|subscription)\b/, ["bills"]], [/\b(class|lecture|lab)\b/, ["class"]], [/\b(doctor|dentist|gym|medicine|pill)\b/, ["health"]]];
  if (!cat) for (const [re, names] of KW) if (re.test(low)) { cat = cats.find(c => names.some(n => c.id === n || c.name.toLowerCase().startsWith(n))); if (cat) break; }
  const title = s.replace(/\s+(on|at|by|due)\s*$/i, "").replace(/\s+/g, " ").trim().replace(/^(on|at|by|due)\s+/i, "");
  if (!date) date = time ? new Date(now) : addDays(now, 1);
  if (!time) allDay = true;
  return { title: title ? title[0].toUpperCase() + title.slice(1) : text.trim(), date: ymd(date), time: time || "", allDay, cat: (cat || catById("other")).id };
}
$("#quick").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#quick-in").value.trim(); if (!v) return;
  const p = parseQuick(v), c = catById(p.cat);
  const ev = { id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created: Date.now(), remFrom: Date.now(), done: false, doneDates: [], end: "", priority: /exam|test|final|midterm/i.test(c.name + v) ? "high" : "medium",
    reminders: [...(c.rem || settings.defaultReminders)], repeat: "none", until: "", location: "", notes: "", tasks: [], ...p };
  events.push(ev); saveEvents(); $("#quick-in").value = ""; $("#quick-hint").textContent = ""; render(); checkReminders();
  const t = toast(`⚡ Added ${c.icon} <b>${esc(ev.title)}</b> — ${fmtDate(parseYMD(ev.date))}${ev.allDay ? " (all day)" : " at " + fmtTime(ev.time)} <button class="btn white sm" data-qedit>✏️ Edit</button> <button class="btn white sm" data-undo>Undo</button>`, "good", 9000, () => { events = events.filter(x => x !== ev); saveEvents(); render(); });
  t.querySelector("[data-qedit]").onclick = () => { openEditor(ev); t.querySelector(".x").click(); };
});
$("#quick-in").addEventListener("input", e => {
  const v = e.target.value.trim(), h = $("#quick-hint");
  if (!v) { h.textContent = ""; return; }
  const p = parseQuick(v), c = catById(p.cat);
  h.innerHTML = `${c.icon} <b>${esc(p.title)}</b> · ${fmtDate(parseYMD(p.date))}${p.allDay ? "" : " · " + fmtTime(p.time)}`;
});

// ---------------- modals / toasts ----------------
function openModal(s) { $(s).classList.add("open"); }
function closeModals() { $$(".modal").forEach(m => m.classList.remove("open")); }
document.addEventListener("click", e => {
  const c = e.target.closest("[data-close]");
  if (c) { (c.closest(".modal") || {}).classList?.remove("open"); return; }
  if (e.target.classList && e.target.classList.contains("modal")) e.target.classList.remove("open");
});
const closeTop = () => { const open = $$(".modal.open"); if (open.length) open.at(-1).classList.remove("open"); };
function toast(html, kind = "", ms = 4500, undo) {
  const t = document.createElement("div"); t.className = "toast " + kind; t.innerHTML = `<div>${html}</div><button class="x" aria-label="Dismiss">✕</button>`;
  $("#toasts").appendChild(t);
  const kill = () => { t.classList.add("out"); setTimeout(() => t.remove(), 300); };
  t.querySelector(".x").onclick = kill;
  const u = t.querySelector("[data-undo]"); if (u && undo) u.onclick = () => { undo(); kill(); };
  if (ms) setTimeout(kill, ms);
  return t;
}
function celebrate() {
  const colors = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"];
  for (let i = 0; i < 40; i++) { const c = document.createElement("i"); c.className = "confetti"; c.style.left = 50 + (Math.random() - .5) * 30 + "vw"; c.style.background = colors[i % 6]; c.style.setProperty("--dx", (Math.random() - .5) * 600 + "px"); c.style.setProperty("--r", Math.random() * 900 + "deg"); c.style.animationDelay = Math.random() * .2 + "s"; document.body.appendChild(c); setTimeout(() => c.remove(), 1800); }
}

// ---------------- notifications & reminder engine ----------------
let swReg = null;
const notifStatus = () => !("Notification" in window) ? "unsupported" : Notification.permission;
async function enableNotifications() {
  if (notifStatus() === "unsupported") { toast("⚠️ This browser doesn't support notifications. Use “Add to my calendar app” instead — your phone's calendar will remind you.", "bad", 8000); return; }
  const p = await Notification.requestPermission();
  render();
  if (p === "granted") { toast("🔔 Notifications are on! You'll be reminded before due dates.", "good"); notify("🔔 Notifications are working!", "This is how your reminders will look.", "test"); }
  else toast("🔕 Notifications were not allowed. You can change this in your browser settings.", "bad", 7000);
}
async function notify(title, body, key) {
  beep();
  if (notifStatus() !== "granted") return false;
  const opts = { body, icon: "icon.svg", badge: "icon.svg", tag: key, renotify: true, requireInteraction: true, data: { key },
    actions: key && key !== "test" ? [{ action: "snooze", title: "⏰ Snooze 10 min" }, { action: "done", title: "✔ Done" }] : [] };
  try {
    if (swReg && swReg.showNotification) { await swReg.showNotification(title, opts); return true; }
    const n = new Notification(title, opts); n.onclick = () => { window.focus(); n.close(); handleAction("open", key); }; return true;
  } catch (e) { try { new Notification(title, { body, icon: "icon.svg" }); return true; } catch (e2) { return false; } }
}
let audioCtx;
function beep() {
  if (!settings.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [660, 880, 990].forEach((f, i) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = f; o.type = "sine"; o.connect(g); g.connect(audioCtx.destination); const t = audioCtx.currentTime + i * .18; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .16); o.start(t); o.stop(t + .17); });
  } catch (e) {}
}
function clearFired(evId) { for (const k of Object.keys(fired)) if (k.startsWith(evId + "|")) delete fired[k]; save("rc-fired", fired); }

function fireReminder(ev, dateStr, minutes, late) {
  const due = dueAt(ev, dateStr), ms = due - Date.now(), c = catById(ev.cat), key = occKey(ev, dateStr);
  const when = ms <= 0 ? (ms > -2 * MIN ? "is due NOW" : `was due ${relTime(ms)}`) : `is due ${relTime(ms)}`;
  const title = `${ms <= 0 ? "⏰" : "🔔"} ${ev.title}`;
  const body = `${c.icon} ${c.name} ${when} — ${fmtDate(parseYMD(dateStr))}${ev.allDay ? "" : " at " + fmtTime(ev.time)}${ev.location ? " · " + ev.location : ""}${late ? " (missed reminder)" : ""}`;
  notify(title, body, key);
  const t = toast(`<b>${esc(title)}</b><br><small>${esc(body)}</small><div class="t-acts"><button class="btn white sm" data-ta="snooze">⏰ Snooze 10 min</button><button class="btn white sm" data-ta="done">✔ Done</button><button class="btn white sm" data-ta="open">Open</button></div>`, ms <= 0 ? "alarm" : "remind", 0);
  t.addEventListener("click", e => { const a = e.target.closest("[data-ta]"); if (a) { handleAction(a.dataset.ta, key); t.querySelector(".x").click(); } });
}
function handleAction(action, key) {
  if (!key || key === "test") return;
  const [id, dateStr] = key.split("|"), ev = events.find(e => e.id === id); if (!ev) return;
  if (action === "snooze") { snoozes.push({ key, at: Date.now() + 10 * MIN }); save("rc-snoozes", snoozes); toast("⏰ Snoozed for 10 minutes."); }
  else if (action === "done") { if (!isDone(ev, dateStr)) toggleDone(ev, dateStr); }
  else openView(ev, dateStr);
}
function checkReminders() {
  const now = Date.now(), from = new Date(now - DAY), to = new Date(now + 60 * DAY);
  let changed = false;
  for (const ev of events) {
    if (!(ev.reminders || []).length) continue;
    for (const ds of occurrences(ev, from, to)) {
      if (isDone(ev, ds)) continue;
      const due = dueAt(ev, ds).getTime();
      for (const m of ev.reminders) {
        const at = due - m * MIN, k = `${ev.id}|${ds}|${m}`;
        if (at <= now && at > now - DAY && !fired[k] && at >= (ev.remFrom || ev.created || 0) - 10 * MIN) {
          fired[k] = now; changed = true;
          fireReminder(ev, ds, m, now - at > 5 * MIN);
        }
      }
    }
  }
  // snoozed reminders
  const due = snoozes.filter(s => s.at <= now);
  if (due.length) {
    snoozes = snoozes.filter(s => s.at > now); save("rc-snoozes", snoozes);
    due.forEach(s => { const [id, ds] = s.key.split("|"), ev = events.find(e => e.id === id); if (ev && !isDone(ev, ds)) fireReminder(ev, ds, 0, false); });
  }
  if (changed) {
    for (const [k, t] of Object.entries(fired)) if (t < now - 45 * DAY) delete fired[k];
    save("rc-fired", fired);
  }
  updateBadge();
}
function updateBadge() {
  const now = new Date(), occ = occsInRange(addDays(now, -30), now, false).filter(o => !o.done && (o.due < now || o.date === ymd(now)));
  document.title = occ.length ? `(${occ.length}) Reminder Calendar` : "Reminder Calendar";
  if (navigator.setAppBadge) (occ.length ? navigator.setAppBadge(occ.length) : navigator.clearAppBadge()).catch(() => {});
}

// ---------------- export / import ----------------
const icsEsc = s => String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
const icsDT = (dateStr, hm) => dateStr.replace(/-/g, "") + (hm ? "T" + hm.replace(":", "") + "00" : "");
function icsTrigger(m) { if (m === 0) return "PT0M"; if (m % 1440 === 0) return `-P${m / 1440}D`; if (m % 60 === 0) return `-PT${m / 60}H`; return `-PT${m}M`; }
function buildICS(list) {
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Reminder Calendar//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  for (const ev of list) {
    L.push("BEGIN:VEVENT", `UID:${ev.id}@reminder-calendar`, `DTSTAMP:${stamp}`, `SUMMARY:${icsEsc(catById(ev.cat).icon + " " + ev.title)}`);
    if (ev.allDay) { L.push(`DTSTART;VALUE=DATE:${icsDT(ev.date)}`, `DTEND;VALUE=DATE:${icsDT(ymd(addDays(parseYMD(ev.date), 1)))}`); }
    else { const end = ev.end && ev.end > ev.time ? ev.end : (() => { const t = toMin(ev.time) + 30; return t >= 1440 ? "23:59" : `${pad(Math.floor(t / 60))}:${pad(t % 60)}`; })(); L.push(`DTSTART:${icsDT(ev.date, ev.time)}`, `DTEND:${icsDT(ev.date, end)}`); }
    const rr = { daily: "FREQ=DAILY", weekdays: "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR", weekly: "FREQ=WEEKLY", biweekly: "FREQ=WEEKLY;INTERVAL=2", monthly: "FREQ=MONTHLY", yearly: "FREQ=YEARLY" }[ev.repeat];
    if (rr) L.push(`RRULE:${rr}${ev.until ? ";UNTIL=" + icsDT(ev.until) + "T235959" : ""}`);
    if (ev.location) L.push(`LOCATION:${icsEsc(ev.location)}`);
    L.push(`DESCRIPTION:${icsEsc((ev.notes ? ev.notes + "\n\n" : "") + "Category: " + catById(ev.cat).name + " · Priority: " + (ev.priority || "medium"))}`);
    if (ev.done) L.push("STATUS:CONFIRMED");
    for (const m of ev.reminders || []) L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(ev.title)}`, `TRIGGER:${icsTrigger(m)}`, "END:VALARM");
    L.push("END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.join("\r\n");
}
function download(name, text, type) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function downloadICS(list, name) {
  if (!list.length) { toast("Nothing to export yet."); return; }
  download(`${(name || "reminders").replace(/[^\w\- ]+/g, "").trim() || "reminders"}.ics`, buildICS(list), "text/calendar");
  toast("📅 Calendar file downloaded. Open it to add it to your phone's or computer's calendar app — it will remind you even when this website is closed.", "good", 9000);
}
function googleLink(ev, dateStr) {
  const s = ev.allDay ? icsDT(dateStr) : icsDT(dateStr, ev.time), e = ev.allDay ? icsDT(ymd(addDays(parseYMD(dateStr), 1))) : icsDT(dateStr, ev.end && ev.end > ev.time ? ev.end : ev.time);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(ev.title)}&dates=${s}/${e}&details=${encodeURIComponent(ev.notes || "")}&location=${encodeURIComponent(ev.location || "")}`;
}
function exportJSON() { download(`reminder-calendar-backup-${ymd(new Date())}.json`, JSON.stringify({ ...bundle(), exported: new Date().toISOString() }, null, 2), "application/json"); settings.lastBackup = Date.now(); saveSettings(); toast("💾 Backup downloaded.", "good"); }
$("#import-file").onchange = async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const data = JSON.parse(await file.text()), list = Array.isArray(data) ? data : data.events;
    if (!Array.isArray(list)) throw new Error("No reminders found in this file.");
    const valid = list.filter(x => x && typeof x.title === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x.date || ""));
    await snapshot("import");
    if (Array.isArray(data.cats)) data.cats.forEach(c => { if (c && c.id && c.name && !cats.some(x => x.id === c.id)) cats.push(c); }), saveCats();
    const ids = new Set(events.map(x => x.id)); let added = 0;
    valid.forEach(x => { if (!x.id || ids.has(x.id)) x.id = "e" + Math.random().toString(36).slice(2, 10); events.push({ cat: "other", reminders: [], priority: "medium", repeat: "none", ...x, title: x.title.slice(0, 120) }); added++; });
    saveEvents(); render(); toast(`📥 Imported ${added} reminder${added === 1 ? "" : "s"}.`, "good");
  } catch (err) { toast("⚠️ Could not import: " + esc(err.message), "bad", 7000); }
  e.target.value = "";
};

// ---------------- settings ----------------
function openSettings() {
  const st = notifStatus();
  $("#set-body").innerHTML = `
    <section class="set"><h3>🔔 Notifications</h3>
      <p class="muted">Status: <b>${{ granted: "On ✅", denied: "Blocked 🚫", default: "Off", unsupported: "Not supported" }[st]}</b></p>
      <div class="row">${st === "default" ? `<button class="btn primary" data-act="enable">Enable notifications</button>` : ""}<button class="btn ghost" data-act="test">Send test reminder</button></div>
      <label class="check"><input type="checkbox" id="s-sound" ${settings.sound ? "checked" : ""}> 🔊 Play a sound with reminders</label>
      <div class="info-box"><b>How to make sure you never miss a reminder</b><ul>
        <li>Keep this site open in a tab, or <b>install it as an app</b> (browser menu → “Install app” / “Add to Home Screen”).</li>
        <li>For reminders even when the site is closed, use <b>📅 Export to my calendar app</b>. Your phone's calendar will alert you at every reminder time.</li>
        <li>Missed reminders (while the site was closed) are shown as soon as you open it again.</li></ul></div>
    </section>
    <section class="set"><h3>🛡️ Saving & safety</h3><div id="storage-info" class="storage-info">Checking…</div>
      <div class="row"><button class="btn ghost" data-act="backup">💾 Download backup file</button><button class="btn ghost" data-act="import">📥 Restore from backup file</button></div>
      <details class="snaps"><summary>♻️ Restore an automatic snapshot</summary><div id="snap-list">Loading…</div></details>
    </section>
    <section class="set"><h3>🏷️ Categories</h3><p class="muted">Add your own categories (like 🎓 Exams), change colors and emojis, and set default reminders for each one.</p>
      <div class="row"><button class="btn primary" data-act="cat-new">＋ New category</button><button class="btn ghost" data-act="cat-manage">✏️ Edit categories</button></div></section>
    <section class="set"><h3>⏰ Default reminders for new items</h3>
      <div class="chips" id="s-rems">${REMINDER_PRESETS.map(([m]) => `<button type="button" class="${settings.defaultReminders.includes(m) ? "on" : ""}" data-srem="${m}">${settings.defaultReminders.includes(m) ? "✓ " : ""}${remLabel(m)}</button>`).join("")}</div>
      <label>All-day items: remind relative to <input type="time" id="s-allday" value="${settings.allDayTime}"></label>
    </section>
    <section class="set"><h3>🎨 Display</h3>
      <div class="grid2">
        <label>Theme <select id="s-theme"><option value="auto">Automatic</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
        <label>Week starts on <select id="s-week"><option value="0">Sunday</option><option value="1">Monday</option><option value="6">Saturday</option></select></label>
        <label>Time format <select id="s-h24"><option value="0">12-hour (3:00 PM)</option><option value="1">24-hour (15:00)</option></select></label>
      </div>
    </section>
    <section class="set"><h3>💾 Your data</h3>
      <p class="muted">Everything is saved privately in this browser on this device. Download a backup to move it to another device.</p>
      <div class="row"><button class="btn ghost" data-act="ics-all">📅 Export to calendar app (.ics)</button><button class="btn ghost" data-act="backup">💾 Download backup</button><button class="btn ghost" data-act="import">📥 Import backup</button></div>
      <div class="row"><button class="btn ghost" data-act="samples">✨ Add example reminders</button><button class="btn ghost" data-act="clear-done">🧹 Delete completed items</button><button class="btn danger" data-act="wipe">🗑 Delete everything</button></div>
    </section>
    <section class="set"><h3>⌨️ Keyboard shortcuts</h3><p class="muted"><kbd>N</kbd> new · <kbd>T</kbd> today · <kbd>←</kbd>/<kbd>→</kbd> previous / next · <kbd>M</kbd> <kbd>W</kbd> <kbd>D</kbd> <kbd>A</kbd> month / week / day / agenda · <kbd>/</kbd> search · <kbd>Esc</kbd> close</p></section>`;
  $("#s-theme").value = settings.theme; $("#s-week").value = settings.weekStart; $("#s-h24").value = settings.h24 ? 1 : 0;
  $("#s-sound").onchange = e => { settings.sound = e.target.checked; saveSettings(); if (settings.sound) beep(); };
  $("#s-allday").onchange = e => { settings.allDayTime = e.target.value || "08:00"; saveSettings(); };
  $("#s-theme").onchange = e => { settings.theme = e.target.value; saveSettings(); render(); };
  $("#s-week").onchange = e => { settings.weekStart = +e.target.value; saveSettings(); render(); };
  $("#s-h24").onchange = e => { settings.h24 = e.target.value === "1"; saveSettings(); render(); };
  $("#s-rems").onclick = e => { const b = e.target.closest("[data-srem]"); if (!b) return; const m = +b.dataset.srem; settings.defaultReminders = settings.defaultReminders.includes(m) ? settings.defaultReminders.filter(x => x !== m) : [...settings.defaultReminders, m]; saveSettings(); openSettings(); };
  openModal("#set-modal");
  fillStorageInfo();
}
async function fillStorageInfo() {
  const persisted = navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null;
  let est = ""; try { const e = await navigator.storage.estimate(); est = ` · using ${(e.usage / 1024).toFixed(0)} KB`; } catch (e) {}
  const el = $("#storage-info"); if (!el) return;
  el.innerHTML = `<ul>
    <li>${storageOK ? "✅" : "⚠️"} Main storage: <b>${storageOK ? "working" : "blocked (private mode?)"}</b></li>
    <li>${DB.db ? "✅" : "⚠️"} Backup storage (IndexedDB): <b>${DB.db ? "working" : "not available"}</b></li>
    <li>${persisted ? "✅" : "ℹ️"} Permanent storage: <b>${persisted ? "granted — the browser won't clear it to save space" : "not granted yet (install the app to make it permanent)"}</b></li>
    <li>💾 Last saved: <b>${lastSaved ? new Date(lastSaved).toLocaleString() : "—"}</b>${est}</li>
    <li>📦 ${events.length} item(s), ${cats.length} categories</li>
    <li>🗄️ Last backup file: <b>${settings.lastBackup ? new Date(settings.lastBackup).toLocaleDateString() : "never"}</b></li></ul>
    <p class="muted">Your data stays on <b>this device and this browser</b>. It is kept when you close or reload the page and when the website is updated. It is only lost if you clear your browser's site data, use a private/incognito window, or switch to another browser/device — use a backup file to move it.</p>`;
  const keys = ((await DB.keys("snapshots")) || []).map(String).sort().reverse();
  const list = $("#snap-list"); if (!list) return;
  list.innerHTML = keys.length ? (await Promise.all(keys.map(async k => { const b = await DB.get("snapshots", k); const label = k.startsWith("day-") ? `📅 Daily snapshot ${k.slice(4)}` : `🛟 Before ${k.split("-").slice(1, -1).join(" ")} · ${new Date(+k.split("-").at(-1)).toLocaleString()}`; return `<div class="snap"><span>${label}<small>${(b && b.events || []).length} items</small></span><button class="btn ghost sm" data-snap="${esc(k)}">Restore</button></div>`; }))).join("") : `<p class="muted">Snapshots appear automatically (one per day, and before any delete or import).</p>`;
}

function addSamples() {
  const t = new Date(), d = n => ymd(addDays(t, n)), id = () => "e" + Math.random().toString(36).slice(2, 10);
  const s = [
    { title: "Physics homework: Free Fall worksheet", cat: "homework", date: d(1), time: "23:59", priority: "medium", reminders: [1440, 120] },
    { title: "Physics Quarter test", cat: "test", date: d(5), time: "08:30", priority: "high", reminders: [10080, 2880, 1440, 60], location: "Room 204", notes: "Study kinematics equations and vectors." },
    { title: "Science fair project due", cat: "project", date: d(12), allDay: true, priority: "high", reminders: [10080, 4320, 1440] },
    { title: "Lab report: Momentum conservation", cat: "homework", date: d(3), time: "15:00", priority: "medium", reminders: [1440, 60] },
    { title: "Math class", cat: "class", date: d(0), time: "10:00", end: "11:00", priority: "low", reminders: [15], repeat: "weekdays" },
    { title: "Mom's birthday 🎉", cat: "birthday", date: d(9), allDay: true, priority: "high", reminders: [10080, 1440], repeat: "yearly" },
    { title: "Phone bill", cat: "bills", date: d(7), allDay: true, priority: "medium", reminders: [2880], repeat: "monthly" },
    { title: "Dentist appointment", cat: "health", date: d(4), time: "16:30", end: "17:15", priority: "medium", reminders: [1440, 60], location: "Smile Dental" }
  ];
  s.forEach(x => events.push({ id: id(), created: Date.now(), done: false, doneDates: [], repeat: "none", allDay: false, end: "", until: "", notes: "", location: "", ...x, time: x.allDay ? "" : x.time }));
  saveEvents(); render(); toast("✨ Added 8 example reminders. Edit or delete them anytime.", "good");
}

// ---------------- events / wiring ----------------
function move(dir) {
  if (view === "month") cursor = addMonths(new Date(cursor.getFullYear(), cursor.getMonth(), 1), dir);
  else if (view === "week") cursor = addDays(cursor, 7 * dir);
  else if (view === "day") cursor = addDays(cursor, dir);
  else cursor = addMonths(cursor, dir);
  render();
}
function setView(v) { view = v; settings.view = v; saveSettings(); render(); }
$("#prev").onclick = () => move(-1); $("#next").onclick = () => move(1);
$("#today").onclick = () => { cursor = new Date(); cursor.setHours(0, 0, 0, 0); render(); };
$("#views").onclick = e => { const b = e.target.closest("[data-v]"); if (b) setView(b.dataset.v); };
$("#add-btn").onclick = () => openEditor(null, ymd(cursor));
$("#settings-btn").onclick = openSettings;
$("#theme-btn").onclick = () => { settings.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; saveSettings(); render(); };
$("#search").oninput = () => { if (q() && view !== "agenda") setView("agenda"); else render(); };
$("#menu-btn").onclick = () => $("#side").classList.toggle("open");
$("#show-done").onchange = e => { settings.showDone = e.target.checked; saveSettings(); render(); };
$("#cats-all").onclick = () => { settings.hiddenCats = settings.hiddenCats.length ? [] : cats.map(c => c.id); saveSettings(); render(); };
$("#banner-enable").onclick = enableNotifications;
$("#banner-close").onclick = () => { settings.bannerDismissed = true; saveSettings(); render(); };

document.addEventListener("click", e => {
  const t = e.target;
  const act = t.closest("[data-act]");
  if (act) {
    const a = act.dataset.act;
    if (a === "enable") enableNotifications();
    if (a === "test") { if (notifStatus() !== "granted") toast("🔔 Test reminder (enable notifications to also get it outside this page)."); notify("🔔 Test reminder", "Your reminders will look like this.", "test"); if (notifStatus() === "granted") toast("Test notification sent! Check your notifications.", "good"); }
    if (a === "ics-all") downloadICS(events, "all-reminders");
    if (a === "backup") exportJSON();
    if (a === "import") $("#import-file").click();
    if (a === "samples") { closeModals(); addSamples(); }
    if (a === "new") openEditor(null, ymd(cursor));
    if (a === "cat-new") openCatEditor(null, act.dataset.from === "editor");
    if (a === "cat-manage") openCatManager();
    if (a === "clear-done") { const n = events.filter(x => x.done).length; if (n && confirm(`Delete ${n} completed item(s)?`)) { snapshot("clear-done"); events = events.filter(x => !x.done); saveEvents(); render(); toast(`🧹 Deleted ${n} completed item(s).`); } else if (!n) toast("No completed items to delete."); }
    if (a === "wipe") { if (confirm("Delete ALL reminders? (A snapshot is kept — you can restore it in ⚙️ Settings → Restore.)")) { snapshot("delete-all"); events = []; fired = {}; snoozes = []; saveEvents(); save("rc-fired", fired); save("rc-snoozes", snoozes); closeModals(); render(); toast("🗑 Everything was deleted."); } }
    return;
  }
  const snapBtn = t.closest("[data-snap]");
  if (snapBtn) { (async () => { const b = await DB.get("snapshots", snapBtn.dataset.snap); if (!b) return toast("Snapshot not found.", "bad"); if (!confirm(`Restore this snapshot with ${b.events.length} item(s)? Your current data is saved as a snapshot first.`)) return; await snapshot("restore"); applyBundle(b); persistNow(); closeModals(); render(); toast("♻️ Snapshot restored.", "good"); })(); return; }
  const tick = t.closest("[data-tick]");
  if (tick) { const [id, ds] = tick.dataset.tick.split("|"); const ev = events.find(x => x.id === id); if (ev) toggleDone(ev, ds); return; }
  if (t.closest("#main, #upcoming")) {
    const evEl = t.closest("[data-ev]");
    if (evEl) { const ev = events.find(x => x.id === evEl.dataset.ev); if (ev) openView(ev, evEl.dataset.date); return; }
    const more = t.closest("[data-more]"); if (more) { cursor = parseYMD(more.dataset.more); setView("day"); return; }
    const gd = t.closest("[data-goday]"); if (gd) { cursor = parseYMD(gd.dataset.goday); setView("day"); return; }
    const slot = t.closest("[data-slot]"); if (slot) { const [ds, h] = slot.dataset.slot.split("|"); openEditor(null, ds, `${pad(+h)}:00`); return; }
    const day = t.closest("[data-day]"); if (day) { openEditor(null, day.dataset.day); return; }
  }
  const mini = t.closest("[data-mini]"); if (mini) { cursor = addMonths(new Date(cursor.getFullYear(), cursor.getMonth(), 1), +mini.dataset.mini); render(); return; }
  const gd2 = t.closest("#mini [data-goday]"); if (gd2) { cursor = parseYMD(gd2.dataset.goday); if (view === "agenda") setView("day"); else render(); $("#side").classList.remove("open"); return; }
  const cat = t.closest("[data-cat]");
  if (cat) { settings.hiddenCats = cat.checked ? settings.hiddenCats.filter(c => c !== cat.dataset.cat) : [...settings.hiddenCats, cat.dataset.cat]; saveSettings(); render(); return; }
  const stat = t.closest("[data-stat]"); if (stat) { setView("agenda"); return; }
});
// drag & drop (month view, non-repeating items)
document.addEventListener("dragstart", e => { const el = e.target.closest && e.target.closest(".ev[draggable=true]"); if (el) { e.dataTransfer.setData("text/plain", el.dataset.ev); el.classList.add("dragging"); } });
document.addEventListener("dragover", e => { const c = e.target.closest && e.target.closest(".cell, .allday [data-day]"); if (c) { e.preventDefault(); c.classList.add("drop"); } });
document.addEventListener("dragleave", e => { const c = e.target.closest && e.target.closest(".cell"); if (c) c.classList.remove("drop"); });
document.addEventListener("drop", e => {
  const c = e.target.closest && e.target.closest("[data-day]"); if (!c) return; e.preventDefault();
  const ev = events.find(x => x.id === e.dataTransfer.getData("text/plain")); if (!ev || ev.date === c.dataset.day) { render(); return; }
  ev.date = c.dataset.day; clearFired(ev.id); ev.remFrom = Date.now(); saveEvents(); render(); toast(`📦 Moved “${esc(ev.title)}” to ${fmtDate(parseYMD(ev.date))}.`);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeTop(); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey || e.altKey || $(".modal.open")) return;
  const k = e.key.toLowerCase();
  if (k === "n") { e.preventDefault(); openEditor(null, ymd(cursor)); }
  else if (k === "t") $("#today").click();
  else if (e.key === "ArrowLeft") move(-1);
  else if (e.key === "ArrowRight") move(1);
  else if (k === "m") setView("month"); else if (k === "w") setView("week"); else if (k === "d") setView("day"); else if (k === "a") setView("agenda");
  else if (k === "/") { e.preventDefault(); $("#search").focus(); }
});
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => settings.theme === "auto" && render());

// service worker (offline + notification buttons)
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").then(r => { swReg = r; }).catch(() => {});
  navigator.serviceWorker.addEventListener("message", e => { if (e.data && e.data.type === "notification-action") handleAction(e.data.action, e.data.key); });
}
// opened from a notification while the app was closed
const params = new URLSearchParams(location.search);
if (params.get("key")) { setTimeout(() => handleAction(params.get("action") || "open", params.get("key")), 400); history.replaceState(null, "", location.pathname); }
// keep events in sync across tabs
window.addEventListener("storage", e => { if (e.key === "rc-events") { events = load("rc-events", []); render(); } if (e.key === "rc-cats") { loadCats(); render(); } if (e.key === "rc-fired") fired = load("rc-fired", {}); });

render();
checkReminders();
(async () => {
  await DB.open();
  const stored = await DB.get("kv", "state");
  let localEmpty = !events.length; try { localEmpty = localEmpty && !localStorage.getItem("rc-events"); } catch (e) {}
  if (stored && Array.isArray(stored.events) && ((stored.savedAt || 0) > lastSaved || (!events.length && stored.events.length))) {
    const wasEmpty = !events.length;
    applyBundle(stored); lastSaved = stored.savedAt || Date.now();
    render(); checkReminders();
    if (wasEmpty && stored.events.length) toast(`♻️ Restored your ${stored.events.length} reminder(s) from backup storage.`, "good", 7000);
  }
  ready = true;
  await persistNow();
  pruneSnapshots();
  if (navigator.storage && navigator.storage.persist) { try { if (!(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {} }
})();
window.addEventListener("pagehide", () => { if (ready) persistNow(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && ready) persistNow(); });
setInterval(checkReminders, 15000);
setInterval(() => { if (!$(".modal.open")) render(); else renderCountdown(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { checkReminders(); render(); } });
window.RC = { checkReminders, events: () => events, fired: () => fired, buildICS }; // for testing
})();
