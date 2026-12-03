#!/usr/bin/env node
/**
 * Exercices et dictées qui évoquent un livre de la librairie → bouton « En savoir plus » après la réponse.
 *   node scripts/build_refs_livres.js           régénère js/data/refs_livres.js
 *   node scripts/build_refs_livres.js --check   vérifie seulement (tests)
 *
 * Le lien est calculé ici, une fois, à partir de noms distinctifs (personnages, lieux, titres), puis figé dans
 * js/data/refs_livres.js : le site ne devine rien. Pour une nouvelle phrase qui parle d'un livre, il suffit d'y
 * employer l'un de ces noms et de relancer ce script. Les noms de la mythologie ne comptent que dans le thème
 * « mythes » (et « histoire ») : ailleurs, Hercule ou Ulysse peuvent être un chien ou un pâtissier.
 */
const fs = require('fs');
const path = require('path');
const { loadSite } = require('./tests/load');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'js', 'data', 'refs_livres.js');
const CHECK_ONLY = process.argv.includes('--check');

// Dans l'ordre de priorité : si une phrase évoque deux livres, le premier l'emporte.
// m : nom de la mythologie ou de la légende, seulement dans les thèmes mythes et histoire.
const NOMS = [
  // Romans et pièces : noms qu'on ne croise pas par hasard
  ['vingt-mille-lieues', /Nautilus|capitaine Nemo|Ned Land|Aronnax|Vingt mille lieues/],
  ['tour-du-monde', /Phileas Fogg|Passepartout|tour du monde en quatre-vingts jours/],
  ['ile-mysterieuse', /Cyrus Smith|L'Île mystérieuse/],
  ['centre-terre', /Lidenbrock|Voyage au centre de la Terre/],
  ['terre-lune', /Gun-Club|De la Terre à la Lune/],
  ['cinq-semaines', /Cinq semaines en ballon|docteur Fergusson/],
  ['michel-strogoff', /Strogoff/],
  ['deux-ans-vacances', /Deux ans de vacances/],
  ['rayon-vert', /Rayon vert|Helena Campbell/],
  ['ile-tresor', /Long John Silver|Jim Hawkins|L'Île au trésor/],
  ['voyage-ane', /Modestine/],
  ['sans-famille', /Vitalis/],
  ['sente-etroite', /Bashō|Basho/],
  ['capitaine-fracasse', /Sigognac|Capitaine Fracasse/],
  ['kensuke', /Kensuké/],
  ['kachtanka', /Kachtanka/],
  ['dachenka', /Dachenka/],
  ['marcovaldo', /Marcovaldo/],
  ['platero', /Platero/],
  ['festin-babette', /Festin de Babette/],
  ['robin-hood', /Robin des Bois|forêt de Sherwood|Frère Tuck/],
  ['trois-mousquetaires', /d'Artagnan|[Tt]rois [Mm]ousquetaires|Athos|Porthos|Aramis/],
  ['monte-cristo', /Monte-Cristo|Edmond Dantès|château d'If/],
  ['seigneur-anneaux', /Frodon|Seigneur des anneaux/],
  ['hobbit', /Bilbon|[Hh]obbit|Gandalf|Smaug/],
  ['don-quichotte', /Don Quichotte|Sancho Panza|Rossinante|Dulcinée/],
  ['gulliver', /Gulliver|Lilliput/],
  ['pinocchio', /Pinocchio|Geppetto/],
  ['heidi', /\bHeidi\b/],
  ['miroir', /De l'autre côté du miroir/],
  ['alice', /Alice au pays des merveilles|Lapin [Bb]lanc|Chat du Cheshire|Chapelier fou/],
  ['livre-jungle', /Mowgli|Baloo|Bagheera|Shere Khan|Livre de la jungle/],
  ['nils', /Nils Holgersson/],
  ['petit-prince', /Petit Prince/],
  ['peter-pan', /Peter Pan|[Ff]ée Clochette|[Cc]apitaine Crochet/],
  ['magicien-oz', /pays d'Oz|[Mm]agicien d'Oz/],
  ['mary-poppins', /Mary Poppins/],
  ['charlie-chocolaterie', /Willy Wonka|Charlie et la chocolaterie/],
  ['harry-potter', /Poudlard|Harry Potter/],
  ['fifi-brindacier', /Fifi Brindacier/],
  ['narnia', /Narnia|Aslan/],
  ['moumines', /Moumine/],
  ['winnie', /Winnie l'ourson|Bourriquet|Porcinet/],
  ['casse-noisette', /Casse-[Nn]oisette/],
  ['sherlock-holmes', /Sherlock|Baker Street/],
  ['arsene-lupin', /Arsène Lupin/],
  ['chambre-jaune', /Rouletabille/],
  ['cyrano', /Cyrano/],
  ['le-cid', /Rodrigue et Chimène|\ble Cid\b|\bLe Cid\b/],
  ['bourgeois', /[Mm]onsieur Jourdain|Bourgeois gentilhomme/],
  ['fourberies-scapin', /Scapin/],
  ['malade-imaginaire', /Malade imaginaire/],
  ['gargantua', /Gargantua|Pantagruel/],
  ['micromegas', /Micromégas/],
  ['zadig', /Zadig/],
  ['petit-nicolas', /Petit Nicolas/],
  ['tartarin', /Tartarin/],
  ['munchhausen', /Münchhausen/],
  ['tom-sawyer', /Tom Sawyer|Huckleberry Finn/],
  ['matilda', /Matilda/],
  ['bon-gros-geant', /Bon Gros Géant/],
  ['black-beauty', /Black Beauty/],
  ['vendredi', /Robinson Crusoé/],
  ['robinson-suisse', /Robinson suisse/],
  ['patins-argent', /Patins d'argent|Hans Brinker/],
  ['chant-noel', /Scrooge/],
  ['jardin-secret', /Jardin secret/],
  ['quatre-filles', /docteur March/],
  ['lettres-moulin', /monsieur Seguin|Lettres de mon moulin/],
  ['gloire-pere', /Gloire de mon père/],
  ['chateau-mere', /Château de ma mère/],
  ['souvenirs-entomologiques', /Jean-Henri Fabre|Souvenirs entomologiques/],
  ['roman-renart', /Roman de Renart|Ysengrin|Chantecler/],
  ['contes-perrault', /Cendrillon|Chat botté|Petit Poucet|Barbe[- ]bleue|Belle au bois dormant|Chaperon rouge/],
  ['belle-bete', /Belle et la Bête/],
  ['contes-grimm', /Blanche-Neige|Hansel|Gretel|Raiponce/],
  ['contes-andersen', /[Pp]etite [Ss]irène|[Vv]ilain [Pp]etit [Cc]anard|Reine des neiges|soldat de plomb/],
  ['fables', /La Fontaine|Corbeau et le Renard|Cigale et la Fourmi|Maître Corbeau/],
  ['fables-esope', /Ésope/],
  ['saga-erik', /Érik le Rouge|Leif Erikson/],
  // Mythes et légendes (thèmes mythes et histoire seulement)
  ['yvain', /Yvain|[Cc]hevalier au lion/, 'm'],
  ['lancelot', /Lancelot|Guenièvre/, 'm'],
  ['perceval', /Perceval/, 'm'],
  ['roi-arthur', /roi Arthur|Excalibur|Merlin|Table ronde|Camelot|Graal/, 'm'],
  ['odyssee', /Ulysse|Pénélope|Télémaque|Odyssée|Polyphème|Ithaque|Calypso|Circé|Nausicaa|Phéaciens|cheval de Troie/, 'm'],
  ['argonautiques', /\bJason\b|Argonautes|[Tt]oison d'or|\bArgo\b/, 'm'],
  ['heros-kingsley', /Persée|Thésée|Méduse|Minotaure/, 'm'],
  ['livre-merveilles', /Pégase|Bellérophon|Pandore/, 'm'],
  ['legendes-schwab', /Hercule|Héraclès|Prométhée/, 'm'],
  ['metamorphoses', /Ovide|Narcisse|Pygmalion|Icare|Dédale|\bMidas\b|Orphée|Eurydice|Phaéton|Arachné/, 'm'],
  ['edda', /\bThor\b|\bOdin\b|Asgard|Yggdrasil|\bLoki\b|Valkyrie|Valhalla|Mjöl?lnir|Freyr|Freyja/, 'm'],
  ['kalevala', /Kalevala|Väinämöinen/, 'm'],
  ['ramayana', /\bRama\b|\bSita\b|Hanuman|Ramayana/, 'm'],
  ['voyage-ouest', /Sun Wukong|[Rr]oi des singes|Tripitaka/, 'm'],
  ['kojiki', /Kojiki|Amaterasu/, 'm'],
  ['bylines', /Ilia de Mourom|bogatyr/, 'm'],
  ['popol-vuh', /Popol Vuh/, 'm'],
  ['hiawatha', /Hiawatha/, 'm'],
  ['dieux-irlande', /Cúchulainn|Cuchulainn/, 'm']
];
// Phrases écartées à la main (le nom y désigne autre chose), et liens ajoutés à la main : identifiant → livre
const EXCLURE = [];
const AJOUTS = {};

const MYTHE_THEMES = new Set(['mythes', 'histoire']);
const texte = it => [it.before, it.answer, it.after, it.prompt, it.passage].filter(Boolean).join(' ');
const dicteeTexte = d => [d.title, (d.text || '').replace(/\{([^|}]*)\|[^}]*\}/g, '$1')].join(' ');

function compute() {
  const W = loadSite();
  const ids = new Set((W.LETTRES_LIVRES || []).map(b => b.id));
  NOMS.forEach(([id]) => { if (!ids.has(id)) throw new Error(`build_refs_livres : livre inconnu ${id}`); });
  // Le titre exact d'un livre suffit aussi (« Dans Vingt mille lieues sous les mers, … »), sauf les titres trop
  // courts ou trop communs (« Contes », « Fables », « Enfance »…), qui ne désignent pas un livre à eux seuls.
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const TITRES = (W.LETTRES_LIVRES || []).filter(b => b.titre.length >= 12 && !/^(Contes|Fables|Poèmes|Essais|Je suis un chat)\b/.test(b.titre))
    .map(b => [b.id, new RegExp(esc(b.titre.replace(/^(Le |La |Les |L')/, '')))]);
  const match = (t, theme) => (NOMS.find(([, re, m]) => (!m || MYTHE_THEMES.has(theme)) && re.test(t))
    || TITRES.find(([, re]) => re.test(t)) || [])[0];
  const refs = {};
  for (const items of Object.values(W.LETTRES_BANK || {})) for (const it of items) {
    const l = match(texte(it), it.theme);
    if (l) refs[it.id] = l;
  }
  for (const d of W.LETTRES_DICTEES || []) {
    const l = match(dicteeTexte(d), d.theme);
    if (l) refs[d.id] = l;
  }
  EXCLURE.forEach(id => delete refs[id]);
  Object.assign(refs, AJOUTS);
  const sorted = {};
  Object.keys(refs).sort().forEach(k => { sorted[k] = refs[k]; });
  return sorted;
}

function render(refs) {
  const by = {};
  Object.values(refs).forEach(l => { by[l] = (by[l] || 0) + 1; });
  return '/** Fichier généré par scripts/build_refs_livres.js : ne pas modifier à la main.\n' +
    ` * Exercices et dictées qui évoquent un livre de la librairie (${Object.keys(refs).length} phrases, ${Object.keys(by).length} livres). */\n` +
    'window.LETTRES_REFS_LIVRES = ' + JSON.stringify(refs).replace(/","/g, '",\n"').replace(/^\{/, '{\n').replace(/\}$/, '\n}') + ';\n';
}

const out = render(compute());
const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
if (CHECK_ONLY) {
  if (cur !== out) { console.error('✖ js/data/refs_livres.js n\'est pas à jour : lance node scripts/build_refs_livres.js'); process.exit(1); }
  console.log('✔ Liens exercices → livres à jour.');
} else {
  fs.writeFileSync(OUT, out);
  console.log('✔ Mis à jour : js/data/refs_livres.js');
}
