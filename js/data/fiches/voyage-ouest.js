/** Fiche complète : Le Voyage vers l'Ouest (Wu Cheng'en). */
LettresBank.fiche('voyage-ouest', {
  auteur: [
    'Tout part d\'un voyage bien réel. En 629, un moine chinois, Xuanzang, quitte la Chine pour aller chercher en Inde les textes sacrés du bouddhisme. Il revient seize ans plus tard avec des centaines de manuscrits et passe le reste de sa vie à les traduire.',
    'Pendant des siècles, ce voyage devient une légende. Les conteurs des marchés et les pièces de théâtre y ajoutent des dieux, des démons et surtout un singe magique chargé de protéger le moine.',
    'Au XVIe siècle, un écrivain rassemble toutes ces histoires dans un immense roman de cent chapitres, publié en 1592 sans nom d\'auteur. On l\'attribue aujourd\'hui à Wu Cheng\'en, un lettré de la ville de Huai\'an, mais ce n\'est pas tout à fait certain.',
    'C\'est l\'un des quatre grands romans classiques de la littérature chinoise. Sun Wukong, le Roi des singes, est devenu un héros populaire : opéras, bandes dessinées, dessins animés. En 1942, une traduction anglaise abrégée intitulée « Singe » l\'a fait connaître dans le monde entier.'
  ],
  avant: {
    resume: 'Au sommet d\'une montagne, un rocher se fend et donne naissance à un singe de pierre. Vif, malin et sans peur, il devient le roi de tous les singes. Mais il veut davantage : échapper à la mort, apprendre la magie des immortels et se mesurer au Ciel lui-même.',
    conseils: [
      'Le roman complet compte cent chapitres. Une version abrégée pour la jeunesse est idéale pour commencer.',
      'Les sept premiers chapitres forment une histoire à part : la jeunesse du Roi des singes. Tu peux les lire comme un petit roman.',
      'Chaque chapitre finit par une formule du genre « Pour savoir la suite, écoutez le prochain chapitre » : c\'est la trace des conteurs des marchés.',
      'Ensuite, chaque aventure du voyage tient en quelques chapitres. Lis-les à ton rythme, une ou deux par soir.'
    ],
    personnages: [
      { nom: 'Sun Wukong', alias: 'le Roi des singes, né d\'un rocher', role: 'Insolent, rusé et d\'une force incroyable. Il ne supporte pas qu\'on lui donne des ordres.', emoji: '🐵' },
      { nom: 'Le patriarche Subodhi', alias: 'le maître qui instruit le singe', role: 'Un sage immortel qui accepte de prendre le singe comme élève et lui donne son nom.', emoji: '🧙' },
      { nom: 'L\'Empereur de Jade', alias: 'le souverain du Ciel', role: 'Il règne sur les dieux, les étoiles et les immortels, dans un palais céleste très bien organisé.', emoji: '👑' },
      { nom: 'Guanyin', alias: 'la déesse de la compassion', role: 'Une bodhisattva bienveillante qui veille sur les humains et prépare un grand voyage.', emoji: '🪷' },
      { nom: 'Tripitaka', alias: 'Tang Sanzang, le moine pèlerin', role: 'Un moine pieux et doux, choisi pour aller chercher les écritures sacrées en Inde.', emoji: '📿' }
    ],
    glossaire: [
      { mot: 'soutra', def: 'texte sacré du bouddhisme, qui rapporte un enseignement du Bouddha' },
      { mot: 'bodhisattva', def: 'dans le bouddhisme, un être très sage qui choisit d\'aider les autres à trouver la paix' },
      { mot: 'immortel', def: 'personnage qui ne peut pas mourir ; en Chine, sage qui a obtenu la vie éternelle' },
      { mot: 'pèlerin', def: 'voyageur qui se rend dans un lieu sacré pour des raisons religieuses' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 7', reperes: 'La naissance et la jeunesse du Roi des singes : il cherche l\'immortalité, apprend ses pouvoirs et provoque le Ciel. Observe son caractère : génial, vantard, drôle. L\'admires-tu ou le trouves-tu insupportable ?' },
    { partie: 'Chapitres 8 à 12', reperes: 'Le récit quitte le singe pour la Chine des empereurs Tang. Pourquoi faut-il aller chercher des écritures en Inde, et qui partira ? Ces chapitres préparent le grand départ.' },
    { partie: 'Le voyage', reperes: 'La route vers l\'Ouest, faite d\'épisodes presque indépendants : montagnes, rivières, royaumes étranges. Note les ruses des démons rencontrés et la manière dont Sun Wukong s\'en sort. Cherche aussi ce qui fait rire.' }
  ],
  apres: {
    questions: [
      'Sun Wukong est-il un bon héros ? Qu\'est-ce qui te plaît chez lui, et qu\'est-ce qui t\'agace ?',
      'Le voyage est long et difficile. Qu\'apprennent les voyageurs en chemin, à ton avis ?',
      'Si tu pouvais avoir un seul pouvoir du Roi des singes, lequel choisirais-tu, et pour quoi faire ?'
    ],
    aime: [
      { id: 'ramayana', pourquoi: 'Une grande épopée de l\'Inde, avec Hanuman, un autre singe héroïque, agile et d\'une force immense.' },
      { id: 'monts-mers', pourquoi: 'Pour rester en Chine ancienne : un étonnant catalogue de montagnes, d\'esprits et de créatures fabuleuses.' }
    ],
    pasaime: [
      { id: 'jataka', pourquoi: 'Trop long ? Des récits courts venus de l\'Inde bouddhiste, où des animaux donnent des leçons de sagesse.' },
      { id: 'munchhausen', pourquoi: 'Envie d\'un héros vantard mais plus bref ? Le baron raconte des exploits impossibles avec un sérieux comique.' }
    ]
  },
  quiz: [
    { q: 'D\'où naît Sun Wukong au début du roman ?', choix: ['d\'un rocher', 'd\'une fleur de lotus', 'd\'un nuage', 'd\'un œuf de dragon'], ok: 0 },
    { q: 'Combien de métamorphoses Sun Wukong sait-il faire ?', choix: ['soixante-douze', 'douze', 'cent huit', 'trois cents'], ok: 0 },
    { q: 'Dans quel pays le moine doit-il aller chercher les écritures sacrées ?', choix: ['en Inde', 'au Japon', 'en Perse', 'en Corée'], ok: 0 }
  ],
  carte: { nom: 'Wu Cheng\'en', dates: 'XVIe siècle', fait: 'Le roman a paru en 1592 sans nom d\'auteur. Ce n\'est que bien plus tard qu\'on l\'a attribué à ce lettré chinois, poète et petit fonctionnaire.' }
});
