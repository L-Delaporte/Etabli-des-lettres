/** Fiche complète : Les Contes du chat perché (Marcel Aymé). */
LettresBank.fiche('chat-perche', {
  auteur: [
    'Marcel Aymé naît en 1902 à Joigny, dans l\'Yonne. Il passe une partie de son enfance chez ses grands-parents, dans un village du Jura, au milieu des champs, des fermes et des animaux.',
    'Installé à Paris, il devient romancier. En 1929, il reçoit le prix Renaudot, l\'un des grands prix littéraires français. Il écrit des romans, des nouvelles et des pièces de théâtre.',
    'Les Contes du chat perché paraissent à partir de 1934. D\'autres recueils suivent, jusqu\'à la fin des années 1950. Ils sont lus par les enfants comme par les adultes.',
    'Le titre vient d\'un jeu de cour de récréation, le chat perché : celui qui court après les autres ne peut pas attraper un joueur qui est monté sur quelque chose.'
  ],
  avant: {
    resume: 'Delphine et Marinette vivent avec leurs parents dans une ferme. Là, les animaux parlent : le chat, le chien, les vaches, les cochons, le canard… Ils deviennent les amis et les complices des deux fillettes, ce qui ne plaît pas toujours aux parents.',
    conseils: [
      'Chaque conte est une histoire complète : tu peux les lire dans l\'ordre que tu veux.',
      'Un conte se lit en une vingtaine de minutes. C\'est parfait pour une lecture du soir.',
      'Lis les dialogues à voix haute en changeant de voix : chaque animal a son caractère.',
      'Observe les parents : ils sont sévères, et les animaux trouvent souvent des idées pour aider les petites.'
    ],
    personnages: [
      { nom: 'Delphine', alias: 'l\'une des deux sœurs', role: 'Une petite fille de la ferme, curieuse et pleine d\'idées, toujours prête à aider un animal.', emoji: '👧' },
      { nom: 'Marinette', alias: 'l\'autre sœur', role: 'Elle partage tous les jeux et toutes les aventures de Delphine.', emoji: '👧' },
      { nom: 'Les parents', alias: 'le père et la mère des fillettes', role: 'Ils travaillent dur à la ferme et grondent souvent. Les animaux les craignent un peu.', emoji: '🧑‍🌾' },
      { nom: 'Le chat', alias: 'le fidèle ami des fillettes', role: 'Malin et plein de bon sens, il donne souvent de bons conseils.', emoji: '🐈' },
      { nom: 'Les animaux de la ferme', alias: 'chien, vaches, cochon, canard, poules…', role: 'Chacun a son caractère : certains sont sages, d\'autres vaniteux ou un peu bêtes.', emoji: '🐄' }
    ],
    glossaire: [
      { mot: 'chat perché', def: 'jeu de poursuite où l\'on est à l\'abri quand on est monté sur quelque chose' },
      { mot: 'basse-cour', def: 'partie de la ferme où l\'on élève les poules, les canards et les oies' },
      { mot: 'jars', def: 'le mâle de l\'oie' },
      { mot: 'conte', def: 'court récit imaginaire, où des choses impossibles peuvent arriver' }
    ]
  },
  pendant: [
    { partie: 'Pour commencer', reperes: 'Le Loup et Les Boîtes de peinture. Deux contes pour faire connaissance avec les fillettes et les bêtes de la ferme. Observe comment chaque animal parle et réagit : on découvre déjà leurs caractères.' },
    { partie: 'Rêves d\'animaux', reperes: 'Le Paon et L\'Éléphant. Ici, des animaux rêvent d\'être autre chose que ce qu\'ils sont. Demande-toi ce que chacun cherche vraiment.' },
    { partie: 'Visiteurs et voyageurs', reperes: 'Le Canard et la Panthère, Le Cerf et le Chien. La ferme s\'ouvre sur le monde, et des bêtes sauvages croisent la route des animaux de la cour. Note ce qui t\'amuse le plus.' }
  ],
  apres: {
    questions: [
      'Quel animal de la ferme aimerais-tu avoir comme ami, et pourquoi ?',
      'Les parents te semblent-ils trop sévères, ou les comprends-tu un peu ?',
      'Ces contes se passent dans une ferme d\'autrefois. Qu\'est-ce qui a changé depuis ? Qu\'est-ce qui n\'a pas changé ?'
    ],
    aime: [
      { id: 'sorciere-mouffetard', pourquoi: 'D\'autres contes modernes et malicieux, où le merveilleux surgit au coin d\'une rue de Paris.' },
      { id: 'histoires-telephone', pourquoi: 'Des histoires courtes et pleines de fantaisie, qu\'un papa raconte chaque soir à sa fille.' }
    ],
    pasaime: [
      { id: 'petit-nicolas', pourquoi: 'Les animaux qui parlent, ce n\'est pas pour toi ? Ris plutôt des bêtises d\'une bande d\'écoliers.' },
      { id: 'alice', pourquoi: 'Envie d\'un monde encore plus fou ? Suis Alice et son lapin blanc dans un pays où rien n\'est logique.' }
    ]
  },
  quiz: [
    { q: 'Dans « Le Paon », quel animal de la ferme rêve de devenir aussi beau qu\'un paon ?', choix: ['le cochon', 'le canard', 'le chien', 'le chat'], ok: 0 },
    { q: 'Dans « L\'Éléphant », quel animal se retrouve changé en éléphant ?', choix: ['une petite poule blanche', 'le vieux cheval', 'le chat de la ferme', 'un petit cochon rose'], ok: 0 },
    { q: 'Dans « Le Canard et la Panthère », que décide de faire le canard ?', choix: ['faire le tour du monde', 'devenir roi de la ferme', 'apprendre à chanter', 'construire une cabane'], ok: 0 }
  ],
  carte: { nom: 'Marcel Aymé', dates: '1902-1967', fait: 'Il est aussi l\'auteur du Passe-Muraille, une nouvelle célèbre sur un homme qui découvre qu\'il peut traverser les murs.' }
});
