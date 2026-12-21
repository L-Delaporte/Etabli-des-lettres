#!/usr/bin/env node
/** Pages statiques : liens internes valides, une page par règle, exemples présents, plan du site complet. */
const fs = require('fs');
const path = require('path');
const { loadSite, ROOT } = require('./load');

const W = loadSite();
let n = 0;
const errors = [];
const check = (ok, msg) => { n++; if (!ok) errors.push(msg); };

const pages = ['mentions-legales.html'];
function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (e.isDirectory()) walk(`${dir}/${e.name}`); else if (e.name.endsWith('.html')) pages.push(`${dir}/${e.name}`);
  }
}
['livres', 'auteurs', 'regles', 'exercices', 'dictees'].forEach(walk);

const rayons = new Set(W.LETTRES_RAYONS.map(r => r.id));
const known = {
  rayon: x => rayons.has(x), entrainement: x => !!W.LETTRES_TAG_TERRE[x], livre: x => W.LETTRES_LIVRES.some(b => b.id === x),
  auteur: x => !!(W.LETTRES_AUTEURS || {})[x], salle: x => !!W.LettresEngine.findTerre(x), terre: x => !!W.LettresEngine.findTerre(x)
};
const exists = new Map();
const isFile = p => { if (!exists.has(p)) exists.set(p, fs.existsSync(p) && fs.statSync(p).isFile()); return exists.get(p); };
const titles = new Map();
for (const rel of pages) {
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  check(title && !titles.has(title), `${rel} : titre absent ou déjà pris par ${titles.get(title)}`);
  titles.set(title, rel);
  check((html.match(/<h1[ >]/g) || []).length === 1, `${rel} : un seul h1`);
  check(!/undefined|\[object|NaN/.test(html), `${rel} : valeur manquante dans le texte`);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    const [file, hash] = url.split('#');
    let target = path.join(ROOT, path.dirname(rel), decodeURIComponent(file.split('?')[0]));
    if (!file) target = path.join(ROOT, rel);
    else if (/\/$|^\.\.?$/.test(file.split('?')[0])) target = path.join(target, 'index.html');
    check(isFile(target), `${rel} : lien mort ${url}`);
    const h = hash && hash.match(/^\/([a-z]+)\/([^/]+)/);
    if (h && known[h[1]]) check(known[h[1]](decodeURIComponent(h[2])), `${rel} : écran inconnu #${hash}`);
  }
}

// Une page par règle qui a des exercices, avec au moins trois exemples expliqués
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
Object.keys(W.LETTRES_ASTUCES).filter(id => W.LettresBank.tagOf(id)).forEach(id => {
  const rel = `regles/${id}/index.html`;
  check(pages.includes(rel), `${rel} absente`);
  if (!pages.includes(rel)) return;
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const ex = (html.match(/<ul class="regle-ex">([\s\S]*?)<\/ul>/) || ['', ''])[1];
  check((ex.match(/<li>/g) || []).length >= 3 && (ex.match(/class="ex-rep"/g) || []).length >= 3, `${rel} : trois exemples au moins`);
  check(sitemap.includes(`/regles/${id}/`), `${rel} absente du plan du site`);
});

if (errors.length) { console.error(`✖ ${errors.length} erreur(s) :\n  ${errors.slice(0, 30).join('\n  ')}`); process.exit(1); }
console.log(`✔ Pages statiques : ${pages.length} pages, ${n} vérifications.`);
