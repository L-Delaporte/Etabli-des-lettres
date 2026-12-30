#!/usr/bin/env node
/**
 * Versionnement des ressources (cache-busting), porté du site de maths.
 *   node scripts/build_versions.js           met à jour
 *   node scripts/build_versions.js --check   vérifie seulement (tests)
 *
 * 1. Remplace dans index.html les `?v=…` des fichiers locaux (js/, css/) par une empreinte de leur contenu.
 * 2. Régénère dans sw.js la liste de pré-cache (URL relatives) et le nom du cache.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');
const ASSET_RE = /((?:src|href)=")((?:js|css)\/[^"?#]+\.(?:js|css))(?:\?v=[^"]*)?(")/g;

// Fins de ligne ramenées à LF : git les normalise (.gitattributes), l'empreinte doit être la même sous Windows et sur GitHub
const hash = rel => {
  const buf = fs.readFileSync(path.join(ROOT, rel));
  const data = /\.(js|css|html|json)$/.test(rel) ? buf.toString('utf8').replace(/\r\n/g, '\n') : buf;
  return crypto.createHash('sha1').update(data).digest('hex').slice(0, 10);
};
const outdated = [];

const indexPath = path.join(ROOT, 'index.html');
const srcRaw = fs.readFileSync(indexPath, 'utf8');

// 0. Phrases chargées à la demande : js/data/<route>/<thème>[-lot].js. Elles ne sont ni dans index.html ni
//    dans le pré-cache ; js/data/manifest.js les liste avec leur thème et les terres qu'elles remplissent.
const LAZY_DIRS = ['homophones', 'accords', 'conjugaison', 'usage', 'vocabulaire', 'grammaire', 'lire'];
const LAZY_TAG = new RegExp(`  <script src="js/data/(?:${LAZY_DIRS.join('|')})/[^"]+"></script>\\n`, 'g');
const src = srcRaw.replace(LAZY_TAG, '');
const lazyFiles = LAZY_DIRS.flatMap(d => {
  const dir = path.join(ROOT, 'js', 'data', d);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => `js/data/${d}/${f}`) : [];
});
{
  const vm = require('vm');
  const store = new Map();
  const ctx = { console, localStorage: { getItem: k => store.get(k) || null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) } };
  ctx.window = ctx;
  vm.createContext(ctx);
  const eager = [...src.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(f => !/app\.js$|theme\.js$|visites\.js$|manifest\.js$|img_versions\.js$|dictees_index\.js$/.test(f));
  eager.forEach(rel => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }));
  const entries = lazyFiles.map(rel => {
    const before = Object.fromEntries(Object.entries(ctx.LETTRES_BANK || {}).map(([k, v]) => [k, v.length]));
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
    const terres = Object.keys(ctx.LETTRES_BANK || {}).filter(k => ctx.LETTRES_BANK[k].length > (before[k] || 0));
    const theme = path.basename(rel, '.js').replace(/-\d+$/, '');
    return { src: `${rel}?v=${hash(rel)}`, theme, terres };
  });
  // Terre principale de chaque étiquette d'erreur : une quête ne charge que ses phrases, pas toute la route
  const tagTerre = {};
  for (const tag of Object.keys(ctx.LETTRES_TAXONOMY)) {
    const n = Object.entries(ctx.LETTRES_BANK).map(([t, items]) => [items.filter(it => ctx.LettresEngine.itemTags(it).includes(tag)).length, t])
      .filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1]));
    if (n.length) tagTerre[tag] = n[0][1];
  }
  // Dictées : un fichier par thème, chargé à l'ouverture d'une dictée ; le sommaire (sans les textes) suffit au reste
  const themes = ctx.LETTRES_INTERESTS.map(x => x.id).filter(t => fs.existsSync(path.join(ROOT, 'js', 'data', 'dictees', `${t}.js`)));
  themes.forEach(t => vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data', 'dictees', `${t}.js`), 'utf8'), ctx, { filename: `dictees/${t}.js` }));
  const DX = ctx.LettresDictee;
  const sommaire = ctx.LETTRES_DICTEES.map(x => {
    const { text, ...rest } = x;
    const p = DX.parse(text);
    return { ...rest, mots: DX.tokenize(p.plain).filter(t => !/^[.,;:!?…]$/.test(t)).length };
  });
  const cartes = {}; // cartes astuces de chaque salle : le contenu de son coffre
  ctx.LETTRES_RAYONS.find(r => r.id === 'dictees').terres.forEach(t => { cartes[t.id] = ctx.LettresEngine.dicteesAstuces(t.id); });
  const dicteesIndex = '/** Généré par scripts/build_versions.js : ne pas éditer. Sommaire des dictées ; les textes sont dans js/data/dictees/. */\n' +
    'window.LETTRES_DICTEES = [\n' + sommaire.map(x => `  ${JSON.stringify(x)}`).join(',\n') + '\n];\n' +
    '/** Cartes astuces travaillées dans chaque salle (contenu du coffre). */\n' +
    `window.LETTRES_DICTEES_ASTUCES = ${JSON.stringify(cartes)};\n`;
  const dPath = path.join(ROOT, 'js', 'data', 'dictees_index.js');
  if (!fs.existsSync(dPath) || fs.readFileSync(dPath, 'utf8') !== dicteesIndex) {
    outdated.push('js/data/dictees_index.js');
    if (!CHECK_ONLY) fs.writeFileSync(dPath, dicteesIndex);
  }
  // Fiches complètes des livres : un fichier par livre, chargé à l'ouverture du livre
  const ficheDir = path.join(ROOT, 'js', 'data', 'fiches');
  const fiches = fs.existsSync(ficheDir) ? fs.readdirSync(ficheDir).filter(f => f.endsWith('.js')).sort() : [];
  // Fiches des auteurs : un fichier par auteur, chargé à l'ouverture de sa page
  const auteurDir = path.join(ROOT, 'js', 'data', 'auteurs');
  const auteurs = fs.existsSync(auteurDir) ? fs.readdirSync(auteurDir).filter(f => f.endsWith('.js')).sort() : [];
  const manifest = '/** Généré par scripts/build_versions.js : ne pas éditer. Fichiers de phrases chargés à la demande. */\n' +
    'window.LETTRES_FILES = [\n' + entries.map(e => `  ${JSON.stringify(e)}`).join(',\n') + '\n];\n' +
    '/** Terre qui travaille chaque étiquette d\'erreur (quêtes et entraînements). */\n' +
    `window.LETTRES_TAG_TERRE = ${JSON.stringify(tagTerre)};\n` +
    '/** Textes des dictées, un fichier par thème, chargés à l\'ouverture d\'une dictée. */\n' +
    `window.LETTRES_DICTEES_FILES = ${JSON.stringify(Object.fromEntries(themes.map(t => [t, `js/data/dictees/${t}.js?v=${hash(`js/data/dictees/${t}.js`)}`])))};\n` +
    '/** Fiches complètes des livres, chargées à l\'ouverture du livre. */\n' +
    'window.LETTRES_FICHES = {\n' + fiches.map(f => `  ${JSON.stringify(f.slice(0, -3))}: ${JSON.stringify(`js/data/fiches/${f}?v=${hash(`js/data/fiches/${f}`)}`)}`).join(',\n') + '\n};\n' +
    '/** Fiches des auteurs, chargées à l\'ouverture de leur page. */\n' +
    'window.LETTRES_AUTEURS = {\n' + auteurs.map(f => `  ${JSON.stringify(f.slice(0, -3))}: ${JSON.stringify(`js/data/auteurs/${f}?v=${hash(`js/data/auteurs/${f}`)}`)}`).join(',\n') + '\n};\n';
  const mPath = path.join(ROOT, 'js', 'data', 'manifest.js');
  if (!fs.existsSync(mPath) || fs.readFileSync(mPath, 'utf8') !== manifest) {
    outdated.push('js/data/manifest.js');
    if (!CHECK_ONLY) fs.writeFileSync(mPath, manifest);
  }
}
// 0 bis. Empreinte de chaque image : le site ajoute `?v=` aux adresses img/… (fonction h de js/app.js), pour
//        qu'une image remplacée (même nom de fichier) s'affiche tout de suite, sans attendre l'expiration du cache.
const imgHash = rel => hash(rel).slice(0, 8);
const allImages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) walk(rel);
    else if (/\.(webp|png|jpg|svg)$/.test(e.name)) allImages.push(rel);
  }
})('img');
allImages.sort();
{
  const map = '/** Généré par scripts/build_versions.js : ne pas éditer. Empreinte de chaque image (img/…), pour le cache. */\n' +
    'window.LETTRES_IMG_V = {\n' + allImages.map(rel => `  ${JSON.stringify(rel.slice(4))}: '${imgHash(rel)}'`).join(',\n') + '\n};\n';
  const vPath = path.join(ROOT, 'js', 'data', 'img_versions.js');
  if (!fs.existsSync(vPath) || fs.readFileSync(vPath, 'utf8') !== map) {
    outdated.push('js/data/img_versions.js');
    if (!CHECK_ONLY) fs.writeFileSync(vPath, map);
  }
}

const assets = [];
const out = src.replace(ASSET_RE, (m, pre, rel, post) => {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    console.error(`✖ index.html : fichier introuvable ${rel}`);
    process.exitCode = 1;
    return m;
  }
  const url = `${rel}?v=${hash(rel)}`;
  assets.push(url);
  return `${pre}${url}${post}`;
});
if (out !== srcRaw) {
  outdated.push('index.html');
  if (!CHECK_ONLY) fs.writeFileSync(indexPath, out);
}

// Images utilisées par l'application (vignettes des terres, logo)
const images = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) walk(rel);
    else if (/-mini\.webp$|^logo\.svg$|^icone-192\.png$/.test(e.name)) images.push(rel); // les grandes images se chargent à la demande
  }
})('img');

// Polices principales (sous-ensemble latin) ; les autres se mettent en cache à leur premier usage
const fonts = fs.readdirSync(path.join(ROOT, 'fonts')).filter(f => /-latin\.woff2$/.test(f)).sort().map(f => `fonts/${f}`);
// Les vignettes sont pré-cachées sous l'adresse versionnée que le site demande
const imgUrl = rel => /^img\/.*\.webp$/.test(rel) ? `${rel}?v=${imgHash(rel)}` : rel;
const precache = ['./', './index.html', './manifest.json', ...assets.map(u => './' + u), ...images.sort().map(u => './' + imgUrl(u)), ...fonts.map(u => './' + u)];
const swPath = path.join(ROOT, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8');
const listJs = '[\n' + precache.map(u => `  '${u}'`).join(',\n') + '\n]';
const cacheId = crypto.createHash('sha1').update(precache.join('|') + out).digest('hex').slice(0, 10);
const newSw = sw
  .replace(/(\/\/ @precache-start\n)[\s\S]*?(\n\/\/ @precache-end)/, `$1const PRECACHE_URLS = ${listJs};$2`)
  .replace(/const CACHE_NAME = '[^']*';/, `const CACHE_NAME = 'etabli-lettres-${cacheId}';`);
if (newSw !== sw) {
  outdated.push('sw.js');
  if (!CHECK_ONLY) fs.writeFileSync(swPath, newSw);
}

if (CHECK_ONLY) {
  if (outdated.length) {
    console.error(`✖ Versions à régénérer (node scripts/build_versions.js) : ${outdated.join(', ')}`);
    process.exit(1);
  }
  console.log('✔ Versions des ressources à jour.');
} else {
  console.log(outdated.length ? `✔ Mis à jour : ${outdated.join(', ')}` : '✔ Rien à mettre à jour.');
}
