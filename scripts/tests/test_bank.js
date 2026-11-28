#!/usr/bin/env node
/**
 * Vérification de structure des banques de questions (le contenu, lui, est relu par le propriétaire) :
 * une seule bonne réponse, options distinctes, chaque mauvaise réponse étiquetée, étiquettes et astuces connues,
 * le test de l'astuce cohérent avec la réponse, assez de questions par palier, thèmes connus.
 */
const { loadSite } = require('./load');
const W = loadSite();

const errors = [];
const err = (id, msg) => errors.push(`${id} : ${msg}`);
const interests = new Set(W.LETTRES_INTERESTS.map(i => i.id));
const tags = W.LETTRES_TAXONOMY;
// Le site ne sert que les thèmes choisis par l'élève : chaque thème doit avoir, à chaque palier de chaque terre,
// assez de phrases pour une étoile (6 justes sur 8), le test express, le gardien et les révisions, sans trop se répéter.
const MIN_PER_THEME_TIER = 8;
const seenSentences = new Map();
let count = 0;

Object.values(tags).forEach((t, i) => {
  if (!W.LETTRES_FAMILIES[t.family]) errors.push(`taxonomie ${Object.keys(tags)[i]} : famille inconnue ${t.family}`);
  if (t.astuce && !W.LETTRES_ASTUCES[t.astuce]) errors.push(`taxonomie ${Object.keys(tags)[i]} : astuce inconnue ${t.astuce}`);
});

// Une réponse est expliquée par l'astuce : par son test (pair) ou par la règle d'un autre sosie (forms)
const explains = (a, t) => { const l = String(t).toLocaleLowerCase('fr'); return a.pair.includes(l) || !!(a.forms && a.forms[l]); };
const banksUsed = new Set();
const inputFrom = {};
W.LETTRES_RAYONS.forEach(r => r.terres.forEach(t => {
  if (!t.bank) return;
  banksUsed.add(t.bank);
  inputFrom[t.bank] = t.inputFrom || 3;
  if (!W.LETTRES_BANK[t.bank]) errors.push(`terre ${t.id} : banque ${t.bank} introuvable`);
}));

for (const [bankId, items] of Object.entries(W.LETTRES_BANK)) {
  if (!banksUsed.has(bankId)) errors.push(`banque ${bankId} : rattachée à aucune terre`);
  const ids = new Set();
  const perTier = { 1: 0, 2: 0, 3: 0, 4: 0 };
  for (const it of items) {
    count++;
    if (ids.has(it.id)) err(it.id, 'identifiant en double');
    ids.add(it.id);
    if (!(it.tier >= 1 && it.tier <= 4)) err(it.id, 'palier invalide');
    else perTier[it.tier]++;
    if (!interests.has(it.theme)) err(it.id, `thème inconnu ${it.theme}`);
    const a = W.LETTRES_ASTUCES[it.astuce];
    if (!a) { err(it.id, `astuce inconnue ${it.astuce}`); continue; }
    if (/\s$/.test(it.before || '') || /^\s/.test(it.after || '')) err(it.id, 'espaces en trop autour du trou');
    if (!it.after && !it.prompt) err(it.id, 'phrase sans suite');

    let expected;
    if (it.kind === 'mcq') {
      const good = it.options.filter(o => o.ok);
      if (good.length !== 1) err(it.id, `${good.length} bonnes réponses au lieu d'une`);
      const texts = it.options.map(o => o.t);
      if (new Set(texts).size !== texts.length) err(it.id, 'options en double');
      it.options.filter(o => !o.ok).forEach(o => { if (!tags[o.tag]) err(it.id, `option « ${o.t} » sans étiquette connue`); });
      if (good.length === 1) expected = good[0].t;
      if (a.kind === 'choice' ? texts.length < 3 || texts.length > 5 : (a.kind ? texts.length !== 4 : texts.length !== a.options.length)) err(it.id, `${texts.length} choix`);
      if (!a.kind && texts.map(t => t.toLocaleLowerCase('fr')).sort().join('|') !== a.options.slice().sort().join('|')) err(it.id, `options ${texts.join('/')} ≠ sosies de l'astuce ${a.options.join('/')}`);
      if (!a.kind && good.length === 1 && !explains(a, good[0].t)) err(it.id, `la bonne réponse « ${good[0].t} » n'est pas départagée par le test de l'astuce`);
      // Questions à choix : la saisie libre n'est proposée que là où une seule réponse s'écrit ({ input: true })
      if (a.kind !== 'choice' && it.tier >= inputFrom[bankId]) err(it.id, `QCM au palier ${it.tier} : cette terre passe en saisie libre au palier ${inputFrom[bankId]}`);
      // Une majuscule sur la seule bonne réponse la trahirait
      if (good.length === 1) { const up = t => t.charAt(0) !== t.charAt(0).toLocaleLowerCase('fr'); if (texts.some(t => up(t) !== up(good[0].t))) err(it.id, 'majuscules différentes entre les choix'); }
    } else if (it.kind === 'input') {
      expected = it.answer;
      if (it.tier < inputFrom[bankId]) err(it.id, `saisie libre au palier ${it.tier} : cette terre commence en QCM jusqu'au palier ${inputFrom[bankId] - 1}`);
      if (!tags[it.tag]) err(it.id, `étiquette inconnue ${it.tag}`);
      if (!a.kind && !explains(a, it.answer)) err(it.id, `réponse « ${it.answer} » hors de l'astuce ${a.pair.join('/')}`);
    } else err(it.id, `type inconnu ${it.kind}`);
    // Accords : un mot de départ, une explication propre à la phrase, et une vraie forme à produire
    if (a.needsNote && (!it.note || it.note.length < 15)) err(it.id, 'explication (note) obligatoire pour cette astuce');
    if (a.kind === 'choice') {
      if (!it.prompt) err(it.id, 'question (prompt) manquante');
      if (!it.note || it.note.length < 15) err(it.id, 'explication (note) manquante ou trop courte');
      if (/\[[^\]]*$/.test(it.prompt || '')) err(it.id, 'crochet non fermé dans la question');
    }
    if (a.kind === 'form') {
      if (!it.base) err(it.id, 'mot de départ (base) manquant');
      if (!it.note || it.note.length < 15) err(it.id, 'explication (note) manquante ou trop courte');
      if (it.kind === 'mcq' && it.options.some(o => o.t === it.base) && it.base !== expected) { /* la forme de départ peut être un piège valable */ }
    }

    // L'étiquette d'erreur doit renvoyer à l'astuce de la question
    W.LettresEngine.itemTags(it).forEach(tag => { if (tags[tag] && tags[tag].astuce !== it.astuce) err(it.id, `étiquette ${tag} sans lien avec l'astuce ${it.astuce}`); });
    // Une réponse en majuscule n'a de sens qu'en début de phrase
    if (expected && expected !== expected.toLocaleLowerCase('fr') && it.before) err(it.id, 'majuscule au milieu de la phrase');
  }
  // Chaque sosie proposé doit être parfois la bonne réponse : sinon l'élève apprend à l'écarter sans réfléchir
  const answered = new Set(items.map(i => `${i.astuce}:${W.LettresEngine.correctText(i).toLocaleLowerCase('fr')}`));
  new Set(items.filter(i => i.kind === 'mcq' && !W.LETTRES_ASTUCES[i.astuce].kind).map(i => i.astuce)).forEach(id => W.LETTRES_ASTUCES[id].options.forEach(o => {
    if (!items.some(i => answered.has(`${i.astuce}:${o}`) && (i.astuce === id || W.LETTRES_ASTUCES[i.astuce].options.includes(o)))) errors.push(`banque ${bankId} : « ${o} » n'est jamais la bonne réponse`);
  }));
  // Par thème et par palier : assez de phrases ; dans les paliers en QCM, chaque choix est parfois la bonne réponse
  interests.forEach(th => [1, 2, 3, 4].forEach(t => {
    const its = items.filter(i => i.theme === th && i.tier === t);
    if (its.length < MIN_PER_THEME_TIER) errors.push(`banque ${bankId} : thème ${th}, palier ${t} : ${its.length} phrases (minimum ${MIN_PER_THEME_TIER})`);
    const mcq = its.filter(i => i.kind === 'mcq' && !W.LETTRES_ASTUCES[i.astuce].kind);
    if (!mcq.length) return;
    const goods = new Set(mcq.map(i => W.LettresEngine.correctText(i).toLocaleLowerCase('fr')));
    new Set(mcq.flatMap(i => i.options.map(o => o.t.toLocaleLowerCase('fr')))).forEach(o => {
      if (!goods.has(o)) errors.push(`banque ${bankId} : thème ${th}, palier ${t} : « ${o} » n'est jamais la bonne réponse`);
    });
  }));
  // Pas deux fois la même phrase, dans aucune terre
  items.forEach(i => {
    const key = `${i.prompt || ''} ${i.before} ${W.LettresEngine.correctText(i)} ${i.after}`.toLocaleLowerCase('fr').replace(/[^a-zà-ÿœæç]+/g, ' ').trim();
    if (seenSentences.has(key)) errors.push(`${i.id} : même phrase que ${seenSentences.get(key)}`);
    else seenSentences.set(key, i.id);
  });
  // Chaque palier doit pouvoir servir chaque centre d'intérêt d'au moins une question sur l'ensemble de la terre
  const themes = new Set(items.map(i => i.theme));
  interests.forEach(th => { if (!themes.has(th)) errors.push(`banque ${bankId} : aucun texte sur le thème ${th}`); });
}

// Les quêtes de remédiation tirent par étiquette : chaque thème doit en fournir une série complète
const allItems = Object.values(W.LETTRES_BANK).flat();
new Set(allItems.flatMap(i => W.LettresEngine.itemTags(i))).forEach(tag => interests.forEach(th => {
  const n = allItems.filter(i => i.theme === th && W.LettresEngine.itemTags(i).includes(tag)).length;
  if (n < W.LettresEngine.QUEST.SIZE) errors.push(`quête ${tag} : thème ${th} : ${n} phrases (minimum ${W.LettresEngine.QUEST.SIZE})`);
}));

if (errors.length) {
  console.error('✖ Banques de questions :\n  ' + errors.join('\n  '));
  process.exit(1);
}
console.log(`✔ Banques de questions : ${count} questions vérifiées.`);
