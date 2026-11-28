/**
 * Taxonomie des erreurs — commune à toutes les routes, dictées et quêtes.
 * Chaque mauvaise réponse d'un exercice porte l'une de ces étiquettes : le carnet de lacunes
 * les cumule, quel que soit le rayon où l'erreur a été faite.
 *
 * family : couleur et regroupement dans le carnet.
 * astuce : identifiant de la carte astuce qui aide à corriger (js/data/astuces.js).
 */
window.LETTRES_FAMILIES = {
  homophone: { label: 'Homophones', color: 'homo' },
  accord: { label: 'Accords', color: 'acc' },
  conjugaison: { label: 'Conjugaison', color: 'conj' },
  usage: { label: "Orthographe d'usage", color: 'usage' },
  accent: { label: 'Accents', color: 'accent' }
};

window.LETTRES_TAXONOMY = {
  'homo.a-a': { label: 'a / à', family: 'homophone', astuce: 'a-a', rayon: 'homophones' },
  'homo.et-est': { label: 'et / est', family: 'homophone', astuce: 'et-est', rayon: 'homophones' },
  'homo.son-sont': { label: 'son / sont', family: 'homophone', astuce: 'son-sont', rayon: 'homophones' },
  'homo.on-ont': { label: 'on / ont', family: 'homophone', astuce: 'on-ont', rayon: 'homophones' },
  'homo.ou-ou': { label: 'ou / où', family: 'homophone', astuce: 'ou-ou', rayon: 'homophones' },
  'homo.ce-se': { label: 'ce / se', family: 'homophone', astuce: 'ce-se', rayon: 'homophones' },
  'homo.la-la': { label: "la / l'a / là", family: 'homophone', astuce: 'la-la', rayon: 'homophones' },
  'homo.leur-leurs': { label: 'leur / leurs', family: 'homophone', astuce: 'leur-leurs', rayon: 'homophones' },
  'acc.pluriel-nom': { label: 'Le pluriel des noms', family: 'accord', astuce: 'pluriel-nom', rayon: 'accords' },
  'acc.adjectif': { label: "L'accord de l'adjectif", family: 'accord', astuce: 'accord-adj', rayon: 'accords' },
  'acc.sujet-verbe': { label: 'Le verbe et son sujet', family: 'accord', astuce: 'sujet-verbe', rayon: 'accords' },
  'acc.chaine': { label: "La chaîne d'accords", family: 'accord', astuce: 'chaine', rayon: 'accords' },
  'conj.present': { label: 'Le présent', family: 'conjugaison', astuce: 'conj-present', rayon: 'conjugaison' },
  'conj.imparfait': { label: "L'imparfait", family: 'conjugaison', astuce: 'conj-imparfait', rayon: 'conjugaison' },
  'conj.futur': { label: 'Le futur', family: 'conjugaison', astuce: 'conj-futur', rayon: 'conjugaison' },
  'conj.e-er': { label: 'é, er, ez ou ait', family: 'conjugaison', astuce: 'e-er', rayon: 'conjugaison' }
};
