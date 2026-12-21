/**
 * Interface de L'Établi des Lettres (lot 0).
 * Écrans : librairie (accueil), route d'un rayon, exercice d'une terre, quête de remédiation,
 * collection d'astuces, carnet de lacunes, réglages. Navigation par l'ancre (#/…).
 * Tout le DOM est construit avec h() (aucun innerHTML de contenu) : la CSP interdit le style en ligne,
 * les largeurs de barres passent par element.style (CSSOM, autorisé).
 */
(function () {
  const S = window.LettresStorage;
  const E = window.LettresEngine;
  const app = document.getElementById('app');

  // ---------------------------------------------------------------------------------------------
  // Outils
  // ---------------------------------------------------------------------------------------------
  /** Adresse d'une image du site avec son empreinte (js/data/img_versions.js) : une image remplacée s'affiche aussitôt. */
  function imgSrc(src) {
    const v = /^img\/[^?]+$/.test(src) && (window.LETTRES_IMG_V || {})[src.slice(4)];
    return v ? `${src}?v=${v}` : src;
  }
  /** Espaces fines insécables : « ? », « ! », « ; », « : » et les guillemets ne passent jamais seuls à la ligne. */
  function typo(v) {
    return typeof v === 'string' ? v.replace(/ ([?!;:»])/g, '\u202F$1').replace(/« /g, '«\u202F') : v;
  }
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = typo(v);
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'src' && tag === 'img') el.setAttribute(k, imgSrc(v));
      else el.setAttribute(k, v === true ? '' : v);
    });
    children.flat().forEach(c => {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(typo(String(c))) : c);
    });
    return el;
  }
  /** Numéro du jour, à l'heure de l'appareil (l'astuce du jour change à minuit, pas à une heure du matin). */
  const dayNumber = t => Math.floor((t - new Date(t).getTimezoneOffset() * 60000) / 86400000);
  const fmt = n => Number(n).toLocaleString('fr-FR');
  const plural = (n, s, p) => `${fmt(n)} ${n > 1 ? (p || s + 's') : s}`;
  /** « de » devant un nom de terre : du Pont, de la Clairière, de l'Île, des Marais. */
  const deNom = name => name.replace(/^Le /, 'du ').replace(/^Les /, 'des ').replace(/^La /, 'de la ').replace(/^L'/, 'de l\'')
    .replace(/^(?!du |des |de la |de l')/, 'de ');
  const gardienNom = g => (g ? g.name : 'Le gardien');
  /** Verbe accordé avec le gardien (« Les renardeaux jumeaux » : pluriel). */
  const gv = (g, sing, plur) => (g && /^Les /.test(g.name) ? plur : sing);
  function bar(cls, pct) {
    const i = h('i');
    i.style.width = Math.max(0, Math.min(100, pct)) + '%';
    return h('div', { class: cls }, i);
  }
  function stars(n, total = 4) {
    const el = h('span', { class: 'stars', 'aria-label': `${n} étoile${n > 1 ? 's' : ''} sur ${total}` });
    for (let i = 0; i < total; i++) el.appendChild(h('span', { class: i < n ? '' : 'off', text: '★' }));
    return el;
  }
  function interestOf(id) {
    return window.LETTRES_INTERESTS.find(x => x.id === id);
  }
  const SITE = 'L\'Établi des Lettres';
  const NAV_TITLES = { accueil: '', route: 'Ma route', livres: 'Livres', astuces: 'Collection', carnet: 'Carnet', reglages: 'Réglages' };
  /**
   * Nouvel écran : contenu, onglet courant, titre de la page (d'après le premier titre de l'écran)
   * et focus sur le contenu, pour que les lecteurs d'écran annoncent le changement.
   */
  function setScreen(nav, ...nodes) {
    app.replaceChildren(...nodes.filter(Boolean));
    document.querySelectorAll('nav.tabs a').forEach(a => {
      if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const head = app.querySelector('h1, h2');
    const name = nav === 'accueil' && !app.querySelector('.work-title') ? '' : (head && head.textContent.replace(/\s+/g, ' ').trim()) || NAV_TITLES[nav] || '';
    document.title = name ? `${name} · ${SITE}` : `${SITE} — écrire sans fautes, lire avec plaisir`;
    window.scrollTo(0, 0);
    if (!document.querySelector('.overlay')) app.focus({ preventScroll: true });
  }
  /** Palette choisie : attribut sur <html>, et copie dans le stockage pour theme.js au prochain chargement. */
  function applyPalette() {
    const pal = E.currentStyle().palette;
    if (pal) document.documentElement.setAttribute('data-palette', pal); else document.documentElement.removeAttribute('data-palette');
    try { if (pal) localStorage.setItem('lettres_palette', pal); else localStorage.removeItem('lettres_palette'); } catch (e) { /* aucun */ }
  }
  function refreshHeader() {
    const d = S.load();
    const tro = document.getElementById('hdrTrophies');
    tro.textContent = `🏆 ${fmt(d.user.trophies)}`;
    const st = E.currentStyle();
    tro.className = 'chip-stat' + (st.cadre ? ` framed-chip cadre-${st.cadre}` : '');
    // Série affichée seulement si elle est encore en cours (dernier jour : aujourd'hui ou hier)
    const streak = d.user.lastDay === E.today() || d.user.lastDay === E.yesterday(E.now()) ? d.user.streak : 0;
    const stEl = document.getElementById('hdrStreak');
    stEl.textContent = `🔥 ${streak} j`;
    stEl.setAttribute('aria-label', `${plural(streak, 'jour')} d'affilée`);
    tro.setAttribute('aria-label', `${plural(d.user.trophies, 'trophée')}`);
  }
  // Messages courts, l'un après l'autre (aucun ne chasse le précédent avant d'avoir été lu)
  const toastQueue = [];
  let toastBusy = false;
  function toast(msg) {
    toastQueue.push(msg);
    if (!toastBusy) nextToast();
  }
  function nextToast() {
    const msg = toastQueue.shift();
    if (!msg) { toastBusy = false; return; }
    toastBusy = true;
    const t = h('div', { class: 'toast', role: 'status', text: msg });
    document.body.appendChild(t);
    setTimeout(() => { t.remove(); nextToast(); }, toastQueue.length ? 2200 : 3200);
  }
  let modalSeq = 0;
  const openModals = new Set(); // fermées au changement d'écran : un lien ou le bouton Retour ne laisse pas de fenêtre derrière lui
  function modal(content, opts = {}) {
    const back = document.activeElement;
    const close = () => {
      if (!openModals.delete(close)) return;
      ov.remove(); document.removeEventListener('keydown', onKey);
      if (opts.onClose) opts.onClose();
      else if (back && back.isConnected && typeof back.focus === 'function') back.focus();
    };
    const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
      opts.noClose ? null : h('button', { class: 'icon-btn close', type: 'button', 'aria-label': 'Fermer', onclick: close, text: '✕' }),
      content);
    // Le focus reste dans la fenêtre (Tab et Maj+Tab tournent en boucle) ; Échap ferme
    const onKey = e => {
      if (e.key === 'Escape' && !opts.noClose) { close(); return; }
      if (e.key !== 'Tab') return;
      const f = [...box.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter(x => x.offsetParent !== null);
      if (!f.length) { e.preventDefault(); return; }
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    };
    const title = box.querySelector('h1, h2, h3');
    if (title) { title.id = title.id || `modal-title-${++modalSeq}`; box.setAttribute('aria-labelledby', title.id); }
    const ov = h('div', { class: 'overlay', onclick: e => { if (e.target === ov && !opts.noClose) close(); } }, box);
    document.body.appendChild(ov);
    openModals.add(close);
    document.addEventListener('keydown', onKey);
    const f = box.querySelector('.primary:not([disabled]), input, textarea') || box.querySelector('button:not(.close), a[href]') || box.querySelector('button');
    if (f) f.focus();
    return close;
  }
  /** Phrase avec un trou : [avant] [mot] [après], sans espace après une apostrophe ni avant une virgule, un point ou un trait d'union (« sont-ils »). */
  function sentenceParts(item) {
    const before = item.before || '';
    const after = item.after || '';
    const sep1 = before && !/'$/.test(before) ? ' ' : '';
    const sep2 = after && !/^[,.\-]/.test(after) ? ' ' : '';
    return { before: before + sep1, after: sep2 + after };
  }

  /** Question avec un groupe mis en évidence ; les crochets s'affichent quand la question en parle (« le groupe entre crochets »). */
  function promptParts(item) {
    const keep = /crochets/.test(item.prompt);
    return item.prompt.split(/\[([^\]]+)\]/).map((part, i) => (i % 2 ? h('mark', { text: keep ? `[${part}]` : part }) : part));
  }

  // ---------------------------------------------------------------------------------------------
  // Cartes astuces
  // ---------------------------------------------------------------------------------------------
  function levelRow(id) {
    const a = S.load().astuces[id];
    const lvl = E.astuceLevel(a);
    const on = { bronze: 1, argent: 2, or: 3 }[lvl] || 0;
    const done = a ? a.days.length : 0;
    const what = window.LETTRES_ASTUCES[id] && window.LETTRES_ASTUCES[id].kind ? 'cette règle' : 'ce sosie';
    const next = lvl === 'bronze' ? `Réussis ${what} sur 2 autres jours pour l'argent (${done}/2).`
      : lvl === 'argent' ? `Encore des réussites sur ${4 - done} autre${4 - done > 1 ? 's' : ''} jour${4 - done > 1 ? 's' : ''} pour l'or.`
        : lvl === 'or' ? 'Carte dorée : astuce maîtrisée !' : 'Pas encore débloquée.';
    return h('div', { class: 'levels' },
      h('span', { class: 'lv b' + (on >= 1 ? ' on' : ''), text: 'B', title: 'Bronze' }),
      h('span', { class: 'lv s' + (on >= 2 ? ' on' : ''), text: 'A', title: 'Argent' }),
      h('span', { class: 'lv g' + (on >= 3 ? ' on' : ''), text: 'O', title: 'Or' }),
      h('span', { text: next }));
  }
  /**
   * Rappel de la règle appliqué à la phrase, après chaque réponse (juste ou fausse) :
   * « C'est bien a, car on peut dire : La fusée avait quitté la Terre ce matin. »
   */
  function ruleRecall(item) {
    const a = window.LETTRES_ASTUCES[item.astuce];
    if (!a) return null;
    const expected = E.correctText(item);
    const capital = expected.charAt(0) !== expected.charAt(0).toLocaleLowerCase('fr');
    const like = w => (capital ? w.charAt(0).toLocaleUpperCase('fr') + w.slice(1) : w);
    const p = sentenceParts(item);
    const quote = w => h('span', { class: 'q' }, '« ', p.before, h('b', { text: like(w) }), p.after, ' »');
    const head = h('b', { text: `C'est bien « ${expected} »` });
    let body;
    const form = a.forms && a.forms[expected.toLocaleLowerCase('fr')];
    if (item.note) {
      // Règle propre à la phrase, quand le test de l'astuce ne suffit pas (« leur maison »)
      body = [head, '. ', h('span', { class: 'ok-t', text: item.note })];
    } else if (form) {
      // Un autre sosie est la bonne réponse (« tu as », « ah ! », « j'ai ») : sa propre règle
      // « là-bas » → « ici-bas » ne veut pas dire la même chose : pas de remplacement devant un trait d'union
      body = form.sub && !(form.noHyphen && /^-/.test(item.after || ''))
        ? [head, ', car on peut dire : ', quote(form.sub), h('br'), h('span', { class: 'ok-t', text: form.note })]
        : [head, '. ', h('span', { class: 'ok-t', text: form.note })];
    } else if (expected.toLocaleLowerCase('fr') === a.works) {
      body = [head, ', car on peut dire : ', quote(a.sub), h('br'), h('span', { class: 'ok-t', text: `✓ « ${a.sub} » marche, donc on écrit « ${expected} ».` })];
    } else if (a.alt) {
      body = [head, ', car on peut dire : ', quote(a.alt), h('br'), h('span', { class: 'rule-t', text: `« ${a.sub} » ne marche pas ici, donc on écrit « ${expected} ».` })];
    } else {
      body = [head, ', car « ', a.sub, ' » ne marche pas : ', quote(a.sub), h('br'), h('span', { class: 'rule-t', text: `✗ ça ne veut rien dire, donc on écrit « ${expected} ».` })];
    }
    return h('div', { class: 'demo recall' }, ...body);
  }
  /** Carte astuce, appliquée à la phrase de l'élève quand une question est fournie. */
  function astuceCard(id, item) {
    const a = window.LETTRES_ASTUCES[id];
    const demo = item ? ruleRecall(item) : null;
    return h('div', { class: 'tip' },
      h('div', { class: 'tip-head' }, h('span', { class: 'badge', 'aria-hidden': 'true', text: '💡' }),
        h('div', {}, h('div', { class: 'k', text: `Carte astuce · ${a.title}` }), h('div', { class: 'h', text: a.test }))),
      demo,
      h('p', { class: 'why' }, h('b', { text: 'Pourquoi ? ' }), a.why),
      a.others ? h('p', { class: 'why' }, h('b', { text: a.kind ? 'Et les autres cas ? ' : 'Et les autres sosies ? ' }), a.others) : null,
      h('div', { class: 'trap' }, '⚠️ ', h('b', { text: 'Piège : ' }), a.trap),
      levelRow(id));
  }

  // ---------------------------------------------------------------------------------------------
  // Accueil
  // ---------------------------------------------------------------------------------------------
  function routeStars(rayon) {
    const d = S.load();
    let got = 0;
    let total = 0;
    rayon.terres.forEach(t => { got += E.countValidatedTiers(d.terres[t.id] || S.emptyTerre()); total += E.terreMax(t.id); });
    return { got, total };
  }
  function astuceOfTheDay() {
    const ids = Object.keys(window.LETTRES_ASTUCES);
    const day = dayNumber(E.now());
    return ids[day % ids.length];
  }
  function gapCards(limit) {
    const d = S.load();
    const tags = Object.keys(d.gaps).filter(t => window.LETTRES_TAXONOMY[t]).sort((a, b) => d.gaps[b].n - d.gaps[a].n);
    if (!tags.length) return [h('div', { class: 'card empty' }, 'Aucune lacune repérée pour l\'instant. Chaque erreur que tu feras sera notée ici, avec de quoi y remédier.')];
    return tags.slice(0, limit || tags.length).map(tag => {
      const g = d.gaps[tag];
      const tx = window.LETTRES_TAXONOMY[tag];
      const fam = window.LETTRES_FAMILIES[tx.family];
      const open = E.questAvailable(g);
      // Toute la carte mène à l'entraînement ; la quête (bonus de trophées) quand la lacune est installée
      return h('a', { class: 'card gap', href: open ? `#/quete/${tag}` : `#/entrainement/${tag}`,
        'aria-label': `${tx.label} : ${open ? 'faire la quête' : 's\'entraîner'}` },
        h('span', { class: 'bar fam-' + fam.color }),
        h('div', {},
          h('b', { text: tx.label }),
          h('span', { class: 'muted small', text: `${plural(g.n, 'faute')} · ${plural(g.days.length, 'jour')} · ${fam.label}` }),
          h('div', { class: 'row' },
            open
              ? h('span', { class: 'btn sm dark', text: `Quête · ${E.QUEST.SIZE} phrases · +${E.TROPHIES.QUEST} 🏆` })
              : h('span', { class: 'btn sm', text: `S'entraîner · ${E.QUEST.SIZE} phrases` }))));
    });
  }
  function renderHome() {
    const d = S.load();
    const last = d.user.lastTerre && E.findTerre(d.user.lastTerre) ? d.user.lastTerre : 'homo-1';
    const tip = astuceOfTheDay();
    const lastRayon = E.findTerre(last).rayon;
    const hero = h('div', { class: 'hero' },
      h('div', {},
        h('div', { class: 'eyebrow', text: 'Ta librairie d\'écriture' }),
        h('h1', {}, 'Écrire sans fautes,', h('br'), 'lire avec plaisir.'),
        h('p', { class: 'lead' }, 'Des routes à parcourir pour ne plus confondre ', h('em', { text: 'a' }), ' et ', h('em', { text: 'à' }),
          ', des astuces à collectionner, et une librairie de livres choisis pour donner envie de lire.'),
        h('div', { class: 'hero-actions' },
          h('a', { class: 'btn primary', href: `#/terre/${last}`, text: d.stats.answers ? 'Reprendre ma route' : 'Commencer' }),
          h('a', { class: 'btn', href: `#/rayon/${lastRayon.id}`, text: `Voir ${lastRayon.route.replace(/^L/, 'l')}` }))),
      h('div', { class: 'panel-dark' },
        h('div', {}, h('div', { class: 'eyebrow', text: 'Astuce du jour' }),
          h('p', { class: 'big', text: window.LETTRES_ASTUCES[tip].test }),
          h('p', { class: 'small', text: window.LETTRES_ASTUCES[tip].kind
            ? `${window.LETTRES_ASTUCES[tip].title} : pour bien accorder.` : `Pour ne plus confondre ${window.LETTRES_ASTUCES[tip].title}.` })),
        h('div', {}, h('a', { class: 'btn sm', href: '#/astuces', text: 'Toutes mes astuces' }))));

    const nDictees = (window.LETTRES_DICTEES || []).length;
    const rayons = h('div', { class: 'rayons' }, window.LETTRES_RAYONS.map((r, i) => {
      const playable = r.terres.some(t => t.bank || (t.dictees && nDictees > 0));
      const st = routeStars(r);
      const inner = [
        r.cover ? h('img', { class: 'cover', src: `${r.cover}-mini.webp`, alt: '', width: '420', height: '560', loading: 'lazy' }) : null,
        h('div', {}, h('div', { class: 'rs', text: `Rayon ${i + 1}` }), h('div', { class: 'rn', text: r.name })),
        h('div', {},
          playable ? bar('prog', st.total ? (100 * st.got) / st.total : 0) : null,
          h('div', { class: 'foot' }, h('span', { text: playable ? `${st.got} / ${st.total} étoiles` : (r.late ? 'Plus loin sur la route' : 'En préparation') })))
      ];
      return playable
        ? h('a', { class: `rayon ${r.color}${r.cover ? ' has-cover' : ''}`, href: `#/rayon/${r.id}` }, inner)
        : h('div', { class: `rayon ${r.color} soon${r.cover ? ' has-cover' : ''}` }, inner);
    }));

    setScreen('accueil', hero,
      h('div', { class: 'section-head' }, h('h2', { text: 'Les rayons' })), rayons,
      h('div', { class: 'section-head' }, h('h2', { text: 'Mes points à travailler' }), h('a', { class: 'small', href: '#/carnet', text: 'Tout le carnet →' })),
      h('div', { class: 'gaps' }, gapCards(3)),
      LIVRES().length ? h('div', { class: 'section-head' }, h('h2', { text: 'En vitrine à la librairie' }), h('a', { class: 'small', href: '#/livres', text: 'Tous les livres →' })) : null,
      LIVRES().length ? h('div', { class: 'book-grid vitrine' }, LIVRES().filter(hasFiche).concat(LIVRES().filter(b => !hasFiche(b))).slice(0, 6).map(b => bookTile(b))) : null);
  }

  // ---------------------------------------------------------------------------------------------
  // Route d'un rayon
  // ---------------------------------------------------------------------------------------------
  /** Petite pastille ronde : visage du gardien, ou objet du jeu (coffre, trophée…). */
  function face(g) {
    return g && g.img ? h('img', { class: 'face', src: `${g.img}-mini.webp`, alt: '', width: '28', height: '28', loading: 'lazy' }) : '🛡️ ';
  }
  function objet(name, cls) {
    return h('img', { class: cls || 'face', src: `img/objets/${name}-mini.webp`, alt: '', width: cls ? '160' : '28', height: cls ? '160' : '28' });
  }
  /** Grande illustration des fenêtres de fin de série (gardien, coffre, trophée). */
  function bigPicture(src, alt) {
    return h('div', { class: 'chest' }, h('img', { class: 'chest-img', src, alt: alt || '', width: '160', height: '160' }));
  }

  /**
   * Fenêtre du coffre : à l'ouverture (fresh, après le gardien) ou au clic sur un coffre ouvert de la route.
   * Contenu : les trophées du gardien, sa carte dans la collection des gardiens, et les cartes astuces
   * de la terre (chargées à la demande si les phrases de la terre ne sont pas encore là).
   */
  function chestContents(terreId, fresh) {
    const f = E.findTerre(terreId);
    const g = f.terre.gardien;
    const cards = h('div', { class: 'chest-cards' }, h('span', { class: 'small muted', text: 'Cartes astuces de la terre…' }));
    const fill = () => {
      const ids = f.terre.dictees ? E.dicteesAstuces(terreId)
        : [...new Set(E.bankOf(terreId).map(it => it.astuce))].filter(id => id && window.LETTRES_ASTUCES[id]);
      const fresh2 = fresh && fresh.astuces ? fresh.astuces : [];
      cards.replaceChildren(...(ids.length ? ids.map(id => h('a', { class: 'chest-card', href: '#/astuces' },
        h('img', { src: 'img/objets/carte-astuce-dos-mini.webp', alt: '', width: '30', height: '37' }),
        h('span', { text: window.LETTRES_ASTUCES[id].title }),
        fresh2.includes(id) ? h('b', { class: 'new', text: 'nouvelle' }) : null)) : [h('span', { class: 'small muted', text: 'Aucune carte pour cette terre.' })]));
    };
    const need = E.missingFor([terreId]);
    if (need.length) window.LettresBank.loadFiles(need).then(fill, () => cards.replaceChildren(h('span', { class: 'small muted', text: 'Les cartes s\'afficheront quand tu seras en ligne.' })));
    else fill();
    return h('div', { class: 'chest-loot' },
      h('div', { class: 'loot-row' }, h('span', { class: 'loot-ico', 'aria-hidden': 'true', text: '🏆' }),
        h('div', {}, h('b', { text: `${fresh ? '+' : ''}${fmt(E.TROPHIES.GARDIEN)} trophées` }), h('span', { class: 'small muted', text: fresh ? 'Ils comptent pour ouvrir les terres suivantes.' : 'Gagnés en battant le gardien.' }))),
      h('div', { class: 'loot-row' },
        g && g.img ? h('img', { class: 'loot-face', src: `${g.img}-mini.webp`, alt: '', width: '56', height: '56' }) : h('span', { class: 'loot-ico', 'aria-hidden': 'true', text: '🛡️' }),
        h('div', {}, h('b', { text: gardienNom(g) }), h('span', { class: 'small muted', text: fresh ? gv(g, 'rejoint ta collection de gardiens.', 'rejoignent ta collection de gardiens.') : gv(g, 'est dans ta collection de gardiens.', 'sont dans ta collection de gardiens.') }))),
      cosmeticRow(terreId, fresh),
      h('div', { class: 'loot-cards' }, h('b', { text: 'Cartes astuces' }), cards));
  }
  function cosmeticRow(terreId, fresh) {
    const c = E.cosmeticOf(terreId);
    if (!c) return null;
    return h('div', { class: 'loot-row loot-style' }, cosmeticPreview(c),
      h('div', {}, h('b', { text: c.name }),
        h('span', { class: 'small muted', text: `${c.kind === 'cadre' ? 'Un cadre pour ta carte d\'élève' : 'Une palette de couleurs pour tout le site'}${fresh ? ' : à choisir dans ta collection.' : '.'}` })));
  }
  /** Aperçu d'un cadre (petite carte encadrée) ou d'une palette (pastilles de couleur). */
  function cosmeticPreview(c, locked) {
    if (c.kind === 'cadre') return h('span', { class: `cosm-prev framed cadre-${c.id}${locked ? ' locked' : ''}`, 'aria-hidden': 'true', text: locked ? '?' : c.emoji });
    return h('span', { class: `cosm-prev swatch${locked ? ' locked' : ''}`, 'data-swatch': c.id, 'aria-hidden': 'true' }, h('i'), h('i'), h('i'));
  }
  function chestWon(terreId, q) {
    refreshHeader();
    const f = E.findTerre(terreId);
    const close = modal(h('div', { class: 'center chest-open' },
      bigPicture('img/objets/coffre-ouvert-mini.webp'),
      h('h2', { text: 'Défi réussi, coffre ouvert !' }),
      h('p', { text: `${gardienNom(f.terre.gardien)} ${gv(f.terre.gardien, 'te remet', 'te remettent')} le coffre ${deNom(f.terre.name)} :` }),
      chestContents(terreId, q),
      h('button', { class: 'btn primary', type: 'button', text: 'Voir ma copie', onclick: () => close() })), { noClose: true });
  }
  function openChest(terreId) {
    const f = E.findTerre(terreId);
    const close = modal(h('div', { class: 'center' },
      bigPicture('img/objets/coffre-ouvert-mini.webp'),
      h('div', { class: 'eyebrow', text: 'Le coffre de la terre' }),
      h('h2', { text: f.terre.name }),
      chestContents(terreId, null),
      h('div', { class: 'row center' },
        h('a', { class: 'btn', href: '#/astuces', text: 'Voir mes gardiens', onclick: () => { close(); setTimeout(() => { const el = document.getElementById('gardiens'); if (el) el.scrollIntoView(); }, 250); } }),
        h('button', { class: 'btn primary', type: 'button', text: 'Fermer', onclick: () => close() }))));
  }

  /** Lien vers la route de la terre (route des Sosies par défaut). */
  function routeHref(terreId) {
    const f = terreId && E.findTerre(terreId);
    return `#/rayon/${f ? f.rayon.id : 'homophones'}`;
  }

  function renderRoute(rayonId) {
    const r = window.LETTRES_RAYONS.find(x => x.id === rayonId) || window.LETTRES_RAYONS[0];
    const d = S.load();
    const st = routeStars(r);
    const have = d.routes[r.id] || 0;
    const gate = E.nextGate(r.id);
    let currentSet = false;
    const stops = r.terres.map((t, i) => {
      const p = d.terres[t.id] || S.emptyTerre();
      const n = E.countValidatedTiers(p);
      const max = E.terreMax(t.id);
      const open = E.isTerreOpen(t.id);
      const done = n >= max && p.chestOpened;
      const waiting = n >= max && !p.chestOpened;
      const ready = t.bank || (t.dictees && E.dicteesOfTerre(t.id).length);
      let cls = 'locked';
      if (done) cls = 'done';
      else if (open && !currentSet) { cls = 'current'; currentSet = true; }
      else if (open) cls = 'open';
      const pic = t.img
        ? h('img', { class: 'tc-img', src: `${t.img}.webp`, alt: '', width: '720', height: '720', loading: 'lazy' })
        : h('div', { class: 'tc-img tc-emoji', 'aria-hidden': 'true', text: t.emoji });
      // Brouillard : la terre reste devinée derrière, avec ce qu'il faut de trophées pour la dégager
      const fog = !open ? h('div', { class: 'tc-fog' },
        h('span', { class: 'tc-lock', text: ready ? `🔒 ${fmt(t.gate)} 🏆` : (t.gate || 0) > have ? `🔒 ${fmt(t.gate)} 🏆 · en préparation` : 'En préparation' })) : null;
      let progress = null;
      if (open && t.dictees && !done && !waiting) {
        progress = h('div', { class: 'tc-prog' }, bar('track', (100 * n) / max), h('span', { class: 'small', text: `${n} / ${max} dictées réussies à ${E.DICTEE.PASS} %` }));
      } else if (open && t.bank && !done && !waiting) {
        const st = E.terreStatus(t.id, p);
        progress = h('div', { class: 'tc-prog' }, bar('track', st.mastery), h('span', { class: 'small', text: `${st.mastery} % · étoile ${st.tier} sur 4` }));
      }
      const label = cls === 'current' || cls === 'open'
        ? h('span', { class: 'btn sm ' + (cls === 'current' ? 'primary' : ''), text: waiting ? (t.dictees ? 'Dictée-défi du gardien' : 'Défier le gardien') : (p.attempts || n ? 'Continuer' : 'Commencer') }) : null;
      const gardienChip = waiting && open ? h('span', { class: 'reward' }, face(t.gardien), `${gardienNom(t.gardien)} ${gv(t.gardien, 'garde', 'gardent')} le coffre`) : null;
      const body = h('div', { class: 'tc-body' },
        h('div', { class: 'tc-top' }, ready ? stars(n, max) : null),
        h('div', { class: 'nm', text: t.name }), h('div', { class: 'sub', text: t.sub }),
        progress, gardienChip, label);
      const link = open
        ? h('a', { class: 'tc-link', href: t.dictees ? `#/salle/${t.id}` : `#/terre/${t.id}`, 'aria-label': `${t.name}, ${n} étoile${n > 1 ? 's' : ''} sur ${max}` })
        : null;
      // Coffre ouvert : un bouton (hors du lien de la carte) rouvre la fenêtre de la récompense
      const chest = done ? h('button', { class: 'tc-chest', type: 'button', 'aria-label': `Voir le coffre ${deNom(t.name)}`,
        onclick: () => openChest(t.id) }, objet('coffre-ouvert', 'tc-chest-img'), h('span', { text: 'Coffre ouvert' })) : null;
      return h('div', { class: `stop terre-card ${cls}` },
        pic, fog, h('div', { class: 'tc-num', 'aria-hidden': 'true', text: done ? '✓' : String(i + 1) }), body, link, chest);
    });
    const prevGate = gate ? Math.max(0, ...r.terres.filter(t => (t.gate || 0) <= have).map(t => t.gate || 0)) : 0;
    setScreen('route',
      h('div', { class: 'route-top' },
        h('div', {}, h('div', { class: 'eyebrow', text: `Rayon ${r.name}` }), h('h1', { text: r.route }), h('p', { class: 'muted', text: r.intro || '' })),
        h('div', { class: 'meter' },
          h('div', { class: 'row' }, h('b', { text: `🏆 ${plural(have, 'trophée')}` }),
            h('span', { class: 'muted', text: gate ? `Prochaine terre : ${gate.name}, à ${fmt(gate.gate)} 🏆` : 'Toutes les terres sont ouvertes' })),
          bar('track', gate ? (100 * (have - prevGate)) / (gate.gate - prevGate) : 100),
          h('div', { class: 'small muted', text: `⭐ ${st.got} / ${st.total} étoiles` }))),
      h('div', { class: 'road terres-grid' }, stops),
      h('p', { class: 'note', text: r.terres.some(t => t.dictees)
        ? `Chaque dictée rapporte des trophées : ils ouvrent les salles suivantes (le coffre d'une salle ouvre aussi la suivante), et on n'en perd jamais. Chaque dictée réussie à ${E.DICTEE.PASS} % donne une étoile ; avec trois étoiles, réussis la dictée-défi du gardien pour ouvrir le coffre.`
        : 'Chaque bonne réponse rapporte des trophées : ils ouvrent les terres suivantes (le coffre d\'une terre ouvre aussi la suivante), et on n\'en perd jamais. Chaque terre compte 4 étoiles ; après les 4 étoiles, bats le gardien pour ouvrir le coffre.' }));
  }

  // ---------------------------------------------------------------------------------------------
  // Entrée d'une terre : test de positionnement proposé à la première visite
  // ---------------------------------------------------------------------------------------------
  function renderTerreDoor(terreId) {
    const f = E.findTerre(terreId);
    setScreen('route', h('div', { class: 'ex' },
      h('div', { class: 'terre-banner' },
        f.terre.img ? h('img', { src: `${f.terre.img}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
        h('div', {}, h('div', { class: 'eyebrow', text: 'Nouvelle terre' }), h('h1', { text: f.terre.name }), h('span', { class: 'muted', text: f.terre.sub }))),
      h('div', { class: 'card' },
        h('h3', { text: f.rayon.id === 'homophones' ? 'Tu connais déjà ces sosies ?' : 'Tu connais déjà cette règle ?' }),
        h('p', { class: 'muted', text: `Si tu es sûr de toi, fais le test express : ${E.PLACEMENT.PER_TIER} phrases par étoile, et chaque série réussie sans faute te donne l'étoile directement. Sinon, commence au début : chaque bonne réponse rapporte des trophées. Le test ne se propose qu'une fois.` }),
        h('div', { class: 'row' },
          h('a', { class: 'btn', href: `#/test/${terreId}`, text: 'Faire le test express' }),
          h('button', { class: 'btn primary', type: 'button', text: 'Commencer depuis le début', onclick: () => {
            S.update(d => { const p = d.terres[terreId] || S.emptyTerre(); p.placed = true; d.terres[terreId] = p; return d; });
            E.startTerre(terreId);
            renderExercise();
          } })))));
  }

  // ---------------------------------------------------------------------------------------------
  // Exercice (terre, quête, gardien, test de positionnement)
  // ---------------------------------------------------------------------------------------------
  const SERIES = {
    quest: { eyebrow: 'Quête du carnet', rule: () => `${E.QUEST.PASS} bonnes réponses effacent la lacune` },
    practice: { eyebrow: 'Entraînement', rule: s => (s.inCarnet ? `${E.QUEST.PASS} bonnes réponses effacent ce point du carnet` : 'chaque bonne réponse rapporte des trophées') },
    gardien: { eyebrow: 'Le gardien de la terre', rule: () => `${E.GARDIEN.PASS} bonnes réponses sur ${E.GARDIEN.SIZE} pour ouvrir le coffre` },
    placement: { eyebrow: 'Test express', rule: () => `une série de ${E.PLACEMENT.PER_TIER} sans faute = une étoile` }
  };
  function banner() {
    const s = E.state;
    if (s.queue) {
      const tf = s.mode === 'quest' ? null : E.findTerre(s.terreId).terre;
      const title = s.mode === 'quest' ? window.LETTRES_TAXONOMY[s.tag].label : tf.name;
      // Pendant le défi, c'est le gardien qui s'affiche ; pendant le test express, la terre
      const pic = s.mode === 'gardien' && tf.gardien ? tf.gardien.img : (tf && tf.img) || null;
      const kind = s.practice ? 'practice' : s.mode;
      return h('div', { class: 'terre-banner' },
        pic ? h('img', { src: `${pic}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
        h('div', {}, h('div', { class: 'eyebrow', text: s.mode === 'gardien' && tf.gardien ? `${SERIES[kind].eyebrow} · ${tf.gardien.name}` : SERIES[kind].eyebrow }),
          h('h1', { text: title }),
          h('span', { class: 'muted small', text: `Question ${Math.min(s.results.length + 1, s.queue.length)} sur ${s.queue.length} · ${SERIES[kind].rule(s)}` })));
    }
    const f = E.findTerre(s.terreId);
    const st = E.terreStatus(s.terreId);
    const good = st.marks.filter(m => m === 'g' || m === 'h').length;
    const dots = h('div', { class: 'dots', role: 'img', 'aria-label': `Tes ${E.PROGRESSION.WINDOW} dernières réponses : ${good} justes du premier coup sur ${st.marks.length}` });
    for (let i = 0; i < E.PROGRESSION.WINDOW; i++) dots.appendChild(h('span', { class: 'dot ' + (st.marks[i] || ''), text: st.marks[i] ? (st.marks[i] === 'r' ? '✗' : '✓') : '' }));
    return h('div', { class: 'terre-banner' },
      f.terre.img ? h('img', { src: `${f.terre.img}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
      h('div', {},
        h('h1', { class: 'eyebrow', text: f.terre.name }),
        h('div', { class: 'row' }, stars(st.stars),
          h('span', { class: 'muted small', text: st.complete
            ? (st.gardienBeaten ? 'Terre conquise : entraînement libre' : '4 étoiles : le gardien t\'attend !')
            : `Étoile ${st.tier} : encore ${plural(st.remaining, 'bonne réponse', 'bonnes réponses')}` }),
          st.complete && !st.gardienBeaten ? h('a', { class: 'btn sm dark', href: `#/gardien/${s.terreId}`, text: '🛡️ Défier le gardien' }) : null),
        st.complete ? null : dots));
  }

  const ACCENTS = ['à', 'â', 'é', 'è', 'ê', 'ë', 'î', 'ï', 'ô', 'ù', 'û', 'ç', 'œ'];
  function accentPad(input) {
    let upper = false;
    const keys = ACCENTS.map(c => h('button', {
      class: 'accent-key', type: 'button', text: c, 'aria-label': `Écrire ${c}`,
      onmousedown: e => e.preventDefault(),
      onclick: ev => {
        if (input.disabled || input.readOnly) return;
        const c = ev.currentTarget.textContent;
        const a = input.selectionStart == null ? input.value.length : input.selectionStart;
        const b = input.selectionEnd == null ? a : input.selectionEnd;
        input.value = input.value.slice(0, a) + c + input.value.slice(b);
        input.focus();
        input.setSelectionRange(a + c.length, a + c.length);
      }
    }));
    // Maj : É, À, Ç… en début de phrase
    const shift = h('button', { class: 'accent-key shift', type: 'button', text: '⇧', 'aria-label': 'Majuscules accentuées', 'aria-pressed': 'false',
      onmousedown: e => e.preventDefault(),
      onclick: () => {
        upper = !upper;
        shift.setAttribute('aria-pressed', String(upper));
        keys.forEach((k, i) => { const c = upper ? ACCENTS[i].toLocaleUpperCase('fr') : ACCENTS[i]; k.textContent = c; k.setAttribute('aria-label', `Écrire ${c}`); });
      } });
    return h('div', { class: 'accent-pad', role: 'group', 'aria-label': 'Lettres accentuées' }, keys, shift);
  }

  function renderExercise() {
    const s = E.state;
    const item = s.item;
    if (!item) {
      if (s.done) { showSeriesEnd(s.done); return; }
      setScreen('route', h('div', { class: 'card empty' }, 'Cette terre est encore en préparation. ', h('a', { href: routeHref(s.terreId), text: 'Retour à la route' })));
      return;
    }
    const th = interestOf(item.theme);
    const consigne = E.consigne(item);
    const p = sentenceParts(item);
    // Accords : le mot de départ s'affiche dans le trou, « (cheval) », et l'élève l'écrit accordé
    const blank = h('span', { class: 'blank' + (item.base ? ' base' : ''), text: item.base ? `(${item.base})` : ' ? ' });
    // QCM libre (grammaire, vocabulaire, lecture) : une question, avec un mot entre crochets mis en évidence
    const sentence = item.prompt
      ? h('p', { class: 'sentence prompt' }, promptParts(item))
      : h('p', { class: 'sentence' }, p.before, blank, p.after);
    const passage = item.passage ? h('div', { class: 'passage' }, item.passage.split(/\n+/).map(par => h('p', { text: par }))) : null;
    const zone = h('div', { class: 'ex-result', 'aria-live': 'polite' });
    let controls;

    const onResult = (res, given) => {
      if (!res || res.empty) return;
      blank.textContent = res.expected;
      blank.classList.add('ok');
      refreshHeader();
      zone.replaceChildren();
      if (res.ok) {
        zone.appendChild(h('p', { class: 'feedback ok' }, 'Bravo !', res.trophies ? h('span', { class: 'gain', text: `+${res.trophies} 🏆` }) : null));
        const recall = ruleRecall(item);
        if (recall) zone.appendChild(recall);
      } else {
        zone.appendChild(h('p', { class: 'feedback ko', text: res.accentOnly
          ? `Presque : c'est juste à un accent près. Il fallait écrire « ${res.expected} ».`
          : `Pas tout à fait : il fallait écrire « ${res.expected} ».` }));
        // Conjugaison : dire si c'est le radical ou la terminaison qui est faux
        const hint = !res.accentOnly && window.LettresChecker.conjHint(given, res.expected, item.tag || (window.LETTRES_TAXONOMY && Object.keys(window.LETTRES_TAXONOMY).find(k => window.LETTRES_TAXONOMY[k].astuce === item.astuce)));
        if (hint) {
          zone.appendChild(h('p', { class: 'conj-hint' }, hint.part === 'terminaison'
            ? ['Le radical ', h('b', { text: `« ${hint.radical} »` }), ' est juste : c\'est la terminaison qui ne va pas. Ici, il fallait ', h('b', { text: `-${hint.ending}` }), '.']
            : ['La terminaison ', h('b', { text: `-${hint.ending}` }), ' est juste, mais le radical change : ', h('b', { text: `« ${hint.radical} »` }), '.']));
        }
        if (res.diff) {
          zone.appendChild(h('p', { class: 'diff', 'aria-label': `Ta réponse : ${given}` },
            res.diff.map(seg => h('span', { class: seg.op === 'same' ? '' : seg.op, text: seg.s }))));
        }
        zone.appendChild(astuceCard(res.astuce, item));
      }
      // La phrase évoque un livre de la librairie : bouton « En savoir plus » (le focus reste sur « Phrase suivante »)
      const ref = livreRefRow(item.id);
      if (ref) zone.appendChild(ref);
      const nextBtn = h('button', { class: 'btn primary', type: 'button', text: res.done ? 'Voir le résultat' : 'Phrase suivante →', onclick: goNext });
      zone.appendChild(h('div', { class: 'ex-actions' }, nextBtn));
      if (res.ok) { nextReady = true; nextBtn.focus(); }
      else {
        nextBtn.disabled = true;
        setTimeout(() => { nextReady = true; nextBtn.disabled = false; if (nextBtn.isConnected) nextBtn.focus({ preventScroll: true }); }, 1500);
      }
      if (res.astuceUnlocked) toast(`Nouvelle carte astuce : ${window.LETTRES_ASTUCES[res.astuce].title} 💡`);
      if (res.astuceLevelUp) toast(`Carte astuce ${window.LETTRES_ASTUCES[res.astuce].title} : niveau ${res.astuceLevelUp} !`);
      if (res.newStar && !res.gardienReady) toast(`⭐ Nouvelle étoile ! (+${E.TROPHIES.STAR} 🏆)`);
      if (res.gardienReady) showGardienReady();
    };
    let nextReady = false;
    const goNext = () => {
      if (!nextReady) return;
      if (s.done) { showSeriesEnd(s.done); return; }
      E.next();
      renderExercise();
    };

    if (item.kind === 'mcq') {
      const long = item.options.some(o => o.t.length > 28);
      controls = h('div', { class: 'choice-row' + (long ? ' long' : '') }, item.options.map(o => h('button', {
        class: 'choice', type: 'button', text: o.t,
        onclick: ev => {
          const res = E.submit(o.t);
          if (!res) return;
          controls.querySelectorAll('button').forEach(b => {
            b.disabled = true;
            if (b.textContent === res.expected) b.classList.add('right');
          });
          if (!res.ok) ev.currentTarget.classList.add('wrong');
          onResult(res, o.t);
        }
      })));
    } else {
      const input = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', 'aria-label': 'Ta réponse', placeholder: 'Le mot manquant' });
      const valid = h('button', { class: 'btn primary', type: 'submit', text: 'Valider' });
      const form = h('form', { class: 'answer-input', onsubmit: ev => {
        ev.preventDefault();
        if (s.answered) { goNext(); return; }
        const res = E.submit(input.value);
        if (!res) return;
        if (res.empty) { toast('Écris d\'abord ta réponse.'); input.focus(); return; }
        input.readOnly = true; valid.hidden = true;
        onResult(res, input.value);
      } }, input, valid);
      controls = h('div', {}, form, accentPad(input));
      setTimeout(() => input.focus(), 0);
    }

    setScreen(s.mode === 'quest' ? 'carnet' : 'route',
      h('div', { class: 'ex' }, banner(),
        h('div', { class: 'card' },
          h('p', { class: 'muted center small' }, item.isReview ? '🔁 Petit rappel · ' : '', th ? `Thème · ${th.label} ${th.emoji}` : ''),
          consigne ? h('p', { class: 'consigne', text: consigne }) : null,
          passage, sentence, controls, zone),
        s.mode === 'terre' ? h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: routeHref(s.terreId), text: '← Retour à la route' })) : null));
  }

  function showGardienReady() {
    const id = E.state.terreId;
    const t = E.findTerre(id).terre;
    const g = t.gardien;
    const close = modal(h('div', { class: 'center' },
      g && g.img ? bigPicture(`${g.img}.webp`, g.name) : h('div', { class: 'chest', 'aria-hidden': 'true', text: '🛡️' }),
      h('h2', { text: '4 étoiles !' }),
      h('p', { text: `${gardienNom(g)} ${gv(g, 't\'attend', 't\'attendent')} au bout ${deNom(t.name)} : ${E.GARDIEN.SIZE} phrases de toute la terre, ${E.GARDIEN.PASS} justes pour ouvrir le coffre.` }),
      h('div', { class: 'row' },
        h('a', { class: 'btn primary', href: `#/gardien/${id}`, text: 'Défier le gardien', onclick: () => close() }),
        h('button', { class: 'btn', type: 'button', text: 'Plus tard', onclick: () => close() }))));
  }

  function showSeriesEnd(q) {
    const s = E.state;
    let icon, pic = null, title, text, back, backLabel;
    if (q.kind === 'quest') {
      icon = q.passed ? '🏅' : '💪';
      if (q.passed) pic = bigPicture('img/objets/trophee-mini.webp');
      title = q.passed ? (q.practice ? 'Point travaillé !' : 'Lacune effacée !') : 'Encore un petit effort';
      text = q.passed ? `${q.good} bonnes réponses sur ${q.total}${q.inCarnet ? ' : ce point disparaît de ton carnet.' : ' : cette règle est bien en place.'}${q.trophies ? ` +${q.trophies} 🏆` : ''}`
        : `${plural(q.good, 'bonne réponse', 'bonnes réponses')} sur ${q.total}. Relis la carte astuce et réessaie quand tu veux.`;
      back = q.inCarnet ? '#/carnet' : '#/astuces'; backLabel = q.inCarnet ? 'Retour au carnet' : 'Retour à ma collection';
    } else if (q.kind === 'gardien') {
      icon = q.passed ? '🎁' : '🛡️';
      const g = E.findTerre(s.terreId).terre.gardien;
      pic = q.passed ? bigPicture('img/objets/coffre-ouvert-mini.webp') : (g && g.img ? bigPicture(`${g.img}.webp`, g.name) : null);
      title = q.passed ? 'Gardien vaincu, coffre ouvert !' : `${gardienNom(g)} ${gv(g, 'résiste', 'résistent')}`;
      text = q.passed ? `${q.good} sur ${q.total} ! La terre est conquise. Voici ce que contient le coffre :`
        : `${q.good} sur ${q.total} : il en faut ${q.need}. Entraîne-toi encore un peu dans la terre et reviens le défier.`;
      back = `#/rayon/${E.findTerre(s.terreId).rayon.id}`; backLabel = 'Retour à la route';
    } else {
      icon = q.tiers ? '⭐' : '🌱';
      title = q.tiers ? `${plural(q.tiers, 'étoile')} d'office !` : 'On commence au début';
      text = q.tiers ? `Tu connais déjà bien ${E.findTerre(s.terreId).rayon.id === 'homophones' ? 'ces sosies' : 'cette règle'} : ${plural(q.tiers, 'étoile')} validée${q.tiers > 1 ? 's' : ''}, +${q.trophies} 🏆. La suite t'attend.`
        : 'Pas de souci : la terre commence par les bases, et chaque bonne réponse rapporte des trophées.';
      back = `#/terre/${s.terreId}`; backLabel = 'Continuer la terre';
    }
    refreshHeader();
    const go = () => {
      close();
      if (q.kind === 'placement') { E.startTerre(s.terreId); renderExercise(); location.hash = back; } else location.hash = back;
    };
    const loot = q.kind === 'gardien' && q.passed ? chestContents(s.terreId, q) : null;
    // Défi ou quête manqués : les phrases ratées, avec la bonne réponse, pour savoir quoi revoir
    const missed = q.kind !== 'placement' && !q.passed ? s.results.filter(r => !r.ok).map(r => s.queue.find(it => it.id === r.id)).filter(Boolean) : [];
    const review = missed.length ? h('div', { class: 'missed' }, h('h3', { text: 'À revoir' }),
      h('ul', {}, missed.map(it => h('li', {}, it.prompt ? promptParts(it) : [sentenceParts(it).before, h('b', { text: E.correctText(it) }), sentenceParts(it).after],
        it.prompt ? [' → ', h('b', { text: E.correctText(it) })] : null)))) : null;
    const close = modal(h('div', { class: 'center' + (loot ? ' chest-open' : '') },
      pic || h('div', { class: 'chest', 'aria-hidden': 'true', text: icon }),
      h('h2', { text: title }), h('p', { text }), loot, review,
      h('button', { class: 'btn primary', type: 'button', text: backLabel, onclick: go })), { noClose: true });
  }

  // ---------------------------------------------------------------------------------------------
  // Dictées : liste, écoute, copie, correction
  // ---------------------------------------------------------------------------------------------
  const DX = window.LettresDictee;
  const VOICES = [
    { id: 'jessica', label: 'Jessica' },
    { id: 'pierre', label: 'Pierre' }
  ];
  const pref = (k, def) => { try { return localStorage.getItem(k) || def; } catch (e) { return def; } };
  const setPref = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* aucun */ } };
  const voicePref = () => { const v = pref('lettres_dictee_voix', 'jessica'); return VOICES.some(x => x.id === v) ? v : 'jessica'; };
  const speedPref = () => { const v = Number(pref('lettres_dictee_vitesse', '1')); return v >= 0.7 && v <= 1.3 ? v : 1; };
  const wordCount = d => d.mots || DX.tokenize(DX.parse(d.text).plain).filter(t => !/^[.,;:!?…]$/.test(t)).length;
  /** Famille d'une cause de faute (couleur) : taxonomie des exercices, sinon causes propres aux dictées. */
  const causeInfo = tag => DX.helpFor(tag);
  /** Carte d'aide propre aux dictées (majuscule, ponctuation, mot oublié…), au format des cartes astuces. */
  function causeCard(card) {
    return h('div', { class: 'tip' },
      h('div', { class: 'tip-head' }, h('span', { class: 'badge', 'aria-hidden': 'true', text: '💡' }),
        h('div', {}, h('div', { class: 'k', text: `Astuce de dictée · ${card.title}` }), h('div', { class: 'h', text: card.test }))),
      h('p', { class: 'why' }, h('b', { text: 'Pourquoi ? ' }), card.why),
      h('div', { class: 'trap' }, '⚠️ ', h('b', { text: 'Piège : ' }), card.trap));
  }
  const famClass = f => ({ homophone: 'homo', accord: 'acc', conjugaison: 'conj', usage: 'usage', accent: 'accent', ponct: 'ponct', mot: 'mot', vocabulaire: 'voc', grammaire: 'gram', lecture: 'lire' }[f] || 'usage');

  /** Salle d'une terre de dictées : 3 dictées à étoile par thème de l'élève, puis la dictée-défi du gardien. */
  function renderSalle(terreId) {
    const f = E.findTerre(terreId);
    const d = S.load();
    const p = d.terres[terreId] || S.emptyTerre();
    const n = E.countValidatedTiers(p);
    const list = E.dicteesOfTerre(terreId);
    const card = x => {
      const th = interestOf(x.theme);
      const res = d.dictees[x.id];
      const locked = x.defi && !E.defiAvailable(terreId);
      const ok = res && res.best >= E.DICTEE.PASS;
      const top = h('div', { class: 'dc-top' },
        h('span', { class: 'muted small', text: `${th ? th.emoji + ' ' + th.label : ''} · ${wordCount(x)} mots` }),
        res ? h('span', { class: 'score-pill' + (res.best >= 90 ? ' gold' : ''), text: `${ok ? '★ ' : ''}${res.best} %` }) : null);
      const body = [top, h('div', { class: 'nm', text: x.title }),
        h('span', { class: 'small', text: locked ? `🔒 Réussis d'abord ${E.DICTEE.STARS} dictées de cette salle`
          : res ? (ok ? (x.defi ? 'Défi réussi' : 'Étoile gagnée') + ` · ${plural(res.attempts, 'essai')}` : `Pas encore ${E.DICTEE.PASS} % · ${plural(res.attempts, 'essai')}`)
            : (x.defi ? `${E.DICTEE.PASS} % pour ouvrir le coffre` : `${E.DICTEE.PASS} % pour gagner une étoile`) })];
      return locked
        ? h('div', { class: 'card dictee-card locked' + (x.defi ? ' defi' : '') }, ...body)
        : h('a', { class: 'card dictee-card' + (x.defi ? ' defi' : ''), href: `#/dictee/${x.id}` }, ...body);
    };
    const normal = list.filter(x => !x.defi), defis = list.filter(x => x.defi);
    const g = f.terre.gardien;
    setScreen('route', h('div', { class: 'ex salle' },
      h('div', { class: 'terre-banner' },
        h('div', {}, h('div', { class: 'eyebrow', text: `Salle d'écoute · salle ${f.index + 1}` }), h('h1', { text: f.terre.name }),
          h('span', { class: 'muted', text: f.terre.sub }))),
      h('div', { class: 'card salle-head' }, stars(n, E.DICTEE.STARS),
        h('span', { text: n >= E.DICTEE.STARS ? (p.chestOpened ? 'Salle conquise : le coffre est ouvert.' : `${gardienNom(g)} ${gv(g, 't\'attend avec sa', 't\'attendent avec leur')} dictée-défi.`)
          : `Réussis ${E.DICTEE.STARS} dictées à ${E.DICTEE.PASS} % pour faire venir le gardien.` }),
        p.chestOpened ? h('button', { class: 'btn sm', type: 'button', text: 'Voir le coffre', onclick: () => openChest(terreId) }) : null),
      h('div', { class: 'section-head' }, h('h3', { text: 'Les dictées de la salle' })),
      normal.length ? h('div', { class: 'dictee-grid' }, normal.map(card))
        : h('div', { class: 'card empty' }, 'Les dictées de cette salle arrivent bientôt dans tes thèmes. ', h('a', { href: '#/reglages', text: 'Choisir d\'autres thèmes' })),
      defis.length ? h('div', { class: 'section-head' }, h('h3', { text: `La dictée-défi${g ? ' · ' + g.name : ''}` })) : null,
      defis.length ? h('div', { class: 'dictee-grid' }, defis.map(card)) : null,
      h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: '#/rayon/dictees', text: '← La salle d\'écoute' }))));
  }

  /**
   * Lecteur : l'audio d'une dictée n'est téléchargé qu'à son ouverture (fetch sans cache, que le service worker
   * ne garde pas), gardé en mémoire le temps de la dictée, puis libéré (releaseAudio) quand on la quitte.
   */
  const audioCache = new Map();
  function audioUrl(id, voice, n) { return `audio/${id}/${voice}-${n}.mp3`; }
  function releaseAudio() {
    stopAudio();
    player.removeAttribute('src');
    audioCache.forEach(pr => pr.then(u => URL.revokeObjectURL(u), () => {}));
    audioCache.clear();
  }
  function loadAudio(url) {
    if (!audioCache.has(url)) {
      audioCache.set(url, fetch(url, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); })
        .then(b => URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }))).catch(e => { audioCache.delete(url); throw e; }));
    }
    return audioCache.get(url);
  }
  const player = new Audio();
  player.preservesPitch = true;
  let playToken = 0;
  function stopAudio() {
    playToken++;
    player.pause();
  }
  /** Joue un fichier enregistré (voix Piper). Sans réseau ni fichier : onError (aucune voix de synthèse de secours). */
  function play(url, speed, onEnd, onError) {
    stopAudio();
    const token = playToken;
    const done = () => { if (token === playToken && onEnd) onEnd(); };
    loadAudio(url).then(src => {
      if (token !== playToken) return;
      player.src = src;
      player.playbackRate = speed;
      player.onended = done;
      return player.play();
    }).catch(() => {
      if (token !== playToken) return;
      if (onError) onError(); else done();
    });
  }

  function renderDictee(id) {
    const x = E.findDictee(id);
    if (!x) { location.hash = '#/rayon/dictees'; return; }
    const salle = `#/salle/dic-${E.dicteeTerre(x)}`;
    if (!E.isTerreOpen(`dic-${E.dicteeTerre(x)}`) || (x.defi && !E.defiAvailable(`dic-${E.dicteeTerre(x)}`))) { location.hash = salle; return; }
    const th = interestOf(x.theme);
    const plain = DX.parse(x.text).plain;
    const segs = DX.segments(plain);
    let voice = voicePref(), speed = speedPref(), cur = 0; // cur : groupe en cours (1…n), 0 avant le début
    let last = 0; // dernière lecture lancée : numéro du groupe, ou 0 pour le texte entier

    const status = h('p', { class: 'dx-status', 'aria-live': 'polite' });
    const nowPlaying = on => { const pl = app.querySelector('.dx-player'); if (pl) pl.classList.toggle('playing', on); pauseBtn.disabled = !on; };
    const audioError = () => { nowPlaying(false); status.textContent = 'Impossible de lire l\'enregistrement. Vérifie ta connexion, puis réessaie.'; };
    const playFull = () => {
      last = 0;
      nowPlaying(true);
      status.textContent = 'Lecture du texte en entier…';
      play(audioUrl(x.id, voice, 'full'), speed, () => { nowPlaying(false); status.textContent = cur ? `Groupe ${cur} / ${segs.length}` : 'Quand tu es prêt, lance le premier groupe.'; }, audioError);
    };
    const playSeg = n => {
      if (n < 1 || n > segs.length) return;
      cur = last = n;
      nowPlaying(true);
      status.textContent = `Groupe ${cur} / ${segs.length}`;
      nextBtn.textContent = cur >= segs.length ? 'Fin ✓' : 'Suivant ▶';
      nextBtn.disabled = cur >= segs.length;
      prevBtn.disabled = cur <= 1;
      againBtn.disabled = false;
      play(audioUrl(x.id, voice, n), speed, () => nowPlaying(false), audioError);
      if (n < segs.length) loadAudio(audioUrl(x.id, voice, n + 1)).catch(() => { /* réessayé à la lecture */ });
      area.focus();
    };
    const prevBtn = h('button', { class: 'btn', type: 'button', text: '◀ Précédent', disabled: true, onclick: () => playSeg(cur - 1) });
    const againBtn = h('button', { class: 'btn', type: 'button', text: '⟲ Réécouter', disabled: true, onclick: () => playSeg(cur) });
    const nextBtn = h('button', { class: 'btn primary', type: 'button', text: 'Premier groupe ▶', onclick: () => playSeg(cur + 1) });
    const pauseBtn = h('button', { class: 'btn', type: 'button', text: '⏸ Arrêter', disabled: true, onclick: () => { stopAudio(); nowPlaying(false); status.textContent = cur ? `Groupe ${cur} / ${segs.length} : arrêté` : 'Lecture arrêtée.'; } });

    const voiceChips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Voix' }, VOICES.map(v => h('button', {
      class: 'chip-toggle', type: 'button', 'aria-pressed': v.id === voice ? 'true' : 'false', text: v.label, onclick: ev => {
        if (voice === v.id) return;
        voice = v.id; setPref('lettres_dictee_voix', v.id);
        ev.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget ? 'true' : 'false'));
        // La nouvelle voix s'entend tout de suite : elle reprend ce qui était en cours
        if (last) playSeg(last); else playFull();
      }
    })));
    const speedOut = h('output', { text: `×${speed.toFixed(1).replace('.', ',')}` });
    const speedText = v => `fois ${v.toFixed(1).replace('.', ',')}${v < 1 ? ', plus lent' : v > 1 ? ', plus rapide' : ', vitesse normale'}`;
    const speedInput = h('input', { type: 'range', min: '0.7', max: '1.3', step: '0.1', value: String(speed), 'aria-label': 'Vitesse de lecture', 'aria-valuetext': speedText(speed), oninput: () => {
      speed = Number(speedInput.value); setPref('lettres_dictee_vitesse', String(speed));
      speedInput.setAttribute('aria-valuetext', speedText(speed));
      speedOut.textContent = `×${speed.toFixed(1).replace('.', ',')}`;
      player.playbackRate = speed;
    } });

    const area = h('textarea', { class: 'dx-copy', rows: '8', maxlength: '4000', autocomplete: 'off', autocapitalize: 'sentences', autocorrect: 'off', spellcheck: 'false',
      'aria-label': 'Ta copie', placeholder: 'Écris ici ce que tu entends…', oninput: () => saveDraft(), onkeydown: ev => {
        // Raccourcis : Ctrl + Entrée pour le groupe suivant, Ctrl + Espace pour réécouter
        if (ev.ctrlKey && ev.key === 'Enter') { ev.preventDefault(); playSeg(cur + 1); }
        else if (ev.ctrlKey && ev.key === ' ') { ev.preventDefault(); if (cur) playSeg(cur); }
      } });
    // Brouillon : la copie survit à un rechargement ou à une fausse manœuvre (effacé à la correction)
    const draftKey = `lettres_brouillon_${x.id}`;
    area.value = pref(draftKey, '');
    let draftTimer = null;
    const saveDraft = () => { clearTimeout(draftTimer); draftTimer = setTimeout(() => { if (area.value.trim()) setPref(draftKey, area.value); else dropDraft(); }, 400); };
    const dropDraft = () => { try { localStorage.removeItem(draftKey); } catch (e) { /* aucun */ } };
    const finish = h('button', { class: 'btn primary', type: 'button', text: 'Corriger ma dictée', onclick: () => {
      if (!area.value.trim()) { toast('Écris d\'abord ta dictée.'); area.focus(); return; }
      const written = DX.tokenize(area.value).filter(t => !/^[.,;:!?…]$/.test(t)).length;
      if (written < wordCount(x) / 2) {
        const closeAsk = modal(h('div', {},
          h('h2', { text: 'Ta copie semble incomplète' }),
          h('p', { text: `Tu as écrit ${plural(written, 'mot')} sur ${wordCount(x)}. Les mots oubliés comptent comme des fautes.` }),
          h('div', { class: 'row' },
            h('button', { class: 'btn primary', type: 'button', text: 'Continuer ma dictée', onclick: () => { closeAsk(); area.focus(); } }),
            h('button', { class: 'btn', type: 'button', text: 'Corriger quand même', onclick: () => { closeAsk(); correctNow(); } }))));
        return;
      }
      correctNow();
    } });
    const correctNow = () => {
      clearTimeout(draftTimer);
      dropDraft();
      stopAudio();
      const res = DX.correct(x.text, area.value);
      const rec = E.recordDictee(x.id, res);
      refreshHeader();
      renderDicteeResult(x, area.value, res, rec);
    };

    setScreen('route', h('div', { class: 'ex dictee' },
      h('div', { class: 'terre-banner' },
        h('div', {}, h('div', { class: 'eyebrow', text: `${x.defi ? 'Dictée-défi du gardien' : 'Dictée'} · ${E.findTerre(`dic-${E.dicteeTerre(x)}`).terre.name} · ${th ? th.emoji + ' ' + th.label : ''}` }),
          h('h1', { text: x.title }), h('span', { class: 'muted', text: `${wordCount(x)} mots · ${plural(segs.length, 'groupe')}` }))),
      h('div', { class: 'card dx-player' },
        h('div', { class: 'dx-settings' },
          h('div', {}, h('span', { class: 'small muted', text: 'Voix' }), voiceChips),
          h('label', { class: 'dx-speed' }, h('span', { class: 'small muted', text: 'Vitesse' }), speedInput, speedOut)),
        h('div', { class: 'row' }, h('button', { class: 'btn dark', type: 'button', text: '🎧 Écouter tout le texte', onclick: playFull })),
        status,
        h('div', { class: 'row dx-nav' }, prevBtn, againBtn, pauseBtn, nextBtn),
        h('p', { class: 'small muted dx-keys', text: 'Astuce : Ctrl + Entrée lance le groupe suivant, Ctrl + Espace le fait réécouter, sans quitter ta copie.' })),
      h('div', { class: 'card' }, area, accentPad(area),
        h('div', { class: 'ex-actions' }, finish)),
      h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: salle, text: '← Les dictées de la salle', onclick: stopAudio }))));
    status.textContent = area.value ? 'Ton brouillon a été gardé : tu peux reprendre où tu en étais.' : 'Commence par écouter le texte en entier.';
  }

  function renderDicteeResult(x, copy, res, rec) {
    const detail = h('div', { class: 'dx-detail', 'aria-live': 'polite' });
    const showFault = e => {
      const c = causeInfo(e.tag);
      const PN = { ',': 'une virgule', '.': 'un point', '!': 'un point d\'exclamation', '?': 'un point d\'interrogation', ':': 'un deux-points', ';': 'un point-virgule' };
      const what = e.ref === null ? (e.punct && PN[e.given] ? `Il y a ${PN[e.given]} en trop.` : `« ${e.given} » n'est pas dans le texte.`)
        : !e.given ? (e.punct && PN[e.ref] ? `Il manque ${PN[e.ref]}.` : `Il manque « ${e.ref} ».`)
          : `Tu as écrit « ${e.given} » : il fallait « ${e.ref} ».`;
      detail.replaceChildren(h('div', { class: `dx-fault fam-line-${famClass(c.family)}` },
        h('b', { text: c.label }), h('p', { text: what }), c.tip ? h('p', { class: 'small', text: c.tip }) : null),
      ...[c.astuce && window.LETTRES_ASTUCES[c.astuce] ? astuceCard(c.astuce) : (c.card ? causeCard(c.card) : null)].filter(Boolean));
    };
    // Copie corrigée : mots justes tels quels, fautes colorées par cause (clic : explication)
    const words = [];
    res.entries.forEach((e, i) => {
      const glueLeft = e.punct && /^[.,]$/.test(e.ref || e.given);
      const prev = i ? res.entries[i - 1] : null;
      const afterApos = prev && /'$/.test(prev.ok ? prev.ref : (prev.ref || prev.given || ''));
      if (i && !glueLeft && !afterApos) words.push(' ');
      if (e.ok) { words.push(e.ref); return; }
      const c = causeInfo(e.tag);
      words.push(h('button', { class: `dw err fam-text-${famClass(c.family)}${!e.given ? ' miss' : ''}${e.ref === null ? ' extra' : ''}`, type: 'button',
        title: c.label, 'aria-label': `${c.label} : ${e.ref === null ? 'mot en trop ' + e.given : (e.given ? e.given + ', il fallait ' + e.ref : 'il manque ' + e.ref)}`,
        onclick: () => showFault(e) },
      e.given && e.ref !== null ? h('s', { text: e.given }) : null,
      e.ref !== null ? h('b', { text: e.ref }) : h('s', { text: e.given })));
    });
    // Bilan par cause
    // À égalité, les causes qui ont une astuce (homophones, accords) passent devant ; la ponctuation en dernier
    const rank = tag => (window.LETTRES_TAXONOMY[tag] ? 0 : tag === 'dict.ponct' || tag === 'dict.majuscule' ? 2 : 1);
    const byCause = Object.entries(res.counts).sort((a, b) => b[1] - a[1] || rank(a[0]) - rank(b[0]));
    const faults = res.entries.filter(e => !e.ok).length;
    const main = byCause[0] ? causeInfo(byCause[0][0]) : null;
    const summary = byCause.length
      ? h('div', { class: 'dx-summary' },
        h('h3', { text: 'Bilan par cause' }),
        h('ul', { class: 'dx-causes' }, byCause.map(([tag, n]) => {
          const c = causeInfo(tag);
          return h('li', {}, h('span', { class: `bar fam-${famClass(c.family)}` }), h('span', { text: c.label }), h('b', { text: String(n) }));
        })),
        main ? h('p', {}, h('b', { text: 'Ta faute principale : ' }), `${main.label.toLowerCase()}. `,
          main.astuce && window.LETTRES_ASTUCES[main.astuce] ? `Relis la carte astuce « ${window.LETTRES_ASTUCES[main.astuce].title} » : elle s'affiche quand tu cliques sur une faute.` : (main.card ? `Clique sur une faute pour voir l'astuce « ${main.card.title} ».` : (main.tip || ''))) : null)
      : h('p', { class: 'feedback ok', text: 'Aucune faute : bravo, copie parfaite !' });
    const score = rec.score;
    setScreen('route', h('div', { class: 'ex dictee' },
      h('div', { class: 'terre-banner' },
        h('div', {}, h('div', { class: 'eyebrow', text: 'Correction' }), h('h1', { text: x.title }))),
      h('div', { class: 'card dx-score' },
        h('div', { class: 'big-score' + (score >= 90 ? ' gold' : ''), text: `${score} %` }),
        h('div', {},
          h('b', { text: `${plural(res.wordsOk, 'mot juste', 'mots justes')} sur ${res.words}` }),
          h('p', { class: 'muted small', text: `${plural(faults, 'faute')} en tout${res.counts['dict.ponct'] ? `, dont ${res.counts['dict.ponct']} de ponctuation` : ''}.` }),
          rec.trophies ? h('span', { class: 'gain', text: `+${rec.trophies} 🏆` }) : h('span', { class: 'small muted', text: rec.first ? '' : `Meilleur score : ${rec.best} %. Les trophées récompensent un nouveau record.` }))),
      h('div', { class: 'card' },
        h('h3', { text: 'Ta copie corrigée' }),
        faults ? h('p', { class: 'small muted', text: 'Clique sur une faute pour comprendre pourquoi et retenir l\'astuce.' }) : null,
        h('p', { class: 'dx-corrected' }, words),
        detail),
      h('div', { class: 'card' }, summary),
      livreRefRow(x.id, true),
      h('details', { class: 'card' }, h('summary', { text: 'Le texte de la dictée' }), h('p', { class: 'dx-text', text: DX.parse(x.text).plain })),
      h('div', { class: 'row center' },
        h('a', { class: 'btn', href: `#/dictee/${x.id}`, text: 'Refaire cette dictée', onclick: () => { if (location.hash === `#/dictee/${x.id}`) renderDictee(x.id); } }),
        h('a', { class: 'btn primary', href: `#/salle/dic-${E.dicteeTerre(x)}`, text: 'Retour à la salle' }))));
    releaseAudio();
    if (rec.unlocked.length) toast(`Nouvelle carte astuce : ${rec.unlocked.map(a => window.LETTRES_ASTUCES[a].title).join(', ')} 💡`);
    if (rec.newStar) toast(`⭐ Étoile gagnée : ${rec.newStar} / ${E.DICTEE.STARS} dans cette salle`);
    if (rec.chest) chestWon(rec.terreId, rec.chest);
    const first = res.entries.find(e => !e.ok && rank(e.tag) === 0) || res.entries.find(e => !e.ok && rank(e.tag) === 1) || res.entries.find(e => !e.ok);
    if (first) showFault(first);
  }

  // ---------------------------------------------------------------------------------------------
  // Astuces, carnet, réglages
  // ---------------------------------------------------------------------------------------------
  function renderAstuces() {
    const d = S.load();
    const ids = Object.keys(window.LETTRES_ASTUCES);
    const got = ids.filter(id => d.astuces[id]).length;
    setScreen('astuces',
      h('h1', { class: 'eyebrow', text: 'Ma collection' }),
      studentCard(d),
      styleSection(d),
      gardiensSection(d),
      h('div', { class: 'section-head' }, h('h2', { text: 'Mes cartes astuces' })),
      h('p', { class: 'muted', text: `${got} / ${ids.length} cartes. Une carte se débloque à ta première erreur sur un sosie ou une règle (ou dans le coffre d'une terre), puis passe bronze, argent et or quand tu la réussis sur des jours différents.` }),
      h('div', { class: 'astuce-grid' }, ids.map(id => {
        const a = window.LETTRES_ASTUCES[id];
        if (!d.astuces[id]) {
          return h('div', { class: 'astuce-card locked' }, h('div', { class: 'tip' },
            h('div', { class: 'tip-head' }, h('img', { class: 'card-back', src: 'img/objets/carte-astuce-dos-mini.webp', alt: '', width: '44', height: '54' }),
              h('div', {}, h('div', { class: 'k', text: `Carte astuce · ${a.title}` }), h('div', { class: 'h', text: 'À débloquer' }))),
            h('p', { class: 'small muted', text: 'Continue ta route : elle arrive.' })));
        }
        const tag = window.LettresBank.tagOf(id);
        return h('div', { class: 'astuce-card' }, astuceCard(id),
          tag ? h('a', { class: 'btn sm', href: `#/entrainement/${tag}`, text: `S'entraîner · ${E.QUEST.SIZE} phrases`, 'aria-label': `S'entraîner : ${a.title}` }) : null);
      })));
  }
  /** Carte d'élève : ce que l'élève a gagné, dans le cadre qu'il a choisi. */
  function studentCard(d) {
    const st = E.currentStyle();
    const stars = window.LETTRES_RAYONS.reduce((n, r) => n + r.terres.reduce((k, t) => k + E.countValidatedTiers(d.terres[t.id] || S.emptyTerre()), 0), 0);
    const gardiens = Object.values(d.terres).filter(t => t.chestOpened).length;
    const cartes = Object.keys(window.LETTRES_ASTUCES).filter(id => d.astuces[id]).length;
    const stat = (v, l) => h('div', { class: 'sc-stat' }, h('b', { text: v }), h('span', { text: l }));
    const orn = st.cadre ? (window.LETTRES_COSMETICS.find(c => c.id === st.cadre) || {}).emoji : null;
    return h('div', { class: 'student-card framed' + (st.cadre ? ` cadre-${st.cadre}` : ' cadre-aucun') },
      orn ? h('span', { class: 'sc-orn', 'aria-hidden': 'true', text: orn }) : null,
      h('div', { class: 'sc-head' }, h('span', { class: 'sc-mark', 'aria-hidden': 'true', text: 'L' }),
        h('div', {}, h('div', { class: 'eyebrow', text: 'Carte d\'élève' }), h('b', { class: 'sc-title', text: 'L\'Établi des Lettres' }))),
      h('div', { class: 'sc-stats' }, stat(`🏆 ${fmt(d.user.trophies)}`, 'trophées'), stat(`⭐ ${stars}`, 'étoiles'),
        stat(`🛡️ ${gardiens}`, 'gardiens'), stat(`💡 ${cartes}`, 'cartes'), stat(`🔥 ${d.user.bestStreak}`, 'meilleure série')));
  }
  /** Cadres et palettes : gagnés aux coffres des terres 4, 8 et 12 de chaque route. */
  function styleSection(d) {
    const got = E.cosmeticsUnlocked(d);
    const st = E.currentStyle();
    const all = window.LETTRES_COSMETICS || [];
    const choose = (c, on) => { E.setStyle(c.kind, on ? c.id : ''); applyPalette(); refreshHeader(); renderAstuces(); };
    const item = c => {
      const won = got.some(x => x.id === c.id);
      const chosen = st[c.kind] === c.id;
      const r = window.LETTRES_RAYONS.find(x => x.id === c.rayon);
      const t = r && r.terres[c.terre - 1];
      return h('div', { class: 'cosm-card' + (won ? '' : ' locked') + (chosen ? ' chosen' : '') },
        cosmeticPreview(c, !won),
        h('b', { text: won ? c.name : (c.kind === 'cadre' ? 'Cadre à gagner' : 'Palette à gagner') }),
        h('span', { class: 'small muted', text: t ? `${r.route} · coffre de la terre ${c.terre} (${t.name})` : r ? r.route : '' }),
        won ? h('button', { class: 'btn sm' + (chosen ? ' primary' : ''), type: 'button', 'aria-pressed': chosen ? 'true' : 'false',
          text: chosen ? 'Choisi ✓' : 'Choisir', onclick: () => choose(c, !chosen) }) : null);
    };
    return h('section', { id: 'cadres' },
      h('div', { class: 'section-head' }, h('h2', { text: 'Cadres et palettes' })),
      h('p', { class: 'muted', text: `${got.length} / ${all.length} gagnés. Dans chaque route, le coffre de la terre 4 donne un cadre, celui de la terre 8 une palette de couleurs, celui de la terre 12 un cadre doré. Clique de nouveau sur un objet choisi pour revenir au style de départ.` }),
      h('div', { class: 'cosm-grid' }, all.filter(c => c.kind === 'cadre').map(item)),
      h('div', { class: 'cosm-grid' }, all.filter(c => c.kind === 'palette').map(item)));
  }
  /** Collection des gardiens : un par terre, gagné en ouvrant son coffre. */
  function gardiensSection(d) {
    const all = [];
    window.LETTRES_RAYONS.forEach(r => (r.terres || []).forEach(t => { if (t.gardien && (t.bank || t.dictees)) all.push({ r, t }); }));
    const got = all.filter(x => d.terres[x.t.id] && d.terres[x.t.id].chestOpened).length;
    return h('section', { id: 'gardiens' },
      h('div', { class: 'section-head' }, h('h2', { text: 'Mes gardiens' })),
      h('p', { class: 'muted', text: `${got} / ${all.length} gardiens. Chaque gardien battu rejoint ta collection, avec le coffre de sa terre.` }),
      h('div', { class: 'gardien-grid' }, all.map(({ r, t }) => {
        const won = !!(d.terres[t.id] && d.terres[t.id].chestOpened);
        const g = t.gardien;
        return h('div', { class: 'gardien-card' + (won ? '' : ' locked') },
          g.img ? h('img', { src: `${g.img}-mini.webp`, alt: '', width: '96', height: '96', loading: 'lazy' }) : h('div', { class: 'gc-ico', 'aria-hidden': 'true', text: won ? '🛡️' : '?' }),
          h('b', { text: won ? g.name : 'Gardien caché' }),
          h('span', { class: 'small muted', text: `${t.name} · ${r.name}` }));
      })));
  }

  function renderCarnet() {
    setScreen('carnet',
      h('div', { class: 'eyebrow', text: 'Carnet de lacunes' }),
      h('h1', { class: 'page-title', text: 'Mes points à travailler' }),
      h('p', { class: 'muted', text: 'Toutes tes erreurs sont classées ici, quel que soit le rayon où tu les as faites. Clique sur une ligne pour t\'entraîner : 5 bonnes réponses sur 6 l\'effacent. Après 3 fautes du même type sur 2 jours différents (ou 5 le même jour), l\'entraînement devient une quête qui rapporte des trophées en plus.' }),
      h('div', { class: 'gaps' }, gapCards()),
      h('p', { class: 'note', text: `Quêtes réussies : ${S.load().quests.done}` }));
  }

  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = h('a', { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function themeChoice() {
    let cur = 'auto';
    try { cur = localStorage.getItem('lettres_theme') || 'auto'; } catch (e) { /* aucun */ }
    return cur;
  }
  function applyTheme(v) {
    try { if (v === 'auto') localStorage.removeItem('lettres_theme'); else localStorage.setItem('lettres_theme', v); } catch (e) { /* aucun */ }
    if (v === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', v);
  }
  function dysChoice() {
    try { return localStorage.getItem('lettres_dys') === '1' ? '1' : '0'; } catch (e) { return '0'; }
  }
  function applyDys(v) {
    try { if (v === '1') localStorage.setItem('lettres_dys', '1'); else localStorage.removeItem('lettres_dys'); } catch (e) { /* aucun */ }
    if (v === '1') document.documentElement.setAttribute('data-dys', '1'); else document.documentElement.removeAttribute('data-dys');
  }
  function interestChips(selected, onChange) {
    return h('div', { class: 'chips' }, window.LETTRES_INTERESTS.map(it => h('button', {
      class: 'chip-toggle', type: 'button', 'aria-pressed': selected.includes(it.id) ? 'true' : 'false',
      'data-interest': it.id, text: `${it.emoji} ${it.label}`,
      onclick: ev => {
        const b = ev.currentTarget;
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        onChange(it.id, on);
      }
    })));
  }
  function renderReglages() {
    const d = S.load();
    const fileInput = h('input', { type: 'file', accept: 'application/json,.json', class: 'hidden', onchange: () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      f.text().then(txt => {
        fileInput.value = '';
        const data = S.previewImport(txt);
        if (!data) { toast('Ce fichier n\'est pas une sauvegarde de L\'Établi des Lettres.'); return; }
        // Résumé avant de remplacer : la progression actuelle sera perdue
        const stars = Object.values(data.terres).reduce((n, t) => n + t.validatedTiers.length, 0);
        const close = modal(h('div', {},
          h('h2', { text: 'Restaurer cette sauvegarde ?' }),
          h('p', { text: `Elle contient ${plural(data.user.trophies, 'trophée')}, ${plural(stars, 'étoile')}, ${plural(Object.keys(data.astuces).length, 'carte astuce', 'cartes astuces')} et ${plural(Object.keys(data.livres).length, 'livre')} sur l'étagère.` }),
          h('p', { class: 'muted', text: 'Elle remplacera la progression de cet appareil.' }),
          h('div', { class: 'row' },
            h('button', { class: 'btn primary', type: 'button', text: 'Annuler', onclick: () => close() }),
            h('button', { class: 'btn', type: 'button', text: 'Remplacer ma progression', onclick: () => {
              S.importJson(txt); close(); applyPalette(); refreshHeader(); renderReglages(); toast('Progression restaurée ✔');
            } }))));
      }, () => toast('Impossible de lire ce fichier.'));
    } });
    const themeSeg = h('div', { class: 'chips' }, [['auto', 'Comme l\'appareil'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) =>
      h('button', { class: 'chip-toggle', type: 'button', 'aria-pressed': themeChoice() === v ? 'true' : 'false', text: l, onclick: ev => {
        applyTheme(v);
        ev.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget ? 'true' : 'false'));
      } })));
    setScreen('reglages',
      h('div', { class: 'eyebrow', text: 'Réglages' }), h('h1', { class: 'page-title', text: 'Mon établi' }),
      h('div', { class: 'settings' },
        h('div', { class: 'card' }, h('h3', { text: 'Mes centres d\'intérêt' }),
          h('p', { class: 'muted small', text: 'Les phrases des exercices et des dictées parleront surtout de ce que tu aimes.' }),
          interestChips(d.user.interests, (id, on) => S.update(x => {
            x.user.interests = on ? [...new Set(x.user.interests.concat(id))] : x.user.interests.filter(y => y !== id);
            return x;
          }))),
        h('div', { class: 'card' }, h('h3', { text: 'Apparence' }), themeSeg,
          h('h3', { class: 'mt', text: 'Police de lecture' }),
          h('p', { class: 'muted small', text: 'OpenDyslexic alourdit le bas des lettres et espace davantage le texte : certains lecteurs dyslexiques s\'y retrouvent mieux.' }),
          h('div', { class: 'chips' }, [['0', 'Police habituelle'], ['1', 'OpenDyslexic']].map(([v, l]) =>
            h('button', { class: 'chip-toggle' + (v === '1' ? ' dys-sample' : ''), type: 'button', 'data-dys': v, 'aria-pressed': dysChoice() === v ? 'true' : 'false', text: l, onclick: ev => {
              applyDys(v);
              ev.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget ? 'true' : 'false'));
            } })))),
        h('div', { class: 'card' }, h('h3', { text: 'Ma progression' }),
          h('p', { class: 'muted small', text: 'Elle est enregistrée sur cet appareil uniquement. Pense à la sauvegarder dans un fichier pour la retrouver ailleurs.' }),
          !S.persistent ? h('p', { class: 'warn', role: 'alert', text: 'Ce navigateur refuse d\'enregistrer ta progression (navigation privée ?) : elle sera perdue en fermant la page. Sauvegarde-la dans un fichier avant de partir.' }) : null,
          S.newer ? h('p', { class: 'warn', role: 'alert', text: 'Ta progression a été enregistrée par une version plus récente du site : recharge la page pour la retrouver en entier. En attendant, rien n\'est modifié.' }) : null,
          h('div', { class: 'row' },
            h('button', { class: 'btn', type: 'button', text: '⬇ Sauvegarder dans un fichier', onclick: () => download('etabli-des-lettres-progression.json', S.exportJson()) }),
            h('button', { class: 'btn', type: 'button', text: '⬆ Restaurer un fichier', onclick: () => fileInput.click() }),
            h('button', { class: 'btn', type: 'button', text: 'Tout effacer', onclick: () => {
              const close = modal(h('div', {},
                h('h2', { text: 'Tout effacer ?' }),
                h('p', { text: 'Trophées, étoiles, cartes astuces, carnet, dictées et étagère seront supprimés de cet appareil. Cette action est définitive : pense d\'abord à sauvegarder dans un fichier.' }),
                h('div', { class: 'row' },
                  h('button', { class: 'btn primary', type: 'button', text: 'Annuler', onclick: () => close() }),
                  h('button', { class: 'btn danger', type: 'button', text: 'Oui, tout effacer', onclick: () => { S.reset(); close(); applyPalette(); refreshHeader(); renderReglages(); toast('Progression effacée.'); } }))));
            } })),
          fileInput),
        h('div', { class: 'card' }, h('h3', { text: 'Comment ça marche ?' }),
          h('ul', { class: 'help-list' },
            h('li', { text: 'Chaque route compte des terres. Une terre a 4 étoiles : on gagne une étoile en réussissant 6 des 8 dernières phrases du premier coup.' }),
            h('li', { text: 'Chaque bonne réponse rapporte des trophées : ils ouvrent les terres suivantes. On n\'en perd jamais.' }),
            h('li', { text: 'Après les 4 étoiles, le gardien de la terre te met au défi : 9 bonnes réponses sur 10 ouvrent son coffre, et le coffre ouvre aussi la terre suivante.' }),
            h('li', { text: 'Chaque erreur va dans ton carnet, avec une carte astuce. Le carnet propose un entraînement de 6 phrases pour effacer l\'erreur ; une erreur qui revient devient une quête, qui rapporte des trophées en plus.' }),
            h('li', { text: 'Dans la salle d\'écoute, chaque dictée réussie à 80 % donne une étoile ; trois étoiles font venir la dictée-défi du gardien.' }))),
        h('div', { class: 'card' }, h('h3', { text: 'Crédits' }),
          h('p', { class: 'muted small', text: 'Polices sous licence libre SIL OFL 1.1 : Fraunces (Undercase Type), Inter (Rasmus Andersson), OpenDyslexic (Abbie Gonzalez). Illustrations originales, créées avec l\'aide d\'un outil d\'intelligence artificielle ; couvertures anciennes et portraits du domaine public venus de Wikimedia Commons (crédit sur chaque page). Phrases d\'exercices, fiches et textes de dictées originaux. Voix des dictées Jessica et Pierre : jeu de données UPMC (licence CC BY-SA 4.0), synthèse Piper (Open Home Foundation).' }),
          h('p', { class: 'small' }, h('a', { href: 'mentions-legales.html', text: 'Mentions légales et données personnelles' })))));
  }

  // ---------------------------------------------------------------------------------------------
  // La librairie : catalogue, fiche d'une œuvre, mon étagère
  // ---------------------------------------------------------------------------------------------
  const LIVRES = () => window.LETTRES_LIVRES || [];
  const livreById = id => LIVRES().find(b => b.id === id);
  /** Le livre a-t-il une fiche complète (déjà chargée, ou dans son fichier js/data/fiches/<id>.js) ? */
  const hasFiche = b => !!(b.fiche || window.LettresBank.ficheSrc(b.id));
  // Portrait d'un personnage du début, s'il a été dessiné (js/data/portraits.js + img_versions.js)
  const portrait = (id, nom) => {
    const slug = ((window.LETTRES_PORTRAITS || {})[id] || {})[nom];
    const f = slug && `personnages/${id}-${slug}.webp`;
    return f && (window.LETTRES_IMG_V || {})[f] ? `img/${f}` : null;
  };
  const genreOf = id => (window.LETTRES_GENRES || []).find(g => g.id === id);
  const niveauLabel = id => ((window.LETTRES_NIVEAUX || []).find(n => n.id === id) || {}).label || '';
  const STATUTS = { envie: '🔖 À lire', encours: '📖 En cours', lu: '✅ Lu' };
  // Époque d'un livre pour la frise : Antiquité (avant 500), Moyen Âge (avant 1500), puis siècle par siècle
  const dateOf = b => (Number.isFinite(b.date) ? b.date : parseInt(b.annee, 10));
  const siecle = b => { const y = dateOf(b); return y < 500 ? 'antiquite' : y < 1500 ? 'moyen-age' : Math.floor((y - 1) / 100) + 1; };
  const romain = n => ({ antiquite: 'Antiquité', 'moyen-age': 'Moyen Âge', 16: 'XVIe s.', 17: 'XVIIe s.', 18: 'XVIIIe s.', 19: 'XIXe s.', 20: 'XXe s.', 21: 'XXIe s.' })[n] || `${n}e s.`;
  // Centres d'intérêt de l'élève → genres de la librairie (pour « Choisis pour toi »)
  const INTEREST_GENRES = { espace: 'sciences', inventions: 'sciences', animaux: 'nature', oceans: 'aventure', aventure: 'aventure',
    voyages: 'voyages', mystere: 'mystere', mythes: 'imaginaire', sport: 'amitie', cuisine: 'humour', histoire: 'aventure' };
  const livresFilter = { rayon: '', age: '', genre: '', niveau: '', q: '' };
  /** Texte comparable pour la recherche : sans accents, ligatures, majuscules ni ponctuation. */
  const cle = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, ' ').trim();
  /** Livres dont le titre, l'auteur ou le pays contient tous les mots cherchés ; les titres d'abord. */
  function chercheLivres(list, q) {
    const mots = cle(q).split(' ').filter(Boolean);
    const rang = b => {
      const t = cle(b.titre), a = cle(b.auteur), tout = `${t} ${a} ${cle(b.pays)}`;
      if (!mots.every(m => tout.includes(m))) return 0;
      if (t.startsWith(mots.join(' '))) return 4;
      return mots.every(m => ` ${t}`.includes(` ${m}`)) ? 3 : mots.every(m => ` ${a}`.includes(` ${m}`)) ? 2 : 1;
    };
    return list.map(b => [rang(b), b]).filter(x => x[0]).sort((x, z) => z[0] - x[0] || x[1].titre.localeCompare(z[1].titre, 'fr')).map(x => x[1]);
  }
  // Tranches d'âge du filtre, d'après l'âge conseillé (« dès … ans ») : [valeur, de, jusqu'à (exclu), libellé]
  const AGE_TRANCHES = [['8', 0, 10, '8 à 10 ans'], ['10', 10, 12, '10 à 12 ans'], ['12', 12, 15, '12 à 15 ans'], ['15', 15, 18, '15 à 18 ans'], ['18', 18, 99, '18 ans et plus']];

  /**
   * Couverture : vraie couverture d'une édition ancienne du domaine public (b.couv, crédit sur la fiche), affichée
   * telle quelle ; sinon illustration originale (img/livres/<id>) avec l'auteur et le titre posés dessus ;
   * en attendant l'illustration, couverture dessinée (dégradé et emoji).
   */
  function bookCover(b, big) {
    const img = b.img ? h('img', { class: 'bc-img', src: `${b.img}${big ? '' : '-mini'}.webp`, alt: '', width: big ? '400' : '200', height: big ? '600' : '300', loading: 'lazy' }) : null;
    if (b.couv) return h('div', { class: `book-cover is-real${big ? ' big' : ''}`, 'aria-hidden': 'true' }, img);
    const cls = `book-cover cov-${b.couleur || 1}${big ? ' big' : ''}${b.img ? ' has-img' : ''}`;
    return h('div', { class: cls, 'aria-hidden': 'true' },
      img,
      h('span', { class: 'bc-a', text: b.auteur }),
      b.img ? h('span', { class: 'bc-sp' }) : h('span', { class: 'bc-e', text: b.emoji || '📖' }),
      h('span', { class: 'bc-t', text: b.titre }));
  }
  /** Nom d'un auteur : lien vers sa page quand elle existe (les auteurs anonymes n'en ont pas). */
  function auteurLink(nom, attrs) {
    const id = window.LettresBank.auteurId(nom);
    return window.LettresBank.auteurSrc(id)
      ? h('a', { ...attrs, class: `auteur-link ${(attrs && attrs.class) || ''}`.trim(), href: `#/auteur/${id}`, text: nom })
      : h('span', { class: attrs && attrs.class, text: nom });
  }
  // Toute la vignette mène au livre (lien du titre étendu en CSS), sauf le nom de l'auteur, qui mène à sa page
  function bookTile(b, extra) {
    const mine = S.load().livres[b.id];
    return h('div', { class: 'book-tile' },
      bookCover(b),
      h('a', { class: 'bt-t card-link', href: `#/livre/${b.id}`, text: b.titre }),
      auteurLink(b.auteur, { class: 'bt-a' }),
      extra || (mine ? h('div', { class: 'bt-s', text: STATUTS[mine.statut] }) : h('div', { class: 'bt-s muted', text: `dès ${b.age} ans` })));
  }
  function setLivre(id, fn) {
    S.update(d => {
      const cur = d.livres[id] || { statut: 'envie', note: 0, avis: '', citation: '', jour: '', partie: 0, quiz: false };
      const next = fn(cur);
      if (next) d.livres[id] = next; else delete d.livres[id];
      return d;
    });
  }

  // Le même ordre toute la journée, un autre le lendemain : les livres moins connus passent aussi en tête de rangée
  const JOUR = dayNumber(Date.now());
  const melange = id => { let x = JOUR; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 2654435761) >>> 0; return (x ^ (x >>> 15)) >>> 0; };
  const RANGEE_MAX = 18;

  /** Catégories de la librairie : une rangée chacune, et une page complète (#/livres/<id>). */
  function categories() {
    const d = S.load();
    const wanted = new Set((d.user.interests || []).map(i => INTEREST_GENRES[i]).filter(Boolean));
    const all = LIVRES();
    const recents = new Set(all.slice(-35).map(b => b.id));
    return [
      { id: 'mes-lectures', label: '📖 Reprends ta lecture', test: b => d.livres[b.id] && d.livres[b.id].statut !== 'lu' },
      { id: 'pour-toi', label: '💛 Choisis pour toi', test: b => b.genres.some(g => wanted.has(g)) && !d.livres[b.id] },
      { id: 'nouveautes', label: '🆕 Nouveaux sur les étagères', test: b => recents.has(b.id) },
      { id: 'une-soiree', label: '🌙 À lire en une soirée', test: b => b.heures <= 2 },
      ...(window.LETTRES_GENRES || []).map(g => ({ id: g.id, label: `${g.emoji} ${g.label}`, test: b => b.genres.includes(g.id) })),
      { id: 'grands-classiques', label: '🏔️ Pour lecteurs ambitieux', test: b => b.niveau === 'ambitieux' }
    ];
  }
  const dansAge = b => { const t = AGE_TRANCHES.find(x => x[0] === livresFilter.age); return !t || (b.age >= t[1] && b.age < t[2]); };

  /** Une rangée qui défile : au doigt sur téléphone, avec les flèches sur ordinateur. */
  function bookRow(cat, list, total) {
    const track = h('div', { class: 'row-track' }, list.map(b => bookTile(b)),
      total > list.length ? h('a', { class: 'row-more', href: `#/livres/${cat.id}` }, h('b', { text: 'Tout voir' }), h('span', { text: `${total} livres` })) : null);
    const go = dir => track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const prev = h('button', { class: 'row-nav prev', type: 'button', 'aria-label': `${cat.label} : livres précédents`, text: '‹', onclick: () => go(-1) });
    const next = h('button', { class: 'row-nav next', type: 'button', 'aria-label': `${cat.label} : livres suivants`, text: '›', onclick: () => go(1) });
    const sync = () => { prev.hidden = track.scrollLeft < 8; next.hidden = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
    track.addEventListener('scroll', sync, { passive: true });
    requestAnimationFrame(sync);
    return h('section', { class: 'book-row' },
      h('div', { class: 'row-head' }, h('h2', { text: cat.label }),
        total > list.length ? h('a', { class: 'small', href: `#/livres/${cat.id}`, text: 'Tout voir', 'aria-label': `Tout voir : ${cat.label}` }) : null),
      h('div', { class: 'row-wrap' }, prev, track, next));
  }

  /** Toute une catégorie, des plus jeunes lecteurs aux plus grands. */
  function renderCategorie(cat) {
    const list = LIVRES().filter(b => cat.test(b) && dansAge(b)).sort((a, z) => a.age - z.age || dateOf(a) - dateOf(z));
    const age = AGE_TRANCHES.find(t => t[0] === livresFilter.age);
    setScreen('livres',
      h('p', { class: 'livre-retour' }, h('a', { class: 'btn sm', href: '#/livres', text: '← Toute la librairie' })),
      h('h1', { class: 'work-title', text: cat.label }),
      h('p', { class: 'small muted', text: plural(list.length, 'livre') + (age ? ` · ${age[3]}` : '') }),
      list.length ? h('div', { class: 'book-grid' }, list.map(b => bookTile(b))) : h('div', { class: 'card empty', text: 'Aucun livre ici pour le moment.' }));
  }

  function renderLivres(catId) {
    const cat = catId && categories().find(c => c.id === catId);
    if (cat) { renderCategorie(cat); return; }
    const d = S.load();
    const all = LIVRES();
    const mine = Object.keys(d.livres).filter(livreById);

    const grid = h('div', { class: 'book-list' });
    const count = h('span', { class: 'small muted', role: 'status' });
    function draw() {
      const f = livresFilter;
      const list = all.filter(b => (!f.rayon || b.rayon === f.rayon)
        && (!f.genre || b.genres.includes(f.genre)) && (!f.niveau || b.niveau === f.niveau) && dansAge(b));
      if (cle(f.q)) {
        const found = chercheLivres(list, f.q);
        count.textContent = `${plural(found.length, 'livre')} sur ${all.length}`;
        grid.replaceChildren(found.length ? h('div', { class: 'book-grid' }, found.map(b => bookTile(b)))
          : h('div', { class: 'card empty', text: list.length < all.length ? 'Aucun livre trouvé avec ces filtres. Essaie d\'en retirer un.' : 'Aucun livre trouvé. Vérifie l\'orthographe, ou cherche un seul mot du titre ou le nom de l\'auteur.' }));
        return;
      }
      count.textContent = `${plural(list.length, 'livre')} sur ${all.length}`;
      if (!list.length) grid.replaceChildren(h('div', { class: 'card empty', text: 'Aucun livre pour ces critères. Essaie d\'en retirer un.' }));
      else if (f.rayon || f.genre || f.niveau) {
        // Filtre précis : tous les résultats, par rayon, du plus ancien au plus récent
        const byDate = (a, z) => dateOf(a) - dateOf(z);
        grid.replaceChildren(...(window.LETTRES_RAYONS_LIVRES || []).map(r => {
          const inR = list.filter(b => b.rayon === r.id).sort(byDate);
          return inR.length ? h('section', { class: 'book-rayon' },
            h('h3', { class: 'rayon-title' }, `${r.emoji} ${r.label}`, h('span', { class: 'small muted', text: ` · ${inR.length}` })),
            h('div', { class: 'book-grid' }, inR.map(b => bookTile(b)))) : null;
        }).filter(Boolean));
      } else {
        // Rangées : chacune montre d'abord des livres que les rangées du dessus n'ont pas encore montrés
        const vus = new Set();
        grid.replaceChildren(...categories().map(c => {
          const inC = list.filter(c.test);
          if (!inC.length) return null;
          const show = inC.map(b => [vus.has(b.id) ? 1 : 0, melange(b.id), b]).sort((a, z) => a[0] - z[0] || a[1] - z[1]).slice(0, RANGEE_MAX).map(x => x[2]);
          show.forEach(b => vus.add(b.id));
          return bookRow(c, show, inC.length);
        }).filter(Boolean));
      }
    }
    function chipRow(label, key, options) {
      const row = h('div', { class: 'filter-row' }, h('span', { class: 'fl', text: label }));
      const btns = [['', 'Tous'], ...options].map(([v, txt]) => h('button', { class: 'chip-toggle sm', type: 'button', 'aria-pressed': String(livresFilter[key] === v), text: txt,
        onclick: () => { livresFilter[key] = v; btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); draw(); } }));
      btns.forEach((b, i) => { b.dataset.v = i ? options[i - 1][0] : ''; });
      row.append(...btns);
      return row;
    }
    draw();

    const search = h('input', { class: 'field lib-search', type: 'search', placeholder: 'Chercher un titre, un auteur, un pays…', 'aria-label': 'Chercher un livre',
      autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search', oninput: () => { livresFilter.q = search.value; draw(); } });
    search.value = livresFilter.q;
    const plus = h('details', { class: 'filters-plus' }, h('summary', { text: 'Plus de filtres' }),
      chipRow('Rayon', 'rayon', (window.LETTRES_RAYONS_LIVRES || []).map(r => [r.id, `${r.emoji} ${r.label}`])),
      chipRow('Envie', 'genre', (window.LETTRES_GENRES || []).map(g => [g.id, `${g.emoji} ${g.label}`])),
      chipRow('Difficulté', 'niveau', (window.LETTRES_NIVEAUX || []).map(n => [n.id, n.label])));
    plus.open = !!(livresFilter.rayon || livresFilter.genre || livresFilter.niveau);
    setScreen('livres',
      h('div', { class: 'lib-top' },
        h('div', {}, h('div', { class: 'eyebrow' }, 'La librairie · ', count), h('h1', { text: 'Des livres qui donnent envie de lire' })),
        h('a', { class: 'btn', href: '#/etagere', text: `📚 Mon étagère${mine.length ? ` (${mine.length})` : ''}` })),
      h('div', { class: 'lib-filters' }, search,
        chipRow('Âge', 'age', AGE_TRANCHES.map(([v, , , label]) => [v, label])), plus),
      grid);
  }

  /** Page d'un auteur : portrait, courte biographie, livres et années de parution. */
  function renderAuteur(id) {
    const a = window.LettresBank.auteurs[id];
    if (!a) {
      const here = location.hash;
      setScreen('livres', h('div', { class: 'card empty', role: 'status', text: 'Chargement de la page de l\'auteur…' }));
      window.LettresBank.loadAuteur(id).then(() => { if (location.hash === here && window.LettresBank.auteurs[id]) renderAuteur(id); },
        () => { if (location.hash === here) setScreen('livres', h('div', { class: 'card empty' }, 'Impossible de charger cette page. Vérifie ta connexion, puis ', h('a', { href: here, text: 'réessaie', onclick: e => { e.preventDefault(); renderAuteur(id); } }), '.')); });
      return;
    }
    const pic = `auteurs/${id}.webp`;
    const hasPic = !!(window.LETTRES_IMG_V || {})[pic];
    setScreen('livres',
      livreRetour ? h('p', { class: 'livre-retour' }, h('a', { class: 'btn sm', href: livreRetour, text: '↩ Reprendre mon exercice' })) : null,
      h('div', { class: 'auteur-head' },
        hasPic ? h('img', { class: 'auteur-pic', src: `img/${pic}`, alt: `Portrait : ${a.nom}`, width: '400', height: '480' })
          : h('div', { class: 'auteur-pic none', 'aria-hidden': 'true', text: '✒️' }),
        h('div', {},
          h('div', { class: 'eyebrow', text: 'Portrait' }),
          h('h1', { class: 'work-title', text: a.nom }),
          h('p', { class: 'work-author', text: [a.dates, a.pays].filter(Boolean).join(' · ') }),
          ...a.bio.map(p => h('p', { text: p })),
          hasPic && a.photo ? h('p', { class: 'small muted couv-credit' }, `Image : ${a.photo.texte} · `,
            h('a', { href: a.photo.lien, target: '_blank', rel: 'noopener noreferrer', text: 'Wikimedia Commons' })) : null)),
      h('section', { class: 'card mt' },
        h('h2', { text: a.complet ? 'Ses livres' : 'Ses principaux livres' }),
        h('ul', { class: 'auteur-livres' }, a.livres.map(([titre, annee, livre]) => {
          const b = livre && livreById(livre);
          return h('li', { class: b ? 'on' : null }, h('span', { class: 'al-an', text: annee }),
            b ? h('a', { class: 'card-link', href: `#/livre/${b.id}` }, h('b', { text: titre }), h('span', { class: 'small', text: ' 📖 sur le site' })) : h('span', { text: titre }));
        }))),
      h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: '#/livres', text: '← Toute la librairie' })));
  }

  function renderLivre(id, tried) {
    const b = livreById(id);
    // Fiche dans son propre fichier : on la charge, puis on affiche (sans elle si le chargement échoue, hors ligne)
    if (b && !b.fiche && !tried && window.LettresBank.ficheSrc(id)) {
      window.LettresBank.loadFiches([id]).then(() => { if (location.hash === `#/livre/${id}`) renderLivre(id, true); },
        () => { if (location.hash === `#/livre/${id}`) { renderLivre(id, true); toast('La fiche complète n\'a pas pu se charger : vérifie ta connexion.'); } });
      return;
    }
    const d = S.load();
    const mine = d.livres[id];
    const f = b.fiche;
    const statusBtns = h('div', { class: 'shelf-btns' }, Object.entries(STATUTS).map(([k, label]) =>
      h('button', { class: 'btn' + (mine && mine.statut === k ? ' primary' : ''), type: 'button', 'aria-pressed': String(!!mine && mine.statut === k), text: label,
        onclick: () => {
          const was = mine && mine.statut;
          if (was === k && (mine.avis || mine.citation || mine.note || mine.quiz)) {
            const close = modal(h('div', {},
              h('h2', { text: 'Retirer ce livre de ton étagère ?' }),
              h('p', { text: 'Ta note, ton avis, ta citation et ta carte d\'auteur pour ce livre seront effacés.' }),
              h('div', { class: 'row' },
                h('button', { class: 'btn primary', type: 'button', text: 'Garder le livre', onclick: () => close() }),
                h('button', { class: 'btn danger', type: 'button', text: 'Retirer', onclick: () => { close(); setLivre(id, () => null); toast('Retiré de ton étagère.'); renderLivre(id); } }))));
            return;
          }
          setLivre(id, cur => (was === k ? null : { ...cur, statut: k, jour: k === 'lu' ? (cur.jour || E.today()) : cur.jour }));
          toast(was === k ? 'Retiré de ton étagère.' : k === 'lu' ? 'Bravo ! Donne ton avis plus bas.' : 'Rangé sur ton étagère.');
          renderLivre(id);
        } })));

    const head = h('div', { class: 'work' },
      bookCover(b, true),
      h('div', {},
        h('div', { class: 'eyebrow', text: b.genres.map(g => (genreOf(g) || {}).label).filter(Boolean).join(' · ') }),
        h('h1', { class: 'work-title', text: b.titre }),
        h('p', { class: 'work-author' }, auteurLink(b.auteur), ` · ${b.pays}`),
        h('p', { class: 'lead', text: b.pitch }),
        h('div', { class: 'facts' },
          h('div', { class: 'fact' }, h('small', { text: 'Âge' }), h('b', { text: `dès ${b.age} ans` })),
          h('div', { class: 'fact' }, h('small', { text: 'Difficulté' }), h('b', { text: niveauLabel(b.niveau) })),
          h('div', { class: 'fact' }, h('small', { text: 'Lecture' }), h('b', { text: `≈ ${b.heures} h` })),
          h('div', { class: 'fact' }, h('small', { text: 'Parution' }), h('b', { text: b.annee }))),
        statusBtns,
        h('p', { class: 'small muted', text: b.droits === 'public'
          ? 'Ce livre appartient au domaine public : on le trouve en bibliothèque, et son texte se lit gratuitement en ligne.'
          : 'Ce livre, ou sa traduction française, est encore protégé par le droit d\'auteur : emprunte-le en bibliothèque ou au CDI, ou demande-le chez un libraire.' }),
        b.couv ? h('p', { class: 'small muted couv-credit' }, `Image : ${b.couv.texte} · `,
          h('a', { href: b.couv.lien, target: '_blank', rel: 'noopener noreferrer', text: 'Wikimedia Commons' })) : null));

    const review = mine && mine.statut === 'lu' ? reviewCard(b, mine) : null;

    // Venu d'un exercice par « En savoir plus » : un lien pour y retourner (la série reprend où elle en était)
    const retour = livreRetour ? h('p', { class: 'livre-retour' }, h('a', { class: 'btn sm', href: livreRetour, text: '↩ Reprendre mon exercice' })) : null;

    if (!f) {
      setScreen('livres', retour, head, review,
        h('div', { class: 'card mt' }, h('h3', { text: 'Fiche complète en préparation' }),
          h('p', { class: 'muted', text: 'Bientôt : qui était l\'auteur et pourquoi il a écrit ce livre, les personnages du début, des conseils pour bien démarrer, puis des questions et des idées de lectures pour la suite.' })),
        plusLoin(b),
        h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: '#/livres', text: '← Toute la librairie' })));
      return;
    }

    // Les quatre temps de la fiche
    const panes = [
      ['auteur', 'L\'auteur et le livre', () => h('div', {}, f.auteur.map((p, i) => h('p', { class: i ? '' : 'dropcap', text: p })))],
      ['avant', 'Avant de lire', () => h('div', {},
        h('p', {}, h('b', { text: 'Sans rien dévoiler : ' }), f.avant.resume),
        h('h3', { class: 'mt', text: 'Pour bien démarrer' }),
        h('ul', { class: 'tips-list' }, f.avant.conseils.map(c => h('li', { text: c }))),
        h('h3', { class: 'mt', text: 'Les personnages du début' }),
        h('div', { class: 'people' }, f.avant.personnages.map(p => h('div', { class: 'person' },
          portrait(id, p.nom)
            ? h('div', { class: 'pic has-img' }, h('img', { src: portrait(id, p.nom), alt: `Portrait imaginé : ${p.nom}`, loading: 'lazy', width: '320', height: '320' }))
            : h('div', { class: 'pic', 'aria-hidden': 'true', text: p.emoji || '👤' }),
          h('div', { class: 'bd' }, h('div', { class: 'nm', text: p.nom }), h('div', { class: 'al', text: p.alias }), p.role)))),
        f.avant.glossaire && f.avant.glossaire.length ? h('div', {}, h('h3', { class: 'mt', text: 'Les mots à connaître' }),
          h('dl', { class: 'glossary' }, f.avant.glossaire.flatMap(g => [h('dt', { text: g.mot }), h('dd', { text: g.def })]))) : null)],
      ['pendant', 'Pendant', () => {
        const box = h('div');
        const draw = () => {
          const at = (S.load().livres[id] || {}).partie || 0;
          box.replaceChildren(
            h('p', { class: 'muted', text: 'Les repères ne parlent que de ce que tu as déjà lu. Indique où tu en es pour voir la suite.' }),
            ...f.pendant.slice(0, Math.max(1, at)).map(p => h('div', { class: 'part' }, h('b', { text: p.partie }), h('p', { text: p.reperes }))),
            h('div', { class: 'chips mt' }, f.pendant.map((p, i) => h('button', { class: 'chip-toggle sm', type: 'button', 'aria-pressed': String(at === i + 1),
              text: i + 1 < f.pendant.length ? `J'ai lu : ${p.partie}` : 'J\'ai tout lu',
              onclick: () => { setLivre(id, cur => ({ ...cur, statut: i + 1 === f.pendant.length ? 'lu' : (cur.statut === 'lu' ? 'lu' : 'encours'), partie: i + 2 > f.pendant.length ? f.pendant.length : i + 2, jour: i + 1 === f.pendant.length && !cur.jour ? E.today() : cur.jour })); renderLivre(id); selectPane('pendant'); } }))));
        };
        draw();
        return box;
      }],
      ['apres', 'Après', () => h('div', {},
        h('h3', { text: 'Pour réfléchir' }),
        h('ul', { class: 'tips-list' }, f.apres.questions.map(q => h('li', { text: q }))),
        f.apres.passage ? h('blockquote', { class: 'passage-quote' }, h('p', { class: 'pq', text: `« ${f.apres.passage.texte} »` }), h('p', { class: 'small muted', text: f.apres.passage.sens })) : null,
        h('div', { class: 'recos mt' },
          recoCol('❤️ Je l\'ai aimé', f.apres.aime),
          recoCol('🙅 Pas pour moi', f.apres.pasaime)),
        quizBox(b))]
    ];
    const tabs = h('div', { class: 'steps', role: 'tablist' });
    const box = h('div', { class: 'card pane-box', role: 'tabpanel', id: 'fiche-pane' });
    function selectPane(key) {
      const p = panes.find(x => x[0] === key) || panes[0];
      tabs.querySelectorAll('button').forEach(t => {
        const on = t.dataset.k === p[0];
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) box.setAttribute('aria-labelledby', t.id);
      });
      box.replaceChildren(p[2]());
    }
    panes.forEach(([k, label]) => {
      const t = h('button', { type: 'button', role: 'tab', id: `fiche-tab-${k}`, 'aria-controls': 'fiche-pane', text: label, onclick: () => selectPane(k),
        // Clavier : flèches, Début et Fin passent d'un onglet à l'autre
        onkeydown: e => {
          const i = panes.findIndex(x => x[0] === k), n = panes.length;
          const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          selectPane(panes[to][0]);
          tabs.children[to].focus();
        } });
      t.dataset.k = k;
      tabs.appendChild(t);
    });
    setScreen('livres', retour, head, review, tabs, box, plusLoin(b),
      h('p', { class: 'center mt' }, h('a', { class: 'btn sm', href: '#/livres', text: '← Toute la librairie' })));
    selectPane(mine && mine.statut === 'lu' ? 'apres' : mine && mine.statut === 'encours' ? 'pendant' : 'auteur');
  }
  function recoCol(title, list) {
    return h('div', { class: 'reco-col' }, h('h3', { text: title }), (list || []).map(r => {
      const o = livreById(r.id);
      if (!o) return null;
      return h('div', { class: 'reco' }, bookCover(o),
        h('div', {}, h('b', {}, h('a', { class: 'card-link', href: `#/livre/${o.id}`, text: o.titre }), ' · ', auteurLink(o.auteur)), h('span', { text: r.pourquoi })));
    }));
  }

  // Liens entre les livres, visibles dès la fiche (avant la lecture) : la suite, du même auteur, dans le même esprit.
  // Les suites viennent de js/data/liens_livres.js ; le reste est calculé à partir du catalogue.
  const ANONYME = /anonyme|^attribué|^chants anonymes/i;
  const NIV_RANG = { facile: 0, intermediaire: 1, ambitieux: 2 };
  // Petit écart stable d'un couple de livres à l'autre, pour varier « dans le même esprit » sans hasard
  const pairNoise = (a, z) => { let x = 7; for (const c of `${a}|${z}`) x = (x * 31 + c.charCodeAt(0)) >>> 0; return (x % 1000) / 1000; };
  function liensOf(b) {
    const avant = [], apres = [];
    (window.LETTRES_SUITES || []).forEach(s => {
      const i = s.indexOf(b.id);
      if (i < 0) return;
      if (i > 0) avant.push(s[i - 1]);
      if (i < s.length - 1) apres.push(s[i + 1]);
    });
    const pris = new Set([b.id, ...avant, ...apres]);
    const auteur = ANONYME.test(b.auteur) ? [] : LIVRES().filter(o => o.auteur === b.auteur && !pris.has(o.id)).sort((x, z) => dateOf(x) - dateOf(z));
    auteur.forEach(o => pris.add(o.id));
    if (b.fiche) [...b.fiche.apres.aime, ...b.fiche.apres.pasaime].forEach(r => pris.add(r.id));
    const esprit = LIVRES().filter(o => !pris.has(o.id) && o.genres.some(g => b.genres.includes(g)))
      .map(o => ({ o, s: 3 * o.genres.filter(g => b.genres.includes(g)).length + (o.rayon === b.rayon ? 1 : 0)
        - 0.7 * Math.abs(o.age - b.age) - 0.5 * Math.abs(NIV_RANG[o.niveau] - NIV_RANG[b.niveau]) + pairNoise(b.id, o.id) }))
      .sort((x, z) => z.s - x.s)
      .filter((x, i, all) => all.findIndex(y => y.o.auteur === x.o.auteur) === i) // un seul livre par auteur
      .slice(0, 4).map(x => x.o);
    return { avant: avant.map(livreById).filter(Boolean), apres: apres.map(livreById).filter(Boolean), auteur, esprit };
  }
  function plusLoin(b) {
    const l = liensOf(b);
    const row = (title, list) => (list.length ? h('div', { class: 'liens-row' }, h('h3', { text: title }), h('div', { class: 'book-grid' }, list.map(o => bookTile(o)))) : null);
    const rows = [row('⏮️ À lire avant', l.avant), row('⏭️ La suite', l.apres),
      row(`✍️ Du même auteur`, l.auteur.slice(0, 8)), row('✨ Dans le même esprit', l.esprit)].filter(Boolean);
    return rows.length ? h('section', { class: 'card mt plus-loin' }, h('h2', { text: 'Pour aller plus loin' }), ...rows) : null;
  }

  // « En savoir plus » : un exercice ou une dictée évoque un livre (js/data/refs_livres.js, généré par
  // scripts/build_refs_livres.js). Une fenêtre présente le livre sans rien dévoiler, avec un lien vers sa fiche.
  let livreRetour = null; // adresse de l'exercice d'où l'on vient, pour y revenir depuis la fiche
  function livreRefRow(refId, asCard) {
    const id = (window.LETTRES_REFS_LIVRES || {})[refId];
    const b = id && livreById(id);
    if (!b) return null;
    const btn = h('button', { class: 'btn sm livre-ref', type: 'button', onclick: () => livrePopup(b, btn) },
      h('span', { 'aria-hidden': 'true', text: '📚 ' }), 'En savoir plus : ', h('i', { text: b.titre }));
    return h('div', { class: 'livre-ref-row' + (asCard ? ' card' : '') },
      h('span', { class: 'small muted', text: 'Ce texte évoque un livre de la librairie.' }), btn);
  }
  function livrePopup(b, opener) {
    const more = h('div', { class: 'lp-more' });
    const fill = () => {
      const f = b.fiche;
      more.replaceChildren(...(f ? [
        h('h3', { text: 'Sans rien dévoiler' }), h('p', { text: f.avant.resume }),
        h('h3', { text: 'L\'auteur et le livre' }), h('p', { text: f.auteur[0] })] : []));
    };
    fill();
    // Fiche dans son propre fichier : chargée à la demande (hors ligne, on garde le résumé court)
    if (!b.fiche && window.LettresBank.ficheSrc(b.id)) window.LettresBank.loadFiches([b.id]).then(() => { if (more.isConnected) fill(); });
    const shelf = h('button', { class: 'btn', type: 'button' });
    const drawShelf = () => {
      const m = S.load().livres[b.id];
      shelf.textContent = m ? `${STATUTS[m.statut]} : déjà sur ton étagère` : '🔖 Ranger dans « À lire »';
      shelf.disabled = !!m;
    };
    shelf.onclick = () => { setLivre(b.id, cur => ({ ...cur, statut: 'envie' })); toast('Rangé sur ton étagère, dans « À lire ».'); drawShelf(); };
    drawShelf();
    const close = modal(h('div', { class: 'livre-pop' },
      h('div', { class: 'lp-head' }, bookCover(b),
        h('div', {},
          h('div', { class: 'eyebrow', text: 'Un livre de la librairie' }),
          h('h2', { text: b.titre }),
          h('p', { class: 'work-author' }, auteurLink(b.auteur, { onclick: () => { livreRetour = location.hash; close(); } }), ` · ${b.pays} · ${b.annee}`),
          h('p', { class: 'lp-facts small muted', text: `Dès ${b.age} ans · ${niveauLabel(b.niveau)} · ≈ ${b.heures} h de lecture` }))),
      h('p', { class: 'lead', text: b.pitch }),
      more,
      h('div', { class: 'ex-actions' },
        h('a', { class: 'btn primary', href: `#/livre/${b.id}`, text: 'Voir la fiche du livre →',
          onclick: e => { e.preventDefault(); livreRetour = location.hash; close(); location.hash = `#/livre/${b.id}`; } }),
        shelf)),
    { onClose: () => { if (opener && opener.isConnected) opener.focus(); } });
  }
  /** Mini-quiz après la lecture : trois bonnes réponses débloquent la carte d'auteur. */
  function quizBox(b) {
    const f = b.fiche;
    if (!f.quiz || !f.quiz.length) return null;
    const box = h('div', { class: 'quiz mt' });
    const draw = () => {
      const mine = S.load().livres[b.id];
      if (mine && mine.quiz) { box.replaceChildren(h('h3', { text: '🃏 Carte d\'auteur débloquée' }), authorCard(b)); return; }
      const picks = [];
      const rows = f.quiz.map((q, qi) => {
        // Choix mélangés à chaque essai (dans les données, la bonne réponse est souvent la première)
        const order = q.choix.map((c, ci) => ({ ci, r: Math.random() })).sort((a, z) => a.r - z.r).map(x => x.ci);
        const btns = order.map(ci => h('button', { class: 'choice sm', type: 'button', text: q.choix[ci], onclick: () => {
          if (picks[qi] !== undefined) return;
          picks[qi] = ci;
          btns.forEach((x, k) => { x.disabled = true; if (order[k] === q.ok) { x.classList.add('right'); x.prepend('✓ '); } else if (order[k] === ci) { x.classList.add('wrong'); x.prepend('✗ '); } });
          if (picks.filter(x => x !== undefined).length === f.quiz.length) {
            const ok = f.quiz.every((qq, k) => picks[k] === qq.ok);
            if (ok) { setLivre(b.id, cur => ({ ...cur, quiz: true, statut: 'lu', jour: cur.jour || E.today() })); toast('🃏 Carte d\'auteur débloquée !'); setTimeout(draw, 900); }
            else box.appendChild(h('p', { class: 'mt' }, 'Presque ! ', h('button', { class: 'btn sm', type: 'button', text: 'Réessayer', onclick: draw })));
          }
        } }));
        return h('div', { class: 'quiz-q' }, h('p', { text: `${qi + 1}. ${q.q}` }), h('div', { class: 'quiz-choices' }, btns));
      });
      box.replaceChildren(h('h3', { text: 'Le quiz du lecteur' }),
        h('p', { class: 'small muted', text: 'Tu as fini le livre ? Trois bonnes réponses débloquent la carte de l\'auteur pour ta frise des siècles.' }), ...rows);
    };
    draw();
    return box;
  }
  function authorCard(b) {
    const c = b.fiche && b.fiche.carte;
    if (!c) return null;
    return h('div', { class: `author-card cov-${b.couleur || 1}` },
      h('div', { class: 'ac-top', text: romain(siecle(b)) }),
      h('div', { class: 'ac-nm' }, window.LettresBank.auteurSrc(window.LettresBank.auteurId(b.auteur))
        ? h('a', { href: `#/auteur/${window.LettresBank.auteurId(b.auteur)}`, text: c.nom }) : c.nom),
      h('div', { class: 'ac-dt', text: c.dates }),
      h('p', { class: 'ac-ft', text: c.fait }));
  }
  /** Avis de l'élève sur un livre lu : note, avis, citation préférée (gardés sur l'appareil). */
  function reviewCard(b, mine) {
    let note = mine.note || 0;
    const starBtns = [1, 2, 3, 4, 5].map(n => h('button', { class: 'star-btn' + (n <= note ? ' on' : ''), type: 'button', 'aria-label': `${n} étoile${n > 1 ? 's' : ''}`, text: '★',
      'aria-pressed': String(n === note),
      onclick: () => { note = n; starBtns.forEach((s, i) => { s.classList.toggle('on', i < n); s.setAttribute('aria-pressed', String(i + 1 === n)); }); setLivre(b.id, cur => ({ ...cur, note })); toast(`Note enregistrée : ${plural(n, 'étoile')}.`); } }));
    const avis = h('textarea', { class: 'field', id: `avis-${b.id}`, rows: '3', maxlength: String(S.AVIS_MAX), placeholder: 'Ce que tu as aimé, ce qui t\'a surpris, à qui tu le conseillerais…' });
    avis.value = mine.avis || '';
    const cit = h('input', { class: 'field', id: `citation-${b.id}`, type: 'text', maxlength: String(S.CITATION_MAX), placeholder: 'Une phrase que tu veux garder' });
    cit.value = mine.citation || '';
    return h('div', { class: 'card review-card mt' },
      h('div', { class: 'exl', 'aria-hidden': 'true' }, 'EX', h('br'), 'LIBRIS'),
      h('div', {},
        h('h3', { text: 'Mon avis' }),
        h('div', { class: 'star-row', role: 'group', 'aria-label': 'Ma note' }, starBtns),
        h('label', { class: 'small muted', for: `avis-${b.id}`, text: 'Mon avis' }), avis,
        h('label', { class: 'small muted', for: `citation-${b.id}`, text: 'Ma citation préférée' }), cit,
        h('button', { class: 'btn primary sm mt', type: 'button', text: 'Enregistrer', onclick: () => {
          setLivre(b.id, cur => ({ ...cur, note, avis: avis.value, citation: cit.value }));
          toast('Avis enregistré sur ton étagère.');
        } })));
  }

  /** Badges de lecteur, calculés depuis l'étagère (aucun trophée : la lecture se déclare, elle ne se vérifie pas). */
  function readerBadges(lus, cartes) {
    const pays = new Set(lus.map(b => b.pays)).size;
    const siecles = new Set(lus.map(siecle)).size;
    const genres = new Set(lus.flatMap(b => b.genres)).size;
    return [
      ['📗', 'Premier livre', 'un livre lu', lus.length, 1],
      ['🌍', 'Tour du monde', 'des livres de 5 pays', pays, 5],
      ['⏳', 'Voyageur du temps', 'des livres de 3 siècles', siecles, 3],
      ['🎨', 'Touche-à-tout', '5 envies différentes', genres, 5],
      ['🃏', 'Collectionneur', '3 cartes d\'auteur', cartes, 3]
    ].map(([ic, nm, goal, have, need]) => h('span', { class: 'bdg' + (have >= need ? '' : ' off'), title: goal },
      h('i', { text: ic }), have >= need ? nm : `${nm} · ${Math.min(have, need)}/${need}`));
  }
  function renderEtagere(tried) {
    const d = S.load();
    const entries = Object.entries(d.livres).map(([id, m]) => ({ b: livreById(id), m })).filter(x => x.b);
    // Les cartes d'auteur sont dans les fiches : charger celles des livres dont le quiz est réussi
    const need = entries.filter(x => x.m.quiz && !x.b.fiche && window.LettresBank.ficheSrc(x.b.id)).map(x => x.b.id);
    if (need.length && !tried) {
      const here = location.hash;
      window.LettresBank.loadFiches(need).then(() => { if (location.hash === here) renderEtagere(true); });
      return;
    }
    const by = st => entries.filter(x => x.m.statut === st);
    const lus = by('lu').map(x => x.b);
    const cartes = entries.filter(x => x.m.quiz && x.b.fiche && x.b.fiche.carte);
    const shelf = (title, list) => list.length ? h('div', {},
      h('div', { class: 'shelf-title', text: title }),
      h('div', { class: 'shelf' }, h('div', { class: 'shelf-books' }, list.map(x => bookTile(x.b,
        x.m.statut === 'lu' && x.m.note ? h('div', { class: 'bt-s stars-gold', text: '★'.repeat(x.m.note) + '☆'.repeat(5 - x.m.note) }) : h('div', { class: 'bt-s', text: STATUTS[x.m.statut] })))))) : null;
    const reviews = by('lu').filter(x => x.m.avis || x.m.citation);
    const centuries = ['antiquite', 'moyen-age', 16, 17, 18, 19, 20, 21];

    setScreen('livres',
      h('div', { class: 'lib-top' },
        h('div', {}, h('div', { class: 'eyebrow', text: 'Ma bibliothèque' }), h('h1', { text: 'Mon étagère' })),
        h('div', { class: 'kpis' },
          h('div', { class: 'kpi' }, h('b', { text: String(by('lu').length) }), h('small', { text: 'lus' })),
          h('div', { class: 'kpi' }, h('b', { text: String(by('encours').length) }), h('small', { text: 'en cours' })),
          h('div', { class: 'kpi' }, h('b', { text: String(by('envie').length) }), h('small', { text: 'à lire' })))),
      entries.length ? null : h('div', { class: 'card empty' }, 'Ton étagère est vide. Choisis un livre dans ', h('a', { href: '#/livres', text: 'la librairie' }), ' et range-le ici.'),
      shelf('En cours', by('encours')), shelf('À lire', by('envie')), shelf('Lus', by('lu')),
      reviews.length ? h('div', {}, h('h2', { class: 'mt', text: 'Mes avis' }), reviews.map(x => h('a', { class: 'card review-line', href: `#/livre/${x.b.id}` },
        h('b', { class: 'serif', text: x.b.titre }), x.m.note ? h('span', { class: 'stars-gold', text: ' ' + '★'.repeat(x.m.note) }) : null,
        x.m.avis ? h('p', { class: 'rv-avis', text: x.m.avis }) : null,
        x.m.citation ? h('p', { class: 'rv-cit', text: `« ${x.m.citation} »` }) : null,
        x.m.jour ? h('span', { class: 'small muted', text: `Lu le ${x.m.jour.split('-').reverse().join('/')}` }) : null))) : null,
      h('h2', { class: 'mt', text: 'Ma frise des siècles' }),
      h('div', { class: 'timeline' }, centuries.map(c => {
        const auteurs = [...new Set(lus.filter(b => siecle(b) === c).map(b => b.auteur))];
        return h('div', { class: 'cent' + (auteurs.length ? ' has' : '') }, h('b', { text: romain(c) }), auteurs.length ? auteurs.flatMap((a, i) => [i ? ', ' : null, auteurLink(a)]) : 'à découvrir');
      })),
      h('h2', { class: 'mt', text: 'Mes badges de lecteur' }),
      h('div', { class: 'badges' }, readerBadges(lus, cartes.length)),
      h('h2', { class: 'mt', text: 'Mes cartes d\'auteur' }),
      cartes.length ? h('div', { class: 'author-grid' }, cartes.map(x => authorCard(x.b)))
        : h('p', { class: 'muted', text: 'Termine le quiz du lecteur, à la fin d\'une fiche, pour gagner la carte de son auteur.' }),
      h('p', { class: 'small muted mt', text: 'Ton étagère reste sur cet appareil. Pense à sauvegarder ta progression dans les réglages.' }));
  }

  // ---------------------------------------------------------------------------------------------
  // Premier lancement : centres d'intérêt
  // ---------------------------------------------------------------------------------------------
  function onboarding() {
    const chosen = new Set();
    const go = h('button', { class: 'btn primary block', type: 'button', text: 'C\'est parti !', disabled: true, onclick: () => {
      S.update(d => { d.user.interests = [...chosen]; d.user.onboarded = true; return d; });
      close();
      route();
    } });
    const close = modal(h('div', {},
      h('div', { class: 'eyebrow', text: 'Bienvenue à l\'Établi' }),
      h('h2', { text: 'Qu\'est-ce qui te plaît ?' }),
      h('p', { class: 'muted', text: 'Choisis au moins un thème : tes exercices et tes dictées parleront de ce que tu aimes. Tu pourras changer d\'avis dans les réglages.' }),
      interestChips([], (id, on) => { if (on) chosen.add(id); else chosen.delete(id); go.disabled = chosen.size === 0; }),
      h('p', { class: 'small muted mt' }, 'Lire est difficile pour toi ? ',
        h('button', { class: 'chip-toggle sm dys-sample', type: 'button', 'aria-pressed': String(dysChoice() === '1'), text: 'Police OpenDyslexic',
          onclick: ev => { const on = dysChoice() !== '1'; applyDys(on ? '1' : '0'); ev.currentTarget.setAttribute('aria-pressed', String(on)); } })),
      h('p'), go), { noClose: true });
  }

  // ---------------------------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------------------------
  /** Décode un morceau d'adresse sans planter sur un « % » isolé (#/quete/%E0). */
  const decodeArg = v => { try { return decodeURIComponent(v || ''); } catch (e) { return ''; } };
  /** Étiquette connue de la taxonomie (jamais « constructor » ou « __proto__ »). */
  const knownTag = tag => Object.prototype.hasOwnProperty.call(window.LETTRES_TAXONOMY || {}, tag);
  function route() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
    const [name, arg] = parts;
    // « Ma route » mène à la dernière route parcourue
    const lastT = E.findTerre(S.load().user.lastTerre);
    const navRoute = document.querySelector('nav.tabs a[data-nav="route"]');
    if (navRoute) navRoute.setAttribute('href', `#/rayon/${name === 'rayon' && arg ? arg : lastT ? lastT.rayon.id : 'homophones'}`);
    const st = E.state;
    if (name !== 'livre' && name !== 'auteur') livreRetour = null;
    // Premier lancement : les thèmes avant les exercices. Un lien vers la librairie s'ouvre sans rien demander.
    if (!S.load().user.onboarded && !['livres', 'livre', 'auteur', 'etagere', 'reglages'].includes(name)) {
      renderHome();
      refreshHeader();
      if (!openModals.size) onboarding();
      return;
    }
    if (name !== 'dictee') releaseAudio();
    // Les phrases d'une terre (ou d'une route, pour une quête) se chargent à la demande
    const need = ['terre', 'test', 'gardien'].includes(name) ? E.missingFor([arg])
      : name === 'quete' || name === 'entrainement' ? (knownTag(decodeArg(arg)) ? E.missingForTag(decodeArg(arg)) : [])
        : name === 'dictee' ? window.LettresBank.dicteeFiles(E.findDictee(arg)) : [];
    if (need.length) {
      setScreen(name === 'quete' || name === 'entrainement' ? 'carnet' : 'route', h('div', { class: 'card empty', role: 'status', text: name === 'dictee' ? 'Chargement de la dictée…' : 'Chargement des phrases…' }));
      const hash = location.hash;
      window.LettresBank.loadFiles(need).then(() => { if (location.hash === hash) route(); },
        () => { if (location.hash === hash) setScreen('route', h('div', { class: 'card empty', role: 'alert' }, `Impossible de charger ${name === 'dictee' ? 'cette dictée' : 'ces phrases'}. Vérifie ta connexion, puis `, h('a', { href: hash, text: 'réessaie', onclick: ev => { ev.preventDefault(); route(); } }), '.')); });
      return;
    }
    // Reprise d'une série en cours (on peut quitter l'écran et revenir) : la question suivante est jouable
    const resume = (mode, key, val, practice) => {
      if (!st || st.mode !== mode || st[key] !== val || st.done || (mode === 'quest' && !!st.practice !== !!practice)) return false;
      if (st.answered) E.next();
      renderExercise();
      return true;
    };
    if (name === 'rayon') renderRoute(arg);
    else if (name === 'terre') {
      if (!E.isTerreOpen(arg)) { location.hash = routeHref(arg); return; }
      if (E.findTerre(arg).terre.dictees) { location.hash = `#/salle/${arg}`; return; }
      if (!resume('terre', 'terreId', arg)) {
        if (E.placementAvailable(arg)) renderTerreDoor(arg);
        else { E.startTerre(arg); renderExercise(); }
      }
    } else if (name === 'test') {
      if (!resume('placement', 'terreId', arg)) {
        if (!E.isTerreOpen(arg) || !E.bankOf(arg).length || !E.placementAvailable(arg)) { location.hash = `#/terre/${arg}`; return; }
        E.startPlacement(arg);
        renderExercise();
      }
    } else if (name === 'gardien') {
      if (!resume('gardien', 'terreId', arg)) {
        if (!E.isTerreOpen(arg) || !E.bankOf(arg).length || !E.gardienAvailable(arg)) { location.hash = routeHref(arg); return; }
        E.startGardien(arg);
        renderExercise();
      }
    } else if (name === 'quete') {
      const tag = decodeArg(arg);
      if (!resume('quest', 'tag', tag)) {
        if (!knownTag(tag) || !E.questItems(tag).length || !E.questAvailable(S.load().gaps[tag])) { location.hash = '#/carnet'; return; }
        E.startQuest(tag);
        renderExercise();
      }
    } else if (name === 'entrainement') {
      const tag = decodeArg(arg);
      if (!resume('quest', 'tag', tag, true)) {
        if (!knownTag(tag) || !E.questItems(tag).length) { location.hash = '#/carnet'; return; }
        E.startQuest(tag, true);
        renderExercise();
      }
    } else if (name === 'dictees') { location.hash = '#/rayon/dictees'; return; }
    else if (name === 'salle') {
      if (!E.isTerreOpen(arg) || !E.findTerre(arg).terre.dictees) { location.hash = '#/rayon/dictees'; return; }
      renderSalle(arg);
    } else if (name === 'dictee') { releaseAudio(); renderDictee(arg); }
    else if (name === 'livres') renderLivres(arg);
    else if (name === 'livre') {
      if (!livreById(arg)) { location.hash = '#/livres'; return; }
      renderLivre(arg);
    } else if (name === 'auteur') {
      if (!window.LettresBank.auteurSrc(arg)) { location.hash = '#/livres'; return; }
      renderAuteur(arg);
    } else if (name === 'etagere') renderEtagere();
    else if (name === 'astuces') renderAstuces();
    else if (name === 'carnet') renderCarnet();
    else if (name === 'reglages') renderReglages();
    else renderHome();
    refreshHeader();
  }

  document.getElementById('themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const dark = cur ? cur === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(dark ? 'light' : 'dark');
  });
  window.addEventListener('hashchange', () => { [...openModals].forEach(close => close()); route(); });
  // Lien d'évitement : met le focus sur le contenu sans toucher à l'adresse (#/…)
  const skip = document.getElementById('skipLink');
  if (skip) skip.addEventListener('click', e => { e.preventDefault(); app.focus(); });
  applyPalette();
  S.update(d => E.syncDictees(d)); // étoiles des anciennes dictées réussies, rangées dans les salles 2, 6 et 10
  route();
  // Certains navigateurs posent une question à l'élève : seulement quand il a une progression à protéger
  if (S.load().stats.answers >= 20) S.askPersist();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne indisponible : le site fonctionne quand même */ });
    // Nouvelle version du site installée : un bandeau propose de recharger (jamais au milieu d'une dictée sans le demander)
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || document.querySelector('.update-bar')) return;
      document.body.appendChild(h('div', { class: 'update-bar', role: 'status' }, 'Nouvelle version prête. ',
        h('button', { class: 'btn sm primary', type: 'button', text: 'Recharger', onclick: () => location.reload() })));
    });
  }

  window.LettresApp = { route, refreshHeader };
})();
