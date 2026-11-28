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

const hash = rel => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 10);
const outdated = [];

const indexPath = path.join(ROOT, 'index.html');
const src = fs.readFileSync(indexPath, 'utf8');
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
if (out !== src) {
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
const precache = ['./', './index.html', './manifest.json', ...assets.map(u => './' + u), ...images.sort().map(u => './' + u), ...fonts.map(u => './' + u)];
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
