/**
 * Correcteur strict des réponses écrites.
 *
 * Contrairement au correcteur des maths, il ne retire JAMAIS les accents ni le « s » final :
 * « mange » n'est pas « mangé ». Il neutralise seulement ce qui ne relève pas de l'orthographe :
 * forme Unicode (NFC), apostrophes typographiques (’ des claviers de téléphone), espaces insécables,
 * espaces en trop, et la casse (la majuscule n'est pas l'objet de ces exercices).
 * Les graphies de 1990 sont acceptées par une liste explicite de variantes, question par question.
 */
window.LettresChecker = {
  normalize(s) {
    return String(s == null ? '' : s)
      .normalize('NFC')
      .replace(/[​-‍­﻿]/g, '')
      .replace(/[’‘ʼ´`′‛]/g, '\'')
      .replace(/[‐‑‒–—−]/g, '-')
      .replace(/[    ]/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/ ?' ?/g, '\'')
      .trim()
      .toLocaleLowerCase('fr');
  },

  /** Ligatures écrites en deux lettres (« coeur » pour « cœur ») : même mot, la touche œ manque aux claviers. */
  unligature(s) {
    return s.replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/Œ/g, 'OE').replace(/Æ/g, 'AE');
  },

  /**
   * Mots qui ne diffèrent que par un accent ou une cédille, mais qui sont deux mots différents :
   * « a » pour « à » n'est pas un oubli d'accent, c'est une confusion de mots.
   */
  DISTINCT: new Set(['a', 'à', 'ou', 'où', 'la', 'là', 'du', 'dû', 'sur', 'sûr', 'des', 'dès', 'mur', 'mûr',
    'cote', 'côte', 'côté', 'tache', 'tâche', 'jeune', 'jeûne', 'foret', 'forêt', 'mat', 'mât', 'notre', 'nôtre',
    'votre', 'vôtre', 'cru', 'crû', 'pecheur', 'pêcheur', 'pécheur', 'roder', 'rôder', 'chasse', 'châsse', 'mais', 'maïs',
    'pale', 'pâle', 'halle', 'hâle', 'ca', 'ça', 'pres', 'près', 'pré', 'prés', 'ete', 'été', 'êtes']),

  /**
   * Graphie rectifiée de 1990 d'un mot, ou null s'il n'en a pas : plus d'accent circonflexe sur i et u
   * (île → ile, il connaît → il connait, goûter → gouter, mûrir → murir), et « ognon ».
   * L'accent reste là où il distingue deux mots : dû, mû, crû, croît, jeûne, et mûr, sûr au masculin singulier.
   * Les terminaisons du passé simple et du subjonctif imparfait gardent aussi le leur.
   */
  rectif1990(word) {
    const w = String(word || '');
    const lw = w.toLocaleLowerCase('fr');
    if (/^(mûr|sûr|dû|mû|crûs?|crûe|crûes|croî[st]|jeûnes?|eût|eûmes|eûtes)$/.test(lw)) return null;
    // Passé simple et subjonctif imparfait gardent leur accent : nous fîmes, vous fûtes, qu'il vînt, qu'il fût
    // (jamais après un o : boîtes, croûtes, voûtes sont des noms ou des présents, qui perdent l'accent)
    if (lw !== 'gît' && (/(?<!o)(îmes|îtes|ûmes|ûtes|înt|înmes|întes)$/.test(lw) || /[^aeiouo]ût$/.test(lw) || /[^aeiou]ît$/.test(lw))) return null;
    let r = w.replace(/î/g, 'i').replace(/û/g, 'u').replace(/Î/g, 'I').replace(/Û/g, 'U');
    r = r.replace(/^([Oo])ignon/, '$1gnon');
    return r !== w ? r : null;
  },

  /** Terminaisons de chaque temps de la route des Saisons, des plus longues aux plus courtes. */
  ENDINGS: {
    'conj.present': ['issent', 'issons', 'issez', 'ent', 'ons', 'ez', 'es', 'is', 'it', 'e', 's', 't', 'x'],
    'conj.imparfait': ['aient', 'ions', 'iez', 'ais', 'ait'],
    'conj.futur': ['ront', 'rons', 'rez', 'rai', 'ras', 'ra'],
    'conj.e-er': ['aient', 'ées', 'ais', 'ait', 'ée', 'és', 'er', 'ez', 'é'],
    'conj.conditionnel': ['raient', 'rions', 'riez', 'rais', 'rait'],
    'conj.imperatif': ['issons', 'issez', 'ons', 'ez', 'is', 'e', 's'],
    'conj.passe-simple': ['èrent', 'irent', 'urent', 'inrent', 'âmes', 'âtes', 'îmes', 'ûmes', 'ins', 'int', 'ai', 'as', 'it', 'ut', 'is', 'us', 'a'],
    'conj.plus-que-parfait': ['aient', 'ions', 'iez', 'ais', 'ait'],
    'conj.subjonctif': ['issions', 'issiez', 'issent', 'isse', 'isses', 'ions', 'iez', 'ent', 'es', 'e'],
    'conj.participes': ['antes', 'ants', 'ante', 'ant']
  },

  /**
   * Où est l'erreur dans un verbe conjugué ? Coupe la réponse en radical + terminaison et compare.
   * Renvoie { part: 'terminaison' | 'radical', radical, ending } ou null (erreur ailleurs, ou réponse juste).
   */
  conjHint(given, expected, tag) {
    const list = this.ENDINGS[tag];
    const g = this.normalize(given), e = this.normalize(expected);
    if (!list || !g || g === e || e.includes(' ')) return null;
    const ending = list.find(x => e.endsWith(x) && e.length > x.length);
    if (!ending) return null;
    const radical = e.slice(0, -ending.length);
    if (g.startsWith(radical) && g !== e) return { part: 'terminaison', radical, ending };
    if (g.endsWith(ending) && !g.startsWith(radical)) return { part: 'radical', radical, ending };
    return null;
  },

  stripAccents(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');
  },

  /**
   * Compare une saisie à la réponse attendue (et à ses variantes admises).
   * Renvoie { ok, accentOnly, empty, ligature } : accentOnly signale une réponse juste à un accent près
   * (jamais quand l'élève a écrit un autre mot, comme « a » pour « à ») ; ligature, une réponse acceptée
   * écrite « oe » au lieu de « œ ». Un point ou une virgule tapé en fin de saisie est ignoré
   * (double espace des téléphones) quand la réponse attendue n'en a pas.
   */
  check(given, expected, variants) {
    let g = this.normalize(given);
    if (!g) return { ok: false, empty: true, accentOnly: false };
    const accepted = [expected].concat(variants || []).map(v => this.normalize(v));
    if (!accepted.some(v => /[.,;:!?…]$/.test(v))) g = g.replace(/ ?[.,;:!?…]+$/, '');
    if (!g) return { ok: false, empty: true, accentOnly: false };
    if (accepted.includes(g)) return { ok: true, empty: false, accentOnly: false };
    const unl = this.unligature(g);
    if (accepted.some(v => v !== this.unligature(v) && this.unligature(v) === unl)) return { ok: true, empty: false, accentOnly: false, ligature: true };
    const otherWord = v => {
      const a = v.split(/[\s'-]+/), b = g.split(/[\s'-]+/);
      return a.length === b.length && a.some((w, i) => w !== b[i] && this.DISTINCT.has(w) && this.DISTINCT.has(b[i]));
    };
    const accentOnly = accepted.some(v => this.stripAccents(this.unligature(v)) === this.stripAccents(unl) && !otherWord(v));
    return { ok: false, empty: false, accentOnly };
  },

  /**
   * Différence lettre à lettre (distance d'édition) pour montrer où est l'erreur.
   * Renvoie une liste de segments { op: 'same' | 'add' | 'del', s } :
   * 'add' = lettre attendue manquante, 'del' = lettre en trop dans la saisie.
   */
  diff(given, expected) {
    const a = Array.from(this.normalize(given));
    const b = Array.from(this.normalize(expected));
    const n = a.length, m = b.length;
    const d = [];
    for (let i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); d[i][0] = i; }
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    const out = [];
    const push = (op, s) => {
      const last = out[out.length - 1];
      if (last && last.op === op) last.s = s + last.s; else out.push({ op, s });
    };
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) { push('same', a[i - 1]); i--; j--; }
      else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) { push('add', b[j - 1]); push('del', a[i - 1]); i--; j--; }
      else if (j > 0 && d[i][j] === d[i][j - 1] + 1) { push('add', b[j - 1]); j--; }
      else { push('del', a[i - 1]); i--; }
    }
    return out.reverse();
  }
};
