/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-dbcf5f5809';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=0fde5eecf4',
  './css/fonts.css?v=02a9e537e6',
  './css/app.css?v=844a2b1105',
  './js/checker.js?v=f0714fab2a',
  './js/data/taxonomy.js?v=652bbbffe9',
  './js/data/astuces.js?v=201cfb90b4',
  './js/data/routes.js?v=7574c2bd09',
  './js/data/bank_tools.js?v=28e0a02ff8',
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
  './js/data/accords/espace.js?v=aef902edda',
  './js/data/accords/animaux.js?v=816b629a6e',
  './js/data/accords/sport.js?v=425fee0cd5',
  './js/data/accords/oceans.js?v=9f8902afef',
  './js/data/accords/aventure.js?v=6f23d20f80',
  './js/data/accords/mystere.js?v=b26f3c57d1',
  './js/data/accords/mythes.js?v=eb98a07f06',
  './js/data/accords/cuisine.js?v=1ffa51f44b',
  './js/data/accords/voyages.js?v=1b9fd864c5',
  './js/data/accords/inventions.js?v=a35dd00987',
  './js/data/dictees/espace.js?v=dbb96f4447',
  './js/data/dictees/animaux.js?v=d68552dd4b',
  './js/data/dictees/sport.js?v=b95d873d1b',
  './js/data/dictees/oceans.js?v=3a47950570',
  './js/data/dictees/aventure.js?v=d91cc857ad',
  './js/data/dictees/mystere.js?v=d0cf4228a7',
  './js/data/dictees/mythes.js?v=a4eae56e39',
  './js/data/dictees/cuisine.js?v=affc0a9096',
  './js/data/dictees/voyages.js?v=681878a282',
  './js/data/dictees/inventions.js?v=d1a437d72a',
  './js/dictee.js?v=78461e3f08',
  './js/storage.js?v=47442a9137',
  './js/engine.js?v=73f2f7dcf8',
  './js/app.js?v=785487ca06',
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
