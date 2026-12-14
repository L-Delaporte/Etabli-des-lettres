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
n++; assert.strictEqual(C.check('élèves', 'élève').accentOnly, false);
n++; assert.strictEqual(C.check('eleve', 'élève').accentOnly, true);
n++; assert.strictEqual(C.check('est', 'et').accentOnly, false);
// « a » pour « à », « ou » pour « où » : un autre mot, pas un oubli d'accent
n++; assert.strictEqual(C.check('a', 'à').accentOnly, false);
n++; assert.strictEqual(C.check('ou', 'où').accentOnly, false);
n++; assert.strictEqual(C.check('la maison', 'là maison').accentOnly, false);

// Saisies réalistes : ligature en deux lettres, point final du téléphone, espace après l'apostrophe, tirets
ok('coeur', 'cœur'); ok('soeurs', 'sœurs'); ok('Oeil', 'œil');
n++; assert.strictEqual(C.check('coeur', 'cœur').ligature, true);
ko('coeur', 'cour');
ok('à.', 'à'); ok('plus tôt.', 'plus tôt'); ok('mangé,', 'mangé');
ko('.', 'à');
ok('c\' est', 'c\'est'); ok('c \'est', 'c\'est');
ok('peut‑être', 'peut-être'); ok('peut–être', 'peut-être'); ok('c′est', 'c\'est'); ok('plus​tôt', 'plustôt');

// Différence lettre à lettre
const d = C.diff('aparaitre', 'apparaître');
n++; assert.strictEqual(d.filter(s => s.op !== 'del').map(s => s.s).join(''), 'apparaître', 'la différence doit reconstruire la réponse attendue');
n++; assert.strictEqual(d.filter(s => s.op !== 'add').map(s => s.s).join(''), 'aparaitre', 'la différence doit reconstruire la saisie');
n++; assert.ok(d.some(s => s.op === 'add' && s.s.includes('p')), 'le p manquant doit être signalé');

// Orthographe rectifiée de 1990 : sans circonflexe sur i et u, sauf mûr, sûr, dû, jeûne
{
  const R = w => C.rectif1990(w);
  const eq = (a, b) => { n++; assert.strictEqual(R(a), b, `rectif1990(${a})`); };
  eq('boîtes', 'boites'); eq('croûtes', 'croutes'); eq('fîtes', null); eq('connûtes', null);
  eq('îles', 'iles'); eq('goûte', 'goute'); eq('connaît', 'connait'); eq('Fraîches', 'Fraiches'); eq('oignons', 'ognons');
  eq('mûr', null); eq('sûr', null); eq('dû', null); eq('jeûne', null); eq('forêt', null); eq('chats', null);
  // 1990 : l'accent ne reste qu'au masculin singulier de mûr et sûr ; croître et le subjonctif le gardent
  eq('mûrs', 'murs'); eq('sûre', 'sure'); eq('mûrissent', 'murissent'); eq('sûrement', 'surement'); eq('jeûner', 'jeuner');
  eq('gît', 'git'); eq('eût', null); eq('croît', null); eq('crû', null); eq('vînmes', null); eq('fût', null);
  ok('iles', 'îles', [R('îles')]);
  const W = loadSite();
  const items = Object.values(W.LETTRES_BANK).flat().filter(it => it.kind === 'input' && it.base && /[îû]/.test(it.answer) && R(it.answer));
  items.forEach(it => { n++; assert.ok((it.variants || []).includes(R(it.answer)), `${it.id} : la graphie de 1990 doit être acceptée`); });
  const D = W.LettresDictee;
  n++; assert.ok(D.correct('Les îles sont belles.', 'Les iles sont belles.').entries.every(e => e.ok), 'dictée : « iles » accepté');
}

// Conjugaison : radical ou terminaison ?
{
  const H = (g, e, t) => C.conjHint(g, e, t);
  const is = (r, part, radical, ending, msg) => { n++; assert.ok(r && r.part === part && r.radical === radical && r.ending === ending, msg + ' : ' + JSON.stringify(r)); };
  is(H('chantai', 'chantait', 'conj.imparfait'), 'terminaison', 'chant', 'ait', 'chantai / chantait');
  is(H('chanteré', 'chanterai', 'conj.futur'), 'terminaison', 'chante', 'rai', 'chanteré / chanterai');
  is(H('allerai', 'irai', 'conj.futur'), 'radical', 'i', 'rai', 'allerai / irai');
  is(H('commencons', 'commençons', 'conj.present'), 'radical', 'commenç', 'ons', 'commencons / commençons');
  is(H('chanter', 'chanté', 'conj.e-er'), 'terminaison', 'chant', 'é', 'chanter / chanté');
  n++; assert.strictEqual(H('chantait', 'chantait', 'conj.imparfait'), null, "réponse juste : pas d'indice");
  n++; assert.strictEqual(H('mange', 'mangeons', 'acc.chaine'), null, "hors conjugaison : pas d'indice");
}

console.log(`✔ Correcteur strict : ${n} vérifications.`);
