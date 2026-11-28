/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-9fc907b3ff';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=4ef9abbd7f',
  './css/app.css?v=a0299ce451',
  './js/data/taxonomy.js?v=fc9ff0b45f',
  './js/data/astuces.js?v=24e6f64738',
  './js/data/routes.js?v=452ca4c174',
  './js/data/bank_homo1.js?v=0f9f8d5e75',
  './js/checker.js?v=c574ad4e62',
  './js/storage.js?v=f2ac82c00b',
  './js/engine.js?v=05cdc34fde',
  './js/app.js?v=903dbab4ca',
  './img/logo.svg',
  './img/terres/clairiere-sosies-mini.webp'
];
// @precache-end

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME && k !== RUNTIME_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.search.includes('v=')) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(RUNTIME_CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  event.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(RUNTIME_CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: req.mode === 'navigate' })
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
    .then(hit => hit || new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))));
});
