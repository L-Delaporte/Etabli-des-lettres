#!/usr/bin/env node
/** Moteur : paliers 6 sur 8, aucune perte de trophées, carnet de lacunes, quêtes, cartes astuces, import. */
const assert = require('assert');
const { loadSite } = require('./load');

let n = 0;
const check = (cond, msg) => { n++; assert.ok(cond, msg); };

function fresh() {
  const W = loadSite();
  const E = W.LettresEngine;
  let day = '2026-12-01';
  let t = Date.parse('2026-12-01T10:00:00');
  E.today = () => day;
  E.now = () => t;
  let seed = 7;
  E.random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  return { W, E, S: W.LettresStorage, setDay: d => { day = d; t = Date.parse(d + 'T10:00:00'); } };
}
const right = E => E.submit(E.correctText(E.state.item));
const wrong = E => {
  const it = E.state.item;
  return E.submit(it.kind === 'mcq' ? it.options.find(o => !o.ok).t : 'xyz');
};

// 1. Six bonnes réponses d'affilée valident le palier 1 : une étoile
{
  const { E, S } = fresh();
  E.startTerre('homo-1');
  let star = 0;
  for (let i = 0; i < 6; i++) { check(E.state.item.tier === 1, 'les premières questions sont au palier 1'); star = right(E).newStar || star; E.next(); }
  check(star === 1, 'le palier 1 est validé après 6 bonnes réponses');
  check(E.terreStatus('homo-1').stars === 1, 'une étoile affichée');
  check(E.state.item.tier === 2, 'la question suivante passe au palier 2');
  check(S.load().user.trophies === 6 * 10 + 4 * 2 + 25, `trophées attendus 93, obtenus ${S.load().user.trophies}`);
}

// 2. Une erreur ne fait jamais perdre de trophées ni d'étoile ; elle va au carnet et débloque l'astuce
{
  const { E, S } = fresh();
  E.startTerre('homo-1');
  for (let i = 0; i < 6; i++) { right(E); E.next(); }
  const before = S.load().user.trophies;
  while (E.state.item.isReview || E.state.item.tier !== 2) { right(E); E.next(); }
  const res = wrong(E);
  check(res.ok === false && res.trophies === 0, 'une erreur rapporte 0 trophée');
  check(S.load().user.trophies >= before, 'aucun trophée perdu');
  check(E.terreStatus('homo-1').stars >= 1, 'aucune étoile perdue');
  check(S.load().gaps['homo.et-est'].n === 1, 'l\'erreur est notée dans le carnet');
  check(res.astuceUnlocked && S.load().astuces['et-est'], 'la carte astuce est débloquée');
}

// 3. Les 4 étoiles ouvrent le coffre (une seule fois)
{
  const { E, S } = fresh();
  E.startTerre('homo-1');
  let complete = 0;
  for (let i = 0; i < 80 && E.terreStatus('homo-1').stars < 4; i++) { if (right(E).terreComplete) complete++; E.next(); }
  check(E.terreStatus('homo-1').stars === 4, 'la terre peut être terminée');
  check(complete === 1, 'le coffre s\'ouvre une fois');
  check(S.load().astuces['a-a'] && S.load().astuces['et-est'], 'le coffre offre les cartes de la terre');
  for (let i = 0; i < 10; i++) { check(!right(E).terreComplete, 'pas de second coffre'); E.next(); }
}

// 4. Rappel espacé : toutes les 5 questions, une question d'un palier déjà validé
{
  const { E } = fresh();
  E.startTerre('homo-1');
  for (let i = 0; i < 6; i++) { right(E); E.next(); }
  let reviews = 0;
  for (let i = 0; i < 10; i++) { if (E.state.item.isReview) { reviews++; check(E.state.item.tier === 1, 'le rappel vient du palier validé'); } wrong(E); E.next(); }
  check(reviews >= 1, 'au moins un rappel en 10 questions');
}

// 5. Quête : ouverte après 3 fautes sur 2 jours ; 5/6 efface la lacune
{
  const { E, S, setDay } = fresh();
  E.startTerre('homo-1');
  wrong(E); E.next(); wrong(E); E.next();
  check(!E.questAvailable(S.load().gaps['homo.a-a']), 'pas de quête après 2 fautes le même jour');
  setDay('2026-12-02');
  E.startTerre('homo-1');
  wrong(E);
  check(E.questAvailable(S.load().gaps['homo.a-a']), 'quête ouverte après 3 fautes sur 2 jours');
  E.startQuest('homo.a-a');
  check(E.state.queue.length === 6, 'la quête compte 6 phrases');
  check(E.state.queue.every(it => E.itemTags(it).includes('homo.a-a')), 'la quête ne porte que sur a / à');
  let done = null;
  for (let i = 0; i < 6; i++) { const r = i === 0 ? wrong(E) : right(E); done = r.questDone || done; E.next(); }
  check(done && done.passed && done.good === 5, 'quête réussie à 5 sur 6');
  check(!S.load().gaps['homo.a-a'], 'la lacune est effacée');
  check(S.load().quests.done === 1, 'quête comptée');
}

// 6. Cartes astuces : bronze, puis argent et or par des réussites sur des jours différents
{
  const { E, S, setDay } = fresh();
  E.startTerre('homo-1');
  while (E.state.item.astuce !== 'a-a') { right(E); E.next(); }
  wrong(E);
  check(E.astuceLevel(S.load().astuces['a-a']) === 'bronze', 'bronze au déblocage');
  const days = ['2026-12-02', '2026-12-03', '2026-12-05', '2026-12-08'];
  const levels = [];
  days.forEach(d => {
    setDay(d);
    E.startTerre('homo-1');
    for (let i = 0; i < 20 && E.state.item.astuce !== 'a-a'; i++) { right(E); E.next(); }
    if (E.state.item.astuce === 'a-a') right(E);
    levels.push(E.astuceLevel(S.load().astuces['a-a']));
  });
  check(levels[1] === 'argent' && levels[3] === 'or', `progression des cartes : ${levels.join(', ')}`);
}

// 7. Série de jours
{
  const { E, S, setDay } = fresh();
  E.startTerre('homo-1'); right(E);
  setDay('2026-12-02'); E.startTerre('homo-1'); right(E);
  check(S.load().user.streak === 2, 'série de 2 jours');
  setDay('2026-12-05'); E.startTerre('homo-1'); right(E);
  check(S.load().user.streak === 1 && S.load().user.bestStreak === 2, 'série remise à 1 après une interruption');
}

// 8. Import : un fichier fabriqué ne passe que les champs connus et valides
{
  const { S } = fresh();
  const evil = JSON.stringify({ app: 'etabli-des-lettres', data: {
    user: { trophies: 'beaucoup', interests: ['espace', '<img src=x>'], lastTerre: '"><script>' },
    terres: { 'homo-1': { validatedTiers: [1, 9, 'x'], tierWindows: { 1: [1, 'a', 5] } }, '<b>': {} },
    gaps: { 'homo.a-a': { n: 3, days: ['2026-12-01', 'pas une date'] } }
  } });
  check(S.importJson(evil), 'fichier reconnu');
  const d = S.load();
  check(d.user.trophies === 0, 'trophées invalides ramenés à 0');
  check(d.user.interests.length === 1 && d.user.interests[0] === 'espace', 'centres d\'intérêt filtrés');
  check(d.user.lastTerre === '', 'identifiant dangereux rejeté');
  check(JSON.stringify(d.terres['homo-1'].validatedTiers) === '[1]', 'paliers filtrés');
  check(JSON.stringify(d.terres['homo-1'].tierWindows[1]) === '[1,1]', 'traces filtrées et bornées');
  check(!d.terres['<b>'], 'clé dangereuse rejetée');
  check(d.gaps['homo.a-a'].days.length === 1, 'dates filtrées');
  check(!S.importJson('{"app":"autre"}') && !S.importJson('pas du json'), 'fichiers étrangers refusés');
}

console.log(`✔ Moteur de progression : ${n} vérifications.`);
