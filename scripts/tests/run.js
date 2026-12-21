#!/usr/bin/env node
/**
 * Lance toute la batterie de tests — À EXÉCUTER AVANT CHAQUE MISE EN LIGNE :
 *     node scripts/tests/run.js            (--quick : saute test_themes.js, le plus long)
 * Tout nouveau scripts/tests/test_*.js est lancé automatiquement. Les étapes tournent en parallèle.
 * Les tests de bout en bout (navigateur) se lancent à part : node scripts/tests/e2e.js
 */
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const QUICK = process.argv.includes('--quick');
const steps = [['Versions des ressources (cache)', ['scripts/build_versions.js', '--check']],
  ['Liens exercices → livres', ['scripts/build_refs_livres.js', '--check']],
  ['Pages statiques', ['scripts/build_pages.js', '--check']]];
for (const name of fs.readdirSync(__dirname).sort()) {
  if (!/^test_.*\.js$/.test(name)) continue;
  if (QUICK && name === 'test_themes.js') continue;
  steps.push([name, [`scripts/tests/${name}`]]);
}

let failed = 0;
const t0 = Date.now();

// Syntaxe de tous les fichiers JavaScript
const syntaxErrors = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) { if (!['node_modules', '.git', 'maquette', 'audio', 'img', 'livres', 'auteurs', 'regles', 'exercices'].includes(e.name)) walk(rel); continue; }
    if (!rel.endsWith('.js')) continue;
    try { new vm.Script(fs.readFileSync(path.join(ROOT, rel), 'utf8'), { filename: rel }); } catch (err) { syntaxErrors.push(`${rel} : ${err.message}`); }
  }
})('.');
console.log(syntaxErrors.length ? `✖ Syntaxe JavaScript\n  ${syntaxErrors.join('\n  ')}` : '✔ Syntaxe JavaScript');
if (syntaxErrors.length) failed++;

/** Une étape : son résultat (sortie et code), sans rien afficher pendant qu'elle tourne. */
function runStep([label, args]) {
  return new Promise(resolve => {
    const p = spawn(process.execPath, args, { cwd: ROOT });
    let out = '';
    p.stdout.on('data', d => { out += d; });
    p.stderr.on('data', d => { out += d; });
    p.on('close', code => resolve({ label, code, out: out.trim() }));
  });
}

(async () => {
  // Les plus longues d'abord, autant à la fois que de cœurs (au plus 6)
  const queue = steps.slice().sort((a, b) => (b[0] === 'test_themes.js') - (a[0] === 'test_themes.js'));
  const results = new Map();
  const width = Math.max(1, Math.min(6, os.cpus().length));
  await Promise.all(Array.from({ length: width }, async () => {
    while (queue.length) { const s = queue.shift(); results.set(s[0], await runStep(s)); }
  }));
  for (const [label] of steps) {
    const r = results.get(label);
    if (r.code !== 0) { failed++; console.log(`✖ ${label}\n${r.out}`); } else console.log(r.out || `✔ ${label}`);
  }
  console.log('═'.repeat(60));
  if (failed) { console.log(`✖ ${failed} étape(s) en échec.`); process.exit(1); }
  console.log(`✔ Tous les tests sont verts (${steps.length + 1} étapes${QUICK ? ', sans test_themes.js' : ''}, ${((Date.now() - t0) / 1000).toFixed(1)} s).`);
})();
