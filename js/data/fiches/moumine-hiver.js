/** Fiche complète : Un hiver dans la vallée de Moumine (Tove Jansson). */
LettresBank.fiche('moumine-hiver', {
  auteur: [
    'Tove Jansson est une artiste finlandaise qui écrit en suédois. Elle est à la fois peintre, dessinatrice et romancière.',
    'Au milieu des années 1950, ses Moumines deviennent célèbres. Pourtant, elle traverse une période où écrire est très difficile. Elle a raconté que l\'hiver de Moumine ressemblait au monde étranger que la célébrité lui faisait découvrir.',
    'C\'est sa compagne, l\'artiste Tuulikki Pietilä, qui l\'aide à retrouver le chemin de l\'écriture. Tove s\'inspire d\'elle pour créer un nouveau personnage : la sage Tou-ticki.',
    'Le livre paraît en 1957. Il est plus calme et plus rêveur que les premières aventures des Moumines.'
  ],
  avant: {
    resume: 'De novembre à avril, les Moumines dorment bien au chaud. Mais cette année, Moumine ouvre les yeux et ne se rendort pas. Toute la maison est silencieuse. Dehors, le sol est couvert d\'une poudre blanche et froide qu\'il n\'a jamais vue. Que fait le monde pendant qu\'on dort ?',
    conseils: [
      'Tu peux lire ce livre sans connaître les autres aventures des Moumines.',
      'L\'histoire avance doucement, au rythme de l\'hiver. Un chapitre par soir, sous une couverture, c\'est parfait.',
      'Moumine se sent parfois seul ou grognon. C\'est normal : il apprend à connaître un monde nouveau.',
      'Les noms changent selon les traductions : ton livre dit peut-être « Moomin » et non « Moumine ».'
    ],
    personnages: [
      { nom: 'Moumine', alias: 'un jeune troll, le héros', role: 'Réveillé trop tôt, il doit se débrouiller sans ses parents, qui dorment encore.', emoji: '❄️' },
      { nom: 'Tou-ticki', alias: 'aussi écrit « Too-Ticky »', role: 'Calme et pratique, elle connaît bien l\'hiver. Elle laisse Moumine chercher ses propres réponses.', emoji: '🕯️' },
      { nom: 'La petite Mu', alias: 'aussi appelée « Little My »', role: 'Minuscule et sans peur, elle trouve tout de suite comment s\'amuser dans la neige.', emoji: '🛷' },
      { nom: 'Maman Moumine', alias: 'la mère de Moumine', role: 'Elle s\'occupe d\'habitude de toute la maison. Mais en hiver, elle dort profondément.', emoji: '💤' }
    ],
    glossaire: [
      { mot: 'hiberner', def: 'passer l\'hiver à dormir, comme le hérisson ou la marmotte' },
      { mot: 'troll', def: 'créature des légendes du Nord ; ici, un être doux et gentil' },
      { mot: 'nuit polaire', def: 'période où, très au nord, le soleil ne se lève pas de la journée' }
    ]
  },
  pendant: [
    { partie: 'Le réveil', reperes: 'Moumine découvre la neige et le silence. Observe les mots choisis pour décrire des choses que toi, tu connais déjà.' },
    { partie: 'Le cœur de l\'hiver', reperes: 'La vallée n\'est pas si vide. Remarque comment chaque habitant vit l\'hiver à sa façon, et comment Moumine se comporte avec ses invités.' },
    { partie: 'Les derniers chapitres', reperes: 'Sois attentif à la lumière, aux bruits et aux odeurs. Compare le Moumine d\'aujourd\'hui avec celui du début.' }
  ],
  apres: {
    questions: [
      'T\'es-tu déjà senti perdu dans un endroit nouveau ? Qu\'est-ce qui t\'a aidé ?',
      'Tou-ticki donne peu de conseils à Moumine. Est-ce une bonne façon d\'aider quelqu\'un ?',
      'Si tu pouvais rester éveillé pendant que tout le monde dort, que ferais-tu ?'
    ],
    aime: [
      { id: 'moumines', pourquoi: 'Retrouve la vallée au printemps et en été, avec toute la famille bien réveillée.' },
      { id: 'contes-topelius', pourquoi: 'D\'autres histoires venues de Finlande, où la nature du Nord tient une grande place.' }
    ],
    pasaime: [
      { id: 'lettres-pere-noel', pourquoi: 'Trop calme ? Voici un hiver très agité, avec un ours polaire qui enchaîne les bêtises.' },
      { id: 'vacances-nicolas', pourquoi: 'Trop de neige ? Direction la plage, avec une bande de copains qui ne tient pas en place.' }
    ]
  },
  quiz: [
    { q: 'Où Tou-ticki s\'est-elle installée pour passer l\'hiver ?', choix: ['dans la cabine de bain', 'dans la cave de la maison', 'dans le grenier', 'dans une grotte'], ok: 0 },
    { q: 'Quel objet de la maison sert de luge ?', choix: ['un plateau en argent', 'un tiroir', 'une porte', 'un tapis'], ok: 0 },
    { q: 'Que font les habitants de la vallée pour fêter le retour du soleil ?', choix: ['un grand feu de joie', 'un banquet de crêpes', 'une course de luge', 'une danse sur la glace'], ok: 0 }
  ],
  carte: { nom: 'Tove Jansson', dates: '1914-2001', fait: 'Elle a aussi illustré des éditions suédoises d\'Alice au pays des merveilles, de La Chasse au Snark et du Hobbit.' }
});
