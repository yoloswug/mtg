// ── MTG Service Worker 🐸 ────────────────────────────────────────────────
// Caches each deck's static shell for offline use. Live data (Supabase,
// Scryfall) still needs the network but the UI and deck list will work
// offline after first load.

const CACHE_NAME = 'mtg-v1';
const URLS_TO_CACHE = [
  '/mtg/',
  '/mtg/index.html',
  '/mtg/favicon.svg',
  '/mtg/manifest.json',
  '/mtg/glarb/',
  '/mtg/glarb/index.html',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(URLS_TO_CACHE).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first for same-origin /mtg/* paths, cache fallback.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin && url.pathname.startsWith('/mtg')) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
  }
});
