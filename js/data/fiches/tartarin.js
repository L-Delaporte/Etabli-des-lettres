/** Fiche complète : Tartarin de Tarascon (Alphonse Daudet). */
LettresBank.fiche('tartarin', {
  auteur: [
    'Alphonse Daudet naît à Nîmes en 1840. Il connaît bien les gens du Midi, leur soleil, leur accent et leur goût pour les belles histoires. Il monte à Paris tout jeune pour devenir écrivain.',
    'Pendant l\'hiver 1861-1862, il part se reposer en Algérie avec son cousin Henri Reynaud. Ce cousin rêve de chasse et de grands espaces : Daudet s\'en souviendra pour inventer son héros.',
    'Le récit paraît d\'abord par épisodes dans des journaux, à partir de 1869. Le héros s\'appelle alors Barbarin de Tarascon. Daudet lui donne ensuite le nom de Tartarin, et le livre paraît en 1872.',
    'Les Tarasconnais sont d\'abord vexés de se voir ainsi moqués. Puis le livre devient un grand succès, et Daudet raconte encore deux fois les exploits de son héros, dans Tartarin sur les Alpes puis dans Port-Tarascon.'
  ],
  avant: {
    resume: 'À Tarascon, petite ville de Provence, Tartarin est admiré de tous. Sa maison est pleine d\'armes venues du monde entier et sa tête, pleine d\'aventures… qu\'il n\'a jamais vécues. Un jour, toute la ville attend qu\'il tienne enfin parole.',
    conseils: [
      'Le narrateur se moque gentiment de son héros : cherche les clins d\'œil qu\'il te fait derrière le dos de Tartarin.',
      'Le livre est court et découpé en trois « épisodes ». Chaque chapitre se lit comme une petite scène de comédie.',
      'Lis quelques passages à voix haute avec l\'accent du Midi : les dialogues prennent tout leur sel.',
      'Garde en tête Don Quichotte : Daudet dit lui-même que son héros a en lui un Don Quichotte et un Sancho Pança.'
    ],
    personnages: [
      { nom: 'Tartarin', alias: 'le héros de Tarascon', role: 'Un bon bourgeois rêveur et vantard, qui lit des récits d\'aventures et se voit déjà en grand explorateur.', emoji: '🦁' },
      { nom: 'Bézuquet', alias: 'le pharmacien', role: 'Le pharmacien de Tarascon, un des fidèles amis de Tartarin.', emoji: '💊' },
      { nom: 'Le commandant Bravida', alias: 'un ancien militaire', role: 'Un Tarasconnais très sérieux, que toute la ville respecte et écoute.', emoji: '🎖️' },
      { nom: 'Costecalde', alias: 'l\'armurier', role: 'Le rival jaloux, qui aimerait bien voir la gloire de Tartarin pâlir un peu.', emoji: '🔧' }
    ],
    glossaire: [
      { mot: 'vantard', def: 'personne qui se vante d\'exploits exagérés ou imaginaires' },
      { mot: 'le Midi', def: 'le sud de la France, autour de la Méditerranée' },
      { mot: 'baobab', def: 'arbre d\'Afrique au tronc énorme, qui peut vivre des centaines d\'années' },
      { mot: 'ménagerie', def: 'collection d\'animaux sauvages que l\'on montre au public, souvent de ville en ville' },
      { mot: 'chéchia', def: 'bonnet rouge en forme de cylindre, porté en Afrique du Nord' }
    ]
  },
  pendant: [
    { partie: 'Premier épisode : à Tarascon', reperes: 'On découvre la ville, ses habitants et la maison de Tartarin. Observe les petites manies des Tarasconnais : chasseurs sans gibier, chanteurs de romances, amateurs de récits. Qui croit vraiment Tartarin ?' },
    { partie: 'Deuxième épisode : chez les Teurs', reperes: 'Tartarin découvre l\'Algérie. Compare ce qu\'il imaginait depuis son jardin de Tarascon et ce qu\'il voit vraiment autour de lui. Note les moments où il refuse de voir la réalité.' },
    { partie: 'Troisième épisode : chez les lions', reperes: 'L\'aventure tant rêvée se rapproche. Garde l\'œil sur le narrateur : il s\'amuse de Tartarin, mais il l\'aime bien aussi. Le trouves-tu méchant ou tendre avec lui ?' }
  ],
  apres: {
    questions: [
      'Tartarin a deux voix en lui, une qui veut partir et une qui veut rester au chaud. Te reconnais-tu parfois dans ce combat ?',
      'Les Tarasconnais croient-ils vraiment à ses histoires, ou font-ils semblant ? Pourquoi, d\'après toi ?',
      'As-tu fini par trouver Tartarin ridicule, attachant, ou les deux à la fois ?'
    ],
    aime: [
      { id: 'munchhausen', pourquoi: 'Un autre champion des histoires incroyables : le baron raconte des exploits plus fous les uns que les autres.' },
      { id: 'don-quichotte', pourquoi: 'Le modèle de Tartarin : un rêveur qui a trop lu de romans d\'aventures et part en chercher pour de vrai.' }
    ],
    pasaime: [
      { id: 'lettres-moulin', pourquoi: 'Trop de moqueries ? Le même Daudet, plus tendre, raconte la Provence en courtes histoires.' },
      { id: 'cinq-semaines', pourquoi: 'Envie d\'un vrai voyage en Afrique ? Trois explorateurs la survolent en ballon, d\'aventure en aventure.' }
    ]
  },
  quiz: [
    { q: 'Dans quelle ville vit Tartarin ?', choix: ['Tarascon', 'Nîmes', 'Marseille', 'Arles'], ok: 0 },
    { q: 'Sur quoi tirent les chasseurs de Tarascon, faute de gibier ?', choix: ['sur leurs casquettes', 'sur des bouteilles', 'sur des pommes', 'sur des cibles en bois'], ok: 0 },
    { q: 'Quel arbre exotique pousse dans le jardin de Tartarin ?', choix: ['un baobab', 'un palmier', 'un bananier', 'un cocotier'], ok: 0 }
  ],
  carte: { nom: 'Alphonse Daudet', dates: '1840-1897', fait: 'Né à Nîmes, il a raconté la Provence avec tendresse dans les Lettres de mon moulin et suivi Tartarin jusque dans les Alpes.' }
});
