/** Thème cuisine : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'cuisine';
  const SN = LettresBank.maker('homo-9', 'sans-sen'), DN = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SN('h9-cui-101', 1, T, 'Mon père prépare une pâte à crêpes', 'sans', 'lait pour ma cousine allergique.', 'Le contraire serait « avec du lait » : « sans » veut dire « pas avec ». Ce n\'est ni un verbe ni un nombre : on écrit « sans ».'),
    SN('h9-cui-102', 1, T, 'Ce gâteau au chocolat se prépare', 'sans', 'four ni cuisson.', 'Le contraire serait « avec un four » : « sans » veut dire « pas avec ». On écrit donc « sans ».'),
    SN('h9-cui-103', 1, T, 'Nina goûte la sauce tomate', 'sans', 'se brûler la langue.', 'Elle goûte et ne se brûle pas : « sans » veut dire « en ne… pas ». Avec « je », on ne dirait pas « m\'en » : c\'est « sans ».'),
    SN('h9-cui-104', 1, T, 'Tom a renversé de la farine, mais il', 's\'en', 'occupe tout de suite.', 'Avec « je », on dirait « je m\'en occupe » : « s\'en » devient « m\'en ». C\'est le verbe « s\'occuper », donc « s\'en ».'),
    SN('h9-cui-105', 1, T, 'La pâtissière a oublié la vanille, mais elle', 's\'en', 'aperçoit à temps.', 'Avec « je », on dirait « je m\'en aperçois à temps » : « s\'en » devient « m\'en ». On écrit donc « s\'en ».'),
    SN('h9-cui-106', 1, T, 'Mamie a goûté ce curry indien une fois et elle', 's\'en', 'souvient encore.', 'Avec « je », on dirait « je m\'en souviens encore » : « s\'en » devient « m\'en ». C\'est le verbe « se souvenir », donc « s\'en ».'),
    SN('h9-cui-107', 1, T, 'Le cuisinier', 'sent', 'le parfum des herbes fraîches du jardin.', 'On peut dire « le cuisinier sentait le parfum des herbes » : c\'est le verbe sentir, avec le nez. On écrit « sent ».'),
    SN('h9-cui-108', 1, T, 'Toute la cuisine', 'sent', 'la cannelle et la pomme cuite.', 'On peut dire « toute la cuisine sentait la cannelle » : c\'est le verbe sentir. On écrit « sent ».'),
    SN('h9-cui-109', 1, T, 'Pour la fête de l\'école, le boulanger a cuit', 'cent', 'petits pains au lait.', 'Ici, on compte les petits pains : il y en a 100. C\'est le nombre « cent ».'),
    SN('h9-cui-110', 1, T, 'Cette recette de crème brûlée demande', 'cent', 'grammes de sucre.', 'On pèse le sucre : 100 grammes. C\'est un nombre, on écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DN('h9-cui-201', 2, T, 'Le chef verse la pâte', 'dans', 'un moule beurré.', 'On dit où va la pâte : à l\'intérieur du moule. On ne peut pas dire « de cela » ici : c\'est « dans ».'),
    DN('h9-cui-202', 2, T, 'Les madeleines seront cuites', 'dans', 'dix minutes.', 'Le mot dit dans combien de temps les madeleines seront cuites. Aucun verbe ne le suit : on écrit « dans ».'),
    DN('h9-cui-203', 2, T, '', 'Dans', 'le panier du marché, il y a des poireaux et des navets.', 'On dit où sont les légumes : à l\'intérieur du panier. Le mot n\'est pas suivi d\'un verbe : c\'est « dans ».'),
    DN('h9-cui-204', 2, T, 'Papa range les épices', 'dans', 'le placard au-dessus de l\'évier.', 'On dit où Papa range les épices : à l\'intérieur du placard. On écrit « dans ».'),
    DN('h9-cui-205', 2, T, 'Ces fraises sentent si bon que Lou a envie', 'd\'en', 'manger une poignée.', 'On peut dire « envie de manger une poignée de ces fraises » : « d\'en » est suivi du verbe « manger ». C\'est « d\'en ».'),
    DN('h9-cui-206', 2, T, 'Il reste de la soupe : Hugo est ravi', 'd\'en', 'reprendre un bol.', 'On peut dire « ravi de reprendre un bol de cette soupe » : « d\'en » est suivi du verbe « reprendre ». On écrit « d\'en ».'),
    DN('h9-cui-207', 2, T, 'Notre voisin cultive des tomates et nous a promis', 'd\'en', 'apporter un panier.', 'On peut dire « promis de nous apporter un panier de ces tomates » : « d\'en » est suivi du verbe « apporter ».'),
    DN('h9-cui-208', 2, T, 'Le pâtissier a réussi ses éclairs et il est fier', 'd\'en', 'offrir à ses clients.', 'On peut dire « fier d\'offrir de ces éclairs » : « d\'en » est suivi du verbe « offrir ». On écrit « d\'en ».'),
    DN('h9-cui-209', 2, T, 'La vieille fourchette de Mamie a perdu une', 'dent', 'en tombant sur le carrelage.', 'On parle d\'une des petites pointes de la fourchette : c\'est un nom, on peut dire « une dent ». On écrit « dent ».'),
    DN('h9-cui-210', 2, T, 'Léo croque une pomme et sent bouger sa première', 'dent', 'de lait.', 'On parle d\'une dent de lait, dans la bouche de Léo : c\'est un nom. On écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en, 5 dans / d'en
    SN('h9-cui-301', 3, T, 'Le pâtissier sort les choux du four et', 's\'en', 'va les garnir de crème.', 'Avec « je », on dirait « je m\'en vais les garnir » : « s\'en » devient « m\'en ». C\'est le verbe « s\'en aller », donc « s\'en ».'),
    SN('h9-cui-302', 3, T, 'Ma sœur mange sa soupe de potiron', 'sans', 'en laisser une goutte.', 'Elle mange et ne laisse rien : « sans » veut dire « en ne… pas ». Avec « je », il ne devient pas « m\'en » : c\'est « sans ».'),
    SN('h9-cui-303', 3, T, 'Avant de choisir un melon, le primeur en', 'sent', 'longuement la queue pour juger s\'il est mûr.', 'On peut dire « le primeur en sentait la queue » : c\'est le verbe sentir. Le « en » placé avant ne forme pas « s\'en » : on écrit « sent ».'),
    SN('h9-cui-304', 3, T, 'Pour les confitures de la semaine, les commis ont dénoyauté pas moins de', 'cent', 'abricots.', 'On compte les abricots : il y en a 100, même si le nombre est loin du début de la phrase. C\'est le nombre « cent ».'),
    SN('h9-cui-305', 3, T, 'Ce taboulé est si bon que Malik', 's\'en', 'ressert une assiette.', 'Avec « je », on dirait « je m\'en ressers une assiette » : « s\'en » devient « m\'en ». On écrit donc « s\'en ».'),
    DN('h9-cui-306', 3, T, 'Après avoir mijoté trois heures, le bœuf bourguignon repose', 'dans', 'sa lourde cocotte en fonte.', 'On dit où repose le bœuf : à l\'intérieur de la cocotte. Le mot est suivi d\'un nom, pas d\'un verbe : on écrit « dans ».'),
    DN('h9-cui-307', 3, T, 'Ces clémentines sont délicieuses, et Zoé vient', 'd\'en', 'éplucher trois.', 'On peut dire « vient d\'éplucher trois de ces clémentines » : « d\'en » est suivi du verbe « éplucher ». C\'est « d\'en ».'),
    DN('h9-cui-308', 3, T, 'Le boulanger enfourne les baguettes : elles seront prêtes', 'dans', 'un quart d\'heure.', 'Le mot dit dans combien de temps les baguettes seront prêtes. Il n\'est pas suivi d\'un verbe : c\'est « dans ».'),
    DN('h9-cui-309', 3, T, 'Ce pain est un peu dur sous la', 'dent', ', mais il est savoureux.', '« Sous la dent » : on parle de la dent qui croque le pain. C\'est un nom, on peut dire « une dent ».'),
    DN('h9-cui-310', 3, T, 'Les pommes sont nombreuses cette année : Mamie propose', 'd\'en', 'faire de la compote.', 'On peut dire « propose de faire de la compote avec ces pommes » : « d\'en » est suivi du verbe « faire ».'),

    // Palier 4 : saisie, pièges
    SN('h9-cui-401', 4, T, 'Notre chef adore le safran et', 's\'en', 'sert sans compter dans sa paella.', 'Avec « je », on dirait « je m\'en sers » : « s\'en » devient « m\'en ». Le « sans » qui suit est le contraire de « avec ».'),
    SN('h9-cui-402', 4, T, 'Mon frère s\'en va au marché', 'sans', 'sa liste de courses.', 'Le contraire serait « avec sa liste » : on écrit « sans ». Au début, « s\'en va » donnerait « je m\'en vais ».'),
    SN('h9-cui-403', 4, T, 'L\'odeur du gâteau au citron, Lucas la', 'sent', 'depuis le jardin.', 'On peut dire « Lucas la sentait depuis le jardin » : c\'est le verbe sentir, même si « la » sépare le sujet « Lucas » du verbe.'),
    SN('h9-cui-404', 4, T, 'La boulangère compte les croissants : il y en a', 'cent', ', pas un de moins !', 'On compte les croissants : il y en a 100. Le « en » est déjà écrit avant : ici, c\'est le nombre « cent ».'),
    DN('h9-cui-405', 4, T, 'Dans le placard, il y a des biscuits, et Noé a hâte', 'd\'en', 'goûter un.', 'On peut dire « hâte de goûter un de ces biscuits » : « d\'en » est suivi du verbe « goûter ». Le premier mot, lui, est « dans ».'),
    DN('h9-cui-406', 4, T, 'Les cèpes sont rares : le cuisinier, ravi d\'en avoir trouvé, les met', 'dans', 'son panier.', 'On dit où il met les cèpes : à l\'intérieur du panier. « d\'en avoir trouvé » est déjà écrit, ici c\'est « dans ».'),
    DN('h9-cui-407', 4, T, 'Avant', 'd\'en', 'servir aux invités, le chef goûte toujours sa soupe.', 'On peut dire « avant de servir de cette soupe » : « d\'en » est suivi du verbe « servir ». On écrit « d\'en ».'),
    DN('h9-cui-408', 4, T, 'Ce critique gastronomique a la', 'dent', 'dure, mais il a adoré notre tarte aux mirabelles.', '« Avoir la dent dure » veut dire « critiquer sévèrement » : dans cette expression, c\'est bien le nom « une dent ». On écrit « dent ».'),
    SN('h9-cui-409', 4, T, 'Ce gâteau sent si bon qu\'Adam', 's\'en', 'coupe une grosse part.', 'Avec « je », on dirait « je m\'en coupe une part » : « s\'en » devient « m\'en ». Le « sent » du début, lui, est le verbe sentir.'),
    DN('h9-cui-410', 4, T, 'Il y a', 'dans', 'ce couscous des pois chiches, des carottes et des navets.', 'On dit où sont les légumes : dans le couscous. Le mot n\'est pas suivi d\'un verbe : on écrit « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-cui-101', 1, T, 'Je range', 'mes', 'tabliers dans le tiroir de la cuisine.', 'On peut dire « mon tablier » : les tabliers sont à moi, ce sont les miens. On écrit « mes ».'),
    MM('h10-cui-102', 1, T, 'Pour le goûter, j\'emporte', 'mes', 'biscuits préférés au sésame.', 'On peut dire « mon biscuit préféré » : les biscuits sont les miens. On écrit « mes ».'),
    MM('h10-cui-103', 1, T, '', 'Mes', 'grands-parents vendent des légumes au marché du dimanche.', 'On peut dire « mon grand-père » : ce sont mes grands-parents à moi, les miens. On écrit « mes ».'),
    MM('h10-cui-104', 1, T, 'La tarte est un peu brûlée,', 'mais', 'elle reste délicieuse.', 'On peut dire « pourtant elle reste délicieuse » : les deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-cui-105', 1, T, 'Gargantua n\'est qu\'un bébé,', 'mais', 'il a déjà un appétit de géant !', 'On peut dire « pourtant il a déjà un appétit de géant » : bébé et géant, les idées s\'opposent. On écrit « mais ».'),
    MM('h10-cui-106', 1, T, 'Hugo voulait des cerises,', 'mais', 'la saison est déjà finie.', 'On peut dire « pourtant la saison est finie » : « pourtant » marche, on écrit « mais ».'),
    MM('h10-cui-107', 1, T, 'Bilbon', 'met', 'la table pour treize nains venus prendre le thé.', 'On peut dire « Bilbon mettait la table » : c\'est le verbe mettre, avec « il ». On écrit « met ».'),
    MM('h10-cui-108', 1, T, 'Chaque matin, Alice', 'met', 'du miel dans son yaourt.', 'On peut dire « Alice mettait du miel » : c\'est le verbe mettre. Avec « elle », on écrit « met ».'),
    MM('h10-cui-109', 1, T, 'Je', 'mets', 'une pincée de sel dans l\'eau des pâtes.', 'On peut dire « je mettais une pincée de sel » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-cui-110', 1, T, 'Tu', 'mets', 'la table pendant que je prépare la salade ?', 'On peut dire « tu mettais la table » : c\'est le verbe mettre. Avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-cui-201', 2, T, 'Le marché se tient', 'près', 'de la fontaine, sur la place.', 'Le marché n\'est pas loin de la fontaine : on ne peut pas dire « prête » ici. C\'est « près de », qui ne change jamais.'),
    PR('h10-cui-202', 2, T, 'Notre boulangerie préférée est tout', 'près', 'de l\'école.', 'La boulangerie n\'est pas loin de l\'école : « près de ». On ne peut pas la dire « préparée », donc pas « prêt ».'),
    PR('h10-cui-203', 2, T, 'Assieds-toi', 'près', 'du four pour voir lever la brioche.', 'On veut dire « pas loin du four » : c\'est « près de », qui ne change jamais. On ne pourrait pas dire « prête ».'),
    PR('h10-cui-204', 2, T, 'Le gâteau au yaourt est', 'prêt', ': on peut le démouler.', 'Le gâteau est préparé : au féminin, on dirait « la tarte est prête ». On écrit « prêt ».'),
    PR('h10-cui-205', 2, T, 'Le cuisinier est', 'prêt', 'à servir ses premiers clients.', 'Il est préparé à servir : au féminin, on dirait « la cuisinière est prête ». C\'est « prêt à ».'),
    PR('h10-cui-206', 2, T, 'La soupe de légumes est', 'prête', ', tout le monde à table !', 'La soupe est préparée : « prête » marche, et « soupe » est un nom féminin. On écrit « prête ».'),
    PR('h10-cui-207', 2, T, 'Ma sœur est', 'prête', 'à décorer le gâteau d\'anniversaire.', 'Ma sœur est préparée à décorer : c\'est « prêt à », mis au féminin pour une fille. On écrit « prête ».'),
    PR('h10-cui-208', 2, T, 'Les petits pains sont', 'prêts', 'à sortir du four.', 'Les petits pains sont préparés : c\'est « prêt », au masculin pluriel comme « les pains ». On écrit « prêts ».'),
    PR('h10-cui-209', 2, T, 'Mes deux frères sont', 'prêts', 'à éplucher les pommes de terre.', 'Mes frères sont préparés à éplucher : « prêt à », au masculin pluriel pour deux garçons. On écrit « prêts ».'),
    PR('h10-cui-210', 2, T, 'Mamie pose le panier de pêches', 'près', 'de la fenêtre.', 'Le panier est posé pas loin de la fenêtre : on ne peut pas dire « prête ». C\'est « près de ».'),

    // Palier 3 : saisie, 5 mes / mais, 5 près / prêt
    MM('h10-cui-301', 3, T, 'Je partage la pizza avec', 'mes', 'cousins et ma tante.', 'On peut dire « mon cousin » : les cousins sont les miens, comme « ma tante ». On écrit « mes ».'),
    MM('h10-cui-302', 3, T, 'Le riz au lait ne demande que trois ingrédients,', 'mais', 'il exige une cuisson lente et beaucoup de patience.', 'On peut dire « pourtant il exige une cuisson lente » : peu d\'ingrédients, mais beaucoup de patience, les idées s\'opposent. On écrit « mais ».'),
    MM('h10-cui-303', 3, T, 'Sur son étal, le maraîcher', 'met', 'en valeur ses radis, liés en petites bottes.', 'On peut dire « le maraîcher mettait en valeur ses radis » : c\'est le verbe mettre (« mettre en valeur »), avec « il ». On écrit « met ».'),
    MM('h10-cui-304', 3, T, 'Dès qu\'elles sortent du gaufrier, je', 'mets', 'les gaufres à refroidir sur une grille.', 'Le sujet « je » est séparé du début de la phrase, mais on peut dire « je mettais les gaufres » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-cui-305', 3, T, 'Le pain est encore chaud,', 'mais', 'Lina en coupe déjà une tranche.', 'On peut dire « pourtant Lina en coupe déjà une tranche » : « pourtant » marche, on écrit « mais ».'),
    PR('h10-cui-306', 3, T, 'Chaque jeudi, le marchand de fruits installe son stand tout', 'près', 'de la boulangerie, à l\'ombre des platanes.', 'Le stand n\'est pas loin de la boulangerie : c\'est « près de », qui ne change jamais. Un stand ne peut pas être « préparé » ici.'),
    PR('h10-cui-307', 3, T, 'Après une longue cuisson à la vapeur, le couscous est enfin', 'prêt', 'à être servi.', 'Le couscous est préparé à être servi : au féminin, on dirait « la semoule est prête ». C\'est « prêt à ».'),
    PR('h10-cui-308', 3, T, 'Ma tante est', 'prête', 'à nous apprendre la recette des crêpes.', 'Ma tante est préparée à nous apprendre : c\'est « prêt à », au féminin. On écrit « prête ».'),
    PR('h10-cui-309', 3, T, 'Les cookies sont', 'prêts', ', il reste à les laisser refroidir.', 'Les cookies sont préparés : c\'est « prêt », au masculin pluriel comme « les cookies ». On écrit « prêts ».'),
    PR('h10-cui-310', 3, T, 'Le bol de fraises, posé tout', 'près', 'de la crème chantilly, attire les gourmands.', 'Le bol n\'est pas loin de la crème : c\'est « près de », qui ne change jamais. On ne dirait pas « posé prêt de la crème ».'),

    // Palier 4 : saisie, pièges
    MM('h10-cui-401', 4, T, 'Je mets mon tablier,', 'mais', 'je ne trouve plus le fouet.', 'On peut dire « pourtant je ne trouve plus le fouet » : c\'est « mais ». Le « mets » du début est le verbe mettre.'),
    MM('h10-cui-402', 4, T, 'Mais où as-tu rangé', 'mes', 'moules à muffins ?', 'On peut dire « mon moule à muffins » : les moules sont les miens. Le « Mais » du début, lui, est déjà écrit.'),
    MM('h10-cui-403', 4, T, 'La paella est un', 'mets', 'très célèbre en Espagne.', 'Ici, « un mets » est un nom qui veut dire « un plat » : il prend toujours un s, même au singulier.'),
    MM('h10-cui-404', 4, T, 'Papa, qui adore les épices,', 'met', 'du cumin dans la soupe.', 'Le sujet « Papa » est loin, mais on peut dire « Papa mettait du cumin » : c\'est le verbe mettre. On écrit « met ».'),
    MM('h10-cui-405', 4, T, 'Les cerises, Inès les', 'met', 'dans un bol, mais elle en garde une pour Papa.', 'On peut dire « Inès les mettait dans un bol » : c\'est le verbe mettre, avec « elle ». On écrit « met ».'),
    PR('h10-cui-406', 4, T, 'Prête à partir, Lucie attend son frère', 'près', 'de la porte du marché.', 'Lucie attend pas loin de la porte : c\'est « près de ». Le « Prête à » du début, lui, veut dire « préparée ».'),
    PR('h10-cui-407', 4, T, 'Le plat de lasagnes, posé près de l\'évier, est', 'prêt', 'à être enfourné.', 'Le plat est préparé à cuire : au féminin, on dirait « la tarte est prête ». C\'est « prêt à ».'),
    PR('h10-cui-408', 4, T, 'Les bocaux de confiture, alignés sur l\'étagère, sont', 'prêts', 'pour la vente.', 'Les bocaux sont préparés : c\'est « prêt », au masculin pluriel comme « les bocaux ». On écrit « prêts ».'),
    PR('h10-cui-409', 4, T, 'La pâte, qui repose depuis une heure, est enfin', 'prête', '.', 'La pâte est préparée : « prête » marche, et « pâte » est un nom féminin. On écrit « prête ».'),
    PR('h10-cui-410', 4, T, 'Le lait est', 'près', 'de déborder : vite, baisse le feu !', '« Près de » suivi d\'un verbe veut dire « sur le point de » : le lait va déborder. « Prêt », lui, se construit avec « à » (prêt à servir). On écrit « près ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-cui-101', 1, T, '', 'Quoique', 'la recette soit longue, nous la préparons avec plaisir.', 'On peut dire « bien que la recette soit longue » : le sens reste le même. On écrit « quoique » en un seul mot.'),
    QO('h11-cui-102', 1, T, 'Le marché reste animé,', 'quoique', 'la pluie tombe depuis le matin.', 'On peut dire « bien que la pluie tombe » : « bien que » marche, on écrit « quoique » en un seul mot.'),
    QO('h11-cui-103', 1, T, 'Ces chips de légumes sont savoureuses,', 'quoique', 'très peu salées.', 'On peut dire « bien que très peu salées » : le sens reste le même. On écrit « quoique » en un mot.'),
    QO('h11-cui-104', 1, T, 'Mon petit frère adore les épinards,', 'quoique', 'ce soit rare à son âge.', 'On peut dire « bien que ce soit rare à son âge » : « bien que » marche. On écrit « quoique » en un seul mot.'),
    QO('h11-cui-105', 1, T, '', 'Quoique', 'nous soyons pressés, nous prenons le temps de goûter le pain.', 'On peut dire « bien que nous soyons pressés » : le sens reste le même. On écrit « quoique » en un seul mot.'),
    QO('h11-cui-106', 1, T, '', 'Quoi que', 'tu rapportes du marché, nous en ferons une bonne soupe.', 'Le sens est « quelle que soit la chose que tu rapportes » : « bien que tu rapportes » ne veut rien dire ici. En deux mots !'),
    QO('h11-cui-107', 1, T, 'Le chef sourit,', 'quoi que', 'les clients lui demandent.', 'Le sens est « quelle que soit la chose qu\'on lui demande » : « bien que » ne marche pas. On écrit « quoi que ».'),
    QO('h11-cui-108', 1, T, '', 'Quoi que', 'nous mettions dans la soupe, Mamie la trouve parfaite.', 'Le sens est « quelle que soit la chose que nous mettons » : « bien que » ne marche pas. En deux mots.'),
    QO('h11-cui-109', 1, T, 'Je serai content,', 'quoi que', 'tu prépares pour le goûter.', 'Le sens est « quelle que soit la chose que tu prépares » : « bien que tu prépares » ne marche pas. On écrit « quoi que ».'),
    QO('h11-cui-110', 1, T, 'Mon cousin goûte avec curiosité,', 'quoi que', 'le cuisinier lui propose.', 'Le sens est « quelle que soit la chose qu\'il lui propose » : « bien que » ne veut rien dire ici. En deux mots !'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-cui-201', 2, T, 'Ajoute', 'quelques', 'feuilles de menthe dans la salade de fruits.', 'Le mot est devant le nom pluriel « feuilles » et veut dire « un petit nombre » : on écrit « quelques », avec un s.'),
    QL('h11-cui-202', 2, T, 'Le boulanger a gardé', 'quelques', 'croissants pour les retardataires.', 'Devant le nom pluriel « croissants », il veut dire « un petit nombre de » : on écrit « quelques » en un mot.'),
    QL('h11-cui-203', 2, T, 'Nous avons acheté', 'quelques', 'figues fraîches au marché.', 'Il est devant le nom pluriel « figues », sans le verbe « être » : on écrit « quelques » en un mot, avec un s.'),
    QL('h11-cui-204', 2, T, 'Laisse reposer la pâte à pain', 'quelque', 'temps sous un torchon.', '« quelque temps » veut dire « un certain temps » : devant un nom au singulier, on écrit « quelque » en un mot, sans s.'),
    QL('h11-cui-205', 2, T, 'Mamie cache sa recette secrète', 'quelque', 'part dans la cuisine.', '« quelque part » veut dire « dans un endroit » : devant le nom « part », sans le verbe « être », on écrit « quelque ».'),
    QL('h11-cui-206', 2, T, 'Il faut', 'quelque', 'patience pour réussir des macarons.', '« quelque patience » veut dire « un peu de patience » : devant un nom au singulier, en un mot et sans s.'),
    QL('h11-cui-207', 2, T, 'La boulangerie ouvre tôt,', 'quel que', 'soit le jour de la semaine.', 'Devant « soit », on écrit en deux mots et on accorde avec « le jour », masculin singulier : « quel que ».'),
    QL('h11-cui-208', 2, T, '', 'Quel que', 'soit le dessert, Inès le partage avec sa sœur.', 'Devant « soit », en deux mots, accordé avec « le dessert », un nom masculin singulier : « quel que ».'),
    QL('h11-cui-209', 2, T, 'Le chef utilise des produits frais,', 'quelle que', 'soit la saison.', 'Devant « soit », on écrit en deux mots et on accorde avec « la saison », féminin singulier : « quelle que ».'),
    QL('h11-cui-210', 2, T, '', 'Quelle que', 'soit la recette, il faut bien se laver les mains.', 'Devant « soit », en deux mots, accordé avec « la recette », un nom féminin singulier : « quelle que ».'),

    // Palier 3 : saisie, 5 quoique / quoi que, 5 quelque / quel que
    QO('h11-cui-301', 3, T, 'Le pain de campagne reste savoureux,', 'quoique', 'sa croûte, un peu trop cuite, soit dure à trancher.', 'On peut dire « bien que sa croûte soit dure à trancher » : le sens reste le même malgré les mots intercalés. On écrit « quoique » en un mot.'),
    QO('h11-cui-302', 3, T, 'Ses petits-enfants se régalent,', 'quoi que', 'Mamie leur mitonne le dimanche.', '« Mitonner », c\'est cuisiner avec soin. Le sens est « quelle que soit la chose que Mamie leur mitonne » : « bien que » ne marche pas. En deux mots !'),
    QO('h11-cui-303', 3, T, 'Nous pique-niquons au bord du lac,', 'quoique', 'le ciel, chargé de gros nuages, reste menaçant.', 'On peut dire « bien que le ciel reste menaçant » : le sujet et son verbe sont séparés, mais « bien que » marche. On écrit « quoique » en un seul mot.'),
    QO('h11-cui-304', 3, T, 'Mon frère dit toujours merci,', 'quoi que', 'nous lui servions.', 'Le sens est « quelle que soit la chose que nous lui servons » : « bien que » ne veut rien dire ici. On écrit « quoi que ».'),
    QO('h11-cui-305', 3, T, 'Ce gâteau aux carottes est moelleux,', 'quoique', 'sans beurre.', 'On peut dire « bien que sans beurre » : le sens reste le même. On écrit « quoique » en un seul mot.'),
    QL('h11-cui-306', 3, T, 'Au marché couvert, nous goûtons', 'quelques', 'délicieux petits fromages de chèvre.', 'Deux adjectifs s\'intercalent, mais le mot accompagne le nom pluriel « fromages » et veut dire « un petit nombre de » : on écrit « quelques », avec un s.'),
    QL('h11-cui-307', 3, T, 'Le potager donne', 'quelque', 'chose de bon à chaque saison.', 'Devant le nom « chose », sans le verbe « être » : on écrit « quelque » en un seul mot et sans s, comme dans « quelque chose ».'),
    QL('h11-cui-308', 3, T, 'Ce plat est délicieux,', 'quel que', 'soit le pays d\'où vient la recette.', 'Devant « soit », on écrit en deux mots et on accorde avec « le pays », masculin singulier : « quel que ».'),
    QL('h11-cui-309', 3, T, '', 'Quelle que', 'soit la couleur des poivrons, ils sont bons en salade.', 'Devant « soit », en deux mots, accordé avec « la couleur », un nom féminin singulier : « quelle que ».'),
    QL('h11-cui-310', 3, T, 'Le pâtissier parsème la crème de', 'quelques', 'éclats de noisettes grillées.', 'Le mot accompagne le nom pluriel « éclats » et veut dire « un petit nombre de » : on écrit « quelques », en un mot, avec un s.'),

    // Palier 4 : saisie, pièges
    QL('h11-cui-401', 4, T, 'Quels que soient tes goûts, tu trouveras', 'quelques', 'recettes pour toi dans ce livre.', '« Quels que soient » est déjà écrit. Ici, pas de « soit » : devant le nom pluriel « recettes », on écrit « quelques ».'),
    QL('h11-cui-402', 4, T, 'Il reste quelques crêpes et,', 'quelle que', 'soit leur garniture, elles sont délicieuses.', 'Devant « soit », en deux mots, accordé avec « leur garniture », féminin singulier : « quelle que ».'),
    QO('h11-cui-403', 4, T, 'Quoi que dise le livre, Mamie fait sa pâte à sa façon,', 'quoique', 'la recette soit très précise.', '« Quoi que dise le livre » est déjà écrit. Ici, on peut dire « bien que la recette soit précise » : c\'est « quoique ».'),
    QO('h11-cui-404', 4, T, 'Si tu as besoin de', 'quoi que', 'ce soit pour ta recette, demande à Mamie.', '« Quoi que ce soit » veut dire « n\'importe quelle chose » : « bien que ce soit » ne veut rien dire ici. Cette expression s\'écrit toujours en deux mots.'),
    QL('h11-cui-405', 4, T, 'Le chef ajoute quelque chose de sucré,', 'quel que', 'soit le plat.', '« quelque chose » est déjà écrit. Ici, devant « soit », en deux mots, accordé avec « le plat » : « quel que ».'),
    QL('h11-cui-406', 4, T, 'Ce matin, la boulangerie a vendu', 'quelque', 'deux cents croissants.', 'Devant un nombre, « quelque » veut dire « environ » : il ne se rapporte pas à « croissants » et reste invariable, sans s. Piège : on n\'écrit pas « quelques ».'),
    QL('h11-cui-407', 4, T, 'Le pâtissier, malgré sa longue journée, prépare encore', 'quelques', 'tartelettes.', 'Le nom pluriel « tartelettes » est juste après, sans « soit » : on écrit « quelques » en un mot, avec un s.'),
    QO('h11-cui-408', 4, T, '', 'Quoique', 'préparée en un quart d\'heure, cette ratatouille a le goût des longues cuissons d\'été.', 'Le verbe est sous-entendu : « bien qu\'elle soit préparée en un quart d\'heure ». « Bien que » marche, on écrit « quoique » en un mot.'),
    QO('h11-cui-409', 4, T, '', 'Quoi que', 'puisse en penser le chef, Lou ajoute une pointe de piment.', 'Le sujet « le chef » est placé après le verbe. Le sens est « quelle que soit la chose que le chef puisse en penser » : « bien que » ne marche pas. En deux mots !'),
    QL('h11-cui-410', 4, T, 'La sauce est', 'quelque', 'peu épicée, mais les enfants l\'adorent.', '« quelque peu » veut dire « un peu » : pas de « soit » ni de nom pluriel, on écrit « quelque » en un mot, sans s.')
  ]);

  // La Tour du Grand Piège : toutes les cartes, en saisie
  const AA = LettresBank.maker('homo-12', 'a-a'), EE = LettresBank.maker('homo-12', 'et-est');
  const SO = LettresBank.maker('homo-12', 'son-sont'), ON = LettresBank.maker('homo-12', 'on-ont');
  const OU = LettresBank.maker('homo-12', 'ou-ou'), CSE = LettresBank.maker('homo-12', 'ce-se');
  const LA = LettresBank.maker('homo-12', 'la-la'), LE = LettresBank.maker('homo-12', 'leur-leurs');
  const ZCS = LettresBank.maker('homo-12', 'ces-ses'), ZCE = LettresBank.maker('homo-12', 'cest-sest');
  const ZPT = LettresBank.maker('homo-12', 'plus-tot'), ZQQ = LettresBank.maker('homo-12', 'quand-quant');
  const ZTT = LettresBank.maker('homo-12', 'tout-tous'), ZQE = LettresBank.maker('homo-12', 'quel-quelle');
  const ZPP = LettresBank.maker('homo-12', 'peu-peut'), ZNY = LettresBank.maker('homo-12', 'ni-ny');
  const ZSN = LettresBank.maker('homo-12', 'sans-sen'), ZDN = LettresBank.maker('homo-12', 'dans-den');
  const ZMM = LettresBank.maker('homo-12', 'mes-mais'), ZPR = LettresBank.maker('homo-12', 'pres-pret');
  const ZQO = LettresBank.maker('homo-12', 'quoique'), ZQL = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1
    AA('h12-cui-101', 1, T, 'La marchande', 'a', 'pesé trois kilos de carottes.', 'On peut dire « la marchande avait pesé trois kilos » : c\'est le verbe avoir. On écrit « a », sans accent.'),
    EE('h12-cui-102', 1, T, 'Le pain au chocolat', 'est', 'encore tiède.', 'On peut dire « le pain au chocolat était encore tiède » : c\'est le verbe être. On écrit « est ».'),
    SO('h12-cui-103', 1, T, 'Les tickets d\'or de Willy Wonka', 'sont', 'très rares.', 'On peut dire « les tickets étaient très rares » : c\'est le verbe être. On écrit « sont ».'),
    ON('h12-cui-104', 1, T, 'Mes voisins', 'ont', 'planté des fraisiers dans leur jardin.', 'On peut dire « mes voisins avaient planté des fraisiers » : c\'est le verbe avoir. On écrit « ont ».'),
    OU('h12-cui-105', 1, T, 'Tu préfères une crêpe au sucre', 'ou', 'au miel ?', 'On peut dire « au sucre ou bien au miel » : c\'est un choix entre deux crêpes. On écrit « ou », sans accent.'),
    CSE('h12-cui-106', 1, T, 'Le cuisinier', 'se', 'lave les mains avant de cuisiner.', 'Avec « je », on dirait « je me lave les mains » : « me » marche, donc c\'est « se ».'),
    LA('h12-cui-107', 1, T, 'Le panier de légumes est', 'là', ', sur la table.', 'On peut dire « le panier est ici, sur la table » : « ici » marche, c\'est un lieu. On écrit « là », avec un accent.'),
    LE('h12-cui-108', 1, T, 'Les enfants mangent', 'leur', 'goûter dans le jardin.', 'Chaque enfant a un seul goûter, et « goûter » est au singulier : « leur » reste sans s.'),
    ZCS('h12-cui-109', 1, T, 'Regarde', 'ces', 'belles aubergines violettes, là-bas sur l\'étal !', 'Au singulier, on dirait « cette belle aubergine, là-bas » : on la montre du doigt. On écrit « ces ».'),
    ZPT('h12-cui-110', 1, T, 'Le boulanger se lève', 'plus tôt', 'que tout le monde.', 'On peut dire le contraire : « se lève plus tard que tout le monde ». On écrit donc « plus tôt », en deux mots.'),

    // Palier 2
    ZCE('h12-cui-201', 2, T, '', 'C\'est', 'l\'heure de sortir le gâteau du four.', 'On peut dire « cela est l\'heure de sortir le gâteau » : « cela est » marche. On écrit « c\'est ».'),
    ZQQ('h12-cui-202', 2, T, '', 'Quand', 'la soupe bout, baisse un peu le feu.', 'On peut dire « lorsque la soupe bout » : « lorsque » marche, on parle d\'un moment. On écrit « quand ».'),
    ZTT('h12-cui-203', 2, T, 'Nous avons mangé', 'toute', 'la tarte aux myrtilles.', 'Le nom qui suit est « la tarte », féminin singulier : on écrit « toute ».'),
    ZQE('h12-cui-204', 2, T, '', 'Quelle', 'bonne odeur de vanille dans la cuisine !', 'On ne peut pas dire « qu\'il bonne odeur » : le mot accompagne « odeur », féminin singulier. On écrit « quelle ».'),
    ZPP('h12-cui-205', 2, T, 'Ajoute un', 'peu', 'de sucre dans la compote.', 'On ne peut pas dire « un pouvait de sucre » : ce n\'est pas le verbe pouvoir. « un peu » veut dire « une petite quantité ».'),
    ZNY('h12-cui-206', 2, T, 'Il', 'n\'y', 'a plus une seule clémentine dans la corbeille.', 'Le « y » veut dire « là » : il ne reste rien dans la corbeille. On écrit « n\'y », comme dans « il n\'y a pas ».'),
    ZSN('h12-cui-207', 2, T, 'Ce pain plat se prépare', 'sans', 'levure.', 'Le contraire serait « avec de la levure » : « sans » veut dire « pas avec ». On écrit « sans ».'),
    ZDN('h12-cui-208', 2, T, 'Les pêches mûrissent', 'dans', 'une corbeille au soleil.', 'On dit où mûrissent les pêches : à l\'intérieur de la corbeille. Aucun verbe ne suit : c\'est « dans ».'),
    ZMM('h12-cui-209', 2, T, 'Elle', 'met', 'des olives noires sur la pizza.', 'On peut dire « elle mettait des olives » : c\'est le verbe mettre. Avec « elle », on écrit « met ».'),
    ZPR('h12-cui-210', 2, T, 'Le thé à la menthe est', 'prêt', ', tu peux le servir.', 'Le thé est préparé : au féminin, on dirait « la tisane est prête ». On écrit « prêt ».'),

    // Palier 3
    ZQO('h12-cui-301', 3, T, '', 'Quoique', 'la cuisine soit petite, nous y préparons de grands repas.', 'On peut dire « bien que la cuisine soit petite » : le sens reste le même. On écrit « quoique » en un mot.'),
    ZQL('h12-cui-302', 3, T, 'Je fais revenir à feu vif', 'quelques', 'champignons des bois avec une gousse d\'ail.', 'Le mot accompagne le nom pluriel « champignons » et veut dire « un petit nombre de » : on écrit « quelques », avec un s.'),
    AA('h12-cui-303', 3, T, 'La pâte à brioche, oubliée près du radiateur,', 'a', 'doublé de volume en une heure.', 'Le sujet « la pâte » est loin, mais on peut dire « la pâte avait doublé de volume » : c\'est le verbe avoir. On écrit « a », sans accent.'),
    ZCE('h12-cui-304', 3, T, 'Le pâtissier', 's\'est', 'levé à quatre heures pour faire les croissants.', 'Avec « je », on dirait « je me suis levé » : c\'est le verbe « se lever ». On écrit « s\'est ».'),
    ON('h12-cui-305', 3, T, 'Au Japon,', 'on', 'mange souvent le riz avec des baguettes.', 'On ne peut pas dire « avaient mange » : ce n\'est pas le verbe avoir. « on » veut dire « les gens », comme « il ».'),
    LE('h12-cui-306', 3, T, 'Les pâtissiers sortent', 'leurs', 'plateaux de macarons du four.', 'Le nom « plateaux » est au pluriel : chacun a plusieurs plateaux. On écrit « leurs », avec un s.'),
    ZTT('h12-cui-307', 3, T, 'Les cuisiniers se sont', 'tous', 'réunis autour du chef pour goûter la sauce.', 'Aucun nom ne suit : le mot reprend « les cuisiniers », masculin pluriel, et on entend le s final. On écrit « tous ».'),
    ZQQ('h12-cui-308', 3, T, '', 'Quant', 'aux fraises, nous les mangerons au dessert.', 'On ne peut pas dire « lorsque aux fraises » : on veut dire « pour ce qui est des fraises ». On écrit « quant », comme dans « quant à ».'),
    ZNY('h12-cui-309', 3, T, 'Ce gâteau n\'a', 'ni', 'œufs ni beurre, et il est délicieux.', 'On ne peut pas ajouter « là » ici : on dit qu\'il n\'a pas d\'œufs et pas de beurre. On écrit « ni », comme le second.'),
    ZMM('h12-cui-310', 3, T, 'Le gratin est brûlant,', 'mais', 'tout le monde a hâte d\'y goûter.', 'On peut dire « pourtant tout le monde a hâte d\'y goûter » : « pourtant » marche, on écrit « mais ».'),

    // Palier 4
    AA('h12-cui-401', 4, T, 'Le pâtissier', 'a', 'à décorer cent gâteaux avant midi.', 'On peut dire « le pâtissier avait à décorer » : c\'est le verbe avoir. Le « à » qui suit ne passe pas à l\'imparfait.'),
    EE('h12-cui-402', 4, T, 'Le chef goûte la sauce', 'et', 'il est content : elle est parfaite.', 'On ne peut pas dire « la sauce était il est content » : le mot relie deux idées. On écrit « et ».'),
    SO('h12-cui-403', 4, T, 'Les croissants que la boulangère vient de cuire', 'sont', 'encore chauds.', 'Le sujet « les croissants » est loin, mais on peut dire « les croissants étaient encore chauds ». On écrit « sont ».'),
    ZCS('h12-cui-404', 4, T, 'Chaque matin, avant l\'aube, le boulanger allume son four et façonne', 'ses', 'pâtons un par un.', 'Les pâtons sont les morceaux de pâte à pain. Au singulier, on dirait « son pâton » : ce sont les siens, à lui, on ne les montre pas du doigt. On écrit « ses ».'),
    ZCE('h12-cui-405', 4, T, 'Ce cuisinier sait faire des sushis :', 'c\'est', 'sa spécialité.', 'On peut dire « cela est sa spécialité » : c\'est « c\'est ». Le « sait » du début vient du verbe savoir.'),
    ZPT('h12-cui-406', 4, T, 'Je prendrais', 'plutôt', 'une tarte aux pommes qu\'une tarte au citron.', 'On ne peut pas dire « plus tard une tarte » : on veut dire « de préférence ». On écrit « plutôt », en un mot.'),
    ZQE('h12-cui-407', 4, T, 'Cette soupe est si bonne', 'qu\'elle', 'a disparu en dix minutes.', 'Pour un plat masculin, on dirait « si bon qu\'il a disparu » : « qu\'il » marche, donc c\'est « qu\'elle ».'),
    ZPP('h12-cui-408', 4, T, 'Le pain', 'peut', 'attendre un peu avant d\'être tranché.', 'On peut dire « le pain pouvait attendre un peu » : c\'est le verbe pouvoir. Le « peu » qui suit, lui, n\'a pas de t.'),
    ZDN('h12-cui-409', 4, T, 'Il y a des noix dans le placard : Léa a envie', 'd\'en', 'casser quelques-unes.', 'On peut dire « envie de casser quelques-unes de ces noix » : « d\'en » est suivi du verbe « casser ».'),
    LA('h12-cui-410', 4, T, 'La galette des rois, Papa', 'l\'a', 'partagée en huit parts.', 'On peut dire « Papa l\'avait partagée en huit parts » : « l\'avait » marche, c\'est le verbe avoir. On écrit « l\'a ».')
  ]);
})();
