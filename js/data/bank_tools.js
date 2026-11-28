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
  add(terreId, items) {
    (window.LETTRES_BANK[terreId] = window.LETTRES_BANK[terreId] || []).push(...items);
  }
};
