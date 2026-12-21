#!/usr/bin/env node
/**
 * Test de bout en bout dans un navigateur Chromium headless (protocole DevTools, sans dépendance),
 * porté de scripts/tests/e2e_brave.js du site de maths.
 *   CHROME_BIN="…/brave.exe" node scripts/tests/e2e.js
 * Parcours : premier lancement (centres d'intérêt), terre jouée jusqu'à une étoile, erreur → carte astuce
 * et carnet, saisie libre stricte, quête de remédiation, réglages (export), service worker, mobile, sombre.
 * Attendu : 0 erreur JavaScript, 0 violation de la Content-Security-Policy. Captures dans e2e_shots/.
 */
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const http = require('http');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT = path.join(__dirname, 'e2e_shots');
fs.mkdirSync(OUT, { recursive: true });
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'e2e-lettres-'));
const PORT = 9300 + Math.floor(Math.random() * 500);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' };

const bin = [process.env.CHROME_BIN].find(b => b && fs.existsSync(b));
if (!bin) { console.error('Définir CHROME_BIN (chemin de Brave ou Chromium).'); process.exit(2); }

/** Sert le dépôt sous /Etabli-des-lettres/, comme l'adresse GitHub Pages par défaut. */
const PREFIX = '/Etabli-des-lettres';
function serve() {
  const server = http.createServer((req, res) => {
    try {
      let { pathname } = new URL(req.url, 'http://127.0.0.1');
      if (!pathname.startsWith(PREFIX + '/')) throw new Error('hors du site');
      pathname = decodeURIComponent(pathname.slice(PREFIX.length));
      let file = path.join(ROOT, pathname);
      if (file !== ROOT && !file.startsWith(ROOT + path.sep)) throw new Error('hors du dépôt');
      if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(fs.readFileSync(file));
    } catch (e) { res.writeHead(404); res.end('Introuvable'); }
  });
  return new Promise(r => server.listen(0, '127.0.0.1', () => r(server)));
}

const browser = spawn(bin, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  ...(process.env.CI ? ['--no-sandbox'] : []), '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--window-size=1280,860', 'about:blank'], { stdio: 'ignore' });

let ws, msgId = 0;
const pending = new Map();
const errors = [];
const csp = [];
const send = (method, params = {}) => { const id = ++msgId; ws.send(JSON.stringify({ id, method, params })); return new Promise(res => pending.set(id, res)); };
async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(`${expr.slice(0, 70)} → ${(r.exceptionDetails.exception || {}).description}`);
  return r.result.value;
}
async function waitFor(expr, timeout = 6000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeout) { try { if (await ev(expr)) return true; } catch (e) { /* encore */ } await sleep(120); }
  throw new Error('Délai dépassé : ' + expr);
}
async function shot(name, w = 1280, h = 860, mobile = false) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await sleep(350);
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64'));
}
const results = [];
async function step(label, fn) {
  try { results.push(['✔', label, (await fn()) || '']); } catch (e) { results.push(['✖', label, e.message]); }
}
const answer = good => `(() => { const it = LettresEngine.state.item;
  if (it.kind === 'mcq') { const t = ${good} ? it.options.find(o => o.ok).t : it.options.find(o => !o.ok).t;
    [...document.querySelectorAll('.choice')].find(b => b.textContent === t).click(); }
  else { const i = document.querySelector('.answer-input input'); i.value = ${good} ? it.answer : 'xyz';
    document.querySelector('.answer-input button').click(); }
  return true; })()`;
const nextQ = `document.querySelector('.ex-actions .btn').click(), true`;

(async () => {
  const server = await serve();
  // E2E_URL=https://… : même parcours sur le site en ligne
  const BASE = process.env.E2E_URL || `http://127.0.0.1:${server.address().port}${PREFIX}/`;
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(400);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find(t => t.type === 'page'); } catch (e) { /* attente */ }
  }
  if (!target) { console.error('Le navigateur ne répond pas.'); browser.kill(); process.exit(2); }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result || {}); pending.delete(m.id); }
    if (m.method === 'Runtime.bindingCalled' && m.params.name === '__csp') csp.push(m.params.payload);
    if (m.method === 'Runtime.exceptionThrown') errors.push('EXCEPTION ' + (m.params.exceptionDetails.exception || {}).description);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error ' + m.params.args.map(a => a.value || a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  });
  await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable');
  await send('Runtime.addBinding', { name: '__csp' });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `document.addEventListener('securitypolicyviolation', e => { try { window.__csp((e.effectiveDirective || e.violatedDirective) + ' bloque ' + (e.blockedURI || '(inline)') + ' ' + e.sourceFile + ':' + e.lineNumber); } catch (_) {} }, true);` });
  await send('Page.navigate', { url: BASE });
  await waitFor('document.readyState === "complete" && !!window.LettresEngine');

  await step('Premier lancement : choix des centres d\'intérêt', async () => {
    await waitFor('!!document.querySelector(".overlay [data-interest]")');
    await shot('01-bienvenue');
    if (!(await ev('document.querySelector(".overlay .btn.primary").disabled'))) throw new Error('le bouton devrait attendre un choix');
    await ev(`document.querySelector('[data-interest=espace]').click(); document.querySelector('[data-interest=animaux]').click(); document.querySelector('.overlay .btn.primary').click(); true`);
    const d = await ev('LettresStorage.load().user');
    if (!d.onboarded || d.interests.join() !== 'espace,animaux') throw new Error(JSON.stringify(d));
    await shot('02-accueil');
  });

  await step('Terre : 6 bonnes réponses donnent une étoile et des trophées', async () => {
    await ev(`location.hash = '#/terre/homo-1'`);
    // Première visite : le test express est proposé ; on choisit de commencer au début
    await waitFor('!!document.querySelector("a[href=\\"#/test/homo-1\\"]")');
    await shot('02b-porte-terre');
    await ev(`[...document.querySelectorAll('.card .btn')].find(b => /début/.test(b.textContent)).click(), true`);
    await waitFor('!!document.querySelector(".choice")');
    if ((await ev('document.querySelectorAll(".choice").length')) !== 4) throw new Error('4 choix attendus');
    for (let i = 0; i < 6; i++) { await ev(answer(true)); await waitFor('!!document.querySelector(".ex-actions .btn")'); if (i < 5) await ev(nextQ); }
    const st = await ev(`LettresEngine.terreStatus('homo-1')`);
    const tr = await ev('LettresStorage.load().user.trophies');
    if (st.stars !== 1) throw new Error('étoiles : ' + st.stars);
    if (!/🏆 93/.test(await ev('document.getElementById("hdrTrophies").textContent'))) throw new Error('en-tête non mis à jour');
    // Même après une bonne réponse, le rappel de la règle explique pourquoi
    const recall = await ev('(document.querySelector(".ex-result .recall") || {}).textContent || ""');
    if (!/^C'est bien «[ \u202F]/.test(recall)) throw new Error('rappel de la règle absent après une bonne réponse');
    return `${tr} trophées`;
  });

  await step('Erreur : carte astuce appliquée à la phrase, carnet', async () => {
    await ev(nextQ);
    await waitFor('!!document.querySelector(".choice")');
    await ev(answer(false));
    await waitFor('!!document.querySelector(".tip .demo")');
    const demo = await ev('document.querySelector(".tip .demo").textContent');
    const s = await ev('LettresStorage.load()');
    if (!Object.keys(s.gaps).length) throw new Error('carnet vide');
    await shot('03-astuce');
    return demo.slice(0, 60);
  });

  await step('Saisie libre stricte : « a » refusé pour « à » (pas un simple accent), différence affichée', async () => {
    await ev(`location.hash = '#/carnet'`); await sleep(100);
    await ev(`(() => { LettresEngine.startTerre('homo-1'); LettresEngine.state.item = Object.assign({}, LettresEngine.bankOf('homo-1').find(x => x.id === 'h1-417'));
      location.hash = '#/terre/homo-1'; return true; })()`);
    await waitFor('!!document.querySelector(".answer-input input")');
    await ev(`document.querySelector('.answer-input input').value = 'a'; document.querySelector('.answer-input button').click(); true`);
    await waitFor('!!document.querySelector(".feedback.ko")');
    const fb = await ev('document.querySelector(".feedback.ko").textContent');
    // a / à : deux mots différents, pas une étourderie d'accent
    if (/accent/.test(fb) || !/il fallait écrire/.test(fb)) throw new Error(fb);
    if (!(await ev('!!document.querySelector(".diff")'))) throw new Error('différence non affichée');
    if (!(await ev('document.querySelector(".ex-actions .btn").disabled'))) throw new Error('après une erreur, « Phrase suivante » attend un instant');
    await shot('04-saisie');
    return fb.slice(0, 60);
  });

  await step('Quête de remédiation : ouverture et réussite', async () => {
    await ev(`location.hash = '#/quete/homo.a-a'`); await sleep(200);
    if ((await ev('location.hash')) !== '#/carnet') throw new Error('une quête non ouverte ne doit pas démarrer par son adresse');
    await ev(`LettresStorage.update(d => { d.gaps['homo.et-est'] = { n: 5, days: ['2026-11-28'], last: 0 }; return d; }), true`);
    await ev(`LettresApp.route(), true`); // l'ancre est déjà #/carnet : on redessine le carnet
    await waitFor('!!document.querySelector("a[href=\\"#/quete/homo.et-est\\"]")');
    await shot('05-carnet');
    await ev(`document.querySelector('a[href="#/quete/homo.et-est"]').click(), true`);
    await waitFor('LettresEngine.state && LettresEngine.state.mode === "quest" && !!document.querySelector(".choice, .answer-input")');
    for (let i = 0; i < 6; i++) {
      await ev(answer(true));
      await waitFor('!!document.querySelector(".ex-actions .btn")');
      if (i === 0) {
        // Quitter la quête au milieu puis y revenir : la question suivante doit être jouable
        await ev(`location.hash = '#/carnet'`); await sleep(150);
        await ev(`location.hash = '#/quete/homo.et-est'`);
        await waitFor('LettresEngine.state.results.length === 1 && !LettresEngine.state.answered && !!document.querySelector(".choice:not([disabled]), .answer-input input:not([disabled])")');
        continue;
      }
      await ev(nextQ);
      await sleep(80);
    }
    await waitFor('/Lacune effacée/.test(document.querySelector(".overlay") ? document.querySelector(".overlay").textContent : "")');
    if (await ev(`!!LettresStorage.load().gaps['homo.et-est']`)) throw new Error('lacune toujours présente');
    await ev(`document.querySelector('.overlay .btn.primary').click(), true`);
  });

  await step('Carnet : un clic sur une ligne lance l\'entraînement', async () => {
    await ev(`LettresStorage.update(d => { d.gaps['homo.son-sont'] = { n: 1, days: ['2026-11-28'], last: 0 }; return d; }), true`);
    await ev(`location.hash = '#/carnet'`); await sleep(100);
    await ev(`LettresApp.route(), true`); // l'ancre est peut-être déjà #/carnet : on redessine
    await waitFor('!!document.querySelector("a.gap[href=\\"#/entrainement/homo.son-sont\\"]")');
    await ev(`document.querySelector('a.gap[href="#/entrainement/homo.son-sont"]').click(), true`);
    await waitFor('LettresEngine.state && LettresEngine.state.mode === "quest" && LettresEngine.state.practice && !!document.querySelector(".choice, .answer-input")');
    for (let i = 0; i < 6; i++) {
      await ev(answer(true));
      await waitFor('!!document.querySelector(".ex-actions .btn")');
      await ev(nextQ);
      await sleep(80);
    }
    await waitFor('/Point travaillé/.test(document.querySelector(".overlay") ? document.querySelector(".overlay").textContent : "")');
    if (await ev(`!!LettresStorage.load().gaps['homo.son-sont']`)) throw new Error('ligne toujours présente');
    await ev(`document.querySelector('.overlay .btn.primary').click(), true`);
  });

  await step('Consigne au-dessus de la phrase, crochets affichés, fenêtre fermée par le bouton Retour', async () => {
    const play = (terre, find) => ev(`(async () => { await LettresBank.loadFiles(LettresEngine.missingFor(['${terre}'])); LettresEngine.startTerre('${terre}');
      LettresEngine.state.item = Object.assign({}, LettresEngine.bankOf('${terre}').find(${find})); location.hash = '#/terre/${terre}'; LettresApp.route(); return true; })()`);
    await ev(`LettresStorage.update(d => { d.routes.conjugaison = 20000; d.routes.grammaire = 20000; ['conj-8', 'gram-6'].forEach(t => { d.terres[t] = Object.assign(LettresStorage.emptyTerre(), { placed: true, attempts: 1 }); }); return d; }), true`);
    await play('conj-8', "x => x.kind === 'input'");
    await waitFor('/passé simple/.test((document.querySelector(".consigne") || {}).textContent || "")');
    await play('gram-6', "x => /crochets/.test(x.prompt)");
    await waitFor('/^\\[.+\\]$/.test((document.querySelector(".sentence mark") || {}).textContent || "")');
    await ev(`location.hash = '#/astuces'`); await sleep(150);
    await ev(`LettresStorage.update(d => { d.terres['homo-1'] = Object.assign(LettresStorage.emptyTerre(), d.terres['homo-1'], { chestOpened: true, validatedTiers: [1, 2, 3, 4] }); return d; }), true`);
    await ev(`location.hash = '#/rayon/homophones'`);
    await waitFor('!!document.querySelector(".tc-chest")');
    await ev(`document.querySelector('.tc-chest').click(), true`);
    await waitFor('!!document.querySelector(".overlay")');
    await ev('history.back(), true');
    await waitFor('!document.querySelector(".overlay") && location.hash === "#/astuces"');
    await ev(`LettresStorage.update(d => { delete d.terres['homo-1'].chestOpened; d.terres['homo-1'].validatedTiers = [1]; return d; }), true`);
  });

  await step('Réglages, astuces, route', async () => {
    for (const r of ['#/reglages', '#/astuces', '#/rayon/homophones', '#/']) { await ev(`location.hash = '${r}'`); await sleep(150); }
    await shot('06-route-accueil');
    const exp = await ev('JSON.parse(LettresStorage.exportJson()).app');
    if (exp !== 'etabli-des-lettres') throw new Error('export');
  });

  await step('Chargement à la demande : seuls les fichiers des thèmes choisis', async () => {
    const r = await ev(`(() => { const th = LettresStorage.load().user.interests; const got = Object.keys(LettresBank._loaded);
      const bad = got.filter(src => !th.includes((LETTRES_FILES.find(f => f.src === src) || {}).theme));
      return { n: got.length, total: LETTRES_FILES.length, bad }; })()`);
    if (!r.n || r.bad.length || r.n >= r.total) throw new Error(JSON.stringify(r));
    return `${r.n} fichier(s) sur ${r.total}`;
  });

  await step('Dictée : salle d\'écoute, audio sans cache, copie corrigée, trophées et carnet', async () => {
    // La salle 2 accueille les dictées courtes : on lui donne les trophées qui l'ouvrent
    await ev(`LettresStorage.update(d => { d.routes.dictees = Math.max(d.routes.dictees || 0, 150); return d; }), true`);
    await ev(`location.hash = '#/rayon/dictees'`);
    await waitFor('!!document.querySelector("a.tc-link[href=\\"#/salle/dic-2\\"]")');
    await ev(`location.hash = '#/salle/dic-2'`);
    await waitFor('document.querySelectorAll("a.dictee-card").length > 0');
    const off = await ev(`(() => { const th = LettresStorage.load().user.interests; return [...document.querySelectorAll('a.dictee-card')].filter(a => !th.includes(LettresEngine.findDictee(a.getAttribute('href').split('/').pop()).theme)).length; })()`);
    if (off) throw new Error(`${off} dictée(s) hors des thèmes choisis`);
    const id = await ev(`document.querySelector('a.dictee-card').getAttribute('href').split('/').pop()`);
    if (await ev(`!!LettresEngine.findDictee('${id}').text`)) throw new Error('le texte de la dictée ne devrait pas être chargé d\'avance');
    await ev(`location.hash = '#/dictee/${id}'`);
    await waitFor('!!document.querySelector("textarea.dx-copy")');
    const audio = await ev(`fetch('audio/${id}/jessica-1.mp3').then(r => r.ok && r.headers.get('content-type'))`);
    if (!audio || !/audio|mpeg/.test(audio)) throw new Error('audio du premier groupe introuvable : ' + audio);
    // Changer de voix s'entend tout de suite
    await ev(`(() => { const p = HTMLMediaElement.prototype, o = p.play; p.play = function () { window.__media = this; return o.call(this).catch(e => { if (e.name !== 'NotAllowedError') throw e; }); };
      if (window.speechSynthesis) { const sp = speechSynthesis.speak.bind(speechSynthesis); speechSynthesis.speak = u => { window.__secours = true; sp(u); }; } return true; })()`);
    await ev(`(() => { window.__urls = []; const f = window.fetch; window.fetch = (u, o) => { window.__urls.push(String(u)); return f(u, o); }; return true; })()`);
    await ev(`[...document.querySelectorAll('.dx-nav button')].pop().click(), true`);
    await ev(`[...document.querySelectorAll('.dx-settings .chip-toggle')].find(b => b.textContent === 'Pierre').click(), true`);
    await waitFor(`window.__urls.some(u => /pierre-1\\.mp3/.test(u))`);
    // L'enregistrement est vraiment chargé par le lecteur (une règle media-src trop stricte le remplaçait par la voix du navigateur)
    await waitFor('window.__media && window.__media.readyState >= 2 && !window.__media.error && /^blob:/.test(window.__media.currentSrc)');
    if (await ev('window.__secours')) throw new Error('voix du navigateur utilisée à la place du fichier enregistré');
    const before = await ev('LettresStorage.load().user.trophies');
    // Copie avec une confusion et / est (si le texte en contient) et un accent oublié
    await ev(`(() => { const p = LettresDictee.parse(LettresEngine.findDictee('${id}').text).plain;
      document.querySelector('textarea.dx-copy').value = p.replace(/\\bet\\b/, 'est').replace('é', 'e');
      document.querySelector('.dictee .ex-actions .btn').click(); return true; })()`);
    await waitFor('!!document.querySelector(".dx-score")');
    const r = await ev(`({ faults: document.querySelectorAll('.dw.err').length, score: LettresStorage.load().dictees['${id}'], tr: LettresStorage.load().user.trophies })`);
    if (!r.faults || !r.score || r.score.best >= 100 || r.tr <= before) throw new Error('correction : ' + JSON.stringify(r));
    await shot('06b-dictee-correction');
    // L'audio n'est gardé ni par le service worker ni en mémoire une fois la dictée corrigée
    const kept = await ev(`caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys())))).then(all => all.flat().filter(r => /\\/audio\\//.test(r.url)).length)`);
    if (kept) throw new Error(`${kept} fichier(s) audio gardés en cache`);
  });

  await step('Test express : 12 phrases justes donnent les 4 étoiles d\'office', async () => {
    await ev(`(() => { const d = LettresStorage.load(); delete d.terres['homo-1']; LettresStorage.save(d); LettresEngine.state = null; location.hash = '#/test/homo-1'; return true; })()`);
    await waitFor('LettresEngine.state && LettresEngine.state.mode === "placement" && !!document.querySelector(".choice, .answer-input input")');
    for (let i = 0; i < 12; i++) {
      await ev(answer(true));
      await waitFor('!!document.querySelector(".ex-actions .btn")');
      await ev(nextQ);
      await sleep(60);
    }
    await waitFor('/étoiles d\'office/.test(document.querySelector(".overlay") ? document.querySelector(".overlay").textContent : "")');
    if ((await ev(`LettresEngine.terreStatus('homo-1').stars`)) !== 4) throw new Error('4 étoiles attendues');
    await ev(`document.querySelector('.overlay .btn.primary').click(), true`);
    await sleep(200);
  });

  await step('Gardien : 10 phrases, coffre ouvert', async () => {
    await ev(`location.hash = '#/rayon/homophones'`);
    await waitFor('/gardien/.test(document.querySelector(".road").textContent)');
    await ev(`location.hash = '#/gardien/homo-1'`);
    await waitFor('LettresEngine.state && LettresEngine.state.mode === "gardien" && !!document.querySelector(".choice, .answer-input input")');
    await shot('08-gardien');
    for (let i = 0; i < 10; i++) {
      await ev(answer(true));
      await waitFor('!!document.querySelector(".ex-actions .btn")');
      await ev(nextQ);
      await sleep(60);
    }
    await waitFor('/coffre ouvert/.test(document.querySelector(".overlay") ? document.querySelector(".overlay").textContent : "")');
    if (!(await ev(`LettresStorage.load().terres['homo-1'].chestOpened`))) throw new Error('coffre fermé');
    await ev(`document.querySelector('.overlay .btn.primary').click(), true`);
    await sleep(200);
    await shot('09-route-conquise');
    // Le coffre ouvert de la route rouvre la fenêtre de la récompense, avec les cartes de la terre
    await waitFor('!!document.querySelector(".tc-chest")');
    await ev(`document.querySelector('.tc-chest').click(), true`);
    await waitFor('/Le coffre de la terre/.test(document.querySelector(".overlay") ? document.querySelector(".overlay").textContent : "") && !!document.querySelector(".overlay .chest-card")');
    await shot('10-coffre');
    await ev(`document.querySelector('.overlay .btn.primary').click(), true`);
  });

  await step('Polices auto-hébergées et OpenDyslexic', async () => {
    await ev(`location.hash = '#/reglages'`);
    await sleep(200);
    await ev('document.fonts.ready.then(() => true)');
    const fr = await ev(`document.fonts.load('600 20px Fraunces').then(f => f.length > 0)`);
    const it = await ev(`document.fonts.load('16px Inter').then(f => f.length > 0)`);
    await ev(`document.querySelector('[data-dys="1"]').click(), true`);
    const dys = await ev(`document.fonts.load('16px OpenDyslexic').then(f => f.length > 0) && getComputedStyle(document.body).fontFamily.includes('OpenDyslexic')`);
    await shot('10-dyslexie');
    await ev(`document.querySelector('[data-dys="0"]').click(), true`);
    if (!fr || !it || !dys) throw new Error(`Fraunces ${fr}, Inter ${it}, OpenDyslexic ${dys}`);
  });

  await step('Service worker sous le sous-chemin GitHub Pages', async () => {
    await waitFor('navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))', 8000);
    return await ev('navigator.serviceWorker.getRegistration().then(r => r.scope)');
  });

  await step('Librairie : catalogue, filtres, fiche, étagère, avis et quiz du lecteur', async () => {
    await ev(`location.hash = '#/livres'`);
    await waitFor('document.querySelectorAll(".book-list .book-tile").length >= 60');
    const all = await ev('document.querySelectorAll(".book-list .book-tile").length');
    const rows = await ev('document.querySelectorAll(".book-row").length');
    if (rows < 10) throw new Error('rangées : ' + rows);
    // Recherche : sans accents, par titre ou par auteur ; l'effacer rend les rangées
    const cherche = q => ev(`(() => { const i = document.querySelector('.lib-search'); i.value = ${JSON.stringify(q)}; i.dispatchEvent(new Event('input')); return [...document.querySelectorAll('.book-list .bt-t')].map(x => x.textContent); })()`);
    const verne = await cherche('jules verne'), ile = await cherche('ILE AU TRESOR'), rien = await cherche('zzzz');
    if (verne.length < 5 || ile[0] !== 'L\'Île au trésor' || rien.length) throw new Error('recherche : ' + JSON.stringify([verne.length, ile, rien]));
    await cherche('');
    if ((await ev('document.querySelectorAll(".book-row").length')) !== rows) throw new Error('recherche effacée : rangées absentes');
    // Une rangée défile avec sa flèche, et « Tout voir » ouvre la catégorie entière
    await ev(`document.querySelector('.book-row .row-nav.next:not([hidden])').click(), true`);
    await waitFor('[...document.querySelectorAll(".row-track")].some(t => t.scrollLeft > 20)');
    await ev(`location.hash = '#/livres/humour'`);
    await waitFor('document.querySelectorAll(".book-grid .book-tile").length === LETTRES_LIVRES.filter(b => b.genres.includes("humour")).length');
    await ev(`location.hash = '#/livres'`);
    await waitFor('!!document.querySelector(".book-row")');
    await ev(`[...document.querySelectorAll('.filter-row button')].find(b => /Théâtre/.test(b.textContent)).click(), true`); await sleep(100);
    const theatre = await ev('document.querySelectorAll(".book-list .book-tile").length');
    if (!(theatre >= 1 && theatre < all)) throw new Error(`filtre Théâtre : ${theatre} sur ${all}`);
    await ev(`[...document.querySelectorAll('.filter-row button')].find(b => /Théâtre/.test(b.textContent)).closest('.filter-row').querySelector('button').click(), true`);
    await ev(`[...document.querySelectorAll('.filter-row button')].find(b => /18 ans et plus/.test(b.textContent)).click(), true`); await sleep(100);
    const adultes = await ev(`[...document.querySelectorAll('.book-list .book-tile')].length`);
    if (!adultes || await ev(`[...document.querySelectorAll('.book-list .card-link')].some(a => LETTRES_LIVRES.find(b => '#/livre/' + b.id === a.getAttribute('href')).age < 18)`)) throw new Error('filtre 18 ans et plus : ' + adultes);
    await ev(`[...document.querySelectorAll('.filter-row button')].find(b => /18 ans et plus/.test(b.textContent)).closest('.filter-row').querySelector('button').click(), true`);
    await ev(`location.hash = '#/livre/vingt-mille-lieues'`);
    await waitFor('document.querySelectorAll(".steps button").length === 4');
    await ev(`[...document.querySelectorAll('.steps button')][1].click(), true`);
    await waitFor('document.querySelectorAll(".person").length >= 2');
    await ev(`[...document.querySelectorAll('.shelf-btns button')].find(b => /Lu/.test(b.textContent)).click(), true`);
    await waitFor('!!document.querySelector(".review-card") && !!document.querySelector(".quiz")');
    await ev(`document.querySelectorAll('.star-btn')[3].click(); document.querySelector('.review-card textarea').value = 'Le Nautilus est fascinant.'; [...document.querySelectorAll('.review-card button')].pop().click(), true`);
    // Quiz : on clique la bonne réponse de chaque question (les choix sont mélangés à l'affichage)
    await ev(`(() => { const L = LETTRES_LIVRES.find(b => b.id === 'vingt-mille-lieues').fiche.quiz;
      document.querySelectorAll('.quiz-q').forEach((q, i) => [...q.querySelectorAll('button')].find(b => b.textContent === L[i].choix[L[i].ok]).click()); return true; })()`);
    await waitFor('LettresStorage.load().livres["vingt-mille-lieues"].quiz === true');
    const b = await ev('LettresStorage.load().livres["vingt-mille-lieues"]');
    if (b.statut !== 'lu' || b.note !== 4 || !/Nautilus/.test(b.avis)) throw new Error('étagère : ' + JSON.stringify(b));
    await ev(`location.hash = '#/etagere'`);
    await waitFor('!!document.querySelector(".author-card") && document.querySelectorAll(".cent.has").length === 1');
    await shot('08-etagere');
  });

  await step('Liens entre livres, « En savoir plus » depuis un exercice et retour à la série', async () => {
    await ev(`location.hash = '#/livre/hobbit'`);
    await waitFor('!!document.querySelector(\'.plus-loin a[href="#/livre/seigneur-anneaux"]\')');
    // Sauvegarde fraîche, thème mythes (riche en références), puis on remet la progression du test
    const saved = await ev(`localStorage.getItem('${'lettres_progress_v1'}')`);
    await ev(`LettresStorage.reset(); LettresStorage.update(d => { d.user.interests = ['mythes']; d.user.onboarded = true; return d; }), location.hash = '#/terre/homo-1', true`);
    await waitFor('[...document.querySelectorAll("main a, main button")].some(b => /depuis le début/.test(b.textContent)) || !!document.querySelector(".sentence")');
    const found = await ev(`(async () => {
      const door = [...document.querySelectorAll('main a, main button')].find(b => /depuis le début/.test(b.textContent));
      if (door) door.click();
      for (let k = 0; k < 40 && !document.querySelector('.livre-ref'); k++) {
        await new Promise(r => setTimeout(r, 150));
        const opt = [...document.querySelectorAll('main button')].find(b => b.offsetParent && !b.disabled && /^(a|à|as|ah|Ah|et|est|es|ai)$/.test(b.textContent.trim()));
        if (!opt) return 'pas de QCM';
        opt.click();
        await new Promise(r => setTimeout(r, 150));
        if (document.querySelector('.livre-ref')) break;
        const nx = [...document.querySelectorAll('.ex-actions .btn.primary')].find(b => /suivante/.test(b.textContent));
        if (nx) nx.click();
      }
      return !!document.querySelector('.livre-ref') && /suivante/.test(document.activeElement.textContent);
    })()`);
    if (found !== true) throw new Error('bouton « En savoir plus » : ' + found);
    await ev(`document.querySelector('.livre-ref').click(), true`);
    await waitFor('!!document.querySelector(".livre-pop .lp-more h3")');
    await shot('09-en-savoir-plus');
    await ev(`document.querySelector('.livre-pop .btn.primary').click(), true`);
    await waitFor('/^#\\/livre\\//.test(location.hash) && !!document.querySelector(".livre-retour a")');
    await ev(`document.querySelector('.livre-retour a').click(), true`);
    await waitFor('location.hash === "#/terre/homo-1" && !!document.querySelector(".sentence") && !document.querySelector(".livre-ref")');
    await ev(`localStorage.setItem('lettres_progress_v1', ${JSON.stringify(saved)}), location.hash = '#/', location.reload(), true`);
    await sleep(1200);
  });

  await step('Pages d\'auteur : lien depuis un livre et depuis une vignette, livres cliquables', async () => {
    await ev(`location.hash = '#/livre/vingt-mille-lieues'`);
    await waitFor('!!document.querySelector(".work-author .auteur-link")');
    await ev(`document.querySelector('.work-author .auteur-link').click(), true`);
    await waitFor('location.hash === "#/auteur/jules-verne" && document.querySelectorAll(".auteur-livres li").length >= 10');
    await shot('10-auteur');
    await ev(`document.querySelector('.auteur-livres a[href="#/livre/tour-du-monde"]').click(), true`);
    await waitFor('location.hash === "#/livre/tour-du-monde" && !!document.querySelector(".work-title")');
    // Vignette : le clic sur la couverture ouvre le livre, le clic sur le nom ouvre l'auteur
    await ev(`location.hash = '#/livres'`);
    await waitFor('!!document.querySelector(".book-list .book-tile")');
    const cibles = await ev(`(() => { const t = document.querySelector('.book-list .book-tile'); t.scrollIntoView({ block: 'center', behavior: 'instant' });
      const at = e => { const r = e.getBoundingClientRect(); const x = document.elementFromPoint(r.left + Math.min(12, r.width / 2), r.top + r.height / 2); return (x.closest('a') || x).getAttribute('href') || ''; };
      return [at(t.querySelector('.book-cover')), at(t.querySelector('.bt-a'))]; })()`);
    if (!/^#\/livre\//.test(cibles[0]) || !/^#\/auteur\//.test(cibles[1])) throw new Error('zones cliquables : ' + cibles);
  });

  await step('Mobile (390 px) et sombre : pas de débordement, barre d\'onglets en bas', async () => {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    // Rien ne sort de l'écran ni de sa carte (ex. : un mot long dans un bouton de réponse)
    const overflow = `(() => { const W = document.documentElement.clientWidth; const dansDefilement = e => { for (let p = e.parentElement; p && p.tagName !== 'MAIN'; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX) && p.getBoundingClientRect().right <= W + 1) return true; return false; }; return [...document.querySelectorAll('main *')].filter(e => {
      const r = e.getBoundingClientRect(); if (!r.width || e.closest('.steps') || dansDefilement(e)) return false; if (r.right > W + 1) return true;
      const c = e.parentElement && e.parentElement.closest('.card'); return !!c && r.right > c.getBoundingClientRect().right + 1;
    }).slice(0, 3).map(e => e.tagName + '.' + e.className + ' « ' + e.textContent.trim().slice(0, 30) + ' »'); })()`;
    await ev(`LettresStorage.update(d => { d.routes.vocabulaire = Math.max(d.routes.vocabulaire || 0, 400); return d; }), true`);
    for (const r of ['#/', '#/rayon/homophones', '#/terre/homo-1', '#/terre/voc-2', '#/carnet', '#/astuces', '#/reglages', '#/livres', '#/livre/vingt-mille-lieues', '#/auteur/jules-verne', '#/etagere']) {
      await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await ev(`location.hash = '${r}'`); await sleep(r.startsWith('#/terre') ? 1500 : 300);
      const w = await ev('document.documentElement.scrollWidth');
      if (w > 390) throw new Error(`${r} déborde : ${w}px`);
      const bad = await ev(overflow);
      if (bad.length) throw new Error(`${r} : ${bad.join(' ; ')}`);
    }
    const navTop = await ev('Math.round(document.querySelector("nav.tabs").getBoundingClientRect().top)');
    if (navTop < 700) throw new Error('barre d\'onglets pas en bas : ' + navTop);
    await shot('07-mobile-sombre', 390, 844, true);
  });

  results.forEach(([s, l, info]) => console.log(`${s} ${l}${info ? ' — ' + info : ''}`));
  console.log(`Erreurs JavaScript / réseau : ${errors.length}`); errors.forEach(e => console.log('   ' + e));
  console.log(`Violations de la Content-Security-Policy : ${csp.length}`); csp.forEach(e => console.log('   ' + e));
  browser.kill(); server.close();
  process.exit(results.some(r => r[0] === '✖') || errors.length || csp.length ? 1 : 0);
})();
