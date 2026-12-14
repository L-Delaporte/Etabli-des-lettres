/** Fiche complète : La Saga d'Érik le Rouge (auteur anonyme). */
LettresBank.fiche('saga-erik', {
  auteur: [
    'On ne connaît pas l\'auteur de cette saga. Elle a été écrite en Islande au XIIIe siècle, plus de deux cents ans après les voyages qu\'elle raconte. Avant d\'être écrits, ces souvenirs se transmettaient de bouche à oreille dans les familles islandaises.',
    'Le texte nous est parvenu grâce à deux manuscrits. Le plus ancien a été copié au début du XIVe siècle par Haukr Erlendsson, un Islandais savant et passionné d\'histoire : on l\'appelle le « Livre de Haukr ».',
    'Une autre saga, la Saga des Groenlandais, raconte les mêmes voyages, mais autrement. Les historiens comparent les deux récits pour démêler la légende de la vérité.',
    'Longtemps, on s\'est demandé si le Vinland existait vraiment. En 1960, Helge et Anne Stine Ingstad découvrent à Terre-Neuve, au Canada, les restes d\'un campement viking : la preuve que des Scandinaves ont bien atteint l\'Amérique.'
  ],
  avant: {
    resume: 'Il y a plus de mille ans, Érik le Rouge doit quitter l\'Islande pour quelque temps. Il met le cap à l\'ouest, vers une terre que personne n\'a encore explorée. Bientôt, d\'autres familles le suivent sur la mer glacée, et leurs enfants rêvent d\'aller encore plus loin.',
    conseils: [
      'La saga commence par des généalogies : qui est le père ou l\'aïeul de qui. Tu peux les survoler pour arriver vite à Érik.',
      'Le texte est court : tu peux le lire en un ou deux soirs.',
      'Garde une carte de l\'Atlantique Nord sous la main : Norvège, Islande, Groenland, puis les côtes de l\'Amérique du Nord.',
      'Le récit est sobre : les héros disent peu ce qu\'ils ressentent. Devine-le à leurs gestes et à leurs paroles.'
    ],
    personnages: [
      { nom: 'Érik le Rouge', alias: 'Eiríkr rauði en islandais', role: 'Un Islandais au caractère bien trempé, explorateur dans l\'âme, qui part chercher une terre nouvelle.', emoji: '⛵' },
      { nom: 'Leif', alias: 'Leif Eriksson, Leifr Eiríksson, fils d\'Érik', role: 'Un jeune homme hardi, qui va voyager jusqu\'en Norvège, à la cour du roi.', emoji: '🧭' },
      { nom: 'Gudrid', alias: 'Guðríðr, fille de Thorbjörn', role: 'Une jeune Islandaise belle, sage et pleine de courage, qui part avec son père vers le Groenland.', emoji: '🌟' },
      { nom: 'Thorbjörn', alias: 'Þorbjörn, le père de Gudrid', role: 'Un homme d\'honneur, généreux avec ses invités, qui décide de quitter l\'Islande.', emoji: '🏠' },
      { nom: 'Thorfinn Karlsefni', alias: 'Karlsefni, « l\'étoffe d\'un homme »', role: 'Un riche marchand islandais, habile marin, que tu rencontreras un peu plus loin dans la saga.', emoji: '⚓' }
    ],
    glossaire: [
      { mot: 'saga', def: 'récit en prose écrit en Islande au Moyen Âge, qui raconte la vie de héros, de familles ou de rois' },
      { mot: 'knörr', def: 'navire de commerce des Vikings, large et solide, fait pour traverser la haute mer' },
      { mot: 'Vinland', def: 'nom donné par les Vikings à une terre d\'Amérique du Nord où poussait la vigne sauvage' },
      { mot: 'prophétesse', def: 'femme dont on pense qu\'elle peut annoncer l\'avenir' },
      { mot: 'fjord', def: 'bras de mer long et étroit qui s\'enfonce dans les terres, entre de hautes pentes' }
    ]
  },
  pendant: [
    { partie: 'Vers le Groenland', reperes: 'Les familles islandaises et le départ d\'Érik vers l\'ouest. Note le nom qu\'il choisit pour la terre nouvelle, et demande-toi pourquoi il l\'a choisi.' },
    { partie: 'Un hiver au Groenland', reperes: 'La traversée de Gudrid et de son père, puis un hiver difficile dans une ferme groenlandaise. Observe la visite d\'une prophétesse et le rôle qu\'y joue Gudrid.' },
    { partie: 'Le voyage de Leif', reperes: 'Leif part pour la Norvège, à la cour du roi Olaf. Sur le chemin du retour, la mer en décide autrement. Repère les plantes et les arbres qu\'il découvre.' },
    { partie: 'L\'expédition de Karlsefni', reperes: 'Une grande expédition part vers les terres de l\'ouest. Note les noms donnés aux côtes, aux caps et aux fjords : chacun décrit ce que les voyageurs y voient.' }
  ],
  apres: {
    questions: [
      'Aurais-tu aimé partir avec ces familles vers une terre inconnue ? Qu\'aurais-tu emporté ?',
      'Gudrid traverse les mers plusieurs fois. Que penses-tu de son courage ?',
      'Ce récit a été raconté pendant deux siècles avant d\'être écrit. Qu\'est-ce qui, selon toi, a pu changer en chemin ?'
    ],
    aime: [
      { id: 'edda', pourquoi: 'Les dieux et les héros des Vikings, racontés par un autre Islandais du Moyen Âge.' },
      { id: 'lusiades', pourquoi: 'Une autre grande aventure sur la mer : les navigateurs portugais en route vers l\'Inde.' }
    ],
    pasaime: [
      { id: 'deux-ans-vacances', pourquoi: 'Récit trop sobre ? Des enfants naufragés sur une île racontés avec beaucoup de détails et d\'aventures.' },
      { id: 'contes-islandais', pourquoi: 'Envie de merveilleux ? Les elfes, les trolls et les fantômes des contes d\'Islande.' }
    ]
  },
  quiz: [
    { q: 'Quel surnom donne-t-on à Leif après qu\'il a sauvé des naufragés en mer ?', choix: ['le Chanceux', 'le Hardi', 'le Sage', 'le Généreux'], ok: 0 },
    { q: 'Sur quelle terre Érik et ses compagnons s\'installent-ils ?', choix: ['le Groenland', 'l\'Irlande', 'les îles Féroé', 'la Norvège'], ok: 0 },
    { q: 'Quel nom les voyageurs donnent-ils à la terre où pousse la vigne ?', choix: ['le Vinland', 'le Markland', 'l\'Helluland', 'le Jutland'], ok: 0 }
  ],
  carte: { nom: 'Les conteurs islandais', dates: 'XIIIe siècle', fait: 'Leurs récits se sont transmis de bouche à oreille pendant plus de deux siècles avant qu\'un Islandais inconnu ne les mette par écrit sur parchemin.' }
});
