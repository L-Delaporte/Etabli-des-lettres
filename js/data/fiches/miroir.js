/** Fiche complète : De l'autre côté du miroir (Lewis Carroll). */
LettresBank.fiche('miroir', {
  auteur: [
    'Six ans après Alice au pays des merveilles, Lewis Carroll donne une suite aux aventures de son héroïne. Le livre paraît à la fin de l\'année 1871, de nouveau avec les dessins de John Tenniel.',
    'Carroll, de son vrai nom Charles Dodgson, aime les échecs et la logique. Il construit tout le livre comme une partie d\'échecs : au début, il donne même le schéma de l\'échiquier et des coups joués.',
    'On y trouve des poèmes devenus célèbres, comme Jabberwocky, rempli de mots inventés. Dans le livre, un personnage explique comment fabriquer des mots-valises, en soudant deux mots en un seul.',
    'Plusieurs personnages, comme Tweedledum, Tweedledee et le Gros Coco, viennent de vieilles comptines anglaises que tous les enfants connaissaient. Leurs noms changent selon les traductions.'
  ],
  avant: {
    resume: 'Un soir d\'hiver, Alice joue avec son petit chat noir près de la cheminée. Elle se demande à quoi ressemble la maison qu\'on voit dans le miroir du salon. Elle grimpe sur la cheminée… et voilà que le verre devient aussi léger qu\'une brume.',
    conseils: [
      'Tu n\'as pas besoin d\'avoir lu Alice au pays des merveilles pour comprendre ce livre.',
      'Ne cherche pas à tout comprendre : laisse-toi porter par les jeux de mots et les situations absurdes.',
      'Lis les poèmes et les chansons à voix haute : ils sont faits pour être entendus.',
      'Les noms des personnages changent d\'une traduction à l\'autre. Ne t\'étonne pas si tes amis les appellent autrement.'
    ],
    personnages: [
      { nom: 'Alice', alias: 'l\'héroïne, une petite fille curieuse', role: 'Polie, maligne et pleine de questions, elle n\'a peur de rien.', emoji: '👧' },
      { nom: 'Kitty', alias: 'le chaton noir d\'Alice', role: 'Un petit chat joueur, à qui Alice raconte tout ce qu\'elle imagine.', emoji: '🐈‍⬛' },
      { nom: 'La Reine Rouge', alias: 'une pièce du jeu d\'échecs', role: 'Sévère et toujours pressée, elle aime donner des ordres.', emoji: '♛' },
      { nom: 'La Reine Blanche', alias: 'une autre pièce du jeu d\'échecs', role: 'Très étourdie et toujours mal coiffée, elle vit les choses dans un drôle d\'ordre.', emoji: '♕' },
      { nom: 'Tweedledum et Tweedledee', alias: 'deux frères jumeaux, nommés autrement selon les traductions', role: 'Ils se ressemblent comme deux gouttes d\'eau et ne sont jamais d\'accord.', emoji: '👬' },
      { nom: 'Le Gros Coco', alias: 'Humpty Dumpty en anglais', role: 'Un œuf assis sur un mur, très fier de lui, qui donne aux mots le sens qu\'il veut.', emoji: '🥚' }
    ],
    glossaire: [
      { mot: 'échiquier', def: 'plateau de jeu de 64 cases, claires et sombres, pour jouer aux échecs' },
      { mot: 'pion', def: 'la plus modeste des pièces du jeu d\'échecs ; elle avance tout droit, d\'une case à la fois, ou de deux à son premier coup' },
      { mot: 'comptine', def: 'petite chanson ou poème que l\'on récite aux enfants, souvent pour jouer' },
      { mot: 'mot-valise', def: 'mot fabriqué en collant deux mots, comme « franglais », fait de « français » et « anglais »' }
    ]
  },
  pendant: [
    { partie: 'La maison du miroir', reperes: 'Alice découvre une maison où tout est inversé. Observe tout ce qui va à l\'envers, et trouve le moyen de lire un poème écrit bizarrement.' },
    { partie: 'Le jardin et l\'échiquier', reperes: 'Alice parle avec des fleurs, puis rencontre la Reine Rouge, qui lui explique un jeu étrange. Repère le but qu\'on lui donne, et garde un œil sur les cases qu\'elle traverse.' },
    { partie: 'Les rencontres', reperes: 'Alice croise des personnages tous plus étranges les uns que les autres. Observe leurs jeux de mots : ils prennent les phrases au pied de la lettre. Lequel te fait le plus rire ?' }
  ],
  apres: {
    questions: [
      'Si tu pouvais traverser un miroir, qu\'aimerais-tu trouver de l\'autre côté ?',
      'Quel personnage t\'a le plus fait rire ? Lequel t\'a le plus agacé ?',
      'Invente un mot-valise, comme Carroll. Que veut-il dire ?'
    ],
    aime: [
      { id: 'magicien-oz', pourquoi: 'Une autre fillette transportée dans un pays merveilleux, où elle rencontre des personnages extraordinaires.' },
      { id: 'peter-pan', pourquoi: 'Encore un monde où les règles des grandes personnes ne comptent plus, au pays imaginaire.' }
    ],
    pasaime: [
      { id: 'sherlock-holmes', pourquoi: 'Trop absurde ? Ici, la logique sert vraiment à quelque chose : résoudre des énigmes.' },
      { id: 'chat-perche', pourquoi: 'Trop compliqué ? Des contes pleins de fantaisie, mais plus simples, à la ferme.' }
    ]
  },
  quiz: [
    { q: 'Que se passe-t-il quand Alice court à toute vitesse avec la Reine Rouge ?', choix: ['elles restent au même endroit', 'elles s\'envolent dans les airs', 'elles tombent dans un terrier', 'elles arrivent au bord de la mer'], ok: 0 },
    { q: 'Sur l\'échiquier, quelle pièce est Alice au départ ?', choix: ['un pion', 'une reine', 'un cavalier', 'une tour'], ok: 0 },
    { q: 'À quoi ressemble le Gros Coco ?', choix: ['à un œuf', 'à un lapin', 'à une carte à jouer', 'à une théière'], ok: 0 }
  ],
  carte: { nom: 'Lewis Carroll', dates: '1832-1898', fait: 'Grand amateur d\'échecs et de jeux de mots, il a imaginé l\'idée du « mot-valise », reprise depuis dans le monde entier.' }
});
