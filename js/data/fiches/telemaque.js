/** Fiche complète : Les Aventures de Télémaque (Fénelon). */
LettresBank.fiche('telemaque', {
  auteur: [
    'François de Salignac de La Mothe-Fénelon naît en 1651 au château de Fénelon, en Périgord. Devenu prêtre, il se fait remarquer par sa douceur et son talent pour enseigner. Il écrit un traité sur l\'éducation des filles, très moderne pour son temps.',
    'En 1689, Louis XIV le choisit comme précepteur de son petit-fils, le duc de Bourgogne, un enfant très doué mais coléreux. Pour lui, Fénelon écrit des fables, des dialogues et surtout ce long récit : il veut apprendre au futur roi à gouverner avec justice et à aimer la paix.',
    'Le livre paraît en 1699, sans l\'accord de son auteur. Fénelon, devenu archevêque de Cambrai, est alors en disgrâce. Le roi croit voir dans certains passages une critique de son règne, et le livre déplaît fortement à la cour.',
    'Le public, lui, se passionne pour ces aventures. Le Télémaque devient l\'un des livres les plus lus du XVIIIe siècle, traduit dans toute l\'Europe. Pendant longtemps, les élèves s\'en servent pour apprendre le français.'
  ],
  avant: {
    resume: 'Télémaque, le fils d\'Ulysse, cherche son père qui n\'est pas rentré de la guerre de Troie. Avec son vieux guide Mentor, il fait naufrage sur l\'île de la nymphe Calypso. Elle l\'accueille et lui demande de raconter ses aventures.',
    conseils: [
      'Le livre est découpé en « livres », comme une épopée. Lis-en un ou deux à la fois, sans te presser.',
      'Au début, Télémaque raconte lui-même ce qu\'il a vécu avant d\'arriver chez Calypso. Garde en tête qu\'il s\'agit d\'un retour en arrière.',
      'Mentor fait souvent de longs discours sur l\'art de bien gouverner. Tu peux les lire plus vite pour suivre les aventures, puis y revenir.',
      'Si tu connais un peu l\'Odyssée, tu reconnaîtras beaucoup de lieux et de héros. Sinon, aide-toi d\'une carte de la Méditerranée.'
    ],
    personnages: [
      { nom: 'Télémaque', alias: 'le fils d\'Ulysse', role: 'Un jeune prince courageux mais impulsif, qui doit apprendre à se maîtriser.', emoji: '🧑' },
      { nom: 'Mentor', alias: 'le sage Mentor, son guide', role: 'Un vieil ami d\'Ulysse qui accompagne Télémaque et le conseille à chaque épreuve.', emoji: '🧓' },
      { nom: 'Calypso', alias: 'la nymphe de l\'île', role: 'Une déesse qui règne sur une île merveilleuse. Elle a accueilli Ulysse autrefois et n\'a pas oublié son départ.', emoji: '🏝️' },
      { nom: 'Ulysse', alias: 'le père absent', role: 'Le roi d\'Ithaque, héros de la guerre de Troie. Il n\'apparaît pas, mais tout le voyage se fait pour lui.', emoji: '⛵' }
    ],
    glossaire: [
      { mot: 'nymphe', def: 'dans la mythologie, divinité féminine qui vit dans la nature : îles, sources, forêts' },
      { mot: 'précepteur', def: 'maître chargé d\'éduquer un enfant à domicile' },
      { mot: 'Ithaque', def: 'petite île grecque dont Ulysse est le roi' },
      { mot: 'mentor', def: 'aujourd\'hui, guide expérimenté qui conseille un plus jeune ; le mot vient de ce personnage' }
    ]
  },
  pendant: [
    { partie: 'Le récit chez Calypso', reperes: 'Télémaque raconte ses premières aventures à Calypso : naufrages, Sicile, Égypte, Phénicie. Note ce que chaque pays lui apprend sur la bonne ou la mauvaise façon de régner.' },
    { partie: 'Le départ de l\'île', reperes: 'L\'île de Calypso est belle, mais Télémaque a un but. Observe ce qui le retient et ce qui le pousse à partir. Quel rôle joue Mentor dans ses choix ?' },
    { partie: 'Salente et les épreuves', reperes: 'Télémaque et Mentor arrivent dans une ville nouvelle. Mentor y donne des conseils pour rendre le royaume plus juste. Compare cette ville avec celles que tu as déjà vues dans le livre.' }
  ],
  apres: {
    questions: [
      'Mentor donne beaucoup de conseils. Lequel te paraît le plus utile, aujourd\'hui encore ?',
      'Télémaque fait des erreurs et apprend de ses épreuves. Laquelle t\'a le plus marqué, et pourquoi ?',
      'Si tu devais imaginer un pays idéal, à quoi ressemblerait-il ?'
    ],
    passage: { texte: 'Calypso ne pouvait se consoler du départ d\'Ulysse.', sens: 'La première phrase du livre. Elle relie le récit à l\'Odyssée : Ulysse est déjà passé par l\'île de Calypso, et l\'histoire de son fils commence là.' },
    aime: [
      { id: 'argonautiques', pourquoi: 'Un autre grand voyage mythologique en Méditerranée : Jason et ses compagnons partent chercher la Toison d\'or.' },
      { id: 'zadig', pourquoi: 'Un jeune homme sage voyage de pays en pays et découvre la justice et l\'injustice des hommes, avec l\'ironie de Voltaire.' }
    ],
    pasaime: [
      { id: 'metamorphoses', pourquoi: 'Trop de leçons ? Des mythes courts et surprenants, où dieux et héros changent de forme.' },
      { id: 'trois-mousquetaires', pourquoi: 'Trop sage ? Des duels, des chevauchées et une amitié à toute épreuve.' }
    ]
  },
  quiz: [
    { q: 'Sur l\'île, de quelle nymphe au service de Calypso Télémaque tombe-t-il amoureux ?', choix: ['Eucharis', 'Galatée', 'Daphné', 'Écho'], ok: 0 },
    { q: 'Dans quel pays Télémaque, devenu esclave, doit-il garder des troupeaux ?', choix: ['en Égypte', 'en Crète', 'en Sicile', 'en Phénicie'], ok: 0 },
    { q: 'En Crète, que propose-t-on à Télémaque après ses victoires aux jeux ?', choix: ['de devenir roi', 'd\'épouser une princesse', 'de commander la flotte', 'de devenir prêtre'], ok: 0 }
  ],
  carte: { nom: 'Fénelon', dates: '1651-1715', fait: 'Précepteur du petit-fils de Louis XIV, il a écrit Télémaque pour apprendre à son élève à devenir un roi juste et pacifique.' }
});
