#!/usr/bin/env node
/** Librairie : catalogue bien formé, fiches complètes, recommandations valides, étagère normalisée à l'import. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { loadSite, ROOT } = require('./load');

let n = 0;
const check = (cond, msg) => { n++; assert.ok(cond, msg); };

const W = loadSite();
const S = W.LettresStorage;
const L = W.LETTRES_LIVRES || [];
const genres = new Set((W.LETTRES_GENRES || []).map(g => g.id));
const rayons = new Set((W.LETTRES_RAYONS_LIVRES || []).map(r => r.id));
const niveaux = new Set((W.LETTRES_NIVEAUX || []).map(x => x.id));
const ids = new Set();
const str = (v, min, max) => typeof v === 'string' && v.trim().length >= min && v.length <= max;

check(L.length >= 60, 'au moins 60 livres au catalogue');
rayons.forEach(r => check(L.filter(b => b.rayon === r).length >= 5, `rayon ${r} : au moins 5 livres`));
L.forEach(b => {
  const k = b.id;
  check(S.isSafeId(k) && /^[a-z0-9-]+$/.test(k), `${k} : identifiant`);
  check(!ids.has(k), `${k} : identifiant en double`);
  ids.add(k);
  check(str(b.titre, 2, 90) && str(b.auteur, 2, 60) && str(b.pays, 2, 30), `${k} : titre, auteur, pays`);
  check(str(b.annee, 4, 30), `${k} : année affichée`);
  const date = Number.isFinite(b.date) ? b.date : parseInt(b.annee, 10);
  check(Number.isInteger(date) && date >= -1000 && date <= 2030, `${k} : date (nombre, ou année en tête de « annee »)`);
  check(rayons.has(b.rayon), `${k} : rayon`);
  if (b.img) {
    check(/^img\/livres\/[a-z0-9-]+$/.test(b.img), `${k} : chemin de l'illustration`);
    ['.webp', '-mini.webp'].forEach(ext => check(fs.existsSync(path.join(ROOT, b.img + ext)), `${k} : ${b.img}${ext} introuvable`));
  }
  check(Number.isInteger(b.age) && b.age >= 7 && b.age <= 18, `${k} : âge`);
  check(niveaux.has(b.niveau), `${k} : niveau`);
  check(b.heures > 0 && b.heures <= 40, `${k} : durée`);
  check(Array.isArray(b.genres) && b.genres.length >= 1 && b.genres.every(g => genres.has(g)), `${k} : genres`);
  check(['public', 'protege'].includes(b.droits), `${k} : droits`);
  check(Number.isInteger(b.couleur) && b.couleur >= 1 && b.couleur <= 8, `${k} : couleur`);
  check(str(b.pitch, 60, 300), `${k} : « pourquoi le lire » de 60 à 300 caractères`);
  // Œuvre protégée : on la présente, on ne la cite pas
  if (b.droits === 'protege' && b.fiche) check(!b.fiche.apres.passage, `${k} : pas de passage cité d'une œuvre protégée`);
});

L.filter(b => b.fiche).forEach(b => {
  const f = b.fiche;
  const k = b.id;
  check(Array.isArray(f.auteur) && f.auteur.length >= 2 && f.auteur.every(p => str(p, 40, 500)), `${k} : l'auteur et le livre`);
  check(str(f.avant.resume, 60, 400), `${k} : résumé sans rien dévoiler`);
  check(f.avant.conseils.length >= 2 && f.avant.conseils.every(c => str(c, 20, 240)), `${k} : conseils pour démarrer`);
  check(f.avant.personnages.length >= 2 && f.avant.personnages.every(p => str(p.nom, 2, 40) && str(p.alias, 3, 80) && str(p.role, 10, 200)), `${k} : personnages`);
  check(f.pendant.length >= 1 && f.pendant.every(p => str(p.partie, 3, 40) && str(p.reperes, 30, 400)), `${k} : repères de lecture`);
  check(f.apres.questions.length >= 2, `${k} : questions de réflexion`);
  [...f.apres.aime, ...f.apres.pasaime].forEach(r => {
    check(ids.has(r.id) || L.some(o => o.id === r.id), `${k} : recommandation ${r.id} absente du catalogue`);
    check(r.id !== k, `${k} : se recommande lui-même`);
    check(str(r.pourquoi, 20, 200), `${k} : recommandation ${r.id} sans explication`);
  });
  check(f.apres.aime.length >= 2 && f.apres.pasaime.length >= 2, `${k} : 2 recommandations « aimé » et 2 « pas pour moi »`);
  check(f.quiz.length >= 3 && f.quiz.every(q => str(q.q, 10, 160) && q.choix.length === 4 && new Set(q.choix).size === 4
    && Number.isInteger(q.ok) && q.ok >= 0 && q.ok < 4), `${k} : quiz (4 choix distincts, une bonne réponse)`);
  check(f.carte && str(f.carte.nom, 2, 60) && /^\d{3,4}-\d{4}$|^née? en \d{4}$|siècle|^vers |av\. J\.-C\./.test(f.carte.dates) && f.carte.dates.length <= 40 && str(f.carte.fait, 30, 220), `${k} : carte d'auteur`);
});

// Suites (js/data/liens_livres.js) : livres du catalogue, pas de doublon ni de livre qui se suit lui-même
{
  const S2 = W.LETTRES_SUITES || [];
  check(Array.isArray(S2) && S2.length >= 1, 'suites : liste présente');
  const vus = new Set();
  S2.forEach(s => {
    check(Array.isArray(s) && s.length >= 2 && s.every(id => ids.has(id)), `suite ${s} : livres du catalogue`);
    check(new Set(s).size === s.length, `suite ${s} : un livre en double`);
    s.slice(0, -1).forEach((id, i) => { const k = `${id}>${s[i + 1]}`; check(!vus.has(k), `suite ${k} en double`); vus.add(k); });
  });
}

// « En savoir plus » (js/data/refs_livres.js) : chaque phrase existe, chaque livre aussi
{
  const R = W.LETTRES_REFS_LIVRES || {};
  const items = new Set();
  Object.values(W.LETTRES_BANK || {}).forEach(list => list.forEach(it => items.add(it.id)));
  (W.LETTRES_DICTEES || []).forEach(d => items.add(d.id));
  check(Object.keys(R).length >= 100, 'refs : au moins 100 phrases reliées à un livre');
  Object.entries(R).forEach(([k, v]) => {
    check(items.has(k), `refs : phrase ${k} introuvable`);
    check(ids.has(v), `refs : ${k} renvoie à un livre absent (${v})`);
  });
}

// Pages d'auteur : une par auteur connu, avec tous ses livres du catalogue et des liens valides
{
  const B = W.LettresBank;
  const parNom = {};
  L.filter(b => !/^Auteurs? anonymes?$/.test(b.auteur)).forEach(b => (parNom[B.auteurId(b.auteur)] = parNom[B.auteurId(b.auteur)] || []).push(b));
  Object.keys(B.auteurs).forEach(id => check(parNom[id], `auteur ${id} : aucun livre au catalogue`));
  Object.entries(parNom).forEach(([id, livres]) => {
    const a = B.auteurs[id];
    check(a, `auteur ${id} : page manquante (js/data/auteurs/${id}.js)`);
    check(str(a.nom, 2, 80) && str(a.dates, 4, 60) && str(a.pays, 2, 40), `auteur ${id} : nom, dates, pays`);
    const bio = a.bio.join(' ');
    check(a.bio.length >= 1 && a.bio.length <= 4 && bio.length >= 250 && bio.length <= 1100, `auteur ${id} : biographie (${bio.length} caractères)`);
    check(typeof a.complet === 'boolean', `auteur ${id} : complet`);
    a.livres.forEach(l => {
      check(Array.isArray(l) && str(l[0], 1, 90) && str(l[1], 1, 30), `auteur ${id} : titre et année (${l})`);
      if (l[2] !== undefined) check(livres.some(b => b.id === l[2] && b.annee === l[1]), `auteur ${id} : ${l[2]} n'est pas son livre, ou l'année diffère du catalogue`);
    });
    livres.forEach(b => check(a.livres.filter(l => l[2] === b.id).length === 1, `auteur ${id} : ${b.id} doit apparaître une fois`));
    check(new Set(a.livres.map(l => l[0])).size === a.livres.length, `auteur ${id} : titre en double`);
    const pic = fs.existsSync(path.join(ROOT, 'img', 'auteurs', id + '.webp'));
    check(pic === !!a.photo, `auteur ${id} : portrait et crédit vont ensemble`);
    if (a.photo) check(str(a.photo.texte, 5, 260) && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(a.photo.lien), `auteur ${id} : crédit`);
  });
}

// Étagère : un fichier importé fabriqué est nettoyé
{
  S.reset();
  const long = 'x'.repeat(5000);
  S.save({ livres: {
    'vingt-mille-lieues': { statut: 'lu', note: 9, avis: long, citation: long, jour: '2026-12-01', partie: 99, quiz: true },
    'ile-tresor': { statut: 'volé', note: 3 },
    '__proto__': { statut: 'lu' },
    'hobbit': 'lu'
  } });
  const d = S.load();
  const v = d.livres['vingt-mille-lieues'];
  check(v && v.statut === 'lu' && v.note === 5 && v.avis.length === S.AVIS_MAX && v.citation.length === S.CITATION_MAX && v.partie === 20 && v.quiz === true, 'étagère : valeurs bornées');
  check(!d.livres['ile-tresor'] && !d.livres.hobbit && !Object.prototype.hasOwnProperty.call(d.livres, '__proto__'), 'étagère : entrées invalides ignorées');
  check(JSON.stringify(S.defaults().livres) === '{}', 'étagère vide par défaut');
}

console.log(`✔ Librairie : ${L.length} livres, ${L.filter(b => b.fiche).length} fiche(s) complète(s) (${n} vérifications)`);
