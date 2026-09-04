/**
 * ARCANE LORE - SERVICE WORKER (100% OFFLINE FIRST)
 * Caches core code, lore database, images and runtime CDN assets
 */

const CACHE_NAME = 'arcane-lore-cache-v6';

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/lore.json',
  './data/media.json',
  './data/player_rules.json',
  './data/monsters.json',
  './data/dm_rules.json',
  './data/spells.json',
  './assets/css/styles.css',
  './assets/js/app.js',
  './assets/js/store.js',
  './assets/js/utils/helpers.js',
  './assets/js/modules/dice.js',
  './assets/js/modules/character.js',
  './assets/js/modules/quests.js',
  './assets/js/modules/initiative.js',
  './assets/js/modules/compendium.js',
  './assets/js/modules/auth.js',
  './assets/js/modules/vault.js',
  './assets/js/modules/books.js',
  './assets/js/modules/inventory.js',
  './assets/js/modules/combat-engine.js',
  './assets/js/modules/guides.js',
  './assets/images/Abyss.jpg',
  './assets/images/Beholder.jpg',
  './assets/images/castelo.png',
  './assets/images/cidade.png',
  './assets/images/Dado.png',
  './assets/images/Dragao Neon.png',
  './assets/images/Elfos_da_floresta.png',
  './assets/images/estalagem.jpg',
  './assets/images/taverna.png',
  './assets/images/tiamat.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('🛡️ Service Worker: Pré-armazenando recursos estáticos no cache...');
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('🛡️ Service Worker: Removendo cache legado:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // Stale-while-revalidate for local assets or cache-first for fonts and CDN
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch update in background if online
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, networkResponse.clone());
            });
          }
        }).catch(() => {/* Offline, ignore */});

        return cachedResponse;
      }

      // If not in cache, fetch from network and cache
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type === 'opaque') {
          // Still cache opaque requests from CDNs like Google Fonts or Tailwind
          if (event.request.url.includes('fonts.googleapis.com') ||
              event.request.url.includes('fonts.gstatic.com') ||
              event.request.url.includes('cdn.tailwindcss.com')) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()));
          }
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(() => {
        // Offline fallback if index.html was requested
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
