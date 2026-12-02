/** Fiche complète : Les Caractères (Jean de La Bruyère). */
LettresBank.fiche('caracteres', {
  auteur: [
    'Jean de La Bruyère naît à Paris en 1645. Il étudie le droit, puis achète une charge de trésorier des finances à Caen. Ce poste lui laisse beaucoup de temps pour lire et réfléchir.',
    'En 1684, il devient le précepteur du jeune duc de Bourbon, petit-fils du Grand Condé, l\'un des plus grands seigneurs du royaume. Il reste ensuite au service de cette famille princière, et il observe de très près la vie des grands et de la cour.',
    'En 1688, il publie sans signer une traduction de l\'auteur grec Théophraste, suivie de ses propres remarques : Les Caractères ou les Mœurs de ce siècle. Le succès est immédiat. À chaque nouvelle édition, il ajoute des remarques et des portraits.',
    'Les lecteurs s\'amusent à deviner qui se cache derrière chaque portrait, et des listes de « clés » circulent avec de vrais noms. La Bruyère répond qu\'il peint des types humains, pas des personnes. Il entre à l\'Académie française en 1693.'
  ],
  avant: {
    resume: 'Un observateur attentif regarde vivre les gens de son temps : à la ville, à la cour, dans les salons. En quelques lignes, il croque un bavard, un distrait, un riche plein de lui-même. Chaque remarque est courte : une phrase, un paragraphe, parfois un portrait d\'une page.',
    conseils: [
      'Ne lis pas le livre d\'un bout à l\'autre : picore. Les seize chapitres portent chacun sur un thème, comme « De la ville » ou « De la cour ».',
      'Commence par les portraits qui portent un nom, comme Ménalque ou Giton : ce sont les plus vivants.',
      'Lis un portrait à voix haute et essaie de deviner le défaut du personnage avant la dernière phrase.',
      'Prends une édition avec des notes : certains mots du XVIIe siècle ont changé de sens.'
    ],
    personnages: [
      { nom: 'Ménalque', alias: 'le distrait', role: 'Il a toujours la tête ailleurs, et cela lui joue des tours sans fin.', emoji: '🙃' },
      { nom: 'Giton', alias: 'le riche', role: 'Sûr de lui, il parle fort, prend toute la place et coupe la parole à tout le monde.', emoji: '💰' },
      { nom: 'Phédon', alias: 'le pauvre', role: 'Discret et inquiet, il s\'efface partout où il passe. Le portrait inverse de Giton.', emoji: '🫥' },
      { nom: 'Arrias', alias: 'celui qui sait tout', role: 'Il a tout lu et tout vu, du moins le prétend-il, et parle de tout avec assurance.', emoji: '🗣️' },
      { nom: 'Gnathon', alias: 'le gourmand sans gêne', role: 'À table, il ne pense qu\'à lui et se sert le premier de tout.', emoji: '🍗' }
    ],
    glossaire: [
      { mot: 'caractère', def: 'ici, portrait d\'un type humain, avec ses manies et ses défauts' },
      { mot: 'mœurs', def: 'habitudes et façons de vivre d\'une société' },
      { mot: 'courtisan', def: 'personne qui vit à la cour du roi et cherche à lui plaire pour obtenir des faveurs' },
      { mot: 'la cour', def: 'l\'ensemble des personnes qui entourent le roi, à Versailles au temps de La Bruyère' },
      { mot: 'moraliste', def: 'écrivain qui observe et décrit les comportements humains' }
    ]
  },
  pendant: [
    { partie: 'De la société et de la conversation', reperes: 'Commence ici : les bavards, les vantards et ceux qui ne savent pas écouter. Arrias t\'attend. Reconnais-tu des gens de ton entourage ?' },
    { partie: 'Des biens de fortune', reperes: 'Lis ensemble les portraits de Giton et de Phédon. Compare-les ligne à ligne : comment La Bruyère montre-t-il la richesse et la pauvreté sans presque jamais parler d\'argent ?' },
    { partie: 'De la ville et De la cour', reperes: 'Les promenades à la mode, les courtisans qui guettent un regard du roi. Dans « De la cour », un passage décrit Versailles comme un pays lointain aux usages étranges : cherche-le.' },
    { partie: 'De l\'homme et De la mode', reperes: 'Ménalque le distrait, puis le passionné de tulipes. Note comment l\'auteur grossit un détail jusqu\'au comique.' }
  ],
  apres: {
    questions: [
      'Quel portrait t\'a fait le plus rire ? À qui ressemble-t-il aujourd\'hui ?',
      'Essaie d\'écrire à ton tour le portrait d\'un type humain de ton époque, avec un nom inventé.',
      'Se moquer des défauts des autres peut-il aider à corriger les siens ?'
    ],
    passage: { texte: 'Tout est dit, et l\'on vient trop tard depuis plus de sept mille ans qu\'il y a des hommes et qui pensent.', sens: 'La première phrase du livre. La Bruyère fait semblant de s\'excuser : les Anciens ont déjà tout dit. Pourtant, il va montrer qu\'on peut encore regarder les hommes d\'un œil neuf.' },
    aime: [
      { id: 'misanthrope', pourquoi: 'Même siècle, même cible : dans le salon de Célimène, les invités font eux aussi des portraits moqueurs.' },
      { id: 'je-suis-chat', pourquoi: 'Un chat japonais observe les humains de sa maison et décrit leurs manies avec un humour très sérieux.' }
    ],
    pasaime: [
      { id: 'petit-prince', pourquoi: 'Tu veux une vraie histoire ? Le vaniteux, le businessman et d\'autres types humains, rencontrés planète après planète.' },
      { id: 'tartarin', pourquoi: 'Portraits trop courts ? Un seul personnage ridicule, suivi de bout en bout dans une aventure drôle.' }
    ]
  },
  quiz: [
    { q: 'Quel est le défaut de Ménalque ?', choix: ['il est distrait', 'il est avare', 'il est peureux', 'il est menteur'], ok: 0 },
    { q: 'Quel auteur grec La Bruyère traduit-il en tête de son livre ?', choix: ['Théophraste', 'Homère', 'Ésope', 'Platon'], ok: 0 },
    { q: 'Quel personnage est le riche, opposé au pauvre Phédon ?', choix: ['Giton', 'Ménalque', 'Arrias', 'Gnathon'], ok: 0 }
  ],
  carte: { nom: 'Jean de La Bruyère', dates: '1645-1696', fait: 'Il a publié Les Caractères sans les signer. Le livre a connu de nombreuses éditions de son vivant, chacune plus riche que la précédente.' }
});
