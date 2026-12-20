// Umbau-Taktgeber: läuft auch ohne Netz.
// Antwortet sofort aus dem Speicher und holt im Hintergrund die neueste Fassung.
// Eine neue Fassung ist damit beim übernächsten Öffnen da.
const SPEICHER = "umbau-v10";
const DATEIEN = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-512.png", "schrift/archivo.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(alle => Promise.all(alle.filter(k => k !== SPEICHER).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(SPEICHER).then(async c => {
    const alt = await c.match(req, { ignoreSearch: true });
    const neu = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (alt) { e.waitUntil(neu); return alt; }
    return (await neu) || (await c.match("index.html")) || Response.error();
  }));
});
