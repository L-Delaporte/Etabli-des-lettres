/** Fiche complète : Les Héros (Charles Kingsley). */
LettresBank.fiche('heros-kingsley', {
  auteur: [
    'Charles Kingsley naît en 1819 dans le Devon, en Angleterre. Pendant plus de trente ans, il est le pasteur d\'Eversley, un village du sud du pays. C\'est aussi un romancier, un amoureux de la nature et un grand marcheur.',
    'Il écrit Les Héros pour ses trois enfants, Rose, Maurice et Mary, et leur adresse directement la préface. Le livre paraît pour Noël 1855, avec la date de 1856.',
    'Contrairement à Hawthorne, qui modernise les mythes, Kingsley veut garder le ton grave et simple des vieux récits grecs. Il raconte seulement trois histoires, mais en prenant son temps : Persée, les Argonautes et Thésée.',
    'Le livre a longtemps été lu dans les écoles anglaises. Kingsley devient professeur d\'histoire à l\'université de Cambridge et donne même des leçons d\'histoire au fils aîné de la reine Victoria.'
  ],
  avant: {
    resume: 'Sur l\'île de Sériphos, un pêcheur recueille un coffre venu de la mer. À l\'intérieur, une jeune femme et son bébé, Persée. L\'enfant grandit, fort et loyal, sans se douter des aventures qui l\'attendent.',
    conseils: [
      'Le livre a trois parties bien séparées : Persée, les Argonautes, Thésée. Chacune se lit comme un petit roman.',
      'Ne saute pas la préface : Kingsley y explique à ses enfants qui étaient les Grecs et pourquoi il les admire.',
      'Le style rappelle les vieux récits, avec des phrases longues et solennelles. Lis quelques pages à voix haute pour en trouver le rythme.',
      'Une carte de la Grèce et de la mer Égée t\'aidera à suivre les voyages des trois héros.'
    ],
    personnages: [
      { nom: 'Persée', alias: 'le héros de la première histoire', role: 'Un garçon élevé sur une île, courageux et fidèle à sa mère.', emoji: '🛡️' },
      { nom: 'Danaé', alias: 'la mère de Persée', role: 'Une princesse venue de la mer dans un coffre, douce et digne.', emoji: '👸' },
      { nom: 'Dictys', alias: 'le pêcheur au grand cœur', role: 'Il recueille Danaé et Persée et les traite comme sa famille.', emoji: '🎣' },
      { nom: 'Polydecte', alias: 'le roi de Sériphos', role: 'Le frère de Dictys, mais bien moins bienveillant que lui.', emoji: '👑' },
      { nom: 'Athéné', alias: 'Pallas Athéné, déesse de la sagesse', role: 'Elle choisit les héros dignes de son aide et les guide de ses conseils.', emoji: '🦉' }
    ],
    glossaire: [
      { mot: 'héros', def: 'chez les Grecs, homme d\'un courage exceptionnel, souvent fils d\'un dieu ou aidé par les dieux' },
      { mot: 'Gorgone', def: 'monstre de la mythologie grecque à la chevelure de serpents, dont le regard change en pierre' },
      { mot: 'centaure', def: 'créature de la mythologie grecque, moitié homme et moitié cheval' },
      { mot: 'pasteur', def: 'chez les protestants, homme chargé de prêcher et de veiller sur les fidèles d\'une paroisse' }
    ]
  },
  pendant: [
    { partie: 'Persée', reperes: 'De l\'île de Sériphos jusqu\'aux confins du monde. Observe les objets magiques que reçoit Persée et pourquoi les dieux choisissent de l\'aider, lui.' },
    { partie: 'Les Argonautes', reperes: 'Jason, élevé par un centaure dans les montagnes, réunit les héros de Grèce à bord de l\'Argo. Repère les talents de chacun et la manière dont l\'équipage affronte les dangers ensemble.' },
    { partie: 'Thésée', reperes: 'Un garçon de Trézène part rejoindre son père à Athènes par la route la plus dangereuse. Compare-le à Persée et à Jason : qu\'est-ce qui fait de lui un héros différent ?' }
  ],
  apres: {
    questions: [
      'Persée, Jason et Thésée : lequel de ces trois héros admires-tu le plus, et pourquoi ?',
      'Kingsley pense qu\'un héros doit être courageux, mais aussi juste et bon. Es-tu d\'accord avec lui ?',
      'Kingsley a écrit ce livre pour ses enfants. Quelle histoire aimerais-tu qu\'on écrive pour toi ?'
    ],
    aime: [
      { id: 'legendes-schwab', pourquoi: 'Toute la mythologie grecque en un seul livre : tes trois héros et bien d\'autres, de Prométhée à Ulysse.' },
      { id: 'dieux-irlande', pourquoi: 'D\'autres héros et d\'autres dieux, venus des vieux récits gaéliques d\'Irlande.' }
    ],
    pasaime: [
      { id: 'livre-merveilles', pourquoi: 'Trop solennel ? Hawthorne raconte Persée et d\'autres mythes avec humour, au milieu d\'une bande d\'enfants.' },
      { id: 'contes-norvegiens', pourquoi: 'Envie d\'autre chose que les Grecs ? Des contes du Nord pleins de trolls et de héros malins.' }
    ]
  },
  quiz: [
    { q: 'Quelle princesse, attachée à un rocher au bord de la mer, Persée délivre-t-il ?', choix: ['Andromède', 'Ariane', 'Médée', 'Hélène'], ok: 0 },
    { q: 'Qui élève Jason dans les montagnes ?', choix: ['le centaure Chiron', 'le roi Pélias', 'le pêcheur Dictys', 'le dieu Hermès'], ok: 0 },
    { q: 'Que trouve Thésée sous un énorme rocher ?', choix: ['l\'épée et les sandales de son père', 'un bouclier d\'or', 'une carte d\'Athènes', 'une lyre magique'], ok: 0 }
  ],
  carte: { nom: 'Charles Kingsley', dates: '1819-1875', fait: 'Il a aussi écrit Les Bébés d\'eau, l\'histoire d\'un petit ramoneur qui devient une créature des rivières, un classique anglais pour la jeunesse.' }
});
