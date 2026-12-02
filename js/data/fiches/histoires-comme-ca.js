/** Fiche complète : Histoires comme ça (Rudyard Kipling). */
LettresBank.fiche('histoires-comme-ca', {
  auteur: [
    'Rudyard Kipling naît à Bombay, en Inde, en 1865. Il passe sa petite enfance en Inde, puis il est envoyé en Angleterre pour ses études. Il devient journaliste, puis un écrivain célèbre dans le monde entier, notamment grâce au Livre de la jungle.',
    'Ces histoires, il les inventait le soir pour ses enfants, en particulier pour sa fille aînée, Joséphine. Elle exigeait qu\'il les raconte toujours avec les mêmes mots, exactement « comme ça » : c\'est l\'origine du titre.',
    'Les premières paraissent dans un magazine pour enfants à partir de 1897. Le recueil complet est publié en 1902, avec des dessins de Kipling lui-même, accompagnés de longues légendes pleines d\'humour.',
    'En France, le livre est traduit dès 1903 par Louis Fabulet et Robert d\'Humières, déjà traducteurs du Livre de la jungle.'
  ],
  avant: {
    resume: 'Il y a très, très longtemps, les animaux n\'avaient pas encore leur forme d\'aujourd\'hui. Le chameau n\'avait pas de bosse, l\'éléphant pas de trompe, le léopard pas de taches. Comment tout cela est-il arrivé ? Kipling a sa réponse, et elle est très sérieuse… ou pas.',
    conseils: [
      'Ces histoires sont faites pour être lues à voix haute : le narrateur parle directement à l\'enfant qui l\'écoute.',
      'Ne saute pas les légendes des dessins : elles font partie de l\'histoire et sont souvent très drôles.',
      'Une histoire par soir suffit : chacune se lit en un quart d\'heure.',
      'Kipling adore les répétitions et les mots inventés : savoure-les comme une chanson.'
    ],
    personnages: [
      { nom: 'L\'Enfant d\'Éléphant', alias: 'le petit éléphant curieux', role: 'Un jeune éléphant d\'une curiosité sans limite, qui pose des questions à tout le monde.', emoji: '🐘' },
      { nom: 'Le Chameau', alias: 'l\'animal qui ne veut pas travailler', role: 'Il vit au milieu du désert et ne répond que « Humph ! » à ceux qui lui demandent de l\'aide.', emoji: '🐫' },
      { nom: 'Le Djinn', alias: 'le Djinn de tous les déserts', role: 'Un esprit puissant chargé de veiller sur les déserts. Il n\'aime pas qu\'on soit paresseux.', emoji: '🌪️' },
      { nom: 'Taffy', alias: 'Taffimai Metallumai, petite fille de l\'âge de pierre', role: 'Une petite fille pleine d\'idées, qui vit avec son père à l\'époque des premiers hommes.', emoji: '👧' },
      { nom: 'Le Chat', alias: 'le Chat qui s\'en va tout seul', role: 'Un animal qui tient à sa liberté plus qu\'à tout. Tous les lieux se valent pour lui.', emoji: '🐈' }
    ],
    glossaire: [
      { mot: 'djinn', def: 'dans les contes arabes, esprit puissant, ni humain ni ange, capable de magie' },
      { mot: 'Limpopo', def: 'grand fleuve du sud de l\'Afrique' },
      { mot: 'tatou', def: 'petit mammifère d\'Amérique dont le dos est couvert d\'une carapace' },
      { mot: 'Parsi', def: 'membre d\'une communauté venue de Perse et installée en Inde depuis des siècles' }
    ]
  },
  pendant: [
    { partie: 'Les animaux transformés', reperes: 'La baleine, le chameau, le rhinocéros, le léopard : comment ont-ils eu leur forme ? Observe comment chaque histoire part d\'une question simple et y répond par une explication farfelue.' },
    { partie: 'L\'Enfant d\'Éléphant et d\'autres', reperes: 'Le petit éléphant, le vieux kangourou, les premiers tatous. Repère les phrases qui reviennent comme des refrains : elles donnent du rythme quand on lit à voix haute.' },
    { partie: 'Taffy et l\'écriture', reperes: 'Deux histoires à l\'âge de pierre, autour d\'une petite fille et de son père. Elles parlent de l\'invention de la première lettre et de l\'alphabet : et si tu essayais d\'inventer ton propre code ?' },
    { partie: 'Le crabe, le chat, le papillon', reperes: 'Les dernières histoires sont un peu plus longues et plus rêveuses. Remarque comment Kipling mélange légendes de nombreux pays et pure invention.' }
  ],
  apres: {
    questions: [
      'Quelle histoire t\'a fait le plus rire ? Quel passage aimerais-tu lire à voix haute à quelqu\'un ?',
      'L\'Enfant d\'Éléphant pose toujours des questions. Est-ce une qualité ou un défaut, d\'après toi ?',
      'À ton tour : invente une « histoire comme ça » pour expliquer pourquoi un animal a sa forme d\'aujourd\'hui.'
    ],
    aime: [
      { id: 'livre-jungle', pourquoi: 'Même auteur, mêmes animaux qui parlent : Mowgli grandit dans la jungle indienne avec Baloo et Bagheera.' },
      { id: 'alice', pourquoi: 'Si tu as aimé les mots farfelus et l\'humour absurde : un monde où rien n\'obéit à la logique.' }
    ],
    pasaime: [
      { id: 'fables-florian', pourquoi: 'Trop farfelu ? Des fables tendres et malicieuses en vers, avec une vraie leçon à la fin.' },
      { id: 'contes-norvegiens', pourquoi: 'Envie de contes plus classiques ? Trolls des montagnes et boucs malins, venus du grand Nord.' }
    ]
  },
  quiz: [
    { q: 'Près de quel grand fleuve l\'Enfant d\'Éléphant se rend-il ?', choix: ['le Limpopo', 'le Nil', 'le Gange', 'le Congo'], ok: 0 },
    { q: 'Quel est le trait de caractère principal de l\'Enfant d\'Éléphant ?', choix: ['la curiosité', 'la paresse', 'la peur', 'la gourmandise'], ok: 0 },
    { q: 'Comment s\'appelle la petite fille de l\'âge de pierre ?', choix: ['Taffy', 'Alice', 'Wendy', 'Joséphine'], ok: 0 }
  ],
  carte: { nom: 'Rudyard Kipling', dates: '1865-1936', fait: 'En 1907, il est le premier écrivain de langue anglaise à recevoir le prix Nobel de littérature.' }
});
