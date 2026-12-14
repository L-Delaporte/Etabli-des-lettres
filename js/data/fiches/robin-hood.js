/** Fiche complète : Les Joyeuses Aventures de Robin des Bois (Howard Pyle). */
LettresBank.fiche('robin-hood', {
  auteur: [
    'Howard Pyle naît en 1853 à Wilmington, aux États-Unis, dans une famille quaker. Très tôt, il veut dessiner et raconter des histoires.',
    'Robin des Bois est un héros des ballades anglaises, chantées depuis le Moyen Âge. Pyle reprend ces vieilles chansons et en fait un seul livre, un récit suivi, aventure après aventure.',
    'Le livre paraît en 1883. Pyle a écrit le texte et dessiné toutes les gravures, les lettrines et les ornements. C\'est l\'un de ses premiers grands succès : il le fait connaître comme écrivain autant que comme illustrateur.',
    'Pour donner le ton du vieux temps, il imite l\'anglais ancien des ballades, plein de bonne humeur. Son Robin est d\'abord un joyeux compagnon, qui préfère la ruse et la fête aux combats.'
  ],
  avant: {
    resume: 'Au temps du bon roi Henri, en Angleterre, un jeune archer de dix-huit ans, nommé Robin, part pour un concours de tir à Nottingham. La journée tourne mal, et le voilà hors-la-loi, réfugié dans la grande forêt de Sherwood. Là, il réunit autour de lui une joyeuse bande de compagnons.',
    conseils: [
      'Chaque chapitre est une aventure presque complète : un tour, une rencontre, un concours. Tu peux lire un chapitre par soir.',
      'Le style imite les vieilles ballades. Si une phrase te paraît étrange, lis-la à voix haute : le rythme t\'aidera.',
      'Le prologue explique comment Robin arrive dans la forêt. Ensuite, l\'humour prend toute la place.',
      'Regarde les gravures de Pyle : chaque personnage y a son allure et sa personnalité.'
    ],
    personnages: [
      { nom: 'Robin des Bois', alias: 'Robin Hood, le chef des hors-la-loi', role: 'Le meilleur archer d\'Angleterre. Malicieux et généreux, il prend aux riches pour donner aux pauvres.', emoji: '🏹' },
      { nom: 'Petit Jean', alias: 'John Little, Little John', role: 'Un géant au grand cœur, qui manie le bâton mieux que personne. Son surnom est une plaisanterie sur sa taille.', emoji: '🪵' },
      { nom: 'Will Stutely', alias: 'un des premiers compagnons de Robin', role: 'Un joyeux hors-la-loi, fidèle et courageux, toujours prêt à aider ses amis.', emoji: '🌳' },
      { nom: 'Le shérif de Nottingham', alias: 'l\'adversaire de Robin', role: 'Un homme puissant et vaniteux, bien décidé à capturer Robin. Il en est souvent pour ses frais.', emoji: '🏰' },
      { nom: 'Frère Tuck', alias: 'le moine de Fountain Dale', role: 'Un moine costaud et rieur, que tu rencontreras un peu plus loin dans le livre.', emoji: '📿' }
    ],
    glossaire: [
      { mot: 'hors-la-loi', def: 'personne que la loi ne protège plus et que chacun a le droit de poursuivre' },
      { mot: 'shérif', def: 'en Angleterre, officier du roi chargé de faire respecter la loi dans un comté' },
      { mot: 'bâton', def: 'ici, longue perche de bois dur, tenue à deux mains, avec laquelle on se mesure dans des joutes amicales' },
      { mot: 'ballade', def: 'vieille chanson qui raconte une histoire, transmise de génération en génération' },
      { mot: 'ménestrel', def: 'musicien et chanteur qui voyageait de château en château' }
    ]
  },
  pendant: [
    { partie: 'Prologue et premiers tours', reperes: 'Robin arrive à Sherwood et rencontre ses premiers compagnons. Ne manque pas la rencontre avec Petit Jean sur un pont étroit : observe comment un affrontement se change en amitié.' },
    { partie: 'Robin contre le shérif', reperes: 'Le shérif de Nottingham essaie de prendre Robin, par la force ou par la ruse. Note chaque déguisement de Robin : boucher, mendiant ou archer inconnu, il adore se faire passer pour un autre.' },
    { partie: 'Nouveaux compagnons', reperes: 'La bande s\'agrandit : un moine, un ménestrel et d\'autres. Repère comment chacun entre dans la troupe, souvent après une rencontre qui commence mal et finit en éclats de rire.' },
    { partie: 'Jusqu\'à la cour', reperes: 'La renommée de Robin arrive jusqu\'à la cour, à Londres. Observe comment le hors-la-loi se conduit face aux grands du royaume, et ce que chacun pense de lui.' }
  ],
  apres: {
    questions: [
      'Robin prend aux riches pour donner aux pauvres. Penses-tu qu\'on peut désobéir à la loi pour une bonne cause ?',
      'Quel tour joué au shérif t\'a le plus fait rire ? Comment l\'aurais-tu raconté ?',
      'Dans la bande de Robin, beaucoup d\'amitiés commencent par une dispute. Cela t\'est-il déjà arrivé ?'
    ],
    aime: [
      { id: 'roi-arthur', pourquoi: 'Le même auteur, la même langue à l\'ancienne et ses propres gravures, cette fois pour la légende du roi Arthur.' },
      { id: 'roman-renart', pourquoi: 'Si les bons tours t\'ont plu : Renart le goupil se joue des puissants, comme Robin.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop vieillot ? Une bande d\'enfants de Berlin traque un voleur dans la ville moderne.' },
      { id: 'fifi-brindacier', pourquoi: 'La langue ancienne t\'a freiné ? Une héroïne d\'aujourd\'hui, la plus forte du monde, et beaucoup de fantaisie.' }
    ]
  },
  quiz: [
    { q: 'Quel prix le shérif promet-il au vainqueur du grand concours de tir, pour attirer Robin ?', choix: ['une flèche d\'or', 'une coupe d\'argent', 'un cheval blanc', 'une épée de roi'], ok: 0 },
    { q: 'Où Robin rencontre-t-il Petit Jean pour la première fois ?', choix: ['sur un pont étroit', 'dans une auberge', 'au marché de Nottingham', 'au château du shérif'], ok: 0 },
    { q: 'Comment Robin traverse-t-il la rivière, la première fois qu\'il rencontre Frère Tuck ?', choix: ['sur le dos du moine', 'dans une barque', 'sur un tronc d\'arbre', 'sur son cheval'], ok: 0 }
  ],
  carte: { nom: 'Howard Pyle', dates: '1853-1911', fait: 'Il écrivait ses livres et les illustrait lui-même. Après Robin des Bois, il a raconté toute la légende du roi Arthur en quatre volumes.' }
});
