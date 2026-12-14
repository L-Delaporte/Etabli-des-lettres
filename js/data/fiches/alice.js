/** Fiche complète : Alice au pays des merveilles (Lewis Carroll). */
LettresBank.fiche('alice', {
  auteur: [
    'Lewis Carroll est le nom de plume de Charles Dodgson, né en Angleterre en 1832. Professeur de mathématiques à Oxford, il est timide avec les adultes, mais il adore inventer des jeux, des énigmes et des histoires pour les enfants.',
    'Le 4 juillet 1862, il fait une promenade en barque sur la Tamise avec un ami et les trois filles d\'Henry Liddell, le doyen de son collège. Pour les distraire, il invente l\'histoire d\'une petite fille qui s\'appelle Alice, comme l\'une d\'elles.',
    'Alice Liddell lui demande d\'écrire cette histoire. Il en fait un petit livre écrit à la main et illustré de ses dessins, qu\'il lui offre. Puis il l\'allonge et le publie en 1865, avec les illustrations de John Tenniel.',
    'Le livre a un immense succès et il est traduit en français dès 1869. Ses jeux de mots sont un vrai défi pour les traducteurs : chaque langue doit en inventer de nouveaux.'
  ],
  avant: {
    resume: 'Par un après-midi d\'été, Alice s\'ennuie dans l\'herbe, près de sa sœur qui lit un livre sans images. Soudain, un lapin blanc passe en courant, sort une montre de son gilet et s\'inquiète d\'être en retard. Alice le suit et tombe dans un terrier très, très profond.',
    conseils: [
      'Ne cherche pas toujours une logique : le livre s\'amuse à renverser les règles. Profite de ce qui est absurde.',
      'Les poèmes récités de travers imitent des poésies que les enfants anglais apprenaient par cœur. Une édition avec des notes t\'aidera à en rire.',
      'Les dessins de John Tenniel, ceux de la première édition, font partie du livre : cherche une édition qui les reproduit.',
      'Le livre est court. Un chapitre par soir, lu à voix haute, c\'est idéal pour savourer les dialogues.'
    ],
    personnages: [
      { nom: 'Alice', alias: 'une petite fille curieuse', role: 'Polie, raisonneuse et pleine de questions. Elle essaie de comprendre un monde qui ne suit aucune règle connue.', emoji: '👧' },
      { nom: 'Le Lapin Blanc', alias: 'le lapin pressé', role: 'Toujours en retard, toujours affolé, il court sans jamais expliquer où il va.', emoji: '🐇' },
      { nom: 'Le Dodo', alias: 'un drôle d\'oiseau', role: 'Il organise une course bien étrange, où tout le monde tourne en rond.', emoji: '🦤' },
      { nom: 'La Chenille', alias: 'assise sur un champignon', role: 'Elle pose à Alice une question très simple… à laquelle Alice ne sait pas répondre.', emoji: '🐛' },
      { nom: 'Le Chat du Cheshire', alias: '« Chat de Chester » dans certaines traductions', role: 'Un chat qui sourit tout le temps et qui apparaît ou disparaît quand il en a envie.', emoji: '😺' }
    ],
    glossaire: [
      { mot: 'Cheshire', def: 'comté du nord-ouest de l\'Angleterre, où Carroll est né ; une vieille expression anglaise disait « sourire comme un chat du Cheshire »' },
      { mot: 'jeu de mots', def: 'phrase drôle qui joue sur les deux sens d\'un mot, ou sur deux mots qui se ressemblent' },
      { mot: 'nonsense', def: 'mot anglais pour un humour qui suit une logique absurde, à l\'envers du bon sens' },
      { mot: 'croquet', def: 'jeu de pelouse où l\'on frappe des boules avec un maillet à travers de petits arceaux' }
    ]
  },
  pendant: [
    { partie: 'Chapitres 1 à 4', reperes: 'La chute dans le terrier, puis un monde où Alice grandit et rapetisse sans arrêt. Observe comment elle essaie de réciter ses leçons : rien ne sort comme prévu !' },
    { partie: 'Chapitres 5 à 8', reperes: 'Les rencontres s\'enchaînent, plus étranges les unes que les autres. Beaucoup de personnages demandent à Alice qui elle est. Note ses réponses : le sait-elle vraiment ?' },
    { partie: 'Chapitres 9 à 12', reperes: 'Les dernières rencontres. Observe comment les personnages se disputent sur le sens des mots et sur les règles. Le livre se termine vite : lis ces chapitres lentement.' }
  ],
  apres: {
    questions: [
      'Quel personnage t\'a le plus fait rire, ou le plus agacé ? Pourquoi ?',
      'Alice change souvent de taille. T\'es-tu déjà senti trop grand ou trop petit pour une situation ?',
      'Si tu inventais ton propre pays des merveilles, quelles règles absurdes y aurait-il ?'
    ],
    aime: [
      { id: 'miroir', pourquoi: 'La suite écrite par Carroll : Alice traverse un miroir et entre dans une immense partie d\'échecs.' },
      { id: 'histoires-telephone', pourquoi: 'Le même goût de l\'absurde et des jeux de mots, en petites histoires très courtes, venues d\'Italie.' }
    ],
    pasaime: [
      { id: 'magicien-oz', pourquoi: 'Trop décousu ? Un autre monde merveilleux, mais avec un vrai chemin à suivre et un but à atteindre.' },
      { id: 'sherlock-holmes', pourquoi: 'Tu préfères quand tout s\'explique ? Ici, chaque mystère est résolu par la logique la plus rigoureuse.' }
    ]
  },
  quiz: [
    { q: 'En quoi se transforme le bébé de la Duchesse ?', choix: ['en cochon', 'en chat', 'en lapin', 'en canard'], ok: 0 },
    { q: 'Sur quoi la Chenille est-elle assise ?', choix: ['un champignon', 'une feuille de nénuphar', 'une théière', 'une pierre'], ok: 0 },
    { q: 'Quel animal peut disparaître en ne laissant que son sourire ?', choix: ['le chat', 'le lapin', 'le loir', 'le dodo'], ok: 0 }
  ],
  carte: { nom: 'Lewis Carroll', dates: '1832-1898', fait: 'Son vrai nom était Charles Dodgson. Professeur de mathématiques, il adorait les énigmes, les jeux de logique et la photographie.' }
});
