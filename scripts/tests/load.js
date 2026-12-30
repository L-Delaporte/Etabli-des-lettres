/**
 * Charge le cœur du site (données, correcteur, stockage, moteur) dans un contexte Node isolé,
 * avec un localStorage simulé. Renvoie l'objet `window` du contexte.
 * L'ordre suit celui des <script> de index.html (app.js et visites.js, qui touchent au DOM, sont exclus).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');

function scriptsOfIndex() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(f => !/app\.js$|theme\.js$|visites\.js$/.test(f));
}

function loadSite() {
  const store = new Map();
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k),
    clear: () => store.clear()
  };
  const ctx = { console, localStorage };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const rel of scriptsOfIndex()) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  // Fichiers de phrases chargés à la demande sur le site : les tests les chargent tous
  for (const f of ctx.LETTRES_FILES || []) {
    const rel = f.src.replace(/\?.*$/, '');
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
    ctx.LettresBank._loaded[f.src] = Promise.resolve();
  }
  // Textes des dictées, chargés à l'ouverture d'une dictée sur le site (tous les fichiers du dossier, même absents du sommaire)
  const dicteeDir = path.join(ROOT, 'js', 'data', 'dictees');
  for (const f of fs.existsSync(dicteeDir) ? fs.readdirSync(dicteeDir).filter(x => x.endsWith('.js')).sort() : []) {
    const rel = `js/data/dictees/${f}`;
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  // Fiches complètes des livres, chargées à l'ouverture du livre sur le site : les tests les chargent toutes
  // (tous les fichiers du dossier, même ceux pas encore listés dans manifest.js : build_versions --check le signale)
  const ficheDir = path.join(ROOT, 'js', 'data', 'fiches');
  for (const f of fs.existsSync(ficheDir) ? fs.readdirSync(ficheDir).filter(x => x.endsWith('.js')).sort() : []) {
    const rel = `js/data/fiches/${f}`;
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
    const src = (ctx.LETTRES_FICHES || {})[f.slice(0, -3)];
    if (src) ctx.LettresBank._loaded[src] = Promise.resolve();
  }
  const auteurDir = path.join(ROOT, 'js', 'data', 'auteurs');
  for (const f of fs.existsSync(auteurDir) ? fs.readdirSync(auteurDir).filter(x => x.endsWith('.js')).sort() : []) {
    const rel = `js/data/auteurs/${f}`;
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx;
}

module.exports = { loadSite, ROOT, scriptsOfIndex };
