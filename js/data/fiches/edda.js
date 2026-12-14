/** Fiche complète : L'Edda (Snorri Sturluson). */
LettresBank.fiche('edda', {
  auteur: [
    'Snorri Sturluson naît en Islande en 1179. Il grandit à Oddi, l\'un des grands centres de savoir de l\'île. Devenu riche et puissant, il est à deux reprises élu « diseur des lois », celui qui récite la loi devant l\'assemblée des Islandais.',
    'Vers 1220, il écrit l\'Edda pour les jeunes poètes. Les vieux poèmes nordiques étaient pleins d\'allusions aux anciens dieux, que l\'on ne comprenait plus depuis que l\'Islande était devenue chrétienne, vers l\'an 1000. Snorri raconte donc les mythes pour expliquer ces images.',
    'Son livre a plusieurs parties : un dialogue qui raconte les mythes, « la Mystification de Gylfi », puis un traité sur le langage des poètes, et enfin un long poème en l\'honneur du roi de Norvège.',
    'Il existe aussi des poèmes anciens appelés Edda poétique. On nomme donc parfois le livre de Snorri l\'Edda en prose. Sans lui, une grande partie des mythes nordiques serait perdue.'
  ],
  avant: {
    resume: 'Le roi Gylfi veut comprendre d\'où vient la puissance des dieux. Déguisé en voyageur, il entre dans une immense salle et interroge trois mystérieux personnages. Leurs réponses déroulent toute la mythologie du Nord : la naissance du monde, l\'arbre Yggdrasil, Odin, Thor et Loki.',
    conseils: [
      'Commence par « la Mystification de Gylfi » : c\'est la partie qui raconte les mythes, la plus vivante. La suite, sur l\'art des poètes, est plus technique.',
      'Les noms nordiques ont plusieurs orthographes (Odin ou Óðinn, Thor ou Þórr) : ne t\'en inquiète pas, ce sont les mêmes.',
      'Le livre est un jeu de questions et de réponses : lis-le comme une suite d\'énigmes dont tu attends la solution.',
      'Dessine un schéma des mondes reliés par l\'arbre Yggdrasil pour t\'y retrouver.'
    ],
    personnages: [
      { nom: 'Gylfi', alias: 'se fait appeler Gangleri, le voyageur', role: 'Un roi curieux qui pose toutes les questions que tu te poses aussi.', emoji: '🧳' },
      { nom: 'Odin', alias: 'Óðinn, le père des dieux', role: 'Le plus grand des dieux, maître de la sagesse et de la poésie. Il a donné un œil pour boire à la source du savoir.', emoji: '👁️' },
      { nom: 'Thor', alias: 'Þórr, le dieu du tonnerre', role: 'Fils d\'Odin, d\'une force immense. Son marteau, Mjöllnir, ne le quitte jamais.', emoji: '🔨' },
      { nom: 'Loki', alias: 'le farceur imprévisible', role: 'Malin et changeant, il met souvent les dieux dans l\'embarras, et les en tire parfois.', emoji: '🦊' },
      { nom: 'Freyja', alias: 'Freya, une grande déesse', role: 'Déesse de l\'amour et de la beauté. Son char est tiré par deux chats.', emoji: '🐈' }
    ],
    glossaire: [
      { mot: 'Ases', def: 'la principale famille de dieux nordiques, à laquelle appartiennent Odin et Thor' },
      { mot: 'Asgard', def: 'le domaine fortifié où vivent les Ases' },
      { mot: 'Yggdrasil', def: 'immense frêne au centre de l\'univers, dont les branches et les racines relient les mondes' },
      { mot: 'scalde', def: 'poète de cour en Scandinavie, qui composait des vers très savants pour les rois' },
      { mot: 'kenning', def: 'image poétique qui remplace un nom, comme « cheval de la mer » pour dire un navire' }
    ]
  },
  pendant: [
    { partie: 'Gylfi pose ses questions', reperes: 'Le début de la Mystification de Gylfi raconte la naissance du monde et présente les dieux un par un. Note leurs pouvoirs, leurs animaux et leurs objets magiques : tu les retrouveras.' },
    { partie: 'Les aventures des dieux', reperes: 'Les récits deviennent de vraies aventures, souvent drôles, comme le voyage de Thor chez les géants. Observe comment la ruse l\'emporte parfois sur la force. Les derniers récits de cette partie sont plus graves : prends ton temps.' },
    { partie: 'Le langage de la poésie', reperes: 'Snorri explique comment les poètes désignent les choses par des images. Au passage, il raconte d\'autres mythes, comme la fabrication des trésors des dieux. Amuse-toi à relever les plus belles kenningar.' }
  ],
  apres: {
    questions: [
      'Les dieux nordiques ne sont ni parfaits ni tout-puissants. Les trouves-tu plus proches des humains que d\'autres dieux que tu connais ?',
      'Loki : ami ou ennemi des dieux ? Qu\'en penses-tu, et pourquoi ?',
      'Invente une kenning, une image poétique, pour désigner un objet de ta vie : ton vélo, ton cartable, ta maison…'
    ],
    aime: [
      { id: 'saga-erik', pourquoi: 'Retour en Islande, cette fois avec de vrais navigateurs vikings partis vers des terres inconnues.' },
      { id: 'kalevala', pourquoi: 'Une autre mythologie du Nord, en Finlande, où les héros enchantent le monde par leurs chants.' }
    ],
    pasaime: [
      { id: 'hobbit', pourquoi: 'Trop sec ? Tolkien a puisé dans ces vieux mythes du Nord pour écrire une aventure pleine d\'humour.' },
      { id: 'contes-islandais', pourquoi: 'Envie d\'histoires plus simples ? Des contes de trolls et d\'elfes recueillis dans les fermes d\'Islande.' }
    ]
  },
  quiz: [
    { q: 'Comment s\'appelle l\'arbre qui relie les mondes ?', choix: ['Yggdrasil', 'Asgard', 'Midgard', 'Mjöllnir'], ok: 0 },
    { q: 'Quels animaux tirent le char de Thor ?', choix: ['deux boucs', 'deux chevaux', 'deux loups', 'deux ours'], ok: 0 },
    { q: 'Qu\'a donné Odin pour boire à la source du savoir ?', choix: ['un œil', 'sa lance', 'son cheval', 'sa couronne'], ok: 0 }
  ],
  carte: { nom: 'Snorri Sturluson', dates: '1179-1241', fait: 'Chef puissant et « diseur des lois » en Islande, il a aussi écrit une grande histoire des rois de Norvège.' }
});
