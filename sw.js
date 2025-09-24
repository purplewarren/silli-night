self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => self.clients.claim());

const VERSION = (self.__BUILD_VERSION__ || "v1");
const CACHE = `silli-night-${VERSION}`;

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith((async () => {
    try { return await fetch(req); } catch { 
      const cache = await caches.open(CACHE);
      const res = await cache.match(req);
      return res || fetch(req);
    }
  })());
});
