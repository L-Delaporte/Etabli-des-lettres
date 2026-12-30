#!/usr/bin/env node
/**
 * Mesure d'audience (js/visites.js) : ce qui est envoyé, et surtout ce qui ne doit pas l'être.
 * Le script tourne dans une page simulée, avec une horloge et un réseau factices : rien ne part.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT } = require('./load');

const code = fs.readFileSync(path.join(ROOT, 'js', 'visites.js'), 'utf8');
let n = 0;
const errors = [];
const egal = (a, b, msg) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) errors.push(`${msg} : ${JSON.stringify(a)} au lieu de ${JSON.stringify(b)}`); };

/** Page simulée ; aller(hash) change d'écran, attendre() laisse passer le délai. */
function page({ url, app = true, canonical = true, referrer = '', refus = false, webdriver = false, visible = true, bouton = false, stockage = true }) {
  const u = new URL(url), store = new Map(refus ? [['lettres_sans_mesure', '1']] : []), ecoute = {}, envois = [];
  let timer = null;
  const el = () => ({ textContent: '', disabled: false, addEventListener(t, f) { this.clic = f; } });
  const els = { app: app ? el() : null, 'refus-mesure': bouton ? el() : null, 'refus-mesure-etat': bouton ? el() : null };
  const on = (t, f) => { (ecoute[t] = ecoute[t] || []).push(f); };
  const location = { hostname: u.hostname, pathname: u.pathname, search: u.search, hash: u.hash };
  const document = { title: 'Titre', referrer, visibilityState: visible ? 'visible' : 'hidden', addEventListener: on,
    getElementById: id => els[id] || null, querySelector: s => (/canonical/.test(s) && canonical ? {} : null) };
  const ctx = { document, location, navigator: { webdriver }, screen: { width: 390 }, URL, URLSearchParams, Math, encodeURIComponent,
    setTimeout: f => { timer = f; return 1; }, clearTimeout: () => { timer = null; },
    fetch: (adresse, o) => { envois.push({ adresse: new URL(adresse), o }); return Promise.resolve(); } };
  Object.defineProperty(ctx, 'localStorage', { get() {
    if (!stockage) throw new Error('bloqué');
    return { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
  } });
  ctx.window = { addEventListener: on };
  vm.runInNewContext(code, ctx);
  const attendre = () => { const f = timer; timer = null; if (f) f(); };
  return { envois, els, store, attendre,
    aller: h => { location.hash = h; (ecoute.hashchange || []).forEach(f => f()); },
    montrer: () => { document.visibilityState = 'visible'; (ecoute.visibilitychange || []).forEach(f => f()); },
    chemins: () => envois.map(e => e.adresse.searchParams.get('p')) };
}
const S = 'https://etabli-des-lettres.fr';
const premier = o => { const g = page(o); g.attendre(); return g; };

// Application : chaque écran, une seule fois ; une redirection ne compte pas
{
  const g = premier({ url: `${S}/` });
  g.aller('#/livre/alice'); g.attendre();
  g.aller('#/livre/alice'); g.attendre();
  g.aller('#/terre/homo-2'); g.aller('#/rayon/homophones'); g.attendre();
  g.aller('#/entrainement/homo.et-est'); g.attendre();
  egal(g.chemins(), ['/', '/#/livre/alice', '/#/rayon/homophones', '/#/entrainement/homo.et-est'], 'écrans de l\'application');
  egal([g.envois[0].adresse.origin + g.envois[0].adresse.pathname, g.envois[0].o.credentials], ['https://etabli-des-lettres.goatcounter.com/count', 'omit'], 'adresse du compteur, sans cookie');
}
// Vie privée : ni lacune de l'élève, ni mot tapé, ni paramètre de la page d'où l'on vient
{
  const g = premier({ url: `${S}/?src=affiche&nom=Paul#/quete/homo.et-est`, referrer: 'https://exemple.fr/page?q=secret' });
  const q = g.envois[0].adresse.searchParams;
  egal([q.get('p'), q.get('t'), q.get('r'), q.get('q')], ['/#/quete', null, 'https://exemple.fr/page', '?src=affiche'], 'données envoyées');
  g.aller('#/livres/mon%20nom'); g.attendre(); g.aller('#/inconnu/Paul'); g.attendre();
  egal(g.chemins().slice(1), ['/#/livres', '/'], 'adresses inattendues');
  egal(g.envois[1].adresse.searchParams.get('r'), null, 'provenance envoyée une seule fois');
  egal(g.envois.every(e => [...e.adresse.searchParams.keys()].every(k => 'p t s r q rnd'.split(' ').includes(k))), true, 'paramètres envoyés');
}
egal(premier({ url: `${S}/#/livres`, referrer: `${S}/livres/` }).envois[0].adresse.searchParams.get('r'), null, 'provenance interne');
// Pages statiques
egal(premier({ url: `${S}/livres/alice/`, app: false }).chemins(), ['/livres/alice/'], 'page statique');
egal(premier({ url: `${S}/regles/index.html`, app: false }).chemins(), ['/regles/'], 'index.html');
egal(premier({ url: `${S}/nimporte/quoi`, app: false, canonical: false }).chemins(), ['/404'], 'page introuvable');
// Rien n'est envoyé : aperçu local, navigateur piloté, refus ; un onglet caché attend d'être affiché
egal(premier({ url: 'http://127.0.0.1:8765/' }).envois.length, 0, 'aperçu local');
egal(premier({ url: `${S}/`, webdriver: true }).envois.length, 0, 'navigateur piloté');
egal(premier({ url: `${S}/`, refus: true }).envois.length, 0, 'refus');
{
  const g = premier({ url: `${S}/`, visible: false });
  egal(g.envois.length, 0, 'onglet caché');
  g.montrer(); g.attendre(); g.montrer(); g.attendre();
  egal(g.chemins(), ['/'], 'onglet affiché ensuite');
}
// Bouton de refus
{
  const g = page({ url: `${S}/mentions-legales.html`, app: false, bouton: true }), b = g.els['refus-mesure'];
  b.clic(); g.attendre();
  egal([g.store.get('lettres_sans_mesure'), g.envois.length, /de nouveau/.test(b.textContent)], ['1', 0, true], 'refus par le bouton');
  b.clic();
  egal([g.store.size, /Ne plus/.test(b.textContent)], [0, true], 'retour sur le refus');
  egal(page({ url: `${S}/mentions-legales.html`, app: false, bouton: true, stockage: false }).els['refus-mesure'].disabled, true, 'stockage bloqué');
}

// Chaque écran du routage est connu du compteur ; chaque page le charge et l'autorise
const app = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
const route = app.slice(app.indexOf('  function route() {'), app.indexOf("document.getElementById('themeBtn')"));
const ecrans = new Set([...route.matchAll(/name === '([a-z]+)'/g)].map(m => m[1]));
egal(ecrans.size > 10, true, 'écrans trouvés dans route()');
ecrans.forEach(x => egal(premier({ url: `${S}/#/${x}` }).chemins(), [`/#/${x}`], `écran #/${x} à ajouter dans js/visites.js`));
for (const rel of ['index.html', '404.html', 'mentions-legales.html', 'livres/index.html', 'livres/alice/index.html', 'regles/index.html', 'dictees/index.html', 'exercices/index.html']) {
  const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  egal([/<script src="[./]*js\/visites\.js\?v=\w+"><\/script>/.test(html), /connect-src 'self' https:\/\/etabli-des-lettres\.goatcounter\.com;/.test(html)], [true, true], rel);
}

if (errors.length) { console.error(`✖ ${errors.length} erreur(s) :\n  ${errors.join('\n  ')}`); process.exit(1); }
console.log(`✔ Mesure d'audience : ${n} vérifications.`);
