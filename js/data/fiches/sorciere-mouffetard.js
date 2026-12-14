/** Fiche complète : La Sorcière de la rue Mouffetard (Pierre Gripari). */
LettresBank.fiche('sorciere-mouffetard', {
  auteur: [
    'Pierre Gripari naît à Paris en 1925. Son père est grec, sa mère française. Il exerce plusieurs métiers avant de se consacrer à l\'écriture : romans, pièces de théâtre, poèmes et surtout contes.',
    'Les contes de ce livre sont nés dans la rue Broca, à Paris. Gripari les racontait aux enfants du quartier, et les enfants proposaient leurs idées : ces histoires ont donc été inventées à plusieurs.',
    'Le recueil complet, les Contes de la rue Broca, paraît en 1967. Beaucoup d\'éditions pour la jeunesse portent le titre du premier conte, La Sorcière de la rue Mouffetard.',
    'Ces contes sont devenus des classiques de l\'école. Gripari y mélange les fées, les géants et les sorcières avec les objets de tous les jours : robinets, chaussures, poupées, pommes de terre.'
  ],
  avant: {
    resume: 'Dans un quartier de Paris, une vieille sorcière rêve de devenir jeune et belle. Elle trouve dans un journal une recette bien étrange, qui la mène tout droit vers Nadia, une petite fille du quartier. Heureusement, la rue Broca est pleine de surprises.',
    conseils: [
      'Chaque conte est une histoire complète. Lis-les dans l\'ordre que tu veux, un par soir.',
      'Fais attention aux jeux de mots et aux noms : Gripari adore jouer avec la langue.',
      'Ces contes sont faits pour être racontés : lis-les à voix haute, à un plus jeune si tu peux.',
      'Si tu vas un jour à Paris, cherche la rue Broca et la rue Mouffetard sur un plan : elles existent vraiment.'
    ],
    personnages: [
      { nom: 'La sorcière', alias: 'une vieille dame du quartier', role: 'Elle veut retrouver sa jeunesse et sa beauté, et ne recule devant aucune ruse.', emoji: '🧙‍♀️' },
      { nom: 'Nadia', alias: 'la fille de Papa Saïd', role: 'Une petite fille du quartier, qui vit avec son père et son petit frère.', emoji: '👧' },
      { nom: 'Bachir', alias: 'le petit frère de Nadia', role: 'Un garçon débrouillard, qui ne manque jamais d\'idées.', emoji: '👦' },
      { nom: 'Papa Saïd', alias: 'l\'épicier de la rue Broca', role: 'Il tient l\'épicerie du quartier, où les enfants viennent écouter des histoires.', emoji: '🏪' }
    ],
    glossaire: [
      { mot: 'épicier', def: 'commerçant qui vend de la nourriture et des produits pour la maison' },
      { mot: 'quartier', def: 'partie d\'une ville, avec ses rues, ses commerces et ses habitants' },
      { mot: 'conte', def: 'court récit imaginaire, où des choses impossibles peuvent arriver' },
      { mot: 'jeu de mots', def: 'phrase amusante qui joue sur le son ou sur les deux sens d\'un mot' }
    ]
  },
  pendant: [
    { partie: 'Le premier conte', reperes: 'La Sorcière de la rue Mouffetard. Découvre le quartier, l\'épicerie de Papa Saïd et une sorcière bien décidée. Observe les ruses de chacun et les noms de rues qui reviennent.' },
    { partie: 'Fées et géants', reperes: 'Par exemple La Fée du robinet ou Le Géant aux chaussettes rouges, selon ton édition. Ici, les créatures des contes ne se conduisent pas comme on l\'attend. Cherche ce qui est inversé.' },
    { partie: 'Les objets qui vivent', reperes: 'Par exemple La Paire de chaussures ou Scoubidou, la poupée qui sait tout. Des objets parlent et ont des sentiments. Lequel t\'a fait le plus rire ?' }
  ],
  apres: {
    questions: [
      'Quel conte as-tu préféré ? Raconte-le à quelqu\'un avec tes propres mots.',
      'Si tu devais inventer un conte qui se passe dans ta rue, quel personnage magique y vivrait ?',
      'Qu\'est-ce qui rend ces contes drôles : les personnages, les situations ou les mots ?'
    ],
    aime: [
      { id: 'chat-perche', pourquoi: 'D\'autres contes malicieux, à la campagne cette fois, où les animaux parlent avec deux fillettes.' },
      { id: 'histoires-telephone', pourquoi: 'Des histoires courtes et loufoques, pleines de jeux de langue, qu\'un papa raconte chaque soir.' }
    ],
    pasaime: [
      { id: 'contes-perrault', pourquoi: 'Trop farfelu ? Reviens aux contes classiques, avec leurs fées et leurs ogres d\'autrefois.' },
      { id: 'histoires-comme-ca', pourquoi: 'Tu préfères les animaux ? Des contes drôles qui expliquent comment ils sont devenus ce qu\'ils sont.' }
    ]
  },
  quiz: [
    { q: 'Que la vieille dame demande-t-elle à Nadia de lui apporter de l\'épicerie ?', choix: ['une boîte de sauce tomate', 'un pot de confiture', 'un paquet de sucre', 'une bouteille de lait'], ok: 0 },
    { q: 'Quel est le métier de Papa Saïd ?', choix: ['épicier', 'boulanger', 'facteur', 'cordonnier'], ok: 0 },
    { q: 'Dans quel journal la sorcière trouve-t-elle sa recette ?', choix: ['le Journal des Sorcières', 'la Gazette des Fées', 'le Petit Parisien', 'l\'Écho de la rue Broca'], ok: 0 }
  ],
  carte: { nom: 'Pierre Gripari', dates: '1925-1990', fait: 'Il inventait ses contes avec les enfants de la rue Broca : il les leur racontait, et eux proposaient des idées.' }
});
