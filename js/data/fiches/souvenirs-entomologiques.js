/** Fiche complète : Souvenirs entomologiques (Jean-Henri Fabre). */
LettresBank.fiche('souvenirs-entomologiques', {
  auteur: [
    'Jean-Henri Fabre naît en 1823 dans un village de l\'Aveyron, dans une famille de paysans pauvres. Enfant, il s\'émerveille déjà devant les bêtes des champs. Il apprend presque tout seul, devient instituteur, puis professeur.',
    'Pendant des années, il enseigne les sciences et écrit des manuels pour les écoliers. En 1879, il achète enfin, à Sérignan-du-Comtat, en Provence, un terrain en friche qu\'il appelle son « harmas ». Il en fait un laboratoire en plein air.',
    'La même année paraît le premier volume des Souvenirs entomologiques. Neuf autres suivront jusqu\'en 1907. Fabre y raconte ses observations comme des histoires, avec humour, des souvenirs personnels et une grande patience.',
    'Le savant anglais Charles Darwin, qui correspondait avec lui, le qualifiait d\'« observateur inimitable ». Ses livres ont été traduits dans de nombreuses langues et sont très lus, notamment au Japon.'
  ],
  avant: {
    resume: 'Un vieux savant passe ses journées à plat ventre dans son jardin de Provence, une loupe à la main. Il observe, attend, invente de petites expériences. Il veut comprendre comment vivent les insectes, et chaque observation devient une enquête.',
    conseils: [
      'Ne lis pas les dix volumes ! Commence par un choix de chapitres : il en existe de nombreux, souvent illustrés.',
      'Chaque chapitre se lit à part. Choisis les insectes qui te tentent, dans l\'ordre que tu veux.',
      'Quand Fabre donne le nom savant d\'un insecte, cherche une image : tu suivras mieux ses observations.',
      'Fais comme lui : avant de lire un chapitre, va observer quelques minutes un insecte dans un jardin ou un parc.'
    ],
    personnages: [
      { nom: 'Jean-Henri Fabre', alias: 'le savant, c\'est lui qui raconte', role: 'Patient, curieux, un peu têtu. Il préfère observer les bêtes vivantes plutôt que les étudier mortes dans une boîte.', emoji: '🔍' },
      { nom: 'Le scarabée sacré', alias: 'le bousier qui roule sa boule', role: 'Un gros scarabée noir qui fabrique une boule et la pousse avec ses pattes arrière, quoi qu\'il arrive.', emoji: '🪲' },
      { nom: 'Le chalicodome', alias: 'l\'abeille maçonne', role: 'Une abeille qui construit son nid avec un mortier de terre et de salive, solide comme du ciment.', emoji: '🐝' },
      { nom: 'La cigale', alias: 'la chanteuse de l\'été provençal', role: 'Fabre veut savoir comment elle vit vraiment, bien loin de ce que racontent les fables.', emoji: '🎶' },
      { nom: 'L\'harmas', alias: 'le jardin de Fabre', role: 'Le terrain sauvage où vivent toutes ces bêtes, et où le savant installe ses expériences.', emoji: '🌿' }
    ],
    glossaire: [
      { mot: 'entomologie', def: 'science qui étudie les insectes' },
      { mot: 'harmas', def: 'mot provençal qui désigne une terre en friche, que l\'on ne cultive pas' },
      { mot: 'instinct', def: 'comportement qu\'un animal sait accomplir sans l\'avoir appris' },
      { mot: 'larve', def: 'forme jeune d\'un insecte, qui ne ressemble pas encore à l\'adulte' },
      { mot: 'hyménoptère', def: 'groupe d\'insectes à quatre ailes fines, comme les abeilles, les guêpes et les fourmis' }
    ]
  },
  pendant: [
    { partie: 'Le scarabée sacré', reperes: 'Le chapitre qui ouvre le premier volume. Observe avec Fabre ce bousier qui roule sa boule. Remarque comment il corrige les idées reçues et ce qu\'il découvre à force de patience.' },
    { partie: 'Les bâtisseurs', reperes: 'Le chalicodome et d\'autres insectes constructeurs. Fabre imagine des expériences pour savoir comment ils retrouvent leur nid. Essaie de deviner le résultat avant de lire la suite.' },
    { partie: 'La cigale et la mante', reperes: 'Deux stars de la Provence. Dans le chapitre sur la cigale, Fabre discute avec La Fontaine et sa fable célèbre. Note les arguments du savant, et demande-toi qui a raison.' },
    { partie: 'Les araignées', reperes: 'Les tisseuses de toiles et les chasseuses des terriers. Regarde comment Fabre décrit la toile : on dirait un ouvrage de géomètre.' }
  ],
  apres: {
    questions: [
      'Fabre passe des heures à regarder des bêtes minuscules. Aurais-tu cette patience ? Qu\'aimerais-tu observer, toi ?',
      'Quel insecte t\'a le plus étonné ? Qu\'as-tu appris sur lui que tu ne savais pas ?',
      'Fabre écrit la science comme une histoire. Est-ce que cela t\'a donné envie d\'en savoir plus ? Pourquoi ?'
    ],
    passage: { texte: 'C\'est là ce que je désirais, hoc erat in votis : un coin de terre, oh pas bien grand…', sens: 'Le début du chapitre sur l\'harmas. « Hoc erat in votis » veut dire en latin « c\'était là mon vœu » : Fabre a enfin un terrain à lui pour observer les insectes en paix.' },
    aime: [
      { id: 'histoires-naturelles', pourquoi: 'Un autre regard attentif sur les bêtes, en très courts portraits pleins d\'humour et d\'images justes.' },
      { id: 'famille-animaux', pourquoi: 'Un jeune naturaliste explore les insectes et les lézards d\'une île grecque, avec une famille très drôle.' }
    ],
    pasaime: [
      { id: 'charlotte', pourquoi: 'Trop d\'observations ? Une araignée très savante, cette fois dans une vraie histoire d\'amitié à la ferme.' },
      { id: 'vent-saules', pourquoi: 'Envie de bêtes qui parlent ? Une taupe, un rat et un crapaud vivent des aventures au bord de la rivière.' }
    ]
  },
  quiz: [
    { q: 'Que fabrique et roule le scarabée sacré ?', choix: ['une boule de bouse', 'une boule de terre glaise', 'un cocon de soie', 'une perle de résine'], ok: 0 },
    { q: 'Comment Fabre appelle-t-il son terrain de Sérignan ?', choix: ['l\'harmas', 'le verger', 'le mas', 'la garrigue'], ok: 0 },
    { q: 'Avec quelle fable de La Fontaine Fabre n\'est-il pas d\'accord ?', choix: ['La Cigale et la Fourmi', 'Le Corbeau et le Renard', 'Le Lièvre et la Tortue', 'La Grenouille et le Bœuf'], ok: 0 }
  ],
  carte: { nom: 'Jean-Henri Fabre', dates: '1823-1915', fait: 'Fils de paysans pauvres, il a appris les sciences presque seul. Il a aussi écrit des poèmes en provençal.' }
});
