#!/usr/bin/env node
/**
 * Pages statiques pour les moteurs de recherche et les liens partagés :
 *   livres/index.html, livres/<id>/index.html, auteurs/<id>/index.html,
 *   mentions-legales.html, 404.html, sitemap.xml, robots.txt.
 * L'application reste index.html (#/…) : chaque page statique y renvoie.
 *
 * Source : js/data/livres.js, js/data/fiches/*.js, js/data/auteurs/*.js (jamais modifier les pages à la main).
 * À relancer après une modification des livres, des fiches ou des auteurs, et après build_versions.js
 * (les pages reprennent les empreintes ?v= des feuilles de style d'index.html).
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
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; manifest-src 'self'">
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
        <a href="${up}livres/">Livres</a>
        <a href="${up}#/rayon/homophones">Exercices</a>
        <a href="${up}#/rayon/dictees">Dictées</a>
      </nav>
    </div>
  </header>
  <main class="wrap static-page" id="contenu" tabindex="-1">
    <h1 class="work-title">${typo(h1)}</h1>
${body}
  </main>
  <footer class="foot"><div class="wrap">${esc(NOM)}, site sœur de <a href="https://etabli-des-maths.fr/">L'Établi des Maths</a>. Gratuit, sans publicité, sans compte. <a href="${up}mentions-legales.html">Mentions légales</a></div></footer>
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
      `    <p><strong>L'éditeur ne demande et ne conserve aucune donnée personnelle.</strong> Ce site n'utilise ni compte, ni cookie, ni mesure d'audience, ni publicité : aucune donnée n'est envoyée à un tiers.</p>`,
      `    <ul>${li('Aucun compte : ni nom, ni adresse e-mail, ni mot de passe ne sont demandés.')}`,
      `    <li><strong>La progression reste sur ton appareil.</strong> Trophées, étoiles, cartes astuces, carnet, dictées, étagère de livres et réglages sont enregistrés dans le stockage local du navigateur (<em>localStorage</em>, clé <code>lettres_progress_v1</code>). Ils ne sont jamais envoyés à un serveur et l'éditeur n'y a pas accès. Tu peux les sauvegarder dans un fichier, les restaurer ou les effacer à tout moment dans les Réglages, ou en effaçant les données du site dans ton navigateur.</li>`,
      `    <li><strong>Journaux techniques de l'hébergeur :</strong> comme tout serveur web, GitHub peut enregistrer temporairement l'adresse IP des visiteurs pour la sécurité et le bon fonctionnement du service, selon sa <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">politique de confidentialité</a> (traitement possible aux États-Unis).</li>`,
      `    ${li('Si tu écris à l\'adresse de contact, ton message et ton adresse ne servent qu\'à te répondre et ne sont transmis à personne.')}</ul>`,
      `    <p>Tu disposes des droits d'accès, de rectification, d'effacement, d'opposition et de limitation prévus par le RGPD : écris à <a href="mailto:delaporte@etabli-des-maths.fr">delaporte@etabli-des-maths.fr</a>. En cas de difficulté, tu peux saisir la <a href="https://www.cnil.fr" rel="noopener">CNIL</a>.</p>`,
      `    <h3>Si tu es élève</h3>`,
      p('Tu n\'as pas de compte à créer et on ne te demande jamais ton nom. Tes trophées et tes cartes restent sur ton appareil : ils ne sont envoyés à personne. Si tu as une question, parles-en à un adulte de confiance.')),
    s('4. Cookies et hors ligne',
      p('Ce site ne dépose aucun cookie : c\'est pourquoi aucun bandeau de consentement n\'est présenté. Il peut être installé sur l\'appareil pour fonctionner sans connexion ; les fichiers alors mis en cache servent uniquement à afficher le site. L\'audio des dictées est téléchargé au moment de la dictée, sans être conservé.')),
    s('5. Contenus et crédits',
      p('Les phrases d\'exercices, les cartes astuces, les dictées, les fiches de lecture et les biographies sont des contenus originaux, conçus par Loïc Delaporte.'),
      `    <ul>${li('Illustrations : créées avec l\'aide d\'un outil d\'intelligence artificielle.')}${li('Couvertures anciennes et portraits d\'auteurs : œuvres du domaine public venues de Wikimedia Commons, créditées sur chaque page.')}${li('Voix des dictées Jessica et Pierre : jeu de données UPMC (licence CC BY-SA 4.0), synthèse vocale Piper (Open Home Foundation).')}${li('Polices sous licence libre SIL OFL 1.1 : Fraunces (Undercase Type), Inter (Rasmus Andersson), OpenDyslexic (Abbie Gonzalez).')}</ul>`,
      `    <p>Une erreur dans une phrase, une dictée ou une fiche ? Merci de la signaler à <a href="mailto:delaporte@etabli-des-maths.fr?subject=L'%C3%89tabli%20des%20Lettres%20%3A%20signalement">delaporte@etabli-des-maths.fr</a>, avec si possible une capture d'écran. Les liens vers des sites extérieurs sont donnés à titre d'information ; l'éditeur n'est pas responsable de leur contenu.</p>`),
    s('6. Accessibilité',
      p('L\'accessibilité est une démarche volontaire qui vise les règles des WCAG 2.1 (niveau AA) : navigation au clavier, focus visible, annonce du résultat aux lecteurs d\'écran, thème sombre, police adaptée à la dyslexie. Cette page n\'est pas une déclaration de conformité : le site n\'a pas fait l\'objet d\'un audit officiel.'),
      `    <p>Une difficulté d'accès ? Écris à <a href="mailto:delaporte@etabli-des-maths.fr?subject=Accessibilit%C3%A9">delaporte@etabli-des-maths.fr</a> : une solution te sera proposée.</p>`),
    `    <p class="small muted mt">Dernière mise à jour : 14 décembre 2026.</p>`
  ];
  return page({ up: '', url: 'mentions-legales.html', title: `Mentions légales et données personnelles · ${NOM}`,
    description: `Mentions légales de ${NOM} : éditeur, hébergeur, données (aucune ne quitte l'appareil), crédits et accessibilité.`,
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
files.set('mentions-legales.html', mentions());
files.set('404.html', page404());
const urls = ['', 'livres/', ...LIVRES.map(b => `livres/${b.id}/`), ...Object.keys(B.auteurs).map(id => `auteurs/${id}/`), 'mentions-legales.html'];
files.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
files.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// Pages générées en trop (livre ou auteur retiré)
const stale = [];
for (const dir of ['livres', 'auteurs']) {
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
