// Dress Me v3. Pages: network first so updates show up. Scanner files (large, never change): cache first.
// Everything is saved after the first visit, so the mirror still works with no Wi-Fi at the venue.
const CACHE = "dressme-v3-3";
const CORE = ["./", "./index.html", "./icon-180.png", "./icon-512.png", "./manifest.webmanifest"];
const SCANNER = ["./vendor/vision_bundle.mjs", "./vendor/pose_landmarker_full.task",
  "./vendor/wasm/vision_wasm_internal.js", "./vendor/wasm/vision_wasm_internal.wasm"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).then(() => c.addAll(SCANNER).catch(() => {}))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin && url.pathname.includes("/vendor/")) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => {
      const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r;
    })));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(m => m || caches.match("./index.html")))
  );
});
