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
        trap: 'Un mot de la même famille donne souvent la lettre cachée (chant → chanter, dent → dentiste), mais pas toujours : en cas de doute, ouvre le dictionnaire.' } },
    'dict.majuscule': { label: 'Majuscule', family: 'ponct', tip: 'Il manque une majuscule, ou il y en a une de trop.',
      card: { title: 'La majuscule', test: 'Après un point (. ! ? …), le mot suivant commence par une majuscule. Les noms propres aussi : prénoms, villes, pays, fleuves.',
        why: 'La majuscule montre au lecteur qu\'une nouvelle phrase commence, ou qu\'un mot désigne une seule personne ou un seul lieu.',
        trap: 'Après une virgule ou deux-points, pas de majuscule. Les jours et les mois s\'écrivent en minuscules : lundi, mars. Sur une majuscule, garde l\'accent : À demain, École (le clavier d\'accents du site a une touche Maj).' } },
    'dict.ponct': { label: 'Ponctuation', family: 'ponct', tip: 'Un signe de ponctuation manque, est en trop ou n\'est pas le bon.',
      card: { title: 'La ponctuation dictée', test: 'La voix dit chaque signe : « virgule », « point », « point d\'interrogation ». Écris-le dès que tu l\'entends : la virgule et le point se collent au mot d\'avant ; avant ? ! ; et deux-points, on laisse une espace.',
        why: 'Le point ferme une phrase, la virgule marque une petite pause, le point d\'interrogation pose une question.',
        trap: 'Ne mets pas de virgule entre le sujet et son verbe : « Le petit chat, dort » est faux.' } },
    'dict.chiffres': { label: 'Nombre en chiffres', family: 'mot', tip: 'Dans une dictée, les nombres s\'écrivent en lettres.',
      card: { title: 'Les nombres en lettres', test: 'Dans une dictée, écris tous les nombres en lettres, même les années : « en mille neuf cent soixante-neuf ».',
        why: 'La dictée vérifie l\'orthographe des mots : les chiffres ne montrent pas comment tu écris les nombres.',
        trap: 'Les traits d\'union : on peut les mettre partout (vingt-et-un, deux-cents), comme le permettent les rectifications de 1990, ou seulement entre les nombres plus petits que cent (vingt et un, deux cents).' } },
    'dict.trait-union': { label: 'Trait d\'union', family: 'mot', tip: 'Un trait d\'union manque, ou il y en a un en trop.',
      card: { title: 'Le trait d\'union', test: 'Dans une question où le sujet est après le verbe, un trait d\'union les relie : vas-tu, va-t-il, que fait-elle ?',
        why: 'Le trait d\'union soude des mots qui forment un tout : un mot composé (arc-en-ciel), un nombre (dix-sept), un verbe et son pronom (prends-le).',
        trap: 'Certaines expressions n\'en ont pas : tout à coup, à peu près, tout à fait.' } },
    'dict.oubli': { label: 'Mot oublié', family: 'mot', tip: 'Un mot du texte manque dans ta copie.',
      card: { title: 'Ne pas perdre de mot', test: 'Pendant la relecture, suis ta copie du doigt et répète chaque groupe de mots à voix basse : chaque mot entendu doit être écrit.',
        why: 'Les petits mots (le, de, à, en, y) s\'entendent à peine et sont les plus souvent oubliés.',
        trap: 'Dans « il n\'y a », le n\' et le y passent vite à l\'oral : ne les oublie pas.' } },
    'dict.ajout': { label: 'Mot en trop', family: 'mot', tip: 'Ta copie contient un mot qui n\'est pas dans le texte.',
      card: { title: 'Pas de mot en trop', test: 'Relis ta copie à voix basse : si un mot ne figure pas dans ce que tu as entendu, barre-le.',
        why: 'On ajoute parfois un mot par habitude de parler : on entend « mon frère arrive » et on écrit « mon frère il arrive ». Écris seulement les mots entendus.',
        trap: 'Attention aux mots répétés quand on reprend l\'écoute d\'un groupe : ne les écris pas deux fois.' } },
    'dict.coupure': { label: 'Mots collés ou coupés', family: 'mot', tip: 'Deux mots sont collés, ou un mot est coupé en deux.',
      card: { title: 'Un mot ou deux mots ?', test: 'Essaie de glisser un autre mot entre les deux : si c\'est possible, ce sont deux mots (« à côté » → « à son côté »)  ; sinon, il faut retenir l\'écriture : parce que et tout à coup restent en plusieurs mots, aujourd\'hui s\'écrit en un seul.',
        why: 'Certains mots en un seul bloc se disent comme deux mots : aujourd\'hui, quelquefois, autrefois. D\'autres restent séparés : parce que, tout à coup, à peu près.',
        trap: '« parce que » s\'écrit toujours en deux mots, et « quelquefois » (parfois) en un seul.' } }
  };

  const PUNCT_SPOKEN = { ',': 'virgule', '.': 'point', '!': 'point d\'exclamation', '?': 'point d\'interrogation', ':': 'deux-points', ';': 'point-virgule', '…': 'points de suspension' };

  function nfc(s) {
    return String(s == null ? '' : s).normalize('NFC').replace(/[’‘ʼ´`]/g, '\'').replace(/[   ]/g, ' ');
  }
  function low(s) { return s.toLocaleLowerCase('fr'); }
  /** Avant le découpage en mots : tirets, apostrophes et espaces invisibles des téléphones, « ... » tapé pour « … ». */
  function clean(s) {
    return nfc(s).replace(/[′‛]/g, '\'').replace(/[‐‑‒–−]/g, '-').replace(/[​-‍­﻿]/g, '').replace(/\.\.\./g, '…');
  }

  // Nombres en lettres : « vingt et un » et « vingt-et-un » (graphie de 1990) donnent le même mot.
  const LETTER = 'A-Za-zÀ-ÖØ-öø-ÿŒœÆæ';
  const NUM = 'zéro|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille';
  const NUM_RUN = new RegExp(`(^|[^${LETTER}'-])((?:${NUM})(?:(?:[ -]et)?[ -](?:${NUM}))+)(?![${LETTER}'-])`, 'gi');
  function joinNumbers(s) {
    return s.replace(NUM_RUN, (all, pre, run) => pre + run.replace(/[ -]+/g, '-'));
  }
  /** Entier écrit en chiffres → en lettres, graphie de 1990 (traits d'union partout), jusqu'à 9 999. */
  function inWords(n) {
    const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
    const T = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
    const below100 = x => {
      if (x <= 16) return U[x];
      if (x < 20) return 'dix-' + U[x - 10];
      const t = Math.floor(x / 10), u = x % 10;
      if (t === 7) return 'soixante-' + (u === 1 ? 'et-onze' : below100(10 + u));
      if (t === 9) return 'quatre-vingt-' + below100(10 + u);
      if (t === 8) return u ? 'quatre-vingt-' + U[u] : 'quatre-vingts';
      return T[t] + (u === 1 ? '-et-un' : u ? '-' + U[u] : '');
    };
    const below1000 = x => {
      const c = Math.floor(x / 100), r = x % 100;
      if (!c) return below100(r);
      const head = c === 1 ? 'cent' : U[c] + '-cent' + (r ? '' : 's');
      return r ? head + '-' + below100(r) : head;
    };
    if (n < 1000) return below1000(n);
    const k = Math.floor(n / 1000), r = n % 1000;
    return (k === 1 ? 'mille' : below1000(k) + '-mille') + (r ? '-' + below1000(r) : '');
  }
  /** Le même nombre en lettres, quelle que soit la place des traits d'union et du « et ». */
  const numKey = s => low(s).replace(/-et-/g, '-').replace(/-/g, '');
  /** Graphies admises toutes les deux (dictionnaires, rectifications de 1990). */
  const ALT = [['sandwichs', 'sandwiches'], ['matchs', 'matches'], ['clé', 'clef'], ['clés', 'clefs'], ['événement', 'évènement'],
    ['événements', 'évènements'], ['week-end', 'weekend'], ['week-ends', 'weekends'], ['cuillère', 'cuiller'], ['cuillères', 'cuillers'],
    ['oignon', 'ognon'], ['oignons', 'ognons'], ['nénuphar', 'nénufar'], ['nénuphars', 'nénufars'], ['après-midi', 'après-midis']];
  const altOf = w => { const l = low(w); const p = ALT.find(x => x.includes(l)); return p ? p : [l]; };
  const unlig = s => s.replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/Œ/g, 'OE').replace(/Æ/g, 'AE');
  /** Majuscule accentuée écrite sans accent (« A » pour « À », « Ecole » pour « École ») : acceptée, avec un conseil. */
  const capAccent = (ref, given) => /^[ÀÂÉÈÊËÎÏÔÙÛÇ]/.test(ref) && strip(ref.charAt(0)) === given.charAt(0) && ref.slice(1) === given.slice(1);
  /** Verbes en -ayer : « paie » et « paye », « essaieront » et « essayeront ». */
  const ayer = s => low(s).replace(/ay(?=e)/g, 'ai');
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
  /**
   * Mot juste, y compris dans une graphie admise : rectifiée de 1990 (ile pour île, goute pour goûte, murissent),
   * nombre avec ou sans traits d'union, « oe » pour « œ », graphie double (clé, clef), majuscule accentuée sans accent.
   */
  const rect = w => (root.LettresChecker && root.LettresChecker.rectif1990(w)) || w;
  const rect1990 = w => w.split('-').map(rect).join('-');
  const same = (ref, given) => {
    if (ref === given) return true;
    if (!ref || !given || isPunct(ref) || isPunct(given)) return false;
    const g = capAccent(ref, given) ? ref : given;
    if (ref === g) return true;
    if (rect1990(ref) === g || unlig(ref) === unlig(g) || unlig(rect1990(ref)) === unlig(g)) return true;
    if (/^[a-zà-ÿ]/i.test(ref) && new RegExp(`^(?:${NUM})(?:-|$)`, 'i').test(ref) && numKey(ref) === numKey(g) && ref.charAt(0) === g.charAt(0)) return true;
    if (altOf(ref).includes(low(g)) && ref.charAt(0) === g.charAt(0)) return true;
    if (/a[yi]e/.test(low(ref)) && ayer(ref) === ayer(g) && ref.charAt(0) === g.charAt(0)) return true;
    return false;
  };

  const D = {
    CAUSES,

    /** Texte annoté → { plain, tags: Map(index du mot → étiquette) } */
    parse(source) {
      const tags = new Map();
      const alts = new Map();
      let plain = '';
      // {mot|étiquette} ou {mot|étiquette|autre} : « autre » est une graphie juste elle aussi, quand l'oreille
      // ne peut pas trancher (« Les poneys attendent {leur|homo.leur-leurs|leurs} repas »).
      const re = /\{([^|{}]+)\|([\w.:-]+)(?:\|([^|{}]+))?\}/g;
      let last = 0, m;
      while ((m = re.exec(source))) {
        plain += source.slice(last, m.index);
        const before = this.tokenize(plain).filter(t => !isPunct(t)).length;
        tags.set(before, m[2]);
        if (m[3]) alts.set(before, m[3].split('/').map(s => nfc(s).trim()));
        plain += m[1];
        last = re.lastIndex;
      }
      plain += source.slice(last);
      return { plain: nfc(plain), tags, alts };
    },

    tokenize(text) {
      return joinNumbers(clean(text)).match(TOKEN_RE) || [];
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
      const { plain, tags, alts } = this.parse(source);
      const R = this.tokenize(plain);
      // Un nombre écrit en chiffres (« 1969 ») est comparé à sa forme en lettres : une seule faute, « écris en lettres »
      const digits = new Set();
      const G = this.tokenize(copy).map((t, j) => {
        if (/^\d{1,4}$/.test(t)) { digits.add(j); return inWords(+t); }
        return t;
      });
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
      const okAt = (i, j) => {
        if (same(R[i], G[j])) return true;
        const alt = alts.get(wordIndex[i]);
        return !!alt && alt.some(a => same(R[i].charAt(0) === R[i].charAt(0).toLocaleUpperCase('fr') ? a.charAt(0).toLocaleUpperCase('fr') + a.slice(1) : a, G[j]));
      };
      const sub = (i, j) => {
        const a = R[i], b = G[j];
        if (okAt(i, j)) return digits.has(j) ? 0.5 : 0;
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
          if (i < n && j < m) relax(i + 1, j + 1, c + sub(i, j), 'sub');
          // Trait d'union oublié ou ajouté : « vas tu » pour « vas-tu », « tout-à-coup » pour « tout à coup »
          for (let k = 2; k <= 4; k++) {
            if (i < n && j + k <= m && R[i].includes('-') && R[i].split('-').length === k
              && low(R[i]).split('-').every((x, q) => x === low(G[j + q]))) relax(i + 1, j + k, c + 0.5, 'hyph-split:' + k);
            if (j < m && i + k <= n && G[j].includes('-') && G[j].split('-').length === k
              && low(G[j]).split('-').every((x, q) => x === low(R[i + q]))) relax(i + k, j + 1, c + 0.5, 'hyph-merge:' + k);
          }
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
          const ref = R[o.i], punct = isPunct(ref);
          const fromDigits = digits.has(o.j);
          const given = fromDigits ? this.tokenize(copy)[o.j] : G[o.j];
          const right = okAt(o.i, o.j);
          const ok = right && !fromDigits;
          let tag = ok ? null : fromDigits && right ? 'dict.chiffres' : (punct ? 'dict.ponct' : this.cause(ref, G[o.j], tags.get(wordIndex[o.i])));
          if (tag === 'dict.e-er') tag = 'conj.e-er'; // même règle que la terre é, er, ait : le carnet les cumule
          if (tag) add(tag);
          const e = { ref, given, ok, tag, punct };
          if (ok && ref !== given && capAccent(ref, given)) e.advice = 'majuscule-accent';
          entries.push(e);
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
        } else if (/^hyph-/.test(o.op)) {
          const k = +o.op.split(':')[1];
          const split = o.op.startsWith('hyph-split');
          const ref = split ? R[o.i] : R.slice(o.i, o.i + k).join(' ');
          const given = split ? G.slice(o.j, o.j + k).join(' ') : G[o.j];
          add('dict.trait-union');
          entries.push({ ref, given, ok: false, tag: 'dict.trait-union', punct: false });
        } else if (o.op === 'merge') {
          const ref = join(R[o.i], R[o.i + 1]);
          const tag = this.homophoneTag(ref, G[o.j]) || 'dict.coupure';
          add(tag);
          entries.push({ ref, given: G[o.j], ok: false, tag, punct: false, two: true });
        }
      });
      const words = R.filter(t => !isPunct(t)).length;
      // Une majuscule oubliée ne fait pas perdre le mot : elle compte comme une faute de ponctuation (voir score)
      const wrongWords = entries.filter(e => !e.ok && !e.punct && e.ref !== null && e.tag !== 'dict.majuscule').reduce((s, e) => s + (e.two ? 2 : 1), 0);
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

    /** Note sur 100 : mots justes, moins un demi-point par mot en trop et un quart par faute de ponctuation ou de majuscule. */
    score(res) {
      if (!res.words) return 0;
      const punct = Object.keys(res.counts).filter(k => k === 'dict.ponct' || k === 'dict.majuscule').reduce((s, k) => s + res.counts[k], 0);
      const raw = (res.wordsOk - 0.5 * res.extra - 0.25 * punct) / res.words;
      return Math.max(0, Math.min(100, Math.round(100 * raw)));
    }
  };

  root.LettresDictee = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
