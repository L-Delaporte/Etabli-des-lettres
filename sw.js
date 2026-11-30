/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-a52be97e11';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=0fde5eecf4',
  './css/fonts.css?v=02a9e537e6',
  './css/app.css?v=f8e324199a',
  './js/checker.js?v=7f015bad0c',
  './js/data/taxonomy.js?v=4558c498f8',
  './js/data/astuces.js?v=0141799705',
  './js/data/routes.js?v=bf15eba3d3',
  './js/data/bank_tools.js?v=30f804827d',
  './js/data/manifest.js?v=7932db94e2',
  './js/data/bank_homo1.js?v=1fab9ffd4b',
  './js/data/bank_homo2.js?v=21ef99eeff',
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
  './js/dictee.js?v=a3c35fd464',
  './js/storage.js?v=47442a9137',
  './js/engine.js?v=5773d48ac0',
  './js/app.js?v=eaa320a5de',
  './img/gardiens/acc-01-mini.webp',
  './img/gardiens/acc-02-mini.webp',
  './img/gardiens/acc-03-mini.webp',
  './img/gardiens/acc-04-mini.webp',
  './img/gardiens/conj-01-mini.webp',
  './img/gardiens/conj-02-mini.webp',
  './img/gardiens/conj-03-mini.webp',
  './img/gardiens/conj-04-mini.webp',
  './img/gardiens/gram-01-mini.webp',
  './img/gardiens/gram-02-mini.webp',
  './img/gardiens/gram-03-mini.webp',
  './img/gardiens/gram-04-mini.webp',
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
  './img/gardiens/lire-03-mini.webp',
  './img/gardiens/lire-04-mini.webp',
  './img/gardiens/us-01-mini.webp',
  './img/gardiens/us-02-mini.webp',
  './img/gardiens/us-03-mini.webp',
  './img/gardiens/us-04-mini.webp',
  './img/gardiens/us-05-mini.webp',
  './img/gardiens/us-06-mini.webp',
  './img/gardiens/us-07-mini.webp',
  './img/gardiens/us-08-mini.webp',
  './img/gardiens/us-09-mini.webp',
  './img/gardiens/us-10-mini.webp',
  './img/gardiens/us-11-mini.webp',
  './img/gardiens/us-12-mini.webp',
  './img/gardiens/voc-01-mini.webp',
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
  './img/terres/acc-01-mini.webp',
  './img/terres/acc-02-mini.webp',
  './img/terres/acc-03-mini.webp',
  './img/terres/acc-04-mini.webp',
  './img/terres/conj-01-mini.webp',
  './img/terres/conj-02-mini.webp',
  './img/terres/conj-03-mini.webp',
  './img/terres/conj-04-mini.webp',
  './img/terres/gram-01-mini.webp',
  './img/terres/gram-02-mini.webp',
  './img/terres/gram-03-mini.webp',
  './img/terres/gram-04-mini.webp',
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
  './img/terres/us-01-mini.webp',
  './img/terres/us-02-mini.webp',
  './img/terres/us-03-mini.webp',
  './img/terres/us-04-mini.webp',
  './img/terres/us-05-mini.webp',
  './img/terres/us-06-mini.webp',
  './img/terres/us-07-mini.webp',
  './img/terres/us-08-mini.webp',
  './img/terres/us-09-mini.webp',
  './img/terres/us-10-mini.webp',
  './img/terres/us-11-mini.webp',
  './img/terres/us-12-mini.webp',
  './img/terres/voc-01-mini.webp',
  './img/terres/voc-02-mini.webp',
  './img/terres/voc-03-mini.webp',
  './img/terres/voc-04-mini.webp',
  './img/terres/voc-05-mini.webp',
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
