#!/usr/bin/env node
/**
 * Centres d'intérêt stricts : un élève qui n'a choisi qu'un thème ne reçoit que des phrases de ce thème,
 * dans toutes les terres jouables et dans tous les modes (jeu libre, test express, gardien, quête),
 * et ne revoit pas une phrase avant d'avoir vu les autres de son palier.
 */
const assert = require('assert');
const { loadSite } = require('./load');

let n = 0;
const check = (cond, msg) => { n++; assert.ok(cond, msg); };

function fresh(interests) {
  const W = loadSite();
  const E = W.LettresEngine;
  E.today = () => '2026-12-01';
  E.now = () => Date.parse('2026-12-01T10:00:00');
  let seed = 11;
  E.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  W.LettresStorage.update(d => { d.user.interests = interests; d.user.onboarded = true; d.routes.homophones = 100000; return d; });
  return { W, E, S: W.LettresStorage };
}
const right = E => E.submit(E.correctText(E.state.item));
const wrong = E => { const it = E.state.item; return E.submit(it.kind === 'mcq' ? it.options.find(o => !o.ok).t : 'xyz'); };

const W0 = loadSite();
const themes = W0.LETTRES_INTERESTS.map(i => i.id);
const terres = W0.LETTRES_RAYONS.flatMap(r => r.terres).filter(t => t.bank);

for (const th of themes) {
  const { E, S } = fresh([th]);
  const served = [];
  const take = () => { if (E.state.item) served.push(E.state.item); };
  for (const t of terres) {
    // Terre encore sans phrases pour ce thème : signalée par test_bank, on ne la joue pas ici
    if (!E.bankOf(t.id).some(it => it.theme === th)) continue;
    // Test express (raté dès la 2e phrase, pour continuer à jouer ensuite)
    E.startPlacement(t.id); take(); right(E); E.next(); take(); wrong(E); E.next();
    // Jeu libre jusqu'aux 4 étoiles, avec quelques erreurs, puis un peu d'entraînement libre
    E.startTerre(t.id);
    const byTier = { 1: [], 2: [], 3: [], 4: [] };
    for (let i = 0; i < 160 && E.terreStatus(t.id).stars < 4; i++) {
      take(); byTier[E.state.item.tier].push(E.state.item.id);
      if (i % 7 === 3) wrong(E); else right(E);
      E.next();
    }
    check(E.terreStatus(t.id).stars === 4, `${th} / ${t.id} : la terre se termine avec un seul thème`);
    // Pas de répétition tant que le palier a des phrases jamais vues de ce thème
    [1, 2, 3, 4].forEach(k => {
      const ids = byTier[k];
      const pool = E.bankOf(t.id).filter(it => it.tier === k && it.theme === th).length;
      const firstRound = ids.slice(0, Math.min(ids.length, pool));
      check(new Set(firstRound).size === firstRound.length, `${th} / ${t.id} / palier ${k} : une phrase revient avant d'avoir vu les ${pool} de son thème`);
    });
    // Gardien
    E.startGardien(t.id);
    for (let i = 0; i < 10; i++) { take(); right(E); E.next(); }
  }
  // Quêtes : toutes celles qui se sont ouvertes
  Object.keys(S.load().gaps).forEach(tag => {
    E.startQuest(tag);
    for (let i = 0; i < E.state.queue.length; i++) { take(); right(E); E.next(); }
  });
  const off = served.filter(it => it.theme !== th);
  check(off.length === 0, `${th} : ${off.length} phrase(s) hors thème servie(s), par exemple ${off[0] && off[0].id}`);
}

// Sans centre d'intérêt (ancienne sauvegarde) : toutes les phrases restent possibles
{
  const { E } = fresh([]);
  E.startTerre('homo-1');
  const seen = new Set();
  for (let i = 0; i < 60; i++) { seen.add(E.state.item.theme); right(E); E.next(); }
  check(seen.size > 3, 'sans thème choisi, les phrases viennent de tous les thèmes');
}

console.log(`✔ Centres d'intérêt stricts : ${n} vérifications (${themes.length} thèmes × ${terres.length} terres).`);
