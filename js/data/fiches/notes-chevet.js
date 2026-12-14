/** Fiche complète : Notes de chevet (Sei Shōnagon). */
LettresBank.fiche('notes-chevet', {
  auteur: [
    'Sei Shōnagon vit au Japon il y a environ mille ans, à l\'époque de Heian. On ne connaît pas son vrai prénom : « Shōnagon » est un titre de cour. Elle est la fille d\'un poète réputé, et elle a grandi entourée de livres et de poèmes.',
    'Dans les années 990, elle entre au service de l\'impératrice Teishi, à la cour de Heian-kyō, l\'actuelle Kyoto. Elle y brille par sa vivacité, sa culture chinoise et ses réparties. Elle note dans des cahiers ce qu\'elle voit, ce qu\'elle aime et ce qu\'elle déteste.',
    'Elle raconte elle-même l\'origine du livre : l\'impératrice avait reçu une grande quantité de beau papier, et elle le lui a confié. Sei Shōnagon l\'a rempli, pour elle-même, sans penser que d\'autres le liraient un jour.',
    'Son livre, le Makura no sōshi, est l\'un des grands classiques de la littérature japonaise. Il est considéré comme le premier grand modèle d\'une manière d\'écrire faite de listes, de fragments et de petites scènes, que les Japonais appellent le zuihitsu : « au fil du pinceau ».'
  ],
  avant: {
    resume: 'Japon, vers l\'an 1000. Une dame de compagnie de l\'impératrice note, au jour le jour, ce qui la frappe : la beauté des saisons, les cérémonies de la cour, les gens agaçants, les petits bonheurs. Ce n\'est pas une histoire suivie, mais une conversation avec une femme vive, drôle et très sûre de ses goûts.',
    conseils: [
      'Ce livre se lit dans le désordre. Ouvre-le au hasard, lis quelques textes, puis reviens-y un autre jour : c\'était déjà un livre de chevet.',
      'Commence par les listes : elles sont courtes, drôles et étonnamment modernes. Tu y reconnaîtras sans doute tes propres agacements.',
      'Les passages sur la cour sont plus difficiles, à cause des titres et des cérémonies. Une édition avec des notes t\'aidera beaucoup.',
      'Prends un carnet et essaie, toi aussi, d\'écrire tes propres listes : c\'est la meilleure façon de comprendre ce livre.'
    ],
    personnages: [
      { nom: 'Sei Shōnagon', alias: 'l\'autrice, qui dit « je »', role: 'Une dame de la cour cultivée, moqueuse et passionnée, qui a un avis sur absolument tout.', emoji: '🖌️' },
      { nom: 'L\'impératrice Teishi', alias: 'aussi appelée Sadako', role: 'La jeune impératrice que sert Sei Shōnagon. Elle aime les lettres, les jeux d\'esprit et les poèmes.', emoji: '👑' },
      { nom: 'Les dames de la cour', alias: 'ses compagnes', role: 'Les autres femmes au service de l\'impératrice, avec qui elle partage la vie du palais.', emoji: '🪭' },
      { nom: 'Les courtisans', alias: 'les nobles du palais', role: 'Des hommes de la cour qui échangent des poèmes et des messages avec les dames, et que Shōnagon observe avec humour.', emoji: '🎎' }
    ],
    glossaire: [
      { mot: 'Heian', def: 'période de l\'histoire du Japon (794-1185), du nom de la capitale de l\'époque, Heian-kyō' },
      { mot: 'cour', def: 'ensemble des nobles et des serviteurs qui vivent autour de l\'empereur et de l\'impératrice' },
      { mot: 'livre de chevet', def: 'livre que l\'on garde près de son lit pour le lire et le relire souvent' },
      { mot: 'fragment', def: 'texte très court, parfois de quelques lignes, qui se lit seul' }
    ]
  },
  pendant: [
    { partie: 'Les quatre saisons', reperes: 'Le tout premier texte du livre dit, pour chaque saison, le moment de la journée que l\'autrice préfère. Lis-le lentement, puis demande-toi quel serait ton moment préféré à toi.' },
    { partie: 'Les listes', reperes: 'Les textes qui énumèrent des choses agréables, désagréables, élégantes, gênantes ou qui font battre le cœur. Lis-en plusieurs à la suite et repère celles qui pourraient avoir été écrites aujourd\'hui.' },
    { partie: 'La nature', reperes: 'Les textes consacrés aux fleurs, aux arbres, aux oiseaux, aux insectes, à la pluie ou à la lune. Observe la précision du regard : une couleur, un bruit, un détail suffisent.' },
    { partie: 'Scènes de la cour', reperes: 'Les récits de la vie au palais auprès de l\'impératrice : visites, fêtes, échanges de poèmes. Garde-les pour la fin : ils sont plus longs, mais pleins de vie et d\'esprit.' }
  ],
  apres: {
    questions: [
      'Ce livre a mille ans. Quelles remarques de Sei Shōnagon t\'ont paru très proches de toi ?',
      'Elle a des goûts très tranchés et ne s\'en cache pas. Est-ce que cela t\'amuse, t\'agace, ou les deux ?',
      'Si tu devais écrire ta propre liste de « choses qui rendent heureux », que mettrais-tu en premier ?'
    ],
    aime: [
      { id: 'sente-etroite', pourquoi: 'Un autre classique japonais attentif aux saisons : le poète Bashō marche et note ses impressions en prose et en haïkus.' },
      { id: 'livre-the', pourquoi: 'Pour prolonger le goût japonais des choses simples : un petit livre sur l\'art du thé, la beauté et l\'attention aux détails.' }
    ],
    pasaime: [
      { id: 'coupeur-bambous', pourquoi: 'Trop de fragments ? Un vrai conte de la même époque, avec une princesse mystérieuse trouvée dans une tige de bambou.' },
      { id: 'botchan', pourquoi: 'Envie d\'une histoire suivie et drôle ? Un jeune professeur japonais au caractère impossible.' }
    ]
  },
  quiz: [
    { q: 'Quel animal du palais a reçu un rang de noblesse, comme une dame de la cour ?', choix: ['un chat', 'un chien', 'un cheval', 'un perroquet'], ok: 0 },
    { q: 'Au printemps, quel moment de la journée l\'autrice préfère-t-elle ?', choix: ['l\'aube', 'midi', 'le soir', 'la nuit'], ok: 0 },
    { q: 'Quelle forme d\'écriture revient très souvent dans ce livre ?', choix: ['des listes', 'des lettres d\'amour', 'des contes de fées', 'des pièces de théâtre'], ok: 0 }
  ],
  carte: { nom: 'Sei Shōnagon', dates: 'vers l\'an 1000', fait: 'Dame de compagnie de l\'impératrice Teishi, elle est, avec Murasaki Shikibu, l\'une des deux grandes écrivaines du Japon de l\'époque de Heian.' }
});
