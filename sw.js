/**
 * Service Worker PWA — CondoCheck (Condominio TERMINAL)
 * Per notificare a tutti i condòmini una nuova versione su GitHub Pages,
 * incrementa semplicemente APP_VERSION ad ogni aggiornamento pubblicato.
 */
const APP_VERSION = "2026.12.30-v15";
const CACHE_NAME = `condocheck-cache-${APP_VERSION}`;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./data/initial-data.js",
  "./js/crypto.js",
  "./js/audit.js",
  "./js/pdf-import.js",
  "./js/charts.js",
  "./js/pwa.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  // Non chiamiamo skipWaiting() subito: lasciamo che l'app mostri il banner "Nuova versione disponibile"
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("condocheck-cache-") && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Per i file locali dell'app: Network-First (bypassando la cache HTTP di GitHub Pages) con fallback a Cache offline
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(new Request(req, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  // Per risorse CDN (Chart.js, PDF.js, Google Fonts): Cache-First con aggiornamento in background
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
