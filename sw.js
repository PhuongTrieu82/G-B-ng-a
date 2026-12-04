const V = "gbd-v1.1.1";
const FILES = ["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("gbd-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  const lib = u.hostname === "www.gstatic.com" || u.hostname === "cdn.jsdelivr.net";
  if (e.request.method !== "GET" || (!lib && u.origin !== location.origin)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request)));
});
