/** Thème histoire : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'histoire';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : a / à / as / ah (QCM)
    A('h1-his-101', 1, T, 'Le roi François Ier', 'a', 'invité Léonard de Vinci en France.'),
    A('h1-his-102', 1, T, 'La tour Eiffel', 'a', 'été inaugurée en 1889.'),
    A('h1-his-103', 1, T, 'Louis Braille', 'a', 'inventé une écriture pour les aveugles.'),
    A('h1-his-104', 1, T, 'Le roi Louis XIV vivait', 'à', 'Versailles avec sa cour.'),
    A('h1-his-105', 1, T, 'Les premiers Jeux olympiques ont eu lieu', 'à', 'Olympie, en Grèce.'),
    A('h1-his-106', 1, T, 'Le jeune d\'Artagnan arrive', 'à', 'Paris pour devenir mousquetaire.'),
    A('h1-his-107', 1, T, 'Tu', 'as', 'reconnu les chevaux peints à Lascaux ?'),
    A('h1-his-108', 1, T, 'Comme les bâtisseurs de cathédrales, tu', 'as', 'de la patience !'),
    A('h1-his-109', 1, T, '', 'Ah', '! Voici enfin la porte du château fort.'),
    // Palier 2 : et / est / es / ai (QCM)
    E('h1-his-201', 2, T, 'La grotte de Lascaux', 'est', 'ornée de chevaux, de cerfs et de taureaux.'),
    E('h1-his-202', 2, T, 'Le théâtre grec d\'Épidaure', 'est', 'célèbre pour son acoustique exceptionnelle.'),
    E('h1-his-203', 2, T, 'Le Machu Picchu', 'est', 'une cité inca perchée dans les Andes.'),
    E('h1-his-204', 2, T, 'Le pont du Gard', 'est', 'un pont-aqueduc construit par les Romains.'),
    E('h1-his-205', 2, T, 'Pierre', 'et', 'Marie Curie ont travaillé ensemble dans leur laboratoire.'),
    E('h1-his-206', 2, T, 'Le château de Chambord a de nombreuses cheminées', 'et', 'un escalier à double révolution.'),
    E('h1-his-207', 2, T, 'Les Vikings étaient des marins', 'et', 'des commerçants très habiles.'),
    E('h1-his-208', 2, T, 'Avec ta plume d\'oie et ton encre, tu', 'es', 'un vrai copiste du Moyen Âge.'),
    E('h1-his-209', 2, T, 'J\'', 'ai', 'visité le château de Versailles avec ma classe.'),
    // Palier 3 : a / à et et / est mélangés (saisie)
    A('h1-his-301', 3, T, 'Saint Louis offre', 'à', 'Paris une chapelle aux immenses vitraux : la Sainte-Chapelle.'),
    E('h1-his-302', 3, T, 'Sur une colline d\'Athènes, le Parthénon', 'est', 'un temple dédié à la déesse Athéna.'),
    A('h1-his-303', 3, T, 'Le poète Bashō', 'a', 'rendu célèbres les haïkus au Japon.'),
    E('h1-his-304', 3, T, 'Les Chinois ont inventé le papier', 'et', 'la boussole bien avant les Européens.'),
    A('h1-his-305', 3, T, 'Jules Ferry', 'a', 'rendu l\'école gratuite et obligatoire pour tous les enfants.'),
    E('h1-his-306', 3, T, 'Le forgeron gaulois chauffe le fer', 'et', 'le frappe sur son enclume.'),
    A('h1-his-307', 3, T, 'Tu', 'as', 'dessiné une cathédrale avec ses tours, ses vitraux et ses gargouilles.'),
    E('h1-his-308', 3, T, 'Au musée, j\'', 'ai', 'découvert des outils taillés il y a des milliers d\'années.'),
    E('h1-his-309', 3, T, 'Molière', 'est', 'l\'auteur de comédies jouées devant Louis XIV et toute sa cour.'),
    // Palier 4 : pièges (saisie)
    A('h1-his-401', 4, T, 'L\'apprentie verrière', 'a', 'à découper des centaines de morceaux de verre pour le vitrail.'),
    A('h1-his-402', 4, T, 'Le petit copiste a', 'à', 'décorer la première lettre de chaque page.'),
    E('h1-his-403', 4, T, 'C\'', 'est', 'Niépce qui a réalisé l\'une des premières photographies.'),
    A('h1-his-404', 4, T, '', 'À', 'l\'époque de Charlemagne, les copistes ont adopté une écriture plus lisible.'),
    A('h1-his-405', 4, T, 'Léonard de Vinci était', 'à', 'la fois peintre, ingénieur et inventeur.'),
    E('h1-his-406', 4, T, 'L\'Encyclopédie a deux directeurs : l\'un s\'appelle Diderot', 'et', 'l\'autre d\'Alembert.'),
    E('h1-his-407', 4, T, 'Louis Blériot', 'est', 'parti des environs de Calais pour traverser la Manche en avion.'),
    A('h1-his-408', 4, T, 'Qui', 'a', 'dessiné les jardins du château de Versailles ?'),
    E('h1-his-409', 4, T, 'Toi qui', 'es', 'passionné d\'inventions, tu aimeras l\'histoire de la montgolfière.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : son / sont / on / ont (QCM)
    S('h2-his-101', 1, T, 'Les vitraux de Chartres', 'sont', 'célèbres pour leur couleur bleue.'),
    S('h2-his-102', 1, T, 'Les murs du château fort', 'sont', 'très épais.'),
    S('h2-his-103', 1, T, 'Les peintures de Lascaux', 'sont', 'très anciennes.'),
    S('h2-his-104', 1, T, 'Le potier grec décore', 'son', 'vase avec soin.'),
    S('h2-his-105', 1, T, 'Léonard de Vinci ouvre', 'son', 'carnet de dessins.'),
    O('h2-his-106', 1, T, 'Au Moyen Âge,', 'on', 'écrivait sur du parchemin.'),
    O('h2-his-107', 1, T, 'Dans les villages gaulois,', 'on', 'fabriquait des tonneaux en bois.'),
    O('h2-his-108', 1, T, 'Robin des Bois et ses amis', 'ont', 'vécu à Sherwood.'),
    O('h2-his-109', 1, T, 'Les frères Montgolfier', 'ont', 'inventé la montgolfière.'),
    // Palier 2 : son / sont (saisie)
    S('h2-his-201', 2, T, 'L\'apprenti forgeron range', 'son', 'marteau à côté de l\'enclume.'),
    S('h2-his-202', 2, T, 'Les jardins à la française de Versailles', 'sont', 'l\'œuvre d\'André Le Nôtre.'),
    S('h2-his-203', 2, T, 'Gustave Eiffel présente', 'son', 'projet de tour pour l\'Exposition universelle.'),
    S('h2-his-204', 2, T, 'Les gargouilles des cathédrales', 'sont', 'des gouttières sculptées.'),
    S('h2-his-205', 2, T, 'Le marchand italien arrive à la foire de Troyes avec', 'son', 'chargement de soie.'),
    S('h2-his-206', 2, T, 'Les haïkus', 'sont', 'de petits poèmes japonais de trois vers.'),
    S('h2-his-207', 2, T, 'Pour devenir maître, l\'artisan présente', 'son', 'chef-d\'œuvre à la corporation.'),
    S('h2-his-208', 2, T, 'Les Vikings', 'sont', 'arrivés en Amérique vers l\'an mil.'),
    S('h2-his-209', 2, T, 'Le Concorde abaisse', 'son', 'long nez pointu pour atterrir.'),
    // Palier 3 : on / ont (saisie)
    O('h2-his-301', 3, T, 'Sous Louis XIV,', 'on', 'donnait des fêtes magnifiques dans les jardins de Versailles.'),
    O('h2-his-302', 3, T, 'Les Mayas', 'ont', 'mis au point un calendrier très précis.'),
    O('h2-his-303', 3, T, 'Les bâtisseurs de Notre-Dame de Paris', 'ont', 'travaillé pendant près de deux siècles.'),
    O('h2-his-304', 3, T, 'Grâce à l\'imprimerie,', 'on', 'pouvait fabriquer des livres bien plus vite.'),
    O('h2-his-305', 3, T, 'Dans les salons du XVIIIe siècle,', 'on', 'discutait de sciences et de philosophie.'),
    O('h2-his-306', 3, T, 'Les Incas', 'ont', 'tracé de longues routes à travers les Andes.'),
    O('h2-his-307', 3, T, 'Quand', 'on', 'visite Chambord, on découvre un escalier étonnant.'),
    O('h2-his-308', 3, T, 'Les Chinois', 'ont', 'gardé longtemps le secret de la fabrication de la soie.'),
    O('h2-his-309', 3, T, 'Auguste et Louis Lumière', 'ont', 'présenté leurs premiers films à Paris en 1895.'),
    // Palier 4 : pièges (saisie)
    S('h2-his-401', 4, T, 'Les vitraux', 'sont', '-ils fabriqués avec du sable ?'),
    O('h2-his-402', 4, T, '', 'Ont', '-ils vraiment bâti les arches du pont du Gard sans mortier ?'),
    S('h2-his-403', 4, T, 'Pilâtre de Rozier et le marquis d\'Arlandes', 'sont', 'partis en montgolfière au-dessus de Paris en 1783.'),
    S('h2-his-404', 4, T, 'Diderot consacre plus de vingt ans à', 'son', 'Encyclopédie.'),
    S('h2-his-405', 4, T, 'Louis Blériot prépare', 'son', 'audacieuse traversée de la Manche.'),
    O('h2-his-406', 4, T, 'À Versailles,', 'on', 'a planté des milliers d\'arbres.'),
    O('h2-his-407', 4, T, 'Ma sœur et moi,', 'on', 'prépare un exposé sur la tour Eiffel.'),
    O('h2-his-408', 4, T, 'La guide raconte qu\'', 'on', 'a retrouvé la grotte de Lascaux grâce à des adolescents.'),
    O('h2-his-409', 4, T, 'Les Japonais', 'ont', 'un nom pour l\'art d\'admirer les cerisiers en fleurs : le hanami.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : ou / où / ce / se (QCM)
    U('h3-his-101', 1, T, 'Pour la sortie, préfères-tu visiter Chambord', 'ou', 'Chenonceau ?'),
    U('h3-his-102', 1, T, 'Le kimono de la poupée japonaise est-il bleu', 'ou', 'rouge ?'),
    U('h3-his-103', 1, T, 'Voici la cour', 'où', 'jouaient les enfants du château.'),
    U('h3-his-104', 1, T, 'Le guide nous montre', 'où', 'travaillaient les moines copistes.'),
    U('h3-his-105', 1, T, 'Lyon est la ville', 'où', 'travaillaient les frères Lumière.'),
    C('h3-his-106', 1, T, 'Les Gaulois', 'se', 'réunissent autour du feu.'),
    C('h3-his-107', 1, T, 'Sigognac', 'se', 'joint à une troupe de comédiens.'),
    C('h3-his-108', 1, T, 'Chaque matin, Louis XIV', 'se', 'lève devant ses courtisans.'),
    C('h3-his-109', 1, T, '', 'Ce', 'vitrail raconte une histoire en images.'),
    C('h3-his-110', 1, T, 'Le musée expose', 'ce', 'vieil outil de pierre taillée.'),
    // Palier 2 : ou / où (saisie)
    U('h3-his-201', 2, T, 'Pour éclairer le château, on utilise des bougies', 'ou', 'des torches.'),
    U('h3-his-202', 2, T, 'Veux-tu lire les fables indiennes du Pañchatantra', 'ou', 'des haïkus japonais ?'),
    U('h3-his-203', 2, T, 'Voici la maison', 'où', 'Louis Pasteur est né, à Dole.'),
    U('h3-his-204', 2, T, 'Les marchands arrivent à Provins,', 'où', 'se tient une grande foire.'),
    U('h3-his-205', 2, T, 'Versailles est un palais', 'où', 'brillent des centaines de miroirs.'),
    U('h3-his-206', 2, T, 'Le train', 'ou', 'la montgolfière : quelle invention préfères-tu ?'),
    U('h3-his-207', 2, T, 'Sais-tu', 'où', 'les Romains ont construit le pont du Gard ?'),
    U('h3-his-208', 2, T, 'Au XIXe siècle, on voyage en diligence', 'ou', 'en train.'),
    U('h3-his-209', 2, T, 'Les Vikings ont navigué jusqu\'en Islande,', 'où', 'ils ont fondé des fermes.'),
    U('h3-his-210', 2, T, 'Faut-il commencer la visite par la Grande Muraille', 'ou', 'par la Cité interdite ?'),
    // Palier 3 : ce / se (saisie)
    C('h3-his-301', 3, T, 'Dans les ateliers, les apprentis', 'se', 'forment patiemment auprès d\'un maître.'),
    C('h3-his-302', 3, T, 'Le savant Louis Pasteur', 'se', 'passionne pour les minuscules microbes.'),
    C('h3-his-303', 3, T, '', 'Ce', 'manuscrit enluminé brille de feuilles d\'or.'),
    C('h3-his-304', 3, T, 'Les encyclopédistes', 'se', 'retrouvent pour discuter des articles.'),
    C('h3-his-305', 3, T, 'L\'archéologue examine', 'ce', 'vase grec décoré d\'athlètes.'),
    C('h3-his-306', 3, T, 'Quand l\'air chaud remplit le ballon, la montgolfière', 'se', 'soulève doucement.'),
    C('h3-his-307', 3, T, 'Sous', 'ce', 'chêne de Vincennes, selon la tradition, Saint Louis rendait la justice.'),
    C('h3-his-308', 3, T, 'Les visiteurs de Versailles', 'se', 'promènent dans les jardins de Le Nôtre.'),
    C('h3-his-309', 3, T, 'Dans', 'ce', 'carnet, Léonard de Vinci écrivait de droite à gauche.'),
    C('h3-his-310', 3, T, 'Le jeune Louis Braille', 'se', 'sert d\'un poinçon pour tracer ses points.'),
    // Palier 4 : pièges (saisie)
    U('h3-his-401', 4, T, 'L\'année', 'où', 'la tour Eiffel a été inaugurée, Paris accueillait l\'Exposition universelle.'),
    U('h3-his-402', 4, T, '', 'Où', 'Niépce a-t-il pris sa première photographie ?'),
    C('h3-his-403', 4, T, 'Les bâtisseurs font une pause pour', 'se', 'restaurer.'),
    C('h3-his-404', 4, T, '', 'Ce', 'que les fouilles ont révélé passionne les archéologues.'),
    C('h3-his-405', 4, T, 'Les élèves notent', 'ce', 'que leur explique l\'instituteur.'),
    U('h3-his-406', 4, T, 'Au temps', 'où', 'les Gaulois vivaient dans des villages, les druides transmettaient leur savoir oralement.'),
    C('h3-his-407', 4, T, 'Les Vikings observaient le soleil et les étoiles pour', 'se', 'repérer en mer.'),
    U('h3-his-408', 4, T, 'Le Concorde était-il français', 'ou', 'britannique ? Les deux à la fois !'),
    C('h3-his-409', 4, T, 'Le maître conseille à l\'apprentie de', 'se', 'concentrer avant de couper le verre.'),
    C('h3-his-410', 4, T, 'Les encyclopédistes voulaient rassembler tout', 'ce', 'que l\'on savait.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : la / l'a / là / las (QCM)
    L('h4-his-101', 1, T, 'Les touristes admirent', 'la', 'tour Eiffel.'),
    L('h4-his-102', 1, T, 'Marie Curie étudie', 'la', 'radioactivité dans son laboratoire.'),
    L('h4-his-103', 1, T, 'Les Vikings traversent', 'la', 'mer sur de longs bateaux.'),
    L('h4-his-104', 1, T, 'Grâce aux frères Lumière,', 'la', 'magie du cinéma commence.'),
    L('h4-his-105', 1, T, 'La Joconde ? Léonard', 'l\'a', 'peinte voici environ cinq cents ans.'),
    L('h4-his-106', 1, T, 'Le parchemin ? Le moine', 'l\'a', 'décoré de lettres dorées.'),
    L('h4-his-107', 1, T, 'Les Gaulois ont bâti leur village', 'là', 'où coule la rivière.'),
    L('h4-his-108', 1, T, 'Regarde', 'là', '-haut : c\'est une montgolfière !'),
    L('h4-his-109', 1, T, 'La grotte de Lascaux se trouve-t-elle', 'là', ', en Dordogne ?'),
    L('h4-his-110', 1, T, 'Le soir, le tailleur de pierre est', 'las', 'et se repose.'),
    // Palier 2 : la / l'a / là (saisie)
    L('h4-his-201', 2, T, 'La boussole ? Le marin chinois', 'la', 'consulte pour trouver le nord.'),
    L('h4-his-202', 2, T, 'Le système métrique ? La France', 'l\'a', 'adopté à la fin du XVIIIe siècle.'),
    L('h4-his-203', 2, T, 'Les enlumineurs travaillent', 'là', ', près de la fenêtre, pour profiter de la lumière.'),
    L('h4-his-204', 2, T, 'Les visiteurs admirent', 'la', 'galerie des Glaces de Versailles.'),
    L('h4-his-205', 2, T, 'L\'alphabet en relief ? Louis Braille', 'l\'a', 'inventé à quinze ans.'),
    L('h4-his-206', 2, T, 'Le Nôtre dessine', 'la', 'grande perspective des jardins de Versailles.'),
    L('h4-his-207', 2, T, 'Le jeune Louis Pasteur a grandi', 'là', ', à Arbois, dans le Jura.'),
    L('h4-his-208', 2, T, 'Le Tour de France ? On', 'l\'a', 'couru pour la première fois en 1903.'),
    L('h4-his-209', 2, T, 'Chaque année, les Celtes fêtaient', 'la', 'fin des récoltes.'),
    L('h4-his-210', 2, T, 'La visite du château commence', 'là', ', devant le pont-levis.'),
    // Palier 3 : leur / leurs (saisie)
    R('h4-his-301', 3, T, 'Les visiteurs entrent dans la grotte, et le guide', 'leur', 'montre les peintures.'),
    R('h4-his-302', 3, T, 'Les élèves écoutent l\'instituteur, qui', 'leur', 'apprend à lire et à écrire.'),
    R('h4-his-303', 3, T, 'Quand les pèlerins arrivent à l\'abbaye, les moines', 'leur', 'offrent un repas.'),
    R('h4-his-304', 3, T, 'Mes cousins aiment le Moyen Âge : je', 'leur', 'raconte la vie au château.'),
    R('h4-his-305', 3, T, 'Les Gaulois attachaient', 'leurs', 'capes avec des fibules en bronze.'),
    R('h4-his-306', 3, T, 'Les Mayas gravaient des dates sur', 'leurs', 'monuments.'),
    R('h4-his-307', 3, T, 'Les maîtres verriers gardaient', 'leurs', 'secrets de fabrication.'),
    R('h4-his-308', 3, T, 'Les habitants de Nîmes sont fiers de', 'leur', 'Maison carrée, un temple romain.', 'Devant un nom au singulier (une seule Maison carrée), « leur » ne prend pas de s.'),
    R('h4-his-309', 3, T, 'Les frères Montgolfier préparent', 'leur', 'ballon à Annonay.', 'Devant un nom au singulier (un seul ballon), « leur » ne prend pas de s.'),
    R('h4-his-310', 3, T, 'Pierre et Marie Curie installent', 'leur', 'laboratoire dans un simple hangar.', 'Devant un nom au singulier (un seul laboratoire), « leur » ne prend pas de s.'),
    // Palier 4 : pièges, la / l'a / là et leur / leurs mélangés (saisie)
    L('h4-his-401', 4, T, 'Les visiteurs du Louvre découvrent la Joconde et', 'la', 'photographient.'),
    L('h4-his-402', 4, T, 'Le château de Chambord ? François Ier', 'l\'a', 'fait construire.'),
    L('h4-his-403', 4, T, 'Les frères Lumière ont tourné un film', 'là', '-bas, devant leur usine de Lyon.'),
    R('h4-his-404', 4, T, 'Les voyageurs cherchaient la foire ; un marchand', 'leur', 'a indiqué le chemin.'),
    L('h4-his-405', 4, T, 'Le premier haïku que j\'ai lu ? Ma maîtresse', 'l\'a', 'recopié au tableau.'),
    L('h4-his-406', 4, T, 'La statue de la Liberté ? Bartholdi', 'la', 'dessine avec soin.'),
    R('h4-his-407', 4, T, 'Les Incas étaient fiers de', 'leurs', 'terrasses cultivées à flanc de montagne.'),
    R('h4-his-408', 4, T, 'Les marins arrivent au port : les marchands', 'leur', 'achètent des épices.'),
    R('h4-his-409', 4, T, 'Les bâtisseurs de Chartres admirent', 'leur', 'cathédrale enfin achevée.', 'Devant un nom au singulier (une seule cathédrale), « leur » ne prend pas de s.'),
    L('h4-his-410', 4, T, 'Le mètre étalon de 1799 est conservé', 'là', ', aux Archives nationales.')
  ]);
})();
