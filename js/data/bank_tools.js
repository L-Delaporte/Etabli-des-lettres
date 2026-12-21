/**
 * Fabrique de questions, commune à toutes les banques (chargée après routes.js).
 *
 *   const Q = LettresBank.maker('homo-1', 'a-a');
 *   LettresBank.add('homo-1', [ Q(id, tier, theme, before, answer, after, note) , … ]);
 *
 * - Avant le palier `inputFrom` de la terre (routes.js) : QCM avec les sosies de l'astuce (4 choix).
 *   À partir de ce palier : saisie libre, correction stricte.
 * - En début de phrase (réponse avec majuscule), tous les choix prennent la majuscule :
 *   sinon la bonne réponse se repérerait toute seule.
 * - L'étiquette d'erreur est celle de la taxonomie qui renvoie à cette astuce.
 * - note (facultatif) : la règle à rappeler après la réponse, quand le test de l'astuce ne suffit pas
 *   (par exemple « leur maison » : nom au singulier, donc pas de s).
 */
window.LETTRES_BANK = window.LETTRES_BANK || {};
window.LettresBank = {
  terre(terreId) {
    for (const r of window.LETTRES_RAYONS) for (const t of r.terres) if (t.id === terreId) return t;
    return null;
  },
  tagOf(astuce) {
    return Object.keys(window.LETTRES_TAXONOMY).find(k => window.LETTRES_TAXONOMY[k].astuce === astuce);
  },
  cap(t, like) {
    return like.charAt(0) !== like.charAt(0).toLocaleLowerCase('fr') ? t.charAt(0).toLocaleUpperCase('fr') + t.slice(1) : t;
  },
  maker(terreId, astuce) {
    const t = this.terre(terreId);
    const inputFrom = (t && t.inputFrom) || 3;
    const tag = this.tagOf(astuce);
    const a = window.LETTRES_ASTUCES[astuce];
    return (id, tier, theme, before, answer, after, note) => {
      const base = note ? { note } : {};
      if (tier >= inputFrom) return Object.assign({ id, tier, theme, kind: 'input', before, after, answer, astuce, tag }, base);
      const low = answer.toLocaleLowerCase('fr');
      return Object.assign({
        id, tier, theme, kind: 'mcq', before, after, astuce,
        options: a.options.map(o => (o === low ? { t: answer, ok: true } : { t: this.cap(o, answer), tag }))
      }, base);
    };
  },
  /**
   * Questions d'accord : l'élève écrit le mot accordé à partir du mot de départ (base).
   *   const F = LettresBank.form('acc-1', 'pluriel-nom');
   *   F(id, tier, theme, before, base, answer, after, note, [3 mauvaises formes pour le QCM])
   * note : l'explication propre à la phrase (obligatoire), affichée après la réponse.
   */
  form(terreId, astuce) {
    const t = this.terre(terreId);
    const inputFrom = (t && t.inputFrom) || 2;
    const tag = this.tagOf(astuce);
    // 9e argument : les 3 mauvaises formes (QCM), ou un objet { wrong, variants } quand une autre graphie
    // est admise (orthographe de 1990 : deux-cents, des après-midis…)
    return (id, tier, theme, before, base, answer, after, note, extra) => {
      const o = Array.isArray(extra) ? { wrong: extra } : (extra || {});
      if (tier >= inputFrom) {
        const v = window.LettresChecker && window.LettresChecker.rectif1990(answer);
        // Nombres : depuis 1990, des traits d'union partout (trois-cents, deux-mille-vingt)
        const hy = window.LETTRES_ASTUCES[astuce] && window.LETTRES_ASTUCES[astuce].hyphen1990 && / /.test(answer) ? answer.replace(/ /g, '-') : null;
        const variants = [...new Set([].concat(o.variants || [], v ? [v] : [], hy ? [hy] : []))];
        return { id, tier, theme, kind: 'input', before, after, base, answer, astuce, tag, note, variants: variants.length ? variants : undefined };
      }
      const opts = [{ t: answer, ok: true }].concat((o.wrong || []).map(w => ({ t: w, tag })));
      return { id, tier, theme, kind: 'mcq', before, after, base, astuce, note, options: opts };
    };
  },
  /**
   * QCM libre (grammaire, vocabulaire, compréhension) : une question et ses choix propres.
   *   const C = LettresBank.choice('gram-1', 'nature-mot');
   *   C(id, tier, theme, question, réponse, [mauvaises], note, { passage, input, variants })
   * question : peut marquer un mot entre crochets, « Quelle est la nature du mot [chat] ? » (mis en évidence).
   * passage  : court texte affiché au-dessus de la question (lire et comprendre).
   * input    : à partir du palier inputFrom, saisie libre au lieu du QCM (vocabulaire : écrire le mot).
   */
  choice(terreId, astuce) {
    const t = this.terre(terreId);
    const inputFrom = (t && t.inputFrom) || 9;
    const tag = this.tagOf(astuce);
    return (id, tier, theme, prompt, answer, wrong, note, opts) => {
      const o = opts || {};
      const base = { id, tier, theme, prompt, before: '', after: '', astuce, tag, note, passage: o.passage };
      if (o.input && tier >= inputFrom) {
        const v = window.LettresChecker && window.LettresChecker.rectif1990(answer);
        const variants = [...new Set([].concat(o.variants || [], v ? [v] : []))];
        return Object.assign(base, { kind: 'input', answer, variants: variants.length ? variants : undefined });
      }
      return Object.assign(base, { kind: 'mcq', options: [{ t: answer, ok: true }].concat((wrong || []).map(w => ({ t: w, tag }))) });
    };
  },
  /**
   * Dictées : { id: 'd-esp-01', theme, level (1 courte, 2 moyenne, 3 longue), title, text, source? }
   * text peut annoter un mot difficile : « Les enfants {chantent|acc.sujet-verbe} ». Voir js/dictee.js.
   * Le site charge au départ le sommaire (js/data/dictees_index.js, généré : tout sauf les textes) ; le fichier
   * d'un thème, chargé à l'ouverture d'une dictée, complète les entrées du sommaire.
   */
  dictees(list) {
    const all = (window.LETTRES_DICTEES = window.LETTRES_DICTEES || []);
    const byId = new Map(all.map(x => [x.id, x]));
    list.forEach(x => { const known = byId.get(x.id); if (known && !known.text) Object.assign(known, x); else all.push(x); });
  },
  /** Fichier à charger pour lire une dictée du sommaire : [] quand son texte est déjà là. */
  dicteeFiles(x) {
    const src = x && !x.text && (window.LETTRES_DICTEES_FILES || {})[x.theme];
    return src ? [{ src }] : [];
  },
  /**
   * Chargement à la demande. js/data/manifest.js (généré par scripts/build_versions.js) liste les fichiers
   * de phrases : { src, theme, terres }. Le site ne charge que ceux dont il a besoin, au moment d'entrer
   * dans une terre ou une quête, et seulement pour les thèmes voulus.
   */
  _loaded: {},
  files(filter) {
    return (window.LETTRES_FILES || []).filter(filter);
  },
  missing(filter) {
    return this.files(filter).filter(f => !this._loaded[f.src]);
  },
  loadFiles(files) {
    return Promise.all(files.map(f => this._loaded[f.src] || (this._loaded[f.src] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = f.src;
      s.onload = () => resolve();
      s.onerror = () => { delete this._loaded[f.src]; s.remove(); reject(new Error(f.src)); };
      document.head.appendChild(s);
    }))));
  },
  /**
   * Fiche complète d'un livre, dans son propre fichier js/data/fiches/<id>.js, chargé à l'ouverture du livre
   * (window.LETTRES_FICHES, dans manifest.js, donne l'adresse versionnée de chaque fiche).
   */
  fiche(id, data) {
    const b = (window.LETTRES_LIVRES || []).find(x => x.id === id);
    if (b) b.fiche = data;
  },
  ficheSrc(id) {
    return (window.LETTRES_FICHES || {})[id] || null;
  },
  /** Charge les fiches des livres donnés (ceux qui n'en ont pas encore) ; ne rejette jamais. */
  loadFiches(ids) {
    const files = ids.map(id => (window.LETTRES_LIVRES || []).find(x => x.id === id))
      .filter(b => b && !b.fiche && this.ficheSrc(b.id)).map(b => ({ src: this.ficheSrc(b.id) }));
    return files.length ? this.loadFiles(files).catch(() => {}) : Promise.resolve();
  },
  /**
   * Fiche d'un auteur, dans son propre fichier js/data/auteurs/<identifiant>.js, chargé à l'ouverture de sa page.
   * L'identifiant se déduit du nom affiché dans le catalogue (« Jules Verne » → jules-verne).
   */
  auteurs: {},
  auteurId(nom) {
    return nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').replace(/ø/gi, 'o').replace(/ł/gi, 'l')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  },
  auteur(id, data) {
    this.auteurs[id] = data;
  },
  auteurSrc(id) {
    const all = window.LETTRES_AUTEURS || {};
    return Object.prototype.hasOwnProperty.call(all, id) ? all[id] : null;
  },
  loadAuteur(id) {
    return this.loadFiles([{ src: this.auteurSrc(id) }]);
  },
  add(terreId, items) {
    items.forEach(it => { it.terre = terreId; }); // pour la consigne (LettresEngine.consigne), même dans une quête
    (window.LETTRES_BANK[terreId] = window.LETTRES_BANK[terreId] || []).push(...items);
  }
};
