/** Fiche complète : Yvain ou le Chevalier au lion (Chrétien de Troyes). */
LettresBank.fiche('yvain', {
  auteur: [
    'Chrétien de Troyes est un poète du XIIe siècle. On sait très peu de choses de sa vie, sinon qu\'il a fréquenté la cour des comtes de Champagne, à Troyes, l\'une des plus brillantes de son temps.',
    'Il écrit Yvain vers 1177-1181, en même temps que Lancelot ou le Chevalier de la charrette. Les deux romans se répondent : dans Yvain, on apprend que Gauvain est absent parce qu\'il est parti délivrer la reine, enlevée dans l\'autre livre.',
    'Comme tous ses romans, Yvain est écrit en vers de huit syllabes, qui riment deux par deux. Il était lu à voix haute devant les seigneurs et les dames de la cour.',
    'Chrétien reprend des légendes venues des Bretons, autour du roi Arthur. Le lion fidèle d\'Yvain a tant plu qu\'il est devenu l\'un des animaux les plus célèbres de la littérature du Moyen Âge.'
  ],
  avant: {
    resume: 'À la cour du roi Arthur, un jour de fête, le chevalier Calogrenant raconte une aventure qui a mal tourné pour lui : dans la forêt de Brocéliande, une fontaine merveilleuse déclenche une tempête quand on verse de l\'eau sur sa pierre. Son cousin Yvain décide d\'aller tenter l\'aventure à son tour.',
    conseils: [
      'Lis une traduction en français moderne, en prose : le texte original est en ancien français et en vers.',
      'Le début est rapide : la fontaine, la tempête, le combat. Tu entres tout de suite dans l\'aventure.',
      'Garde une liste des lieux et des personnages : ils sont nombreux et certains reviennent plus tard.',
      'Lis un chapitre par jour : chaque épisode est une aventure presque complète.'
    ],
    personnages: [
      { nom: 'Yvain', alias: 'chevalier de la Table ronde, fils du roi Urien', role: 'Jeune, courageux et pressé de prouver sa valeur.', emoji: '🛡️' },
      { nom: 'Calogrenant', alias: 'cousin d\'Yvain', role: 'Il raconte à la cour son aventure à la fontaine, qui a donné envie à Yvain de partir.', emoji: '🗣️' },
      { nom: 'Le roi Arthur', alias: 'le roi de Bretagne', role: 'Il réunit autour de lui les meilleurs chevaliers du monde.', emoji: '👑' },
      { nom: 'Keu', alias: 'le sénéchal du roi', role: 'Vantard et mauvaise langue, il ne manque jamais une occasion de railler les autres.', emoji: '😏' },
      { nom: 'Gauvain', alias: 'neveu du roi Arthur', role: 'Le modèle des chevaliers, et le meilleur ami d\'Yvain.', emoji: '⚔️' }
    ],
    glossaire: [
      { mot: 'sénéchal', def: 'officier qui dirige la maison d\'un roi ou d\'un grand seigneur' },
      { mot: 'écu', def: 'bouclier du chevalier, souvent peint à ses couleurs' },
      { mot: 'destrier', def: 'grand cheval de combat, utilisé par les chevaliers' },
      { mot: 'Table ronde', def: 'groupe des chevaliers du roi Arthur, assis à une table sans place d\'honneur' },
      { mot: 'Brocéliande', def: 'forêt légendaire de Bretagne, pleine d\'enchantements' }
    ]
  },
  pendant: [
    { partie: 'La fontaine merveilleuse', reperes: 'Yvain part en secret vers la forêt de Brocéliande. Suis-le jusqu\'à la fontaine, puis dans un château où rien ne se passe comme prévu. Observe l\'aide inattendue qu\'il reçoit.' },
    { partie: 'Une promesse', reperes: 'Yvain fait une promesse importante. Garde-la bien en mémoire, et observe ce que signifie, pour un chevalier, tenir sa parole.' },
    { partie: 'Le chevalier au lion', reperes: 'Yvain sauve un lion, qui ne le quitte plus. Avec lui, il vient en aide à ceux qui le lui demandent. Note les épreuves et ce qu\'elles disent du chevalier qu\'il devient.' }
  ],
  apres: {
    questions: [
      'Qu\'est-ce qui fait, selon toi, un bon chevalier : la force, le courage ou la fidélité à sa parole ?',
      'Le lion est-il seulement un animal, ou représente-t-il quelque chose de plus ?',
      'Yvain change au fil du roman. En quoi est-il différent à la fin de ta lecture ?'
    ],
    aime: [
      { id: 'roi-arthur', pourquoi: 'Retrouve Arthur, Gauvain et les chevaliers de la Table ronde dans un grand recueil d\'aventures.' },
      { id: 'don-quichotte', pourquoi: 'Un chevalier bien plus maladroit, qui a trop lu de romans comme celui-ci. Drôle et touchant.' }
    ],
    pasaime: [
      { id: 'hobbit', pourquoi: 'Le Moyen Âge te semble lointain ? Une quête pleine d\'humour, avec des nains et un dragon.' },
      { id: 'trois-mousquetaires', pourquoi: 'Envie de combats plus rythmés ? Des épées, des amis fidèles et une aventure qui file à toute allure.' }
    ]
  },
  quiz: [
    { q: 'Quel objet magique permet à Yvain de se cacher dans le château ?', choix: ['un anneau qui rend invisible', 'un manteau couleur de brume', 'une épée forgée par les fées', 'un bouclier tout en miroir'], ok: 0 },
    { q: 'Qui Yvain épouse-t-il après son aventure à la fontaine ?', choix: ['Laudine', 'Lunete', 'Guenièvre', 'Énide'], ok: 0 },
    { q: 'Au bout de combien de temps Yvain a-t-il promis de revenir auprès de sa dame ?', choix: ['un an', 'un mois', 'sept ans', 'trois jours'], ok: 0 }
  ],
  carte: { nom: 'Chrétien de Troyes', dates: 'XIIe siècle', fait: 'Il a fait du roi Arthur et de ses chevaliers les héros de plusieurs romans, qui ont inspiré toute la littérature de chevalerie.' }
});
