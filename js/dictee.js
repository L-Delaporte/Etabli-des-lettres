/**
 * Dictées : découpage en groupes de lecture, alignement de la copie et diagnostic des fautes.
 *
 * Texte source avec annotations : « Les enfants {chantent|acc.sujet-verbe} dans la cour. »
 * L'annotation donne la cause de la faute si l'élève se trompe sur ce mot. Sans annotation,
 * la cause est devinée (accent, homophone connu, accord, é/er, double consonne, majuscule…).
 *
 * Utilisé à la fois par le site et par scripts/build_dictees_audio.js (même découpage des groupes).
 */
(function (root) {
  const WORD = 'A-Za-zÀ-ÖØ-öø-ÿŒœÆæ';
  const TOKEN_RE = new RegExp(`[${WORD}]+(?:-[${WORD}]+)*'?|\\d+(?:[.,]\\d+)?|[.,;:!?…]`, 'g');
  const SCORED_PUNCT = new Set(['.', ',', ';', ':', '!', '?', '…']);

  /** Libellés et conseils de chaque cause de faute propre aux dictées. */
  const CAUSES = {
    'dict.accent': { label: 'Accent', family: 'accent', tip: 'Il manque un accent, ou il y en a un de trop. Écoute le son : « é » fermé (été), « è » ouvert (mère), « ê » souvent à la place d\'un ancien s (forêt → forestier).' },
    'dict.double': { label: 'Lettre double', family: 'usage', tip: 'Une lettre doublée est oubliée ou en trop. Cherche un mot de la même famille, et note ce mot dans ton carnet pour le retenir.' },
    'dict.e-er': { label: 'é, er, ez, ait…', family: 'accord', tip: 'Remplace le verbe par « vendre » ou « vendu » : si « vendre » marche, c\'est -er ; si « vendu » marche, c\'est -é. Avec « il » à l\'imparfait : -ait.' },
    'dict.accord': { label: 'Accord', family: 'accord', astuce: 'chaine', tip: 'Cherche le chef de la chaîne : le nom (pour le petit mot et l\'adjectif) ou le sujet (pour le verbe). Pluriel → s, x ou -ent ; féminin → e.' },
    'dict.usage': { label: 'Orthographe du mot', family: 'usage', tip: 'Ce mot s\'écrit d\'une façon qu\'il faut retenir. Regarde-le bien, épelle-le, puis réécris-le sans le modèle.' },
    'dict.majuscule': { label: 'Majuscule', family: 'ponct', tip: 'Une majuscule au début de chaque phrase et pour les noms propres (prénoms, villes, pays).' },
    'dict.ponct': { label: 'Ponctuation', family: 'ponct', tip: 'La voix dit la ponctuation : « virgule », « point »… Écoute aussi les pauses : un point termine la phrase, une virgule marque une petite pause.' },
    'dict.oubli': { label: 'Mot oublié', family: 'mot', tip: 'Un mot manque. Réécoute le groupe de mots et compte-les sur tes doigts.' },
    'dict.ajout': { label: 'Mot en trop', family: 'mot', tip: 'Un mot n\'est pas dans le texte. Réécoute le groupe de mots.' },
    'dict.coupure': { label: 'Mots collés ou coupés', family: 'mot', tip: 'Deux mots sont collés, ou un mot est coupé en deux : « parce que » s\'écrit en deux mots, « aujourd\'hui » en un seul.' }
  };

  const PUNCT_SPOKEN = { ',': 'virgule', '.': 'point', '!': 'point d\'exclamation', '?': 'point d\'interrogation', ':': 'deux-points', ';': 'point-virgule', '…': 'points de suspension' };

  function nfc(s) {
    return String(s == null ? '' : s).normalize('NFC').replace(/[’‘ʼ´`]/g, '\'').replace(/[   ]/g, ' ');
  }
  function low(s) { return s.toLocaleLowerCase('fr'); }
  function strip(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC'); }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const isPunct = t => SCORED_PUNCT.has(t);
  /** Mot juste, y compris dans sa graphie rectifiée de 1990 (ile pour île, goute pour goûte). */
  const same = (ref, given) => ref === given || (!!root.LettresChecker && root.LettresChecker.rectif1990(ref) === given);

  const D = {
    CAUSES,

    /** Texte annoté → { plain, tags: Map(index du mot → étiquette) } */
    parse(source) {
      const tags = new Map();
      let plain = '';
      const re = /\{([^|{}]+)\|([\w.:-]+)\}/g;
      let last = 0, m;
      while ((m = re.exec(source))) {
        plain += source.slice(last, m.index);
        const before = this.tokenize(plain).filter(t => !isPunct(t)).length;
        tags.set(before, m[2]);
        plain += m[1];
        last = re.lastIndex;
      }
      plain += source.slice(last);
      return { plain: nfc(plain), tags };
    },

    tokenize(text) {
      return nfc(text).match(TOKEN_RE) || [];
    },

    /**
     * Groupes de lecture : on coupe aux points, puis aux virgules et points-virgules,
     * et on redécoupe les groupes trop longs (plus de 8 mots) avant un petit mot de liaison.
     */
    segments(text, max = 8) {
      const plain = nfc(text).replace(/\s+/g, ' ').trim();
      const parts = plain.match(/[^.,;:!?…]+[.,;:!?…]*/g) || [];
      const out = [];
      const LINK = /^(et|mais|qui|que|quand|pour|avec|dans|sur|sous|vers|puis|car|où|depuis|pendant|entre|parce)$/i;
      parts.map(p => p.trim()).filter(Boolean).forEach(p => {
        const words = p.split(' ');
        if (words.length <= max) { out.push(p); return; }
        let start = 0;
        while (words.length - start > max) {
          let cut = start + Math.ceil((words.length - start) / Math.ceil((words.length - start) / max));
          for (let k = cut; k > start + 2; k--) if (LINK.test(words[k])) { cut = k; break; }
          out.push(words.slice(start, cut).join(' '));
          start = cut;
        }
        out.push(words.slice(start).join(' '));
      });
      return out;
    },

    /** Le groupe tel que la voix le dicte : avec la ponctuation dite à voix haute. */
    spoken(segment) {
      const m = segment.match(/([.,;:!?…]+)\s*$/);
      if (!m) return segment;
      const body = segment.slice(0, m.index).trim();
      const said = Array.from(m[1]).map(c => PUNCT_SPOKEN[c]).filter(Boolean).join(', ');
      return said ? `${body} ; ${said}.` : body;
    },

    /** Étiquette de taxonomie d'une confusion entre deux sosies connus (a / à, son / sont…). */
    homophoneTag(ref, given) {
      const A = root.LETTRES_ASTUCES || {};
      const r = low(ref.replace(/'$/, '')), g = low(given.replace(/'$/, ''));
      for (const id of Object.keys(A)) {
        const a = A[id];
        if (a.kind === 'form' || !a.options) continue;
        if (a.options.includes(r) && a.options.includes(g)) {
          const T = root.LETTRES_TAXONOMY || {};
          return Object.keys(T).find(k => T[k].astuce === id) || null;
        }
      }
      return null;
    },

    /** Cause d'une faute sur un mot (ref = attendu, given = écrit). */
    cause(ref, given, annotated) {
      if (low(ref) === low(given)) return 'dict.majuscule';
      const r = low(ref), g = low(given);
      // Les sosies d'abord : « à » pour « a » est une confusion de mots, pas un oubli d'accent
      const homo = this.homophoneTag(ref, given);
      if (homo) return homo;
      if (strip(r) === strip(g)) return 'dict.accent';
      if (annotated) return annotated;
      const endings = /(aient|ais|ait|ées|és|ée|é|er|ez)$/;
      const sr = r.replace(endings, ''), sg = g.replace(endings, '');
      if (sr === sg && sr.length >= 2 && endings.test(r) && endings.test(g)) return 'conj.e-er';
      const agree = /(ent|es|nt|s|x|e)$/;
      if (r.replace(agree, '') === g.replace(agree, '') && r.replace(agree, '').length >= 2) return 'dict.accord';
      const single = s => s.replace(/(.)\1+/g, '$1');
      if (single(r) === single(g)) return 'dict.double';
      return 'dict.usage';
    },

    /**
     * Compare la copie au texte. Renvoie :
     *   entries : dans l'ordre du texte, { ref, given, ok, tag, punct } (+ { ref: null, given } pour un mot en trop)
     *   words, wordsOk : nombre de mots du texte et de mots justes
     *   counts : nombre de fautes par cause
     */
    correct(source, copy) {
      const { plain, tags } = this.parse(source);
      const R = this.tokenize(plain), G = this.tokenize(copy);
      const wordIndex = []; // index du mot (hors ponctuation) pour chaque jeton du texte
      let w = 0;
      R.forEach((t, i) => { wordIndex[i] = isPunct(t) ? -1 : w++; });
      const n = R.length, m = G.length;
      const INF = 1e9;
      const cost = Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(INF));
      const back = Array.from({ length: n + 1 }, () => new Array(m + 1));
      cost[0][0] = 0;
      const glue = (a, b) => low(a + b).replace(/'/g, '');
      const sub = (a, b) => {
        if (same(a, b)) return 0;
        if (isPunct(a) !== isPunct(b)) return INF;
        if (isPunct(a)) return 0.6;
        if (low(a) === low(b)) return 0.1;
        const la = low(a), lb = low(b);
        return 0.3 + 1.4 * lev(la, lb) / Math.max(la.length, lb.length);
      };
      for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= m; j++) {
          const c = cost[i][j];
          if (c === INF) continue;
          const relax = (ii, jj, v, op) => { if (v < cost[ii][jj]) { cost[ii][jj] = v; back[ii][jj] = { op, i, j }; } };
          if (i < n && j < m) relax(i + 1, j + 1, c + sub(R[i], G[j]), 'sub');
          if (i < n) relax(i + 1, j, c + (isPunct(R[i]) ? 0.6 : 1), 'del');
          if (j < m) relax(i, j + 1, c + (isPunct(G[j]) ? 0.6 : 1), 'ins');
          // « par ce que » pour « parce que » : un mot du texte écrit en deux
          if (i < n && j + 1 < m && !isPunct(R[i]) && !isPunct(G[j]) && !isPunct(G[j + 1]) && glue(G[j], G[j + 1]) === glue(R[i], '')) relax(i + 1, j + 2, c + 0.5, 'split');
          // « toutàcoup » : deux mots du texte collés
          if (i + 1 < n && j < m && !isPunct(R[i]) && !isPunct(R[i + 1]) && !isPunct(G[j]) && glue(R[i], R[i + 1]) === glue(G[j], '')) relax(i + 2, j + 1, c + 0.5, 'merge');
        }
      }
      const ops = [];
      for (let i = n, j = m; i > 0 || j > 0;) { const b = back[i][j]; ops.push(b); i = b.i; j = b.j; }
      ops.reverse();
      const entries = [];
      const counts = {};
      const add = tag => { counts[tag] = (counts[tag] || 0) + 1; };
      ops.forEach(o => {
        if (o.op === 'sub') {
          const ref = R[o.i], given = G[o.j], punct = isPunct(ref);
          const ok = same(ref, given);
          let tag = ok ? null : (punct ? 'dict.ponct' : this.cause(ref, given, tags.get(wordIndex[o.i])));
          if (tag === 'dict.e-er') tag = 'conj.e-er'; // même règle que la terre é, er, ait : le carnet les cumule
          if (tag) add(tag);
          entries.push({ ref, given, ok, tag, punct });
        } else if (o.op === 'del') {
          const punct = isPunct(R[o.i]);
          const tag = punct ? 'dict.ponct' : 'dict.oubli';
          add(tag);
          entries.push({ ref: R[o.i], given: '', ok: false, tag, punct });
        } else if (o.op === 'ins') {
          const punct = isPunct(G[o.j]);
          const tag = punct ? 'dict.ponct' : 'dict.ajout';
          add(tag);
          entries.push({ ref: null, given: G[o.j], ok: false, tag, punct });
        } else if (o.op === 'split') {
          add('dict.coupure');
          entries.push({ ref: R[o.i], given: `${G[o.j]} ${G[o.j + 1]}`, ok: false, tag: 'dict.coupure', punct: false });
        } else if (o.op === 'merge') {
          add('dict.coupure');
          entries.push({ ref: `${R[o.i]} ${R[o.i + 1]}`, given: G[o.j], ok: false, tag: 'dict.coupure', punct: false, two: true });
        }
      });
      const words = R.filter(t => !isPunct(t)).length;
      const wrongWords = entries.filter(e => !e.ok && !e.punct && e.ref !== null).reduce((s, e) => s + (e.two ? 2 : 1), 0);
      return { entries, words, wordsOk: Math.max(0, words - wrongWords), counts, extra: entries.filter(e => e.ref === null && !e.punct).length };
    },

    /** Note sur 100 : mots justes, moins un demi-point par mot en trop et un quart par faute de ponctuation. */
    score(res) {
      if (!res.words) return 0;
      const punct = Object.keys(res.counts).filter(k => k === 'dict.ponct').reduce((s, k) => s + res.counts[k], 0);
      const raw = (res.wordsOk - 0.5 * res.extra - 0.25 * punct) / res.words;
      return Math.max(0, Math.min(100, Math.round(100 * raw)));
    }
  };

  root.LettresDictee = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
