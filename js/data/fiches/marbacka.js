/** Fiche complète : Mårbacka : souvenirs d'enfance (Selma Lagerlöf). */
LettresBank.fiche('marbacka', {
  auteur: [
    'Mårbacka est le nom d\'une vraie maison, dans la province suédoise du Värmland. Selma Lagerlöf y naît en 1858 et y passe son enfance, entourée de conteurs.',
    'Sa famille perd le domaine quand elle est adulte. Grâce au succès de ses livres et au prix Nobel, elle peut le racheter et revenir y vivre.',
    'C\'est là qu\'elle écrit ses souvenirs. Le livre paraît en 1922, quand elle a plus de soixante ans. Deux autres volumes de souvenirs suivront.',
    'Aujourd\'hui, la maison de Mårbacka est un musée : on peut y visiter les pièces où elle travaillait.'
  ],
  avant: {
    resume: 'Selma est une petite fille d\'une ferme suédoise, il y a plus de cent cinquante ans. Un matin, ses jambes ne la portent plus. Toute la famille décide alors de partir au bord de la mer, à Strömstad, en espérant que l\'air marin l\'aidera à marcher de nouveau.',
    conseils: [
      'Le texte suédois est libre de droits, mais on le lit en français dans une traduction qui peut être encore protégée : cherche-le en bibliothèque.',
      'Ce n\'est pas un roman : le livre est fait de courts souvenirs. Tu peux en lire un ou deux par jour.',
      'Commence par « Le voyage à Strömstad », la partie qui se lit le plus comme une histoire.',
      'Beaucoup de personnes passent dans ces pages. Retiens surtout la famille, les autres ne font souvent qu\'une apparition.',
      'Quelques vieilles légendes du domaine sont un peu effrayantes. Tu peux les passer sans perdre le fil.'
    ],
    personnages: [
      { nom: 'Selma', alias: 'la future autrice', role: 'Une petite fille qui observe tout, se souvient de tout et adore les histoires.', emoji: '👧' },
      { nom: 'Back-Kajsa', alias: 'la bonne d\'enfants', role: 'Grande et sévère, elle ne sait ni jouer ni chanter. Mais c\'est elle qui porte Selma dans ses bras.', emoji: '🧺' },
      { nom: 'Le lieutenant Lagerlöf', alias: 'le père de Selma', role: 'Il aime jouer avec ses enfants et rêve d\'embellir son domaine.', emoji: '🎩' },
      { nom: 'La grand-mère', alias: 'la conteuse de la maison', role: 'Chaque matin, assise sur son canapé, elle raconte des histoires aux enfants.', emoji: '👵' }
    ],
    glossaire: [
      { mot: 'domaine', def: 'grande ferme avec sa maison, ses champs et les gens qui y travaillent' },
      { mot: 'lieutenant', def: 'grade d\'officier dans l\'armée ; on continue d\'appeler ainsi le père de Selma à la maison' },
      { mot: 'cure', def: 'séjour que l\'on fait pour soigner sa santé, par exemple avec des bains de mer' }
    ]
  },
  pendant: [
    { partie: 'Le voyage à Strömstad', reperes: 'La famille traverse un immense lac en bateau à vapeur pour rejoindre la mer. Observe comment Back-Kajsa et Selma apprennent à se connaître.' },
    { partie: 'Les histoires de la maison', reperes: 'Les anciens du domaine racontent des légendes et des souvenirs. Demande-toi ce qui a pu se passer vraiment et ce que les conteurs ont ajouté.' },
    { partie: 'Le nouveau Mårbacka', reperes: 'Le père de Selma a de grands projets pour son domaine. Regarde avec quelle tendresse sa fille raconte ses réussites et ses ratés.' },
    { partie: 'Jours de travail et jours de fête', reperes: 'Au fil des saisons, on travaille, on chante et on fête les anniversaires. Compare ces journées avec les tiennes.' }
  ],
  apres: {
    questions: [
      'Quel souvenir du livre aurais-tu aimé vivre ?',
      'Y a-t-il, dans ta famille, quelqu\'un qui raconte des histoires comme la grand-mère de Selma ?',
      'Si tu écrivais tes souvenirs d\'enfance, par quel jour commencerais-tu ?'
    ],
    aime: [
      { id: 'gloire-pere', pourquoi: 'Une autre enfance racontée avec humour et tendresse, cette fois sous le soleil de Provence.' },
      { id: 'souvenirs-creanga', pourquoi: 'Les bêtises et les joies d\'un enfant de la campagne, dans un village de Roumanie.' }
    ],
    pasaime: [
      { id: 'fifi-brindacier', pourquoi: 'Trop calme ? Dans cette maison suédoise-là, il y a un cheval, un singe et beaucoup de bêtises.' },
      { id: 'nils', pourquoi: 'Tu préfères l\'imaginaire aux souvenirs ? Survole toute la Suède avec la même autrice.' }
    ]
  },
  quiz: [
    { q: 'Quel grand lac la famille traverse-t-elle en bateau à vapeur, en route vers Strömstad ?', choix: ['le lac Vänern', 'le lac Vättern', 'le lac Mälar', 'le lac Siljan'], ok: 0 },
    { q: 'Que fait la grand-mère chaque matin avec les enfants ?', choix: ['elle raconte des histoires', 'elle ramasse des œufs', 'elle joue du piano', 'elle fait du pain'], ok: 0 },
    { q: 'Quel oiseau empaillé se trouve dans la cabine du capitaine ?', choix: ['un oiseau de paradis', 'un perroquet', 'un albatros', 'un canari'], ok: 0 }
  ],
  carte: { nom: 'Selma Lagerlöf', dates: '1858-1940', fait: 'Sa maison d\'enfance, Mårbacka, est aujourd\'hui un musée ouvert aux visiteurs.' }
});
