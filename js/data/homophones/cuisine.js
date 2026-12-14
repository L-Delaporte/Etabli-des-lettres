/** Thème cuisine : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'cuisine';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : a / à / as / ah (QCM)
    A('h1-cui-101', 1, T, 'La boulangère', 'a', 'sorti les croissants du four.'),
    A('h1-cui-102', 1, T, 'Papi', 'a', 'cueilli des fraises dans le potager.'),
    A('h1-cui-103', 1, T, 'Willy Wonka', 'a', 'une rivière de chocolat dans sa chocolaterie.'),
    A('h1-cui-104', 1, T, 'Nous mangeons une glace', 'à', 'la pistache sur la terrasse.'),
    A('h1-cui-105', 1, T, 'Le marché ouvre', 'à', 'huit heures tous les samedis.'),
    A('h1-cui-106', 1, T, 'Tom épluche les carottes', 'à', 'l\'aide d\'un économe.'),
    A('h1-cui-107', 1, T, 'Tu', 'as', 'battu les œufs en neige comme un vrai chef !'),
    A('h1-cui-108', 1, T, 'Est-ce que tu', 'as', 'pensé à acheter de la farine ?'),
    A('h1-cui-109', 1, T, '', 'Ah', ', voilà enfin les crêpes au chocolat !'),
    // Palier 2 : et / est / es / ai (QCM)
    E('h1-cui-201', 2, T, 'La pâte à pizza, pétrie le matin même,', 'est', 'prête à être étalée.'),
    E('h1-cui-202', 2, T, 'Le potiron, avec sa chair orange et sucrée,', 'est', 'parfait pour une soupe d\'automne.'),
    E('h1-cui-203', 2, T, 'Ce couscous aux légumes et aux pois chiches', 'est', 'un vrai régal.'),
    E('h1-cui-204', 2, T, 'Au marché du samedi, nous avons choisi des pêches bien mûres', 'et', 'quelques abricots dorés.'),
    E('h1-cui-205', 2, T, 'Lave les radis sous l\'eau froide', 'et', 'coupe-les en fines rondelles.'),
    E('h1-cui-206', 2, T, 'Le chef sourit', 'et', 'pose une feuille de basilic sur chaque assiette.'),
    E('h1-cui-207', 2, T, 'Avec tes piles dorées et moelleuses, tu', 'es', 'le roi des pancakes, Hugo !'),
    E('h1-cui-208', 2, T, 'Pour le goûter de mercredi, j\'', 'ai', 'préparé une salade de fruits frais.'),
    E('h1-cui-209', 2, T, 'Le pain d\'épices', 'est', 'parfumé à la cannelle et au miel.'),
    // Palier 3 : a / à et et / est mélangés (saisie)
    A('h1-cui-301', 3, T, 'Le cuisinier, après avoir goûté la sauce,', 'a', 'ajouté une pincée de fleur de sel.'),
    A('h1-cui-302', 3, T, 'Ma tante a toujours un pot de confiture', 'à', 'la rhubarbe dans son placard.'),
    E('h1-cui-303', 3, T, 'La mangue, rapportée du marché lundi,', 'est', 'enfin assez mûre pour être dégustée.'),
    E('h1-cui-304', 3, T, 'Le boulanger pétrit la pâte', 'et', 'la laisse reposer toute la nuit.'),
    A('h1-cui-305', 3, T, 'Pour ton premier essai, tu', 'as', 'réussi un soufflé au fromage parfaitement gonflé !'),
    E('h1-cui-306', 3, T, 'Je goûte le velouté de champignons', 'et', 'je le trouve délicieux.'),
    A('h1-cui-307', 3, T, 'Pendant que la compote de pommes mijote', 'à', 'feu doux, Papi a le temps de lire un chapitre.'),
    E('h1-cui-308', 3, T, 'Le marchand de légumes, qui nous connaît depuis des années,', 'est', 'toujours de bonne humeur.'),
    E('h1-cui-309', 3, T, 'Aujourd\'hui, c\'est toi qui', 'es', 'chargé de dresser la table.'),
    // Palier 4 : pièges (saisie)
    A('h1-cui-401', 4, T, 'Léo', 'a', 'à préparer le dessert pour toute la famille.'),
    A('h1-cui-402', 4, T, 'Mamie a', 'à', 'cœur de cuisiner avec des légumes de saison.'),
    A('h1-cui-403', 4, T, '', 'À', 'midi, toute la classe déguste une tarte aux poireaux.'),
    E('h1-cui-404', 4, T, 'Le secret d\'une mayonnaise bien ferme et onctueuse', 'est', 'de verser l\'huile goutte à goutte.', 'Le sujet est loin du verbe et contient lui-même « et » : on peut dire « le secret était de verser… », donc « est ».'),
    A('h1-cui-405', 4, T, 'Ce dessert est', 'à', 'la fois croquant et fondant.'),
    A('h1-cui-406', 4, T, 'Dans ce gâteau, il y a', 'à', 'peine cent grammes de sucre.', 'Avec « avait », on obtiendrait « il y a avait peine », qui ne veut rien dire. « À peine » (presque pas) prend l\'accent, même juste après « il y a ».'),
    E('h1-cui-407', 4, T, 'Le gâteau que Paul a apporté', 'est', 'au chocolat et à la noisette.'),
    E('h1-cui-408', 4, T, '', 'Est', '-ce que la soupe est assez chaude ?'),
    E('h1-cui-409', 4, T, 'Moelleux', 'et', 'parfumé, ce cake disparaît toujours en quelques minutes.', 'La phrase commence par deux adjectifs reliés : on peut dire « moelleux et puis parfumé », donc « et ».')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : son / sont / on / ont (QCM)
    S('h2-cui-101', 1, T, 'Les tomates du jardin', 'sont', 'rouges et bien juteuses.'),
    S('h2-cui-102', 1, T, 'Le chef range', 'son', 'couteau dans le tiroir.'),
    O('h2-cui-103', 1, T, 'Le dimanche,', 'on', 'prépare des gaufres en famille.'),
    O('h2-cui-104', 1, T, 'Mes cousins', 'ont', 'cueilli des cerises tout l\'après-midi.'),
    S('h2-cui-105', 1, T, 'Les épices', 'sont', 'rangées dans de petits pots colorés.'),
    S('h2-cui-106', 1, T, 'Karim verse', 'son', 'jus d\'orange dans un grand verre.'),
    O('h2-cui-107', 1, T, 'Chez le Chapelier fou,', 'on', 'prend un thé qui ne finit jamais.'),
    O('h2-cui-108', 1, T, 'Les apprentis', 'ont', 'décoré le gâteau d\'anniversaire avec des fraises.'),
    S('h2-cui-109', 1, T, 'Les poivrons farcis', 'sont', 'enfin prêts.'),
    // Palier 2 : son / sont (saisie)
    S('h2-cui-201', 2, T, 'D\'un geste rapide, le pizzaiolo lance', 'son', 'disque de pâte dans les airs.'),
    S('h2-cui-202', 2, T, 'Ces bananes bien tachetées', 'sont', 'parfaites pour un gâteau moelleux.'),
    S('h2-cui-203', 2, T, 'Pressée de goûter, Inès a oublié', 'son', 'tablier sur le dossier de la chaise.'),
    S('h2-cui-204', 2, T, 'Les invités, assis autour de la grande table,', 'sont', 'ravis de goûter le curry de légumes.'),
    S('h2-cui-205', 2, T, 'Le chef japonais roule', 'son', 'riz dans une feuille d\'algue.'),
    S('h2-cui-206', 2, T, 'Les pommes de terre', 'sont', 'cuites quand la pointe du couteau s\'enfonce facilement.'),
    S('h2-cui-207', 2, T, 'Chaque matin, Nadia boit', 'son', 'chocolat chaud en lisant.'),
    S('h2-cui-208', 2, T, 'Dans ce restaurant, les plats', 'sont', 'faits avec des produits de la région.'),
    S('h2-cui-209', 2, T, 'Chaque soir, le jardinier arrose avec soin', 'son', 'carré de fines herbes.'),
    // Palier 3 : on / ont (saisie)
    O('h2-cui-301', 3, T, 'Dans les trattorias de Rome,', 'on', 'sert souvent les pâtes avant le plat de viande ou de poisson.'),
    O('h2-cui-302', 3, T, 'Les enfants, ravis de mettre la main à la pâte,', 'ont', 'pétri le pain eux-mêmes.'),
    O('h2-cui-303', 3, T, 'Quand le gâteau est doré,', 'on', 'le laisse refroidir sur une grille.'),
    O('h2-cui-304', 3, T, 'Mes grands-parents, qui adorent jardiner,', 'ont', 'un grand potager plein de courgettes.'),
    O('h2-cui-305', 3, T, 'Les voisins nous', 'ont', 'offert un panier de prunes.'),
    O('h2-cui-306', 3, T, 'Ce soir,', 'on', 'goûte un plat marocain : le tajine aux abricots.'),
    O('h2-cui-307', 3, T, 'Les chefs du concours', 'ont', 'trente minutes pour inventer un dessert.'),
    O('h2-cui-308', 3, T, 'Avec du lait et du riz,', 'on', 'prépare un délicieux riz au lait.'),
    O('h2-cui-309', 3, T, 'Les crêpes que tu as préparées ce matin', 'ont', 'un goût de vanille irrésistible.'),
    // Palier 4 : pièges (saisie)
    S('h2-cui-401', 4, T, 'Les beignets', 'sont', '-ils déjà prêts ?'),
    O('h2-cui-402', 4, T, '', 'Ont', '-ils pensé à acheter du pain ?'),
    S('h2-cui-403', 4, T, 'Quels', 'sont', 'les ingrédients de ta fameuse ratatouille ?', 'Le sujet « les ingrédients » est placé après le verbe : on peut dire « quels étaient les ingrédients ? », donc « sont ».'),
    S('h2-cui-404', 4, T, 'Le sel et le poivre', 'sont', 'posés au milieu de la table.', 'Deux noms au singulier reliés par « et » forment un sujet pluriel : « ils étaient posés », donc « sont ».'),
    O('h2-cui-405', 4, T, 'Mes amis et moi,', 'on', 'adore préparer des sushis ensemble.'),
    O('h2-cui-406', 4, T, 'Tiens,', 'on', 'a encore assez de farine pour une fournée !'),
    O('h2-cui-407', 4, T, 'Le gâteau est si bon qu\'', 'on', 'en reprend une part.'),
    S('h2-cui-408', 4, T, 'Le petit chef présente fièrement', 'son', 'omelette aux herbes.'),
    O('h2-cui-409', 4, T, 'Les pâtissiers qui', 'ont', 'gagné le concours offrent des macarons à tout le monde.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : ou / où / ce / se (QCM)
    U('h3-cui-101', 1, T, 'Tu veux du miel', 'ou', 'de la confiture sur ta tartine ?'),
    U('h3-cui-102', 1, T, '', 'Où', 'as-tu rangé le fouet ?'),
    C('h3-cui-103', 1, T, '', 'Ce', 'potage aux carottes est très doux.'),
    C('h3-cui-104', 1, T, 'Les cuisiniers', 'se', 'lavent les mains avant de commencer.'),
    U('h3-cui-105', 1, T, 'Pour le dessert, on choisit une poire', 'ou', 'une pomme.'),
    U('h3-cui-106', 1, T, 'Voici la ferme', 'où', 'nous achetons nos œufs.'),
    C('h3-cui-107', 1, T, 'Goûte', 'ce', 'fromage de chèvre, il est fondant !'),
    C('h3-cui-108', 1, T, 'Le caramel', 'se', 'colore doucement dans la casserole.'),
    C('h3-cui-109', 1, T, 'Mamie m\'a appris', 'ce', 'tour de main pour plier les raviolis.'),
    C('h3-cui-110', 1, T, 'Heidi et son grand-père', 'se', 'régalent de fromage.'),
    // Palier 2 : ou / où (saisie)
    U('h3-cui-201', 2, T, 'Pour accompagner le poulet, préfères-tu les haricots verts', 'ou', 'les petits pois ?'),
    U('h3-cui-202', 2, T, 'La cuisine est la pièce', 'où', 'toute la famille aime se retrouver.'),
    U('h3-cui-203', 2, T, 'Ajoute deux', 'ou', 'trois feuilles de menthe dans la citronnade.'),
    U('h3-cui-204', 2, T, 'Le chef nous a montré', 'où', 'il range ses précieuses gousses de vanille.'),
    U('h3-cui-205', 2, T, 'Le chef sert le poisson grillé avec du riz', 'ou', 'des légumes vapeur.'),
    U('h3-cui-206', 2, T, 'Le marché', 'où', 'nous allons vend des mangues délicieuses.'),
    U('h3-cui-207', 2, T, 'Au goûter, Sami mange une crêpe', 'ou', 'une gaufre, selon son envie.'),
    U('h3-cui-208', 2, T, 'Montre-moi', 'où', 'tu ranges les épices.'),
    U('h3-cui-209', 2, T, 'Faut-il du sucre roux', 'ou', 'du sucre blanc pour ce crumble ?'),
    U('h3-cui-210', 2, T, 'Nous visitons la fromagerie', 'où', 'l\'on fabrique le comté.'),
    // Palier 3 : ce / se (saisie)
    C('h3-cui-301', 3, T, 'Le pâtissier recouvre lentement', 'ce', 'gâteau d\'un glaçage au chocolat.'),
    C('h3-cui-302', 3, T, 'Le chocolat, disent les pâtissiers,', 'se', 'travaille mieux quand il est tiède.'),
    C('h3-cui-303', 3, T, 'Mon frère se sert une tranche de', 'ce', 'pain aux noix tout chaud.'),
    C('h3-cui-304', 3, T, 'Les crêpes', 'se', 'mangent avec du sucre, du miel ou de la confiture.'),
    C('h3-cui-305', 3, T, 'Pour', 'ce', 'pique-nique, nous préparons des sandwichs au concombre.'),
    C('h3-cui-306', 3, T, 'Ma petite sœur, qui adore les légumes secs,', 'se', 'régale avec sa soupe de lentilles.'),
    C('h3-cui-307', 3, T, '', 'Ce', 'midi, la cantine sert un hachis parmentier.'),
    C('h3-cui-308', 3, T, 'Au bout de quelques minutes, la sauce', 'se', 'met à épaissir doucement.'),
    C('h3-cui-309', 3, T, 'Sens', 'ce', 'parfum de cannelle qui vient de la cuisine !'),
    C('h3-cui-310', 3, T, 'Les deux chefs', 'se', 'partagent le travail : l\'un coupe, l\'autre fait cuire.'),
    // Palier 4 : pièges (saisie)
    U('h3-cui-401', 4, T, 'Je me souviens du jour', 'où', 'j\'ai fait mon premier pain.'),
    U('h3-cui-402', 4, T, 'D\'', 'où', 'viennent ces dattes si sucrées ?', 'Dans « d\'où », le mot demande de quel lieu viennent les dattes : il ne veut pas dire « ou bien », il prend donc l\'accent.'),
    C('h3-cui-403', 4, T, 'Les enfants font des sablés pour', 'se', 'régaler au goûter.'),
    C('h3-cui-404', 4, T, 'Raconte-moi', 'ce', 'que tu as mis dans cette sauce.'),
    C('h3-cui-405', 4, T, 'Le chef explique', 'ce', 'qui rend la pâte bien légère.'),
    U('h3-cui-406', 4, T, 'À l\'heure', 'où', 'le pain sort du four, la rue sent bon.'),
    C('h3-cui-407', 4, T, 'Il faut laisser la pâte', 'se', 'reposer une heure.'),
    U('h3-cui-408', 4, T, 'Salé', 'ou', 'sucré, ce plat plaît à tout le monde.'),
    C('h3-cui-409', 4, T, 'Sur', 'ce', 'plateau, chacun choisit ce qu\'il préfère.'),
    U('h3-cui-410', 4, T, 'Partout', 'où', 'nous voyageons, nous goûtons les spécialités du pays.', 'Dans « partout où », le mot désigne des lieux : on ne peut pas le remplacer par « ou bien », donc « où ».')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : la / l'a / là / las (QCM)
    L('h4-cui-101', 1, T, 'Mélanie coupe', 'la', 'baguette en tranches fines.'),
    L('h4-cui-102', 1, T, 'Le chef pose délicatement', 'la', 'cerise sur le gâteau.'),
    L('h4-cui-103', 1, T, 'Cette tarte ? Mon oncle', 'la', 'prépare chaque dimanche.'),
    L('h4-cui-104', 1, T, 'Ce pot de miel ? Le voisin', 'l\'a', 'rapporté de la montagne.'),
    L('h4-cui-105', 1, T, 'Le bouillon ? Papi', 'l\'a', 'relevé avec du gingembre.'),
    L('h4-cui-106', 1, T, 'Pose les courgettes', 'là', ', à côté de l\'évier.'),
    L('h4-cui-107', 1, T, 'Le marchand de fromages s\'installe', 'là', 'tous les jeudis.'),
    L('h4-cui-108', 1, T, 'Mets le saladier ici et les assiettes', 'là', '.'),
    L('h4-cui-109', 1, T, 'Le soir, le cuisinier se sent', 'las', ', mais heureux.'),
    L('h4-cui-110', 1, T, 'Le marchand nous offre', 'la', 'dernière part de quiche.'),
    // Palier 2 : la / l'a / là (saisie)
    L('h4-cui-201', 2, T, 'Avec son petit couteau, Nina épluche', 'la', 'grosse mangue bien mûre.'),
    L('h4-cui-202', 2, T, 'Mon père a acheté un melon et il', 'l\'a', 'coupé en quartiers.'),
    L('h4-cui-203', 2, T, 'Le rayon des fruits exotiques ? C\'est par', 'là', '.'),
    L('h4-cui-204', 2, T, 'Cette recette, Grand-mère', 'la', 'connaît par cœur.'),
    L('h4-cui-205', 2, T, 'Le sel ? Maxime', 'l\'a', 'oublié dans la salade.'),
    L('h4-cui-206', 2, T, 'Le goûter vous attend', 'là', ', sur la table du jardin !'),
    L('h4-cui-207', 2, T, 'Avant de verser la pâte à crêpes, fais bien chauffer', 'la', 'poêle beurrée.'),
    L('h4-cui-208', 2, T, 'Ce plat vient du Liban : un ami nous', 'l\'a', 'fait découvrir.'),
    L('h4-cui-209', 2, T, 'Le meilleur glacier de la ville se trouve', 'là', 'où la rue fait un virage.'),
    L('h4-cui-210', 2, T, 'Quand la soupe est prête, Léa', 'la', 'sert dans de jolis bols.'),
    // Palier 3 : leur / leurs (saisie)
    R('h4-cui-301', 3, T, 'Les enfants ont faim : je', 'leur', 'prépare des tartines.'),
    R('h4-cui-302', 3, T, 'Devant les apprentis attentifs, le chef', 'leur', 'explique comment plier les samoussas.'),
    R('h4-cui-303', 3, T, 'Nos voisins adorent les crêpes, alors nous', 'leur', 'en apportons une pile.'),
    R('h4-cui-304', 3, T, 'Quand les clients arrivent, le serveur', 'leur', 'propose la carte des desserts.'),
    R('h4-cui-305', 3, T, 'Après le cours, les apprentis essuient soigneusement', 'leurs', 'fouets avant de les ranger.'),
    R('h4-cui-306', 3, T, 'Au printemps, mes cousins ont repiqué', 'leurs', 'premiers plants de tomates.'),
    R('h4-cui-307', 3, T, 'Les boulangers sortent', 'leurs', 'baguettes du four dès le lever du jour.'),
    R('h4-cui-308', 3, T, 'Mes grands-parents tiennent', 'leur', 'boulangerie depuis trente ans.', 'Devant un nom au singulier (une seule boulangerie), « leur » ne prend pas de s.'),
    R('h4-cui-309', 3, T, 'Les deux sœurs partagent', 'leur', 'recette secrète de cookies.', 'Devant un nom au singulier (une seule recette), « leur » ne prend pas de s.'),
    R('h4-cui-310', 3, T, 'Après le marché, les amis préparent ensemble', 'leur', 'soupe de légumes.', 'Devant un nom au singulier (une seule soupe), « leur » ne prend pas de s.'),
    // Palier 4 : pièges (saisie)
    L('h4-cui-401', 4, T, 'Ma mère prend la crème et', 'la', 'fouette énergiquement.'),
    L('h4-cui-402', 4, T, 'Le flan ? Toute la famille', 'l\'a', 'goûté avec plaisir.'),
    L('h4-cui-403', 4, T, 'Le marché aux épices se trouve', 'là', '-bas, derrière la fontaine.'),
    R('h4-cui-404', 4, T, 'Mes amis avaient soif, alors je', 'leur', 'ai servi une limonade maison.'),
    R('h4-cui-405', 4, T, 'Les pâtissières présentent', 'leurs', 'trois gâteaux au jury.'),
    L('h4-cui-406', 4, T, 'Avant de servir la sauce, le chef', 'la', 'goûte une dernière fois.'),
    R('h4-cui-407', 4, T, 'Les invités ont adoré le dessert : nous', 'leur', 'avons donné la recette.'),
    L('h4-cui-408', 4, T, 'Ce n\'est pas', 'là', 'que je range la farine, mais dans le placard du haut.', 'Ici, le mot désigne un endroit : on pourrait dire « pas ici », donc « là » avec l\'accent, à ne pas confondre avec « la farine ».'),
    R('h4-cui-409', 4, T, 'Les apprentis attendent : le chef', 'leur', 'tend les cuillères pour goûter les sauces.', 'Devant le verbe « tend », « leur » veut dire « à eux » : c\'est le pronom personnel, qui ne prend jamais de s, même si des mots au pluriel suivent.'),
    L('h4-cui-410', 4, T, 'Il restait un macaron et Zoé', 'l\'a', 'croqué avec le sourire.')
  ]);
})();
