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

// 3. Les 4 étoiles réveillent le gardien ; le battre (9/10) ouvre le coffre, une seule fois
{
  const { E, S } = fresh();
  E.startTerre('homo-1');
  let ready = 0;
  for (let i = 0; i < 80 && E.terreStatus('homo-1').stars < 4; i++) { if (right(E).gardienReady) ready++; E.next(); }
  check(E.terreStatus('homo-1').stars === 4, 'la terre peut être terminée');
  check(ready === 1, 'le gardien se réveille une fois');
  check(!S.load().terres['homo-1'].chestOpened && E.gardienAvailable('homo-1'), 'le coffre attend le gardien');
  // Gardien raté (8/10) : rien n'est perdu, on peut réessayer
  E.startGardien('homo-1');
  check(E.state.queue.length === 10 && new Set(E.state.queue.map(q => q.id)).size === 10, 'gardien : 10 phrases distinctes');
  check([1, 2, 3, 4].every(t => E.state.queue.some(q => q.tier === t)), 'gardien : tous les paliers');
  let done = null;
  for (let i = 0; i < 10; i++) { const r = i < 2 ? wrong(E) : right(E); done = r.done || done; E.next(); }
  check(done && !done.passed && done.good === 8, 'gardien raté à 8/10');
  check(E.gardienAvailable('homo-1') && E.terreStatus('homo-1').stars === 4, 'on peut redéfier le gardien, étoiles intactes');
  const before = S.load().routes.homophones;
  E.startGardien('homo-1');
  for (let i = 0; i < 10; i++) { const r = i === 0 ? wrong(E) : right(E); done = r.done || done; E.next(); }
  check(done.passed && done.good === 9, 'gardien vaincu à 9/10');
  check(S.load().terres['homo-1'].chestOpened && !E.gardienAvailable('homo-1'), 'coffre ouvert, gardien vaincu une fois pour toutes');
  check(S.load().routes.homophones >= before + E.TROPHIES.GARDIEN, 'le coffre rapporte des trophées à la route');
}

// 3 bis. Route des trophées : une terre s'ouvre au palier de trophées de sa route
{
  const { E, S, W } = fresh();
  const homo2 = W.LETTRES_RAYONS[0].terres[1];
  check(E.isTerreOpen('homo-1') && !E.isTerreOpen('homo-2'), 'seule la première terre est ouverte au départ');
  check(E.nextGate('homophones').id === 'homo-2', 'prochaine porte : terre 2');
  homo2.bank = 'homo-1'; // simulation d'une terre 2 prête
  S.update(d => { d.routes.homophones = homo2.gate - 1; return d; });
  check(!E.isTerreOpen('homo-2'), `fermée à ${homo2.gate - 1} trophées`);
  E.startTerre('homo-1'); right(E);
  check(E.isTerreOpen('homo-2'), 'ouverte en atteignant le palier');
  check(S.load().routes.homophones === S.load().user.trophies + homo2.gate - 1, 'les trophées de la route suivent les réponses');
}

// 3 ter. QCM à 4 sosies, mélangés ; saisie libre dès le palier 3
{
  const { E, W } = fresh();
  const bank = W.LETTRES_BANK['homo-1'];
  check(bank.filter(i => i.tier <= 2).every(i => i.kind === 'mcq' && i.options.length === 4), 'paliers 1-2 : 4 choix');
  check(bank.filter(i => i.tier >= 3).every(i => i.kind === 'input'), 'paliers 3-4 : saisie libre');
  const it = bank.find(i => i.kind === 'mcq');
  const orders = new Set();
  for (let k = 0; k < 20; k++) orders.add(E.prepare(it).options.map(o => o.t).join());
  check(orders.size > 1, 'les choix sont mélangés à l\'affichage');
  check(Math.abs(E.answerCredit(it, false, 0, 0) + 1 / 3) < 1e-9, 'QCM à 4 choix : −1/3 en cas d\'erreur');
  const b2 = W.LETTRES_BANK['homo-2'];
  check(b2.filter(i => i.tier === 1).every(i => i.kind === 'mcq' && i.options.length === 4), 'terre 2, palier 1 : QCM mélangé à 4 choix');
  check(b2.filter(i => i.tier >= 2).every(i => i.kind === 'input'), 'terre 2 : saisie libre dès le palier 2');
  check(b2.find(i => i.id === 'h2-104').options.every(o => /^[A-Z]/.test(o.t)), 'début de phrase : tous les choix en majuscule');
}

// 3 quater. Test de positionnement : une série de 3 sans faute = une étoile, arrêt à la première série ratée
{
  const { E, S } = fresh();
  check(E.placementAvailable('homo-1'), 'test proposé à la première visite');
  E.startPlacement('homo-1');
  check(E.state.queue.length === 12, '12 phrases au plus');
  let done = null;
  // séries 1 et 2 sans faute, série 3 ratée
  for (let i = 0; i < 9 && !done; i++) { const r = i === 7 ? wrong(E) : right(E); done = r.done || done; E.next(); }
  check(done && done.kind === 'placement' && done.tiers === 2, `2 étoiles d'office (obtenu ${done && done.tiers})`);
  check(E.terreStatus('homo-1').stars === 2, 'étoiles enregistrées');
  check(!E.placementAvailable('homo-1'), 'le test ne se refait pas');
  E.startTerre('homo-1');
  check(E.state.item.tier === 3 || E.state.item.isReview, 'la terre reprend au palier 3');
  check(S.load().routes.homophones > 0, 'trophées de la route crédités');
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
  for (let i = 0; i < 6; i++) { const r = i === 0 ? wrong(E) : right(E); done = r.done || done; E.next(); }
  check(done && done.passed && done.good === 5, 'quête réussie à 5 sur 6');
  check(!S.load().gaps['homo.a-a'], 'la lacune est effacée');
  check(S.load().quests.done === 1, 'quête comptée');
}

// 5 bis. Entraînement depuis le carnet : dès la première faute, efface la ligne sans bonus de quête
{
  const { E, S } = fresh();
  E.startTerre('homo-1');
  while (E.state.item.astuce !== 'a-a') { right(E); E.next(); }
  wrong(E);
  check(!E.questAvailable(S.load().gaps['homo.a-a']), 'une seule faute : pas encore de quête');
  E.startQuest('homo.a-a', true);
  check(E.state.practice && E.state.queue.length === 6, 'entraînement de 6 phrases');
  const before = S.load().user.trophies;
  let done = null, earned = 0;
  for (let i = 0; i < 6; i++) { const r = right(E); earned += r.trophies; done = r.done || done; E.next(); }
  check(done && done.passed && done.practice && done.trophies === 0, 'entraînement réussi, sans bonus de quête');
  check(S.load().user.trophies === before + earned, 'seuls les trophées des réponses comptent');
  check(!S.load().gaps['homo.a-a'], 'la ligne du carnet est effacée');
  check(S.load().quests.done === 0, 'un entraînement ne compte pas comme une quête');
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

// 9. Salle d'écoute : 3 dictées à 80 % = 3 étoiles, puis la dictée-défi ouvre le coffre ;
//    un élève d'un seul thème qui réussit tout juste ses dictées ouvre toujours la salle suivante.
{
  const { W, E, S } = fresh();
  const D = W.LettresDictee;
  S.update(d => { d.user.interests = ['espace']; d.user.onboarded = true; return d; });
  const txt = 'Le chat dort sur le mur. La pluie tombe et le vent souffle doucement. Tom regarde le ciel gris par la fenêtre.';
  // Une salle complète pour un seul thème, dans chacune des 12 terres (les vraies dictées arrivent peu à peu)
  W.LETTRES_DICTEES = W.LETTRES_DICTEES.filter(x => x.theme !== 'espace');
  for (let t = 1; t <= 12; t++) for (let k = 1; k <= 4; k++) {
    W.LETTRES_DICTEES.push({ id: `d-esp-t${String(t).padStart(2, '0')}-${k}`, theme: 'espace', terre: t, defi: k === 4, title: 'Essai', text: txt });
  }
  // Copie notée exactement 80 % : on retire des mots jusqu'à atteindre la note
  const words = D.tokenize(txt).filter(w => !/^[.,;:!?…]$/.test(w));
  const resAt = pct => {
    for (let drop = 0; drop < words.length; drop++) {
      const copy = txt.split(' ').map((w, i) => (i < drop ? w + 'x' : w)).join(' ');
      const r = D.correct(txt, copy);
      if (D.score(r) <= pct) return r;
    }
    return D.correct(txt, '');
  };
  const r80 = (() => { for (let p = 80; p <= 100; p++) { const r = resAt(p); if (D.score(r) >= 80) return r; } return D.correct(txt, txt); })();
  check(D.score(r80) >= 80 && D.score(r80) < 90, `copie juste au-dessus de 80 % (${D.score(r80)} %)`);
  check(E.isTerreOpen('dic-1') && !E.isTerreOpen('dic-2'), 'seule la première salle est ouverte au départ');
  for (let t = 1; t <= 11; t++) {
    let rec;
    for (let k = 1; k <= 3; k++) rec = E.recordDictee(`d-esp-t${String(t).padStart(2, '0')}-${k}`, r80);
    check(rec.newStar === 3, `salle ${t} : troisième étoile`);
    check(E.isTerreOpen(`dic-${t + 1}`), `salle ${t} réussie tout juste : la salle ${t + 1} s'ouvre (${S.load().routes.dictees} trophées)`);
  }
  const before = S.load().routes.dictees;
  const defi = E.recordDictee('d-esp-t01-4', r80);
  check(defi.chest && S.load().terres['dic-1'].chestOpened, 'la dictée-défi ouvre le coffre');
  check(S.load().routes.dictees >= before + E.TROPHIES.GARDIEN, 'le coffre rapporte les trophées du gardien');
  check(E.cosmeticOf('dic-4') && E.cosmeticOf('dic-4').kind === 'cadre', 'le coffre de la salle 4 donne un cadre');
}

// 10. Cadres et palettes : gagnés aux coffres des terres 4, 8 et 12, choisis seulement s'ils sont gagnés
{
  const { E, S } = fresh();
  check(!E.setStyle('cadre', 'feuillage'), 'un cadre pas encore gagné ne peut pas être choisi');
  S.update(d => { const p = S.emptyTerre(); p.validatedTiers = [1, 2, 3, 4]; p.chestOpened = true; d.terres['homo-4'] = p; return d; });
  check(E.cosmeticsUnlocked().some(c => c.id === 'feuillage'), 'le coffre de la terre 4 des Sosies donne le cadre feuillage');
  check(E.setStyle('cadre', 'feuillage') && E.currentStyle().cadre === 'feuillage', 'cadre choisi');
  check(!E.setStyle('palette', 'feuillage'), 'un cadre ne peut pas servir de palette');
  S.update(d => { d.style.palette = 'lavande'; return d; }); // import fabriqué
  check(E.currentStyle().palette === '', 'une palette non gagnée est ignorée');
}

// 11. Audit de décembre 2026 : le coffre ouvre la terre suivante, test express non consommé, prime de dictée, stockage
{
  const { E, S } = fresh();
  check(!E.isTerreOpen('homo-2'), 'terre 2 fermée au départ');
  S.update(d => { const p = S.emptyTerre(); p.validatedTiers = [1, 2, 3, 4]; p.chestOpened = true; d.terres['homo-1'] = p; return d; });
  check(E.isTerreOpen('homo-2'), 'le coffre de la terre 1 ouvre la terre 2, même sans les trophées');
  check(!E.isTerreOpen('homo-3'), 'mais pas la terre 3');
  check(E.nextGate('homophones').id === 'homo-3', 'la prochaine porte fermée est la terre 3');
}
{
  const { E, S } = fresh();
  E.startPlacement('homo-1');
  check(!S.load().terres['homo-1'] || !S.load().terres['homo-1'].placed, 'lancer le test express ne le consomme pas');
  check(E.placementAvailable('homo-1'), 'un rechargement avant la première réponse garde le test');
  while (!E.state.done) { right(E); E.next(); }
  check(S.load().terres['homo-1'].placed && !E.placementAvailable('homo-1'), 'le test fini ne revient plus');
}
{
  const { W, E, S } = fresh();
  const D = W.LettresDictee;
  const x = W.LETTRES_DICTEES.find(y => !y.defi);
  const rec = E.recordDictee(x.id, D.correct(x.text, 'Le'));
  check(rec.score < E.DICTEE.MIN_BASE && rec.trophies === Math.round(rec.score * E.DICTEE.PER_POINT), `copie presque vide : pas de prime (${rec.trophies} trophées)`);
  const y = W.LETTRES_DICTEES.filter(z => !z.defi)[1];
  const rec2 = E.recordDictee(y.id, D.correct(y.text, D.parse(y.text).plain));
  check(rec2.trophies === E.DICTEE.BASE + 50, 'copie parfaite : prime + 50');
}
{
  const { W, S } = fresh();
  S.update(d => { d.user.trophies = 42; return d; });
  const prev = S.previewImport(S.exportJson());
  check(prev && prev.user.trophies === 42, 'aperçu d\'une sauvegarde sans l\'enregistrer');
  check(S.previewImport('{"app":"autre"}') === null, 'fichier étranger refusé');
  W.localStorage.setItem(S.KEY, JSON.stringify({ version: S.VERSION + 1, user: { trophies: 999 }, futur: { x: 1 } }));
  S.load();
  check(S.newer, 'progression d\'une version plus récente repérée');
  S.update(d => { d.user.trophies = 1; return d; });
  check(JSON.parse(W.localStorage.getItem(S.KEY)).futur, 'rien n\'est écrasé tant que la version est plus récente');
  S.reset();
  check(!S.newer && S.load().user.trophies === 0, 'tout effacer reste possible');
}

// 12. Consignes : toute phrase sans question posée dit ce qu'on attend, et la réponse s'y conforme
{
  const { W, E } = fresh();
  const sans = [], hors = [];
  Object.entries(W.LETTRES_BANK).forEach(([terre, items]) => items.forEach(it => {
    if (it.terre !== terre) hors.push(it.id);
    if (it.kind !== 'input' || it.prompt) return;
    const c = E.consigne(it);
    if (!c) { sans.push(it.id); return; }
    const o = W.LETTRES_ASTUCES[it.astuce].options;
    if (o && !o.includes(E.correctText(it).toLowerCase())) hors.push(it.id);
  }));
  check(!sans.length, `consigne absente : ${sans.slice(0, 5).join(', ')} (${sans.length})`);
  check(!hors.length, `terre inconnue ou réponse hors des sosies annoncés : ${hors.slice(0, 5).join(', ')} (${hors.length})`);
  check(E.consigne({ prompt: 'Quel est le sujet ?' }) === null, 'une question posée n\'a pas besoin de consigne');
  const c = W.LETTRES_CONSIGNES;
  check(Object.keys(c.terres).every(t => W.LETTRES_BANK[t]) && Object.keys(c.astuces).every(a => W.LETTRES_ASTUCES[a]), 'une consigne vise une terre et une règle qui existent');
}

// 13. Veille au calendrier : juste même les jours de changement d'heure
{
  const { E } = fresh();
  check(E.yesterday(new Date(2027, 2, 1, 12).getTime()) === '2027-02-28', 'veille du 1er mars');
  check(E.yesterday(new Date(2026, 9, 25, 23, 30).getTime()) === '2026-10-24', 'veille du 25 octobre (journée de 25 heures) à 23 h 30');
  check(E.yesterday(new Date(2027, 2, 29, 0, 30).getTime()) === '2027-03-28', 'veille du 29 mars à 0 h 30, après une journée de 23 heures');
}

// 14. Quêtes : une seule terre à charger, avec assez de phrases dans chaque thème
{
  const { W, E, S } = fresh();
  const tags = Object.keys(W.LETTRES_TAG_TERRE);
  W.LETTRES_INTERESTS.forEach(({ id }) => {
    S.update(d => { d.user.interests = [id]; return d; });
    const court = tags.filter(t => W.LETTRES_BANK[W.LETTRES_TAG_TERRE[t]].filter(it => it.theme === id && E.itemTags(it).includes(t)).length < E.QUEST.SIZE);
    check(!court.length, `${id} : pas assez de phrases pour ${court.join(', ')}`);
  });
}

// 15. Dictées : le sommaire généré connaît chaque dictée, son nombre de mots et les cartes de chaque salle
{
  const { W, E } = fresh();
  const T = W.LETTRES_TAXONOMY;
  W.LETTRES_RAYONS.find(r => r.id === 'dictees').terres.forEach(t => {
    const list = E.dicteesOfTerre(t.id, true);
    const cards = new Set(list.flatMap(x => [...W.LettresDictee.parse(x.text).tags.values()].map(tag => T[tag] && T[tag].astuce)).filter(a => a && W.LETTRES_ASTUCES[a]));
    const got = E.dicteesAstuces(t.id);
    check(list.length && list.every(x => x.text && x.mots > 10), `${t.id} : textes et nombre de mots`);
    check(got.length === cards.size && got.every(a => cards.has(a)), `${t.id} : cartes du coffre`);
  });
  check(new Set(W.LETTRES_DICTEES.map(x => x.id)).size === W.LETTRES_DICTEES.length, 'aucune dictée en double après le chargement des textes');
  check(!W.LettresBank.dicteeFiles(W.LETTRES_DICTEES[0]).length, 'texte déjà là : rien à charger');
  check(W.LettresBank.dicteeFiles({ id: 'x', theme: 'espace' }).length === 1, 'texte absent : le fichier du thème');
}

console.log(`✔ Moteur de progression : ${n} vérifications.`);
