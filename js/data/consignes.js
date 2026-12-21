/**
 * Consigne affichée au-dessus de chaque phrase à trou : sans elle, plusieurs réponses seraient justes
 * (« ils ___ (forger) » : forgent, forgeaient, forgeront ; « ___ délicieux fromages » : quelques, de, trois).
 * terres  : consigne de toute la terre (elle passe avant celle de l'astuce).
 * astuces : consigne de la règle travaillée, quelle que soit la terre.
 * Homophones : la liste des sosies est ajoutée d'elle-même en saisie libre (LettresEngine.consigne).
 * Les questions qui portent leur propre question (grammaire, vocabulaire, lecture) n'en ont pas besoin.
 */
window.LETTRES_CONSIGNES = {
  terres: {
    'conj-1': 'Mets le verbe au présent.',
    'conj-2': 'Mets le verbe à l\'imparfait.',
    'conj-3': 'Mets le verbe au futur.',
    'conj-4': 'Trouve la bonne terminaison : é, er, ez, ait…',
    'conj-5': 'Complète le passé composé.',
    'conj-6': 'Futur ou conditionnel ? Mets le verbe au temps qui convient.',
    'conj-7': 'Mets le verbe à l\'impératif.',
    'conj-8': 'Mets le verbe au passé simple.',
    'conj-9': 'Complète le plus-que-parfait.',
    'conj-10': 'Mets le verbe au subjonctif présent.',
    'conj-11': 'Participe présent ou adjectif ? Trouve la bonne forme.',
    'conj-12': 'Mets le verbe au temps et à la forme qui conviennent.'
  },
  astuces: {
    'pluriel-nom': 'Accorde le nom.',
    'accord-adj': 'Accorde l\'adjectif.',
    'sujet-verbe': 'Mets le verbe au présent.',
    'chaine': 'Accorde le mot. Si c\'est un verbe, mets-le au présent.',
    'pp-etre': 'Mets le verbe au participe passé et accorde-le.',
    'pp-avoir': 'Mets le verbe au participe passé. Faut-il l\'accorder ?',
    'pronominaux': 'Mets le verbe au participe passé. Faut-il l\'accorder ?',
    'couleurs': 'Accorde la couleur, s\'il le faut.',
    'nombres': 'Écris le nombre en lettres.',
    'tout-meme': 'Accorde « tout » ou « même », s\'il le faut.',
    'mots-composes': 'Accorde le mot, s\'il le faut.',
    'us-muette': 'Complète le mot.',
    'us-double': 'Complète le mot.',
    'us-accent': 'Complète le mot.',
    'us-m-mbp': 'Complète le mot.',
    'us-s-ss': 'Complète le mot.',
    'us-g-gu': 'Complète le mot.',
    'us-savants': 'Complète le mot.',
    'us-tion': 'Complète le mot.',
    'us-o-au-eau': 'Complète le mot.',
    'us-ail-eil': 'Complète le mot.',
    'us-invariables': 'Complète le mot.'
  }
};
