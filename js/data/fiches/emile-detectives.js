/** Fiche complète : Émile et les Détectives (Erich Kästner). */
LettresBank.fiche('emile-detectives', {
  auteur: [
    'Erich Kästner naît à Dresde, en Allemagne, en 1899. Il est très proche de sa mère, qui devient coiffeuse… comme la mère d\'Émile. Après ses études, il s\'installe à Berlin, où il est journaliste et poète.',
    'Émile et les Détectives, paru en 1929, est son premier roman pour la jeunesse. Il y montre le Berlin de son époque : les tramways, les rues animées, les enfants qui se déplacent librement dans la ville.',
    'Le livre, illustré par Walter Trier, connaît un succès immédiat. Il est adapté au cinéma dès 1931 et traduit dans de très nombreuses langues.',
    'Dans la préface, Kästner raconte avec humour qu\'il voulait écrire une histoire dans les mers du Sud, avant qu\'un serveur lui conseille plutôt de parler de ce qu\'il connaissait.'
  ],
  avant: {
    resume: 'Émile Tischbein vit dans une petite ville avec sa mère, qui est coiffeuse. Pour les vacances, il part seul en train à Berlin, chez sa grand-mère. Dans sa veste, il emporte une somme d\'argent soigneusement épinglée. Le voyage est long, et ses voisins de compartiment sont bien curieux…',
    conseils: [
      'Ne saute pas la préface ni les petits portraits du début : l\'auteur y présente les personnages et les lieux, et ils comptent pour la suite.',
      'Le livre se lit vite : des chapitres courts et beaucoup de dialogues.',
      'L\'histoire se passe en 1929 : pas de téléphone portable ! Remarque comment les enfants se débrouillent pour communiquer.',
      'Lis certains passages à voix haute avec quelqu\'un : les répliques de la bande sont très drôles.'
    ],
    personnages: [
      { nom: 'Émile Tischbein', alias: 'le héros, un garçon de province', role: 'Un bon élève sérieux, qui aime beaucoup sa mère et ne veut surtout pas la décevoir.', emoji: '👦' },
      { nom: 'Madame Tischbein', alias: 'la mère d\'Émile', role: 'Coiffeuse, elle travaille dur pour élever seule son fils. Elle lui fait toute confiance.', emoji: '💇' },
      { nom: 'La grand-mère', alias: 'celle qui attend Émile à Berlin', role: 'Une grand-mère pleine d\'esprit, qui vit à Berlin avec la tante et la cousine d\'Émile.', emoji: '👵' },
      { nom: 'Pony Hütchen', alias: 'la cousine d\'Émile', role: 'Une petite Berlinoise dégourdie qui file partout sur son vélo.', emoji: '🚲' },
      { nom: 'Gustave', alias: 'le garçon au klaxon', role: 'Un garçon de Berlin plein d\'énergie, qui ne se sépare jamais de son klaxon.', emoji: '📯' }
    ],
    glossaire: [
      { mot: 'mark', def: 'la monnaie de l\'Allemagne à cette époque' },
      { mot: 'compartiment', def: 'petite pièce fermée d\'un wagon de train, où les voyageurs sont assis face à face' },
      { mot: 'filature', def: 'action de suivre quelqu\'un discrètement pour savoir où il va' },
      { mot: 'mot de passe', def: 'mot secret qui permet aux membres d\'un groupe de se reconnaître' }
    ]
  },
  pendant: [
    { partie: 'Avant le récit', reperes: 'L\'auteur raconte d\'abord comment il a eu l\'idée du livre, puis présente les personnages et les lieux en petits tableaux. Lis-les bien : tu les reconnaîtras ensuite.' },
    { partie: 'Le départ et le train', reperes: 'Émile se prépare, quitte sa mère et monte dans le train. Observe ce qu\'il ressent : la fierté de voyager seul, mais aussi un peu d\'inquiétude. Et regarde bien les autres voyageurs.' },
    { partie: 'Berlin', reperes: 'Émile découvre la grande ville, bruyante et pleine de monde. Observe comment une bande se forme et s\'organise : qui a quelle idée, qui fait quel travail.' }
  ],
  apres: {
    questions: [
      'À la place d\'Émile, qu\'aurais-tu fait dans le train ? Et en arrivant à Berlin ?',
      'Quel membre de la bande aimerais-tu être, et pourquoi ?',
      'Le livre montre des enfants qui agissent ensemble. As-tu déjà vécu un moment où l\'entraide a tout changé ?'
    ],
    aime: [
      { id: 'garcons-rue-paul', pourquoi: 'Une autre bande d\'enfants dans une grande ville, à Budapest, unie par l\'amitié et le sens de l\'honneur.' },
      { id: 'deux-lotte', pourquoi: 'Même auteur, même humour : deux fillettes identiques montent un plan audacieux.' }
    ],
    pasaime: [
      { id: 'ronya', pourquoi: 'Trop de ville et de bruit ? Une aventure en pleine forêt, avec une héroïne libre et courageuse.' },
      { id: 'fifi-brindacier', pourquoi: 'Envie de plus de fantaisie ? La petite fille la plus forte du monde fait tout ce qu\'elle veut.' }
    ]
  },
  quiz: [
    { q: 'Quelle somme Émile emporte-t-il dans sa veste ?', choix: ['cent quarante marks', 'soixante marks', 'deux cents marks', 'mille marks'], ok: 0 },
    { q: 'Quel chapeau porte l\'homme qu\'Émile poursuit dans Berlin ?', choix: ['un chapeau melon', 'un haut-de-forme', 'une casquette', 'un béret'], ok: 0 },
    { q: 'Quelle bêtise Émile a-t-il faite à la statue de sa petite ville ?', choix: ['il lui a peint une moustache', 'il lui a volé son épée', 'il lui a cassé un bras', 'il l\'a fait basculer'], ok: 0 }
  ],
  carte: { nom: 'Erich Kästner', dates: '1899-1974', fait: 'En 1960, il reçoit le prix Hans Christian Andersen, la plus haute récompense pour un auteur de livres pour la jeunesse.' }
});
