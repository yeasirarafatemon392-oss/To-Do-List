// Offline support: always try the network first, fall back to the saved copy
const CACHE = 'buet-focus-v2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !(e.request.url.startsWith(self.location.origin) || e.request.url.startsWith('https://cdnjs.cloudflare.com/'))) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch:true}))
  );
});
