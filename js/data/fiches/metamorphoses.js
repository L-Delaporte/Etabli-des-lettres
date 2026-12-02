/** Fiche complète : Les Métamorphoses (Ovide). */
LettresBank.fiche('metamorphoses', {
  auteur: [
    'Ovide naît en 43 av. J.-C. à Sulmone, une petite ville d\'Italie. Son père veut qu\'il fasse carrière dans les affaires publiques à Rome, mais le jeune homme préfère la poésie. Il devient l\'un des poètes les plus célèbres de son temps.',
    'Avec les Métamorphoses, il se lance dans un projet immense : un long poème en quinze livres qui enchaîne plus de deux cents légendes, depuis la naissance du monde jusqu\'à l\'époque de Jules César. Le fil qui les relie : des corps qui changent de forme.',
    'Vers l\'an 8, l\'empereur Auguste l\'exile à Tomes, au bord de la mer Noire. On ne sait pas exactement pourquoi. Ovide raconte qu\'en partant, il a brûlé son manuscrit des Métamorphoses ; heureusement, des copies circulaient déjà.',
    'Le poème a nourri l\'art européen pendant des siècles. Le sculpteur Bernin en a tiré son Apollon et Daphné, et Shakespeare s\'en est souvenu dans Le Songe d\'une nuit d\'été.'
  ],
  avant: {
    resume: 'Au commencement, le monde n\'est qu\'un mélange sans forme. Ovide raconte comment il s\'organise, puis enchaîne les légendes : des dieux, des héros et des humains y changent de corps et deviennent arbre, fleur, oiseau, pierre ou étoile.',
    conseils: [
      'Ne lis pas tout d\'un coup : chaque légende tient en quelques pages. Picore d\'abord celles dont tu connais déjà le nom.',
      'Une traduction en prose est plus facile à suivre que le poème en vers. Tu pourras revenir aux vers plus tard.',
      'Ovide donne aux dieux leur nom romain : Jupiter pour Zeus, Junon pour Héra, Vénus pour Aphrodite, Mercure pour Hermès.',
      'Après chaque histoire, cherche un tableau ou une statue qui la représente : il y en a presque toujours.'
    ],
    personnages: [
      { nom: 'Ovide', alias: 'le poète, c\'est lui qui raconte', role: 'Il passe d\'une légende à l\'autre avec art, en trouvant toujours un lien pour enchaîner.', emoji: '🪶' },
      { nom: 'Jupiter', alias: 'Zeus chez les Grecs, roi des dieux', role: 'Le maître de l\'Olympe et de la foudre. Il aime se mêler de la vie des humains.', emoji: '⚡' },
      { nom: 'Junon', alias: 'Héra chez les Grecs, reine des dieux', role: 'L\'épouse de Jupiter, fière et jalouse. Mieux vaut ne pas la contrarier.', emoji: '🦚' },
      { nom: 'Apollon', alias: 'aussi appelé Phébus', role: 'Dieu de la lumière, de la poésie et de la musique. Il joue de la lyre.', emoji: '☀️' },
      { nom: 'Mercure', alias: 'Hermès chez les Grecs, messager des dieux', role: 'Rapide grâce à ses sandales ailées, malin et beau parleur.', emoji: '✉️' }
    ],
    glossaire: [
      { mot: 'métamorphose', def: 'changement complet de forme, comme la chenille qui devient papillon' },
      { mot: 'chaos', def: 'dans les récits anciens, le grand désordre sans forme d\'où sort le monde' },
      { mot: 'nymphe', def: 'divinité de la nature qui vit dans les sources, les arbres ou les montagnes' },
      { mot: 'mortel', def: 'être humain, par opposition aux dieux, qui vivent éternellement' }
    ]
  },
  pendant: [
    { partie: 'Livres I et II', reperes: 'La naissance du monde, puis les premières légendes, comme celle de Daphné et Apollon. Observe comment chaque histoire s\'accroche à la suivante, par un lien de famille, un lieu ou un objet.' },
    { partie: 'Livres III à VIII', reperes: 'Les légendes les plus connues : Narcisse et Écho, Persée, Arachné, Dédale et Icare, Philémon et Baucis. Pour chacune, demande-toi si la métamorphose est une punition, une récompense ou une fuite.' },
    { partie: 'Livres IX à XV', reperes: 'Orphée, Pygmalion, le roi Midas, puis les héros de Troie et de Rome. Ovide se rapproche peu à peu de son époque : note comment il relie les vieilles légendes à l\'histoire romaine.' }
  ],
  apres: {
    questions: [
      'Quelle métamorphose t\'a le plus frappé ? Te semble-t-elle juste ?',
      'Si tu pouvais te changer en animal, en plante ou en élément de la nature, que choisirais-tu, et pourquoi ?',
      'Beaucoup de mots viennent de ces légendes, comme « écho » ou « narcissique ». En connais-tu d\'autres ?'
    ],
    passage: { texte: 'In nova fert animus mutatas dicere formas / corpora', sens: 'Le premier vers du poème, en latin, et le premier mot du second : « Mon esprit me pousse à dire les formes changées en corps nouveaux. » Ovide annonce son sujet d\'emblée.' },
    aime: [
      { id: 'legendes-schwab', pourquoi: 'Encore plus de mythes grecs, racontés en prose claire, des dieux de l\'Olympe aux grands héros.' },
      { id: 'monts-mers', pourquoi: 'Des créatures étranges et des êtres qui changent de forme, cette fois dans la Chine ancienne.' }
    ],
    pasaime: [
      { id: 'contes-tanglewood', pourquoi: 'Trop difficile ? Des mythes grecs racontés comme des contes par un conteur plein d\'humour.' },
      { id: 'histoires-comme-ca', pourquoi: 'Envie de plus léger ? Comment les animaux ont pris leur forme, raconté pour rire.' }
    ]
  },
  quiz: [
    { q: 'Quel roi change en or tout ce qu\'il touche ?', choix: ['Midas', 'Crésus', 'Minos', 'Priam'], ok: 0 },
    { q: 'Qui fabrique des ailes pour s\'envoler avec son fils ?', choix: ['Dédale', 'Persée', 'Pygmalion', 'Orphée'], ok: 0 },
    { q: 'Comment Ovide appelle-t-il le roi des dieux ?', choix: ['Jupiter', 'Vulcain', 'Neptune', 'Mars'], ok: 0 }
  ],
  carte: { nom: 'Ovide', dates: '43 av. J.-C.-vers 17', fait: 'Exilé par l\'empereur Auguste au bord de la mer Noire, il y a écrit ses derniers poèmes, pleins de nostalgie pour Rome.' }
});
