/*
 * Service Worker para la lección PWA de manejo de la información.
 * Implementa una estrategia offline‑first para el shell de la aplicación,
 * precachea los recursos principales y maneja peticiones en segundo plano.
 */

const CACHE_NAME = 'lesson-cache-v1';
const RUNTIME_CACHE = 'lesson-runtime-v1';

// Recursos esenciales que se almacenan en caché al instalar el SW
const APP_SHELL = [
  './',
  './index.html',
  './offline.html',
  './css/styles.css',
  './js/app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
  ,'./assets/histograma.png'
  ,'./assets/poligono.png'
  ,'./assets/barras.png'
  ,'./assets/media.png'
];

// Instalación: precarga el shell de la app
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// Activación: limpia versiones anteriores del caché
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME && key !== RUNTIME_CACHE) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Intercepta solicitudes de red
self.addEventListener('fetch', event => {
  const req = event.request;
  // Navegaciones y peticiones de HTML
  if (req.mode === 'navigate' || (req.method === 'GET' && req.headers.get('accept')?.includes('text/html'))) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const resClone = res.clone();
          caches.open(RUNTIME_CACHE).then(cache => cache.put(req, resClone));
          return res;
        })
        .catch(() => caches.match(req).then(cached => cached || caches.match('./offline.html')))
    );
    return;
  }
  // Para CSS, JS, imágenes: cache‑first
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req)
        .then(res => {
          const resClone = res.clone();
          caches.open(RUNTIME_CACHE).then(cache => cache.put(req, resClone));
          return res;
        })
        .catch(() => cached);
    })
  );
});

// Placeholder para notificaciones push
self.addEventListener('push', event => {
  const data = event.data ? event.data.json() : { title: 'Lección de datos', body: 'Tienes nuevo contenido disponible.' };
  const options = {
    body: data.body,
    icon: './icons/icon-192.png'
  };
  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Placeholder para sincronización en segundo plano
self.addEventListener('sync', event => {
  if (event.tag === 'sync-lesson-data') {
    event.waitUntil(
      Promise.resolve() // Aquí se implementaría la lógica real de sincronización
    );
  }
});