const CACHE = 'qadri-v1';

const FILES = [
  './',
  './index.html',
  './dashboard.html',
  './products.html',
  './orders.html',
  './account.html',
  './support.html',
  './firebase-config.js',
  './manifest.json',
  './icon.svg'
];

// INSTALL — files cache karo
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

// ACTIVATE — purana version delete
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// FETCH — Network first, phir cache
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (!e.request.url.startsWith('http')) return;

  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() =>
        caches.match(e.request)
          .then(r => r || caches.match('./index.html'))
      )
  );
});
