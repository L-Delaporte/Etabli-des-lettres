#!/usr/bin/env node
/**
 * Règles de forme des dictées de la salle d'écoute (12 terres), partagées par test_dictee.js et par
 * la vérification des brouillons : node scripts/tests/check_dictees.js <fichier.js> [<fichier.js>…]
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

/** Nombre de mots permis par terre. Les terres 2, 6 et 10 accueillent aussi les anciennes dictées des niveaux 1, 2 et 3. */
const WORDS = {
  1: [22, 32], 2: [20, 45], 3: [34, 46], 4: [40, 52], 5: [46, 58], 6: [40, 70],
  7: [56, 70], 8: [62, 78], 9: [68, 86], 10: [65, 110], 11: [82, 102], 12: [90, 115]
};
const CODES = { espace: 'esp', animaux: 'ani', sport: 'spo', oceans: 'oce', aventure: 'ave', mystere: 'mys', mythes: 'myt', cuisine: 'cui', voyages: 'voy', inventions: 'inv', histoire: 'his' };
/** Anciennes dictées (niveaux 1 à 3) : rangées dans les terres 2, 6 et 10. */
const LEVEL_TERRE = { 1: 2, 2: 6, 3: 10 };

/** Problèmes de forme d'une dictée (tableau vide si tout va bien). W : contexte du site chargé. */
function problems(W, d) {
  const D = W.LettresDictee;
  const out = [];
  const terre = d.terre || LEVEL_TERRE[d.level];
  const code = CODES[d.theme];
  if (!code) out.push(`thème inconnu ${d.theme}`);
  const newId = /^d-([a-z]{3})-t(\d{2})-([1-4])$/.exec(d.id);
  const oldId = /^d-([a-z]{3})-\d{2}$/.exec(d.id);
  if (!newId && !oldId) out.push('identifiant mal formé');
  if (newId && (newId[1] !== code || Number(newId[2]) !== d.terre)) out.push('identifiant : code du thème ou terre faux');
  if (newId && (newId[3] === '4') !== !!d.defi) out.push('n = 4 doit être la dictée-défi (defi: true), et elle seule');
  if (!(terre >= 1 && terre <= 12)) out.push('terre hors de 1 à 12');
  if (!d.title || /[.]$/.test(d.title)) out.push('titre absent ou terminé par un point');
  const { plain, tags } = D.parse(d.text || '');
  if (/[{}|]/.test(plain)) out.push('annotation mal fermée');
  if (/[«»"“”()\[\]—–]|\d/.test(plain)) out.push('signe interdit (guillemets, tirets, parenthèses ou chiffres)');
  if (/(^|[.!?…]\s+)-/.test(plain)) out.push('tiret de dialogue');
  const words = D.tokenize(plain).filter(t => !/^[.,;:!?…]$/.test(t)).length;
  const range = WORDS[terre];
  if (range && (words < range[0] || words > range[1])) out.push(`${words} mots (terre ${terre} : ${range[0]} à ${range[1]})`);
  const A = W.LETTRES_ASTUCES, T = W.LETTRES_TAXONOMY;
  const words2 = D.tokenize(plain).filter(t => !/^[.,;:!?…]$/.test(t));
  tags.forEach((t, i) => {
    if (!T[t] && !D.CAUSES[t]) { out.push(`étiquette inconnue ${t}`); return; }
    if (/^homo\./.test(t)) {
      const card = A[T[t].astuce];
      const w = (words2[i] || '').toLocaleLowerCase('fr');
      if (!card || !card.options || !card.options.includes(w.replace(/'$/, '')) && !card.options.includes(w)) out.push(`« ${words2[i]} » n'est pas un sosie de ${t}`);
    }
  });
  if (!D.correct(d.text, plain).entries.every(e => e.ok)) out.push('le texte ne se corrige pas sans faute');
  if (plain.split(/[.!?…]+/).some(s => D.tokenize(s).length > 25)) out.push('phrase de plus de 25 mots');
  return out;
}

module.exports = { WORDS, CODES, LEVEL_TERRE, problems };

if (require.main === module) {
  const { loadSite } = require('./load');
  const files = process.argv.slice(2);
  if (!files.length) { console.error('Usage : node scripts/tests/check_dictees.js <fichier.js>…'); process.exit(2); }
  let bad = 0, total = 0;
  for (const f of files) {
    const W = loadSite();
    const before = (W.LETTRES_DICTEES || []).length;
    try {
      vm.runInContext(fs.readFileSync(path.resolve(f), 'utf8'), W, { filename: f });
    } catch (e) { console.log(`✖ ${f} : ${e.message}`); bad++; continue; }
    const mine = W.LETTRES_DICTEES.slice(before);
    const known = new Set(W.LETTRES_DICTEES.slice(0, before).map(d => d.id));
    const seen = new Set();
    mine.forEach(d => {
      total++;
      const p = problems(W, d);
      if (known.has(d.id) || seen.has(d.id)) p.push('identifiant déjà pris');
      seen.add(d.id);
      if (p.length) { bad++; console.log(`✖ ${d.id} : ${p.join(' ; ')}`); }
    });
  }
  console.log(bad ? `✖ ${bad} problème(s) sur ${total} dictée(s).` : `✔ ${total} dictée(s) conformes.`);
  process.exit(bad ? 1 : 0);
}
