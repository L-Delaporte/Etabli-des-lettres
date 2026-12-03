#!/usr/bin/env node
/**
 * Lance toute la batterie de tests — À EXÉCUTER AVANT CHAQUE MISE EN LIGNE :
 *     node scripts/tests/run.js
 * Tout nouveau scripts/tests/test_*.js est lancé automatiquement.
 * Les tests de bout en bout (navigateur) se lancent à part : node scripts/tests/e2e.js
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const steps = [['Versions des ressources (cache)', ['scripts/build_versions.js', '--check']],
  ['Liens exercices → livres', ['scripts/build_refs_livres.js', '--check']]];
for (const name of fs.readdirSync(__dirname).sort()) {
  if (/^test_.*\.js$/.test(name)) steps.push([name, [`scripts/tests/${name}`]]);
}

let failed = 0;
const t0 = Date.now();

// Syntaxe de tous les fichiers JavaScript
const syntaxErrors = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) { if (!['node_modules', '.git', 'maquette'].includes(e.name)) walk(rel); continue; }
    if (!rel.endsWith('.js')) continue;
    try { new vm.Script(fs.readFileSync(path.join(ROOT, rel), 'utf8'), { filename: rel }); } catch (err) { syntaxErrors.push(`${rel} : ${err.message}`); }
  }
})('.');
console.log(syntaxErrors.length ? `✖ Syntaxe JavaScript\n  ${syntaxErrors.join('\n  ')}` : '✔ Syntaxe JavaScript');
if (syntaxErrors.length) failed++;

for (const [label, args] of steps) {
  const r = spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8' });
  const out = (r.stdout + r.stderr).trim();
  if (r.status !== 0) { failed++; console.log(`✖ ${label}\n${out}`); } else console.log(out || `✔ ${label}`);
}

console.log('═'.repeat(60));
if (failed) { console.log(`✖ ${failed} étape(s) en échec.`); process.exit(1); }
console.log(`✔ Tous les tests sont verts (${steps.length + 1} étapes, ${((Date.now() - t0) / 1000).toFixed(1)} s).`);
