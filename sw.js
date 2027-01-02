const CACHE_NAME = 'romantic-journey-v5';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json'
    // Note: External media (audio, images from unsplash) are generally handled by browser cache 
    // or can be cached via runtime caching. We keep the PWA lightweight by only caching core files.
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(ASSETS_TO_CACHE);
            })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    // Only intercept same-origin GET requests
    if (event.request.method !== 'GET') return;
    const requestUrl = new URL(event.request.url);
    if (requestUrl.origin !== self.location.origin) return;

    // Stale-while-revalidate strategy for lightweight files
    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                const fetchPromise = fetch(event.request).then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                        const responseToCache = networkResponse.clone();
                        return caches.open(CACHE_NAME).then((cache) => {
                            return cache.put(event.request, responseToCache);
                        }).then(() => networkResponse);
                    }
                    return networkResponse;
                }).catch(() => {
                    // Offline fallback returns cached response if available, otherwise a clean network error
                    return cachedResponse || Response.error();
                });

                if (cachedResponse) {
                    event.waitUntil(fetchPromise);
                    return cachedResponse;
                }
                return fetchPromise;
            })
    );
});
