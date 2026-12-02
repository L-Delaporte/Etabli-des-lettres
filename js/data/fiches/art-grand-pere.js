/** Fiche complète : L'Art d'être grand-père (Victor Hugo). */
LettresBank.fiche('art-grand-pere', {
  auteur: [
    'Victor Hugo est l\'un des plus grands écrivains français du XIXe siècle : poète, romancier, auteur de théâtre. Il a écrit Les Misérables et Notre-Dame de Paris. Opposé à l\'empereur Napoléon III, il a vécu près de vingt ans en exil, surtout sur l\'île de Guernesey.',
    'Ses deux petits-enfants, Georges et Jeanne, sont nés à la fin des années 1860. Très tôt, Hugo veille sur eux et les voit grandir chaque jour. Il les adore et note leurs jeux, leurs mots et leurs bêtises.',
    'Il en fait un recueil de poèmes, publié en 1877. Hugo a alors 75 ans. Le livre a un très grand succès : les lecteurs découvrent un poète immense qui parle avec tendresse et humour des tout-petits.',
    'Dans ces poèmes, le grand-père gâte ses petits-enfants et prend souvent leur parti contre les adultes trop sévères. Il les emmène aussi voir les animaux de la ménagerie du Jardin des Plantes, à Paris.'
  ],
  avant: {
    resume: 'Un grand-père célèbre regarde vivre ses deux petits-enfants, Georges et Jeanne. Il les écoute babiller, les regarde dormir, les emmène voir les animaux… et raconte tout en vers, avec une tendresse pleine d\'humour.',
    conseils: [
      'C\'est un recueil de poèmes : inutile de tout lire d\'un coup. Picore, lis un poème par jour, relis ceux que tu préfères.',
      'Lis les poèmes à voix haute : la musique des vers de Hugo s\'entend mieux qu\'elle ne se lit.',
      'Certains poèmes sont très longs. Commence par les plus courts, ceux qui racontent une scène de la vie de Jeanne.',
      'Si un mot te résiste, garde le fil de la scène : le sens général reste toujours clair.'
    ],
    personnages: [
      { nom: 'Le grand-père', alias: 'Victor Hugo, c\'est lui qui dit « je »', role: 'Un vieux poète qui fond devant ses petits-enfants et qui leur passe tout.', emoji: '👴' },
      { nom: 'Jeanne', alias: 'la petite-fille', role: 'Toute petite au début du recueil. Elle apprend à parler, à jouer, et fait tourner la tête de son grand-père.', emoji: '👧' },
      { nom: 'Georges', alias: 'le petit-fils, l\'aîné', role: 'Le grand frère de Jeanne, curieux de tout et toujours prêt à jouer.', emoji: '👦' },
      { nom: 'Les animaux', alias: 'ceux du Jardin des Plantes', role: 'Grands fauves et bêtes venues de loin : ils fascinent les enfants et font rêver le poète.', emoji: '🐘' }
    ],
    glossaire: [
      { mot: 'aïeul', def: 'grand-père, ou plus largement ancêtre' },
      { mot: 'recueil', def: 'livre qui rassemble plusieurs textes, ici des poèmes' },
      { mot: 'ménagerie', def: 'lieu où l\'on garde des animaux sauvages pour les montrer au public' },
      { mot: 'alexandrin', def: 'vers de douze syllabes, très utilisé par Hugo' },
      { mot: 'pain sec', def: 'ancienne punition : l\'enfant ne mange que du pain, sans rien d\'autre' }
    ]
  },
  pendant: [
    { partie: 'Les poèmes de Guernesey', reperes: 'Le recueil s\'ouvre sur l\'île où Hugo a vécu en exil. Observe comment le poète mêle la mer, le jardin et les premiers pas des enfants.' },
    { partie: 'Jeanne au quotidien', reperes: 'Jeanne qui dort, Jeanne qui joue, Jeanne qui parle… Lis ces petites scènes comme des photographies en vers. Repère ce que le grand-père admire chez elle.' },
    { partie: 'Le Jardin des Plantes', reperes: 'Une longue promenade parmi les animaux de la ménagerie. Choisis un animal et regarde comment Hugo le décrit : il le voit souvent avec les yeux d\'un enfant.' },
    { partie: 'Les poèmes plus graves', reperes: 'Certains poèmes parlent du temps qui passe et du monde des adultes. Prends ton temps : ils se comprennent mieux relus une seconde fois.' }
  ],
  apres: {
    questions: [
      'Le grand-père prend souvent le parti des enfants contre les adultes. Trouves-tu qu\'il a raison ?',
      'Quel poème t\'a fait penser à un souvenir avec tes grands-parents, ou avec quelqu\'un de ta famille ?',
      'Si tu devais écrire un petit poème sur un enfant de ta famille, quelle scène choisirais-tu ?'
    ],
    passage: { texte: 'Jeanne était au pain sec dans le cabinet noir,', sens: 'Le premier vers d\'un poème célèbre : Jeanne est punie, enfermée au pain sec. Son grand-père va prendre sa défense, quitte à se faire gronder à son tour.' },
    aime: [
      { id: 'lune-nouvelle', pourquoi: 'D\'autres poèmes sur l\'enfance, écrits par le grand poète indien Tagore, entre tendresse et rêve.' },
      { id: 'fables', pourquoi: 'Encore de la poésie à dire à voix haute, avec des animaux et beaucoup d\'esprit.' }
    ],
    pasaime: [
      { id: 'petit-nicolas', pourquoi: 'Trop de vers ? L\'enfance racontée en prose par un écolier, avec beaucoup d\'humour.' },
      { id: 'gloire-pere', pourquoi: 'Envie d\'une vraie histoire ? Des souvenirs d\'enfance en Provence, drôles et pleins de soleil.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appellent les deux petits-enfants de Victor Hugo ?', choix: ['Georges et Jeanne', 'Paul et Virginie', 'Léon et Marie', 'Charles et Adèle'], ok: 0 },
    { q: 'Où le grand-père emmène-t-il les enfants voir des animaux ?', choix: ['au Jardin des Plantes', 'au cirque', 'à la ferme', 'au bord de la mer'], ok: 0 },
    { q: 'Quelle punition a reçue Jeanne dans un poème célèbre ?', choix: ['le pain sec', 'le coin', 'cent lignes à copier', 'la privation de promenade'], ok: 0 }
  ],
  carte: { nom: 'Victor Hugo', dates: '1802-1885', fait: 'De son vivant, Paris a donné son nom à l\'avenue où il habitait, l\'avenue Victor-Hugo.' }
});
