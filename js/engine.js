/**
 * Moteur de progression — porté du site de maths (js/adaptiveEngine.js, modèle v2), sans la partie maths.
 *
 * Chaque terre a 4 paliers internes ; l'élève ne voit qu'une étoile par palier.
 * Un palier est validé quand, sur les WINDOW dernières questions, au moins TARGET sont justes du premier
 * coup (une de plus si un indice a servi), avec au moins MIN_ANSWERS questions. Un palier validé ne se
 * perd jamais. Une question de rappel d'un palier déjà validé revient toutes les REVIEW_EVERY questions.
 *
 * Route des trophées : chaque route compte ses trophées ; une terre s'ouvre quand la route atteint son
 * palier de trophées (`gate` dans routes.js), ou dès que le coffre de la terre précédente est ouvert.
 * On gagne des trophées, on n'en perd jamais.
 * Après les 4 étoiles, le gardien de la terre (10 phrases, 9 justes) garde le coffre.
 * Test de positionnement : 3 phrases par palier ; un palier réussi sans faute est validé d'office.
 * Carnet de lacunes : chaque erreur ajoute son étiquette ; au-delà d'un seuil, une quête de remédiation s'ouvre.
 */
window.LettresEngine = {
  PROGRESSION: { WINDOW: 8, TARGET: 6, MIN_ANSWERS: 6, REVIEW_EVERY: 5 },
  TROPHIES: { FIRST_TRY: 10, STREAK_BONUS: 2, STAR: 25, GARDIEN: 100, QUEST: 40 },
  QUEST: { SIZE: 6, PASS: 5, MIN_ERRORS: 3, MIN_DAYS: 2, SAME_DAY_ERRORS: 5 },
  GARDIEN: { SIZE: 10, PASS: 9 },
  PLACEMENT: { PER_TIER: 3 },

  state: null,

  /** Jour local AAAA-MM-JJ (remplaçable dans les tests). */
  today() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  },
  now() { return Date.now(); },
  random() { return Math.random(); },

  /** Veille au format AAAA-MM-JJ, par le calendrier : retirer 24 h se trompe de jour au changement d'heure. */
  yesterday(now) {
    const y = new Date(now);
    y.setDate(y.getDate() - 1);
    const pad = n => String(n).padStart(2, '0');
    return `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`;
  },

  /** Série de jours : +1 si l'élève était là hier, sinon on repart à 1. */
  touchDay(d, day, now) {
    if (d.user.lastDay === day) return;
    d.user.streak = d.user.lastDay === this.yesterday(now) ? d.user.streak + 1 : 1;
    d.user.bestStreak = Math.max(d.user.bestStreak, d.user.streak);
    d.user.lastDay = day;
  },

  // ---------------------------------------------------------------------------------------------
  // Modèle de paliers (porté du site de maths)
  // ---------------------------------------------------------------------------------------------
  countValidatedTiers(p) {
    const v = (p && p.validatedTiers) || [];
    let n = 0;
    while (n < 4 && v.includes(n + 1)) n++;
    return n;
  },
  tierMarksOf(p, tier) {
    return (p.tierMarks && p.tierMarks[tier]) || [];
  },
  getTierTarget(p, tier) {
    const recent = this.tierMarksOf(p, tier).slice(-this.PROGRESSION.WINDOW);
    return this.PROGRESSION.TARGET + (recent.includes('h') ? 1 : 0);
  },
  windowGood(p, tier) {
    return this.tierMarksOf(p, tier).slice(-this.PROGRESSION.WINDOW).filter(m => m === 'g' || m === 'h').length;
  },
  isTierObjectiveMet(p, tier) {
    const answered = (p.tierAnswered && p.tierAnswered[tier]) || 0;
    return answered >= this.PROGRESSION.MIN_ANSWERS && this.windowGood(p, tier) >= this.getTierTarget(p, tier);
  },
  computeMastery(p) {
    const vc = this.countValidatedTiers(p);
    if (vc >= 4) return 100;
    const t = vc + 1;
    const frac = Math.max(0, Math.min(1, this.windowGood(p, t) / this.getTierTarget(p, t)));
    return 25 * vc + Math.min(24, Math.floor(25 * frac));
  },
  remainingCorrectFor(p, tier) {
    const sim = {
      tierMarks: { [tier]: this.tierMarksOf(p, tier).slice() },
      tierAnswered: { [tier]: (p.tierAnswered && p.tierAnswered[tier]) || 0 }
    };
    for (let k = 0; k <= this.PROGRESSION.WINDOW + this.PROGRESSION.MIN_ANSWERS; k++) {
      if (this.isTierObjectiveMet(sim, tier)) return k;
      sim.tierMarks[tier].push('g');
      sim.tierAnswered[tier]++;
    }
    return this.PROGRESSION.WINDOW;
  },
  answerMark(isCorrect, mistakesBefore, hintsUsed) {
    if (!isCorrect) return 'r';
    if (mistakesBefore === 0) return hintsUsed > 0 ? 'h' : 'g';
    return mistakesBefore === 1 ? 'o' : 'r';
  },
  /** QCM à k choix faux : −1/(k−1) (correction du hasard), comme en maths. */
  answerCredit(item, isCorrect, mistakesBefore, hintsUsed) {
    const k = item && item.kind === 'mcq' ? item.options.length : 0;
    if (!isCorrect) return k >= 2 ? -1 / (k - 1) : 0;
    if (mistakesBefore === 0) return hintsUsed >= 2 ? 0.5 : (hintsUsed === 1 ? 0.75 : 1);
    return k >= 2 ? -1 / (k - 1) : (mistakesBefore === 1 ? 0.5 : 0.25);
  },
  pickReviewTier(p, maxTier) {
    const vc = this.countValidatedTiers(p);
    const candidates = [];
    for (let t = 1; t < maxTier && t <= vc; t++) candidates.push(t);
    if (!candidates.length) return null;
    const last = p.tierLastAt || {};
    candidates.sort((a, b) => (last[a] || 0) - (last[b] || 0));
    return candidates[0];
  },

  /** État lisible d'une terre, pour l'affichage. */
  terreStatus(terreId, p) {
    const prog = p || window.LettresStorage.getTerre(terreId);
    const stars = this.countValidatedTiers(prog);
    const base = { gardienBeaten: !!prog.chestOpened, placed: !!prog.placed, attempts: prog.attempts || 0 };
    if (stars >= 4) return Object.assign(base, { stars: 4, tier: 4, complete: true, mastery: 100, remaining: 0, marks: [] });
    const tier = stars + 1;
    return Object.assign(base, {
      stars, tier, complete: false,
      mastery: this.computeMastery(prog),
      remaining: this.remainingCorrectFor(prog, tier),
      marks: this.tierMarksOf(prog, tier).slice(-this.PROGRESSION.WINDOW)
    });
  },

  // ---------------------------------------------------------------------------------------------
  // Données
  // ---------------------------------------------------------------------------------------------
  findTerre(terreId) {
    for (const r of window.LETTRES_RAYONS) {
      const i = r.terres.findIndex(t => t.id === terreId);
      if (i >= 0) return { rayon: r, terre: r.terres[i], index: i };
    }
    return null;
  },
  /** Thèmes dont il faut charger les phrases : ceux de l'élève, ou tous s'il n'en a choisi aucun. */
  wantedThemes() {
    const it = window.LettresStorage.load().user.interests;
    return it.length ? it : (window.LETTRES_INTERESTS || []).map(x => x.id);
  },
  /** Fichiers de phrases pas encore chargés dont une terre (ou toute une route, pour une quête) a besoin. */
  missingFor(terreIds) {
    const th = this.wantedThemes();
    return window.LettresBank.missing(f => th.includes(f.theme) && f.terres.some(t => terreIds.includes(t)));
  },
  missingForTag(tag) {
    const T = (window.LETTRES_TAXONOMY || {})[tag];
    const r = T && (window.LETTRES_RAYONS || []).find(x => x.id === T.rayon);
    if (!r) return [];
    // La terre qui travaille cette règle suffit (LETTRES_TAG_TERRE, dans manifest.js) : inutile de charger toute la route
    const main = (window.LETTRES_TAG_TERRE || {})[tag];
    return this.missingFor(main ? [main] : r.terres.map(t => t.id));
  },
  bankOf(terreId) {
    const f = this.findTerre(terreId);
    return (f && f.terre.bank && (window.LETTRES_BANK || {})[f.terre.bank]) || [];
  },
  routeTrophies(rayonId) {
    return window.LettresStorage.load().routes[rayonId] || 0;
  },
  /**
   * Une terre est ouverte quand son contenu existe et que sa route a atteint son palier de trophées,
   * ou quand le coffre de la terre précédente est ouvert (l'élève qui a tout réussi n'attend jamais).
   */
  isTerreOpen(terreId) {
    const f = this.findTerre(terreId);
    if (!f || !(f.terre.bank || (f.terre.dictees && this.dicteesOfTerre(terreId).length))) return false;
    if (this.routeTrophies(f.rayon.id) >= (f.terre.gate || 0)) return true;
    const prev = f.index > 0 && f.rayon.terres[f.index - 1];
    return !!(prev && window.LettresStorage.getTerre(prev.id).chestOpened);
  },
  /** Prochaine terre fermée sur une route (palier de trophées non atteint, coffre précédent fermé), ou null. */
  nextGate(rayonId) {
    const r = window.LETTRES_RAYONS.find(x => x.id === rayonId);
    const have = this.routeTrophies(rayonId);
    return (r && r.terres.find((t, i) => (t.gate || 0) > have
      && !(i > 0 && window.LettresStorage.getTerre(r.terres[i - 1].id).chestOpened))) || null;
  },
  /**
   * Consigne de la phrase (js/data/consignes.js), ou null quand la question se suffit (grammaire, vocabulaire, lecture).
   * Homophones en saisie libre : la liste des sosies, car un autre mot conviendrait souvent (« de » pour « quelques »).
   */
  consigne(item) {
    if (!item || item.prompt) return null;
    const c = window.LETTRES_CONSIGNES || { terres: {}, astuces: {} };
    const own = c.terres[item.terre] || c.astuces[item.astuce];
    if (own) return own;
    const a = (window.LETTRES_ASTUCES || {})[item.astuce];
    if (item.kind !== 'input' || !a || !a.options) return null;
    return `Écris le bon sosie : ${a.options.slice(0, -1).join(', ')} ou ${a.options[a.options.length - 1]}.`;
  },
  correctText(item) {
    if (item.kind === 'input') return item.answer;
    return item.options.find(o => o.ok).t;
  },
  /** Étiquette d'erreur d'une réponse fausse. */
  errorTag(item, given) {
    if (item.kind === 'input') return item.tag;
    const o = item.options.find(x => x.t === given);
    return (o && o.tag) || item.options.filter(x => !x.ok).map(x => x.tag)[0];
  },
  itemTags(item) {
    return item.kind === 'input' ? [item.tag] : [...new Set(item.options.filter(o => !o.ok).map(o => o.tag))];
  },

  // ---------------------------------------------------------------------------------------------
  // Choix des questions
  // ---------------------------------------------------------------------------------------------
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  /** Tire une question d'un palier : pas une des dernières vues, plutôt dans les centres d'intérêt. */
  /**
   * Ne garde que les phrases des centres d'intérêt de l'élève. Les autres thèmes ne servent
   * que si l'élève n'a rien choisi, ou si un thème n'a encore aucune phrase dans ce palier.
   */
  themed(pool) {
    const interests = window.LettresStorage.load().user.interests;
    if (!interests.length) return pool;
    const liked = pool.filter(it => interests.includes(it.theme));
    return liked.length ? liked : pool;
  },
  /**
   * Une phrase pas encore vue récemment ; quand toutes l'ont été, l'une des plus anciennement vues.
   * recentIds : de la plus ancienne à la plus récente.
   */
  pickItem(pool, recentIds) {
    const base = this.themed(pool);
    if (!base.length) return null;
    const fresh = base.filter(it => !recentIds.includes(it.id));
    let from = fresh;
    if (!from.length) {
      const age = it => recentIds.lastIndexOf(it.id);
      const sorted = base.slice().sort((x, y) => age(x) - age(y));
      from = sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 3)));
    }
    return from[Math.floor(this.random() * from.length)];
  },
  /** Copie d'une question prête à afficher : choix du QCM mélangés. */
  prepare(item, extra) {
    const out = Object.assign({}, item, extra || {});
    if (out.kind === 'mcq') out.options = this.shuffle(out.options);
    return out;
  },
  /** n questions d'un palier, de préférence dans les centres d'intérêt, sans doublon. */
  drawFromTier(bank, tier, n, exclude) {
    const pool = bank.filter(it => it.tier === tier && !(exclude || []).includes(it.id));
    const liked = this.shuffle(this.themed(pool));
    // Complément hors thème seulement si les thèmes choisis n'ont pas assez de phrases
    const rest = this.shuffle(pool.filter(it => !liked.includes(it)));
    return liked.concat(rest).slice(0, n);
  },

  newState(mode, extra) {
    this.state = Object.assign({ mode, count: 0, recent: [], item: null, answered: false, results: [], queue: null, done: null }, extra);
    return this.state;
  },

  startTerre(terreId) {
    this.newState('terre', { terreId });
    window.LettresStorage.update(d => { d.user.lastTerre = terreId; return d; });
    return this.next();
  },

  next() {
    const s = this.state;
    if (!s) return null;
    s.answered = false;
    if (s.queue) {
      const it = s.done ? null : s.queue[s.results.length];
      s.item = it ? this.prepare(it) : null;
      return s.item;
    }
    const bank = this.bankOf(s.terreId);
    const p = window.LettresStorage.getTerre(s.terreId);
    const vc = this.countValidatedTiers(p);
    let tier = Math.min(4, vc + 1);
    let isReview = false;
    if (vc >= 4) {
      tier = 1 + Math.floor(this.random() * 4); // entraînement libre
    } else if (s.count > 0 && s.count % this.PROGRESSION.REVIEW_EVERY === 0) {
      const rt = this.pickReviewTier(p, tier);
      if (rt) { tier = rt; isReview = true; }
    }
    const seen = (p.seen || []).concat(s.recent);
    const item = this.pickItem(bank.filter(it => it.tier === tier), seen);
    s.item = item ? this.prepare(item, { isReview }) : null;
    if (item) {
      s.recent = s.recent.concat(item.id).slice(-8);
      window.LettresStorage.update(d => {
        const t = d.terres[s.terreId] || (d.terres[s.terreId] = window.LettresStorage.emptyTerre());
        t.seen = (t.seen || []).filter(x => x !== item.id).concat(item.id).slice(-window.LettresStorage.SEEN_MAX);
        return d;
      });
    }
    return s.item;
  },

  // ---------------------------------------------------------------------------------------------
  // Réponse
  // ---------------------------------------------------------------------------------------------
  rayonOfState(s) {
    if (s.mode === 'quest') {
      const tx = window.LETTRES_TAXONOMY[s.tag];
      return tx && tx.rayon;
    }
    const f = this.findTerre(s.terreId);
    return f && f.rayon.id;
  },

  submit(given) {
    const s = this.state;
    const item = s && s.item;
    if (!item || s.answered) return null;
    const expected = this.correctText(item);
    let ok, accentOnly = false, diff = null;
    if (item.kind === 'input') {
      const r = window.LettresChecker.check(given, expected, item.variants);
      if (r.empty) return { empty: true };
      ok = r.ok;
      accentOnly = r.accentOnly;
      if (!ok) diff = window.LettresChecker.diff(given, expected);
    } else {
      ok = given === expected;
    }
    s.answered = true;
    s.count++;
    const tag = ok ? null : this.errorTag(item, given);
    const day = this.today();
    const now = this.now();
    const rayon = this.rayonOfState(s);
    const result = {
      ok, given, expected, tag, accentOnly, diff,
      astuce: item.astuce, trophies: 0, newStar: 0, gardienReady: false, astuceUnlocked: false, astuceLevelUp: null
    };

    window.LettresStorage.update(d => {
      this.touchDay(d, day, now);
      d.stats.answers++;
      if (ok) d.stats.good++;

      // Trophées : jamais de perte
      if (ok) {
        const streakNow = s.results.slice(-2).filter(r => r.ok).length === 2;
        result.trophies += this.TROPHIES.FIRST_TRY + (streakNow ? this.TROPHIES.STREAK_BONUS : 0);
      }

      // Carnet de lacunes
      if (tag) {
        const g = d.gaps[tag] || { n: 0, days: [], last: 0 };
        g.n++;
        if (!g.days.includes(day)) g.days.push(day);
        g.last = now;
        d.gaps[tag] = g;
      }

      // Carte astuce : débloquée à la première erreur, puis bronze → argent → or par des réussites sur des jours différents
      const a = d.astuces[item.astuce];
      if (!ok && !a) {
        d.astuces[item.astuce] = { at: day, days: [] };
        result.astuceUnlocked = true;
      } else if (ok && a && a.at !== day && !a.days.includes(day)) {
        const before = this.astuceLevel(a);
        a.days.push(day);
        const after = this.astuceLevel(a);
        if (after !== before) result.astuceLevelUp = after;
      }

      // Progression de la terre (en jeu libre seulement : ni quête, ni gardien, ni test)
      if (s.mode === 'terre') {
        const p = d.terres[s.terreId] || window.LettresStorage.emptyTerre();
        const tier = item.tier;
        const frontierBefore = this.countValidatedTiers(p) + 1;
        p.attempts++;
        if (ok) p.successes++;
        p.tierLastAt[tier] = now;
        p.tierWindows[tier].push(Math.round(this.answerCredit(item, ok, 0, 0) * 100) / 100);
        p.tierMarks[tier].push(this.answerMark(ok, 0, 0));
        p.tierAnswered[tier]++;
        if (p.tierWindows[tier].length > 2 * this.PROGRESSION.WINDOW) {
          p.tierWindows[tier].shift();
          p.tierMarks[tier].shift();
        }
        if (ok && frontierBefore <= 4 && tier === frontierBefore && this.isTierObjectiveMet(p, frontierBefore)) {
          p.validatedTiers = [...new Set(p.validatedTiers.concat(frontierBefore))].sort();
          result.newStar = frontierBefore;
          result.trophies += this.TROPHIES.STAR;
          if (frontierBefore === 4 && !p.chestOpened) result.gardienReady = true;
        }
        d.terres[s.terreId] = p;
      } else if (s.mode === 'gardien' || s.mode === 'placement') {
        const p = d.terres[s.terreId] || window.LettresStorage.emptyTerre();
        p.attempts++;
        if (ok) p.successes++;
        d.terres[s.terreId] = p;
      }
      d.user.trophies += result.trophies;
      if (rayon) d.routes[rayon] = (d.routes[rayon] || 0) + result.trophies;
      return d;
    });

    s.results.push({ id: item.id, ok, tag, tier: item.tier });
    const end = this.checkEnd();
    if (end) result.done = end;
    return result;
  },

  /** Fin d'une série (quête, gardien, test de positionnement) : renvoie le bilan une seule fois. */
  checkEnd() {
    const s = this.state;
    if (!s.queue || s.done) return null;
    if (s.mode === 'placement') {
      const k = this.PLACEMENT.PER_TIER;
      const n = s.results.length;
      const blockFailed = n % k === 0 && s.results.slice(n - k).some(r => !r.ok);
      if (blockFailed || n >= s.queue.length) s.done = this.finishPlacement();
    } else if (s.results.length >= s.queue.length) {
      s.done = s.mode === 'quest' ? this.finishQuest() : this.finishGardien();
    }
    return s.done;
  },

  astuceLevel(a) {
    if (!a) return null;
    const n = a.days.length;
    return n >= 4 ? 'or' : n >= 2 ? 'argent' : 'bronze';
  },

  // ---------------------------------------------------------------------------------------------
  // Gardien de fin de terre
  // ---------------------------------------------------------------------------------------------
  gardienAvailable(terreId) {
    const p = window.LettresStorage.getTerre(terreId);
    return this.countValidatedTiers(p) >= 4 && !p.chestOpened;
  },
  startGardien(terreId) {
    const bank = this.bankOf(terreId);
    const queue = this.shuffle([].concat(
      this.drawFromTier(bank, 1, 2), this.drawFromTier(bank, 2, 2),
      this.drawFromTier(bank, 3, 3), this.drawFromTier(bank, 4, 3)));
    this.newState('gardien', { terreId, queue });
    return this.next();
  },
  finishGardien() {
    const s = this.state;
    const good = s.results.filter(r => r.ok).length;
    const passed = good >= this.GARDIEN.PASS;
    let astuces = [];
    if (passed) {
      const day = this.today();
      const rayon = this.rayonOfState(s);
      window.LettresStorage.update(d => {
        const p = d.terres[s.terreId] || window.LettresStorage.emptyTerre();
        if (!p.chestOpened) {
          p.chestOpened = true;
          d.user.trophies += this.TROPHIES.GARDIEN;
          if (rayon) d.routes[rayon] = (d.routes[rayon] || 0) + this.TROPHIES.GARDIEN;
          // Coffre : les cartes astuces de la terre sont offertes si elles manquent encore
          this.bankOf(s.terreId).forEach(it => {
            if (!d.astuces[it.astuce]) { d.astuces[it.astuce] = { at: day, days: [] }; astuces.push(it.astuce); }
          });
        }
        d.terres[s.terreId] = p;
        return d;
      });
    }
    return { kind: 'gardien', passed, good, total: s.queue.length, need: this.GARDIEN.PASS, trophies: passed ? this.TROPHIES.GARDIEN : 0, astuces: [...new Set(astuces)] };
  },

  // ---------------------------------------------------------------------------------------------
  // Cadres et palettes (js/data/cosmetics.js) : gagnés avec le coffre des terres 4, 8 et 12 de chaque route
  // ---------------------------------------------------------------------------------------------
  cosmeticTerre(c) {
    const r = (window.LETTRES_RAYONS || []).find(x => x.id === c.rayon);
    const t = r && r.terres[c.terre - 1];
    return t ? t.id : null;
  },
  cosmeticOf(terreId) {
    return (window.LETTRES_COSMETICS || []).find(c => this.cosmeticTerre(c) === terreId) || null;
  },
  /** Objets gagnés : déduits des coffres ouverts, donc aussi pour les coffres ouverts avant leur création. */
  cosmeticsUnlocked(data) {
    const d = data || window.LettresStorage.load();
    return (window.LETTRES_COSMETICS || []).filter(c => { const id = this.cosmeticTerre(c); return id && d.terres[id] && d.terres[id].chestOpened; });
  },
  /** Choisit (ou retire, avec '') le cadre ou la palette ; seulement parmi les objets gagnés. */
  setStyle(kind, id) {
    if (id && !this.cosmeticsUnlocked().some(c => c.id === id && c.kind === kind)) return false;
    window.LettresStorage.update(d => { d.style[kind] = id || ''; return d; });
    return true;
  },
  /** Le style choisi, s'il est toujours gagné (après un import, par exemple). */
  currentStyle() {
    const d = window.LettresStorage.load();
    const got = this.cosmeticsUnlocked(d);
    const ok = (kind, id) => (got.some(c => c.id === id && c.kind === kind) ? id : '');
    return { cadre: ok('cadre', d.style.cadre), palette: ok('palette', d.style.palette) };
  },

  // ---------------------------------------------------------------------------------------------
  // Test de positionnement
  // ---------------------------------------------------------------------------------------------
  placementAvailable(terreId) {
    const p = window.LettresStorage.getTerre(terreId);
    if (p.placed || p.attempts > 0 || this.countValidatedTiers(p) > 0) return false;
    // Seulement si chaque palier a assez de phrases pour un test complet
    const bank = this.bankOf(terreId);
    return [1, 2, 3, 4].every(t => bank.filter(it => it.tier === t).length >= this.PLACEMENT.PER_TIER);
  },
  startPlacement(terreId) {
    const bank = this.bankOf(terreId);
    const k = this.PLACEMENT.PER_TIER;
    const queue = [1, 2, 3, 4].map(t => this.drawFromTier(bank, t, k)).reduce((a, b) => a.concat(b), []);
    this.newState('placement', { terreId, queue });
    window.LettresStorage.update(d => {
      const p = d.terres[terreId] || window.LettresStorage.emptyTerre();
      d.terres[terreId] = p; // « placed » n'est posé qu'à la fin : un rechargement accidentel ne consomme pas le test
      d.user.lastTerre = terreId;
      return d;
    });
    return this.next();
  },
  finishPlacement() {
    const s = this.state;
    const k = this.PLACEMENT.PER_TIER;
    let tiers = 0;
    for (let t = 0; t < 4; t++) {
      const block = s.results.slice(t * k, (t + 1) * k);
      if (block.length === k && block.every(r => r.ok)) tiers++; else break;
    }
    const bonus = tiers * this.TROPHIES.STAR;
    const rayon = this.rayonOfState(s);
    window.LettresStorage.update(d => {
      const p = d.terres[s.terreId] || window.LettresStorage.emptyTerre();
      p.placed = true; // une seule fois par terre
      for (let t = 1; t <= tiers; t++) if (!p.validatedTiers.includes(t)) p.validatedTiers.push(t);
      p.validatedTiers.sort();
      d.terres[s.terreId] = p;
      d.user.trophies += bonus;
      if (rayon) d.routes[rayon] = (d.routes[rayon] || 0) + bonus;
      return d;
    });
    return { kind: 'placement', tiers, good: s.results.filter(r => r.ok).length, total: s.results.length, trophies: bonus };
  },

  // ---------------------------------------------------------------------------------------------
  // Quêtes de remédiation
  // ---------------------------------------------------------------------------------------------
  /** Une quête s'ouvre après plusieurs erreurs du même type, sur des jours différents (ou beaucoup le même jour). */
  questAvailable(gap) {
    if (!gap) return false;
    const q = this.QUEST;
    return (gap.n >= q.MIN_ERRORS && gap.days.length >= q.MIN_DAYS) || gap.n >= q.SAME_DAY_ERRORS;
  },
  questItems(tag) {
    const all = [];
    Object.keys(window.LETTRES_BANK || {}).forEach(k => window.LETTRES_BANK[k].forEach(it => {
      if (this.itemTags(it).includes(tag)) all.push(it);
    }));
    return all;
  },
  /**
   * Quête (lacune installée, bonus de trophées) ou entraînement (depuis le carnet dès la première faute,
   * ou depuis une carte astuce à tout moment) : la même série de phrases ; réussie, elle efface la ligne du carnet.
   */
  startQuest(tag, practice) {
    const all = this.questItems(tag);
    const liked = this.shuffle(this.themed(all));
    const queue = liked.concat(this.shuffle(all.filter(it => !liked.includes(it)))).slice(0, this.QUEST.SIZE);
    this.newState('quest', { tag, queue, practice: !!practice, inCarnet: !!window.LettresStorage.load().gaps[tag] });
    return this.next();
  },
  finishQuest() {
    const s = this.state;
    const good = s.results.filter(r => r.ok).length;
    const passed = good >= Math.min(this.QUEST.PASS, s.queue.length);
    const rayon = this.rayonOfState(s);
    const bonus = passed && !s.practice ? this.TROPHIES.QUEST : 0;
    if (passed) {
      window.LettresStorage.update(d => {
        delete d.gaps[s.tag];
        if (!s.practice) d.quests.done++;
        d.user.trophies += bonus;
        if (rayon) d.routes[rayon] = (d.routes[rayon] || 0) + bonus;
        return d;
      });
    }
    return { kind: 'quest', practice: !!s.practice, inCarnet: s.inCarnet, passed, good, total: s.queue.length, trophies: bonus };
  },

  // ---------------------------------------------------------------------------------------------
  // Dictées (correction : js/dictee.js)
  // ---------------------------------------------------------------------------------------------
  DICTEE: { BASE: 10, MIN_BASE: 30, PER_POINT: 0.5, GAP_MAX: 2, PASS: 80, STARS: 3 },
  /** Les anciennes dictées (niveaux 1, 2, 3, sans champ terre) sont rangées dans les terres 2, 6 et 10. */
  LEVEL_TERRE: { 1: 2, 2: 6, 3: 10 },
  dicteeTerre(x) {
    return x.terre || this.LEVEL_TERRE[x.level] || 1;
  },
  /** Dictées d'une terre de la salle d'écoute (dic-N) : celles des thèmes de l'élève, ou de tous les thèmes. */
  dicteesOfTerre(terreId, allThemes) {
    const f = this.findTerre(terreId);
    const n = f && f.terre.dictees;
    if (!n) return [];
    const list = (window.LETTRES_DICTEES || []).filter(x => this.dicteeTerre(x) === n);
    return allThemes ? list : this.themed(list);
  },
  /** Cartes astuces des dictées d'une salle, tous thèmes confondus (sommaire généré, ou textes annotés). */
  dicteesAstuces(terreId) {
    const known = (window.LETTRES_DICTEES_ASTUCES || {})[terreId];
    if (known) return known.slice();
    const T = window.LETTRES_TAXONOMY;
    const of = x => [...window.LettresDictee.parse(x.text).tags.values()].map(tag => T[tag] && T[tag].astuce);
    return [...new Set(this.dicteesOfTerre(terreId, true).flatMap(of))].filter(a => a && window.LETTRES_ASTUCES[a]);
  },
  /** Nombre d'étoiles d'une terre : 4 paliers pour les routes d'exercices, 3 dictées réussies pour la salle d'écoute. */
  terreMax(terreId) {
    const f = this.findTerre(terreId);
    return f && f.terre.dictees ? this.DICTEE.STARS : 4;
  },
  /**
   * Recalcule les étoiles des terres de la salle d'écoute d'après les meilleurs scores (tous thèmes confondus,
   * pour qu'un changement de centres d'intérêt ne fasse rien perdre). Modifie d sur place.
   */
  syncDictees(d) {
    const r = (window.LETTRES_RAYONS || []).find(x => x.id === 'dictees');
    if (!r) return d;
    r.terres.forEach(t => {
      const passed = this.dicteesOfTerre(t.id, true).filter(x => !x.defi && d.dictees[x.id] && d.dictees[x.id].best >= this.DICTEE.PASS).length;
      const stars = Math.min(this.DICTEE.STARS, passed);
      if (!stars && !d.terres[t.id]) return;
      const p = d.terres[t.id] || window.LettresStorage.emptyTerre();
      p.validatedTiers = [...new Set(p.validatedTiers.concat(Array.from({ length: stars }, (_, i) => i + 1)))].sort();
      d.terres[t.id] = p;
    });
    return d;
  },
  /** La dictée-défi d'une terre ne s'ouvre qu'avec ses trois étoiles. */
  defiAvailable(terreId) {
    return this.countValidatedTiers(window.LettresStorage.getTerre(terreId)) >= this.DICTEE.STARS;
  },

  /** Dictées des thèmes de l'élève (toutes s'il n'en a choisi aucun), éventuellement d'un niveau. */
  dictees(level) {
    const all = (window.LETTRES_DICTEES || []).filter(x => !level || x.level === level);
    return this.themed(all);
  },
  findDictee(id) {
    return (window.LETTRES_DICTEES || []).find(x => x.id === id) || null;
  },

  /**
   * Enregistre une dictée corrigée. Trophées : 10 + la moitié de la note la première fois ;
   * ensuite, seulement le progrès sur le meilleur score (jamais de perte).
   * Les fautes dont la cause a une étiquette de la taxonomie (homophones, accords) vont au carnet de lacunes,
   * au plus GAP_MAX par cause et par dictée, et débloquent la carte astuce correspondante.
   */
  recordDictee(id, res) {
    const D = window.LettresDictee;
    const score = D.score(res);
    const day = this.today();
    const now = this.now();
    const out = { score, trophies: 0, best: score, first: false, improved: false, unlocked: [] };
    const T = window.LETTRES_TAXONOMY;
    window.LettresStorage.update(d => {
      this.touchDay(d, day, now);
      const prev = d.dictees[id];
      out.first = !prev;
      const before = prev ? prev.best : 0;
      // Prime de première fois seulement pour une vraie tentative (une copie presque vide ne rapporte rien)
      if (!prev) out.trophies = (score >= this.DICTEE.MIN_BASE ? this.DICTEE.BASE : 0) + Math.round(score * this.DICTEE.PER_POINT);
      else if (score > before) out.trophies = Math.round((score - before) * this.DICTEE.PER_POINT);
      out.improved = !!prev && score > before;
      out.best = Math.max(before, score);
      d.dictees[id] = { best: out.best, attempts: (prev ? prev.attempts : 0) + 1, last: day };
      d.user.trophies += out.trophies;
      d.routes.dictees = (d.routes.dictees || 0) + out.trophies;
      // Salle d'écoute : étoile de la terre (dictée réussie à 80 %), puis coffre avec la dictée-défi
      const x = this.findDictee(id);
      const terreId = x ? `dic-${this.dicteeTerre(x)}` : null;
      if (terreId && this.findTerre(terreId)) {
        const starsBefore = this.countValidatedTiers(d.terres[terreId] || window.LettresStorage.emptyTerre());
        this.syncDictees(d);
        const p = d.terres[terreId] || window.LettresStorage.emptyTerre();
        const stars = this.countValidatedTiers(p);
        out.terreId = terreId;
        if (stars > starsBefore) out.newStar = stars;
        if (x.defi && score >= this.DICTEE.PASS && starsBefore >= this.DICTEE.STARS && !p.chestOpened) {
          p.chestOpened = true;
          d.terres[terreId] = p;
          d.user.trophies += this.TROPHIES.GARDIEN;
          d.routes.dictees += this.TROPHIES.GARDIEN;
          const cards = this.dicteesAstuces(terreId).filter(a => !d.astuces[a]);
          cards.forEach(a => { d.astuces[a] = { at: day, days: [] }; });
          out.chest = { kind: 'gardien', passed: true, trophies: this.TROPHIES.GARDIEN, astuces: cards };
        }
      }
      Object.entries(res.counts).forEach(([tag, n]) => {
        const astuce = T[tag] ? T[tag].astuce : (D.CAUSES[tag] && D.CAUSES[tag].astuce);
        if (T[tag]) {
          const g = d.gaps[tag] || { n: 0, days: [], last: 0 };
          g.n += Math.min(n, this.DICTEE.GAP_MAX);
          if (!g.days.includes(day)) g.days.push(day);
          g.last = now;
          d.gaps[tag] = g;
        }
        if (astuce && window.LETTRES_ASTUCES[astuce] && !d.astuces[astuce]) {
          d.astuces[astuce] = { at: day, days: [] };
          out.unlocked.push(astuce);
        }
      });
      return d;
    });
    return out;
  }
};
