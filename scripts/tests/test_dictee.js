#!/usr/bin/env node
/** Dictées : découpage en groupes, alignement de la copie, cause de chaque faute, note, et contenu des dictées. */
const assert = require('assert');
const { loadSite } = require('./load');
const W = loadSite();
const D = W.LettresDictee;

let n = 0;
const check = (cond, msg) => { n++; assert.ok(cond, msg); };
const tagsOf = (src, copy) => D.correct(src, copy).entries.filter(e => !e.ok).map(e => e.tag);

// Découpage et lecture de la ponctuation
{
  const segs = D.segments('Le petit voilier glissait sur la mer calme. Au loin, les mouettes tournaient autour du vieux phare blanc et Lina rêvait.');
  check(segs[0] === 'Le petit voilier glissait sur la mer calme.', 'coupe au point');
  check(segs[1] === 'Au loin,', 'coupe à la virgule');
  check(segs.every(s => s.split(' ').length <= 8), 'aucun groupe de plus de 8 mots');
  check(D.spoken('Au loin,') === 'Au loin ; virgule.', 'la virgule est dite');
  check(D.spoken('Où vas-tu ?') === 'Où vas-tu ; point d\'interrogation.', 'le point d\'interrogation est dit');
}

// Annotations
{
  const p = D.parse('Les enfants {chantent|acc.sujet-verbe} dans la cour.');
  check(p.plain === 'Les enfants chantent dans la cour.', 'texte sans annotations');
  check(p.tags.get(2) === 'acc.sujet-verbe', 'annotation rattachée au 3e mot');
}

// Copie parfaite
{
  const r = D.correct('Le chat dort, et la souris danse.', 'Le chat dort, et la souris danse.');
  check(r.entries.every(e => e.ok) && D.score(r) === 100, 'copie parfaite : 100');
}

// Causes de fautes
const SRC = 'Le chevalier {a|homo.a-a} rejoint la forêt. Les enfants {chantent|acc.sujet-verbe} et la fée sourit, parce que tout va bien.';
check(tagsOf(SRC, 'Le chevalier à rejoint la forêt. Les enfants chantent et la fée sourit, parce que tout va bien.')[0] === 'homo.a-a', 'a / à : homophone');
check(tagsOf(SRC, 'Le chevalier a rejoint la foret. Les enfants chantent et la fée sourit, parce que tout va bien.')[0] === 'us.accent', 'forêt sans accent : accent');
check(tagsOf(SRC, 'Le chevalier a rejoint la forêt. Les enfants chante et la fée sourit, parce que tout va bien.')[0] === 'acc.sujet-verbe', 'chante : annotation d\'accord');
check(tagsOf(SRC, 'Le chevalier a rejoint la forêt. Les enfants chantent est la fée sourit, parce que tout va bien.')[0] === 'homo.et-est', 'et / est reconnu sans annotation');
check(tagsOf(SRC, 'Le chevalier a rejoint la forêt. Les enfants chantent et la fée sourit, par ce que tout va bien.')[0] === 'dict.coupure', 'par ce que : mots coupés');
check(tagsOf(SRC, 'Le chevalier a rejoint la forêt. Les enfants chantent et la fée sourit parce que tout va bien.')[0] === 'dict.ponct', 'virgule oubliée : ponctuation');
check(tagsOf(SRC, 'le chevalier a rejoint la forêt. Les enfants chantent et la fée sourit, parce que tout va bien.')[0] === 'dict.majuscule', 'majuscule oubliée');
check(tagsOf(SRC, 'Le chevalier a rejoint la forêt. Les enfants chantent et la fée, parce que tout va bien.').includes('dict.oubli'), 'mot oublié');
check(tagsOf('Ils vont chanter demain.', 'Ils vont chanté demain.')[0] === 'conj.e-er', 'chanter / chanté : é ou er');
check(tagsOf('Les grandes maisons.', 'Les grande maisons.')[0] === 'dict.accord', 'grande : accord deviné');
check(tagsOf('Une jolie colline.', 'Une jolie coline.')[0] === 'us.double', 'coline : lettre double');
// Chaque faute reçoit l'astuce qui l'explique
check(tagsOf('Il se lave.', 'Il ce lave.')[0] === 'homo.ce-se', 'ce / se : carte ce / se (et non ou / où)');
check(tagsOf('Ils ont faim.', 'Ils on faim.')[0] === 'homo.on-ont', 'on / ont : carte on / ont (et non son / sont)');
check(tagsOf('Où vas-tu ?', 'Ou vas-tu ?')[0] === 'homo.ou-ou', 'ou / où');
check(tagsOf("Il l'a vue.", "Il la vue.")[0] === "homo.la-la", "la pour l'a : sosie, pas mots collés");
check(tagsOf("Il part sans bruit.", "Il part s'en bruit.")[0] === "homo.sans-sen", "s'en pour sans : sosie, pas mot coupé");
check(tagsOf("Il est venu plus tôt.", "Il est venu plutôt.")[0] === "homo.plus-tot", "plutôt pour plus tôt");
check(tagsOf("Les {jolies|acc.adjectif} fleurs.", "Les jollies fleurs.")[0] === "us.double", "faute dans le radical d'un mot annoté : pas l'astuce d'accord");
check(tagsOf("Les {jolies|acc.adjectif} fleurs.", "Les jolie fleurs.")[0] === "acc.adjectif", "faute dans la terminaison : astuce d'accord");
check(tagsOf('Le chat dort.', 'Le cha dort.')[0] === 'us.muette', 'cha : lettre muette');
check(tagsOf('Une ambulance passe.', 'Une anbulance passe.')[0] === 'us.m-mbp', 'anbulance : m devant b');
check(tagsOf('Un bateau passe.', 'Un batau passe.')[0] === 'us.o-au-eau', 'batau : o, au, eau');
check(tagsOf('Il a {chanté|dict.e-er} fort.', 'Il a chante fort.')[0] === 'conj.e-er', 'chante pour chanté annoté : é, er');
// Toute étiquette possible a une aide : carte astuce existante ou carte de dictée complète
{
  const tags = Object.keys(D.CAUSES).concat(Object.keys(W.LETTRES_TAXONOMY));
  tags.forEach(t => {
    const hlp = D.helpFor(t);
    const ok = (hlp.astuce && W.LETTRES_ASTUCES[hlp.astuce]) || (hlp.card && hlp.card.title && hlp.card.test && hlp.card.why && hlp.card.trap);
    check(ok, `aide pour ${t}`);
  });
}
check(tagsOf('Il regarde le paysage.', 'Il regarde le péizage.')[0] === 'dict.usage', 'péizage : orthographe du mot');
{
  const r = D.correct(SRC, 'Le chevalier a rejoint la forêt. Les enfants chantent et la fée sourit, parce que tout va bien.');
  check(D.score(r) === 100, 'copie juste malgré les annotations');
  const r2 = D.correct(SRC, 'Le chevalier à rejoint la foret. Les enfants chantent et la fée sourit, parce que tout va bien.');
  check(r2.wordsOk === r2.words - 2 && D.score(r2) < 100, 'deux mots faux');
}
// Copie vide : rien de juste, sans planter
check(D.correct(SRC, '').wordsOk === 0, 'copie vide');

// Contenu des dictées : forme (scripts/tests/check_dictees.js) et salles complètes
{
  const { problems } = require('./check_dictees');
  const E = W.LettresEngine;
  const all = W.LETTRES_DICTEES || [];
  const ids = new Set();
  all.forEach(d => {
    check(!ids.has(d.id), `${d.id} : identifiant en double`);
    ids.add(d.id);
    const p = problems(W, d);
    check(!p.length, `${d.id} : ${p.join(' ; ')}`);
  });
  W.LETTRES_INTERESTS.forEach(th => {
    for (let t = 1; t <= 12; t++) {
      const list = all.filter(d => d.theme === th.id && E.dicteeTerre(d) === t);
      check(list.filter(d => !d.defi).length === 3 && list.filter(d => d.defi).length === 1,
        `dictées : thème ${th.id}, salle ${t} : 3 dictées et 1 défi attendus (${list.length})`);
    }
  });
}

console.log(`✔ Dictées : ${n} vérifications.`);
