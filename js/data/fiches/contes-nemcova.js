/** Fiche complète : Contes et légendes tchèques (Božena Němcová). */
LettresBank.fiche('contes-nemcova', {
  auteur: [
    'Božena Němcová naît en 1820 à Vienne et grandit en Bohême, dans un village au bord d\'une rivière. Enfant, elle écoute les histoires de sa grand-mère, qui connaît une foule de contes, de chansons et de proverbes.',
    'Mariée jeune à un employé des douanes, elle déménage souvent au gré de ses postes. Partout où elle passe, elle écoute les gens des villages et note les contes qu\'on lui raconte.',
    'À cette époque, la Bohême fait partie de l\'empire d\'Autriche, et l\'allemand domine dans les villes. Des écrivains veulent prouver que la langue tchèque peut tout dire. Němcová y contribue en publiant ses contes en tchèque, en plusieurs petits volumes, de 1845 à 1847.',
    'Elle ne se contente pas de recopier : elle raconte à sa manière, avec chaleur et beaucoup de détails sur la vie des campagnes. Son roman Grand-mère deviendra plus tard l\'un des livres les plus aimés des Tchèques.'
  ],
  avant: {
    resume: 'À la fête du village, Káča, qui n\'a pas sa langue dans sa poche, ne trouve personne pour danser avec elle. Ailleurs, une jeune fille de la montagne a réponse à toutes les énigmes. Plus loin, des princesses ensorcelées, des bergers courageux et des rois pas toujours sages.',
    conseils: [
      'Commence par « Čert a Káča » (Le Diable et Káča) : c\'est l\'un des contes les plus célèbres du recueil, et il se lit d\'une traite.',
      'Les contes sont indépendants : lis-en un ou deux par soir, dans l\'ordre que tu veux.',
      'Certains contes anciens sont plus durs. Préfère d\'abord les contes de ruse et de magie, plus joyeux.',
      'Selon les traductions, le choix des contes et leurs titres changent. Une traduction ancienne et complète garde mieux la voix de la conteuse.'
    ],
    personnages: [
      { nom: 'Káča', alias: 'l\'héroïne de « Čert a Káča »', role: 'Une paysanne au caractère bien trempé. Elle adore danser, mais aucun garçon du village n\'ose l\'inviter.', emoji: '💃' },
      { nom: 'La jeune fille de la montagne', alias: 'la « chytrá horákyně », la maligne', role: 'Fille de gens modestes, vive et pleine d\'esprit : aucune question difficile ne lui fait peur.', emoji: '🧠' },
      { nom: 'Le berger', alias: 'un héros fréquent des contes tchèques', role: 'Un garçon modeste, souvent plus courageux et plus sensé que les princes.', emoji: '🐑' },
      { nom: 'La princesse ensorcelée', alias: 'un personnage de bien des contes', role: 'Prisonnière d\'un sortilège, elle attend que quelqu\'un ose le briser.', emoji: '👑' }
    ],
    glossaire: [
      { mot: 'Bohême', def: 'région de l\'ouest de la Tchéquie, autour de Prague, entourée de montagnes et de forêts' },
      { mot: 'horákyně', def: 'mot tchèque pour une femme ou une jeune fille qui vit dans les montagnes' },
      { mot: 'sortilège', def: 'action magique qui transforme ou retient quelqu\'un contre sa volonté' },
      { mot: 'conteuse', def: 'femme qui raconte des histoires de mémoire, devant un public' }
    ]
  },
  pendant: [
    { partie: 'Káča et la fête', reperes: 'Une fête de village, de la musique, et une fille que personne n\'invite à danser. Observe comment Němcová fait parler Káča : son caractère fait tout le sel du conte. Sur quel ton lirais-tu ses répliques ?' },
    { partie: 'Contes de magie', reperes: 'Princesses ensorcelées, châteaux enchantés, objets merveilleux : choisis-en quelques-uns. Repère les épreuves que les héros doivent passer et les aides qu\'ils reçoivent.' },
    { partie: 'Contes de bon sens', reperes: 'Dans « Chytrá horákyně » et d\'autres contes, ce sont les gens simples qui ont raison contre les puissants. Cherche le personnage le plus sensé du recueil, et note sa plus belle réponse.' }
  ],
  apres: {
    questions: [
      'Que penses-tu du caractère de Káča ? Aimerais-tu l\'avoir pour voisine, et pourquoi ?',
      'Ces contes récompensent souvent la bonté et la patience. Est-ce que cela te paraît juste, ou trop simple ?',
      'Němcová racontait les contes à sa manière. Si tu devais raconter l\'un d\'eux à un plus jeune, que changerais-tu ?'
    ],
    aime: [
      { id: 'grand-mere', pourquoi: 'Le grand roman de Němcová : la vie d\'une famille à la campagne, autour d\'une grand-mère pleine de sagesse.' },
      { id: 'legendes-boheme', pourquoi: 'Les vieilles légendes de la Bohême : princes, devins et fondateurs de Prague, pour aller plus loin dans le même pays.' }
    ],
    pasaime: [
      { id: 'dachenka', pourquoi: 'Envie d\'autre chose que de la magie ? Un livre tchèque tout drôle sur un petit chiot.' },
      { id: 'fables-esope', pourquoi: 'Trop longs ? Des fables très courtes, avec des animaux et une leçon à chaque fois.' }
    ]
  },
  quiz: [
    { q: 'Pour venir ni habillée ni nue, dans quoi la jeune fille de la montagne s\'enveloppe-t-elle ?', choix: ['dans un filet de pêche', 'dans un drap de lit', 'dans une cape de feuilles', 'dans un sac de toile'], ok: 0 },
    { q: 'Avec qui Káča finit-elle par danser ?', choix: ['avec le diable', 'avec un prince', 'avec un meunier', 'avec un ours'], ok: 0 },
    { q: 'Dans quelle région ont été recueillis la plupart de ces contes ?', choix: ['en Bohême', 'en Bretagne', 'en Sicile', 'en Écosse'], ok: 0 }
  ],
  carte: { nom: 'Božena Němcová', dates: '1820-1862', fait: 'Pour publier ses contes en tchèque, elle a parcouru les villages de Bohême en écoutant les conteurs, à une époque où l\'allemand dominait les villes.' }
});
