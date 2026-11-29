// Service worker: offline support + notification clicks.
const CACHE = "reminder-calendar-v1";
const FILES = ["./", "./index.html", "./style.css", "./app.js", "./icon.svg", "./manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const data = e.notification.data || {}, action = e.action || "open";
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (all.length) { all[0].postMessage({ type: "notification-action", action, key: data.key }); return all[0].focus(); }
    return self.clients.openWindow(`./index.html?action=${action}&key=${encodeURIComponent(data.key || "")}`);
  })());
});
