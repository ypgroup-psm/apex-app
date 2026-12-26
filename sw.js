/* Keeps a copy of the screens so the app opens fast and can be installed.
 * It never stores anything from the private server: those calls go to another
 * site and are left alone. Newer screens are always tried first. */
const CACHE = 'apex-screens';
const FILES = ['./', 'app.css', 'app.js', 'config.js', 'manifest.webmanifest', 'fonts/plus-jakarta-sans.woff2', 'icons/icon.svg', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      // Saved without the ?v= part, so only the newest copy of a file is kept.
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url.origin + url.pathname, copy))); }
      return r;
    }).catch(() => caches.match(url.origin + url.pathname).then(r => r || Response.error()))
  );
});
