/** Fiche complète : Momo (Michael Ende). */
LettresBank.fiche('momo', {
  auteur: [
    'Michael Ende naît en 1929 en Bavière, dans le sud de l\'Allemagne. Son père, Edgar Ende, est un peintre dont les tableaux ressemblent à des rêves. Michael veut d\'abord être comédien, puis il se tourne vers l\'écriture.',
    'Il écrit Momo en Italie, près de Rome, où il s\'est installé au début des années 1970. La ville du livre n\'a pas de nom, mais on y sent le Sud : ses places, ses ruines antiques, ses habitants qui aiment parler.',
    'Le livre paraît en 1973, avec des illustrations dessinées par l\'auteur lui-même. L\'année suivante, il reçoit le grand prix allemand de littérature pour la jeunesse. Les adultes le lisent autant que les enfants.',
    'À la fin du livre, Ende affirme avec malice qu\'il n\'a rien inventé : un mystérieux voyageur, rencontré dans un train, lui aurait raconté toute l\'histoire.'
  ],
  avant: {
    resume: 'Au bord d\'une grande ville, dans les ruines d\'un vieil amphithéâtre, vit une petite fille venue d\'on ne sait où : Momo. Elle n\'a presque rien, mais tout le monde vient la voir, car elle a un don rare : elle sait écouter. Un jour, d\'étranges messieurs gris apparaissent en ville.',
    conseils: [
      'Le début prend son temps, comme Momo. Ne le presse pas : c\'est là que tu fais connaissance avec ses amis et son quartier.',
      'Les chapitres sont assez courts. Un ou deux par soir, c\'est un bon rythme.',
      'Les histoires inventées par Gigi sont pleines de fantaisie : lis-les à voix haute.',
      'Pendant ta lecture, observe ta propre façon d\'utiliser ton temps : le livre donne envie d\'y réfléchir.'
    ],
    personnages: [
      { nom: 'Momo', alias: 'une petite fille qui vit seule dans les ruines', role: 'Personne ne sait d\'où elle vient. Elle écoute si bien que les gens repartent plus heureux.', emoji: '👧' },
      { nom: 'Beppo', alias: 'Beppo le balayeur', role: 'Un vieil homme qui balaie les rues. Il parle peu, réfléchit longtemps et dit des choses très justes.', emoji: '🧹' },
      { nom: 'Gigi', alias: 'le jeune guide pour touristes', role: 'Un jeune homme bavard qui raconte des histoires merveilleuses aux touristes et aux enfants.', emoji: '🎭' },
      { nom: 'Les enfants du quartier', alias: 'les compagnons de jeu de Momo', role: 'Avec Momo, ils inventent des jeux extraordinaires dans les ruines de l\'amphithéâtre.', emoji: '🧒' },
      { nom: 'Les messieurs gris', alias: 'aussi appelés « les hommes en gris »', role: 'Des visiteurs très polis qui parlent beaucoup d\'économiser le temps. Qui sont-ils ? À toi de le découvrir.', emoji: '🕴️' }
    ],
    glossaire: [
      { mot: 'amphithéâtre', def: 'grand bâtiment antique en forme de rond, avec des gradins de pierre autour d\'une scène' },
      { mot: 'ruines', def: 'restes d\'un bâtiment très ancien, en partie écroulé' },
      { mot: 'caisse d\'épargne', def: 'sorte de banque où l\'on met de l\'argent de côté pour plus tard' },
      { mot: 'don', def: 'qualité exceptionnelle qu\'une personne possède sans l\'avoir apprise' }
    ]
  },
  pendant: [
    { partie: 'Première partie', reperes: 'On découvre Momo, son amphithéâtre et ses amis. Observe ce qu\'elle fait de si spécial quand quelqu\'un vient lui parler. Et regarde les jeux des enfants : d\'où vient toute leur imagination ?' },
    { partie: 'Deuxième partie', reperes: 'D\'étranges visiteurs se montrent en ville. Observe ce qui change peu à peu dans la vie des gens autour de Momo : leur travail, leurs loisirs, leur humeur.' },
    { partie: 'Troisième partie', reperes: 'Le rythme s\'accélère. Remarque les images que l\'auteur invente pour parler du temps. Et toi, quelle image choisirais-tu ?' }
  ],
  apres: {
    questions: [
      'Momo sait écouter. Connais-tu quelqu\'un qui écoute comme elle ? Et toi, sais-tu écouter ?',
      'Gagner du temps, est-ce toujours une bonne idée ? À quels moments as-tu l\'impression de « perdre » ton temps ?',
      'Quel ami de Momo préfères-tu, Beppo ou Gigi ? Pourquoi ?'
    ],
    aime: [
      { id: 'histoire-sans-fin', pourquoi: 'Même auteur, même magie : un garçon plonge dans un livre où un monde entier a besoin de lui.' },
      { id: 'petit-prince', pourquoi: 'Un autre conte poétique qui fait réfléchir longtemps, sur l\'amitié et sur ce qui compte vraiment.' }
    ],
    pasaime: [
      { id: 'emile-detectives', pourquoi: 'Trop lent ? Une enquête rapide dans les rues de Berlin, menée par une bande d\'enfants.' },
      { id: 'charlie-chocolaterie', pourquoi: 'Envie de plus d\'humour ? Une visite complètement folle dans une usine de chocolat.' }
    ]
  },
  quiz: [
    { q: 'Comment la tortue qui guide Momo se fait-elle comprendre ?', choix: ['des mots apparaissent sur sa carapace', 'elle chuchote à l\'oreille de Momo', 'elle trace des lettres dans le sable', 'elle répond en hochant la tête'], ok: 0 },
    { q: 'Quel est le métier de Beppo ?', choix: ['balayeur des rues', 'horloger', 'cuisinier', 'maçon'], ok: 0 },
    { q: 'Que fument sans arrêt les messieurs gris ?', choix: ['de petits cigares gris', 'de longues pipes noires', 'des cigarettes dorées', 'des herbes parfumées'], ok: 0 }
  ],
  carte: { nom: 'Michael Ende', dates: '1929-1995', fait: 'Fils d\'un peintre, il a aussi écrit L\'Histoire sans fin et a dessiné lui-même les illustrations de Momo.' }
});
