/**
 * Moteur de progression — porté du site de maths (js/adaptiveEngine.js, modèle v2), sans la partie maths.
 *
 * Chaque terre a 4 paliers internes ; l'élève ne voit qu'une étoile par palier.
 * Un palier est validé quand, sur les WINDOW dernières questions, au moins TARGET sont justes du premier
 * coup (une de plus si un indice a servi), avec au moins MIN_ANSWERS questions. Un palier validé ne se
 * perd jamais. Une question de rappel d'un palier déjà validé revient toutes les REVIEW_EVERY questions.
 *
 * Trophées : on en gagne, on n'en perd jamais (une erreur rapporte 0).
 * Carnet de lacunes : chaque erreur ajoute son étiquette ; au-delà d'un seuil, une quête de remédiation s'ouvre.
 */
window.LettresEngine = {
  PROGRESSION: { WINDOW: 8, TARGET: 6, MIN_ANSWERS: 6, REVIEW_EVERY: 5 },
  TROPHIES: { FIRST_TRY: 10, STREAK_BONUS: 2, STAR: 25, TERRE: 60, QUEST: 40 },
  QUEST: { SIZE: 6, PASS: 5, MIN_ERRORS: 3, MIN_DAYS: 2, SAME_DAY_ERRORS: 5 },

  state: null,

  /** Jour local AAAA-MM-JJ (remplaçable dans les tests). */
  today() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  },
  now() { return Date.now(); },
  random() { return Math.random(); },

  // ---------------------------------------------------------------------------------------------
  // Modèle de paliers (porté tel quel)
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
    if (stars >= 4) return { stars: 4, tier: 4, complete: true, mastery: 100, remaining: 0, marks: [] };
    const tier = stars + 1;
    return {
      stars, tier, complete: false,
      mastery: this.computeMastery(prog),
      remaining: this.remainingCorrectFor(prog, tier),
      marks: this.tierMarksOf(prog, tier).slice(-this.PROGRESSION.WINDOW)
    };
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
  bankOf(terreId) {
    const f = this.findTerre(terreId);
    return (f && f.terre.bank && (window.LETTRES_BANK || {})[f.terre.bank]) || [];
  },
  /** Une terre est ouverte si c'est la première de sa route, ou si la précédente a ses 4 étoiles. */
  isTerreOpen(terreId) {
    const f = this.findTerre(terreId);
    if (!f || !f.terre.bank) return false;
    if (f.index === 0) return true;
    const prev = f.rayon.terres[f.index - 1];
    return this.countValidatedTiers(window.LettresStorage.getTerre(prev.id)) >= 4;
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
    return item.kind === 'input' ? [item.tag] : item.options.filter(o => !o.ok).map(o => o.tag);
  },

  // ---------------------------------------------------------------------------------------------
  // Choix des questions
  // ---------------------------------------------------------------------------------------------
  /** Tire une question d'un palier : pas une des dernières vues, plutôt dans les centres d'intérêt. */
  pickItem(pool, recentIds) {
    if (!pool.length) return null;
    const fresh = pool.filter(it => !recentIds.includes(it.id));
    const base = fresh.length ? fresh : pool;
    const interests = window.LettresStorage.load().user.interests;
    const liked = base.filter(it => interests.includes(it.theme));
    const from = liked.length && this.random() < 0.7 ? liked : base;
    return from[Math.floor(this.random() * from.length)];
  },

  startTerre(terreId) {
    this.state = { mode: 'terre', terreId, count: 0, recent: [], item: null, answered: false, results: [] };
    window.LettresStorage.update(d => { d.user.lastTerre = terreId; return d; });
    return this.next();
  },

  next() {
    const s = this.state;
    if (!s) return null;
    s.answered = false;
    if (s.mode === 'quest') {
      s.item = s.queue[s.results.length] || null;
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
    const item = this.pickItem(bank.filter(it => it.tier === tier), s.recent);
    s.item = item ? Object.assign({}, item, { isReview }) : null;
    if (item) s.recent = s.recent.concat(item.id).slice(-8);
    return s.item;
  },

  // ---------------------------------------------------------------------------------------------
  // Réponse
  // ---------------------------------------------------------------------------------------------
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
    const result = {
      ok, given, expected, tag, accentOnly, diff,
      astuce: item.astuce, trophies: 0, newStar: 0, terreComplete: false, astuceUnlocked: false, astuceLevelUp: null
    };

    window.LettresStorage.update(d => {
      // Série de jours
      if (d.user.lastDay !== day) {
        const y = new Date(now - 86400000);
        const pad = n => String(n).padStart(2, '0');
        const yesterday = `${y.getFullYear()}-${pad(y.getMonth() + 1)}-${pad(y.getDate())}`;
        d.user.streak = d.user.lastDay === yesterday ? d.user.streak + 1 : 1;
        d.user.bestStreak = Math.max(d.user.bestStreak, d.user.streak);
        d.user.lastDay = day;
      }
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

      // Progression de la terre (pas pendant une quête)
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
          if (frontierBefore === 4 && !p.chestOpened) {
            p.chestOpened = true;
            result.terreComplete = true;
            result.trophies += this.TROPHIES.TERRE;
            // Coffre : les cartes astuces de la terre sont offertes si elles manquent encore
            this.bankOf(s.terreId).forEach(it => { if (!d.astuces[it.astuce]) d.astuces[it.astuce] = { at: day, days: [] }; });
          }
        }
        d.terres[s.terreId] = p;
      }
      d.user.trophies += result.trophies;
      return d;
    });

    s.results.push({ id: item.id, ok, tag });
    if (s.mode === 'quest' && s.results.length >= s.queue.length) result.questDone = this.finishQuest();
    return result;
  },

  astuceLevel(a) {
    if (!a) return null;
    const n = a.days.length;
    return n >= 4 ? 'or' : n >= 2 ? 'argent' : 'bronze';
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
  startQuest(tag) {
    const pool = this.questItems(tag).slice();
    const queue = [];
    while (pool.length && queue.length < this.QUEST.SIZE) queue.push(pool.splice(Math.floor(this.random() * pool.length), 1)[0]);
    this.state = { mode: 'quest', tag, queue, count: 0, recent: [], item: null, answered: false, results: [] };
    return this.next();
  },
  finishQuest() {
    const s = this.state;
    const good = s.results.filter(r => r.ok).length;
    const passed = good >= Math.min(this.QUEST.PASS, s.queue.length);
    if (passed) {
      window.LettresStorage.update(d => {
        delete d.gaps[s.tag];
        d.quests.done++;
        d.user.trophies += this.TROPHIES.QUEST;
        return d;
      });
    }
    return { passed, good, total: s.queue.length, trophies: passed ? this.TROPHIES.QUEST : 0 };
  }
};
