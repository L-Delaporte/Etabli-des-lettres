/** Fiche complète : Vieilles Légendes indiennes (Zitkala-Ša). */
LettresBank.fiche('legendes-sioux', {
  auteur: [
    'Zitkala-Ša naît en 1876 dans la réserve des Yankton, dans l\'actuel Dakota du Sud. Les Yankton font partie des peuples de langue dakota, que l\'on regroupe souvent sous le nom de Sioux. Son nom veut dire « Oiseau rouge ».',
    'Vers 8 ans, elle quitte sa mère pour une école tenue par des missionnaires dans l\'Indiana, loin des Plaines. Elle y apprend l\'anglais, puis devient étudiante, violoniste et enseignante. Mais elle n\'oublie pas les histoires entendues dans son enfance.',
    'En 1901, elle publie ces Vieilles Légendes indiennes : des récits de son peuple qu\'elle a réécrits en anglais. Elle veut que tous les enfants d\'Amérique, autochtones ou non, les connaissent, et que ces histoires ne se perdent pas. Le livre est illustré par Angel De Cora, une artiste du peuple ho-chunk.',
    'C\'est l\'un des premiers livres de légendes amérindiennes écrit par une autrice amérindienne, et non par un voyageur venu d\'ailleurs. Zitkala-Ša a ensuite consacré sa vie à défendre les droits des peuples autochtones.'
  ],
  avant: {
    resume: 'Dans les grandes plaines, au temps où les animaux parlaient, Iktomi l\'araignée se promène en cherchant un bon tour à jouer. Il est malin, vantard et toujours affamé. Mais les autres animaux ne sont pas si faciles à tromper.',
    conseils: [
      'Les récits sont courts : lis-en un ou deux à la fois, comme une histoire du soir.',
      'Lis à voix haute : ces légendes étaient faites pour être racontées autour du feu.',
      'Iktomi revient dans plusieurs histoires : compare ses ruses d\'un récit à l\'autre.',
      'Quelques récits sont plus graves que les histoires d\'Iktomi : commence par ces dernières.'
    ],
    personnages: [
      { nom: 'Iktomi', alias: 'Unktomi, l\'araignée farceuse', role: 'Un rusé qui peut prendre l\'apparence d\'un homme. Il passe son temps à inventer des tours.', emoji: '🕷️' },
      { nom: 'Le Coyote', alias: 'un rival d\'Iktomi', role: 'Aussi malin que l\'araignée : entre eux, c\'est à qui trompera l\'autre.', emoji: '🐺' },
      { nom: 'Le Rat musqué', alias: 'un voisin du bord de l\'eau', role: 'Un petit animal des marais qui croise un jour le chemin d\'Iktomi.', emoji: '🦫' },
      { nom: 'Manstin', alias: 'le lapin', role: 'Un lapin courageux, héros de l\'une des légendes.', emoji: '🐇' }
    ],
    glossaire: [
      { mot: 'Dakota', def: 'peuple autochtone des grandes plaines d\'Amérique du Nord, et la langue qu\'il parle' },
      { mot: 'tipi', def: 'tente conique faite de perches et de peaux, que l\'on démonte pour suivre les troupeaux' },
      { mot: 'bison', def: 'grand bovin sauvage des plaines, essentiel à la vie des peuples dakota' },
      { mot: 'réserve', def: 'territoire attribué par le gouvernement des États-Unis à un peuple autochtone' }
    ]
  },
  pendant: [
    { partie: 'Les histoires d\'Iktomi', reperes: 'Le recueil commence par les aventures de l\'araignée rusée. À chaque histoire, devine le tour qu\'il prépare, et observe s\'il réussit vraiment.' },
    { partie: 'Les autres légendes', reperes: 'D\'autres héros prennent le relais : animaux, enfants, chasseurs. Le ton devient parfois plus sérieux. Repère les valeurs qui reviennent : le partage, le courage, le respect des aînés.' }
  ],
  apres: {
    questions: [
      'Iktomi se fait souvent prendre à ses propres pièges. Pourquoi, d\'après toi, les conteurs aiment-ils tant ce genre de personnage ?',
      'Zitkala-Ša a écrit ces légendes en anglais pour qu\'elles ne se perdent pas. Quelles histoires de ton enfance voudrais-tu transmettre ?',
      'Quelle légende raconterais-tu à un plus jeune, et que changerais-tu dans ta façon de la dire ?'
    ],
    aime: [
      { id: 'hiawatha', pourquoi: 'D\'autres légendes d\'Amérique du Nord, autour des Grands Lacs, mises en vers par un poète américain.' },
      { id: 'fables-esope', pourquoi: 'Encore des animaux malins qui parlent, et une leçon à tirer à la fin de chaque histoire.' }
    ],
    pasaime: [
      { id: 'histoires-comme-ca', pourquoi: 'Envie de plus de fantaisie ? Kipling invente avec humour comment les animaux sont devenus ce qu\'ils sont.' },
      { id: 'roman-renart', pourquoi: 'Si tu préfères un seul rusé et une longue suite d\'aventures : le goupil Renart et ses tours.' }
    ]
  },
  quiz: [
    { q: 'À qui Iktomi offre-t-il sa couverture, avant de revenir la reprendre ?', choix: ['à un grand rocher', 'à un vieil arbre', 'au Coyote', 'à la rivière'], ok: 0 },
    { q: 'Que veut dire le nom de Zitkala-Ša ?', choix: ['Oiseau rouge', 'Petite rivière', 'Vent du nord', 'Étoile du matin'], ok: 0 },
    { q: 'Quel est le grand défaut d\'Iktomi ?', choix: ['il veut toujours tromper les autres', 'il a peur de tout', 'il est très paresseux', 'il ne parle jamais'], ok: 0 }
  ],
  carte: { nom: 'Zitkala-Ša', dates: '1876-1938', fait: 'Écrivaine, violoniste et militante dakota, elle a défendu toute sa vie les droits des peuples autochtones des États-Unis.' }
});
