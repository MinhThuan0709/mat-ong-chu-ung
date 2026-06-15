const CACHE_NAME = 'chu-ung-honey-v2';
const CRITICAL_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './css/aos.css',
  './js/app.js',
  './manifest.json'
];
const LAZY_ASSETS = [
  './js/tailwind.js',
  './js/chart.js',
  './js/vanilla-tilt.js',
  './js/aos.js',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
  './assets/media/media-manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        // Pre-cache critical assets immediately
        return cache.addAll(CRITICAL_ASSETS);
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== CACHE_NAME) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
    );
    // Take control of all clients immediately
    self.clients.claim();
});

self.addEventListener('fetch', event => {
  const request = event.request;

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  // For HTML pages: Network-first strategy (always try fresh content)
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request).then(cached => cached || offlineFallback()))
    );
    return;
  }

  // For images/media: Cache-first with network fallback
  if (request.destination === 'image' || request.url.includes('/assets/media/')) {
    event.respondWith(
      caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        });
      })
    );
    return;
  }

  // For all other assets: Stale-while-revalidate
  event.respondWith(
    caches.match(request).then(cached => {
      const fetchPromise = fetch(request)
        .then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

function offlineFallback() {
  return new Response(`
    <!DOCTYPE html>
    <html lang="vi">
    <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mật Ong Chú Ưng - Offline</title>
    <style>body{font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#fcf9f3;color:#7f5700;text-align:center}
    .container{max-width:400px;padding:2rem}h1{font-size:1.5rem}p{color:#847560;line-height:1.6}.emoji{font-size:3rem;margin-bottom:1rem}
    button{background:#7f5700;color:white;border:none;padding:0.75rem 1.5rem;border-radius:8px;cursor:pointer;font-size:1rem;margin-top:1rem}</style></head>
    <body><div class="container"><div class="emoji">🍯</div><h1>Đang Ngoại Tuyến</h1>
    <p>Bạn đang không có kết nối internet. Vui lòng kiểm tra lại kết nối mạng để truy cập Mật Ong Chú Ưng.</p>
    <button onclick="location.reload()">Thử Lại</button></div></body></html>
  `, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
