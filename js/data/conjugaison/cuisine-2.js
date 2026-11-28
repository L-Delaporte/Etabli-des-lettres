/** Thème cuisine : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'cuisine';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-cui-101', 1, T, 'Hier, nous avons', 'préparer', 'préparé', 'une tarte aux pommes pour le goûter.', '« Hier » et l\'auxiliaire « avons » forment le passé composé. Verbe en -er : le participe passé finit par -é.', ['préparer', 'préparait', 'préparez']),
    C('c5-cui-102', 1, T, 'Ce matin, le boulanger a', 'pétrir', 'pétri', 'la pâte de ses brioches.', 'Après l\'auxiliaire « a », il faut le participe passé. Au féminin, on dirait « pétrie » : rien ne s\'entend après le i, donc pétri.', ['pétris', 'pétrit', 'pétrir']),
    C('c5-cui-103', 1, T, 'Dimanche dernier, j\'ai', 'éplucher', 'épluché', 'toutes les pommes de terre de la purée.', '« Dimanche dernier » et « j\'ai » annoncent le passé composé. Remplace par « vendu » : c\'est le participe en -é.', ['éplucher', 'épluchais', 'épluchez']),
    C('c5-cui-104', 1, T, 'Hier soir, tu as', 'goûter', 'goûté', 'un curry de légumes très parfumé.', '« Hier soir » et l\'auxiliaire « as » demandent le participe passé. Pour un verbe en -er, il se termine par -é : goûté.', ['goûter', 'goûtais', 'goûtez']),
    C('c5-cui-105', 1, T, 'La semaine dernière, vous avez', 'cueillir', 'cueilli', 'des cerises dans le verger de mamie.', 'Après « vous avez », on écrit le participe passé. Au féminin, « cueillie » : on n\'entend rien après le i, donc cueilli.', ['cueillis', 'cueillit', 'cueillir']),
    C('c5-cui-106', 1, T, 'Samedi, au marché, maman a', 'choisir', 'choisi', 'des tomates bien rouges pour la salade.', '« Samedi » et l\'auxiliaire « a » forment le passé composé. Les verbes comme « finir » ont un participe en -i : choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-cui-107', 1, T, 'Tout à l\'heure, mon frère a', 'mélanger', 'mélangé', 'le chocolat fondu avec le beurre.', 'L\'auxiliaire « a » au présent annonce le passé composé. Verbe en -er : le participe passé se termine par -é.', ['mélanger', 'mélangeait', 'mélangez']),
    C('c5-cui-108', 1, T, 'Ce midi, les enfants ont', 'dévorer', 'dévoré', 'une grande assiette de pâtes à la tomate.', 'Après l\'auxiliaire « ont », il faut le participe passé. Remplace par « vendu » : c\'est un participe en -é.', ['dévorer', 'dévoraient', 'dévorez']),
    C('c5-cui-109', 1, T, 'Avant-hier, nous avons', 'servir', 'servi', 'une soupe de potiron à nos voisins.', '« Avant-hier » et « avons » forment le passé composé. Au féminin, « servie » : rien ne s\'entend après le i, donc servi.', ['servis', 'servit', 'servir']),
    C('c5-cui-110', 1, T, 'L\'été dernier, j\'ai', 'récolter', 'récolté', 'des courgettes dans le potager.', '« L\'été dernier » et « j\'ai » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['récolter', 'récoltais', 'récoltez']),

    // Palier 2 : saisie, participes en -é, -i et -u
    C('c5-cui-201', 2, T, 'Hier, Hugo a', 'battre', 'battu', 'les blancs en neige pendant cinq minutes.', 'Après l\'auxiliaire « a », il faut le participe passé. « Battre » fait son participe en -u : battu.'),
    C('c5-cui-202', 2, T, 'Ce matin, le maraîcher a', 'vendre', 'vendu', 'toutes ses fraises avant midi.', '« Ce matin » et l\'auxiliaire « a » forment le passé composé. Les verbes en -dre comme « vendre » font -u : vendu.'),
    C('c5-cui-203', 2, T, 'Hier soir, nous avons', 'attendre', 'attendu', 'la sortie du gratin avec impatience.', '« Hier soir » et « avons » annoncent le passé composé. « Attendre » fait son participe passé en -u : attendu.'),
    C('c5-cui-204', 2, T, 'Ce midi, tu as', 'remplir', 'rempli', 'les verres de jus de pomme.', 'Après « tu as », on écrit le participe passé. « Remplir » est comme « finir » : son participe finit par -i, rempli.'),
    C('c5-cui-205', 2, T, 'La semaine dernière, vous avez', 'griller', 'grillé', 'des brochettes de légumes au barbecue.', '« La semaine dernière » et « avez » forment le passé composé. Verbe en -er : le participe se termine par -é.'),
    C('c5-cui-206', 2, T, 'Tout à l\'heure, papa a', 'rôtir', 'rôti', 'un poulet avec du thym et du romarin.', 'L\'auxiliaire « a » annonce le passé composé. « Rôtir » se conjugue comme « finir » : le participe est rôti, en -i.'),
    C('c5-cui-207', 2, T, 'Hier, les pâtissiers ont', 'fondre', 'fondu', 'le chocolat au bain-marie.', 'Après l\'auxiliaire « ont », il faut le participe passé. « Fondre » fait son participe en -u : fondu.'),
    C('c5-cui-208', 2, T, 'Ce matin, au petit déjeuner, j\'ai', 'boire', 'bu', 'un grand bol de lait chaud.', '« Ce matin » et « j\'ai » forment le passé composé. Le participe passé de « boire » est très court : bu, en -u.'),
    C('c5-cui-209', 2, T, 'Hier, ma sœur a', 'garnir', 'garni', 'la pizza d\'olives et de poivrons.', '« Hier » et l\'auxiliaire « a » annoncent le passé composé. « Garnir » est comme « finir » : participe en -i.'),
    C('c5-cui-210', 2, T, 'L\'an dernier, nous avons', 'lire', 'lu', 'un livre de recettes du Japon.', '« L\'an dernier » et « avons » forment le passé composé. Le participe passé de « lire » est lu, en -u.'),

    // Palier 3 : saisie, participes en -is, -it, -ert, -int, et quelques verbes avec être
    C('c5-cui-301', 3, T, 'Hier, j\'ai', 'mettre', 'mis', 'la table pour toute la famille.', 'Après « j\'ai », il faut le participe passé. Au féminin, on dit « mise » : on entend le s, donc mis s\'écrit avec un s.'),
    C('c5-cui-302', 3, T, 'Ce matin, le chef a', 'prendre', 'pris', 'un grand couteau pour couper le melon.', 'L\'auxiliaire « a » annonce le passé composé. Au féminin, on dit « prise » : le participe pris finit donc par un s.'),
    C('c5-cui-303', 3, T, 'Hier soir, ma tante a', 'cuire', 'cuit', 'des légumes à la vapeur.', 'Après l\'auxiliaire « a », on écrit le participe passé. Au féminin, on dit « cuite » : cuit se termine donc par un t.'),
    C('c5-cui-304', 3, T, 'Pour le goûter, nous avons', 'ouvrir', 'ouvert', 'un pot de confiture d\'abricots.', 'Après « avons », il faut le participe passé. « Ouvrir » a un participe irrégulier en -ert : ouvert.'),
    C('c5-cui-305', 3, T, 'Hier, mamie a', 'écrire', 'écrit', 'sa recette de clafoutis dans un carnet.', '« Hier » et l\'auxiliaire « a » forment le passé composé. Au féminin, « écrite » : on entend le t, donc écrit.'),
    C('c5-cui-306', 3, T, 'Pour la fête du pain, les enfants ont', 'peindre', 'peint', 'une grande affiche très colorée.', 'Après l\'auxiliaire « ont », il faut le participe passé. « Peindre » fait -int : peint, avec un t comme « peinte ».'),
    C('c5-cui-307', 3, T, 'Ce matin, ma sœur est', 'aller', 'allée', 'chercher le pain à la boulangerie.', 'Avec l\'auxiliaire « être », le participe s\'accorde avec le sujet. « Ma sœur » est féminin : on ajoute un e, allée.'),
    C('c5-cui-308', 3, T, 'Hier, les cuisiniers sont', 'arriver', 'arrivés', 'tôt pour préparer le grand repas.', 'Avec « être », le participe s\'accorde avec le sujet. « Les cuisiniers » est masculin pluriel : arrivés, avec un s.'),
    C('c5-cui-309', 3, T, 'Ce midi, vous avez', 'offrir', 'offert', 'des macarons à la framboise à vos amis.', '« Ce midi » et « avez » forment le passé composé. « Offrir » a un participe irrégulier en -ert : offert.'),
    C('c5-cui-310', 3, T, 'Samedi, Lucie et Emma sont', 'venir', 'venues', 'faire des crêpes à la maison.', 'Avec « être », le participe s\'accorde avec le sujet. « Lucie et Emma » est féminin pluriel : venues, avec -es.'),

    // Palier 4 : saisie, participes difficiles et accords avec être
    C('c5-cui-401', 4, T, 'Hier, mes cousines sont', 'partir', 'parties', 'tôt au marché pour trouver des asperges.', 'Avec « être », le participe s\'accorde avec le sujet. « Mes cousines » est féminin pluriel : parties, avec -es.'),
    C('c5-cui-402', 4, T, 'Ce matin, le pâtissier a', 'découvrir', 'découvert', 'une nouvelle recette de cannelés.', 'Après l\'auxiliaire « a », il faut le participe passé. « Découvrir » fait comme « ouvrir » : découvert, en -ert.'),
    C('c5-cui-403', 4, T, 'Après la cuisson, Paul a', 'éteindre', 'éteint', 'le four et sorti le gâteau.', 'L\'auxiliaire « a » annonce le passé composé. « Éteindre » fait -int : éteint, avec un t comme au féminin « éteinte ».'),
    C('c5-cui-404', 4, T, 'Hier, au restaurant, j\'ai', 'apprendre', 'appris', 'à rouler des sushis.', 'Après « j\'ai », on écrit le participe passé. « Apprendre » fait comme « prendre » : appris, avec un s final.'),
    C('c5-cui-405', 4, T, 'Ce matin, le chef a', 'traduire', 'traduit', 'une recette indienne pour ses élèves.', 'Après l\'auxiliaire « a », il faut le participe passé. Au féminin, on dit « traduite » : traduit finit par un t.'),
    C('c5-cui-406', 4, T, 'Ce midi, les deux sœurs sont', 'descendre', 'descendues', 'au jardin pour cueillir des fraises.', 'Avec « être », le participe s\'accorde avec le sujet. « Les deux sœurs » est féminin pluriel : descendues, avec -es.'),
    C('c5-cui-407', 4, T, 'Hier, nous avons', 'recevoir', 'reçu', 'un panier de légumes du potager de mamie.', 'Après « avons », il faut le participe passé : reçu, en -u. La cédille garde le son [s] devant le u.'),
    C('c5-cui-408', 4, T, 'Ce matin, Inès est', 'rentrer', 'rentrée', 'du marché avec un panier de pêches.', 'Avec l\'auxiliaire « être », le participe s\'accorde avec le sujet. « Inès » est féminin : on ajoute un e, rentrée.'),
    C('c5-cui-409', 4, T, 'Pour la tarte, vous avez', 'couvrir', 'couvert', 'la pâte de fines tranches de poire.', 'Après « avez », on écrit le participe passé. « Couvrir » fait comme « ouvrir » : couvert, en -ert.'),
    C('c5-cui-410', 4, T, 'Hier soir, Malik a', 'surprendre', 'surpris', 'ses parents avec un dîner fait maison.', 'Après l\'auxiliaire « a », il faut le participe passé. « Surprendre » fait comme « prendre » : surpris, avec un s.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er avec « si + imparfait » ou « à ta place »
    D('c6-cui-101', 1, T, 'Si j\'avais un four à pain, je', 'préparer', 'préparerais', 'des baguettes tous les matins.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['préparerai', 'préparais', 'préparerait']),
    D('c6-cui-102', 1, T, 'Si nous avions des fraises, nous', 'cuisiner', 'cuisinerions', 'une belle charlotte.', '« Si nous avions » (imparfait) appelle le conditionnel. Avec « nous », on ajoute -rions à l\'infinitif.', ['cuisinerons', 'cuisinons', 'cuisineraient']),
    D('c6-cui-103', 1, T, 'Si tu aimais les épices, tu', 'goûter', 'goûterais', 'ce curry de lentilles.', '« Si tu aimais » est à l\'imparfait : l\'autre verbe se met au conditionnel. Avec « tu », la terminaison est -rais.', ['goûteras', 'goûtes', 'goûterait']),
    D('c6-cui-104', 1, T, 'Si le marché était ouvert, maman', 'acheter', 'achèterait', 'des abricots.', '« Si le marché était » appelle le conditionnel. Avec « maman » (elle), la terminaison est -rait : achèterait.', ['achètera', 'achète', 'achèterais']),
    D('c6-cui-105', 1, T, 'Si vous aviez une poêle, vous', 'retourner', 'retourneriez', 'les crêpes en l\'air.', '« Si vous aviez » est à l\'imparfait : il faut le conditionnel. Avec « vous », la terminaison est -riez.', ['retournerez', 'retournez', 'retournerions']),
    D('c6-cui-106', 1, T, 'À ta place, j\'', 'ajouter', 'ajouterais', 'un peu de cannelle dans la compote.', '« À ta place » imagine une situation : c\'est le conditionnel. Avec « je », la terminaison est -rais, avec un s.', ['ajouterai', 'ajoutais', 'ajouterait']),
    D('c6-cui-107', 1, T, 'Si les enfants avaient le temps, ils', 'décorer', 'décoreraient', 'des sablés en forme d\'étoile.', '« Si les enfants avaient » appelle le conditionnel. Avec « ils », la terminaison est -raient : décoreraient.', ['décoreront', 'décoraient', 'décorerait']),
    D('c6-cui-108', 1, T, 'Si papi avait un grand chaudron, il', 'mitonner', 'mitonnerait', 'une soupe pour tout le village.', '« Si papi avait » est à l\'imparfait : l\'autre verbe est au conditionnel. Avec « il », on écrit -rait.', ['mitonnera', 'mitonne', 'mitonnerais']),
    D('c6-cui-109', 1, T, 'Si nous avions un jardin, nous', 'planter', 'planterions', 'des tomates et des courgettes.', '« Si nous avions » appelle le conditionnel. Avec « nous », la terminaison est -rions : planterions.', ['planterons', 'plantons', 'planteraient']),
    D('c6-cui-110', 1, T, 'Si j\'avais du chocolat, j\'en', 'donner', 'donnerais', 'un carré à chacun.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », on écrit -rais : donnerais.', ['donnerai', 'donne', 'donnerait']),

    // Palier 2 : saisie, 2e et 3e groupes, politesse et « à ta place »
    D('c6-cui-201', 2, T, 'Pour être poli à la boulangerie, on dit : « Je', 'vouloir', 'voudrais', 'deux croissants, s\'il vous plaît. »', 'Pour demander poliment, on emploie le conditionnel. « Vouloir » a le radical « voud- » : je voudrais, en -rais.'),
    D('c6-cui-202', 2, T, 'Si le pâtissier avait plus de temps, il', 'finir', 'finirait', 'ses macarons avant midi.', '« Si le pâtissier avait » appelle le conditionnel. On garde l\'infinitif « finir » et on ajoute -ait : finirait.'),
    D('c6-cui-203', 2, T, 'Si nous avions de la levure, nous', 'réussir', 'réussirions', 'une brioche bien gonflée.', '« Si nous avions » (imparfait) demande le conditionnel. Avec « nous », on ajoute -ions à « réussir ».'),
    D('c6-cui-204', 2, T, 'Si tu lisais la recette, tu', 'comprendre', 'comprendrais', 'chaque étape du gâteau.', '« Si tu lisais » appelle le conditionnel. L\'infinitif perd son e final : comprendr-, puis -ais avec « tu ».'),
    D('c6-cui-205', 2, T, 'Si vous aviez un panier, vous le', 'remplir', 'rempliriez', 'de cerises du verger.', '« Si vous aviez » est à l\'imparfait : il faut le conditionnel. Avec « vous », on écrit « remplir » + -iez.'),
    D('c6-cui-206', 2, T, 'À ta place, je', 'choisir', 'choisirais', 'la tarte aux framboises.', '« À ta place » imagine ce qu\'on ferait : c\'est le conditionnel. Avec « je », on ajoute -ais : choisirais.'),
    D('c6-cui-207', 2, T, 'Si les pâtes cuisaient trop longtemps, elles', 'ramollir', 'ramolliraient', 'dans la casserole.', '« Si les pâtes cuisaient » appelle le conditionnel. Avec « elles », on ajoute -aient à l\'infinitif.'),
    D('c6-cui-208', 2, T, 'Si papa ouvrait une crêperie, il', 'vendre', 'vendrait', 'des crêpes au sucre et au citron.', '« Si papa ouvrait » est à l\'imparfait : conditionnel. « Vendre » perd son e : vendr-, puis -ait avec « il ».'),
    D('c6-cui-209', 2, T, 'Si tu aimais le piquant, tu', 'mettre', 'mettrais', 'du piment dans ta sauce.', '« Si tu aimais » appelle le conditionnel. « Mettre » perd son e final : mettr-, puis -ais avec « tu ».'),
    D('c6-cui-210', 2, T, 'Si les invités arrivaient tôt, ils', 'attendre', 'attendraient', 'le dessert dans le jardin.', '« Si les invités arrivaient » demande le conditionnel. « Attendre » devient attendr-, puis -aient avec « ils ».'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-cui-301', 3, T, 'Si tu goûtais ce gratin, tu', 'être', 'serais', 'surpris par son bon goût.', '« Si tu goûtais » appelle le conditionnel. « Être » a un radical irrégulier, « ser- » : tu serais, en -ais.'),
    D('c6-cui-302', 3, T, 'Si nous avions des œufs, nous', 'faire', 'ferions', 'une omelette aux champignons.', '« Si nous avions » demande le conditionnel. « Faire » a le radical « fer- » : nous ferions, en -ions.'),
    D('c6-cui-303', 3, T, 'Si le marché était plus près, j\'y', 'aller', 'irais', 'tous les samedis matin.', '« Si le marché était » appelle le conditionnel. « Aller » change de radical, « ir- » : j\'irais, en -ais.'),
    D('c6-cui-304', 3, T, 'Si tu m\'aidais, nous', 'pouvoir', 'pourrions', 'préparer un couscous pour vingt personnes.', '« Si tu m\'aidais » demande le conditionnel. « Pouvoir » a le radical « pourr- », avec deux r : nous pourrions.'),
    D('c6-cui-305', 3, T, 'Si vous suiviez un atelier, vous', 'savoir', 'sauriez', 'rouler des sushis.', '« Si vous suiviez » appelle le conditionnel. « Savoir » a le radical « saur- » : vous sauriez, en -iez.'),
    D('c6-cui-306', 3, T, 'Si mamie préparait des beignets, mes cousins', 'venir', 'viendraient', 'tout de suite.', '« Si mamie préparait » demande le conditionnel. « Venir » a le radical « viendr- » : ils viendraient.'),
    D('c6-cui-307', 3, T, 'Si le four avait une vitre, on', 'voir', 'verrait', 'le soufflé gonfler.', '« Si le four avait » appelle le conditionnel. « Voir » a le radical « verr- », avec deux r : on verrait.'),
    D('c6-cui-308', 3, T, 'Si tu avais des citrons, tu', 'avoir', 'aurais', 'de quoi faire une citronnade.', '« Si tu avais » est à l\'imparfait : l\'autre verbe est au conditionnel. « Avoir » a le radical « aur- » : tu aurais.'),
    D('c6-cui-309', 3, T, 'Si la pâte reposait une heure, elle', 'devenir', 'deviendrait', 'plus souple sous le rouleau.', '« Si la pâte reposait » demande le conditionnel. « Devenir » fait comme « venir » : elle deviendrait.'),
    D('c6-cui-310', 3, T, 'Si j\'entendais la sonnerie du four, je', 'courir', 'courrais', 'sortir les cookies.', '« Si j\'entendais » appelle le conditionnel. « Courir » prend deux r au conditionnel : je courrais.'),

    // Palier 4 : saisie, pièges -rai (futur) contre -rais (conditionnel) avec « je »
    D('c6-cui-401', 4, T, 'Demain, c\'est promis, je', 'préparer', 'préparerai', 'des pancakes pour le petit déjeuner.', '« Demain, c\'est promis » annonce un futur certain, pas une supposition. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-cui-402', 4, T, 'Si j\'avais des myrtilles, j\'en', 'mettre', 'mettrais', 'dans les muffins.', '« Si j\'avais » est à l\'imparfait : c\'est une supposition, donc le conditionnel. Avec « je », on écrit -rais.'),
    D('c6-cui-403', 4, T, 'Quand tu viendras dimanche, je', 'cuisiner', 'cuisinerai', 'un tajine aux abricots.', '« Quand tu viendras » est au futur : l\'action est certaine. Avec « je », le futur se termine par -rai, sans s.'),
    D('c6-cui-404', 4, T, 'Si je savais faire du pain, je', 'pétrir', 'pétrirais', 'la pâte tous les matins.', '« Si je savais » (imparfait) montre une supposition : conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-cui-405', 4, T, 'Dès que la pâte aura levé, je', 'façonner', 'façonnerai', 'les petits pains.', '« Dès que la pâte aura levé » parle d\'un moment futur certain : c\'est le futur. Avec « je », on écrit -rai.'),
    D('c6-cui-406', 4, T, 'Si j\'étais pâtissier, j\'', 'inventer', 'inventerais', 'un gâteau à la pistache et à la framboise.', '« Si j\'étais pâtissier » imagine une situation : c\'est le conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-cui-407', 4, T, 'L\'été prochain, quand mes cousins seront là, je', 'griller', 'grillerai', 'des épis de maïs.', '« L\'été prochain » et « seront » annoncent un futur certain. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-cui-408', 4, T, 'Si j\'avais un potager, je', 'cultiver', 'cultiverais', 'des radis et des salades.', '« Si j\'avais un potager » est une supposition à l\'imparfait : la suite est au conditionnel, en -rais avec « je ».'),
    D('c6-cui-409', 4, T, 'Demain matin, c\'est sûr, j\'', 'aller', 'irai', 'au marché acheter des poireaux.', '« Demain matin, c\'est sûr » annonce un futur certain. « Aller » a le radical « ir- » ; avec « je », on écrit -ai.'),
    D('c6-cui-410', 4, T, 'Si je trouvais des pommes, je', 'faire', 'ferais', 'une compote à la cannelle.', '« Si je trouvais » (imparfait) pose une condition : c\'est le conditionnel. « Faire » donne « fer- » + -ais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-cui-101', 1, T, 'Léo,', 'laver', 'lave', 'tes mains avant de toucher la pâte.', '« Léo » et « tes » montrent qu\'on parle à « tu ». À l\'impératif, un verbe en -er s\'écrit sans s : lave.', ['laves', 'lavent', 'lavé']),
    O('c7-cui-102', 1, T, 'Toi et moi,', 'mélanger', 'mélangeons', 'la farine et le sucre dans ce saladier.', '« Toi et moi », c\'est « nous » : l\'impératif finit par -ons. On garde le e après le g : mélangeons.', ['mélangons', 'mélangeont', 'mélangent']),
    O('c7-cui-103', 1, T, 'Les enfants,', 'goûter', 'goûtez', 'vos tartines avant d\'ajouter du miel.', 'On parle à plusieurs enfants (« vos ») : c\'est l\'impératif avec « vous », qui se termine par -ez.', ['goûtes', 'goûtent', 'goûté']),
    O('c7-cui-104', 1, T, 'Inès,', 'éplucher', 'épluche', 'ces carottes, puis coupe-les en rondelles.', 'On parle à Inès, donc à « tu » (« coupe-les »). Les verbes en -er n\'ont pas de s à l\'impératif : épluche.', ['épluches', 'épluchent', 'épluché']),
    O('c7-cui-105', 1, T, 'Ce soir, toi et moi,', 'cuisiner', 'cuisinons', 'une soupe de potiron.', '« Toi et moi » veut dire « nous » : à l\'impératif, le verbe se termine par -ons, sans sujet : cuisinons.', ['cuisinont', 'cuisinent', 'cuisiné']),
    O('c7-cui-106', 1, T, 'Les amis,', 'apporter', 'apportez', 'vos assiettes près du barbecue.', 'On s\'adresse à plusieurs amis (« vos ») : impératif avec « vous », terminaison -ez : apportez.', ['apportes', 'apportent', 'apporté']),
    O('c7-cui-107', 1, T, '', 'verser', 'Verse', 'doucement ton lait dans la pâte à crêpes, Lucas.', 'On parle à Lucas (« ton ») : impératif avec « tu ». Pour un verbe en -er, pas de s à la fin : verse.', ['Verses', 'Versent', 'Versé']),
    O('c7-cui-108', 1, T, 'Papa et toi,', 'décorer', 'décorez', 'le gâteau avec des fraises.', '« Papa et toi », c\'est « vous » : à l\'impératif, le verbe se termine par -ez : décorez.', ['décores', 'décorent', 'décoré']),
    O('c7-cui-109', 1, T, '', 'remuer', 'Remue', 'ta sauce tomate pour qu\'elle n\'attache pas, Chloé.', 'On parle à Chloé (« ta ») : impératif avec « tu ». Les verbes en -er s\'écrivent sans s : remue.', ['Remues', 'Remuent', 'Remué']),
    O('c7-cui-110', 1, T, 'Les enfants, avec moi,', 'ranger', 'rangeons', 'les bols après le goûter.', '« Avec moi » montre que celui qui parle participe : c\'est « nous », en -ons. On garde le e après le g.', ['rangons', 'rangeont', 'rangent']),

    // Palier 2 : saisie, -er sans s, autres verbes avec s
    O('c7-cui-201', 2, T, 'Sami,', 'choisir', 'choisis', 'ton fruit préféré pour la salade.', 'On parle à Sami (« ton ») : impératif avec « tu ». « Choisir » n\'est pas en -er, il garde son s : choisis.'),
    O('c7-cui-202', 2, T, 'Les enfants,', 'finir', 'finissez', 'vos haricots verts avant le dessert.', 'On parle à plusieurs enfants (« vos ») : impératif avec « vous ». « Finir » prend -iss- puis -ez : finissez.'),
    O('c7-cui-203', 2, T, 'Toi et moi,', 'prendre', 'prenons', 'le panier et partons au marché.', '« Toi et moi », c\'est « nous », comme « partons ». À l\'impératif, « prendre » fait prenons, en -ons.'),
    O('c7-cui-204', 2, T, 'Nina,', 'mettre', 'mets', 'ton tablier avant de commencer la recette.', 'On parle à Nina (« ton ») : impératif avec « tu ». « Mettre » n\'est pas en -er : il garde le s, mets.'),
    O('c7-cui-205', 2, T, '', 'servir', 'Sers', 'la soupe bien chaude à ton petit frère, Élise.', 'On parle à Élise (« ton ») : impératif avec « tu ». « Servir » n\'est pas en -er, donc il prend un s : sers.'),
    O('c7-cui-206', 2, T, 'Mamie et toi,', 'attendre', 'attendez', 'que la pâte à pain double de volume.', '« Mamie et toi », c\'est « vous » : à l\'impératif, le verbe se termine par -ez : attendez.'),
    O('c7-cui-207', 2, T, 'Tom,', 'couper', 'coupe', 'ton pain en tranches fines, s\'il te plaît.', 'On parle à Tom (« ton », « te ») : impératif avec « tu ». Verbe en -er, donc pas de s : coupe.'),
    O('c7-cui-208', 2, T, '', 'pétrir', 'Pétrissons', 'la pâte ensemble, toi et moi, pendant dix minutes.', '« Toi et moi », c\'est « nous ». « Pétrir » se conjugue comme « finir » : -iss- puis -ons, pétrissons.'),
    O('c7-cui-209', 2, T, '', 'remplir', 'Remplis', 'ton verre d\'eau fraîche, Hugo.', 'On parle à Hugo (« ton ») : impératif avec « tu ». « Remplir » n\'est pas en -er : il garde le s, remplis.'),
    O('c7-cui-210', 2, T, 'Papi et toi,', 'sortir', 'sortez', 'les pizzas du four avec des gants.', '« Papi et toi », c\'est « vous » : à l\'impératif, on écrit le verbe avec -ez, sans sujet : sortez.'),

    // Palier 3 : saisie, être, avoir et verbes irréguliers
    O('c7-cui-301', 3, T, 'Pendant la cuisson, Lila,', 'être', 'sois', 'patiente et n\'ouvre pas le four.', 'On parle à Lila (« n\'ouvre pas ») : impératif avec « tu ». « Être » est irrégulier : sois, avec un s.'),
    O('c7-cui-302', 3, T, 'Toi et moi,', 'être', 'soyons', 'prêts à servir le dîner à sept heures.', '« Toi et moi », c\'est « nous ». À l\'impératif, « être » devient soyons, avec un y et -ons.'),
    O('c7-cui-303', 3, T, 'Les enfants,', 'avoir', 'ayez', 'toujours un torchon propre près de vous.', '« Près de vous » montre qu\'on parle à « vous ». L\'impératif d\'« avoir » est irrégulier : ayez, avec un y.'),
    O('c7-cui-304', 3, T, 'Arthur,', 'avoir', 'aie', 'confiance : ta mayonnaise va bien prendre.', 'On parle à Arthur (« ta ») : impératif avec « tu ». « Avoir » donne aie, avec un e final et sans s.'),
    O('c7-cui-305', 3, T, 'Papa et toi,', 'faire', 'faites', 'chauffer le four à cent quatre-vingts degrés.', '« Papa et toi », c\'est « vous ». À l\'impératif, « faire » est irrégulier : faites, et non « faisez ».'),
    O('c7-cui-306', 3, T, 'Jules,', 'aller', 'va', 'chercher trois œufs dans le réfrigérateur.', 'On parle à Jules : impératif avec « tu ». « Aller » s\'écrit va, sans s, comme les verbes en -er.'),
    O('c7-cui-307', 3, T, 'Les enfants,', 'venir', 'venez', 'goûter vos crêpes tant qu\'elles sont chaudes.', 'On parle à plusieurs enfants (« vos ») : impératif avec « vous ». « Venir » fait venez, en -ez.'),
    O('c7-cui-308', 3, T, 'Maman et toi,', 'dire', 'dites', 'aux invités que le repas est servi.', '« Maman et toi », c\'est « vous ». À l\'impératif, « dire » est irrégulier : dites, et non « disez ».'),
    O('c7-cui-309', 3, T, 'Clara,', 'savoir', 'sache', 'qu\'on sale l\'eau des pâtes quand elle bout.', 'On parle à Clara : impératif avec « tu ». « Savoir » change de radical : sache, avec un e et sans s.'),
    O('c7-cui-310', 3, T, '', 'installer', 'Installons', '-nous à table : le couscous est prêt.', 'Le pronom « nous » après le trait d\'union montre la personne : impératif avec « nous », en -ons.'),

    // Palier 4 : saisie, pièges (vas-y, manges-en, verbes en -ir qui font comme -er)
    O('c7-cui-401', 4, T, '', 'aller', 'Vas', '-y, Lucie : le boulanger t\'attend avec ta baguette.', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-cui-402', 4, T, 'Il reste de la soupe :', 'manger', 'manges', '-en encore un bol, Théo.', 'Devant « en », un verbe en -er prend un s pour la liaison : manges-en. Sans « en », on écrit « mange ».'),
    O('c7-cui-403', 4, T, '', 'cueillir', 'Cueille', 'les framboises mûres, Anna, et garde-les pour la tarte.', 'On parle à Anna : « tu ». « Cueillir » se conjugue comme un verbe en -er : à l\'impératif, cueille, sans s.'),
    O('c7-cui-404', 4, T, 'La pâte est trop épaisse :', 'ajouter', 'ajoutes', '-y un peu de lait, Nour.', 'Devant « y », un verbe en -er prend un s pour la liaison : ajoutes-y. Sans « y », on écrit « ajoute ».'),
    O('c7-cui-405', 4, T, '', 'offrir', 'Offre', 'une part de gâteau à ta voisine, Margaux.', 'On parle à Margaux (« ta ») : « tu ». « Offrir » se conjugue comme un verbe en -er : offre, sans s.'),
    O('c7-cui-406', 4, T, '', 'servir', 'Servez', '-vous de salade, les amis, il y en a beaucoup.', 'Le pronom « vous » après le trait d\'union montre la personne : impératif avec « vous », terminaison -ez.'),
    O('c7-cui-407', 4, T, '', 'ouvrir', 'Ouvre', 'ton panier, Ethan, et montre-moi tes légumes.', 'On parle à Ethan (« ton ») : « tu ». « Ouvrir » se conjugue comme un verbe en -er : ouvre, sans s.'),
    O('c7-cui-408', 4, T, 'Les apprentis,', 'savoir', 'sachez', 'que la pâte feuilletée demande de la patience.', 'On parle à plusieurs apprentis : « vous ». « Savoir » a un impératif irrégulier : sachez, et non « savez ».'),
    O('c7-cui-409', 4, T, '', 'faire', 'Fais', '-en encore, Romane : tes crêpes sont délicieuses !', '« Faire » n\'est pas en -er : à l\'impératif avec « tu », il garde son s, fais-en, comme « fais » tout seul.'),
    O('c7-cui-410', 4, T, 'Les enfants,', 'boire', 'buvez', 'vos jus de pomme avec une paille.', 'On parle à plusieurs enfants (« vos ») : « vous ». « Boire » change de radical : buvez, avec -ez.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er à la 3e personne surtout
    S('c8-cui-101', 1, T, 'Soudain, le chef', 'goûter', 'goûta', 'la sauce et ajouta une pincée de sel.', '« Soudain » et « ajouta » montrent une action brève : c\'est le passé simple. Avec « il », un verbe en -er finit par -a.', ['goûtait', 'goûte', 'goûtat']),
    S('c8-cui-102', 1, T, 'Ce jour-là, les enfants', 'préparer', 'préparèrent', 'une salade de fruits, puis ils la partagèrent.', '« Ce jour-là » et « partagèrent » racontent des actions terminées : passé simple. Avec « ils », on écrit -èrent.', ['préparaient', 'préparent', 'préparairent']),
    S('c8-cui-103', 1, T, 'Tout à coup, la pâte', 'gonfler', 'gonfla', 'et doubla de volume.', '« Tout à coup » et « doubla » montrent une action soudaine : passé simple. Verbe en -er avec « elle » : -a.', ['gonflait', 'gonfle', 'gonflat']),
    S('c8-cui-104', 1, T, 'Alors, mamie', 'retourner', 'retourna', 'la crêpe d\'un geste vif et la posa dans l\'assiette.', '« Alors » et « posa » enchaînent des actions terminées : passé simple. Avec « mamie » (elle), on écrit -a.', ['retournait', 'retourne', 'retournat']),
    S('c8-cui-105', 1, T, 'Ce matin-là, je', 'cuisiner', 'cuisinai', 'mon premier gâteau, puis je le servis à ma famille.', '« Ce matin-là » et « je le servis » racontent une action finie : passé simple. Avec « je », un verbe en -er prend -ai.', ['cuisinais', 'cuisine', 'cuisinas']),
    S('c8-cui-106', 1, T, 'Soudain, les pizzaïolos', 'lancer', 'lancèrent', 'la pâte à pizza en l\'air.', '« Soudain » annonce une action brève : passé simple. Avec « ils », un verbe en -er se termine par -èrent.', ['lançaient', 'lancent', 'lançairent']),
    S('c8-cui-107', 1, T, 'Tout à coup, nous', 'remarquer', 'remarquâmes', 'une délicieuse odeur de pain chaud.', '« Tout à coup » montre une action soudaine : passé simple. Avec « nous », on écrit -âmes, avec un accent circonflexe.', ['remarquions', 'remarquons', 'remarquames']),
    S('c8-cui-108', 1, T, 'Ce jour-là, Paul', 'inventer', 'inventa', 'une recette de cookies, puis il la recopia.', '« Ce jour-là » et « recopia » racontent des actions terminées : passé simple. Avec « Paul » (il), on écrit -a.', ['inventait', 'invente', 'inventat']),
    S('c8-cui-109', 1, T, 'Alors, les deux amies', 'partager', 'partagèrent', 'le dernier croissant du panier.', '« Alors » introduit une action terminée dans le récit : passé simple. Avec « elles », on écrit -èrent.', ['partageaient', 'partagent', 'partagèrant']),
    S('c8-cui-110', 1, T, 'Soudain, le boulanger', 'saupoudrer', 'saupoudra', 'les beignets de sucre glace.', '« Soudain » montre une action brève et finie : passé simple. Avec « il », un verbe en -er se termine par -a.', ['saupoudrait', 'saupoudre', 'saupoudrat']),

    // Palier 2 : saisie, verbes en -ir et -re, et « je » ou « nous »
    S('c8-cui-201', 2, T, 'Soudain, le pâtissier', 'saisir', 'saisit', 'une poche à douille et dessina une rose.', '« Soudain » et « dessina » montrent le passé simple. « Saisir » est comme « finir » : avec « il », -it.'),
    S('c8-cui-202', 2, T, 'Ce jour-là, les apprentis', 'réussir', 'réussirent', 'leurs croissants du premier coup.', '« Ce jour-là » et « du premier coup » montrent une action terminée : passé simple. Avec « ils », -irent.'),
    S('c8-cui-203', 2, T, 'Tout à coup, papa', 'ouvrir', 'ouvrit', 'le four et sortit un gratin doré.', '« Tout à coup » et « sortit » racontent des actions brèves : passé simple. « Ouvrir » fait -it avec « il ».'),
    S('c8-cui-204', 2, T, 'Alors, les invités', 'applaudir', 'applaudirent', 'le cuisinier qui apportait le dessert.', '« Alors » introduit une action soudaine et terminée : passé simple. Avec « ils », « applaudir » fait -irent.'),
    S('c8-cui-205', 2, T, 'Ce soir-là, je', 'servir', 'servis', 'la soupe, puis je découpai le pain.', '« Ce soir-là » et « je découpai » racontent des actions finies : passé simple. Avec « je », « servir » fait -is.'),
    S('c8-cui-206', 2, T, 'Soudain, nous', 'entendre', 'entendîmes', 'la sonnerie du minuteur.', '« Soudain » annonce le passé simple. Avec « nous », « entendre » fait -îmes, avec un accent circonflexe sur le i.'),
    S('c8-cui-207', 2, T, 'Tout à coup, les oignons', 'brunir', 'brunirent', 'dans la poêle et embaumèrent la cuisine.', '« Tout à coup » et « embaumèrent » montrent le passé simple. « Brunir » est comme « finir » : -irent.'),
    S('c8-cui-208', 2, T, 'Ce jour-là, la marchande', 'choisir', 'choisit', 'ses plus belles pêches et nous les offrit.', '« Ce jour-là » et « offrit » racontent des actions finies : passé simple. Avec « elle », « choisir » fait -it.'),
    S('c8-cui-209', 2, T, 'Alors, j\'', 'attraper', 'attrapai', 'une cuillère et goûtai la confiture.', '« Alors » et « goûtai » enchaînent des actions : passé simple. Avec « je », un verbe en -er finit par -ai.'),
    S('c8-cui-210', 2, T, 'Soudain, les enfants', 'répondre', 'répondirent', 'tous ensemble : « Des crêpes ! »', '« Soudain » montre une action brève : passé simple. « Répondre » se termine par -irent avec « ils ».'),

    // Palier 3 : saisie, passés simples irréguliers
    S('c8-cui-301', 3, T, 'Soudain, le chef', 'prendre', 'prit', 'un fouet et battit les œufs.', '« Soudain » et « battit » montrent le passé simple. « Prendre » est irrégulier : il prit, avec -it.'),
    S('c8-cui-302', 3, T, 'Ce jour-là, mamie', 'mettre', 'mit', 'des pépites de chocolat dans la pâte, puis elle l\'enfourna.', '« Ce jour-là » et « enfourna » racontent des actions finies : passé simple. « Mettre » fait elle mit.'),
    S('c8-cui-303', 3, T, 'Tout à coup, les enfants', 'voir', 'virent', 'arriver le gâteau d\'anniversaire.', '« Tout à coup » annonce le passé simple. « Voir » est irrégulier : ils virent, avec la terminaison -irent.'),
    S('c8-cui-304', 3, T, 'Alors, le boulanger se tourna et', 'dire', 'dit', 'à son apprenti : « Façonne les baguettes. »', '« Se tourna » est au passé simple, donc « dire » aussi. « Dire » fait il dit, en -it, comme au présent.'),
    S('c8-cui-305', 3, T, 'Ce matin-là, nous', 'boire', 'bûmes', 'un chocolat chaud, puis nous rentrâmes du marché.', '« Rentrâmes » est au passé simple. « Boire » fait nous bûmes, avec -ûmes et un accent circonflexe.'),
    S('c8-cui-306', 3, T, 'Soudain, la cuisinière', 'courir', 'courut', 'vers le four pour sortir les madeleines.', '« Soudain » montre une action brève : passé simple. « Courir » fait elle courut, avec la terminaison -ut.'),
    S('c8-cui-307', 3, T, 'Ce jour-là, les apprentis', 'écrire', 'écrivirent', 'une recette de tarte au citron, puis ils la testèrent.', '« Ce jour-là » et « testèrent » montrent le passé simple. « Écrire » prend un v : ils écrivirent.'),
    S('c8-cui-308', 3, T, 'Tout à coup, mon petit frère', 'vouloir', 'voulut', 'goûter la sauce au chocolat.', '« Tout à coup » annonce une action soudaine : passé simple. « Vouloir » fait il voulut, en -ut.'),
    S('c8-cui-309', 3, T, 'Alors, je', 'lire', 'lus', 'la recette à voix haute, puis je pesai la farine.', '« Alors » et « je pesai » enchaînent des actions : passé simple. « Lire » fait je lus, en -us.'),
    S('c8-cui-310', 3, T, 'Ce jour-là, le pâtissier', 'cuire', 'cuisit', 'trois cents macarons, puis il les garnit.', '« Ce jour-là » et « garnit » montrent le passé simple. « Cuire » prend un s : il cuisit, en -it.'),

    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-cui-401', 4, T, 'Soudain, mes cousins', 'venir', 'vinrent', 'nous aider à éplucher les pommes.', '« Soudain » montre le passé simple. « Venir » est très irrégulier : ils vinrent, avec -inrent.'),
    S('c8-cui-402', 4, T, 'Ce jour-là, le marchand', 'tenir', 'tint', 'sa promesse et nous offrit des clémentines.', '« Ce jour-là » et « offrit » racontent des actions finies : passé simple. « Tenir » fait il tint, en -int.'),
    S('c8-cui-403', 4, T, 'Enfin, à midi, le repas', 'être', 'fut', 'prêt, et chacun s\'assit à table.', '« Enfin » et « s\'assit » montrent le passé simple. « Être » devient il fut, avec la terminaison -ut.', { variants: ['était'] }),
    S('c8-cui-404', 4, T, 'Alors, nous', 'faire', 'fîmes', 'une pâte à pizza et l\'étalâmes au rouleau.', '« Alors » et « étalâmes » montrent le passé simple. « Faire » fait nous fîmes, avec un accent circonflexe.'),
    S('c8-cui-405', 4, T, 'Ce matin-là, j\'', 'avoir', 'eus', 'l\'idée de préparer un pain perdu, et je me mis au travail.', '« Ce matin-là » et « je me mis » montrent le passé simple. « Avoir » fait j\'eus, en -us.'),
    S('c8-cui-406', 4, T, 'Soudain, les deux chefs', 'avoir', 'eurent', 'envie de cuisiner une paella aux légumes.', '« Soudain » annonce une action brève : passé simple. « Avoir » fait ils eurent, avec la terminaison -urent.'),
    S('c8-cui-407', 4, T, 'Ce jour-là, nous', 'venir', 'vînmes', 'au marché dès l\'aube et choisîmes des melons.', '« Ce jour-là » et « choisîmes » montrent le passé simple. « Venir » fait nous vînmes, avec un accent circonflexe.'),
    S('c8-cui-408', 4, T, 'Tout à coup, les pâtissiers', 'faire', 'firent', 'une pause pour goûter leurs éclairs.', '« Tout à coup » montre une action soudaine : passé simple. « Faire » fait ils firent, en -irent.'),
    S('c8-cui-409', 4, T, 'Alors, je', 'tenir', 'tins', 'la poêle à deux mains et fis sauter la crêpe.', '« Alors » et « fis sauter » montrent le passé simple. « Tenir » fait je tins, avec la terminaison -ins.'),
    S('c8-cui-410', 4, T, 'Ce soir-là, les invités', 'être', 'furent', 'ravis et redemandèrent du couscous.', '« Ce soir-là » et « redemandèrent » montrent le passé simple. « Être » fait ils furent, en -urent.', { variants: ['étaient'] })
  ]);
})();
