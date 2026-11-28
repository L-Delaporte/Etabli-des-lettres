/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-bbb486eb58';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=0fde5eecf4',
  './css/fonts.css?v=02a9e537e6',
  './css/app.css?v=010d104a68',
  './js/data/taxonomy.js?v=ae49d664f9',
  './js/data/astuces.js?v=943fb5ce42',
  './js/data/routes.js?v=c7d4bd039a',
  './js/data/bank_tools.js?v=cfbe5022c9',
  './js/data/bank_homo1.js?v=1fab9ffd4b',
  './js/data/bank_homo2.js?v=21ef99eeff',
  './js/data/homophones/espace.js?v=0d9ebd1a1d',
  './js/data/homophones/animaux.js?v=b8c8d377f4',
  './js/data/homophones/sport.js?v=5ca3f618e8',
  './js/data/homophones/oceans.js?v=965ffa59ed',
  './js/data/homophones/aventure.js?v=2068137c9f',
  './js/data/homophones/mystere.js?v=12888e0328',
  './js/data/homophones/mythes.js?v=5225aa892a',
  './js/data/homophones/cuisine.js?v=20fdb003ad',
  './js/data/homophones/voyages.js?v=a444297366',
  './js/data/homophones/inventions.js?v=72ce83e2b0',
  './js/checker.js?v=c574ad4e62',
  './js/storage.js?v=07648b2372',
  './js/engine.js?v=4cba53cfb2',
  './js/app.js?v=369431fa46',
  './img/logo.svg',
  './img/terres/clairiere-sosies-mini.webp',
  './fonts/fraunces-italic-latin.woff2',
  './fonts/fraunces-normal-latin.woff2',
  './fonts/inter-normal-latin.woff2'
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
