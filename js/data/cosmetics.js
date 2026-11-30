/**
 * Cadres et palettes de couleurs gagnés dans les coffres : dans chaque route, la terre 4 donne un cadre,
 * la terre 8 une palette, la terre 12 un cadre doré. Ils sont à l'image de la route.
 *
 * kind 'cadre' : entoure la carte d'élève (page Collection) et le compteur de trophées.
 * kind 'palette' : change la couleur d'accent du site (clair et sombre), voir css/app.css [data-palette].
 * Le style de chaque objet est dans css/app.css (.cadre-<id>, [data-palette="<id>"]).
 */
window.LETTRES_COSMETICS = [
  { id: 'feuillage', kind: 'cadre', rayon: 'homophones', terre: 4, name: 'Le cadre feuillage', emoji: '🌿' },
  { id: 'clairiere', kind: 'palette', rayon: 'homophones', terre: 8, name: 'Vert clairière', emoji: '🍃' },
  { id: 'sosies-or', kind: 'cadre', rayon: 'homophones', terre: 12, name: 'Le cadre doré des Sosies', emoji: '🏰' },

  { id: 'plume', kind: 'cadre', rayon: 'usage', terre: 4, name: 'Le cadre à la plume', emoji: '🪶' },
  { id: 'encre', kind: 'palette', rayon: 'usage', terre: 8, name: 'Bleu encre', emoji: '🖋️' },
  { id: 'muettes-or', kind: 'cadre', rayon: 'usage', terre: 12, name: 'Le cadre doré des Lettres Muettes', emoji: '📜' },

  { id: 'maillons', kind: 'cadre', rayon: 'accords', terre: 4, name: 'Le cadre aux maillons', emoji: '🔗' },
  { id: 'emeraude', kind: 'palette', rayon: 'accords', terre: 8, name: 'Vert émeraude', emoji: '💎' },
  { id: 'chaines-or', kind: 'cadre', rayon: 'accords', terre: 12, name: 'Le cadre doré des Chaînes', emoji: '⛓️' },

  { id: 'saisons', kind: 'cadre', rayon: 'conjugaison', terre: 4, name: 'Le cadre des quatre saisons', emoji: '🍂' },
  { id: 'automne', kind: 'palette', rayon: 'conjugaison', terre: 8, name: 'Ambre d\'automne', emoji: '🍁' },
  { id: 'saisons-or', kind: 'cadre', rayon: 'conjugaison', terre: 12, name: 'Le cadre doré des Saisons', emoji: '☀️' },

  { id: 'racines', kind: 'cadre', rayon: 'vocabulaire', terre: 4, name: 'Le cadre aux racines', emoji: '🌳' },
  { id: 'mousse', kind: 'palette', rayon: 'vocabulaire', terre: 8, name: 'Vert mousse', emoji: '🌱' },
  { id: 'racines-or', kind: 'cadre', rayon: 'vocabulaire', terre: 12, name: 'Le cadre doré des Racines', emoji: '🏛️' },

  { id: 'loupe', kind: 'cadre', rayon: 'lire', terre: 4, name: 'Le cadre du détective', emoji: '🔍' },
  { id: 'lavande', kind: 'palette', rayon: 'lire', terre: 8, name: 'Violet lavande', emoji: '💜' },
  { id: 'indices-or', kind: 'cadre', rayon: 'lire', terre: 12, name: 'Le cadre doré des Indices', emoji: '🗝️' },

  { id: 'engrenages', kind: 'cadre', rayon: 'grammaire', terre: 4, name: 'Le cadre aux engrenages', emoji: '⚙️' },
  { id: 'ardoise', kind: 'palette', rayon: 'grammaire', terre: 8, name: 'Bleu ardoise', emoji: '🪨' },
  { id: 'architectes-or', kind: 'cadre', rayon: 'grammaire', terre: 12, name: 'Le cadre doré des Architectes', emoji: '📐' },

  { id: 'portees', kind: 'cadre', rayon: 'dictees', terre: 4, name: 'Le cadre aux portées', emoji: '🎵' },
  { id: 'framboise', kind: 'palette', rayon: 'dictees', terre: 8, name: 'Rose framboise', emoji: '🎻' },
  { id: 'ecoute-or', kind: 'cadre', rayon: 'dictees', terre: 12, name: 'Le cadre doré de la salle d\'écoute', emoji: '🎼' }
];
