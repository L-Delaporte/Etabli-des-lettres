#!/usr/bin/env node
/** Correcteur strict : accents et pluriels comptent, apostrophes et espaces non. */
const assert = require('assert');
const { loadSite } = require('./load');
const C = loadSite().LettresChecker;

let n = 0;
const ok = (given, expected, variants) => { n++; assert.strictEqual(C.check(given, expected, variants).ok, true, `« ${given} » devrait valoir « ${expected} »`); };
const ko = (given, expected, variants) => { n++; assert.strictEqual(C.check(given, expected, variants).ok, false, `« ${given} » ne doit PAS valoir « ${expected} »`); };

// Ce que le correcteur des maths acceptait à tort
ko('mange', 'mangé');
ko('a', 'à');
ko('leur', 'leurs');
ko('pomme', 'pommes');
ko('foret', 'forêt');
ko('et', 'est');

// Neutralisé : apostrophe des téléphones, espaces, casse, forme Unicode
ok('c’est', 'c\'est');
ok('  à  ', 'à');
ok('À', 'à');
ok('à', 'à'); // « a » + accent combinant
ok('s est', 's est');

// Graphies de 1990 : liste explicite de variantes
ok('connaitre', 'connaître', ['connaitre']);
ko('connaitre', 'connaître');

// Réponse vide, accent seul
n++; assert.strictEqual(C.check('   ', 'à').empty, true);
n++; assert.strictEqual(C.check('a', 'à').accentOnly, true);
n++; assert.strictEqual(C.check('est', 'et').accentOnly, false);

// Différence lettre à lettre
const d = C.diff('aparaitre', 'apparaître');
n++; assert.strictEqual(d.filter(s => s.op !== 'del').map(s => s.s).join(''), 'apparaître', 'la différence doit reconstruire la réponse attendue');
n++; assert.strictEqual(d.filter(s => s.op !== 'add').map(s => s.s).join(''), 'aparaitre', 'la différence doit reconstruire la saisie');
n++; assert.ok(d.some(s => s.op === 'add' && s.s.includes('p')), 'le p manquant doit être signalé');

console.log(`✔ Correcteur strict : ${n} vérifications.`);
