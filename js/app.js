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
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    children.flat().forEach(c => {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return el;
  }
  const fmt = n => Number(n).toLocaleString('fr-FR');
  const plural = (n, s, p) => `${n} ${n > 1 ? (p || s + 's') : s}`;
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
  function setScreen(nav, ...nodes) {
    app.replaceChildren(...nodes);
    document.querySelectorAll('nav.tabs a').forEach(a => {
      if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  }
  function refreshHeader() {
    const d = S.load();
    document.getElementById('hdrTrophies').textContent = `🏆 ${fmt(d.user.trophies)}`;
    document.getElementById('hdrStreak').textContent = `🔥 ${d.user.streak} j`;
  }
  let toastTimer = null;
  function toast(msg) {
    document.querySelectorAll('.toast').forEach(t => t.remove());
    const t = h('div', { class: 'toast', role: 'status', text: msg });
    document.body.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), 3200);
  }
  function modal(content, opts = {}) {
    const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); if (opts.onClose) opts.onClose(); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    const box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true' },
      opts.noClose ? null : h('button', { class: 'icon-btn close', type: 'button', 'aria-label': 'Fermer', onclick: close, text: '✕' }),
      content);
    const ov = h('div', { class: 'overlay', onclick: e => { if (e.target === ov && !opts.noClose) close(); } }, box);
    document.body.appendChild(ov);
    if (!opts.noClose) document.addEventListener('keydown', onKey);
    const f = box.querySelector('button.primary, input, button');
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

  // ---------------------------------------------------------------------------------------------
  // Cartes astuces
  // ---------------------------------------------------------------------------------------------
  function levelRow(id) {
    const a = S.load().astuces[id];
    const lvl = E.astuceLevel(a);
    const on = { bronze: 1, argent: 2, or: 3 }[lvl] || 0;
    const done = a ? a.days.length : 0;
    const next = lvl === 'bronze' ? `Réussis ce sosie sur 2 autres jours pour l'argent (${done}/2).`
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
      a.others ? h('p', { class: 'why' }, h('b', { text: 'Et les autres sosies ? ' }), a.others) : null,
      h('div', { class: 'trap' }, '⚠️ ', h('b', { text: 'Piège : ' }), a.trap),
      levelRow(id));
  }

  // ---------------------------------------------------------------------------------------------
  // Accueil
  // ---------------------------------------------------------------------------------------------
  function routeStars(rayon) {
    const d = S.load();
    let got = 0;
    rayon.terres.forEach(t => { got += E.countValidatedTiers(d.terres[t.id] || S.emptyTerre()); });
    return { got, total: rayon.terres.length * 4 };
  }
  function astuceOfTheDay() {
    const ids = Object.keys(window.LETTRES_ASTUCES);
    const day = Math.floor(E.now() / 86400000);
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
      return h('div', { class: 'card gap' },
        h('span', { class: 'bar fam-' + fam.color }),
        h('div', {},
          h('b', { text: tx.label }),
          h('span', { class: 'muted small', text: `${plural(g.n, 'faute')} · ${plural(g.days.length, 'jour')} · ${fam.label}` }),
          h('div', { class: 'row' },
            open
              ? h('a', { class: 'btn sm dark', href: `#/quete/${tag}`, text: `Quête · ${E.QUEST.SIZE} phrases` })
              : h('span', { class: 'muted small', text: 'À surveiller : la quête s\'ouvre après 3 fautes sur 2 jours.' }))));
    });
  }
  function renderHome() {
    const d = S.load();
    const last = d.user.lastTerre && E.findTerre(d.user.lastTerre) ? d.user.lastTerre : 'homo-1';
    const tip = astuceOfTheDay();
    const hero = h('div', { class: 'hero' },
      h('div', {},
        h('div', { class: 'eyebrow', text: 'Votre librairie d\'écriture' }),
        h('h1', {}, 'Écrire sans fautes,', h('br'), 'lire avec plaisir.'),
        h('p', { class: 'lead' }, 'Des routes à parcourir pour ne plus confondre ', h('em', { text: 'a' }), ' et ', h('em', { text: 'à' }),
          ', des astuces à collectionner, et bientôt des centaines de livres choisis pour donner envie de lire.'),
        h('div', { class: 'hero-actions' },
          h('a', { class: 'btn primary', href: `#/terre/${last}`, text: d.stats.answers ? 'Reprendre ma route' : 'Commencer' }),
          h('a', { class: 'btn', href: '#/rayon/homophones', text: 'Voir la route des Sosies' }))),
      h('div', { class: 'panel-dark' },
        h('div', {}, h('div', { class: 'eyebrow', text: 'Astuce du jour' }),
          h('p', { class: 'big', text: window.LETTRES_ASTUCES[tip].test }),
          h('p', { class: 'small', text: `Pour ne plus confondre ${window.LETTRES_ASTUCES[tip].title}.` })),
        h('div', {}, h('a', { class: 'btn sm', href: '#/astuces', text: 'Toutes mes astuces' }))));

    const rayons = h('div', { class: 'rayons' }, window.LETTRES_RAYONS.map((r, i) => {
      const playable = r.terres.some(t => t.bank);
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
      h('div', { class: 'gaps' }, gapCards(3)));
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
      const open = E.isTerreOpen(t.id);
      const done = n >= 4 && p.chestOpened;
      let cls = 'locked', node = String(i + 1);
      if (done) { cls = 'done'; node = '✓'; }
      else if (open && !currentSet) { cls = 'current'; currentSet = true; }
      const emb = t.img
        ? h('div', { class: 'emb' }, h('img', { src: `${t.img}-mini.webp`, alt: '', width: '56', height: '56', loading: 'lazy' }))
        : h('div', { class: 'emb', 'aria-hidden': 'true', text: t.emoji });
      let chip = null;
      if (!t.bank) chip = h('span', { class: 'reward', text: (t.gate || 0) > have ? `🔒 ${fmt(t.gate)} 🏆 · en préparation` : 'En préparation' });
      else if (!open) chip = h('span', { class: 'reward', text: `🔒 ${fmt(t.gate)} 🏆` });
      else if (n >= 4 && !p.chestOpened) chip = h('span', { class: 'reward' }, face(t.gardien), `${t.gardien ? t.gardien.name : 'Le gardien'} t'attend`);
      else if (done) chip = h('span', { class: 'reward' }, objet('coffre-ouvert'), 'coffre ouvert');
      const right = h('div', { class: 'right' }, t.bank ? stars(n) : null, chip ? h('div', {}, chip) : null);
      const card = h('div', { class: 'card' }, emb,
        h('div', {}, h('div', { class: 'nm', text: t.name }), h('div', { class: 'sub', text: t.sub }),
          cls === 'current' ? h('span', { class: 'btn sm primary', text: n >= 4 ? 'Défier le gardien' : (p.attempts ? 'Continuer' : 'Commencer') }) : null),
        right);
      const inner = [h('div', { class: 'node', 'aria-hidden': 'true', text: node }), card];
      return open
        ? h('a', { class: `stop ${cls}`, href: `#/terre/${t.id}`, 'aria-label': `${t.name}, ${n} étoiles sur 4` }, inner)
        : h('div', { class: `stop ${cls}` }, inner);
    });
    const prevGate = gate ? Math.max(0, ...r.terres.filter(t => (t.gate || 0) <= have).map(t => t.gate || 0)) : 0;
    setScreen('route',
      h('div', { class: 'route-top' },
        h('div', {}, h('div', { class: 'eyebrow', text: `Rayon ${r.name}` }), h('h2', { text: r.route }), h('p', { class: 'muted', text: r.intro || '' })),
        h('div', { class: 'meter' },
          h('div', { class: 'row' }, h('b', { text: `🏆 ${fmt(have)} trophées` }),
            h('span', { class: 'muted', text: gate ? `${gate.name.replace(/^(La |Le |L')/, '')} à ${fmt(gate.gate)}` : 'Toutes les terres sont ouvertes' })),
          bar('track', gate ? (100 * (have - prevGate)) / (gate.gate - prevGate) : 100),
          h('div', { class: 'small muted', text: `⭐ ${st.got} / ${st.total} étoiles` }))),
      h('div', { class: 'road' }, stops),
      h('p', { class: 'note', text: 'Chaque bonne réponse rapporte des trophées : ils ouvrent les terres suivantes, et on n\'en perd jamais. Chaque terre compte 4 étoiles ; après les 4 étoiles, bats le gardien pour ouvrir le coffre.' }));
  }

  // ---------------------------------------------------------------------------------------------
  // Entrée d'une terre : test de positionnement proposé à la première visite
  // ---------------------------------------------------------------------------------------------
  function renderTerreDoor(terreId) {
    const f = E.findTerre(terreId);
    setScreen('route', h('div', { class: 'ex' },
      h('div', { class: 'terre-banner' },
        f.terre.img ? h('img', { src: `${f.terre.img}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
        h('div', {}, h('div', { class: 'eyebrow', text: 'Nouvelle terre' }), h('h2', { text: f.terre.name }), h('span', { class: 'muted', text: f.terre.sub }))),
      h('div', { class: 'card' },
        h('h3', { text: 'Tu connais déjà ces sosies ?' }),
        h('p', { class: 'muted', text: `Fais le test express : ${E.PLACEMENT.PER_TIER} phrases par étoile. Chaque série réussie sans faute te donne l'étoile directement. Le test ne se fait qu'une fois.` }),
        h('div', { class: 'row' },
          h('a', { class: 'btn primary', href: `#/test/${terreId}`, text: 'Faire le test express' }),
          h('button', { class: 'btn', type: 'button', text: 'Commencer depuis le début', onclick: () => {
            S.update(d => { const p = d.terres[terreId] || S.emptyTerre(); p.placed = true; d.terres[terreId] = p; return d; });
            E.startTerre(terreId);
            renderExercise();
          } })))));
  }

  // ---------------------------------------------------------------------------------------------
  // Exercice (terre, quête, gardien, test de positionnement)
  // ---------------------------------------------------------------------------------------------
  const SERIES = {
    quest: { eyebrow: 'Quête de remédiation', rule: () => `${E.QUEST.PASS} bonnes réponses effacent la lacune` },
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
      return h('div', { class: 'terre-banner' },
        pic ? h('img', { src: `${pic}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
        h('div', {}, h('div', { class: 'eyebrow', text: s.mode === 'gardien' && tf.gardien ? `${SERIES[s.mode].eyebrow} · ${tf.gardien.name}` : SERIES[s.mode].eyebrow }),
          h('h2', { text: title }),
          h('span', { class: 'muted small', text: `Question ${Math.min(s.results.length + 1, s.queue.length)} sur ${s.queue.length} · ${SERIES[s.mode].rule()}` })));
    }
    const f = E.findTerre(s.terreId);
    const st = E.terreStatus(s.terreId);
    const dots = h('div', { class: 'dots', 'aria-label': 'Tes dernières réponses' });
    for (let i = 0; i < E.PROGRESSION.WINDOW; i++) dots.appendChild(h('span', { class: 'dot ' + (st.marks[i] || '') }));
    return h('div', { class: 'terre-banner' },
      f.terre.img ? h('img', { src: `${f.terre.img}-mini.webp`, alt: '', width: '64', height: '64' }) : null,
      h('div', {},
        h('div', { class: 'eyebrow', text: f.terre.name }),
        h('div', { class: 'row' }, stars(st.stars),
          h('span', { class: 'muted small', text: st.complete
            ? (st.gardienBeaten ? 'Terre conquise : entraînement libre' : '4 étoiles : le gardien t\'attend !')
            : `Étoile ${st.tier} : encore ${plural(st.remaining, 'bonne réponse')}` }),
          st.complete && !st.gardienBeaten ? h('a', { class: 'btn sm dark', href: `#/gardien/${s.terreId}`, text: '🛡️ Défier le gardien' }) : null),
        st.complete ? null : dots));
  }

  const ACCENTS = ['à', 'â', 'é', 'è', 'ê', 'ë', 'î', 'ï', 'ô', 'ù', 'û', 'ç', 'œ'];
  function accentPad(input) {
    return h('div', { class: 'accent-pad', role: 'group', 'aria-label': 'Lettres accentuées' }, ACCENTS.map(c => h('button', {
      class: 'accent-key', type: 'button', text: c, tabindex: '-1',
      onmousedown: e => e.preventDefault(),
      onclick: () => {
        if (input.disabled) return;
        const a = input.selectionStart == null ? input.value.length : input.selectionStart;
        const b = input.selectionEnd == null ? a : input.selectionEnd;
        input.value = input.value.slice(0, a) + c + input.value.slice(b);
        input.focus();
        input.setSelectionRange(a + c.length, a + c.length);
      }
    })));
  }

  function renderExercise() {
    const s = E.state;
    const item = s.item;
    if (!item) {
      if (s.done) { showSeriesEnd(s.done); return; }
      setScreen('route', h('div', { class: 'card empty' }, 'Cette terre est encore en préparation. ', h('a', { href: '#/rayon/homophones', text: 'Retour à la route' })));
      return;
    }
    const th = interestOf(item.theme);
    const p = sentenceParts(item);
    const blank = h('span', { class: 'blank', text: ' ? ' });
    const sentence = h('p', { class: 'sentence' }, p.before, blank, p.after);
    const zone = h('div', { class: 'ex-result' });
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
        if (res.diff) {
          zone.appendChild(h('p', { class: 'diff', 'aria-label': `Ta réponse : ${given}` },
            res.diff.map(seg => h('span', { class: seg.op === 'same' ? '' : seg.op, text: seg.s }))));
        }
        zone.appendChild(astuceCard(res.astuce, item));
      }
      const nextBtn = h('button', { class: 'btn primary', type: 'button', text: res.done ? 'Voir le résultat' : 'Phrase suivante →', onclick: goNext });
      zone.appendChild(h('div', { class: 'ex-actions' }, nextBtn));
      nextBtn.focus();
      if (res.astuceUnlocked) toast(`Nouvelle carte astuce : ${window.LETTRES_ASTUCES[res.astuce].title} 💡`);
      if (res.astuceLevelUp) toast(`Carte astuce ${window.LETTRES_ASTUCES[res.astuce].title} : niveau ${res.astuceLevelUp} !`);
      if (res.newStar && !res.gardienReady) toast(`⭐ Nouvelle étoile ! (+${E.TROPHIES.STAR} 🏆)`);
      if (res.gardienReady) showGardienReady();
    };
    const goNext = () => {
      if (s.done) { showSeriesEnd(s.done); return; }
      E.next();
      renderExercise();
    };

    if (item.kind === 'mcq') {
      controls = h('div', { class: 'choice-row' }, item.options.map(o => h('button', {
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
      const input = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Ta réponse', placeholder: 'Écris le mot manquant' });
      const valid = h('button', { class: 'btn primary', type: 'submit', text: 'Valider' });
      const form = h('form', { class: 'answer-input', onsubmit: ev => {
        ev.preventDefault();
        if (s.answered) { goNext(); return; }
        const res = E.submit(input.value);
        if (!res) return;
        if (res.empty) { toast('Écris d\'abord ta réponse.'); input.focus(); return; }
        input.disabled = true; valid.disabled = true;
        onResult(res, input.value);
      } }, input, valid);
      controls = h('div', {}, form, accentPad(input));
      setTimeout(() => input.focus(), 0);
    }

    setScreen(s.mode === 'quest' ? 'carnet' : 'route',
      h('div', { class: 'ex' }, banner(),
        h('div', { class: 'card' },
          h('p', { class: 'muted center small' }, item.isReview ? '🔁 Petit rappel · ' : '', th ? `Thème · ${th.label} ${th.emoji}` : ''),
          sentence, controls, zone),
        s.mode === 'terre' ? h('p', { class: 'center' }, h('a', { class: 'small', href: '#/rayon/homophones', text: '← Retour à la route' })) : null));
  }

  function showGardienReady() {
    const id = E.state.terreId;
    const t = E.findTerre(id).terre;
    const g = t.gardien;
    const close = modal(h('div', { class: 'center' },
      g ? bigPicture(`${g.img}.webp`, g.name) : h('div', { class: 'chest', 'aria-hidden': 'true', text: '🛡️' }),
      h('h2', { text: '4 étoiles !' }),
      h('p', { text: `${g ? g.name : 'Le gardien'}, gardien de ${t.name}, t'attend : ${E.GARDIEN.SIZE} phrases de toute la terre, ${E.GARDIEN.PASS} justes pour ouvrir le coffre.` }),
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
      title = q.passed ? 'Lacune effacée !' : 'Encore un petit effort';
      text = q.passed ? `${q.good} bonnes réponses sur ${q.total} : ce point disparaît de ton carnet. +${q.trophies} 🏆`
        : `${q.good} bonnes réponses sur ${q.total}. Relis la carte astuce et retente la quête quand tu veux.`;
      back = '#/carnet'; backLabel = 'Retour au carnet';
    } else if (q.kind === 'gardien') {
      icon = q.passed ? '🎁' : '🛡️';
      const g = E.findTerre(s.terreId).terre.gardien;
      pic = q.passed ? bigPicture('img/objets/coffre-ouvert-mini.webp') : (g ? bigPicture(`${g.img}.webp`, g.name) : null);
      title = q.passed ? 'Gardien vaincu, coffre ouvert !' : `${g ? g.name : 'Le gardien'} résiste`;
      text = q.passed ? `${q.good} sur ${q.total} ! +${q.trophies} 🏆${q.astuces.length ? ' et de nouvelles cartes astuces' : ''}. La terre est conquise.`
        : `${q.good} sur ${q.total} : il en faut ${q.need}. Entraîne-toi encore un peu dans la terre et reviens le défier.`;
      back = `#/rayon/${E.findTerre(s.terreId).rayon.id}`; backLabel = 'Retour à la route';
    } else {
      icon = q.tiers ? '⭐' : '🌱';
      title = q.tiers ? `${plural(q.tiers, 'étoile')} d'office !` : 'On commence au début';
      text = q.tiers ? `Tu connais déjà bien ces sosies : ${plural(q.tiers, 'étoile')} validée${q.tiers > 1 ? 's' : ''}, +${q.trophies} 🏆. La suite t'attend.`
        : 'Pas de souci : la terre commence par les bases, et chaque bonne réponse rapporte des trophées.';
      back = `#/terre/${s.terreId}`; backLabel = 'Continuer la terre';
    }
    refreshHeader();
    const go = () => {
      close();
      if (q.kind === 'placement') { E.startTerre(s.terreId); renderExercise(); location.hash = back; } else location.hash = back;
    };
    const close = modal(h('div', { class: 'center' },
      pic || h('div', { class: 'chest', 'aria-hidden': 'true', text: icon }),
      h('h2', { text: title }), h('p', { text }),
      h('button', { class: 'btn primary', type: 'button', text: backLabel, onclick: go })), { noClose: true });
  }

  // ---------------------------------------------------------------------------------------------
  // Astuces, carnet, réglages
  // ---------------------------------------------------------------------------------------------
  function renderAstuces() {
    const d = S.load();
    const ids = Object.keys(window.LETTRES_ASTUCES);
    const got = ids.filter(id => d.astuces[id]).length;
    setScreen('astuces',
      h('div', { class: 'eyebrow', text: 'Ma collection' }),
      h('h2', { text: 'Mes cartes astuces' }),
      h('p', { class: 'muted', text: `${got} / ${ids.length} cartes. Une carte se débloque à ta première erreur sur un sosie (ou dans le coffre d'une terre), puis passe bronze, argent et or quand tu réussis ce sosie sur des jours différents.` }),
      h('div', { class: 'astuce-grid' }, ids.map(id => {
        const a = window.LETTRES_ASTUCES[id];
        if (!d.astuces[id]) {
          return h('div', { class: 'astuce-card locked' }, h('div', { class: 'tip' },
            h('div', { class: 'tip-head' }, h('img', { class: 'card-back', src: 'img/objets/carte-astuce-dos-mini.webp', alt: '', width: '44', height: '54' }),
              h('div', {}, h('div', { class: 'k', text: `Carte astuce · ${a.title}` }), h('div', { class: 'h', text: 'À débloquer' }))),
            h('p', { class: 'small muted', text: 'Continue ta route : elle arrive.' })));
        }
        return h('div', { class: 'astuce-card' }, astuceCard(id));
      })));
  }

  function renderCarnet() {
    setScreen('carnet',
      h('div', { class: 'eyebrow', text: 'Carnet de lacunes' }),
      h('h2', { text: 'Mes points à travailler' }),
      h('p', { class: 'muted', text: 'Toutes tes erreurs sont classées ici, quel que soit le rayon où tu les as faites. Après 3 fautes du même type sur 2 jours différents (ou 5 le même jour), une quête de remédiation s\'ouvre : 5 bonnes réponses sur 6 effacent la ligne.' }),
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
        if (S.importJson(txt)) { toast('Progression restaurée ✔'); refreshHeader(); renderReglages(); }
        else toast('Ce fichier n\'est pas une sauvegarde de L\'Établi des Lettres.');
      });
    } });
    const themeSeg = h('div', { class: 'chips' }, [['auto', 'Comme l\'appareil'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) =>
      h('button', { class: 'chip-toggle', type: 'button', 'aria-pressed': themeChoice() === v ? 'true' : 'false', text: l, onclick: ev => {
        applyTheme(v);
        ev.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === ev.currentTarget ? 'true' : 'false'));
      } })));
    setScreen('reglages',
      h('div', { class: 'eyebrow', text: 'Réglages' }), h('h2', { text: 'Mon établi' }),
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
          h('div', { class: 'row' },
            h('button', { class: 'btn', type: 'button', text: '⬇ Sauvegarder dans un fichier', onclick: () => download('etabli-des-lettres-progression.json', S.exportJson()) }),
            h('button', { class: 'btn', type: 'button', text: '⬆ Restaurer un fichier', onclick: () => fileInput.click() }),
            h('button', { class: 'btn', type: 'button', text: 'Tout effacer', onclick: () => {
              const close = modal(h('div', {},
                h('h2', { text: 'Tout effacer ?' }),
                h('p', { text: 'Trophées, étoiles, cartes astuces et carnet seront supprimés de cet appareil. Cette action est définitive.' }),
                h('div', { class: 'row' },
                  h('button', { class: 'btn primary', type: 'button', text: 'Oui, tout effacer', onclick: () => { S.reset(); close(); refreshHeader(); renderReglages(); toast('Progression effacée.'); } }),
                  h('button', { class: 'btn', type: 'button', text: 'Annuler', onclick: () => close() }))));
            } })),
          fileInput),
        h('div', { class: 'card' }, h('h3', { text: 'Crédits' }),
          h('p', { class: 'muted small', text: 'Polices sous licence libre SIL OFL 1.1 : Fraunces (Undercase Type), Inter (Rasmus Andersson), OpenDyslexic (Abbie Gonzalez). Illustrations originales. Phrases d\'exercices originales.' }))));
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
      h('p'), go), { noClose: true });
  }

  // ---------------------------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------------------------
  function route() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
    const [name, arg] = parts;
    const st = E.state;
    // Reprise d'une série en cours (on peut quitter l'écran et revenir) : la question suivante est jouable
    const resume = (mode, key, val) => {
      if (!st || st.mode !== mode || st[key] !== val || st.done) return false;
      if (st.answered) E.next();
      renderExercise();
      return true;
    };
    if (name === 'rayon') renderRoute(arg);
    else if (name === 'terre') {
      if (!E.isTerreOpen(arg)) { location.hash = '#/rayon/homophones'; return; }
      if (!resume('terre', 'terreId', arg)) {
        if (E.placementAvailable(arg)) renderTerreDoor(arg);
        else { E.startTerre(arg); renderExercise(); }
      }
    } else if (name === 'test') {
      if (!resume('placement', 'terreId', arg)) {
        if (!E.isTerreOpen(arg) || !E.placementAvailable(arg)) { location.hash = `#/terre/${arg}`; return; }
        E.startPlacement(arg);
        renderExercise();
      }
    } else if (name === 'gardien') {
      if (!resume('gardien', 'terreId', arg)) {
        if (!E.isTerreOpen(arg) || !E.gardienAvailable(arg)) { location.hash = '#/rayon/homophones'; return; }
        E.startGardien(arg);
        renderExercise();
      }
    } else if (name === 'quete') {
      const tag = decodeURIComponent(arg || '');
      if (!resume('quest', 'tag', tag)) {
        if (!window.LETTRES_TAXONOMY[tag] || !E.questItems(tag).length || !E.questAvailable(S.load().gaps[tag])) { location.hash = '#/carnet'; return; }
        E.startQuest(tag);
        renderExercise();
      }
    } else if (name === 'astuces') renderAstuces();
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
  window.addEventListener('hashchange', route);
  route();
  if (!S.load().user.onboarded) onboarding();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne indisponible : le site fonctionne quand même */ });
  }

  window.LettresApp = { route, refreshHeader };
})();
