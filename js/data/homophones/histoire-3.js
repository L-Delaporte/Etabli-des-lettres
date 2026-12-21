/** Thème histoire : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'histoire';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');
  const XA = LettresBank.maker('homo-12', 'a-a'), XE = LettresBank.maker('homo-12', 'et-est');
  const XS = LettresBank.maker('homo-12', 'son-sont'), XO = LettresBank.maker('homo-12', 'on-ont');
  const XU = LettresBank.maker('homo-12', 'ou-ou'), XC = LettresBank.maker('homo-12', 'ce-se');
  const XL = LettresBank.maker('homo-12', 'la-la'), XR = LettresBank.maker('homo-12', 'leur-leurs');
  const XCS = LettresBank.maker('homo-12', 'ces-ses'), XCE = LettresBank.maker('homo-12', 'cest-sest');
  const XPT = LettresBank.maker('homo-12', 'plus-tot'), XQQ = LettresBank.maker('homo-12', 'quand-quant');
  const XTT = LettresBank.maker('homo-12', 'tout-tous'), XQE = LettresBank.maker('homo-12', 'quel-quelle');
  const XPP = LettresBank.maker('homo-12', 'peu-peut'), XNY = LettresBank.maker('homo-12', 'ni-ny');
  const XSS = LettresBank.maker('homo-12', 'sans-sen'), XDD = LettresBank.maker('homo-12', 'dans-den');
  const XMM = LettresBank.maker('homo-12', 'mes-mais'), XPR = LettresBank.maker('homo-12', 'pres-pret');
  const XQO = LettresBank.maker('homo-12', 'quoique'), XQL = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-his-101', 1, T, 'Le moine copiste ne travaille jamais', 'sans', 'sa plume d\'oie.', 'Le contraire est « avec sa plume » : le moine a toujours sa plume. Le mot veut dire « pas de », donc « sans ».'),
    SS('h9-his-102', 1, T, 'La montgolfière de 1783 s\'élève', 'sans', 'moteur, grâce à l\'air chaud.', 'Le contraire serait « avec un moteur » : le ballon n\'en a pas. Le mot veut dire « pas de », on écrit « sans ».'),
    SS('h9-his-103', 1, T, 'Les marins vikings naviguaient', 'sans', 'boussole, en observant le soleil et les étoiles.', 'Le contraire est « avec une boussole » : les Vikings n\'en avaient pas. Le mot veut dire « pas de », donc « sans ».'),
    SS('h9-his-104', 1, T, 'La foire de Provins terminée, le marchand', 's\'en', 'va vers Troyes.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller », donc « s\'en ».'),
    SS('h9-his-105', 1, T, 'Louis Braille aime son alphabet de points et il', 's\'en', 'sert pour lire.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir », donc « s\'en ».'),
    SS('h9-his-106', 1, T, 'Le savant chinois aime sa boussole et il', 's\'en', 'sert pour trouver le nord.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir », on écrit « s\'en ».'),
    SS('h9-his-107', 1, T, 'Dans les cuisines du château, on', 'sent', 'l\'odeur du pain chaud.', 'On peut dire « on sentait l\'odeur » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-his-108', 1, T, 'Dans son atelier, le potier chinois', 'sent', 'la chaleur du four à porcelaine.', 'On peut dire « le potier sentait la chaleur » : c\'est le verbe sentir, on écrit « sent ».'),
    SS('h9-his-109', 1, T, 'Pour la grande fête, le seigneur invite', 'cent', 'convives à son banquet.', 'Il s\'agit du nombre 100 : 100 invités à table. Ce n\'est ni « sans » ni un verbe, on écrit « cent ».'),
    SS('h9-his-110', 1, T, 'Chaque printemps, la foire du village attire', 'cent', 'marchands.', 'C\'est le nombre 100 : la foire accueille 100 marchands. On écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-his-201', 2, T, 'Le roi Louis XIV habite', 'dans', 'le château de Versailles.', 'Le mot indique un lieu : à l\'intérieur du château. On ne peut pas dire « de cela », c\'est « dans ».'),
    DD('h9-his-202', 2, T, 'Les moines recopient les livres', 'dans', 'une salle appelée le scriptorium.', 'On parle du lieu où travaillent les moines. Le mot est suivi d\'un nom, pas d\'un verbe : on écrit « dans ».'),
    DD('h9-his-203', 2, T, '', 'Dans', 'la grotte de Lascaux, des chevaux et des cerfs couvrent les parois.', 'Le mot indique un lieu : à l\'intérieur de la grotte. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-his-204', 2, T, 'Les Gaulois vivaient', 'dans', 'des maisons au toit de chaume.', 'On parle du lieu où vivaient les Gaulois. Le mot est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-his-205', 2, T, 'Le pain d\'épices de la foire est si bon que les enfants ont envie', 'd\'en', 'goûter encore.', 'On peut dire « envie de goûter de cela », du pain d\'épices : c\'est « de » + « en », devant le verbe « goûter ». On écrit « d\'en ».'),
    DD('h9-his-206', 2, T, 'Le petit copiste entre dans la bibliothèque du monastère et il est ravi', 'd\'en', 'découvrir les trésors.', 'On peut dire « ravi de découvrir les trésors de cela », de la bibliothèque : c\'est « de » + « en », devant un verbe.'),
    DD('h9-his-207', 2, T, 'Les jardins zen du Japon sont si paisibles que les visiteurs rêvent', 'd\'en', 'faire le tour.', 'On peut dire « rêvent de faire le tour de ces jardins » : c\'est « de » + « en », avant un verbe. On écrit « d\'en ».'),
    DD('h9-his-208', 2, T, 'Les hommes de la préhistoire perçaient parfois une', 'dent', 'de cerf pour en faire une perle de collier.', '« Dent » est ici un nom : une dent de cerf. Ce n\'est ni un lieu ni « de cela ».'),
    DD('h9-his-209', 2, T, 'Les sculpteurs de la préhistoire taillaient l\'ivoire de la défense, cette longue', 'dent', 'du mammouth.', 'La défense du mammouth est une très longue dent : c\'est un nom, « une dent ». On écrit « dent », ni « dans » ni « d\'en ».'),
    DD('h9-his-210', 2, T, 'Les Incas ont bâti le Machu Picchu', 'dans', 'les montagnes des Andes.', 'Le mot indique un lieu : au milieu des montagnes. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-his-301', 3, T, 'Le moine recopie la page entière', 'sans', 'en oublier une seule lettre.', '« En » est déjà écrit : le mot qui manque veut dire « pas de », le moine n\'oublie aucune lettre. On écrit « sans ».'),
    SS('h9-his-302', 3, T, 'Le vitrail de Chartres est si beau que le maître verrier ne', 's\'en', 'lasse jamais.', 'Le « ne » s\'intercale, mais avec « je », on dirait « je ne m\'en lasse jamais » : c\'est le verbe « se lasser », donc « s\'en ».'),
    SS('h9-his-303', 3, T, 'Au sommet de la tour Eiffel, le visiteur se', 'sent', 'tout petit devant Paris.', 'On peut dire « il se sentait tout petit » : c\'est le verbe « se sentir », donc « sent ».'),
    SS('h9-his-304', 3, T, 'Le chantier de Notre-Dame de Paris, que des générations de bâtisseurs ont poursuivi, a duré environ', 'cent', 'quatre-vingts ans.', 'Le mot est loin du début de la phrase, mais il compte les années : 180 ans. C\'est le nombre, on écrit « cent ».'),
    SS('h9-his-305', 3, T, '', 'Sans', 'l\'imprimerie de Gutenberg, les livres seraient restés rares et chers.', 'Le contraire est « avec l\'imprimerie » : le mot veut dire « s\'il n\'y avait pas eu ». On écrit « sans ».'),
    DD('h9-his-306', 3, T, 'Le maçon pose la dernière pierre de la tour et,', 'dans', 'quelques jours, le seigneur s\'y installera.', 'Ici, le mot ne montre pas un lieu mais un moment : « dans quelques jours », comme « dans une semaine ». Il est suivi d\'un nom : « dans ».'),
    DD('h9-his-307', 3, T, 'Les troubadours connaissent mille poèmes et ne se lassent jamais', 'd\'en', 'réciter.', 'On peut dire « de réciter de ces poèmes » : c\'est « de » + « en », suivi du verbe « réciter ». On écrit « d\'en ».'),
    DD('h9-his-308', 3, T, 'Au musée, le peigne viking taillé dans un bois de cerf a perdu plus d\'une', 'dent', '.', 'Un peigne a des dents : c\'est un nom, « une dent ». Ce n\'est ni un lieu ni « de cela ».'),
    DD('h9-his-309', 3, T, 'C\'est', 'dans', 'les ateliers de Limoges que les artisans du Moyen Âge créaient de magnifiques émaux.', 'La phrase est tournée à l\'envers (« c\'est… que »), mais le mot indique un lieu : les ateliers. Il est suivi d\'un nom : « dans ».'),
    DD('h9-his-310', 3, T, 'Le chocolat venu des Amériques arrive à la cour de France, et les nobles sont ravis', 'd\'en', 'boire une tasse.', 'On peut dire « ravis de boire une tasse de cela », de chocolat : c\'est « de » + « en », devant le verbe « boire ».'),

    // Palier 4 : pièges
    SS('h9-his-401', 4, T, 'Plongé dans l\'Encyclopédie de Diderot, le jeune homme laissa passer l\'heure sans', 's\'en', 'apercevoir.', '« Sans » est déjà écrit : on ne le répète pas. Le mot qui manque va avec le verbe « s\'apercevoir » : avec « je », « sans m\'en apercevoir ». C\'est « s\'en ».'),
    SS('h9-his-402', 4, T, 'Léonard de Vinci ne sortait jamais', 'sans', 'emporter un carnet pour dessiner.', 'Le mot est devant un verbe, comme souvent « s\'en », mais « il ne sortait jamais m\'en emporter » ne veut rien dire. Le mot veut dire « pas de » : il avait toujours un carnet, c\'est « sans ».'),
    DD('h9-his-403', 4, T, 'La Manche ? Louis Blériot est fier', 'd\'en', 'avoir réussi la traversée en avion, en 1909.', 'Le verbe qui suit est « avoir », moins visible. On peut dire « fier d\'avoir réussi la traversée de cela », de la Manche : c\'est « de » + « en », donc « d\'en ».'),
    DD('h9-his-404', 4, T, 'Au Moyen Âge, on appelait le pissenlit la', 'dent', 'de lion, à cause de ses feuilles découpées en pointes.', 'C\'est un nom : les feuilles ressemblent aux dents d\'un lion. Ce vieux nom a donné le mot anglais « dandelion ». Ni un lieu, ni « de cela ».'),
    SS('h9-his-405', 4, T, 'Dans la nacelle de la montgolfière, en 1783, Pilâtre de Rozier vole sans bruit et se', 'sent', 'léger comme une plume.', '« Sans bruit » veut dire « pas de bruit ». Ici, on dirait « il se sentait léger » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-his-406', 4, T, 'Le chapitre sur la tour Eiffel commence page trois', 'cent', 'de mon livre d\'histoire.', 'C\'est le nombre, mais il sert ici à numéroter la page (la trois-centième) : « cent » ne prend alors pas de s, même après « trois ».'),
    DD('h9-his-407', 4, T, 'Dans l\'école du village, en 1885, le petit Paul montre fièrement à la maîtresse sa première', 'dent', 'de lait.', '« Dans l\'école » indique un lieu. Ici, c\'est un nom : sa première dent de lait.'),
    DD('h9-his-408', 4, T, 'Le château de Chambord ? Le roi François Ier est toujours heureux', 'd\'en', 'parler, car il aime se promener dans son grand parc.', 'On peut dire « heureux de parler de cela », du château : c\'est « d\'en ». Plus loin, « dans son parc » indique un lieu.'),
    SS('h9-his-409', 4, T, 'À la foire, le petit apprenti sent l\'odeur du pain d\'épices et il', 's\'en', 'approche à grands pas.', '« Sent » vient du verbe sentir. Ici, avec « je », on dirait « je m\'en approche » : c\'est « s\'en ».'),
    DD('h9-his-410', 4, T, 'Les maîtres verriers, qui fabriquaient les vitraux bleus de Chartres, travaillaient', 'dans', 'des ateliers proches du chantier.', 'Le mot est loin des « maîtres verriers », mais il indique un lieu : à l\'intérieur des ateliers. On écrit « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-his-101', 1, T, 'Je colle', 'mes', 'photos du château de Chambord dans mon cahier.', '« Mes » veut dire « les miennes » : au singulier, on dirait « ma photo », comme « mon cahier ». On écrit « mes ».'),
    MM('h10-his-102', 1, T, 'Pour l\'exposé, je peins', 'mes', 'propres cerfs-volants chinois.', 'Ce sont les miens : au singulier, on dirait « mon propre cerf-volant ». Devant un nom pluriel, on écrit « mes ».'),
    MM('h10-his-103', 1, T, 'Dans Mémoires d\'Hadrien, l\'empereur gouverne Rome,', 'mais', 'il aime aussi les arts.', 'On peut dire « il gouverne Rome, pourtant il aime aussi les arts » : on écrit « mais ».'),
    MM('h10-his-104', 1, T, 'La montgolfière ressemble à un gros ballon,', 'mais', 'elle emporte des passagers.', 'On peut dire « pourtant elle emporte des passagers » : le mot oppose deux idées. On écrit « mais ».'),
    MM('h10-his-105', 1, T, 'Les Gaulois écrivaient très peu,', 'mais', 'ils étaient d\'habiles forgerons.', 'On peut dire « pourtant ils étaient d\'habiles forgerons » : ça marche, c\'est donc « mais ».'),
    MM('h10-his-106', 1, T, 'Le soir, le moine', 'met', 'sa plume et son encre de côté.', 'On peut dire « le moine mettait sa plume de côté » : c\'est le verbe mettre avec « il », donc « met ».'),
    MM('h10-his-107', 1, T, 'Le maître verrier', 'met', 'du verre bleu dans son vitrail.', 'On peut dire « le verrier mettait du verre bleu » : c\'est le verbe mettre avec « il », on écrit « met ».'),
    MM('h10-his-108', 1, T, 'Pour jouer Cyrano en classe, je', 'mets', 'un faux nez et un grand chapeau.', 'On peut dire « je mettais un faux nez » : c\'est le verbe mettre avec « je », donc « mets ».'),
    MM('h10-his-109', 1, T, 'Je range', 'mes', 'livres sur les pyramides des Mayas.', 'Ce sont les miens : au singulier, on dirait « mon livre ». Devant un nom pluriel, on écrit « mes ».'),
    MM('h10-his-110', 1, T, 'Tu', 'mets', 'une couronne dorée sur ton dessin de Charlemagne.', 'On peut dire « tu mettais une couronne » : c\'est le verbe mettre avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-his-201', 2, T, 'Le château de Versailles se trouve', 'près', 'de Paris.', 'On ne peut pas dire « prêt de Paris » : le mot veut dire « pas loin » et il est suivi de « de ». C\'est « près ».'),
    PR('h10-his-202', 2, T, 'Les Gaulois bâtissaient souvent leurs villages', 'près', 'd\'une rivière.', 'Les villages ne sont pas loin de l\'eau : « prêts d\'une rivière » n\'a pas de sens. Avec « de », on écrit « près ».'),
    PR('h10-his-203', 2, T, 'Le jeune apprenti s\'assoit', 'près', 'du maître verrier.', 'L\'apprenti est tout proche : « prêt du maître » n\'a pas de sens. Le mot est suivi de « du », donc « près ».'),
    PR('h10-his-204', 2, T, 'Le parchemin du copiste est', 'prêt', ': il peut commencer à écrire.', 'Au féminin, on dirait « la page est prête » : le parchemin est préparé. On écrit « prêt ».'),
    PR('h10-his-205', 2, T, 'Le marchand de soie chinois est toujours', 'prêt', 'à montrer ses étoffes.', 'Le marchand est préparé : une marchande serait « prête à montrer ». Le mot est suivi de « à », donc « prêt ».'),
    PR('h10-his-206', 2, T, 'La montgolfière des frères Montgolfier est', 'prête', 'pour son envol.', '« Montgolfière » est un nom féminin : le ballon est préparé. On écrit « prête », avec un e.'),
    PR('h10-his-207', 2, T, 'Marie Curie est', 'prête', 'à commencer une nouvelle expérience.', 'Marie Curie est préparée : au féminin, on écrit « prête à commencer », avec un e.'),
    PR('h10-his-208', 2, T, 'Les élèves de l\'école de Jules Ferry sont', 'prêts', 'à écrire leur dictée.', 'Les élèves sont préparés : au singulier, on dirait « prêt ». Ici, c\'est masculin pluriel, donc « prêts ».'),
    PR('h10-his-209', 2, T, 'Les marins vikings sont', 'prêts', 'pour un long voyage vers l\'Islande.', 'Les marins sont préparés : c\'est masculin pluriel. On écrit « prêts », avec un s.'),
    PR('h10-his-210', 2, T, 'En Chine, la Grande Muraille passe', 'près', 'de la ville de Pékin.', 'La muraille passe tout près de la ville : « prête de la ville » n\'a pas de sens. Avec « de », c\'est « près ».'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-his-301', 3, T, 'Léonard de Vinci était peintre,', 'mais', 'c\'était aussi un inventeur qui dessinait des machines volantes et des ponts.', 'La suite est longue, mais on peut dire « pourtant c\'était aussi un inventeur » : le mot oppose deux idées. On écrit « mais ».'),
    MM('h10-his-302', 3, T, 'Ce soir, je montre à', 'mes', 'deux petites sœurs les photos des temples grecs.', 'Deux mots s\'intercalent avant le nom, mais ce sont bien les miennes : au singulier, « ma petite sœur ». Devant un nom pluriel, on écrit « mes ».'),
    MM('h10-his-303', 3, T, 'Selon un auteur romain, le druide', 'met', 'le gui qu\'il a cueilli dans un drap blanc.', 'On peut dire « le druide mettait le gui dans un drap » : c\'est le verbe mettre avec « il », donc « met ».'),
    MM('h10-his-304', 3, T, 'Cette fraise en dentelle, comme à la Renaissance, je la', 'mets', 'pour chaque spectacle.', 'Le pronom « la » s\'intercale entre « je » et le verbe. On peut dire « je la mettais » : c\'est le verbe mettre avec « je », on écrit « mets ».'),
    MM('h10-his-305', 3, T, 'Jules Verne a fait des études de droit à Paris,', 'mais', 'il a préféré écrire des romans d\'aventures.', 'La phrase est longue, mais on peut dire « pourtant il a préféré écrire » : le mot oppose deux idées. On écrit « mais ».'),
    PR('h10-his-306', 3, T, 'Les artistes de la préhistoire ont peint la grotte de Lascaux, tout', 'près', 'de la Vézère.', '« Tout » s\'intercale, mais le mot veut dire « pas loin » et il est suivi de « de » : « prêt de la Vézère » n\'a pas de sens. C\'est « près ».'),
    PR('h10-his-307', 3, T, 'Après deux ans de chantier, Gustave Eiffel est enfin', 'prêt', 'à ouvrir sa tour au public.', 'Gustave Eiffel est préparé : une femme serait « prête à ouvrir ». Le mot est suivi de « à », donc « prêt ».'),
    PR('h10-his-308', 3, T, 'Toujours', 'prête', 'à apprendre, la jeune Marie Curie passait ses soirées à étudier.', 'Le mot est placé avant le nom qu\'il accompagne : il faut lire jusqu\'à « Marie Curie ». Elle est préparée : « prête », avec un e.'),
    PR('h10-his-309', 3, T, 'Sur la nouvelle ligne de Paris à Saint-Germain, en 1837, les voyageurs sont', 'prêts', 'à monter dans le train.', 'Les voyageurs sont préparés : c\'est masculin pluriel. On écrit « prêts », avec un s.'),
    PR('h10-his-310', 3, T, 'Les enlumineurs, qui décoraient les manuscrits de petites peintures, travaillaient', 'près', 'des fenêtres pour profiter de la lumière.', 'Le sujet « enlumineurs » est au pluriel, mais le mot ne s\'accorde pas : il veut dire « pas loin » et il est suivi de « des ». C\'est « près ».'),

    // Palier 4 : pièges
    MM('h10-his-401', 4, T, 'Je mets', 'mes', 'gants, mais ils ne sont pas brodés d\'or comme ceux des rois de la Renaissance !', '« Je mets » vient de mettre, et « mais » veut dire « pourtant ». Ici, ce sont les miens : « mes ».'),
    MM('h10-his-402', 4, T, 'Le Concorde n\'était pas seulement rapide,', 'mais', 'aussi très élégant avec son long nez pointu.', 'Ici, « pourtant » sonne mal, mais le mot relie deux idées : « pas seulement…, mais aussi… ». Pas de nom pluriel après, pas de verbe mettre : c\'est « mais ».'),
    PR('h10-his-403', 4, T, 'Prêt à partir, le voyageur attend', 'près', 'de la locomotive à vapeur.', '« Prêt à partir » veut dire préparé. Ici, on ne peut pas dire « prêt de la locomotive » : c\'est « près de », pas loin.'),
    PR('h10-his-404', 4, T, 'Assise près de son rouet, la fileuse est', 'prête', 'à transformer la laine en fil.', '« Près de son rouet » veut dire pas loin. Ici, la fileuse est préparée : au féminin, c\'est « prête ».'),
    MM('h10-his-405', 4, T, 'Le pâtissier de Versailles, qui travaille près des cuisines royales chaque jour,', 'met', 'une cerise confite sur chaque gâteau.', 'Le mot est loin du « pâtissier », mais on peut dire « il mettait une cerise » : c\'est le verbe mettre, donc « met ».'),
    PR('h10-his-406', 4, T, 'Mes camarades et moi, nous sommes', 'prêts', 'pour l\'exposé sur les châteaux de la Loire.', '« Mes » veut dire « les miens ». Ici, nous sommes préparés, et le groupe est au pluriel : on écrit « prêts ».'),
    MM('h10-his-407', 4, T, 'À la cour de Louis XIV, les petits pois étaient un', 'mets', 'très à la mode.', 'Après « un », c\'est un nom : un plat, une nourriture. Ce nom s\'écrit toujours « mets », avec un s, même au singulier.'),
    PR('h10-his-408', 4, T, 'Le Mont-Saint-Michel, que les pèlerins rejoignaient à marée basse, se dresse', 'près', 'de la côte, au milieu d\'une immense baie.', 'Le mot est loin du « Mont-Saint-Michel », mais il veut dire « pas loin » et il est suivi de « de ». On écrit « près ».'),
    MM('h10-his-409', 4, T, 'Mais oui, je', 'mets', 'mes chaussures à boucles pour jouer un marquis !', '« Mais » et « mes » sont déjà là. Ici, on dirait « je mettais » : c\'est le verbe mettre avec « je », donc « mets ».'),
    PR('h10-his-410', 4, T, 'Son pinceau est tout près : la jeune poétesse japonaise est', 'prête', 'à écrire un haïku.', '« Tout près » veut dire pas loin. Ici, la poétesse est préparée : au féminin, on écrit « prête ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-his-101', 1, T, '', 'Quoique', 'la grotte de Lascaux soit très ancienne, ses couleurs sont encore vives.', 'On peut dire « bien que la grotte soit très ancienne » : ça marche, on écrit « quoique » en un seul mot.'),
    QO('h11-his-102', 1, T, 'La montgolfière s\'élève haut dans le ciel,', 'quoique', 'son ballon soit en toile et en papier.', 'On peut dire « bien que son ballon soit en toile » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-his-103', 1, T, 'Le château de Chambord est immense,', 'quoique', 'François Ier y soit peu venu.', 'On peut dire « bien que François Ier y soit peu venu » : ça marche, c\'est donc « quoique » en un seul mot.'),
    QO('h11-his-104', 1, T, 'Le Machu Picchu est très célèbre,', 'quoique', 'sa redécouverte soit assez récente.', 'On peut dire « bien que sa redécouverte soit récente » : ça marche, on écrit « quoique » en un mot.'),
    QO('h11-his-105', 1, T, '', 'Quoique', 'Louis Braille soit très jeune, il invente un alphabet de points.', 'On peut dire « bien que Louis Braille soit très jeune » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-his-106', 1, T, '', 'Quoi que', 'copie le jeune moine, il soigne chaque lettre.', 'On ne peut pas dire « bien que copie le moine » : on veut dire « peu importe ce qu\'il copie ». En deux mots.'),
    QO('h11-his-107', 1, T, 'Les troubadours chantent avec joie,', 'quoi que', 'leur demande le seigneur.', '« Bien que leur demande le seigneur » ne veut rien dire : on veut dire « peu importe ce qu\'il demande ». En deux mots.'),
    QO('h11-his-108', 1, T, 'Pasteur n\'affirme jamais', 'quoi que', 'ce soit sans faire une expérience.', '« Quoi que ce soit » veut dire « une chose, quelle qu\'elle soit » : on ne peut pas dire « bien que ce soit ». En deux mots.'),
    QO('h11-his-109', 1, T, '', 'Quoi que', 'dise le maître, les écoliers de 1900 l\'écoutent attentivement.', 'On ne peut pas dire « bien que dise le maître » : on veut dire « peu importe ce qu\'il dit ». On écrit « quoi que ».'),
    QO('h11-his-110', 1, T, 'Gustave Eiffel trouve toujours une solution,', 'quoi que', 'ses ingénieurs lui demandent.', '« Bien que ses ingénieurs lui demandent » n\'a pas de sens ici : on veut dire « peu importe ce qu\'ils demandent ». En deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-his-201', 2, T, 'Le scribe maya peint', 'quelques', 'signes sur une feuille d\'écorce.', '« Signes » est au pluriel : le mot veut dire « un petit nombre de signes ». On écrit « quelques », avec un s.'),
    QL('h11-his-202', 2, T, 'En', 'quelques', 'minutes, la montgolfière s\'élève au-dessus de Paris.', '« Minutes » est au pluriel : le mot veut dire « un petit nombre de minutes ». On écrit « quelques ».'),
    QL('h11-his-203', 2, T, 'Le jeune Viking a rangé sa flûte en os', 'quelque', 'part sur le bateau.', '« Quelque part » veut dire « dans un endroit » : il n\'y a ni pluriel ni verbe « être ». On écrit « quelque ».'),
    QL('h11-his-204', 2, T, 'Les frères Lumière préparent', 'quelque', 'chose d\'extraordinaire : le cinéma.', 'Dans « quelque chose », « quelque » s\'écrit en un mot, sans s : il n\'y a ni pluriel ni verbe « être » après.'),
    QL('h11-his-205', 2, T, 'Léonard de Vinci a vécu', 'quelque', 'temps au Clos Lucé, près d\'Amboise.', '« Quelque temps » veut dire « un certain temps » : le nom est au singulier et sans verbe « être ». En un mot.'),
    QL('h11-his-206', 2, T, '', 'Quel que', 'soit le temps, le facteur Cheval ramasse des pierres pour bâtir son palais.', 'Devant « soit », on écrit en deux mots. « Le temps » est masculin singulier : on écrit « quel que ».'),
    QL('h11-his-207', 2, T, 'Le poète japonais écrit un haïku chaque matin,', 'quel que', 'soit le froid.', 'Devant « soit », on écrit en deux mots et on accorde. « Le froid » est masculin singulier : « quel que ».'),
    QL('h11-his-208', 2, T, '', 'Quelle que', 'soit la saison, les jardins de Versailles sont superbes.', 'Devant « soit », on écrit en deux mots. « La saison » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-his-209', 2, T, 'Les bâtisseurs avancent sur le chantier,', 'quelle que', 'soit la hauteur.', '« Hauteur » est féminin singulier : devant « soit », on écrit « quelle que », en deux mots.'),
    QL('h11-his-210', 2, T, 'Le ménestrel joue', 'quelques', 'airs sur sa vielle.', '« Airs » est au pluriel : le mot veut dire « un petit nombre d\'airs ». On écrit « quelques », avec un s.'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QO('h11-his-301', 3, T, 'La tour Eiffel,', 'quoique', 'critiquée par certains artistes, est devenue le symbole de Paris.', 'Il n\'y a pas de verbe après le mot, mais on peut dire « bien que critiquée » : la tour était critiquée et elle est pourtant devenue un symbole. En un mot, « quoique ».'),
    QO('h11-his-302', 3, T, '', 'Quoi que', 'puissent demander les enfants, le vieux troubadour connaît toujours une chanson nouvelle.', 'Le sujet « les enfants » est placé après le verbe. « Bien que puissent demander les enfants » ne veut rien dire : on veut dire « peu importe ce qu\'ils demandent ». En deux mots.'),
    QO('h11-his-303', 3, T, 'Le pont du Gard tient toujours debout,', 'quoique', 'ses grosses pierres soient posées presque sans mortier.', 'On peut dire « bien que ses pierres soient posées sans mortier » : le test marche, c\'est « quoique » en un mot.'),
    QO('h11-his-304', 3, T, 'Les cuisiniers de Versailles réussissent chaque plat,', 'quoi que', 'réclame Louis XIV.', '« Bien que réclame Louis XIV » ne veut rien dire : on veut dire « peu importe ce qu\'il réclame ».'),
    QO('h11-his-305', 3, T, '', 'Quoique', 'Marco Polo ait quitté Venise à dix-sept ans, il est devenu l\'un des voyageurs les plus célèbres de l\'histoire.', 'Le verbe est au passé (« ait quitté »), mais on peut dire « bien que Marco Polo ait quitté Venise » : ça marche, on écrit « quoique » en un mot.'),
    QL('h11-his-306', 3, T, 'Le jeune Mozart, toujours', 'quelque', 'peu espiègle, a joué du clavecin à Versailles.', '« Quelque peu » veut dire « un peu » : devant le mot « peu », « quelque » ne prend jamais de s. Pas de verbe « être » ici, donc en un mot.'),
    QL('h11-his-307', 3, T, 'Dans ce manuscrit, on admire', 'quelques', 'grandes et belles lettres dorées.', 'Deux adjectifs s\'intercalent, mais le nom est « lettres », au pluriel : un petit nombre de lettres. On écrit « quelques », avec un s.'),
    QL('h11-his-308', 3, T, 'Les vitraux de la Sainte-Chapelle scintillent toujours,', 'quel que', 'soit le ciel.', 'Devant « soit », on écrit en deux mots. « Le ciel » est masculin singulier : on écrit « quel que ».'),
    QL('h11-his-309', 3, T, '', 'Quelle que', 'soit la question, Diderot cherche la réponse pour son Encyclopédie.', 'Devant « soit », on écrit en deux mots. « La question » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-his-310', 3, T, 'Pour décorer leur sapin de Noël, les Alsaciens accrochaient autrefois', 'quelques', 'petites pommes rouges.', '« Petites » s\'intercale, mais le nom est « pommes », au pluriel : un petit nombre de pommes. On écrit « quelques », avec un s.'),

    // Palier 4 : pièges
    QO('h11-his-401', 4, T, 'Quoique Lully soit très célèbre, il compose avec plaisir,', 'quoi que', 'le roi lui demande.', '« Quoique Lully soit très célèbre » veut dire « bien que ». Ici, on veut dire « peu importe ce que le roi demande » : en deux mots.'),
    QL('h11-his-402', 4, T, 'Les peintures de Lascaux ont été réalisées il y a', 'quelque', 'dix-sept mille ans.', 'Piège : « ans » est au pluriel, mais devant un nombre, « quelque » veut dire « environ » (environ 17 000 ans). Il ne change pas : « quelque », sans s.'),
    QO('h11-his-403', 4, T, '', 'Quoique', 'Léonard de Vinci fasse de la peinture, il passe aussi des heures à étudier le vol des oiseaux.', '« Fasse » rappelle « quoi que tu fasses », mais ici le verbe a déjà son complément (« de la peinture ») : on peut dire « bien que Léonard fasse de la peinture ». En un mot, « quoique ».'),
    QL('h11-his-404', 4, T, 'Quoique le chantier soit immense, les bâtisseurs de Chartres continuent,', 'quelle que', 'soit la météo.', '« Quoique » veut dire « bien que ». Ici, « la météo » est féminin singulier, devant « soit » : « quelle que ».'),
    QO('h11-his-405', 4, T, 'Le moine continue patiemment sa copie,', 'quoique', 'quelques gouttes d\'encre tachent parfois sa page.', 'On peut dire « bien que quelques gouttes tachent sa page » : c\'est « quoique ». « Quelques » va avec « gouttes ».'),
    QL('h11-his-406', 4, T, 'Avec quelques pinceaux, Claude Monet peint les nymphéas de Giverny,', 'quel que', 'soit l\'éclairage.', '« Quelques pinceaux » est au pluriel. Ici, devant « soit », l\'apostrophe cache le genre de « l\'éclairage » : on dit « un éclairage », c\'est masculin. Donc « quel que ».'),
    QO('h11-his-407', 4, T, 'Les chefs de Versailles, qui préparent des festins pour toute la cour, savent tout cuisiner,', 'quoi que', 'le roi désire.', 'Le mot est loin des « chefs » : on veut dire « peu importe ce que le roi désire ». En deux mots, « quoi que ».'),
    QL('h11-his-408', 4, T, '', 'Quelle que', 'soit l\'heure, l\'astronome maya observe la planète Vénus.', 'Devant « soit », on écrit en deux mots et on accorde. L\'apostrophe cache le genre de « l\'heure » : on dit « une heure », c\'est féminin. Donc « quelle que ».'),
    QO('h11-his-409', 4, T, 'Les premiers spectateurs des frères Lumière applaudissent,', 'quoique', 'rien ne soit en couleur sur l\'écran.', '« Rien » fait penser à « quoi » (une chose), mais on peut dire « bien que rien ne soit en couleur » : ça marche, c\'est « quoique » en un mot.'),
    QL('h11-his-410', 4, T, 'Les marchands, qui arrivent à la foire de Troyes avec leurs charrettes, offrent', 'quelques', 'dragées aux enfants.', 'Le mot est loin des « marchands », mais il va avec « dragées », au pluriel : un petit nombre de dragées, « quelques ».')
  ]);

  LettresBank.add('homo-12', [
    // Palier 1 : saisie, phrases simples
    XA('h12-his-101', 1, T, 'Étienne Montgolfier montre son ballon', 'à', 'Louis XVI.', 'On ne peut pas dire « son ballon avait Louis XVI » : c\'est la petite préposition « à », avec un accent.'),
    XE('h12-his-102', 1, T, 'Le château de Chambord', 'est', 'le plus grand château de la Loire.', 'On peut dire « Chambord était le plus grand château » : c\'est le verbe être, donc « est ».'),
    XS('h12-his-103', 1, T, 'Les vitraux de Chartres', 'sont', 'd\'un bleu célèbre.', 'On peut dire « les vitraux étaient d\'un bleu célèbre » : c\'est le verbe être, donc « sont ».'),
    XO('h12-his-104', 1, T, 'Athos, Porthos et Aramis', 'ont', 'une devise célèbre.', 'On peut dire « Athos, Porthos et Aramis avaient une devise » : c\'est le verbe avoir, donc « ont ».'),
    XU('h12-his-105', 1, T, 'Lascaux est la grotte', 'où', 'sont peints des chevaux et des cerfs.', '« Ou bien sont peints des chevaux » ne veut rien dire : le mot indique un lieu. On écrit « où », avec un accent.'),
    XC('h12-his-106', 1, T, 'En Grèce, l\'athlète', 'se', 'prépare pour les Jeux olympiques.', 'Avec « je », on dirait « je me prépare » : c\'est le verbe « se préparer », donc « se ».'),
    XR('h12-his-107', 1, T, 'Les moines ouvrent', 'leurs', 'grands livres de chants.', 'Le nom « livres » est au pluriel, et le mot est devant un nom, pas un verbe : on écrit « leurs », avec un s.'),
    XPP('h12-his-108', 1, T, 'Une locomotive à vapeur', 'peut', 'tirer de nombreux wagons.', 'On peut dire « une locomotive pouvait tirer des wagons » : c\'est le verbe pouvoir, donc « peut ».'),
    XL('h12-his-109', 1, T, 'La statue de la Liberté est', 'là', ', à l\'entrée du port de New York !', 'Le mot indique un lieu : on pourrait dire « la statue est ici, à l\'entrée du port ». On écrit « là », avec un accent.'),
    XTT('h12-his-110', 1, T, 'Les élèves apprennent', 'toutes', 'les lettres de l\'alphabet braille.', '« Les lettres » est un nom féminin pluriel : on écrit « toutes les lettres », avec -es.'),

    // Palier 2 : saisie, cartes plus récentes
    XCE('h12-his-201', 2, T, '', 'C\'est', 'Gustave Eiffel qui a donné son nom à la célèbre tour de Paris.', 'On peut dire « cela est Gustave Eiffel qui a donné son nom » : on présente l\'ingénieur, donc « c\'est ».'),
    XPT('h12-his-202', 2, T, 'Les maisons des Vikings sont', 'plutôt', 'longues et basses.', 'Cela veut dire « assez longues » : « les maisons sont plus tard longues » n\'a pas de sens. On écrit « plutôt », en un mot.'),
    XQQ('h12-his-203', 2, T, 'Les cloches de la cathédrale sonnent', 'quand', 'arrive midi.', 'On peut dire « lorsque arrive midi » : on parle du moment, donc « quand ».'),
    XQE('h12-his-204', 2, T, '', 'Quelle', 'magnifique rosace sur la façade de Notre-Dame !', 'On s\'exclame sur « rosace », un nom féminin singulier : « qu\'elle rosace » n\'a pas de sens. On écrit « quelle ».'),
    XNY('h12-his-205', 2, T, 'La bibliothèque du monastère est précieuse : on', 'n\'y', 'entre qu\'en silence.', 'On peut dire « on n\'entre là qu\'en silence » : c\'est « ne » + « y », donc « n\'y ».'),
    XSS('h12-his-206', 2, T, 'Le Concorde traversait l\'Atlantique', 'sans', 'escale en moins de quatre heures.', 'Le contraire serait « avec une escale » : le mot veut dire « pas de ». On écrit « sans ».'),
    XDD('h12-his-207', 2, T, 'Ces vieilles cartes de navigateurs sont si belles que je rêve', 'd\'en', 'dessiner une.', 'On peut dire « rêve de dessiner une de ces cartes » : c\'est « de » + « en », devant un verbe. On écrit « d\'en ».'),
    XMM('h12-his-208', 2, T, 'Louis Braille était aveugle,', 'mais', 'il lisait et jouait de l\'orgue.', 'On peut dire « pourtant il lisait et jouait de l\'orgue » : ça marche, on écrit « mais ».'),
    XPR('h12-his-209', 2, T, 'Les comédiens de Molière sont', 'prêts', 'à monter sur scène.', 'Les comédiens sont préparés : c\'est masculin pluriel, suivi de « à ». On écrit « prêts », avec un s.'),
    XA('h12-his-210', 2, T, 'Au Japon, le château de Himeji', 'a', 'des murs blancs comme les plumes d\'un héron.', 'On peut dire « le château avait des murs blancs » : c\'est le verbe avoir, donc « a », sans accent.'),

    // Palier 3 : saisie, toutes les terres
    XQO('h12-his-301', 3, T, '', 'Quoique', 'Molière fasse rire toute la cour, ses comédies font aussi réfléchir.', '« Fasse rire » pourrait faire penser à « quoi que », mais on peut dire « bien que Molière fasse rire la cour » : ça marche, « quoique » en un mot.'),
    XQL('h12-his-302', 3, T, 'André Le Nôtre dessine des jardins parfaits,', 'quel que', 'soit le terrain.', 'Devant « soit », on écrit en deux mots. « Le terrain » est masculin singulier : on écrit « quel que ».'),
    XCS('h12-his-303', 3, T, 'Marie Curie relit', 'ses', 'propres carnets, ceux de ses recherches sur le radium.', 'On dirait « son propre carnet » : les carnets sont à Marie Curie, ce sont les siens. On écrit « ses ».'),
    XE('h12-his-304', 3, T, 'Gutenberg assemble une page de lettres en métal', 'et', 'l\'imprime sur sa presse.', 'Le mot est devant un verbe, mais « Gutenberg était l\'imprime » ne veut rien dire. On peut dire « et puis l\'imprime » : il relie deux actions, c\'est « et ».'),
    XO('h12-his-305', 3, T, 'Au Moyen Âge,', 'on', 'écrivait les livres sur du parchemin.', 'On peut dire « il écrivait » : c\'est le pronom « on ». « Avaient écrivait » n\'a pas de sens.'),
    XR('h12-his-306', 3, T, 'Les enfants aiment Charles Perrault, car ses contes', 'leur', 'offrent des fées et des citrouilles magiques.', 'Devant le verbe « offrent », on peut dire « ses contes lui offrent » : le pronom personnel « leur », devant un verbe, ne prend jamais de s.'),
    XL('h12-his-307', 3, T, 'La photographie ? Nicéphore Niépce', 'l\'a', 'inventée vers 1826.', 'On peut dire « Niépce l\'avait inventée » : c\'est « l\' » + le verbe avoir, donc « l\'a ».'),
    XCE('h12-his-308', 3, T, 'En 1783, devant le roi, une montgolfière', 's\'est', 'élevée au-dessus de Versailles.', 'Avec « je », on dirait « je me suis élevé » : c\'est le verbe « s\'élever », donc « s\'est ».'),
    XTT('h12-his-309', 3, T, 'Les habitants du village sont', 'tous', 'venus voir passer le Tour de France.', 'Aucun nom ne suit le mot : il remplace « les habitants », plus haut dans la phrase. C\'est masculin pluriel : « tous ».'),
    XSS('h12-his-310', 3, T, 'Cet éventail peint plaît à la marquise, et elle', 's\'en', 'sert pour le bal.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir », donc « s\'en ».'),

    // Palier 4 : saisie, pièges
    XA('h12-his-401', 4, T, 'Le jeune copiste a', 'à', 'recopier tout un livre avant l\'hiver.', '« Le copiste a » vient du verbe avoir. Ensuite, « a avait recopier » ne marche pas : c\'est « à ».'),
    XS('h12-his-402', 4, T, 'Les visiteurs de Versailles sont émerveillés par', 'son', 'immense galerie des Glaces.', '« Sont » vient du verbe être. Ici, on peut dire « par mon immense galerie » : c\'est le possessif « son ».'),
    XU('h12-his-403', 4, T, 'Où se trouve le Machu Picchu : au Pérou', 'ou', 'au Chili ?', '« Où » ouvre la question. Ici, on peut dire « au Pérou ou bien au Chili » : c\'est « ou », sans accent.'),
    XE('h12-his-404', 4, T, 'Le pain est chaud et la soupe', 'est', 'prête dans la cuisine du château.', 'Le premier « et » relie deux idées. Ici, on peut dire « la soupe était prête » : c\'est le verbe être, donc « est ».'),
    XQE('h12-his-405', 4, T, 'Quelle passion chez Marie Curie : elle est si curieuse', 'qu\'elle', 'étudie jour et nuit.', '« Quelle passion » s\'exclame. Ici, on peut dire « si curieux qu\'il étudie » : c\'est « qu\'elle ».'),
    XQQ('h12-his-406', 4, T, 'Quand Pierre Curie mesure, Marie note les résultats ;', 'quant', 'à leur fille Irène, elle deviendra savante elle aussi.', '« Quand » veut dire « lorsque ». Ici, le mot est suivi de « à » : « pour ce qui est d\'Irène ». On écrit « quant ».'),
    XPP('h12-his-407', 4, T, 'Gutenberg peut imprimer en', 'peu', 'de temps ce qu\'un copiste écrivait en plusieurs mois.', '« Peut » vient de pouvoir. Ici, « en pouvait de temps » n\'a pas de sens : le mot veut dire « pas beaucoup ».'),
    XNY('h12-his-408', 4, T, 'Le premier ballon des Montgolfier n\'avait', 'ni', 'moteur ni hélice : l\'air chaud suffisait.', 'On écarte deux choses, le moteur et l\'hélice : on ne peut pas ajouter « là ». On écrit « ni ».'),
    XCS('h12-his-409', 4, T, 'Ses pinceaux à la main, Claude Monet observe', 'ces', 'nénuphars-ci, dans son bassin de Giverny.', '« Ses pinceaux » sont à Monet. Ici, on montre les nénuphars-ci : au singulier, « ce nénuphar-ci ». On écrit « ces ».'),
    XPR('h12-his-410', 4, T, 'Jeanne, la jeune brodeuse qui travaille au château depuis le printemps, est', 'prête', 'à présenter sa tapisserie.', 'Le mot est loin de « Jeanne », mais elle est préparée : au féminin, on écrit « prête », avec un e.')
  ]);
})();
