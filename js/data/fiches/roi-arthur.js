/** Fiche complète : Le Roi Arthur et ses chevaliers (Howard Pyle). */
LettresBank.fiche('roi-arthur', {
  auteur: [
    'Howard Pyle naît en 1853 à Wilmington, aux États-Unis. Enfant, il adore les livres d\'images et les vieilles histoires. Il devient l\'un des plus grands illustrateurs américains de son temps.',
    'Pyle aime le Moyen Âge. Il a déjà raconté Robin des Bois quand il se lance dans un grand projet : retracer toute la légende du roi Arthur. Le Roi Arthur et ses chevaliers paraît en 1903. C\'est le premier de quatre volumes, publiés jusqu\'en 1910.',
    'Il s\'inspire des vieux récits anglais du Moyen Âge, surtout de ceux de Thomas Malory, mais il les réécrit à sa façon, pour les jeunes lecteurs. Il choisit une langue à l\'ancienne, qui sonne comme celle des chroniques.',
    'Pyle dessine lui-même toutes les illustrations : portraits de chevaliers, lettrines et ornements. Chaque page est pensée comme un livre ancien.'
  ],
  avant: {
    resume: 'Le royaume d\'Angleterre n\'a plus de roi, et les seigneurs se disputent le pouvoir. Un jour, devant une grande église, apparaît une épée plantée dans une enclume, posée sur un bloc de pierre. Une inscription promet la couronne à celui qui saura l\'en retirer. Beaucoup essaient.',
    conseils: [
      'La langue de Pyle imite l\'anglais ancien. Les premières pages surprennent, puis on s\'habitue vite à ce ton de vieille chronique.',
      'Le livre est découpé en récits : la jeunesse d\'Arthur d\'abord, puis le « Livre des trois preux » : Merlin, Sir Pellias et Sir Gauvain. Tu peux faire une pause entre chacun.',
      'Regarde bien les illustrations de Pyle : elles font partie du livre autant que le texte.',
      'Lis les descriptions de joutes en survol si tu préfères les rencontres et les enchantements.'
    ],
    personnages: [
      { nom: 'Arthur', alias: 'un jeune écuyer', role: 'Un garçon modeste, élevé loin de la cour, qui sert son frère aîné lors d\'un grand tournoi.', emoji: '🗡️' },
      { nom: 'Merlin', alias: 'l\'enchanteur', role: 'Un sage magicien qui connaît l\'avenir. Il veille sur le royaume et prépare la venue d\'un roi.', emoji: '🧙' },
      { nom: 'Sir Ector', alias: 'le père adoptif d\'Arthur', role: 'Un chevalier honnête et bon, qui a élevé Arthur comme son propre fils.', emoji: '🛡️' },
      { nom: 'Sir Kay', alias: 'le frère aîné d\'Arthur', role: 'Le fils de Sir Ector, un jeune chevalier fier de son rang.', emoji: '🏇' },
      { nom: 'La Dame du Lac', alias: 'une fée qui vit sous les eaux', role: 'Une dame mystérieuse et puissante, qui règne sur un lac enchanté.', emoji: '🌊' }
    ],
    glossaire: [
      { mot: 'écuyer', def: 'jeune homme au service d\'un chevalier, qui porte ses armes et apprend le métier' },
      { mot: 'tournoi', def: 'grande fête où les chevaliers montrent leur adresse à cheval, devant le public' },
      { mot: 'enclume', def: 'gros bloc de fer sur lequel le forgeron frappe le métal' },
      { mot: 'adouber', def: 'faire de quelqu\'un un chevalier, au cours d\'une cérémonie' },
      { mot: 'damoiselle', def: 'ancien mot pour une jeune fille noble' }
    ]
  },
  pendant: [
    { partie: 'Le Livre du roi Arthur', reperes: 'La jeunesse d\'Arthur : l\'épée dans la pierre, puis les étapes qui font de lui un vrai roi. Observe le rôle de Merlin à chaque tournant, et ce qu\'Arthur apprend de ses propres erreurs.' },
    { partie: 'Merlin', reperes: 'Le premier des trois récits du « Livre des trois preux ». L\'enchanteur passe au premier plan et n\'est plus seulement le conseiller du roi. Observe comment Pyle mêle la magie et la sagesse.' },
    { partie: 'Sir Pellias', reperes: 'Pellias, surnommé le Gentil Chevalier, part en quête d\'aventures. Observe ses manières : pour Pyle, la courtoisie compte autant que l\'adresse.' },
    { partie: 'Sir Gauvain', reperes: 'Le neveu d\'Arthur, un chevalier jeune et fougueux. Observe son caractère et compare-le à celui de Pellias.' }
  ],
  apres: {
    questions: [
      'Selon toi, qu\'est-ce qui fait un bon roi : la naissance, le courage, la sagesse, autre chose ?',
      'Les chevaliers de Pyle font des promesses et doivent les tenir. Est-ce toujours facile de tenir parole ?',
      'Quelle illustration de Pyle t\'a le plus marqué ? Qu\'aurais-tu dessiné à sa place ?'
    ],
    aime: [
      { id: 'perceval', pourquoi: 'Un autre jeune homme qui découvre la chevalerie, dans le roman de Chrétien de Troyes.' },
      { id: 'robin-hood', pourquoi: 'Le même auteur et la même langue à l\'ancienne, dans la forêt de Sherwood, avec plus d\'humour.' }
    ],
    pasaime: [
      { id: 'narnia', pourquoi: 'La langue ancienne t\'a gêné ? Des enfants d\'aujourd\'hui deviennent rois et reines d\'un pays magique.' },
      { id: 'fantome-canterville', pourquoi: 'Trop sérieux ? Un vieux château anglais, un fantôme et beaucoup d\'humour.' }
    ]
  },
  quiz: [
    { q: 'Qui est l\'enchanteur qui veille sur le jeune Arthur ?', choix: ['Merlin', 'Gauvain', 'Pellias', 'Ector'], ok: 0 },
    { q: 'Qui est le frère aîné d\'Arthur, qu\'il sert comme écuyer ?', choix: ['Sir Kay', 'Sir Gauvain', 'Sir Pellias', 'Sir Lancelot'], ok: 0 },
    { q: 'Sous quel déguisement Arthur vit-il près de Dame Guenièvre, à Caméliard ?', choix: ['un garçon jardinier', 'un ménestrel errant', 'un moine pèlerin', 'un marchand d\'étoffes'], ok: 0 }
  ],
  carte: { nom: 'Howard Pyle', dates: '1853-1911', fait: 'Il a ouvert une école d\'illustration et formé de nombreux artistes américains, dont N. C. Wyeth.' }
});
