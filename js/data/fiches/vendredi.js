/** Fiche complète : Vendredi ou la Vie sauvage (Michel Tournier). */
LettresBank.fiche('vendredi', {
  auteur: [
    'Michel Tournier naît à Paris en 1924. Il étudie la philosophie, travaille à la radio et dans l\'édition, et ne publie son premier roman qu\'à plus de quarante ans.',
    'Ce premier roman, Vendredi ou les Limbes du Pacifique, paraît en 1967. Il reprend l\'histoire de Robinson Crusoé, le naufragé imaginé par l\'Anglais Daniel Defoe en 1719, mais en change complètement le sens.',
    'Quelques années plus tard, Tournier réécrit le livre pour les jeunes lecteurs : Vendredi ou la Vie sauvage paraît en 1971. Il le voulait plus simple, plus vif et plus joyeux.',
    'Le livre devient un classique des collèges. Tournier aimait rencontrer des classes, répondre aux questions des élèves et parler avec eux de Robinson et de Vendredi.'
  ],
  avant: {
    resume: '1759. Un navire fait naufrage au large du Chili. Seul survivant, Robinson Crusoé échoue sur une île déserte. Pour ne pas perdre la tête, il décide d\'y recréer la vie ordonnée qu\'il menait en Angleterre. Mais un jour, un jeune Indien surgit dans sa vie.',
    conseils: [
      'Le livre est court et se lit vite. Les chapitres alternent action et réflexion : prends le temps de t\'arrêter sur les seconds.',
      'Si tu connais l\'histoire de Robinson Crusoé, compare : Tournier garde le décor mais pose d\'autres questions.',
      'Observe bien la façon dont Robinson organise son île. Demande-toi à chaque fois s\'il a raison, ou s\'il pourrait vivre autrement.',
      'Lis certains passages à voix haute avec un camarade : les échanges entre Robinson et Vendredi sont souvent drôles.'
    ],
    personnages: [
      { nom: 'Robinson Crusoé', alias: 'le naufragé anglais', role: 'Un homme sérieux et travailleur, qui veut tout organiser, tout mesurer et tout ranger.', emoji: '🧭' },
      { nom: 'Tenn', alias: 'le chien du navire', role: 'Un compagnon fidèle, qui retrouve Robinson sur l\'île.', emoji: '🐕' },
      { nom: 'Vendredi', alias: 'un jeune Indien araucan', role: 'Un garçon joyeux et libre, qui ne voit pas du tout le monde comme Robinson.', emoji: '🌴' }
    ],
    glossaire: [
      { mot: 'naufrage', def: 'accident d\'un navire qui coule ou se brise en mer' },
      { mot: 'Araucans', def: 'peuple amérindien du Chili, aussi appelé Mapuche' },
      { mot: 'charte', def: 'texte qui fixe les règles et les lois d\'un lieu ou d\'un groupe' },
      { mot: 'robinsonnade', def: 'récit qui raconte la vie d\'un naufragé sur une île déserte' }
    ]
  },
  pendant: [
    { partie: 'Robinson seul', reperes: 'Le naufrage, puis la vie solitaire sur l\'île. Note tout ce que Robinson construit, invente et décide pour tenir bon.' },
    { partie: 'L\'arrivée de Vendredi', reperes: 'Robinson n\'est plus seul. Observe comment il traite son nouveau compagnon, et comment Vendredi réagit aux règles de l\'île.' },
    { partie: 'Une autre vie', reperes: 'Le livre change de cap. Demande-toi, chapitre après chapitre, qui apprend quoi à qui.' }
  ],
  apres: {
    questions: [
      'Robinson veut tout organiser, Vendredi préfère jouer et rire. Duquel te sens-tu le plus proche ?',
      'Qui est vraiment « sauvage » dans ce livre ? Ton avis a-t-il changé au fil de la lecture ?',
      'Si tu vivais sur une île déserte, quelles règles garderais-tu, et lesquelles abandonnerais-tu ?'
    ],
    aime: [
      { id: 'robinson-suisse', pourquoi: 'Une autre robinsonnade : toute une famille fait naufrage et apprend à vivre sur une île inconnue.' },
      { id: 'ile-mysterieuse', pourquoi: 'Des naufragés recréent tout, de l\'outil au moulin, grâce aux sciences et à leur ingéniosité.' }
    ],
    pasaime: [
      { id: 'kensuke', pourquoi: 'Trop de réflexion ? Un garçon échoué sur une île y rencontre un vieil homme, dans une histoire pleine d\'émotion.' },
      { id: 'deux-ans-vacances', pourquoi: 'Envie d\'une bande ? Quinze garçons naufragés doivent s\'organiser seuls, sans aucun adulte.' }
    ]
  },
  quiz: [
    { q: 'Quel nom Robinson donne-t-il à son île ?', choix: ['Speranza', 'Lilliput', 'Tortuga', 'Bella Isla'], ok: 0 },
    { q: 'Pourquoi Robinson appelle-t-il son compagnon Vendredi ?', choix: ['il l\'a rencontré un vendredi', 'c\'est son vrai nom', 'c\'est le nom d\'un dieu', 'il aime le poisson'], ok: 0 },
    { q: 'Comment s\'appelle le chien de Robinson ?', choix: ['Tenn', 'Capi', 'Médor', 'Rex'], ok: 0 }
  ],
  carte: { nom: 'Michel Tournier', dates: '1924-2016', fait: 'Prix Goncourt en 1970 pour Le Roi des Aulnes, il est ensuite devenu membre de l\'académie Goncourt, qui décerne ce prix.' }
});
