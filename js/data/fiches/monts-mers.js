/** Fiche complète : Le Classique des monts et des mers (auteurs anonymes). */
LettresBank.fiche('monts-mers', {
  auteur: [
    'Le Classique des monts et des mers, le Shanhai jing en chinois, est l\'un des plus vieux livres de Chine. Il n\'a pas un seul auteur : plusieurs générations de lettrés anonymes l\'ont composé, sans doute entre le IVe et le Ier siècle avant notre ère.',
    'Une vieille tradition l\'attribuait à Yu le Grand, le héros qui aurait dompté les eaux du déluge, et à son ministre Bo Yi. En parcourant le pays, ils auraient noté toutes les merveilles rencontrées.',
    'Au Ier siècle avant notre ère, le savant Liu Xin rassemble et met en ordre le texte. Au IVe siècle, le poète Guo Pu l\'accompagne de notes pour expliquer les noms étranges et les créatures.',
    'Le livre est à la fois un guide de géographie, un bestiaire et un recueil de mythes. Il a inspiré poètes, peintres et conteurs chinois pendant plus de deux mille ans. Plus tard, des éditions l\'ont orné de gravures sur bois.'
  ],
  avant: {
    resume: 'Pars à la découverte de la Chine ancienne, montagne après montagne et fleuve après fleuve. À chaque étape, le guide te dit quelles plantes y poussent, quels minéraux s\'y cachent et quelles créatures étonnantes y vivent. Plus loin, au-delà des mers, t\'attendent des pays étranges.',
    conseils: [
      'Ce n\'est pas un roman mais un guide : lis-le par petites étapes, comme on feuillette un atlas ou un bestiaire.',
      'Les descriptions se ressemblent : un nom de montagne, puis ce qu\'on y trouve. Survole-les et arrête-toi sur les créatures qui te surprennent.',
      'Choisis une édition illustrée : les gravures anciennes aident beaucoup à imaginer les animaux fabuleux.',
      'Amuse-toi à dessiner les créatures d\'après leur description, avant de regarder les illustrations.'
    ],
    personnages: [
      { nom: 'Le renard à neuf queues', alias: 'jiuweihu, sur le mont Qingqiu', role: 'Un renard merveilleux qui vit sur une montagne du Sud. Son cri ressemble à celui d\'un bébé.', emoji: '🦊' },
      { nom: 'Dijiang', alias: 'Di Jiang, l\'esprit du mont Tian', role: 'Un être tout rond, couleur de flamme, sans visage, avec six pattes et quatre ailes. Il sait chanter et danser.', emoji: '💃' },
      { nom: 'Le Kui', alias: 'Kui, la bête de la mer de l\'Est', role: 'Une créature à une seule patte, qui vit sur une montagne de la mer de l\'Est. Son cri ressemble au tonnerre.', emoji: '⛈️' },
      { nom: 'La Reine Mère de l\'Occident', alias: 'Xiwangmu', role: 'Une puissante déesse qui habite une montagne de jade, loin vers l\'ouest.', emoji: '👑' },
      { nom: 'Le peuple des Gentilshommes', alias: 'Junzi guo, le pays des gens courtois', role: 'Un peuple au-delà des mers, connu pour sa politesse : ses habitants aiment céder la place et ne se disputent jamais.', emoji: '🎩' }
    ],
    glossaire: [
      { mot: 'classique', def: 'en Chine, livre ancien très respecté, que les lettrés étudiaient et recopiaient' },
      { mot: 'bestiaire', def: 'livre qui décrit des animaux, réels ou imaginaires' },
      { mot: 'jade', def: 'pierre dure et précieuse, souvent verte, très admirée en Chine' },
      { mot: 'lettré', def: 'savant qui connaît les livres anciens et l\'écriture' },
      { mot: 'Fusang', def: 'arbre géant de l\'Orient, où, selon le livre, les dix soleils viennent se baigner' }
    ]
  },
  pendant: [
    { partie: 'Les montagnes', reperes: 'La première partie parcourt les montagnes du Sud, de l\'Ouest, du Nord, de l\'Est et du Centre. Commence par le Sud, où vit le renard à neuf queues. Note les créatures dont la rencontre est censée porter chance.' },
    { partie: 'Au-delà des mers', reperes: 'Les pays lointains, au-delà des quatre mers : peuples aux bras très longs, aux jambes immenses, couverts de plumes. Cherche le pays des Gentilshommes et l\'arbre Fusang. Lequel de ces pays aimerais-tu visiter ?' },
    { partie: 'Les grandes terres sauvages', reperes: 'Les dernières parties décrivent des contrées encore plus lointaines, où vivent des dieux et des bêtes fabuleuses comme le Kui. Lis-les comme un atlas des confins du monde.' }
  ],
  apres: {
    questions: [
      'Quelle créature du livre aimerais-tu rencontrer ? Dessine-la et invente une montagne pour elle.',
      'Pourquoi, à ton avis, les anciens ont-ils mêlé de vraies montagnes et des créatures imaginaires dans un même guide ?',
      'Si tu écrivais un « classique des monts et des mers » de ta région, quelles merveilles y mettrais-tu ?'
    ],
    aime: [
      { id: 'voyage-ouest', pourquoi: 'D\'autres créatures fabuleuses de Chine, dans le long voyage du Roi des singes et de ses compagnons.' },
      { id: 'nils', pourquoi: 'Une autre géographie merveilleuse : Nils traverse la Suède région après région, avec ses paysages et ses animaux.' }
    ],
    pasaime: [
      { id: 'histoires-comme-ca', pourquoi: 'Trop de listes ? Des animaux et de vraies histoires, avec humour, pour expliquer comment le monde est fait.' },
      { id: 'livre-jungle', pourquoi: 'Envie d\'un récit suivi plutôt que d\'un catalogue ? Les animaux de la jungle et le petit Mowgli.' }
    ]
  },
  quiz: [
    { q: 'Combien de queues a le célèbre renard du livre ?', choix: ['neuf', 'trois', 'sept', 'douze'], ok: 0 },
    { q: 'Combien de pattes a le Kui ?', choix: ['une', 'deux', 'six', 'huit'], ok: 0 },
    { q: 'Quel est le grand talent de Dijiang, l\'être sans visage ?', choix: ['chanter et danser', 'parler toutes les langues', 'faire pleuvoir', 'voler jusqu\'à la Lune'], ok: 0 }
  ],
  carte: { nom: 'Les lettrés de la Chine ancienne', dates: 'IVe-Ier siècle av. J.-C.', fait: 'Une vieille tradition attribuait ce livre à Yu le Grand, le héros qui aurait dompté le déluge en creusant des canaux.' }
});
