/** Fiche complète : Les Plus Belles Légendes de l'Antiquité (Gustav Schwab). */
LettresBank.fiche('legendes-schwab', {
  auteur: [
    'Gustav Schwab naît en 1792 à Stuttgart, dans le sud de l\'Allemagne, une région qu\'on appelle la Souabe. Pasteur, professeur et poète, il fait partie d\'un groupe d\'écrivains de sa région avec son ami Ludwig Uhland.',
    'Il connaît très bien le grec et le latin. Entre 1838 et 1840, il publie trois volumes de légendes tirées d\'Homère, d\'Ovide et d\'autres auteurs anciens, réécrites en prose claire pour les jeunes lecteurs.',
    'Il range les récits dans un ordre presque chronologique : des premiers temps du monde jusqu\'à la guerre de Troie et au retour d\'Ulysse. Le livre devient un classique en Allemagne, réédité sans cesse depuis près de deux siècles.',
    'Schwab est aussi un éditeur attentif : avec Uhland, il fait paraître en 1826 le premier recueil des poèmes de Friedrich Hölderlin, un grand poète allemand alors presque oublié.'
  ],
  avant: {
    resume: 'Au commencement, la terre est encore vide d\'hommes. Le titan Prométhée façonne avec de l\'argile des êtres à l\'image des dieux. Mais les humains sont faibles et les dieux de l\'Olympe exigeants : une longue suite d\'aventures commence.',
    conseils: [
      'C\'est un gros livre : ne le lis pas d\'une traite. Choisis un héros, Persée, Héraclès ou Thésée, et lis ses aventures.',
      'Les noms sont nombreux. Garde un petit carnet ou un arbre généalogique des dieux et des héros à côté de toi.',
      'Quelques légendes sont sombres, comme dans les tragédies grecques. Commence plutôt par les héros voyageurs.',
      'Une édition qui choisit les plus beaux récits est parfaite pour un premier contact ; tu liras le reste ensuite.'
    ],
    personnages: [
      { nom: 'Prométhée', alias: 'le titan ami des hommes', role: 'Il façonne les premiers humains et veut à tout prix les aider à vivre mieux.', emoji: '🔥' },
      { nom: 'Zeus', alias: 'le roi des dieux de l\'Olympe', role: 'Maître du ciel et de la foudre, il exige que les hommes respectent les dieux.', emoji: '⚡' },
      { nom: 'Athéna', alias: 'la déesse de la sagesse', role: 'Elle admire l\'œuvre de Prométhée et donne aux premiers hommes le souffle de l\'esprit.', emoji: '🦉' },
      { nom: 'Deucalion', alias: 'le fils de Prométhée', role: 'Un homme juste qui vit avec sa femme Pyrrha, aussi droite et pieuse que lui.', emoji: '🛶' },
      { nom: 'Phaéton', alias: 'le fils d\'Hélios, le dieu du Soleil', role: 'Un jeune homme fier qui veut prouver à tous qui est son père.', emoji: '☀️' }
    ],
    glossaire: [
      { mot: 'titan', def: 'dans la mythologie grecque, géant de la génération des dieux plus anciens que ceux de l\'Olympe' },
      { mot: 'Olympe', def: 'montagne de Grèce où, selon les légendes, habitent Zeus et les grands dieux' },
      { mot: 'oracle', def: 'réponse d\'un dieu à une question, ou lieu où l\'on va la demander' },
      { mot: 'nymphe', def: 'divinité de la nature, liée à une source, un arbre, une montagne ou la mer' },
      { mot: 'légende', def: 'récit très ancien, transmis de génération en génération, où l\'histoire se mêle au merveilleux' }
    ]
  },
  pendant: [
    { partie: 'Les premiers temps', reperes: 'Prométhée, le déluge, Phaéton, Europe, Cadmos. Ces récits expliquent l\'origine des hommes, des villes et de certains phénomènes. Note ce que chaque légende cherche à expliquer.' },
    { partie: 'Les grands héros', reperes: 'Persée, Dédale, les Argonautes, Héraclès, Thésée. Chaque héros a ses épreuves et ses alliés. Compare-les : force, ruse, intelligence ou bonté ?' },
    { partie: 'La guerre de Troie', reperes: 'Le grand cycle troyen : la querelle des déesses, les héros des deux camps et le long siège de la ville. Observe comment les dieux prennent parti pour un camp ou pour l\'autre.' },
    { partie: 'Le retour d\'Ulysse', reperes: 'Le long voyage d\'Ulysse vers son île d\'Ithaque. Repère ses ruses : c\'est son intelligence, plus que sa force, qui fait de lui un héros.' }
  ],
  apres: {
    questions: [
      'Quelle légende de ce livre t\'a le plus marqué, et pourquoi ?',
      'Les dieux grecs se fâchent, se disputent et ont leurs préférés. Que penses-tu de ces dieux si humains ?',
      'Beaucoup de mots français viennent de ces légendes : un travail d\'Hercule, une boîte de Pandore. Lesquels connais-tu ?'
    ],
    aime: [
      { id: 'edda', pourquoi: 'Une autre mythologie complète, celle des Vikings : Odin, Thor et la création du monde.' },
      { id: 'odyssee', pourquoi: 'Le retour d\'Ulysse t\'a plu ? Lis le grand poème d\'Homère, d\'où vient toute cette aventure.' }
    ],
    pasaime: [
      { id: 'coeur-froid', pourquoi: 'Trop long ? Un conte allemand de Wilhelm Hauff, autre écrivain de Stuttgart à la même époque.' },
      { id: 'heros-kingsley', pourquoi: 'Trop de noms ? Kingsley ne raconte que trois héros, Persée, Jason et Thésée, en prenant son temps.' }
    ]
  },
  quiz: [
    { q: 'Quel cadeau Prométhée fait-il aux hommes ?', choix: ['le feu', 'la roue', 'l\'écriture', 'la monnaie'], ok: 0 },
    { q: 'Après le déluge, que Deucalion et Pyrrha jettent-ils derrière eux pour faire naître de nouveaux hommes ?', choix: ['des pierres', 'des graines', 'des coquillages', 'des plumes'], ok: 0 },
    { q: 'Quel char Phaéton veut-il conduire ?', choix: ['le char du Soleil', 'le char de la Lune', 'le char de Zeus', 'le char d\'Arès'], ok: 0 }
  ],
  carte: { nom: 'Gustav Schwab', dates: '1792-1850', fait: 'Poète souabe, il a aussi écrit des ballades restées célèbres, comme Le Cavalier et le lac de Constance.' }
});
