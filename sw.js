/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-d5a8033c59';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=0fde5eecf4',
  './css/fonts.css?v=02a9e537e6',
  './css/app.css?v=f2ab1fafe5',
  './js/data/taxonomy.js?v=ae49d664f9',
  './js/data/astuces.js?v=a348d96d1e',
  './js/data/routes.js?v=cf87bf88ec',
  './js/data/bank_tools.js?v=cfbe5022c9',
  './js/data/bank_homo1.js?v=1fab9ffd4b',
  './js/data/bank_homo2.js?v=21ef99eeff',
  './js/data/homophones/espace.js?v=6592bc7275',
  './js/data/homophones/animaux.js?v=940ce6e18e',
  './js/data/homophones/sport.js?v=b2fa4a680d',
  './js/data/homophones/oceans.js?v=520d5a04cf',
  './js/data/homophones/aventure.js?v=a694b51a24',
  './js/data/homophones/mystere.js?v=3c2725cf7d',
  './js/data/homophones/mythes.js?v=8f0f4a6fa9',
  './js/data/homophones/cuisine.js?v=099325e52a',
  './js/data/homophones/voyages.js?v=466647d87f',
  './js/data/homophones/inventions.js?v=2e33ee36f6',
  './js/checker.js?v=c574ad4e62',
  './js/storage.js?v=07648b2372',
  './js/engine.js?v=4cba53cfb2',
  './js/app.js?v=6ea9bef2d6',
  './img/gardiens/homo-01-mini.webp',
  './img/gardiens/homo-02-mini.webp',
  './img/gardiens/homo-03-mini.webp',
  './img/gardiens/homo-04-mini.webp',
  './img/gardiens/homo-05-mini.webp',
  './img/gardiens/homo-06-mini.webp',
  './img/gardiens/homo-07-mini.webp',
  './img/gardiens/homo-08-mini.webp',
  './img/gardiens/homo-09-mini.webp',
  './img/gardiens/homo-10-mini.webp',
  './img/gardiens/homo-11-mini.webp',
  './img/gardiens/homo-12-mini.webp',
  './img/icone-192.png',
  './img/logo.svg',
  './img/objets/carte-astuce-dos-mini.webp',
  './img/objets/coffre-ferme-mini.webp',
  './img/objets/coffre-ouvert-mini.webp',
  './img/objets/trophee-mini.webp',
  './img/rayons/rayon-1-mini.webp',
  './img/rayons/rayon-2-mini.webp',
  './img/rayons/rayon-3-mini.webp',
  './img/rayons/rayon-4-mini.webp',
  './img/rayons/rayon-5-mini.webp',
  './img/rayons/rayon-6-mini.webp',
  './img/rayons/rayon-7-mini.webp',
  './img/rayons/rayon-8-mini.webp',
  './img/terres/homo-01-mini.webp',
  './img/terres/homo-02-mini.webp',
  './img/terres/homo-03-mini.webp',
  './img/terres/homo-04-mini.webp',
  './img/terres/homo-05-mini.webp',
  './img/terres/homo-06-mini.webp',
  './img/terres/homo-07-mini.webp',
  './img/terres/homo-08-mini.webp',
  './img/terres/homo-09-mini.webp',
  './img/terres/homo-10-mini.webp',
  './img/terres/homo-11-mini.webp',
  './img/terres/homo-12-mini.webp',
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
