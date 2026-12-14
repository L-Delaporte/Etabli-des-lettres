/**
 * Progression locale de l'élève — clé dédiée, distincte du site de maths.
 * Tout reste sur l'appareil ; l'export/import en fichier permet de ne rien perdre
 * (changement d'appareil, futur nom de domaine).
 *
 * Les données importées peuvent avoir été fabriquées : normalize() ne reprend que les champs connus,
 * avec le type attendu. Tout nouveau champ doit y être ajouté.
 */
window.LettresStorage = {
  KEY: 'lettres_progress_v1',
  VERSION: 1,
  _memory: null, // repli si le stockage du navigateur est indisponible (navigation privée…)

  isSafeId(v) {
    return typeof v === 'string' && /^[\w.:+-]{1,80}$/.test(v) && !['__proto__', 'constructor', 'prototype'].includes(v);
  },

  defaults() {
    return {
      version: this.VERSION,
      user: { trophies: 0, streak: 0, bestStreak: 0, lastDay: '', interests: [], onboarded: false, lastTerre: '' },
      terres: {},
      routes: {},
      gaps: {},
      astuces: {},
      quests: { done: 0 },
      stats: { answers: 0, good: 0 },
      dictees: {}, // { id: { best: % de mots justes, attempts, last: jour } }
      style: { cadre: '', palette: '' }, // cadre et palette choisis parmi ceux gagnés (js/data/cosmetics.js)
      // Mon étagère : { id du livre : { statut: envie | encours | lu, note 0-5, avis, citation, jour, partie, quiz } }
      livres: {}
    };
  },

  SEEN_MAX: 80,
  AVIS_MAX: 600,
  CITATION_MAX: 240,
  emptyTerre() {
    return {
      validatedTiers: [],
      tierWindows: { 1: [], 2: [], 3: [], 4: [] },
      tierMarks: { 1: [], 2: [], 3: [], 4: [] },
      tierAnswered: { 1: 0, 2: 0, 3: 0, 4: 0 },
      tierLastAt: {},
      attempts: 0,
      successes: 0,
      chestOpened: false,
      placed: false,
      seen: [] // dernières phrases servies (de la plus ancienne à la plus récente), pour varier d'un jour à l'autre
    };
  },

  normalize(data) {
    const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
    const num = (v, min = 0, max = 1e9) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : 0);
    const isDay = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
    const ids = v => (Array.isArray(v) ? v.filter(x => this.isSafeId(x)).slice(0, 50) : []);
    const days = v => (Array.isArray(v) ? [...new Set(v.filter(isDay))].sort().slice(-60) : []);
    const out = this.defaults();
    if (!isObj(data)) return out;

    const u = isObj(data.user) ? data.user : {};
    out.user.trophies = num(u.trophies);
    out.user.streak = num(u.streak);
    out.user.bestStreak = num(u.bestStreak);
    out.user.lastDay = isDay(u.lastDay) ? u.lastDay : '';
    out.user.interests = ids(u.interests);
    out.user.onboarded = u.onboarded === true;
    out.user.lastTerre = this.isSafeId(u.lastTerre) ? u.lastTerre : '';

    if (isObj(data.terres)) {
      Object.keys(data.terres).filter(k => this.isSafeId(k)).slice(0, 2000).forEach(k => {
        const s = data.terres[k];
        if (!isObj(s)) return;
        const t = this.emptyTerre();
        t.validatedTiers = (Array.isArray(s.validatedTiers) ? s.validatedTiers : [])
          .map(Number).filter(x => x >= 1 && x <= 4);
        t.validatedTiers = [...new Set(t.validatedTiers)].sort();
        [1, 2, 3, 4].forEach(tier => {
          const w = isObj(s.tierWindows) && Array.isArray(s.tierWindows[tier]) ? s.tierWindows[tier] : [];
          t.tierWindows[tier] = w.filter(Number.isFinite).map(c => Math.max(-1, Math.min(1, c))).slice(-16);
          const m = isObj(s.tierMarks) && Array.isArray(s.tierMarks[tier]) ? s.tierMarks[tier] : [];
          const marks = m.filter(x => ['g', 'h', 'o', 'r'].includes(x)).slice(-16);
          t.tierMarks[tier] = marks.length === t.tierWindows[tier].length ? marks : t.tierWindows[tier].map(c => (c >= 1 ? 'g' : c >= 0.5 ? 'o' : 'r'));
          t.tierAnswered[tier] = num(isObj(s.tierAnswered) ? s.tierAnswered[tier] : 0);
          const last = isObj(s.tierLastAt) ? s.tierLastAt[tier] : 0;
          if (Number.isFinite(last) && last > 0) t.tierLastAt[tier] = last;
        });
        t.attempts = num(s.attempts);
        t.successes = num(s.successes);
        t.chestOpened = s.chestOpened === true;
        t.placed = s.placed === true;
        t.seen = Array.isArray(s.seen) ? s.seen.filter(x => typeof x === 'string' && x.length <= 40).slice(-this.SEEN_MAX) : [];
        out.terres[k] = t;
      });
    }

    if (isObj(data.routes)) {
      Object.keys(data.routes).filter(k => this.isSafeId(k)).slice(0, 2000).forEach(k => { out.routes[k] = num(data.routes[k]); });
    }
    if (isObj(data.gaps)) {
      Object.keys(data.gaps).filter(k => this.isSafeId(k)).slice(0, 2000).forEach(k => {
        const g = data.gaps[k];
        if (!isObj(g)) return;
        out.gaps[k] = { n: num(g.n), days: days(g.days), last: num(g.last) };
      });
    }
    if (isObj(data.astuces)) {
      Object.keys(data.astuces).filter(k => this.isSafeId(k)).slice(0, 2000).forEach(k => {
        const a = data.astuces[k];
        if (!isObj(a)) return;
        out.astuces[k] = { at: isDay(a.at) ? a.at : '', days: days(a.days) };
      });
    }
    if (isObj(data.quests)) out.quests.done = num(data.quests.done);
    if (isObj(data.dictees)) {
      Object.keys(data.dictees).filter(k => this.isSafeId(k)).slice(0, 2000).forEach(k => {
        const x = data.dictees[k];
        if (!isObj(x)) return;
        out.dictees[k] = { best: Math.min(100, num(x.best)), attempts: num(x.attempts), last: isDay(x.last) ? x.last : '' };
      });
    }
    if (isObj(data.style)) {
      out.style.cadre = this.isSafeId(data.style.cadre) ? data.style.cadre : '';
      out.style.palette = this.isSafeId(data.style.palette) ? data.style.palette : '';
    }
    if (isObj(data.livres)) {
      const text = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, max) : '');
      Object.keys(data.livres).filter(k => this.isSafeId(k)).slice(0, 300).forEach(k => {
        const b = data.livres[k];
        if (!isObj(b) || !['envie', 'encours', 'lu'].includes(b.statut)) return;
        out.livres[k] = {
          statut: b.statut,
          note: Math.round(Math.min(5, num(b.note))),
          avis: text(b.avis, this.AVIS_MAX),
          citation: text(b.citation, this.CITATION_MAX),
          jour: isDay(b.jour) ? b.jour : '',
          partie: Math.round(Math.min(20, num(b.partie))),
          quiz: b.quiz === true
        };
      });
    }
    if (isObj(data.stats)) {
      out.stats.answers = num(data.stats.answers);
      out.stats.good = num(data.stats.good);
    }
    return out;
  },

  // Dernière lecture : texte brut → données normalisées (en JSON), pour ne pas tout revérifier à chaque appel
  _cache: { raw: null, json: null },
  /** Vrai quand la progression vient d'une version plus récente du site : on n'écrit plus, pour ne rien perdre. */
  newer: false,
  /** Faux quand le navigateur refuse d'enregistrer : la progression ne dure que le temps de la visite. */
  persistent: true,

  readRaw() {
    if (this._memory !== null) return this._memory;
    try { return window.localStorage.getItem(this.KEY); } catch (e) { this.persistent = false; return null; }
  },

  load() {
    const raw = this.readRaw();
    if (raw !== null && raw === this._cache.raw) return JSON.parse(this._cache.json);
    let parsed = null;
    try { parsed = raw ? JSON.parse(raw) : null; } catch (e) { parsed = null; }
    this.newer = !!(parsed && Number.isFinite(parsed.version) && parsed.version > this.VERSION);
    const out = this.normalize(parsed);
    this._cache = { raw, json: JSON.stringify(out) };
    return out;
  },

  save(data) {
    if (this.newer) return; // une version plus récente du site a écrit ici : ne pas effacer ses champs
    const json = JSON.stringify(this.normalize(data));
    if (this._memory !== null) {
      // Repli en mémoire : on retente le vrai stockage (place libérée, autre onglet…)
      try { window.localStorage.setItem(this.KEY, json); this._memory = null; this.persistent = true; return; } catch (e) { this._memory = json; return; }
    }
    try {
      window.localStorage.setItem(this.KEY, json);
    } catch (e) {
      this._memory = json;
      this.persistent = false;
    }
  },

  /** Demande au navigateur de ne pas effacer la progression quand l'appareil manque de place. */
  askPersist() {
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* sans effet */ }
  },

  /** Modifie la progression par une fonction et l'enregistre. Renvoie les données à jour. */
  update(fn) {
    const data = this.load();
    const out = fn(data) || data;
    this.save(out);
    return this.load();
  },

  getTerre(id) {
    const d = this.load();
    return d.terres[id] || this.emptyTerre();
  },

  exportJson() {
    return JSON.stringify({ app: 'etabli-des-lettres', exportedAt: new Date().toISOString(), data: this.load() }, null, 2);
  },

  /** Importe un fichier exporté. Renvoie true si le contenu était reconnu. */
  importJson(text) {
    const data = this.previewImport(text);
    if (!data) return false;
    this.newer = false;
    this.save(data);
    return true;
  },
  /** Lit un fichier exporté sans rien enregistrer : données normalisées, ou null si le fichier n'est pas reconnu. */
  previewImport(text) {
    let parsed;
    try { parsed = JSON.parse(text); } catch (e) { return null; }
    if (!parsed || parsed.app !== 'etabli-des-lettres' || !parsed.data) return null;
    return this.normalize(parsed.data);
  },

  reset() {
    this.newer = false;
    this.save(this.defaults());
  }
};
