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
    return (id, tier, theme, before, base, answer, after, note, wrong) => {
      if (tier >= inputFrom) {
        const v = window.LettresChecker && window.LettresChecker.rectif1990(answer);
        return { id, tier, theme, kind: 'input', before, after, base, answer, astuce, tag, note, variants: v ? [v] : undefined };
      }
      const opts = [{ t: answer, ok: true }].concat((wrong || []).map(w => ({ t: w, tag })));
      return { id, tier, theme, kind: 'mcq', before, after, base, astuce, note, options: opts };
    };
  },
  /**
   * Dictées : { id: 'd-esp-01', theme, level (1 courte, 2 moyenne, 3 longue), title, text, source? }
   * text peut annoter un mot difficile : « Les enfants {chantent|acc.sujet-verbe} ». Voir js/dictee.js.
   */
  dictees(list) {
    (window.LETTRES_DICTEES = window.LETTRES_DICTEES || []).push(...list);
  },
  add(terreId, items) {
    (window.LETTRES_BANK[terreId] = window.LETTRES_BANK[terreId] || []).push(...items);
  }
};
