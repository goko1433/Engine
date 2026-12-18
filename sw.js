const CACHE_NAME = "engine-evolution-v2.4.0";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./?v=2.4.0",
  "./style.css?v=2.4.0",
  "./script.js?v=2.4.0",
  "./engine3d.js?v=2.4.0",
  "./road.js?v=2.4.0",
  "./sound.js?v=2.4.0",
  "./manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE.map(url => new Request(url, {cache:"reload"}))))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("engine-evolution-") && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => cache.match(event.request)).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== "basic") {
            return networkResponse;
          }
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return networkResponse;
        })
        .catch(() => event.request.mode === "navigate" ? caches.open(CACHE_NAME).then(cache => cache.match("./index.html")) : Response.error());
    })
  );
});
