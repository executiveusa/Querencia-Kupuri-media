// Querencia Offline-First Service Worker (v1)
// Enables the Secret Mexico Atlas, Passport, and editorial scenes to load without Wi-Fi.

const CACHE_NAME = "querencia-offline-v1"
const CORE_ASSETS = [
  "/es",
  "/en",
  "/es/regalo",
  "/en/regalo",
  "/es/caso",
  "/api/places",
  "/manifest.webmanifest",
  "/icon.svg",
  "/media/scenes/cdmx.jpg",
  "/media/scenes/tepoztlan.jpg",
  "/media/scenes/aguas.jpg",
  "/media/scenes/valle.jpg",
  "/media/scenes/pacifico.jpg",
  "/media/scenes/querencia.jpg",
]

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    }),
  )
  self.skipWaiting()
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
    ),
  )
  self.clients.claim()
})

self.addEventListener("fetch", (event) => {
  const { request } = event
  if (request.method !== "GET") return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Navigation & API: Network-first with cache fallback so fresh data wins online and works offline
  if (request.mode === "navigate" || url.pathname.startsWith("/api/")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/es"))),
    )
    return
  }

  // Static media / JS / CSS: Stale-while-revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => cached)
      return cached || networkFetch
    }),
  )
})
