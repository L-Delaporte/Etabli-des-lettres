/** Fiche complète : Lettres du Père Noël (J. R. R. Tolkien). */
LettresBank.fiche('lettres-pere-noel', {
  auteur: [
    'Avant d\'être célèbre pour ses hobbits, J. R. R. Tolkien est un professeur anglais et un papa. Il a quatre enfants : John, Michael, Christopher et Priscilla.',
    'En 1920, John a trois ans. Cet hiver-là, une lettre arrive du pôle Nord, signée du Père Noël ! D\'autres suivent presque chaque année, jusqu\'en 1943.',
    'Les enveloppes portent de drôles de timbres du pôle Nord, et les lettres sont accompagnées de dessins pleins de couleurs.',
    'En 1976, la famille Tolkien réunit ces lettres dans un livre. Depuis, des enfants de nombreux pays les lisent à leur tour.'
  ],
  avant: {
    resume: 'Au pôle Nord, préparer Noël n\'est pas de tout repos. Le Père Noël écrit aux enfants Tolkien pour leur raconter son année. Il faut dire que son assistant, l\'Ours polaire, est très gentil… mais terriblement maladroit.',
    conseils: [
      'Lis une lettre par soir en décembre, comme un calendrier de l\'Avent.',
      'Prends le temps de regarder les dessins : ils racontent une partie de l\'histoire.',
      'Guette les petits mots ajoutés par l\'Ours polaire. Il adore se défendre quand on parle de ses bêtises !',
      'Les dernières lettres sont un peu plus sérieuses. Tu peux les lire avec un adulte.'
    ],
    personnages: [
      { nom: 'Le Père Noël', alias: 'c\'est lui qui écrit les lettres', role: 'Très âgé et très occupé, il prend toujours le temps de donner de ses nouvelles.', emoji: '🎅' },
      { nom: 'L\'Ours polaire', alias: 'l\'assistant du Père Noël', role: 'Il veut toujours aider, mais il provoque souvent de belles catastrophes.', emoji: '🐻‍❄️' },
      { nom: 'John, Michael, Christopher, Priscilla', alias: 'les enfants Tolkien', role: 'Ce sont eux qui reçoivent les lettres. Ils grandissent au fil des années.', emoji: '💌' }
    ],
    glossaire: [
      { mot: 'aurore boréale', def: 'grande lumière colorée qui danse dans le ciel, la nuit, près du pôle Nord' },
      { mot: 'elfe', def: 'petit être magique des légendes du nord de l\'Europe' },
      { mot: 'post-scriptum', def: 'petit message ajouté à la fin d\'une lettre, après la signature (on écrit P.-S.)' }
    ]
  },
  pendant: [
    { partie: 'Les premières lettres', reperes: 'Elles sont courtes, car John est encore petit. Observe les dessins et la façon dont le Père Noël décrit sa vie au pôle Nord.' },
    { partie: 'Les lettres du milieu', reperes: 'L\'Ours polaire prend de plus en plus de place. Compare sa version des événements avec celle du Père Noël : sont-ils toujours d\'accord ?' },
    { partie: 'Les dernières lettres', reperes: 'Les aînés ont grandi et les lettres s\'adressent à Priscilla. Remarque comment le ton change peu à peu.' }
  ],
  apres: {
    questions: [
      'Quelle bêtise de l\'Ours polaire t\'a fait le plus rire ?',
      'Que répondrais-tu au Père Noël ? Écris-lui une lettre à ton tour.',
      'Préfères-tu une histoire racontée par des lettres ou une histoire ordinaire ? Pourquoi ?'
    ],
    aime: [
      { id: 'roverandom', pourquoi: 'Un conte que Tolkien a inventé pour ses enfants, avec un petit chien qui voyage jusqu\'à la Lune.' },
      { id: 'moumine-hiver', pourquoi: 'Encore de la neige et de drôles de créatures, dans la vallée de Moumine.' }
    ],
    pasaime: [
      { id: 'magicien-oz', pourquoi: 'Tu préfères une seule grande histoire ? Suis Dorothy et ses amis sur la route du pays d\'Oz.' },
      { id: 'chantefables', pourquoi: 'Trop de texte ? Voici de petits poèmes drôles sur les animaux et les fleurs.' }
    ]
  },
  quiz: [
    { q: 'Qui est l\'assistant très maladroit du Père Noël ?', choix: ['l\'Ours polaire', 'un pingouin', 'un renne', 'un phoque'], ok: 0 },
    { q: 'Quel est le rôle de l\'elfe Ilbereth auprès du Père Noël ?', choix: ['secrétaire', 'cuisinier', 'facteur', 'jardinier'], ok: 0 },
    { q: 'Qui sont Paksu et Valkotukka ?', choix: ['les neveux de l\'Ours polaire', 'deux rennes', 'les enfants de Tolkien', 'deux bonshommes de neige'], ok: 0 }
  ],
  carte: { nom: 'J. R. R. Tolkien', dates: '1892-1973', fait: 'Il aimait aussi dessiner : enfant, il avait déjà une préférence pour les paysages et les arbres.' }
});
