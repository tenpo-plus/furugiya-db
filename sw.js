const CACHE = 'furugiya-db-v185';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (/googlesyndication|doubleclick|googleads|adsbygoogle|googletagmanager/.test(url.href)) return;
  if (url.origin !== self.location.origin) return;
  const isStatic = /\.(?:jpg|jpeg|png|gif|webp|svg|ico|webmanifest)$/.test(url.pathname);
  if (isStatic) {
    // Images/icons rarely change: serve from cache first, refresh in background.
    e.respondWith(
      caches.open(CACHE).then(cache => cache.match(e.request).then(hit => {
        const refresh = fetch(e.request).then(res => {
          if (res.ok) cache.put(e.request, res.clone());
          return res;
        }).catch(() => hit);
        return hit || refresh;
      }))
    );
    return;
  }
  // Pages: network first so counts/listings stay fresh, cache as offline fallback.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
