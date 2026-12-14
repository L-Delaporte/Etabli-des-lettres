/** Fiche complète : Je suis un chat (Natsume Sōseki). */
LettresBank.fiche('je-suis-chat', {
  auteur: [
    'Natsume Sōseki, de son vrai nom Natsume Kinnosuke, naît en 1867 à Edo, la ville qui devient Tokyo l\'année suivante. Il grandit dans un Japon qui s\'ouvre très vite à l\'Occident, et il devient professeur d\'anglais.',
    'En 1900, le gouvernement l\'envoie étudier la littérature anglaise à Londres. Il s\'y sent très seul. De retour au Japon, en 1903, il enseigne à l\'université de Tokyo, mais il est fatigué et cherche une autre façon de s\'exprimer.',
    'Son ami le poète Takahama Kyoshi l\'encourage à écrire. Le premier chapitre de Je suis un chat paraît en janvier 1905 dans Hototogisu, une revue de haïkus. Il devait rester seul, mais le succès est tel que Sōseki continue jusqu\'en 1906.',
    'Peu avant, un petit chat errant s\'était installé chez lui : il aurait inspiré le héros. Encouragé par ce succès, Sōseki quitte l\'université en 1907 pour se consacrer à l\'écriture.'
  ],
  avant: {
    resume: 'Un petit chat abandonné, qui n\'a même pas de nom, se glisse dans la maison d\'un professeur de Tokyo et finit par y rester. De là, il observe les humains : son maître grincheux, sa famille, ses drôles d\'amis. Et il les trouve bien étranges.',
    conseils: [
      'Le premier chapitre a d\'abord été publié seul : lis-le comme une histoire complète, puis décide si tu continues.',
      'Les conversations des amis du maître sont longues et pleines de digressions savantes. Tu peux en survoler une partie.',
      'Le titre japonais commence par « Wagahai », une façon très solennelle de dire « je ». Imagine le chat parler avec ce ton important.',
      'Choisis une traduction avec des notes : elles expliquent les références au Japon de l\'ère Meiji.'
    ],
    personnages: [
      { nom: 'Le chat', alias: 'sans nom, c\'est lui qui raconte', role: 'Un chat curieux, philosophe et moqueur, qui se croit bien plus sage que les humains.', emoji: '🐈' },
      { nom: 'Kushami', alias: 'Chinno Kushami, « le maître »', role: 'Un professeur d\'anglais grognon et paresseux, qui se lance dans mille passe-temps sans en finir aucun.', emoji: '👨‍🏫' },
      { nom: 'Meitei', alias: 'l\'ami farceur du maître', role: 'Un esthète bavard qui adore inventer des histoires pour se moquer des autres.', emoji: '🎭' },
      { nom: 'Kangetsu', alias: 'Mizushima Kangetsu, l\'ancien élève', role: 'Un jeune savant qui travaille sur des recherches très sérieuses et un peu étranges.', emoji: '🔬' },
      { nom: 'Kuro', alias: 'le chat noir du tireur de pousse-pousse', role: 'Un gros chat costaud, vantard et sans manières, qui se prend pour le roi du quartier.', emoji: '🐾' }
    ],
    glossaire: [
      { mot: 'satire', def: 'texte qui se moque des défauts d\'une société ou de certaines personnes pour faire réfléchir' },
      { mot: 'ère Meiji', def: 'période de l\'histoire du Japon, de 1868 à 1912, où le pays s\'est modernisé à grande vitesse' },
      { mot: 'koto', def: 'grand instrument japonais à cordes, posé à plat et joué en pinçant les cordes' },
      { mot: 'esthète', def: 'personne qui accorde une très grande importance à la beauté et à l\'art' }
    ]
  },
  pendant: [
    { partie: 'Chapitre 1', reperes: 'Le chat raconte son arrivée dans la maison, sa rencontre avec Kuro et les manies de son maître. Observe le ton : le chat parle comme un vieux savant qui juge le monde.' },
    { partie: 'Chapitres 2 à 6', reperes: 'Les visiteurs se succèdent dans le salon du professeur, et une riche famille du voisinage entre en scène. Note les farces de Meitei et ce que le chat pense de chacun.' },
    { partie: 'Chapitres 7 à 11', reperes: 'Le chat se met au sport, explore le quartier et assiste à des discussions toujours plus longues. Demande-toi qui est le plus ridicule : les humains ou le chat qui se moque d\'eux ?' }
  ],
  apres: {
    questions: [
      'Que penses-tu du regard que le chat porte sur les humains ? Est-il juste, ou trop sévère ?',
      'Quel personnage t\'a le plus fait rire ? Pourquoi ?',
      'Si un animal de ta maison pouvait raconter ta vie, que dirait-il de toi ?'
    ],
    aime: [
      { id: 'botchan', pourquoi: 'Le même auteur, en plus court et plus vif : un jeune professeur franc et impulsif face à ses collègues.' },
      { id: 'caracteres', pourquoi: 'La Bruyère fait lui aussi le portrait moqueur des vanités humaines, en courts textes à picorer.' }
    ],
    pasaime: [
      { id: 'kachtanka', pourquoi: 'Trop long ? Une petite chienne perdue vit une drôle d\'aventure, vue par ses yeux, dans un récit court et tendre de Tchekhov.' },
      { id: 'fantome-canterville', pourquoi: 'Envie d\'une histoire plus rythmée ? Un fantôme anglais tente d\'effrayer une famille américaine, sans succès.' }
    ]
  },
  quiz: [
    { q: 'Le jour de l\'An, qu\'est-ce qui reste collé aux dents du chat ?', choix: ['un gâteau de riz', 'un caramel au miel', 'une arête de poisson', 'une boulette de viande'], ok: 0 },
    { q: 'Quel passe-temps le maître essaie-t-il en prenant le chat pour modèle ?', choix: ['l\'aquarelle', 'la sculpture', 'la photographie', 'la poterie'], ok: 0 },
    { q: 'Qui est Kuro ?', choix: ['le chat du tireur de pousse-pousse', 'le frère du maître', 'le chien des voisins', 'un ancien élève'], ok: 0 }
  ],
  carte: { nom: 'Natsume Sōseki', dates: '1867-1916', fait: 'Considéré comme l\'un des plus grands romanciers japonais modernes, il a longtemps figuré sur les billets de 1 000 yens.' }
});
