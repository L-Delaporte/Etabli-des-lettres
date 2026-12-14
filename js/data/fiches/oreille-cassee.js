/** Fiche complète : L'Homme à l'oreille cassée (Edmond About). */
LettresBank.fiche('oreille-cassee', {
  auteur: [
    'Edmond About naît en 1828 à Dieuze, en Lorraine. Brillant élève, il entre à l\'École normale supérieure, puis part à l\'École française d\'Athènes. Il en rapporte un livre moqueur sur la Grèce de son temps et un roman d\'aventure, Le Roi des montagnes (1857).',
    'Sous le Second Empire, il devient l\'un des auteurs les plus lus de France. Journaliste et romancier, il est célèbre pour son esprit et son ironie : il aime se moquer gentiment des travers de ses contemporains.',
    'L\'Homme à l\'oreille cassée paraît en 1862. À cette époque, les savants étudient de minuscules animaux capables de revivre après avoir été desséchés. About pousse l\'idée jusqu\'à l\'absurde : et si l\'on pouvait faire de même avec un homme ?',
    'Le roman mêle science, humour et histoire, et il a beaucoup fait rire ses premiers lecteurs. Élu à l\'Académie française en 1884, About reste connu comme un conteur vif et malicieux.'
  ],
  avant: {
    resume: 'Fontainebleau, 1859. Léon Renault, jeune ingénieur, rentre de Russie. Dans ses bagages, une étrange acquisition : la momie d\'un colonel de Napoléon, Fougas, desséché en 1813 par un savant allemand. Selon les notes de ce savant, on pourrait le ranimer. Léon et ses amis décident d\'essayer.',
    conseils: [
      'Le roman est court et vif : il se lit en quelques soirées.',
      'Les premiers chapitres contiennent les notes du savant qui a desséché le colonel. Lis-les avec attention : elles expliquent toute l\'expérience.',
      'Quelques connaissances sur Napoléon et l\'Empire aident à comprendre les réactions de Fougas.',
      'Note tout ce qui étonne le colonel dans le monde de 1859 : c\'est une grande source de comique.'
    ],
    personnages: [
      { nom: 'Fougas', alias: 'le colonel à l\'oreille cassée', role: 'Officier de l\'armée de Napoléon, desséché en 1813. Bouillant, courageux et très bavard.', emoji: '🎖️' },
      { nom: 'Léon Renault', alias: 'le jeune ingénieur', role: 'Ingénieur des mines qui revient de trois ans en Russie. Curieux et passionné de science.', emoji: '🧪' },
      { nom: 'M. Renault', alias: 'le père de Léon', role: 'Homme calme et bienveillant, qui accueille la curieuse expérience dans sa maison.', emoji: '👴' },
      { nom: 'Clémentine', alias: 'la fiancée de Léon', role: 'Jeune fille douce, que Léon a hâte de retrouver à son retour.', emoji: '💐' },
      { nom: 'Le professeur Meiser', alias: 'le savant allemand', role: 'Savant de l\'époque de Napoléon, qui a mis au point le procédé pour dessécher un homme vivant.', emoji: '📜' }
    ],
    glossaire: [
      { mot: 'momie', def: 'corps desséché et conservé pendant très longtemps' },
      { mot: 'dessécher', def: 'retirer toute l\'eau d\'un corps ou d\'une plante pour qu\'il se conserve' },
      { mot: 'Grande Armée', def: 'nom de l\'armée de Napoléon Ier pendant ses grandes campagnes en Europe' },
      { mot: 'Second Empire', def: 'période où la France est gouvernée par l\'empereur Napoléon III, neveu de Napoléon Ier (1852-1870)' },
      { mot: 'ingénieur des mines', def: 'ingénieur qui dirige l\'exploitation des mines et étudie les roches et les métaux' }
    ]
  },
  pendant: [
    { partie: 'Le retour de Léon', reperes: 'La famille Renault, les amis de Léon et l\'arrivée de la momie. Lis bien les notes du savant : elles sont à la fois sérieuses et très drôles.' },
    { partie: 'Le réveil', reperes: 'L\'expérience commence. Observe comment chacun réagit : les savants, la famille, les curieux. Qui y croit vraiment ?' },
    { partie: 'Fougas en 1859', reperes: 'Le colonel découvre un monde qui a changé sans lui. Note les inventions et les habitudes nouvelles qui le surprennent, et ce qu\'il ne veut pas comprendre.' }
  ],
  apres: {
    questions: [
      'Si tu te réveillais dans cinquante ans, qu\'est-ce qui t\'étonnerait le plus, à ton avis ?',
      'Fougas est vantard, mais aussi généreux et courageux. L\'as-tu trouvé attachant ?',
      'Les savants du roman ont-ils eu raison de tenter l\'expérience ? Jusqu\'où la science doit-elle aller ?'
    ],
    aime: [
      { id: 'micromegas', pourquoi: 'Encore une fantaisie scientifique pleine d\'humour : un géant venu d\'une étoile visite notre petite planète.' },
      { id: 'terre-lune', pourquoi: 'Pour un autre projet scientifique fou, mené avec beaucoup d\'humour : envoyer un obus jusqu\'à la Lune.' }
    ],
    pasaime: [
      { id: 'fantome-canterville', pourquoi: 'Envie d\'encore plus court ? Une histoire drôle où un vieux fantôme n\'arrive plus à effrayer personne.' },
      { id: 'munchhausen', pourquoi: 'Envie de plus d\'invraisemblable ? Un baron raconte des exploits impossibles avec un aplomb incroyable.' }
    ]
  },
  quiz: [
    { q: 'Comment Fougas a-t-il perdu un morceau d\'oreille ?', choix: ['par une maladresse sur la momie', 'à cause du grand froid de Russie', 'mordu par un rat dans sa boîte', 'lors d\'une chute de cheval'], ok: 0 },
    { q: 'Quel âge avait Fougas en 1813, quand il a été desséché ?', choix: ['vingt-quatre ans', 'quarante ans', 'cinquante-cinq ans', 'quinze ans'], ok: 0 },
    { q: 'Qui Fougas va-t-il rencontrer à Paris après son réveil ?', choix: ['l\'empereur Napoléon III', 'le roi Louis-Philippe', 'la reine Victoria', 'le pape Pie IX'], ok: 0 }
  ],
  carte: { nom: 'Edmond About', dates: '1828-1885', fait: 'Journaliste plein d\'esprit, il a dirigé le journal Le XIXe Siècle et fut l\'un des romanciers les plus lus du Second Empire.' }
});
