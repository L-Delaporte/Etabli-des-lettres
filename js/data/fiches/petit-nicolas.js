/** Fiche complète : Le Petit Nicolas (René Goscinny et Jean-Jacques Sempé). */
LettresBank.fiche('petit-nicolas', {
  auteur: [
    'Le Petit Nicolas est né de l\'amitié entre deux jeunes artistes : René Goscinny, qui écrit, et Jean-Jacques Sempé, qui dessine. Ils se rencontrent à Paris dans les années 1950.',
    'Ils imaginent d\'abord Nicolas en bande dessinée. Puis, à partir de 1959, Goscinny écrit de courtes histoires racontées par Nicolas lui-même, que Sempé illustre. Elles paraissent chaque semaine dans un journal, avant d\'être réunies en livre en 1960.',
    'Les lecteurs en redemandent : quatre autres recueils suivent dans les années 1960. Goscinny devient aussi célèbre comme scénariste de bandes dessinées : c\'est lui qui invente Astérix avec le dessinateur Albert Uderzo.',
    'En 2004, la fille de Goscinny, Anne, publie des histoires du Petit Nicolas restées inédites. Plus de quarante ans après sa naissance, Nicolas fait encore rire de nouveaux lecteurs.'
  ],
  avant: {
    resume: 'Nicolas est un petit garçon qui va à l\'école. Il raconte sa vie : la classe, la récré, les copains, ses parents, les jeux… Avec lui, rien ne se passe jamais comme prévu, et il ne comprend pas toujours pourquoi les grands se fâchent.',
    conseils: [
      'Chaque histoire se lit en quelques minutes : c\'est parfait pour le soir ou pour une pause.',
      'Tu peux lire les histoires dans le désordre, mais en suivant l\'ordre tu reconnaîtras mieux chaque copain.',
      'Lis à voix haute : Nicolas parle comme un enfant, avec ses expressions à lui, et c\'est encore plus drôle à entendre.',
      'Regarde bien les dessins de Sempé : ils ajoutent souvent une blague que le texte ne dit pas.'
    ],
    personnages: [
      { nom: 'Nicolas', alias: 'c\'est lui qui raconte', role: 'Un écolier plein de bonne volonté, qui fait pourtant beaucoup de bêtises sans le faire exprès.', emoji: '🎒' },
      { nom: 'Alceste', alias: 'le meilleur copain', role: 'Un copain de Nicolas qui adore manger et qui a toujours quelque chose à grignoter.', emoji: '🥐' },
      { nom: 'Agnan', alias: 'le premier de la classe', role: 'Le chouchou de la maîtresse. Il a toujours de bonnes notes, ce qui agace un peu les autres.', emoji: '📏' },
      { nom: 'Clotaire', alias: 'le dernier de la classe', role: 'Un copain gentil qui n\'a pas toujours la bonne réponse quand la maîtresse l\'interroge.', emoji: '📓' },
      { nom: 'La maîtresse', alias: 'l\'institutrice de la classe', role: 'Elle aime beaucoup ses élèves… même quand ils la font tourner en bourrique.', emoji: '👩‍🏫' },
      { nom: 'Le Bouillon', alias: 'surnom du surveillant', role: 'Le surveillant de l\'école, qui essaie de garder le calme pendant la récré.', emoji: '🔔' }
    ],
    glossaire: [
      { mot: 'récré', def: 'la récréation, pause où les élèves jouent dans la cour' },
      { mot: 'surveillant', def: 'adulte chargé de veiller sur les élèves en dehors de la classe' },
      { mot: 'chouchou', def: 'élève préféré d\'un adulte, qui reçoit plus d\'attention que les autres' },
      { mot: 'pupitre', def: 'petite table d\'écolier, autrefois avec un couvercle qui s\'ouvre' }
    ]
  },
  pendant: [
    { partie: 'Les histoires d\'école', reperes: 'La classe, la maîtresse, les visites importantes. Observe le décalage : Nicolas raconte ce qu\'il voit, mais toi, tu comprends ce que pensent vraiment les adultes.' },
    { partie: 'La récré et les copains', reperes: 'Les jeux dans la cour, les disputes et les réconciliations. Repère le caractère de chaque copain : au bout de quelques histoires, tu sauras deviner ce que chacun va faire.' },
    { partie: 'À la maison', reperes: 'Papa, maman, les invités, les cadeaux. Nicolas veut souvent bien faire… Note les moments où ses bonnes intentions tournent de travers.' }
  ],
  apres: {
    questions: [
      'Quel copain de Nicolas ressemble le plus à quelqu\'un de ta classe ? Explique sans donner de nom !',
      'Nicolas ne comprend pas toujours les adultes. Y a-t-il des choses que, toi aussi, tu trouves étranges chez les grands ?',
      'Quelle histoire t\'a fait le plus rire ? Essaie de la raconter à quelqu\'un à ta façon.'
    ],
    aime: [
      { id: 'emile-detectives', pourquoi: 'Une autre bande de copains, à Berlin cette fois, unis pour une enquête pleine d\'humour.' },
      { id: 'histoires-telephone', pourquoi: 'Des histoires très courtes et pleines de fantaisie, parfaites pour rire avant de dormir.' }
    ],
    pasaime: [
      { id: 'fifi-brindacier', pourquoi: 'Envie d\'une héroïne qui ose tout ? Fifi vit seule avec son cheval et son singe, et fait ce qu\'elle veut.' },
      { id: 'charlie-chocolaterie', pourquoi: 'Envie d\'une vraie histoire suivie plutôt que de petits récits ? Direction une chocolaterie incroyable.' }
    ]
  },
  quiz: [
    { q: 'Quel copain de Nicolas est toujours en train de manger ?', choix: ['Alceste', 'Agnan', 'Clotaire', 'Geoffroy'], ok: 0 },
    { q: 'Qui est le premier de la classe et le chouchou de la maîtresse ?', choix: ['Agnan', 'Alceste', 'Clotaire', 'Rufus'], ok: 0 },
    { q: 'Qui raconte les histoires du livre ?', choix: ['Nicolas lui-même', 'la maîtresse', 'le papa de Nicolas', 'le surveillant'], ok: 0 }
  ],
  carte: { nom: 'René Goscinny', dates: '1926-1977', fait: 'Il a écrit les histoires du Petit Nicolas, dessinées par son ami Jean-Jacques Sempé (1932-2022), et inventé Astérix avec Albert Uderzo.' }
});
