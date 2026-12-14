/** Fiche complète : Le Jeu de l'amour et du hasard (Marivaux). */
LettresBank.fiche('jeu-amour-hasard', {
  auteur: [
    'Pierre Carlet de Chamblain de Marivaux naît à Paris en 1688. Il écrit des romans, des comédies, et même des articles pour des journaux qu\'il fonde lui-même.',
    'En 1720, il perd une grande partie de sa fortune dans la faillite du « système de Law », une banque qui a ruiné beaucoup de Français. Il doit désormais vivre de sa plume.',
    'Il écrit souvent pour les Comédiens italiens installés à Paris, dont il aime le jeu vif et naturel. Dans cette pièce, créée en 1730, l\'héroïne porte le nom de scène de leur actrice vedette, Silvia, et le valet s\'appelle Arlequin, le personnage comique de la troupe.',
    'Sa façon de faire parler les amoureux, avec finesse, détours et hésitations, a donné un mot à la langue française : le « marivaudage ». Marivaux entre à l\'Académie française en 1742.'
  ],
  avant: {
    resume: 'Monsieur Orgon veut marier sa fille Silvia à Dorante, le fils d\'un vieil ami. Silvia craint d\'épouser un inconnu : elle obtient de prendre la place de sa femme de chambre, Lisette, pour l\'observer en secret. Mais Dorante a eu la même idée avec son valet. Monsieur Orgon le sait… et il laisse faire.',
    conseils: [
      'La pièce est courte, en trois actes et en prose : tu peux la lire d\'une traite.',
      'Dès les premières scènes, note qui est déguisé en qui. Un petit tableau à deux colonnes, « vrai rôle » et « faux rôle », t\'aidera beaucoup.',
      'Le spectateur en sait plus que les personnages : c\'est là que naît le comique. Savoure chaque malentendu.',
      'Lis les scènes à deux voix, avec un ami : les répliques de Marivaux se renvoient comme une balle.'
    ],
    personnages: [
      { nom: 'Silvia', alias: 'fille de Monsieur Orgon', role: 'Vive et lucide, elle se méfie des maris qui changent de visage une fois mariés.', emoji: '🎭' },
      { nom: 'Lisette', alias: 'femme de chambre de Silvia', role: 'Une servante pleine d\'esprit, ravie de jouer les grandes dames.', emoji: '🎀' },
      { nom: 'Dorante', alias: 'le prétendant de Silvia', role: 'Un jeune homme de bonne famille qui veut connaître sa fiancée avant de l\'épouser.', emoji: '🎩' },
      { nom: 'Arlequin', alias: 'valet de Dorante', role: 'Gourmand, maladroit et très drôle, il prend son nouveau rôle un peu trop au sérieux.', emoji: '🃏' },
      { nom: 'Monsieur Orgon', alias: 'père de Silvia', role: 'Un père tendre et malicieux, qui veut le bonheur de sa fille.', emoji: '👴' },
      { nom: 'Mario', alias: 'frère de Silvia', role: 'Il partage le secret de son père et s\'amuse beaucoup à taquiner sa sœur.', emoji: '😏' }
    ],
    glossaire: [
      { mot: 'hasard', def: 'ce qui arrive sans qu\'on l\'ait prévu ni voulu' },
      { mot: 'prétendant', def: 'jeune homme qui demande une jeune fille en mariage' },
      { mot: 'condition', def: 'au XVIIIe siècle, le rang qu\'une personne occupe dans la société' },
      { mot: 'quiproquo', def: 'malentendu où l\'on prend une personne ou une chose pour une autre' },
      { mot: 'marivaudage', def: 'conversation amoureuse pleine de finesse et de détours, à la manière de Marivaux' }
    ]
  },
  pendant: [
    { partie: 'Acte I', reperes: 'Le plan de Silvia, le secret de Monsieur Orgon, puis les arrivées des deux jeunes gens. Note ce que chacun dit de l\'autre lors de leur première rencontre.' },
    { partie: 'Acte II', reperes: 'Les maîtres et les valets jouent leurs faux rôles. Observe le langage : un costume suffit-il à faire oublier d\'où l\'on vient ?' },
    { partie: 'Acte III', reperes: 'Le jeu continue, et Mario s\'en mêle. Demande-toi à chaque scène qui en sait le plus, et qui s\'amuse aux dépens de qui.' }
  ],
  apres: {
    questions: [
      'Silvia veut connaître son futur mari avant de l\'épouser. Que penses-tu de son idée ?',
      'Les maîtres et les valets échangent leurs habits. Qu\'est-ce que la pièce dit des différences entre les classes sociales ?',
      'Quel personnage aimerais-tu jouer, et dans quelle scène ?'
    ],
    aime: [
      { id: 'barbier-seville', pourquoi: 'Une autre comédie du XVIIIe siècle : amour, déguisements et un barbier rusé qui mène le jeu.' },
      { id: 'songe-ete', pourquoi: 'Des amoureux qui se cherchent et se trompent de cœur, dans une forêt enchantée.' }
    ],
    pasaime: [
      { id: 'orgueil-prejuges', pourquoi: 'Le théâtre ne te parle pas ? Un roman où deux jeunes gens trop fiers se jugent d\'abord très mal.' },
      { id: 'cyrano', pourquoi: 'Trop de conversations ? Des duels, du panache et un héros au grand cœur.' }
    ]
  },
  quiz: [
    { q: 'Quel nom prend Dorante quand il se fait passer pour un valet ?', choix: ['Bourguignon', 'Frontin', 'Pasquin', 'Lubin'], ok: 0 },
    { q: 'Comment s\'appelle le valet de Dorante ?', choix: ['Arlequin', 'Scapin', 'Figaro', 'Sganarelle'], ok: 0 },
    { q: 'Qui est Mario ?', choix: ['le frère de Silvia', 'le père de Dorante', 'un ami d\'Arlequin', 'le notaire de la famille'], ok: 0 }
  ],
  carte: { nom: 'Marivaux', dates: '1688-1763', fait: 'Son style a donné un mot à la langue française : le « marivaudage », l\'art de parler d\'amour avec finesse et détours.' }
});
