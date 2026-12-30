#!/usr/bin/env node
/**
 * Pages statiques pour les moteurs de recherche et les liens partagés :
 *   livres/index.html, livres/<id>/index.html, auteurs/<id>/index.html,
 *   regles/index.html, regles/<astuce>/index.html, exercices/index.html, dictees/index.html,
 *   mentions-legales.html, 404.html, sitemap.xml, robots.txt.
 * L'application reste index.html (#/…) : chaque page statique y renvoie.
 *
 * Source : js/data/livres.js, js/data/fiches/*.js, js/data/auteurs/*.js, js/data/astuces.js, js/data/routes.js et les
 * phrases d'exercices, d'où viennent les exemples des règles (jamais modifier les pages à la main).
 * À relancer après une modification de ces fichiers, et après build_versions.js
 * (les pages reprennent les empreintes ?v= d'index.html : styles, theme.js, visites.js).
 *     node scripts/build_pages.js           écrit les pages
 *     node scripts/build_pages.js --check   échoue si une page n'est pas à jour (run.js)
 */
const fs = require('fs');
const path = require('path');
const { loadSite, ROOT } = require('./tests/load');

const SITE = 'https://etabli-des-lettres.fr';
const NOM = 'L\'Établi des Lettres';
const CHECK = process.argv.includes('--check');
const W = loadSite();
const B = W.LettresBank;
const LIVRES = W.LETTRES_LIVRES;
const index = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const asset = name => { const m = index.match(new RegExp(`(?:href|src)="(${name.replace('.', '\\.')}\\?v=[^"]+)"`)); return m ? m[1] : name; };
const CSS = ['css/fonts.css', 'css/app.css', 'css/livres.css'].map(asset);
const THEME = asset('js/theme.js');
const VISITES = asset('js/visites.js');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Espaces fines insécables, comme dans l'application
const typo = s => esc(s).replace(/ ([?!;:»])/g, '\u202F$1').replace(/« /g, '«\u202F');
const niveau = id => ((W.LETTRES_NIVEAUX || []).find(n => n.id === id) || {}).label || '';
const genre = id => ((W.LETTRES_GENRES || []).find(g => g.id === id) || {}).label || '';
const hasImg = rel => fs.existsSync(path.join(ROOT, rel));
const auteurOf = nom => { const id = B.auteurId(nom); return B.auteurs[id] ? id : null; };

/** Page complète. up : chemin vers la racine ('', '../', '../../'). */
function page({ up, url, title, description, h1, body, image, jsonld, noindex }) {
  const desc = esc(description.length > 300 ? description.slice(0, 297) + '…' : description);
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://etabli-des-lettres.goatcounter.com; object-src 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>${esc(title)}</title>
  <meta name="description" content="${desc}">
${noindex ? '  <meta name="robots" content="noindex, follow">\n' : `  <link rel="canonical" href="${SITE}/${url}">\n`}  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#c4532d">
  <link rel="icon" href="${up}img/logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${up}img/icone-180.png">
  <link rel="manifest" href="${up}manifest.json">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="${esc(NOM)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${SITE}/${url}">
  <meta property="og:image" content="${SITE}/${image || 'img/partage.jpg'}">
  <meta name="twitter:card" content="${image ? 'summary' : 'summary_large_image'}">
  <script src="${up}${THEME}"></script>
${CSS.map(c => `  <link rel="stylesheet" href="${up}${c}">`).join('\n')}
${jsonld ? `  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>\n` : ''}</head>
<body>
  <a class="skip" href="#contenu">Aller au contenu</a>
  <header class="top">
    <div class="wrap">
      <a class="logo" href="${up || './'}"><span class="mark">L</span><span class="txt">${esc(NOM)}</span></a>
      <nav class="static-nav" aria-label="Navigation principale">
        <a href="${up}exercices/">Exercices</a>
        <a href="${up}regles/">Règles</a>
        <a href="${up}dictees/">Dictées</a>
        <a href="${up}livres/">Livres</a>
      </nav>
    </div>
  </header>
  <main class="wrap static-page" id="contenu" tabindex="-1">
    <h1 class="work-title">${typo(h1)}</h1>
${body}
  </main>
  <footer class="foot"><div class="wrap">${esc(NOM)}, site sœur de <a href="https://etabli-des-maths.fr/">L'Établi des Maths</a>. Gratuit, sans publicité, sans compte. <a href="${up}mentions-legales.html">Mentions légales</a></div></footer>
  <script src="${up}${VISITES}"></script>
</body>
</html>
`;
}

const p = s => `    <p>${typo(s)}</p>`;
const li = s => `<li>${typo(s)}</li>`;

function livrePage(b) {
  const f = b.fiche;
  const aid = auteurOf(b.auteur);
  const img = b.img && hasImg(`${b.img}.webp`) ? `${b.img}.webp` : null;
  const auteurHtml = aid ? `<a href="../../auteurs/${aid}/">${esc(b.auteur)}</a>` : esc(b.auteur);
  const parts = [
    `    <div class="work static-work">`,
    img ? `      <img class="static-cover" src="../../${img}" alt="${esc(b.couv ? `Couverture ancienne : ${b.titre}` : `Illustration : ${b.titre}`)}" width="400" height="600">` : '',
    `      <div>`,
    `        <p class="work-author">${auteurHtml} · ${esc(b.pays)} · ${esc(b.annee)}</p>`,
    `        <p class="lead">${typo(b.pitch)}</p>`,
    `        <ul class="static-facts">${li(`Âge conseillé : dès ${b.age} ans`)}${li(`Difficulté : ${niveau(b.niveau)}`)}${li(`Lecture : environ ${b.heures} h`)}${b.genres.map(genre).filter(Boolean).length ? li(`Envies : ${b.genres.map(genre).filter(Boolean).join(', ')}`) : ''}</ul>`,
    `        <p class="small muted">${typo(b.droits === 'public' ? 'Ce livre appartient au domaine public : on le trouve en bibliothèque, et son texte se lit gratuitement en ligne.' : 'Ce livre, ou sa traduction française, est encore protégé par le droit d\'auteur : emprunte-le en bibliothèque ou au CDI, ou demande-le chez un libraire.')}</p>`,
    b.couv ? `        <p class="small muted">Image : ${esc(b.couv.texte)} · <a href="${esc(b.couv.lien)}" rel="noopener noreferrer">Wikimedia Commons</a></p>` : '',
    `        <p><a class="btn primary" href="../../#/livre/${b.id}">Ouvrir la fiche interactive</a></p>`,
    `      </div>`,
    `    </div>`
  ];
  if (f) {
    parts.push(`    <section class="card mt"><h2>Sans rien dévoiler</h2>`, p(f.avant.resume), `    </section>`);
    parts.push(`    <section class="card mt"><h2>L'auteur et le livre</h2>`, ...f.auteur.map(p), `    </section>`);
    parts.push(`    <section class="card mt"><h2>Pour bien démarrer</h2><ul class="tips-list">${f.avant.conseils.map(li).join('')}</ul>`);
    parts.push(`    <h3 class="mt">Les personnages du début</h3><ul class="tips-list">${f.avant.personnages.map(x => `<li><b>${typo(x.nom)}</b>, ${typo(x.alias)} : ${typo(x.role)}</li>`).join('')}</ul>`);
    if (f.avant.glossaire && f.avant.glossaire.length) parts.push(`    <h3 class="mt">Les mots à connaître</h3><dl class="glossary">${f.avant.glossaire.map(g => `<dt>${typo(g.mot)}</dt><dd>${typo(g.def)}</dd>`).join('')}</dl>`);
    parts.push(`    </section>`);
    parts.push(`    <p class="mt">Pendant la lecture, la fiche interactive donne des repères partie par partie, sans dévoiler la suite ; après, des questions pour réfléchir et un quiz du lecteur.</p>`);
  }
  parts.push(`    <p class="center mt"><a class="btn sm" href="../">← Tous les livres</a></p>`);
  return page({
    up: '../../', url: `livres/${b.id}/`, title: `${b.titre}, ${b.auteur} : fiche de lecture · ${NOM}`,
    description: `${b.titre} (${b.auteur}, ${b.annee}), dès ${b.age} ans. ${b.pitch}`,
    h1: b.titre, body: parts.filter(Boolean).join('\n'), image: img,
    jsonld: { '@context': 'https://schema.org', '@type': 'Book', name: b.titre, author: { '@type': 'Person', name: b.auteur },
      datePublished: String(b.annee), inLanguage: 'fr', description: b.pitch, url: `${SITE}/livres/${b.id}/`, typicalAgeRange: `${b.age}-` }
  });
}

function auteurPage(id) {
  const a = B.auteurs[id];
  const pic = `img/auteurs/${id}.webp`;
  const body = [
    `    <div class="auteur-head">`,
    hasImg(pic) ? `      <img class="auteur-pic" src="../../${pic}" alt="Portrait : ${esc(a.nom)}" width="400" height="480">` : '',
    `      <div>`,
    `        <p class="work-author">${esc([a.dates, a.pays].filter(Boolean).join(' · '))}</p>`,
    ...a.bio.map(s => `      <p>${typo(s)}</p>`),
    hasImg(pic) && a.photo ? `        <p class="small muted">Image : ${esc(a.photo.texte)} · <a href="${esc(a.photo.lien)}" rel="noopener noreferrer">Wikimedia Commons</a></p>` : '',
    `      </div>`,
    `    </div>`,
    `    <section class="card mt"><h2>${a.complet ? 'Ses livres' : 'Ses principaux livres'}</h2><ul class="auteur-livres">`,
    ...a.livres.map(([titre, annee, livre]) => {
      const b = livre && LIVRES.find(x => x.id === livre);
      return `      <li${b ? ' class="on"' : ''}><span class="al-an">${esc(annee)}</span> ${b ? `<a href="../../livres/${b.id}/"><b>${typo(titre)}</b></a>` : `<span>${typo(titre)}</span>`}</li>`;
    }),
    `    </ul></section>`,
    `    <p class="center mt"><a class="btn sm" href="../../livres/">← Tous les livres</a></p>`
  ];
  return page({
    up: '../../', url: `auteurs/${id}/`, title: `${a.nom} : portrait et livres · ${NOM}`,
    description: `${a.nom} (${a.dates}). ${a.bio[0]}`, h1: a.nom, body: body.filter(Boolean).join('\n'),
    image: hasImg(pic) ? pic : null,
    jsonld: { '@context': 'https://schema.org', '@type': 'Person', name: a.nom, url: `${SITE}/auteurs/${id}/` }
  });
}

function livresIndex() {
  const rayons = W.LETTRES_RAYONS_LIVRES || [];
  const byDate = (x, z) => (parseInt(x.annee, 10) || 0) - (parseInt(z.annee, 10) || 0);
  const body = [p(`${LIVRES.length} livres choisis pour donner envie de lire, de 8 à 18 ans : pour chacun, une fiche sans rien dévoiler, des conseils pour bien démarrer, les personnages du début et des idées de lectures pour la suite.`)];
  rayons.forEach(r => {
    const list = LIVRES.filter(b => b.rayon === r.id).sort(byDate);
    if (!list.length) return;
    body.push(`    <section class="card mt"><h2>${typo(`${r.label}`)}</h2><ul class="static-list">${list.map(b => `<li><a href="${b.id}/">${typo(b.titre)}</a> · ${esc(b.auteur)}, ${esc(b.annee)} · dès ${b.age} ans</li>`).join('')}</ul></section>`);
  });
  const ids = Object.keys(B.auteurs).sort((x, z) => B.auteurs[x].nom.localeCompare(B.auteurs[z].nom, 'fr'));
  body.push(`    <section class="card mt"><h2>Les auteurs</h2><ul class="static-list cols">${ids.map(id => `<li><a href="../auteurs/${id}/">${typo(B.auteurs[id].nom)}</a></li>`).join('')}</ul></section>`);
  return page({ up: '../', url: 'livres/', title: `La librairie : ${LIVRES.length} livres à lire de 8 à 18 ans · ${NOM}`,
    description: `Des fiches de lecture sans rien dévoiler pour ${LIVRES.length} livres, classiques et modernes, de 8 à 18 ans : l'auteur, le début de l'histoire, les personnages, des conseils pour bien démarrer.`,
    h1: 'La librairie', body: body.join('\n') });
}

// ---- Règles d'orthographe, de grammaire et de lecture (cartes astuces), exercices et dictées
const A = W.LETTRES_ASTUCES;
const E = W.LettresEngine;
const ORDRE = W.LETTRES_RAYONS.flatMap(r => r.terres.map(t => t.id));
const terreDe = id => W.LETTRES_TAG_TERRE[B.tagOf(id)];
const REGLES = Object.keys(A).filter(id => B.tagOf(id)).sort((x, z) => ORDRE.indexOf(terreDe(x)) - ORDRE.indexOf(terreDe(z)));
const familleOf = id => W.LETTRES_FAMILIES[W.LETTRES_TAXONOMY[B.tagOf(id)].family];
/** « a / à » → « « a » ou « à » ? » (sans guillemets pour le titre d'onglet) ; les autres règles gardent leur titre. */
const regleTitre = (id, nu) => {
  if (A[id].kind) return A[id].title;
  const m = A[id].title.split(' / ').map(x => (nu ? x : `« ${x} »`));
  return `${m.slice(0, -1).join(', ')} ou ${m[m.length - 1]} ?`;
};
const majuscule = s => s.charAt(0).toLocaleUpperCase('fr') + s.slice(1);
/** Une phrase qui se comprend seule : pas de renvoi à la carte ni à un choix que la page ne montre pas. */
const seule = it => !/\bcarte\b|autres (mots|choix|réponses|titres)/.test(it.note || '')
  && (!!A[it.astuce].options || !(it.options || []).some(o => !o.ok && (it.note || '').toLocaleLowerCase('fr').includes(`« ${o.t.toLocaleLowerCase('fr')} »`)))
  && !(/^(Au|À|Dans|Devant|Après|Avant|Sur|Pendant|En|Chez|Sous|Près)\s[^«?]{1,40}, (quel|que|qu')/.test(it.prompt || '') && /^v/.test(it.id));
/** Phrases imposées : un cas de la règle que le tirage ne montrerait pas. */
const IMPOSEES = { 'leur-leurs': ['h4-ave-302'], 'passe-compose': ['c5-ani-308'], pronominaux: ['a10-ave-405', 'a10-ani-101'] };
/** Exemples d'une règle, du plus simple au plus difficile, toujours les mêmes d'une génération à l'autre : réponses, notes et thèmes variés. */
function exemples(id, n) {
  const rang = it => { let x = 5381; for (const c of it.id) x = (Math.imul(x, 33) ^ c.charCodeAt(0)) >>> 0; return x; };
  const all = E.bankOf(terreDe(id)).filter(it => it.astuce === id && (!it.passage || it.passage.length < 420) && seule(it)).sort((x, z) => rang(x) - rang(z));
  const rep = it => E.correctText(it).toLocaleLowerCase('fr');
  const out = [], vus = { theme: new Set(), rep: new Set(), note: new Set(), base: new Set() };
  const neuf = (it, keys) => keys.every(k => { const v = k === 'theme' ? it.theme : k === 'rep' ? rep(it) : it[k]; return !v || !vus[k].has(v); });
  const prendre = it => { out.push(it); vus.theme.add(it.theme); vus.rep.add(rep(it)); vus.note.add(it.note); vus.base.add(it.base); };
  (IMPOSEES[id] || []).forEach(x => prendre(all.find(it => it.id === x)));
  // Un exemple par palier, à tour de rôle ; on n'accepte une réponse déjà vue que s'il n'en reste pas d'autre
  for (const tier of Array.from({ length: n }, (_, i) => (i % 4) + 1)) {
    if (out.length >= n) break;
    const it = [['theme', 'rep', 'note', 'base'], ['theme', 'note', 'base'], ['theme', 'note'], ['note'], ...(A[id].options ? [['theme']] : [])].reduce((found, keys) => found
      || all.find(x => x.tier === tier && !out.includes(x) && neuf(x, keys)), null);
    if (it) prendre(it);
  }
  return out.sort((x, z) => x.tier - z.tier);
}
function exempleHtml(it) {
  const ans = E.correctText(it), a = A[it.astuce];
  let phrase, note = it.note;
  if (it.prompt) phrase = `${it.passage ? `<span class="ex-texte">${typo(it.passage)}</span>` : ''}${typo(it.prompt).replace(/\[([^\]]+)\]/g, /crochets/.test(it.prompt) ? '<b>[$1]</b>' : '<b>$1</b>')} <b class="ex-rep">→ ${typo(ans)}</b>`;
  else {
    const s1 = it.before && !/'$/.test(it.before) ? ' ' : '', s2 = it.after && !/^[,.\-]/.test(it.after) ? ' ' : '';
    phrase = typo(`${it.before || ''}${s1}\u0001${ans}\u0002${s2}${it.after || ''}`).replace('\u0001', '<b class="ex-rep">').replace('\u0002', '</b>');
  }
  if (!note && a.options) {
    const low = ans.toLocaleLowerCase('fr'), form = a.forms && a.forms[low];
    note = form ? form.note : low === a.works ? `On peut dire « ${a.sub} » : on écrit « ${low} ».`
      : a.alt ? `On peut dire « ${a.alt} » : on écrit « ${low} ».` : `« ${a.sub} » ne marche pas ici : on écrit « ${low} ».`;
  }
  return `<li>${phrase}${note ? `<br><span class="small muted">${typo(note)}</span>` : ''}</li>`;
}
function reglePage(id) {
  const a = A[id], fam = familleOf(id), titre = regleTitre(id), onglet = regleTitre(id, true), tag = B.tagOf(id);
  const terre = E.findTerre(W.LETTRES_TAG_TERRE[tag]);
  const soeurs = REGLES.filter(x => x !== id && familleOf(x) === fam);
  const i = REGLES.filter(x => familleOf(x) === fam).indexOf(id);
  const voisines = soeurs.slice(i).concat(soeurs.slice(0, i)).slice(0, 8);
  const body = [
    `    <p class="work-author">${typo(fam.label)}</p>`,
    `    <section class="card mt"><h2>${a.options ? 'Le test à faire' : 'La méthode'}</h2><p class="lead">${typo(a.test)}</p><p><b>Pourquoi ?</b> ${typo(a.why)}</p>${a.others ? `<p><b>${a.kind ? 'Et les autres cas ?' : 'Et les autres sosies ?'}</b> ${typo(a.others)}</p>` : ''}<div class="trap">⚠️ <b>Piège :</b> ${typo(a.trap)}</div></section>`,
    `    <section class="card mt"><h2>Des exemples expliqués</h2><ul class="regle-ex">${exemples(id, a.kind === 'choice' && tag.startsWith('lire.') ? 3 : 6).map(exempleHtml).join('')}</ul></section>`,
    `    <section class="card mt"><h2>À toi de jouer</h2><p>${typo(`Entraîne-toi sur six phrases, dans les thèmes que tu aimes : chaque réponse est corrigée et expliquée. Dans l'application, cette règle se travaille dans la terre « ${terre.terre.name} », sur ${terre.rayon.route.replace(/^L/, 'l')}.`)}</p><p><a class="btn primary" href="../../#/entrainement/${tag}">S'entraîner maintenant</a></p></section>`,
    voisines.length ? `    <section class="card mt"><h2>Dans la même famille</h2><ul class="static-list cols">${voisines.map(x => `<li><a href="../${x}/">${typo(regleTitre(x))}</a></li>`).join('')}</ul></section>` : '',
    `    <p class="center mt"><a class="btn sm" href="../">← Toutes les règles</a></p>`
  ];
  return page({ up: '../../', url: `regles/${id}/`,
    title: `${onglet}${a.kind ? ` (${fam.label.toLocaleLowerCase('fr')}) : la` : ' La'} règle et des exercices · ${NOM}`,
    description: `${onglet}${a.kind ? '.' : ''} ${a.test} Le pourquoi, le piège à éviter, des exemples expliqués et des exercices gratuits.`,
    h1: titre, body: body.filter(Boolean).join('\n'),
    jsonld: { '@context': 'https://schema.org', '@type': 'LearningResource', name: onglet, description: a.test, inLanguage: 'fr',
      learningResourceType: 'Règle et exercices', isAccessibleForFree: true, url: `${SITE}/regles/${id}/` } });
}
function reglesIndex() {
  const body = [p(`${REGLES.length} règles expliquées simplement : un test à faire soi-même, le pourquoi, le piège à éviter et des exemples. Chacune a ses exercices gratuits.`)];
  Object.values(W.LETTRES_FAMILIES).forEach(fam => {
    const list = REGLES.filter(id => familleOf(id) === fam);
    if (list.length) body.push(`    <section class="card mt"><h2>${typo(fam.label)}</h2><ul class="static-list cols">${list.map(id => `<li><a href="${id}/">${typo(regleTitre(id))}</a></li>`).join('')}</ul></section>`);
  });
  return page({ up: '../', url: 'regles/', title: `Règles d'orthographe et de grammaire, avec exercices · ${NOM}`,
    description: `${REGLES.length} règles d'orthographe, de conjugaison, de grammaire et de lecture : homophones (a ou à, ces ou ses), accords, participe passé… Un test simple, des exemples et des exercices gratuits.`,
    h1: 'Les règles, une par une', body: body.join('\n') });
}
function exercicesIndex() {
  const routes = W.LETTRES_RAYONS.filter(r => r.terres.some(t => t.bank));
  const total = Object.values(W.LETTRES_BANK).reduce((n, b) => n + b.length, 0);
  const regleOf = t => REGLES.filter(id => W.LETTRES_TAG_TERRE[B.tagOf(id)] === t.id);
  const body = [p(`${total.toLocaleString('fr-FR')} questions originales, rangées en ${routes.length} routes de 12 terres. Tu choisis les thèmes que tu aimes (espace, animaux, sport, cuisine…) et les phrases en parlent. Chaque réponse est corrigée et expliquée. Gratuit, sans compte.`)];
  routes.forEach(r => body.push(`    <section class="card mt"><h2>${typo(`${r.name} : ${r.route.replace(/^L/, 'l')}`)}</h2>${r.intro ? `<p>${typo(r.intro)}</p>` : ''}<ul class="static-list">${r.terres.filter(t => t.bank).map(t => `<li><b>${typo(t.name)}</b> : ${typo(t.sub)}${regleOf(t).map(id => ` · <a href="../regles/${id}/">${typo(regleTitre(id))}</a>`).join('')}</li>`).join('')}</ul><p><a class="btn primary" href="../#/rayon/${r.id}">Commencer cette route</a></p></section>`));
  return page({ up: '../', url: 'exercices/', title: `Exercices d'orthographe, de conjugaison et de grammaire gratuits · ${NOM}`,
    description: `${total.toLocaleString('fr-FR')} exercices de français gratuits et corrigés, sans compte : homophones, accords, conjugaison, orthographe, vocabulaire, grammaire et lecture.`,
    h1: 'Les exercices de français', body: body.join('\n') });
}
/** Règles annoncées par le sous-titre d'une salle (« a / à », « é / er », « imparfait »…). */
const SOUS_TITRES = { 'présent': 'conj-present', 'imparfait': 'conj-imparfait', 'futur': 'conj-futur', 'passé composé': 'passe-compose', 'passé simple': 'passe-simple', 'é / er': 'e-er',
  'pluriel des noms': 'pluriel-nom', "accord de l'adjectif": 'accord-adj', 'participe passé avec être': 'pp-etre', 'participe passé avec avoir': 'pp-avoir',
  'sujet éloigné': 'sujet-verbe', 'qui, que, où': 'gram-relatives', 'tous les accords': 'chaine' };
const regleDuSousTitre = sub => sub.split(' · ').map(s => SOUS_TITRES[s] || REGLES.find(id => A[id].options && (A[id].title === s || A[id].title.startsWith(`${s} / `)))).filter(Boolean);
function dicteesIndex() {
  const r = W.LETTRES_RAYONS.find(x => x.id === 'dictees');
  const all = W.LETTRES_DICTEES;
  const mots = x => x.mots || W.LettresDictee.tokenize(W.LettresDictee.parse(x.text).plain).filter(t => !/^[.,;:!?…]$/.test(t)).length;
  const body = [
    p(`${all.length} dictées originales, lues par une voix enregistrée, groupe de mots par groupe de mots, à la vitesse que tu choisis. Tu écris ta copie, le site la corrige mot à mot et explique chaque faute.`),
    `    <section class="card mt"><h2>${typo('Comment ça marche ?')}</h2><ol class="tips-list">${li('Écoute le texte en entier, sans écrire.')}${li('Lance les groupes de mots un par un ; tu peux réécouter autant que tu veux.')}${li('Relis ta copie, puis demande la correction : chaque faute est classée par cause, avec une astuce pour ne plus la refaire.')}</ol><p><a class="btn primary" href="../#/rayon/dictees">Ouvrir la salle d'écoute</a></p></section>`
  ];
  r.terres.forEach((t, i) => {
    const list = E.dicteesOfTerre(t.id, true);
    if (!list.length) return;
    const n = list.map(mots), cards = regleDuSousTitre(t.sub);
    body.push(`    <section class="card mt"><h2>${typo(`Salle ${i + 1} : ${t.name}`)}</h2><p>${typo(`${majuscule(t.sub)}. ${list.length} dictées de ${Math.min(...n)} à ${Math.max(...n)} mots.`)}</p>${cards.length ? `<p class="small">Règles à revoir : ${cards.map(id => `<a href="../regles/${id}/">${typo(regleTitre(id))}</a>`).join(' · ')}</p>` : ''}</section>`);
  });
  return page({ up: '../', url: 'dictees/', title: `Dictées audio gratuites, corrigées mot à mot · ${NOM}`,
    description: `${all.length} dictées audio gratuites, de la plus courte à la grande dictée : écoute, écris, et le site corrige ta copie mot à mot en expliquant chaque faute. Sans compte.`,
    h1: 'Les dictées', body: body.join('\n') });
}

function mentions() {
  const s = (h, ...ps) => `    <section class="card mt"><h2>${typo(h)}</h2>\n${ps.join('\n')}\n    </section>`;
  const body = [
    p('Gratuit, sans compte et sans publicité : voici qui édite ce site et ce qu\'il fait (et ne fait pas) de tes données.'),
    s('1. Éditeur du site',
      `    <p><strong>${esc(NOM)}</strong> (<a href="${SITE}/">etabli-des-lettres.fr</a>) est un site personnel, gratuit et non commercial, édité par <strong>Loïc Delaporte</strong>, professeur de mathématiques.</p>`,
      `    <ul>${li('Directeur de la publication : Loïc Delaporte.')}<li>Contact : <a href="mailto:delaporte@etabli-des-maths.fr">delaporte@etabli-des-maths.fr</a></li></ul>`,
      p('Conformément à l\'article 6-III-2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l\'économie numérique, l\'éditeur, agissant à titre non professionnel, a communiqué ses coordonnées personnelles à l\'hébergeur.')),
    s('2. Hébergement',
      `    <ul><li><strong>Hébergeur du site :</strong> GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (<a href="https://github.com" rel="noopener">github.com</a>).</li>`,
      `    <li><strong>Nom de domaine :</strong> OVH SAS, 2 rue Kellermann, 59100 Roubaix, France (<a href="https://www.ovhcloud.com" rel="noopener">ovhcloud.com</a>).</li></ul>`),
    s('3. Données personnelles',
      `    <p><strong>L'éditeur ne demande et ne conserve aucune donnée personnelle.</strong> Ce site n'utilise ni compte, ni cookie, ni publicité. L'hébergeur et l'outil de statistiques reçoivent toutefois techniquement l'adresse IP, comme pour tout site web.</p>`,
      `    <ul>${li('Aucun compte : ni nom, ni adresse e-mail, ni mot de passe ne sont demandés.')}`,
      `    <li><strong>La progression reste sur ton appareil.</strong> Trophées, étoiles, cartes astuces, carnet, dictées, étagère de livres et réglages sont enregistrés dans le stockage local du navigateur (<em>localStorage</em>, clé <code>lettres_progress_v1</code>). Ils ne sont jamais envoyés à un serveur et l'éditeur n'y a pas accès. Tu peux les sauvegarder dans un fichier, les restaurer ou les effacer à tout moment dans les Réglages, ou en effaçant les données du site dans ton navigateur.</li>`,
      `    <li><strong>Mesure d'audience</strong> avec <a href="https://www.goatcounter.com" rel="noopener">GoatCounter</a>, pour savoir quelles pages sont utiles (intérêt légitime, article 6.1.f du RGPD) : sans cookie, sans identifiant de suivi et sans profilage. Pour ne pas compter deux fois la même visite, GoatCounter garde en mémoire l'adresse IP et le type de navigateur pendant 8 heures au plus ; ils ne sont pas écrits dans sa base de données. Seules des statistiques globales sont conservées (pages consultées, provenance, navigateur et système, pays déduit de l'adresse IP, largeur d'écran), sur des serveurs situés en Finlande et en Allemagne, et elles ne sont partagées avec aucun tiers. Tes réponses, tes fautes et ta progression n'en font pas partie. Tu peux refuser cette mesure (voir ci-dessous).</li>`,
      `    <li><strong>Journaux techniques de l'hébergeur :</strong> comme tout serveur web, GitHub peut enregistrer temporairement l'adresse IP des visiteurs pour la sécurité et le bon fonctionnement du service, selon sa <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">politique de confidentialité</a> (traitement possible aux États-Unis).</li>`,
      `    ${li('Si tu écris à l\'adresse de contact, ton message et ton adresse ne servent qu\'à te répondre et ne sont transmis à personne.')}</ul>`,
      `    <p>Tu disposes des droits d'accès, de rectification, d'effacement, d'opposition et de limitation prévus par le RGPD : écris à <a href="mailto:delaporte@etabli-des-maths.fr">delaporte@etabli-des-maths.fr</a>. En cas de difficulté, tu peux saisir la <a href="https://www.cnil.fr" rel="noopener">CNIL</a>.</p>`,
      `    <h3>Refuser la mesure d'audience</h3>`,
      p('Ce bouton enregistre ton choix dans ce navigateur, sur cet appareil : tes prochaines visites ne seront plus comptées. Le même bouton permet de revenir sur ce choix. Si tu effaces les données du site dans ton navigateur, le choix est effacé aussi.'),
      `    <p><button type="button" class="btn" id="refus-mesure" aria-describedby="refus-mesure-etat">Ne plus être compté sur cet appareil</button></p>`,
      `    <p class="small muted" id="refus-mesure-etat" role="status"></p>`,
      `    <h3>Si tu es élève</h3>`,
      p('Tu n\'as pas de compte à créer et on ne te demande jamais ton nom. Tes trophées et tes cartes restent sur ton appareil : ils ne sont envoyés à personne. Le site compte seulement les visites et les pages lues, sans savoir qui tu es. Si tu as une question, parles-en à un adulte de confiance.')),
    s('4. Cookies et hors ligne',
      p('Ce site ne dépose aucun cookie : c\'est pourquoi aucun bandeau de consentement n\'est présenté. Il peut être installé sur l\'appareil pour fonctionner sans connexion ; les fichiers alors mis en cache servent uniquement à afficher le site. L\'audio des dictées est téléchargé au moment de la dictée, sans être conservé.')),
    s('5. Contenus et crédits',
      p('Les phrases d\'exercices, les cartes astuces, les dictées, les fiches de lecture et les biographies sont des contenus originaux, conçus par Loïc Delaporte.'),
      `    <ul>${li('Illustrations : créées avec l\'aide d\'un outil d\'intelligence artificielle.')}${li('Couvertures anciennes et portraits d\'auteurs : œuvres du domaine public venues de Wikimedia Commons, créditées sur chaque page.')}${li('Voix des dictées Jessica et Pierre : jeu de données UPMC (licence CC BY-SA 4.0), synthèse vocale Piper (Open Home Foundation).')}${li('Polices sous licence libre SIL OFL 1.1 : Fraunces (Undercase Type), Inter (Rasmus Andersson), OpenDyslexic (Abbie Gonzalez).')}</ul>`,
      `    <p>Une erreur dans une phrase, une dictée ou une fiche ? Merci de la signaler à <a href="mailto:delaporte@etabli-des-maths.fr?subject=L'%C3%89tabli%20des%20Lettres%20%3A%20signalement">delaporte@etabli-des-maths.fr</a>, avec si possible une capture d'écran. Les liens vers des sites extérieurs sont donnés à titre d'information ; l'éditeur n'est pas responsable de leur contenu.</p>`),
    s('6. Accessibilité',
      p('L\'accessibilité est une démarche volontaire qui vise les règles des WCAG 2.1 (niveau AA) : navigation au clavier, focus visible, annonce du résultat aux lecteurs d\'écran, thème sombre, police adaptée à la dyslexie. Cette page n\'est pas une déclaration de conformité : le site n\'a pas fait l\'objet d\'un audit officiel.'),
      `    <p>Une difficulté d'accès ? Écris à <a href="mailto:delaporte@etabli-des-maths.fr?subject=Accessibilit%C3%A9">delaporte@etabli-des-maths.fr</a> : une solution te sera proposée.</p>`),
    `    <p class="small muted mt">Dernière mise à jour : 30 décembre 2026.</p>`
  ];
  return page({ up: '', url: 'mentions-legales.html', title: `Mentions légales et données personnelles · ${NOM}`,
    description: `Mentions légales de ${NOM} : éditeur, hébergeur, données (ni compte, ni cookie), crédits et accessibilité.`,
    h1: 'Mentions légales et données personnelles', body: body.join('\n') });
}

function page404() {
  // <base href="/"> : la page peut être servie à n'importe quelle profondeur
  return page({ up: '', url: '404.html', title: `Page introuvable · ${NOM}`, description: 'Cette page n\'existe pas ou a changé d\'adresse.',
    h1: 'Page introuvable', noindex: true,
    body: [p('Cette page n\'existe pas, ou elle a changé d\'adresse.'), '    <p class="row"><a class="btn primary" href="/">Aller à l\'accueil</a> <a class="btn" href="/livres/">Voir la librairie</a></p>'].join('\n') })
    .replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="/">');
}

// ------------------------------------------------------------------------------------------------
const files = new Map();
files.set('livres/index.html', livresIndex());
LIVRES.forEach(b => files.set(`livres/${b.id}/index.html`, livrePage(b)));
Object.keys(B.auteurs).forEach(id => files.set(`auteurs/${id}/index.html`, auteurPage(id)));
files.set('regles/index.html', reglesIndex());
REGLES.forEach(id => files.set(`regles/${id}/index.html`, reglePage(id)));
files.set('exercices/index.html', exercicesIndex());
files.set('dictees/index.html', dicteesIndex());
files.set('mentions-legales.html', mentions());
files.set('404.html', page404());
const urls = ['', 'exercices/', 'dictees/', 'regles/', ...REGLES.map(id => `regles/${id}/`), 'livres/', ...LIVRES.map(b => `livres/${b.id}/`), ...Object.keys(B.auteurs).map(id => `auteurs/${id}/`), 'mentions-legales.html'];
files.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
files.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// Pages générées en trop (livre, auteur ou règle retirés)
const stale = [];
for (const dir of ['livres', 'auteurs', 'regles']) {
  const abs = path.join(ROOT, dir);
  if (!fs.existsSync(abs)) continue;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.isDirectory() && !files.has(`${dir}/${e.name}/index.html`)) stale.push(`${dir}/${e.name}`);
  }
}

let bad = 0;
for (const [rel, text] of files) {
  const abs = path.join(ROOT, rel);
  const cur = fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
  if (cur === text) continue;
  bad++;
  if (CHECK) { if (bad <= 5) console.log(`  à régénérer : ${rel}`); continue; }
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text);
}
if (CHECK) {
  if (bad || stale.length) {
    stale.forEach(s => console.log(`  page en trop : ${s}`));
    console.log(`✖ Pages statiques : ${bad + stale.length} à mettre à jour. Lancer : node scripts/build_pages.js`);
    process.exit(1);
  }
  console.log(`✔ Pages statiques à jour (${files.size} fichiers).`);
} else {
  stale.forEach(s => fs.rmSync(path.join(ROOT, s), { recursive: true, force: true }));
  console.log(`✔ Pages statiques : ${bad} écrite(s), ${stale.length} retirée(s), ${files.size} en tout.`);
}
