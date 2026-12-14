/** Thème cuisine : phrases des terres 1 à 4 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'cuisine';
  const M = LettresBank.form('us-1', 'us-muette');
  const D = LettresBank.form('us-2', 'us-double');
  const A = LettresBank.form('us-3', 'us-accent');
  const B = LettresBank.form('us-4', 'us-m-mbp');

  LettresBank.add('us-1', [
    // Palier 1 : QCM, le féminin ou un mot de la famille réveille la lettre muette
    M('u1-cui-101', 1, T, 'Ce soir, nous mangeons des nouilles dans un restaurant', 'chinoi…', 'chinois', '.', 'Au féminin, on dit « chinoise », comme une soupe chinoise : on entend le s. « Chinois » garde donc un s muet.', ['chinoit', 'chinoix', 'chinoi']),
    M('u1-cui-102', 1, T, 'Ce petit piment rouge est très', 'piquan…', 'piquant', 'sur la langue.', 'Au féminin, on dit « piquante », comme une sauce piquante : le t s\'entend. « Piquant » finit donc par un t muet.', ['piquand', 'piquans', 'piquan']),
    M('u1-cui-103', 1, T, 'Willy Wonka invente un soda', 'pétillan…', 'pétillant', 'qui fait voler.', 'Au féminin, on dit « pétillante », comme une eau pétillante : le t s\'entend. « Pétillant » garde un t muet.', ['pétillans', 'pétilland', 'pétillan']),
    M('u1-cui-104', 1, T, 'Chaque midi, je choisis un', 'frui…', 'fruit', 'de saison à la cantine.', 'Pense à « fruitier », l\'arbre qui donne des fruits : on y entend le t. Le mot « fruit » finit donc par un t muet.', ['fruis', 'fruie', 'frui']),
    M('u1-cui-105', 1, T, 'Le pâtissier fait fondre du', 'chocola…', 'chocolat', 'pour napper son gâteau.', 'Pense à « chocolatier » et à « chocolaté » : on y entend le t. Le mot « chocolat » garde donc un t muet à la fin.', ['chocolas', 'chocolad', 'chocola']),
    M('u1-cui-106', 1, T, 'Ce gâteau aux pommes et à la crème est un dessert', 'norman…', 'normand', '.', 'Au féminin, on dit « normande », comme une recette normande : le d s\'entend. « Normand » garde donc un d muet.', ['normant', 'normans', 'norman']),
    M('u1-cui-107', 1, T, 'Pour servir le poisson, maman choisit un', 'pla…', 'plat', 'en porcelaine.', 'Pense à « plateau », de la même famille : on y entend le t. Le mot « plat » finit donc par un t muet.', ['plas', 'plad', 'pla']),
    M('u1-cui-108', 1, T, 'Le pain est bien', 'cui…', 'cuit', ': sa croûte est dorée et croustillante.', 'Au féminin, on dit « cuite », comme une pomme cuite : le t s\'entend. Le mot « cuit » garde donc un t muet.', ['cuis', 'cuid', 'cui']),
    M('u1-cui-109', 1, T, 'L\'atelier de cuisine du mercredi est vraiment', 'amusan…', 'amusant', '.', 'Au féminin, on dit « amusante » : on entend le t. Le mot « amusant » finit donc par un t muet.', ['amusans', 'amusand', 'amusan']),
    M('u1-cui-110', 1, T, 'Pour l\'anniversaire de Léa, papa prépare un gâteau', 'géan…', 'géant', '.', 'Au féminin, on dit « géante », comme une tarte géante : le t s\'entend. Le mot « géant » garde donc un t muet.', ['géans', 'géand', 'géan']),

    // Palier 2 : saisie, le féminin ou un mot de la famille facile à trouver
    M('u1-cui-201', 2, T, 'Un bol de flocons d\'avoine est très', 'nourrissan…', 'nourrissant', 'pour bien commencer la journée.', 'Au féminin, on dit « nourrissante », comme une soupe nourrissante : le t s\'entend. « Nourrissant » garde un t muet.'),
    M('u1-cui-202', 2, T, 'Au marché, le', 'marchan…', 'marchand', 'de fruits nous fait goûter une clémentine.', 'Pense à « marchande » ou à « marchandise » : on y entend le d. Le mot « marchand » finit donc par un d muet.'),
    M('u1-cui-203', 2, T, 'Mamie range la confiture de prunes dans un', 'po…', 'pot', 'en verre.', 'Pense à « potier » et à « poterie » : on y entend le t. Le mot « pot » finit donc par un t muet.'),
    M('u1-cui-204', 2, T, 'Au bord de la mer, nous mangeons du poisson', 'fri…', 'frit', 'avec du citron.', 'Au féminin, on dit « frite », comme une pomme de terre frite : le t s\'entend. « Frit » garde donc un t muet.'),
    M('u1-cui-205', 2, T, 'Le cuisinier enlève le', 'gra…', 'gras', 'du jambon avant de le servir.', 'Pense à « grasse » ou à « graisse » : on y entend le s. Le mot « gras » finit donc par un s muet.'),
    M('u1-cui-206', 2, T, 'Tout le monde à table : le repas est', 'prê…', 'prêt', '!', 'Au féminin, on dit « prête » : le t s\'entend. Le mot « prêt » garde donc un t muet à la fin.'),
    M('u1-cui-207', 2, T, 'À l\'hôtel, nous goûtons un petit-déjeuner', 'anglai…', 'anglais', 'avec des œufs et des haricots.', 'Au féminin, on dit « anglaise », comme la crème anglaise : on entend le s. « Anglais » finit donc par un s muet.'),
    M('u1-cui-208', 2, T, 'Ce flan à la vanille est', 'parfai…', 'parfait', ': il est doux et bien doré.', 'Au féminin, on dit « parfaite » : le t s\'entend. Le mot « parfait » garde donc un t muet à la fin.'),
    M('u1-cui-209', 2, T, 'Mon cousin est un cuisinier', 'débutan…', 'débutant', ', mais ses crêpes sont déjà réussies.', 'Pense à « débutante » ou au verbe « débuter » : on y entend le t. Le mot « débutant » finit par un t muet.'),
    M('u1-cui-210', 2, T, 'Papa sort du four un gratin', 'fuman…', 'fumant', 'qui sent bon le fromage.', 'Au féminin, on dit « fumante », comme une soupe fumante : le t s\'entend. « Fumant » garde donc un t muet.'),

    // Palier 3 : saisie, mots de la famille moins connus
    M('u1-cui-301', 3, T, 'Je croque dans un', 'abrico…', 'abricot', 'doux et sucré, cueilli ce matin.', 'Pense à « abricotier », l\'arbre qui donne ce fruit : le t s\'entend. Le mot « abricot » finit donc par un t muet.'),
    M('u1-cui-302', 3, T, 'Pour le goûter, chaque enfant reçoit un', 'biscui…', 'biscuit', 'et un verre de jus d\'orange.', 'Pense à « biscuiterie », l\'usine où l\'on fabrique les biscuits : le t s\'entend. « Biscuit » garde un t muet.'),
    M('u1-cui-303', 3, T, 'À Montélimar, on fabrique un délicieux', 'nouga…', 'nougat', 'aux amandes et au miel.', 'Pense à « nougatine », une sorte de caramel aux amandes : le t s\'entend. Le mot « nougat » finit par un t muet.'),
    M('u1-cui-304', 3, T, 'Le cuisinier ajoute un peu de', 'lar…', 'lard', 'fumé dans la soupe aux haricots.', 'Pense à « lardon », un petit morceau de lard : on y entend le d. Le mot « lard » finit donc par un d muet.'),
    M('u1-cui-305', 3, T, 'Sur mes crêpes, je verse un filet de', 'siro…', 'sirop', 'd\'érable.', 'Pense à « sirupeux », de la même famille : on y entend le p. Le mot « sirop » finit donc par un p muet.'),
    M('u1-cui-306', 3, T, 'Ce velouté de potiron a un', 'goû…', 'goût', 'légèrement sucré qui plaît à toute la famille.', 'Pense au verbe « goûter » ou à l\'adjectif « goûteux » : on y entend le t. Le mot « goût » finit donc par un t muet.'),
    M('u1-cui-307', 3, T, 'Sur le cake, le pâtissier pose un fruit', 'confi…', 'confit', 'rouge et brillant.', 'Au féminin, on dit « confite », comme une orange confite : le t s\'entend. Le mot « confit » garde un t muet.'),
    M('u1-cui-308', 3, T, 'Après le couscous, nous savourons un', 'sorbe…', 'sorbet', 'au citron vert servi dans des coupes givrées.', 'Pense à « sorbetière », l\'appareil qui fabrique les sorbets : on y entend le t. Le mot « sorbet » finit donc par un t muet.'),
    M('u1-cui-309', 3, T, 'Le pâtissier passe la farine au', 'tami…', 'tamis', 'pour enlever tous les petits grumeaux.', 'Pense au verbe « tamiser » : on y entend le s, qui chante « z ». Le mot « tamis » finit donc par un s muet.'),
    M('u1-cui-310', 3, T, 'Le', 'poule…', 'poulet', 'aux olives dore doucement dans le four.', 'Pense à « poulette », une jeune poule : on y entend le t. Le mot « poulet » finit donc par un t muet.'),

    // Palier 4 : saisie, pièges (la lettre muette n'est pas celle qu'on croit)
    M('u1-cui-401', 4, T, 'L\'odeur du pain grillé m\'ouvre l\'', 'appéti…', 'appétit', '.', 'Pense à « appétissant » : on y entend le t. Le mot « appétit » finit donc par un t muet, et non par un s.'),
    M('u1-cui-402', 4, T, 'Le riz est un', 'alimen…', 'aliment', 'que l\'on mange dans le monde entier.', 'Pense à « alimentaire » ou à « alimentation » : le t s\'entend. Le mot « aliment » finit donc par un t muet.'),
    M('u1-cui-403', 4, T, 'Ce petit chou à la vanille est', 'exqui…', 'exquis', ': on en reprendrait volontiers !', 'Au féminin, on dit « exquise » : le s s\'entend et chante « z ». « Exquis » finit donc par un s muet, pas un z.'),
    M('u1-cui-404', 4, T, 'De tous les gâteaux de la boulangerie, le mille-feuille reste mon dessert', 'favor…', 'favori', '.', 'Piège ! Au féminin, on dit « favorite », avec un t, mais le masculin « favori » s\'écrit sans lettre muette. C\'est l\'exception de la carte.'),
    M('u1-cui-405', 4, T, 'Avant le repas, je mets le', 'couver…', 'couvert', 'pour toute la famille.', 'Pense à « couverture » ou à « couverte » : on y entend le t. Le mot « couvert » finit donc par un t muet.'),
    M('u1-cui-406', 4, T, 'Pour le repas de fête, le chef prépare chaque', 'me…', 'mets', 'du menu avec un soin infini.', 'Piège ! Un mets, c\'est un plat cuisiné : il finit par un t et un s muets, même au singulier. Ne le confonds pas avec « il met », du verbe mettre.'),
    M('u1-cui-407', 4, T, 'Cette orange est si juteuse qu\'elle remplit à elle seule un grand verre de', 'ju…', 'jus', '.', 'Piège ! « Juteux » fait entendre un t, mais « jus » finit par un s muet. Ici, le mot de la famille trompe : c\'est un mot à mémoriser.'),
    M('u1-cui-408', 4, T, 'Sur la balance de la cuisine, je vérifie le', 'poi…', 'poids', 'exact de la farine.', 'Piège ! On pense à « peser », qui n\'aide pas : « poids » prend deux lettres muettes, un d et un s. Ne le confonds pas avec les petits « pois ».'),
    M('u1-cui-409', 4, T, 'Mamie fait cuire un', 'coin…', 'coing', 'avec du sucre pour préparer une gelée ambrée et parfumée.', 'Pense à « cognassier », l\'arbre qui donne ce fruit : on y voit le g. Le fruit s\'écrit « coing », à ne pas confondre avec le « coin » de la table.'),
    M('u1-cui-410', 4, T, 'En camping, nous faisons cuire les pâtes sur un', 'récha…', 'réchaud', '.', 'Le réchaud sert à chauffer : il vient de « chaud ». Au féminin, on dit « chaude », donc on écrit le d muet.')
  ]);

  LettresBank.add('us-2', [
    // Palier 1 : QCM, ap-, ac-, ef-, of- et les finales -elle, -ette, -onne
    D('u2-cui-101', 1, T, 'Pour manger la salade, il te faut une', 'fourche…e', 'fourchette', '.', 'La finale -ette double le t : on écrit « fourchette », avec deux t puis un e final.', ['fourchete', 'fourchète', 'fourchettte']),
    D('u2-cui-102', 1, T, 'En janvier, toute la famille partage une', 'gale…e', 'galette', 'des rois.', 'Comme les autres mots en -ette, « galette » double le t avant le e final : ga-let-te.', ['galete', 'galète', 'galettte']),
    D('u2-cui-103', 1, T, 'Chez Bilbon, les nains lavent chaque', 'assie…e', 'assiette', 'en chantant.', 'La finale -ette double le t : une assiette, comme une fourchette posée juste à côté.', ['assiete', 'assiète', 'assiettte']),
    D('u2-cui-104', 1, T, 'Les épluchures de légumes vont dans la', 'poube…e', 'poubelle', 'du compost.', 'La finale -elle double le l : une poubelle, comme une ficelle ou une vaisselle.', ['poubele', 'poubèle', 'poubellle']),
    D('u2-cui-105', 1, T, 'Ma grand-mère fait une petite', 'tartele…e', 'tartelette', 'pour chaque invité.', 'Une tartelette est une petite tarte : la finale -ette double le t, tar-te-let-te.', ['tartelete', 'tartelète', 'tartelettte']),
    D('u2-cui-106', 1, T, 'Au marché aux poissons, j\'achète des', 'creve…es', 'crevettes', 'roses.', 'La finale -ette double le t : une crevette, des crevettes, avec deux t comme une chouette.', ['crevetes', 'crevètes', 'crevetttes']),
    D('u2-cui-107', 1, T, 'À la récré, je croque une', 'po…e', 'pomme', 'rouge et juteuse.', 'Le mot « pomme » s\'écrit avec deux m : c\'est un mot à mémoriser, comme « pommier », l\'arbre qui la porte.', ['pome', 'pomm', 'paume']),
    D('u2-cui-108', 1, T, 'Au restaurant, papa demande l\'', 'a…ition', 'addition', 'au serveur.', 'Le mot « addition » double le d au début : c\'est le même mot que l\'addition des calculs.', ['adition', 'adittion', 'adission']),
    D('u2-cui-109', 1, T, 'Le boulanger sort une', 'bague…e', 'baguette', 'bien dorée du four.', 'La finale -ette double le t : une baguette, avec deux t, comme une fourchette.', ['baguete', 'baguète', 'baguettte']),
    D('u2-cui-110', 1, T, 'Au goûter, Lina', 'o…re', 'offre', 'une crêpe à son ami.', 'Au début du mot, of- double le f : offrir, elle offre, comme une offre.', ['ofre', 'ôfre', 'offfre']),

    // Palier 2 : saisie, doubles fréquents
    D('u2-cui-201', 2, T, 'Ma tante m\'a appris la', 'rece…e', 'recette', 'de la tarte aux poires.', 'Le mot « recette » finit en -ette : on double le t, comme dans « galette » et « baguette ».'),
    D('u2-cui-202', 2, T, 'Au barbecue, chacun prépare sa', 'broche…e', 'brochette', 'de légumes.', 'La finale -ette double le t : une brochette, une petite broche où l\'on pique les morceaux.'),
    D('u2-cui-203', 2, T, 'Pour le goûter, nous buvons une', 'citro…ade', 'citronnade', 'bien fraîche.', 'Dans « citronnade », le n est doublé, comme dans « citronnier » et « citronnelle ».'),
    D('u2-cui-204', 2, T, 'Avant de servir, papa fait', 'chau…er', 'chauffer', 'le potage dans une casserole.', 'Le mot « chauffer » prend deux f : c\'est un mot à mémoriser, comme « réchauffer » et « chauffage ».'),
    D('u2-cui-205', 2, T, 'Je râpe une', 'caro…e', 'carotte', 'pour la salade.', 'Le mot « carotte » prend un seul r et deux t : c\'est un mot à mémoriser, comme « une cocotte ».'),
    D('u2-cui-206', 2, T, 'Pour ce gâteau breton, il faut beaucoup de', 'beu…e', 'beurre', 'salé.', 'Le mot « beurre » prend deux r : c\'est un mot à mémoriser, comme « beurrer » et « beurrier ».'),
    D('u2-cui-207', 2, T, 'Nous', 'a…endons', 'attendons', 'que le gâteau refroidisse avant de le couper.', 'Au début du mot, at- double ici le t : attendre, comme attacher et attraper.'),
    D('u2-cui-208', 2, T, 'Après le match, les joueurs sont', 'a…amés', 'affamés', 'et réclament leur goûter.', 'Au début du mot, af- double souvent le f : affamé, comme affiche et affaire.'),
    D('u2-cui-209', 2, T, 'Le chef', 'a…ose', 'arrose', 'le gigot de son jus pendant la cuisson.', 'Au début du mot, ar- double ici le r : arroser, comme arriver et arracher.'),
    D('u2-cui-210', 2, T, 'Ma grand-mère cuit le ragoût dans une', 'coco…e', 'cocotte', 'en fonte.', 'La finale -otte double le t : une cocotte, comme une carotte ou une marmotte.'),

    // Palier 3 : saisie, mots du marché et de la cuisine
    D('u2-cui-301', 3, T, 'Dans son petit restaurant, le chef', 'a…ueille', 'accueille', 'chaque client avec un grand sourire.', 'Au début du mot, ac- double ici le c : accueillir, comme accrocher. Attention, la suite s\'écrit -ueil, comme dans « cueillir ».'),
    D('u2-cui-302', 3, T, 'En Lorraine, on fait des tartes à la', 'mirabe…e', 'mirabelle', ', une petite prune jaune.', 'La finale -elle double le l : une mirabelle, comme une belle prune bien dorée.'),
    D('u2-cui-303', 3, T, 'Pour la sauce au pistou, je dois', 'e…euiller', 'effeuiller', 'délicatement les branches de basilic.', 'Au début du mot, ef- double ici le f : effeuiller, c\'est enlever les feuilles, comme effacer et effort.'),
    D('u2-cui-304', 3, T, 'Le', 'sou…lé', 'soufflé', 'au fromage gonfle dans le four.', 'Le soufflé se gonfle d\'air, comme quand on souffle : les deux mots prennent deux f.'),
    D('u2-cui-305', 3, T, 'Au restaurant, le serveur note notre', 'co…ande', 'commande', 'sur un carnet.', 'Le mot « commande » s\'écrit avec deux m, comme le verbe « commander », de la même famille.'),
    D('u2-cui-306', 3, T, 'En entrée, le chef sert une', 'te…ine', 'terrine', 'de légumes.', 'Le mot « terrine » prend deux r, comme « terre » : autrefois, la terrine était un plat en terre cuite.'),
    D('u2-cui-307', 3, T, 'Une', 'gou…e', 'goutte', 'de jus de citron suffit pour la sauce.', 'Le mot « goutte » s\'écrit avec deux t, comme « gouttelette » et « égoutter ».'),
    D('u2-cui-308', 3, T, 'Au marché, le', 'poisso…ier', 'poissonnier', 'vend des sardines fraîches.', 'Dans « poissonnier », le n est doublé : on le retrouve aussi dans « poissonnerie ».'),
    D('u2-cui-309', 3, T, 'Avec sa croûte dorée et son fromage fondu, ce gratin a l\'air vraiment', 'a…étissant', 'appétissant', '.', 'Au début du mot, ap- double ici le p : appétissant, de la même famille qu\'« appétit », comme apporter.'),
    D('u2-cui-310', 3, T, 'Papa va', 'a…umer', 'allumer', 'le four pour cuire la pizza.', 'Le mot « allumer » prend deux l au début : c\'est un mot à mémoriser, comme « allumette ».'),

    // Palier 4 : saisie, pièges (une seule consonne, ou une double inattendue)
    D('u2-cui-401', 4, T, 'Avec un rouleau, il faut', 'a…latir', 'aplatir', 'la pâte à tarte.', 'Piège : « aplatir » n\'a qu\'un p, car il vient de « plat ». Retiens « mettre à plat » : aplatir.'),
    D('u2-cui-402', 4, T, 'Le samedi, nous allons', 'a…eter', 'acheter', 'des légumes au marché.', 'Piège : « acheter » n\'a qu\'un c, alors que beaucoup de mots en ac- en ont deux. C\'est un mot à mémoriser.'),
    D('u2-cui-403', 4, T, 'Au goûter, mamie prépare une', 'compo…e', 'compote', 'de poires.', 'Piège : « compote » n\'a qu\'un t, alors que « carotte » et « cocotte » en ont deux. C\'est un mot à mémoriser.'),
    D('u2-cui-404', 4, T, 'Le cuisinier coupe une', 'échalo…e', 'échalote', 'en tout petits morceaux.', 'Piège : « échalote » s\'écrit avec un seul t, comme « compote ». C\'est un mot à mémoriser.'),
    D('u2-cui-405', 4, T, 'Au carnaval, nous mangeons une', 'gau…re', 'gaufre', 'au sucre.', 'Piège : « gaufre » ne prend qu\'un f. Retiens-le avec « gaufrier », le moule à gaufres, lui aussi à un seul f.'),
    D('u2-cui-406', 4, T, 'Le serveur pose une', 'cara…e', 'carafe', 'd\'eau fraîche sur la table.', 'Piège : « carafe » n\'a qu\'un f, comme « girafe ». Retiens que ces deux mots se ressemblent.'),
    D('u2-cui-407', 4, T, 'Une', 'made…eine', 'madeleine', 'bien dorée a une jolie bosse sur le dos.', 'Piège : « madeleine » n\'a qu\'un l. Ce n\'est pas la finale -elle : le mot finit en -eine.'),
    D('u2-cui-408', 4, T, 'Sur le gâteau aux pommes, je saupoudre un peu de', 'ca…e', 'cannelle', '.', 'Le mot « cannelle » a deux consonnes doubles : deux n, puis deux l avec la finale -elle. Can-nel-le.'),
    D('u2-cui-409', 4, T, 'Il faut bien', 'assaiso…er', 'assaisonner', 'la salade avant de la servir.', 'Piège : « saison » n\'a qu\'un n, mais « assaisonner » en prend deux, comme « assaisonnement ».'),
    D('u2-cui-410', 4, T, 'Sur le feu, la soupe', 'bouillo…e', 'bouillonne', 'doucement dans la marmite.', 'Piège : « bouillon » n\'a qu\'un n, mais le verbe « bouillonner » en prend deux : la soupe bouillonne.')
  ]);

  LettresBank.add('us-3', [
    // Palier 1 : QCM, é, è, ê dans des mots très courants
    A('u3-cui-101', 1, T, 'Ma grand-mère ajoute de la', 'cr…me', 'crème', 'fraîche dans la soupe.', 'Dans « crè-me », la syllabe suivante a un e muet : on met un accent grave, è.', ['creme', 'crême', 'créme']),
    A('u3-cui-102', 1, T, 'À la cantine, je mange toujours mes', 'l…gumes', 'légumes', 'verts.', 'Coupe en syllabes : lé-gu-mes. Le e finit la syllabe et se dit « é » : on met un accent aigu.', ['legumes', 'lègumes', 'lêgumes']),
    A('u3-cui-103', 1, T, 'Ce soir, nous mangeons des', 'p…tes', 'pâtes', 'à la sauce tomate.', 'Le â de « pâtes » remplace un ancien s : en italien, on dit encore « pasta ». C\'est un mot à mémoriser.', ['pates', 'pàtes', 'pastes']),
    A('u3-cui-104', 1, T, 'Le poivre est une', '…pice', 'épice', 'qui pique un peu.', 'Coupe en syllabes : é-pi-ce. Le e finit la syllabe et se dit « é » : on met un accent aigu.', ['epice', 'èpice', 'êpice']),
    A('u3-cui-105', 1, T, 'Au marché, la', 'laiti…re', 'laitière', 'vend du lait frais et du beurre.', 'Dans « lai-tiè-re », la syllabe suivante a un e muet : on met un accent grave, è.', ['laitiere', 'laitiére', 'laitiêre']),
    A('u3-cui-106', 1, T, 'Avec les pommes de terre, nous faisons une', 'pur…e', 'purée', 'bien onctueuse.', 'Coupe en syllabes : pu-rée. On entend « é » à la fin de la syllabe : on met un accent aigu.', ['puree', 'purèe', 'purêe']),
    A('u3-cui-107', 1, T, 'Dans ma part de galette, j\'ai trouvé la', 'f…ve', 'fève', '!', 'Dans « fè-ve », la syllabe suivante a un e muet : on met un accent grave, è.', ['feve', 'féve', 'fêve']),
    A('u3-cui-108', 1, T, 'À la Chandeleur, nous faisons sauter les', 'cr…pes', 'crêpes', '.', 'L\'accent circonflexe remplace un ancien s : autrefois, on écrivait « crespe ». On garde le ê.', ['crepes', 'crèpes', 'crépes']),
    A('u3-cui-109', 1, T, 'En été, je savoure une', 'p…che', 'pêche', 'bien juteuse.', 'Le fruit « pêche » prend un accent circonflexe, comme « pêcher », l\'arbre qui le porte. Mot à mémoriser.', ['peche', 'pèche', 'péche']),
    A('u3-cui-110', 1, T, 'La', 'boulang…re', 'boulangère', 'nous tend une baguette encore tiède.', 'Dans « bou-lan-gè-re », la syllabe suivante a un e muet : on met un accent grave, comme pour « fermière ».', ['boulangere', 'boulangére', 'boulangêre']),

    // Palier 2 : saisie, syllabes à découper
    A('u3-cui-201', 2, T, 'Papa allume la', 'cuisini…re', 'cuisinière', 'pour faire cuire le riz.', 'Dans « cui-si-niè-re », la syllabe suivante a un e muet : on met un accent grave, è.'),
    A('u3-cui-202', 2, T, 'Passe-moi la', 'sali…re', 'salière', ', la soupe manque un peu de sel.', 'La salière contient le sel. Dans « sa-liè-re », la syllabe suivante a un e muet : accent grave.'),
    A('u3-cui-203', 2, T, 'Mamie pose la grande', 'soupi…re', 'soupière', 'au milieu de la table.', 'Dans « sou-piè-re », la syllabe suivante a un e muet : accent grave, comme dans « salière ».'),
    A('u3-cui-204', 2, T, 'Ce', 'velout…', 'velouté', 'de potiron est doux et crémeux.', 'Coupe en syllabes : ve-lou-té. Le e de la fin se dit « é » : on met un accent aigu.'),
    A('u3-cui-205', 2, T, 'Je dois', '…plucher', 'éplucher', 'les pommes de terre avant de les cuire.', 'Coupe en syllabes : é-plu-cher. Le e finit la syllabe et se dit « é » : on met un accent aigu.'),
    A('u3-cui-206', 2, T, 'Après le repas, nous lavons les casseroles dans l\'', '…vier', 'évier', '.', 'Coupe en syllabes : é-vier. Le e du début finit la syllabe et se dit « é » : accent aigu.'),
    A('u3-cui-207', 2, T, 'Les bocaux de confiture sont rangés sur l\'', '…tagère', 'étagère', '.', 'Coupe en syllabes : é-ta-gè-re. Le premier e finit la syllabe et se dit « é » : accent aigu.'),
    A('u3-cui-208', 2, T, 'Papa fait chauffer un peu d\'huile dans la', 'po…le', 'poêle', '.', 'Le mot « poêle » prend un accent circonflexe sur le e : c\'est un mot à mémoriser, comme « poêlée ».'),
    A('u3-cui-209', 2, T, 'Attention à l\'', 'ar…te', 'arête', 'en mangeant ce poisson !', 'Le mot « arête » prend un accent circonflexe : autrefois, on écrivait « areste ». C\'est un mot à mémoriser.'),
    A('u3-cui-210', 2, T, 'Mon frère', 'pr…pare', 'prépare', 'une salade de fruits pour le goûter.', 'Coupe en syllabes : pré-pa-re. Le e finit la syllabe et se dit « é » : on met un accent aigu.'),

    // Palier 3 : saisie, mots plus longs et accents circonflexes
    A('u3-cui-301', 3, T, 'Au petit-déjeuner, je verse des', 'c…réales', 'céréales', 'dans mon bol.', 'Coupe en syllabes : cé-ré-a-les. Chaque e finit sa syllabe et se dit « é » : deux accents aigus.'),
    A('u3-cui-302', 3, T, 'Mamie remplit la', 'théi…re', 'théière', 'pour le goûter de quatre heures.', 'Dans « thé-iè-re », la syllabe suivante a un e muet : on met un accent grave sur le deuxième e.'),
    A('u3-cui-303', 3, T, 'Le matin, papa met en marche la', 'cafeti…re', 'cafetière', '.', 'Dans « ca-fe-tiè-re », la syllabe suivante a un e muet : on met un accent grave, è.'),
    A('u3-cui-304', 3, T, 'Range le beurre dans le', 'r…frigérateur', 'réfrigérateur', 'pour qu\'il reste frais.', 'Coupe : ré-fri-gé-ra-teur. Les deux e finissent leur syllabe et se disent « é » : accents aigus.'),
    A('u3-cui-305', 3, T, 'Le dimanche, nous ramassons des champignons dans la', 'for…t', 'forêt', 'pour préparer une omelette.', 'L\'accent circonflexe de « forêt » remplace un ancien s, qu\'on retrouve dans « forestier » et « forestière ».'),
    A('u3-cui-306', 3, T, 'Ce petit restaurant de Lyon est', 'c…lèbre', 'célèbre', 'pour ses quenelles et ses tartes aux pralines.', 'Coupe : cé-lè-bre. Le premier e finit sa syllabe et se dit « é » : accent aigu. Le second, devant une syllabe muette, prend un accent grave.'),
    A('u3-cui-307', 3, T, 'Le dimanche, mamie fait cuire un', 'r…ti', 'rôti', 'de porc au four.', 'L\'accent circonflexe de « rôti » remplace un ancien s : autrefois, on disait « rostir » pour rôtir.'),
    A('u3-cui-308', 3, T, 'Pour le barbecue, le boucher coupe une', 'c…telette', 'côtelette', 'de porc.', 'Le ô de « côtelette » vient de « côte », où il remplace un ancien s qu\'on retrouve dans « accoster ».'),
    A('u3-cui-309', 3, T, 'Pour les lasagnes, le cuisinier verse une épaisse sauce', 'b…chamel', 'béchamel', 'entre les couches de pâtes.', 'Coupe : bé-cha-mel. Le premier e finit sa syllabe et se dit « é » : accent aigu. Le dernier, suivi d\'un l prononcé dans la même syllabe, n\'en prend pas.'),
    A('u3-cui-310', 3, T, 'Mamie pose la tarte aux pommes sur le rebord de la', 'fen…tre', 'fenêtre', 'pour la laisser refroidir.', 'L\'accent circonflexe de « fenêtre » remplace un ancien s : autrefois, on écrivait « fenestre ».'),

    // Palier 4 : saisie, pièges (pas d'accent)
    A('u3-cui-401', 4, T, 'Je râpe le', 'z…ste', 'zeste', 'd\'un citron dans la pâte.', 'Piège : pas d\'accent dans « zeste », car le e est suivi de deux consonnes, s et t : zes-te.'),
    A('u3-cui-402', 4, T, 'En', 'd…ssert', 'dessert', ', le chef propose une tarte aux poires.', 'Piège : pas d\'accent dans « dessert », car le e est suivi d\'une double consonne : des-sert.'),
    A('u3-cui-403', 4, T, 'Le cuisinier parfume la sauce avec des', 'h…rbes', 'herbes', 'du jardin.', 'Piège : pas d\'accent dans « herbes » : le r se prononce dans la même syllabe que le e, her-bes.'),
    A('u3-cui-404', 4, T, 'Les abeilles fabriquent le', 'mi…l', 'miel', 'que je mets dans ma tisane.', 'Piège : pas d\'accent dans « miel », car le l se prononce dans la même syllabe que le e.'),
    A('u3-cui-405', 4, T, 'Dans le bouillon, mamie ajoute des', 'v…rmicelles', 'vermicelles', '.', 'Piège : pas d\'accent dans « vermicelle », car le r se prononce dans la même syllabe : ver-mi-cel-le.'),
    A('u3-cui-406', 4, T, 'Pour l\'anniversaire de mamie, toute la famille partage un grand', 'f…stin', 'festin', '.', 'Piège : « festin » est de la famille de « fête », mais ici le s est resté : pas besoin d\'accent.'),
    A('u3-cui-407', 4, T, 'Je coupe un peu de', 'p…rsil', 'persil', 'pour décorer l\'assiette.', 'Piège : pas d\'accent dans « persil », car le r se prononce dans la même syllabe que le e : per-sil.'),
    A('u3-cui-408', 4, T, 'Sur le gâteau, chaque', 'c…rise', 'cerise', 'est posée sur la chantilly.', 'Piège : dans « ce-ri-se », le e de la première syllabe est muet, il ne se dit pas « é » : pas d\'accent.'),
    A('u3-cui-409', 4, T, 'Je plie ma', 's…rviette', 'serviette', 'en forme d\'éventail.', 'Piège : pas d\'accent sur le premier e de « serviette » : le r se prononce dans la même syllabe, ser-viet-te.'),
    A('u3-cui-410', 4, T, 'Ce matin, je bats les œufs pour faire une', 'om…lette', 'omelette', '.', 'Piège : dans « o-me-let-te », le premier e est muet, il ne se dit pas « é » : pas d\'accent.')
  ]);

  LettresBank.add('us-4', [
    // Palier 1 : QCM, m devant b et p dans des mots courants
    B('u4-cui-101', 1, T, 'Pour le pique-nique, je prépare un sandwich au', 'ja…bon', 'jambon', '.', 'Devant le b, on écrit m au lieu de n : « jambon », comme « jambe ». Les lèvres se ferment pour m et b.', ['janbon', 'jembon', 'jenbon']),
    B('u4-cui-102', 1, T, 'Marcovaldo trouve un', 'cha…pignon', 'champignon', 'en pleine ville.', 'Devant le p, on écrit m au lieu de n : cham-pi-gnon. Les lèvres se ferment pour m et p.', ['chanpignon', 'chempignon', 'chompignon']),
    B('u4-cui-103', 1, T, 'Au petit-déjeuner, je presse un', 'pa…plemousse', 'pamplemousse', 'bien juteux.', 'Devant le p, on écrit m au lieu de n : pam-ple-mous-se. Les lèvres se ferment pour dire m, puis p.', ['panplemousse', 'pemplemousse', 'pomplemousse']),
    B('u4-cui-104', 1, T, 'Dans cette recette, on', 're…place', 'remplace', 'le beurre par de l\'huile d\'olive.', 'Devant le p, on écrit m au lieu de n : on rem-pla-ce, on met à la place.', ['renplace', 'ramplace', 'rimplace']),
    B('u4-cui-105', 1, T, 'En dessert, nous partageons un', 'cru…ble', 'crumble', 'aux pommes.', 'Devant le b, on écrit m au lieu de n : crum-ble. Ce mot vient de l\'anglais.', ['crunble', 'cronble', 'cranble']),
    B('u4-cui-106', 1, T, 'Après la vaisselle, j\'', 'e…pile', 'empile', 'les assiettes dans le placard.', 'Devant le p, on écrit m au lieu de n : j\'em-pi-le les assiettes en pile.', ['enpile', 'ampile', 'inpile']),
    B('u4-cui-107', 1, T, 'Maman se demande', 'co…bien', 'combien', 'd\'œufs il faut pour le flan.', 'Devant le b, on écrit m au lieu de n : com-bien. Les lèvres se ferment pour dire m, puis b.', ['conbien', 'conbiens', 'quonbien']),
    B('u4-cui-108', 1, T, 'En', 'septe…bre', 'septembre', ', nous cueillons les premières pommes du verger.', 'Devant le b de « -bre », on écrit m : sep-tem-bre, comme dans novembre et décembre.', ['septenbre', 'septambre', 'septinbre']),
    B('u4-cui-109', 1, T, 'Le boulanger', 'e…balle', 'emballe', 'les croissants dans un sachet.', 'Devant le b, on écrit m au lieu de n : il em-bal-le, comme dans « emballage ».', ['enballe', 'amballe', 'anballe']),
    B('u4-cui-110', 1, T, 'Le', 'came…bert', 'camembert', 'est un fromage né en Normandie.', 'Devant le b, on écrit m au lieu de n : ca-mem-bert. Les lèvres se ferment pour m et pour b.', ['camenbert', 'camambert', 'camanbert']),

    // Palier 2 : saisie, m devant b et p
    B('u4-cui-201', 2, T, 'La tarte aux prunes', 'e…baume', 'embaume', 'toute la maison.', 'Devant le b, on écrit m au lieu de n : em-bau-me. La tarte répand une bonne odeur.'),
    B('u4-cui-202', 2, T, 'Le crémier pose les fromages sur le', 'co…ptoir', 'comptoir', '.', 'Devant le p, on écrit m au lieu de n : comp-toir, comme le verbe « compter ».'),
    B('u4-cui-203', 2, T, 'Ce gâteau au citron', 'se…ble', 'semble', 'délicieux.', 'Devant le b, on écrit m au lieu de n : il sem-ble. Les lèvres se ferment pour dire m, puis b.'),
    B('u4-cui-204', 2, T, 'Mon frère', 'e…broche', 'embroche', 'les tomates cerises sur des piques.', 'Devant le b, on écrit m au lieu de n : il em-bro-che, il pique sur une broche.'),
    B('u4-cui-205', 2, T, 'Au Japon, les légumes en', 'te…pura', 'tempura', 'sont frits dans une pâte légère.', 'Devant le p, on écrit m au lieu de n : tem-pu-ra, un plat japonais.'),
    B('u4-cui-206', 2, T, 'En Argentine, on mange des', 'e…panadas', 'empanadas', ', de petits chaussons farcis.', 'Devant le p, on écrit m au lieu de n : em-pa-na-das, des chaussons très appréciés en Amérique du Sud.'),
    B('u4-cui-207', 2, T, 'Aux Antilles, le', 'colo…bo', 'colombo', 'est un plat parfumé aux épices.', 'Devant le b, on écrit m au lieu de n : co-lom-bo. Les lèvres se ferment pour m et pour b.'),
    B('u4-cui-208', 2, T, 'Après le repas, la cuisine du chef est', 'i…peccable', 'impeccable', '.', 'Devant le p, on écrit m au lieu de n : im-pec-ca-ble, c\'est-à-dire parfaitement propre.'),
    B('u4-cui-209', 2, T, 'Ma sœur', 'e…prunte', 'emprunte', 'un moule à tarte à la voisine.', 'Devant le p, on écrit m au lieu de n : elle em-prun-te le moule, puis elle le rendra.'),
    B('u4-cui-210', 2, T, 'Dans la salade, j\'ajoute des rondelles de', 'conco…bre', 'concombre', '.', 'Devant le b, on écrit m : con-com-bre. Mais devant le c du milieu, on garde un n.'),

    // Palier 3 : saisie, mots plus longs, mm et m dans des mots du monde
    B('u4-cui-301', 3, T, 'Ce dimanche, papa nous', 'e…mène', 'emmène', 'goûter les spécialités du marché de Noël.', 'Devant le m de « mener », on écrit m : em-mè-ne. Le mot prend donc deux m, comme « emmener ».'),
    B('u4-cui-302', 3, T, 'Les pâtes sont prêtes : il faut les servir', 'i…édiatement', 'immédiatement', '.', 'Devant le m, on écrit m : im-mé-dia-te-ment. Le mot prend donc deux m.'),
    B('u4-cui-303', 3, T, 'Le boulanger du village vend un bon pain', 'ca…pagnard', 'campagnard', '.', 'Devant le p, on écrit m au lieu de n : cam-pa-gnard, comme « campagne ».'),
    B('u4-cui-304', 3, T, 'Le petit restaurant du port a une', 'a…biance', 'ambiance', 'chaleureuse et joyeuse.', 'Devant le b, on écrit m au lieu de n : am-bian-ce. Plus loin, devant le c, on garde un n : regarde chaque fois la lettre qui suit.'),
    B('u4-cui-305', 3, T, 'Le samedi, papa fait ses', 'e…plettes', 'emplettes', 'au marché du quartier.', 'Devant le p, on écrit m au lieu de n : des em-plet-tes, de petits achats.'),
    B('u4-cui-306', 3, T, 'Le chef', 'asse…ble', 'assemble', 'les couches de son gâteau à étages.', 'Devant le b, on écrit m au lieu de n : il as-sem-ble, comme dans « ensemble ».'),
    B('u4-cui-307', 3, T, 'Je plonge mes bâtonnets de carotte dans la', 'tre…pette', 'trempette', 'au fromage blanc.', 'Devant le p, on écrit m au lieu de n : trem-pet-te, car on trempe les légumes dans la sauce.'),
    B('u4-cui-308', 3, T, 'Le cuisinier moule le riz dans une petite', 'ti…bale', 'timbale', 'avant de le démouler.', 'Devant le b, on écrit m au lieu de n : tim-ba-le, un petit moule rond.'),
    B('u4-cui-309', 3, T, 'Le serveur de la crêperie est très', 'sy…pathique', 'sympathique', '.', 'Devant le p, on écrit m, même après un y : sym-pa-thi-que. Les lèvres se ferment pour m et p.'),
    B('u4-cui-310', 3, T, 'Pour faire la vaisselle, je porte un tablier', 'i…perméable', 'imperméable', '.', 'Devant le p, on écrit m au lieu de n : im-per-mé-a-ble, qui ne laisse pas passer l\'eau.'),

    // Palier 4 : saisie, pièges (exceptions et n devant d'autres lettres)
    B('u4-cui-401', 4, T, 'À la fête foraine, j\'achète un', 'bo…bon', 'bonbon', 'à la fraise.', 'Piège : « bonbon » garde son n devant le b. C\'est une exception à retenir, avec « bonbonne ».'),
    B('u4-cui-402', 4, T, 'Papa remplit une', 'bo…bonne', 'bonbonne', 'd\'eau fraîche pour le pique-nique.', 'Piège : « bonbonne » garde son n devant le b, comme « bonbon ». C\'est une exception à retenir.'),
    B('u4-cui-403', 4, T, 'Le gâteau est un peu trop cuit,', 'néa…moins', 'néanmoins', 'il reste délicieux.', 'Piège : « néanmoins » garde son n devant le m. C\'est une exception de la carte, à retenir.'),
    B('u4-cui-404', 4, T, 'Pour réussir le gâteau, respecte bien le', 'te…ps', 'temps', 'de cuisson indiqué dans la recette.', 'Piège : on n\'entend pas le p de « temps », mais il est bien écrit, et devant lui on met un m, comme dans « printemps » et « longtemps ».'),
    B('u4-cui-405', 4, T, 'Je tartine de la', 'co…fiture', 'confiture', 'sur ma crêpe.', 'Piège : devant le f, on écrit n : con-fi-tu-re. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    B('u4-cui-406', 4, T, 'Le', 'parfu…', 'parfum', 'de la vanille et de la cannelle envahit toute la cuisine.', 'Piège : aucune lettre ne suit, et pourtant « parfum » finit par un m. Pense à « parfumer », où l\'on entend bien le m.'),
    B('u4-cui-407', 4, T, 'Pour amuser les enfants, le pizzaïolo donne un', 'no…', 'nom', 'rigolo à chacune de ses pizzas.', 'Piège : « nom » finit par un m sans b ni p après lui. Pense à « nommer », de la même famille, et ne le confonds pas avec « non ».'),
    B('u4-cui-408', 4, T, 'Après la longue balade en forêt, toute la famille a une', 'fai…', 'faim', 'de loup.', 'Piège : aucune lettre ne suit, et pourtant on écrit m : « faim ». Pense à « affamé », de la même famille, où l\'on entend le m.'),
    B('u4-cui-409', 4, T, 'Sur sa tartine, papa pose une fine tranche de', 'co…té', 'comté', ', un fromage du Jura.', 'Piège : « comté » garde un m devant le t, une exception venue du latin. On le retrouve dans « Franche-Comté », la région de ce fromage.'),
    B('u4-cui-410', 4, T, 'Après les fêtes, le chat gourmand de la boulangère a pris un peu d\'', 'embo…point', 'embonpoint', '.', 'Piège : « embonpoint » vient de « en bon point » et garde son n devant le p, une exception de la carte. Le premier m, devant le b, suit la règle.')
  ]);
})();
