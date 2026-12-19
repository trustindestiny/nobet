const CACHE_NAME = "nobet-asistani-aralik-2026-v10";
const APP_ROOT = new URL("./", self.location.href);
const CORE_ASSETS = [
  APP_ROOT.href,
  new URL("./manifest.webmanifest", self.location.href).href,
  new URL("./icons/zzz-icon.svg", self.location.href).href,
  new URL("./icons/icon-192.png", self.location.href).href,
  new URL("./icons/icon-512.png", self.location.href).href,
  new URL("./icons/icon-180.png", self.location.href).href,
  new URL("./firebase-sync.js", self.location.href).href,
  new URL("./firebase-config.js", self.location.href).href
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(APP_ROOT.href, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(APP_ROOT.href)) || (await caches.match(request)))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});