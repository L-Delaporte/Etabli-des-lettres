/** Fiche complète : Les Argonautiques (Apollonios de Rhodes). */
LettresBank.fiche('argonautiques', {
  auteur: [
    'Apollonios vit au IIIe siècle av. J.-C. à Alexandrie, en Égypte. La ville, fondée par Alexandre le Grand, est alors gouvernée par des rois grecs et possède la plus grande bibliothèque du monde antique. Apollonios en devient le directeur.',
    'C\'est un savant autant qu\'un poète. Il écrit Les Argonautiques en grec, en vers, sur le modèle d\'Homère, environ cinq siècles après lui. Il y glisse toute la géographie de son temps : fleuves, peuples, côtes lointaines.',
    'Selon une tradition ancienne, la première lecture de son poème aurait été mal accueillie, et il serait parti vivre à Rhodes, d\'où son surnom. Les historiens ne savent pas si cette histoire est vraie.',
    'Le poème, en quatre chants, est le plus ancien long poème grec sur les Argonautes qui nous soit parvenu. Les Romains l\'ont beaucoup admiré : Virgile s\'en est inspiré pour écrire L\'Énéide.'
  ],
  avant: {
    resume: 'Le roi Pélias exige que le jeune Jason lui rapporte la Toison d\'or, gardée au bout du monde, en Colchide. Jason fait construire un navire, l\'Argo, et appelle à l\'aide les plus grands héros de Grèce. L\'équipage se rassemble au port, prêt à prendre la mer.',
    conseils: [
      'Le chant I commence par la longue liste des héros qui embarquent. Survole-la, puis reviens-y quand un nom réapparaît.',
      'Lis un chant à la fois. Chacun a son ambiance : départ, traversée, séjour en Colchide, retour.',
      'Une carte de la Méditerranée et de la mer Noire t\'aidera à suivre le trajet de l\'Argo.',
      'Si c\'est ta première rencontre avec Jason, une version racontée pour la jeunesse peut te préparer avant le texte d\'Apollonios.'
    ],
    personnages: [
      { nom: 'Jason', alias: 'le chef de l\'expédition', role: 'Jeune prince d\'Iolcos, courageux mais souvent inquiet devant ce qui l\'attend.', emoji: '🧔' },
      { nom: 'Pélias', alias: 'le roi d\'Iolcos', role: 'Il envoie Jason chercher la Toison d\'or, une mission que tout le monde juge impossible.', emoji: '👑' },
      { nom: 'Héraclès', alias: 'Hercule chez les Romains', role: 'Le plus fort des héros. Tout l\'équipage l\'admire.', emoji: '💪' },
      { nom: 'Orphée', alias: 'le musicien', role: 'Son chant et sa lyre apaisent les disputes et rythment le travail des rameurs.', emoji: '🎶' },
      { nom: 'Tiphys', alias: 'le pilote', role: 'Il tient le gouvernail de l\'Argo et lit le vent et les étoiles.', emoji: '🧭' },
      { nom: 'Argos', alias: 'le constructeur du navire', role: 'Il a bâti l\'Argo avec l\'aide de la déesse Athéna ; le navire porte son nom.', emoji: '🪓' }
    ],
    glossaire: [
      { mot: 'toison', def: 'laine entière d\'un mouton, coupée d\'une seule pièce' },
      { mot: 'Colchide', def: 'pays antique au bord oriental de la mer Noire, dans l\'actuelle Géorgie' },
      { mot: 'Argonautes', def: 'les marins de l\'Argo ; le mot veut dire « navigateurs de l\'Argo »' },
      { mot: 'proue', def: 'partie avant d\'un navire, qui fend les vagues' },
      { mot: 'oracle', def: 'réponse d\'un dieu à une question, ou lieu où l\'on va la demander' }
    ]
  },
  pendant: [
    { partie: 'Chant I', reperes: 'Les héros se rassemblent, l\'Argo prend la mer et fait ses premières escales. Repère qui prend les décisions à bord, et comment l\'équipage apprend à vivre ensemble.' },
    { partie: 'Chant II', reperes: 'La route vers la mer Noire, pleine d\'obstacles et de rencontres étranges. Observe comment les héros s\'entraident : chacun a un talent particulier.' },
    { partie: 'Chant III', reperes: 'En Colchide, chez le roi Éétès. Ce chant suit de près Médée, la fille du roi : le poète décrit ses pensées et ses hésitations avec une finesse nouvelle à son époque.' },
    { partie: 'Chant IV', reperes: 'Le chemin du retour, par des fleuves et des mers lointaines, jusqu\'aux limites du monde connu des Grecs. Suis-le sur une carte et compare-le à la géographie réelle.' }
  ],
  apres: {
    questions: [
      'Jason ne ressemble pas aux héros invincibles. Est-ce une faiblesse ou une qualité pour un chef, selon toi ?',
      'L\'Argo réunit des héros très différents. Quel membre de l\'équipage aurais-tu aimé être, et pourquoi ?',
      'Pourquoi, à ton avis, cette histoire de voyage a-t-elle été racontée et réécrite pendant plus de deux mille ans ?'
    ],
    aime: [
      { id: 'metamorphoses', pourquoi: 'Ovide reprend beaucoup de ces héros, avec des récits plus courts et pleins de transformations magiques.' },
      { id: 'telemaque', pourquoi: 'Un autre voyage en Méditerranée sous la protection des dieux, écrit pour former un jeune prince.' }
    ],
    pasaime: [
      { id: 'heros-kingsley', pourquoi: 'Trop ardu ? Kingsley raconte la quête des Argonautes en prose simple, avec Persée et Thésée en plus.' },
      { id: 'contes-tanglewood', pourquoi: 'Envie de plus léger ? Hawthorne fait de la Toison d\'or un conte vif et tendre, à lire en une soirée.' }
    ]
  },
  quiz: [
    { q: 'Quel jeune compagnon d\'Héraclès est enlevé par une nymphe ?', choix: ['Hylas', 'Castor', 'Zétès', 'Méléagre'], ok: 0 },
    { q: 'Quel oiseau les Argonautes lâchent-ils avant de passer entre les Roches qui s\'entrechoquent ?', choix: ['une colombe', 'un corbeau', 'un aigle', 'une mouette'], ok: 0 },
    { q: 'Quel célèbre musicien fait partie de l\'équipage ?', choix: ['Orphée', 'Apollon', 'Homère', 'Pan'], ok: 0 }
  ],
  carte: { nom: 'Apollonios de Rhodes', dates: 'IIIe siècle av. J.-C.', fait: 'Il a dirigé la grande Bibliothèque d\'Alexandrie, la plus célèbre de l\'Antiquité, qui rassemblait des livres venus de tout le monde grec.' }
});
