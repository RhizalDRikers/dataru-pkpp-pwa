/* DATARU PKPP PWA v1.0.4
 * Cache hanya untuk launcher dan aset pada origin GitHub Pages.
 * Halaman GAS, akun Google, file Drive, dan transaksi tidak pernah dicache.
 */
'use strict';

const CACHE_VERSION = 'dataru-pkpp-shell-v1.0.4';
const APP_BASE = new URL('./', self.registration.scope);
const PRECACHE_FILES = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './config.js',
  './assets/styles/pwa.css',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/images/logo-pkpp.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(PRECACHE_FILES.map(path => new URL(path, APP_BASE).toString()));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('dataru-pkpp-shell-') && key !== CACHE_VERSION)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (!requestUrl.href.startsWith(APP_BASE.href)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_VERSION);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (error) {
        const offlineUrl = new URL('offline.html', APP_BASE).toString();
        return (await caches.match(offlineUrl)) || new Response(
          'DATARU PKPP memerlukan koneksi internet.',
          { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_VERSION);
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      return new Response('', { status: 503, statusText: 'Offline' });
    }
  })());
});
