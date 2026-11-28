/**
 * Charge le cœur du site (données, correcteur, stockage, moteur) dans un contexte Node isolé,
 * avec un localStorage simulé. Renvoie l'objet `window` du contexte.
 * L'ordre suit celui des <script> de index.html (app.js, qui touche au DOM, est exclu).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');

function scriptsOfIndex() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]).filter(f => !/app\.js$|theme\.js$/.test(f));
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
  return ctx;
}

module.exports = { loadSite, ROOT, scriptsOfIndex };
