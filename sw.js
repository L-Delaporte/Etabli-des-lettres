/**
 * Service Worker — L'Établi des Lettres : fonctionnement hors ligne.
 * - Ressources versionnées (?v=empreinte, scripts/build_versions.js) : cache d'abord, immuables.
 * - Pages et autres fichiers : réseau d'abord, cache en secours.
 * Toutes les URL sont relatives : le site fonctionne sous un sous-chemin (GitHub Pages par défaut)
 * comme à la racine d'un domaine.
 *
 * NE PAS éditer à la main la liste ci-dessous ni CACHE_NAME : lancer `node scripts/build_versions.js`.
 */
const CACHE_NAME = 'etabli-lettres-460629ff82';
const RUNTIME_CACHE = 'etabli-lettres-ressources';

// @precache-start
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './js/theme.js?v=dd0d98108d',
  './css/fonts.css?v=02a9e537e6',
  './css/app.css?v=1f65faaf57',
  './css/livres.css?v=5d239c7e63',
  './js/checker.js?v=7f015bad0c',
  './js/data/taxonomy.js?v=4558c498f8',
  './js/data/astuces.js?v=0141799705',
  './js/data/routes.js?v=58ec7a3a1c',
  './js/data/cosmetics.js?v=f76d925cb8',
  './js/data/livres.js?v=22404afec9',
  './js/data/bank_tools.js?v=30f804827d',
  './js/data/manifest.js?v=a55d91723c',
  './js/data/bank_homo1.js?v=1fab9ffd4b',
  './js/data/bank_homo2.js?v=21ef99eeff',
  './js/data/dictees/espace.js?v=9efc37b819',
  './js/data/dictees/animaux.js?v=b9520863ce',
  './js/data/dictees/sport.js?v=b17962e75b',
  './js/data/dictees/oceans.js?v=6b76ea617a',
  './js/data/dictees/aventure.js?v=de68cf5647',
  './js/data/dictees/mystere.js?v=d281a0a0ab',
  './js/data/dictees/mythes.js?v=0127c52c29',
  './js/data/dictees/cuisine.js?v=873182751f',
  './js/data/dictees/voyages.js?v=f6ac88eb36',
  './js/data/dictees/inventions.js?v=da5a257ba7',
  './js/dictee.js?v=9e58bc0aca',
  './js/storage.js?v=384663e036',
  './js/engine.js?v=282737ceae',
  './js/app.js?v=e626dfa8fc',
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
  './img/gardiens/lire-01-mini.webp',
  './img/gardiens/lire-02-mini.webp',
  './img/gardiens/lire-03-mini.webp',
  './img/gardiens/lire-04-mini.webp',
  './img/gardiens/lire-05-mini.webp',
  './img/gardiens/lire-06-mini.webp',
  './img/gardiens/lire-07-mini.webp',
  './img/gardiens/lire-08-mini.webp',
  './img/gardiens/lire-09-mini.webp',
  './img/gardiens/lire-10-mini.webp',
  './img/gardiens/lire-11-mini.webp',
  './img/gardiens/lire-12-mini.webp',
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
  './img/gardiens/voc-02-mini.webp',
  './img/gardiens/voc-03-mini.webp',
  './img/gardiens/voc-04-mini.webp',
  './img/gardiens/voc-05-mini.webp',
  './img/gardiens/voc-06-mini.webp',
  './img/gardiens/voc-07-mini.webp',
  './img/gardiens/voc-08-mini.webp',
  './img/gardiens/voc-09-mini.webp',
  './img/gardiens/voc-10-mini.webp',
  './img/gardiens/voc-11-mini.webp',
  './img/gardiens/voc-12-mini.webp',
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
  './img/terres/lire-01-mini.webp',
  './img/terres/lire-02-mini.webp',
  './img/terres/lire-03-mini.webp',
  './img/terres/lire-04-mini.webp',
  './img/terres/lire-05-mini.webp',
  './img/terres/lire-06-mini.webp',
  './img/terres/lire-07-mini.webp',
  './img/terres/lire-08-mini.webp',
  './img/terres/lire-09-mini.webp',
  './img/terres/lire-10-mini.webp',
  './img/terres/lire-11-mini.webp',
  './img/terres/lire-12-mini.webp',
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
  './img/terres/voc-06-mini.webp',
  './img/terres/voc-07-mini.webp',
  './img/terres/voc-08-mini.webp',
  './img/terres/voc-09-mini.webp',
  './img/terres/voc-10-mini.webp',
  './img/terres/voc-11-mini.webp',
  './img/terres/voc-12-mini.webp',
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
    // L'audio des dictées n'est plus gardé : on efface celui des versions précédentes
    .then(() => caches.open(RUNTIME_CACHE)).then(c => c.keys().then(reqs => Promise.all(reqs.filter(r => isAudio(new URL(r.url))).map(r => c.delete(r)))))
    .then(() => self.clients.claim()));
});

/** Audio des dictées : téléchargé seulement quand on fait la dictée, jamais mis en cache. */
function isAudio(url) {
  return /\/audio\/.+\.mp3$/.test(url.pathname);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (isAudio(url)) return; // le navigateur le télécharge directement, sans cache du site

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
