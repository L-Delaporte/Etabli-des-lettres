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

  /**
   * Causes de faute propres aux dictées. Chaque cause a soit une carte astuce de la collection
   * (astuce), soit sa propre carte (card : titre, test, pourquoi, piège), pour qu'une faute cliquée
   * ait toujours une aide qui lui correspond. Les fautes d'accent, de lettre double, de lettre muette…
   * reçoivent directement une étiquette de la taxonomie (us.accent, us.double…) : voir cause().
   */
  const CAUSES = {
    'dict.accent': { label: 'Accent', family: 'accent', astuce: 'us-accent', tip: 'Il manque un accent, ou il y en a un de trop.' },
    'dict.double': { label: 'Lettre double', family: 'usage', astuce: 'us-double', tip: 'Une lettre doublée est oubliée ou en trop.' },
    'dict.e-er': { label: 'é, er, ez, ait…', family: 'conjugaison', astuce: 'e-er', tip: 'Remplace le verbe par « vendre », « vendu » ou « vendait ».' },
    'dict.accord': { label: 'Accord', family: 'accord', astuce: 'chaine', tip: 'La fin du mot est fausse : il faut l\'accorder.' },
    'dict.usage': { label: 'Orthographe du mot', family: 'usage', tip: 'Ce mot s\'écrit d\'une façon qu\'il faut retenir.',
      card: { title: 'Retenir un mot difficile', test: 'Regarde le mot, ferme les yeux et épelle-le dans ta tête, puis écris-le sans le modèle et compare lettre par lettre.',
        why: 'Certaines lettres ne s\'entendent pas ou s\'écrivent de plusieurs façons (o, au, eau ; s, ss, c, ç) : seule la mémoire du mot les garde.',
        trap: 'Cherche un mot de la même famille : il donne souvent la lettre cachée (chant → chanter, grand → grande).' } },
    'dict.majuscule': { label: 'Majuscule', family: 'ponct', tip: 'Il manque une majuscule, ou il y en a une de trop.',
      card: { title: 'La majuscule', test: 'Après un point (. ! ? …), le mot suivant commence par une majuscule. Les noms propres aussi : prénoms, villes, pays, fleuves.',
        why: 'La majuscule montre au lecteur qu\'une nouvelle phrase commence, ou qu\'un mot désigne une seule personne ou un seul lieu.',
        trap: 'Après une virgule ou deux-points, pas de majuscule. Les jours et les mois s\'écrivent en minuscules : lundi, mars.' } },
    'dict.ponct': { label: 'Ponctuation', family: 'ponct', tip: 'Un signe de ponctuation manque, est en trop ou n\'est pas le bon.',
      card: { title: 'La ponctuation dictée', test: 'La voix dit chaque signe : « virgule », « point », « point d\'interrogation ». Écris-le dès que tu l\'entends, collé au mot d\'avant.',
        why: 'Le point ferme une phrase, la virgule marque une petite pause, le point d\'interrogation pose une question.',
        trap: 'Ne mets pas de virgule entre le sujet et son verbe : « Le petit chat, dort » est faux.' } },
    'dict.oubli': { label: 'Mot oublié', family: 'mot', tip: 'Un mot du texte manque dans ta copie.',
      card: { title: 'Ne pas perdre de mot', test: 'Pendant la relecture, suis ta copie du doigt et répète chaque groupe de mots à voix basse : chaque mot entendu doit être écrit.',
        why: 'Les petits mots (le, de, à, en, y) s\'entendent à peine et sont les plus souvent oubliés.',
        trap: 'Dans « il n\'y a », le n\' et le y passent vite à l\'oral : ne les oublie pas.' } },
    'dict.ajout': { label: 'Mot en trop', family: 'mot', tip: 'Ta copie contient un mot qui n\'est pas dans le texte.',
      card: { title: 'Pas de mot en trop', test: 'Relis ta copie à voix basse : si un mot ne figure pas dans ce que tu as entendu, barre-le.',
        why: 'On ajoute parfois un mot par habitude de parler : « il y a pas » à l\'oral devient « il n\'y a pas » à l\'écrit, sans rien de plus.',
        trap: 'Attention aux mots répétés quand on reprend l\'écoute d\'un groupe : ne les écris pas deux fois.' } },
    'dict.coupure': { label: 'Mots collés ou coupés', family: 'mot', tip: 'Deux mots sont collés, ou un mot est coupé en deux.',
      card: { title: 'Un mot ou deux mots ?', test: 'Essaie de glisser un autre mot entre les deux : si c\'est possible, ce sont deux mots (« à côté » → « à son côté »).',
        why: 'Certains mots en un seul bloc se disent comme deux mots : aujourd\'hui, quelquefois, autrefois. D\'autres restent séparés : parce que, tout à coup, à peu près.',
        trap: '« parce que » s\'écrit toujours en deux mots, et « quelquefois » (parfois) en un seul.' } }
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
      const r = low(ref), g = low(given);
      const T = root.LETTRES_TAXONOMY || {};
      const tagOf = id => Object.keys(T).find(k => T[k].astuce === id) || null;
      const cards = Object.keys(A).filter(id => A[id].kind !== 'form' && A[id].options);
      // Plusieurs cartes partagent leurs choix (son / sont et on / ont ; ou / où et ce / se) :
      // la carte dont la paire contient les deux mots passe d'abord, sinon celle qui contient le mot attendu.
      const has = (list, w) => !!list && (list.includes(w) || list.includes(w.replace(/'$/, '')));
      const pick = cards.find(id => has(A[id].pair, r) && has(A[id].pair, g))
        || cards.find(id => has(A[id].options, r) && has(A[id].options, g) && has(A[id].pair, r))
        || cards.find(id => has(A[id].options, r) && has(A[id].options, g));
      return pick ? tagOf(pick) : null;
    },

    /**
     * Faute d'orthographe d'usage : la règle de la route des Lettres Muettes qui l'explique,
     * quand on peut la reconnaître (r = attendu, g = écrit, en minuscules).
     */
    usageTag(r, g) {
      const single = s => s.replace(/(.)\1+/g, '$1');
      if (single(r) === single(g)) return 'us.double';
      // Lettre muette finale oubliée ou ajoutée : chat / cha, grand / gran
      if ((r.length === g.length + 1 && r.startsWith(g) && /[tdspxgc]$/.test(r))
        || (g.length === r.length + 1 && g.startsWith(r) && /[tdspxgc]$/.test(g))) return 'us.muette';
      const eq = (re, by) => r.replace(re, by) === g.replace(re, by);
      if (eq(/[nm](?=[mbp])/g, 'N')) return 'us.m-mbp';
      if (eq(/eau|au|o/g, 'O')) return 'us.o-au-eau';
      if (eq(/(ssion|ction|tion|sion)$/, 'SION')) return 'us.tion';
      if (eq(/(ss|ç|s|c(?=[eiy]))/g, 'S')) return 'us.s-ss';
      if (eq(/(gu(?=[eiy])|ge(?=[aou])|g)/g, 'G')) return 'us.g-gu';
      if (eq(/(euille|euil|aille|ail|eille|eil)$/, 'AIL')) return 'us.ail-eil';
      const plainer = s => s.replace(/ph/g, 'f').replace(/th/g, 't').replace(/rh/g, 'r').replace(/ch(?=r)/g, 'k').replace(/h/g, '').replace(/y/g, 'i');
      if (plainer(r) === plainer(g)) return 'us.savants';
      return 'dict.usage';
    },

    /** Cause d'une faute sur un mot (ref = attendu, given = écrit). */
    cause(ref, given, annotated) {
      if (low(ref) === low(given)) return 'dict.majuscule';
      const r = low(ref), g = low(given);
      // Les sosies d'abord : « à » pour « a » est une confusion de mots, pas un oubli d'accent
      const homo = this.homophoneTag(ref, given);
      if (homo) return homo;
      const isEer = annotated === 'dict.e-er' || annotated === 'conj.e-er';
      // « chante » pour « chanté » sur un mot annoté é / er : c'est la règle é, er, pas un simple accent
      if (strip(r) === strip(g)) return isEer ? 'dict.e-er' : 'us.accent';
      // L'annotation ne vaut que si la faute porte sur ce qu'elle explique : la fin du mot (accord,
      // terminaison du verbe). Une faute dans le radical (« jollies » pour « jolies ») est une faute d'usage.
      const ENDS = /(aient|ent|ait|ais|ées|és|ée|é|er|ez|es|nt|s|x|e)$/;
      const stem = s => s.replace(ENDS, '');
      if (annotated && !/^homo\./.test(annotated) && stem(r) === stem(g) && stem(r).length >= 2) return annotated;
      const endings = /(aient|ais|ait|ées|és|ée|é|er|ez)$/;
      const sr = r.replace(endings, ''), sg = g.replace(endings, '');
      if (sr === sg && sr.length >= 2 && endings.test(r) && endings.test(g)) return 'conj.e-er';
      const agree = /(ent|es|nt|s|x|e)$/;
      if (r.replace(agree, '') === g.replace(agree, '') && r.replace(agree, '').length >= 2 && !this.isMuteEnding(r, g)) return 'dict.accord';
      return this.usageTag(r, g);
    },
    /** « gran » pour « grand », « cha » pour « chat » : une lettre muette finale, pas un accord. */
    isMuteEnding(r, g) {
      return r.length === g.length + 1 && r.startsWith(g) && /[tdpxgc]$/.test(r);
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
      const join = (a, b) => (/'$/.test(a) ? a + b : `${a} ${b}`);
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
          // « s'en » pour « sans », « l'a » pour « la » : deux mots écrits pour un sosie d'un seul mot
          if (i < n && j + 1 < m && !isPunct(R[i]) && !isPunct(G[j]) && !isPunct(G[j + 1])
            && (glue(G[j], G[j + 1]) === glue(R[i], '') || this.homophoneTag(R[i], join(G[j], G[j + 1])))) relax(i + 1, j + 2, c + 0.5, 'split');
          // « toutàcoup » : deux mots du texte collés ; « la » pour « l'a », « plutôt » pour « plus tôt »
          if (i + 1 < n && j < m && !isPunct(R[i]) && !isPunct(R[i + 1]) && !isPunct(G[j])
            && (glue(R[i], R[i + 1]) === glue(G[j], '') || this.homophoneTag(join(R[i], R[i + 1]), G[j]))) relax(i + 2, j + 1, c + 0.5, 'merge');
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
          const given = join(G[o.j], G[o.j + 1]);
          const tag = this.homophoneTag(R[o.i], given) || 'dict.coupure';
          add(tag);
          entries.push({ ref: R[o.i], given, ok: false, tag, punct: false });
        } else if (o.op === 'merge') {
          const ref = join(R[o.i], R[o.i + 1]);
          const tag = this.homophoneTag(ref, G[o.j]) || 'dict.coupure';
          add(tag);
          entries.push({ ref, given: G[o.j], ok: false, tag, punct: false, two: true });
        }
      });
      const words = R.filter(t => !isPunct(t)).length;
      const wrongWords = entries.filter(e => !e.ok && !e.punct && e.ref !== null).reduce((s, e) => s + (e.two ? 2 : 1), 0);
      return { entries, words, wordsOk: Math.max(0, words - wrongWords), counts, extra: entries.filter(e => e.ref === null && !e.punct).length };
    },

    /**
     * Aide affichée pour une faute : libellé, famille (couleur) et carte astuce de la collection,
     * ou carte propre aux dictées. Toute étiquette que correct() peut produire en a une.
     */
    helpFor(tag) {
      const T = (root.LETTRES_TAXONOMY || {})[tag];
      if (T) return { label: T.label, family: T.family, astuce: T.astuce, card: null, tip: null };
      const c = CAUSES[tag] || CAUSES['dict.usage'];
      return { label: c.label, family: c.family, astuce: c.astuce || null, card: c.card || null, tip: c.tip };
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
