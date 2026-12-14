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
    C('c5-cui-104', 1, T, 'Hier soir, tu as', 'goûter', 'goûté', 'le chocolat de Willy Wonka.', '« Hier soir » et l\'auxiliaire « as » demandent le participe passé. Pour un verbe en -er, il se termine par -é : goûté.', ['goûter', 'goûtais', 'goûtez']),
    C('c5-cui-105', 1, T, 'La semaine dernière, vous avez', 'cueillir', 'cueilli', 'des cerises dans le verger de mamie.', 'Après « vous avez », on écrit le participe passé. Au féminin, « cueillie » : on n\'entend rien après le i, donc cueilli.', ['cueillis', 'cueillit', 'cueillir']),
    C('c5-cui-106', 1, T, 'Samedi, au marché, maman a', 'choisir', 'choisi', 'des tomates bien rouges pour la salade.', '« Samedi » et l\'auxiliaire « a » forment le passé composé. Les verbes comme « finir » ont un participe en -i : choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-cui-107', 1, T, 'Tout à l\'heure, mon frère a', 'mélanger', 'mélangé', 'le chocolat fondu avec le beurre.', 'L\'auxiliaire « a » au présent annonce le passé composé. Verbe en -er : le participe passé se termine par -é.', ['mélanger', 'mélangeait', 'mélangez']),
    C('c5-cui-108', 1, T, 'Ce midi, les enfants ont', 'dévorer', 'dévoré', 'une grande assiette de pâtes à la tomate.', 'Après l\'auxiliaire « ont », il faut le participe passé. Remplace par « vendu » : c\'est un participe en -é.', ['dévorer', 'dévoraient', 'dévorez']),
    C('c5-cui-109', 1, T, 'Avant-hier, nous avons', 'servir', 'servi', 'une soupe de potiron à nos voisins.', '« Avant-hier » et « avons » forment le passé composé. Au féminin, « servie » : rien ne s\'entend après le i, donc servi.', ['servis', 'servit', 'servir']),
    C('c5-cui-110', 1, T, 'L\'été dernier, j\'ai', 'récolter', 'récolté', 'des courgettes dans le potager.', '« L\'été dernier » et « j\'ai » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['récolter', 'récoltais', 'récoltez']),

    // Palier 2 : saisie, participes en -é, -i et -u
    C('c5-cui-201', 2, T, 'Pour la mousse au chocolat, Hugo a longuement', 'battre', 'battu', 'les blancs en neige.', 'L\'adverbe « longuement » se glisse entre l\'auxiliaire « a » et le participe passé. « Battre » fait son participe en -u : battu.'),
    C('c5-cui-202', 2, T, 'Au marché couvert, le maraîcher a déjà', 'vendre', 'vendu', 'toutes ses fraises de Plougastel.', '« Déjà » s\'intercale entre l\'auxiliaire « a » et le participe passé. « Vendre » fait vendu, comme rendre et attendre.'),
    C('c5-cui-203', 2, T, 'Hier soir, toute la famille et moi avons', 'attendre', 'attendu', 'la sortie du gratin avec impatience.', '« Toute la famille et moi », c\'est « nous » : d\'où l\'auxiliaire « avons ». « Attendre » fait son participe en -u : attendu.'),
    C('c5-cui-204', 2, T, 'Pendant le pique-nique, tu as soigneusement', 'remplir', 'rempli', 'les gobelets de jus de pomme.', '« Soigneusement » sépare « as » du participe passé. « Remplir » est comme « finir » : son participe finit par -i, rempli.'),
    C('c5-cui-205', 2, T, 'Au bord du lac, vous avez lentement', 'griller', 'grillé', 'des brochettes de courgettes et de poivrons.', '« Lentement » se place entre « avez » et le participe passé. Verbe en -er : le participe se termine par -é, grillé.'),
    C('c5-cui-206', 2, T, 'Pour le repas du dimanche, papa a doucement', 'rôtir', 'rôti', 'un poulet fermier au thym et au romarin.', '« Doucement » s\'intercale après l\'auxiliaire « a ». « Rôtir » se conjugue comme « finir » : le participe est rôti, en -i.'),
    C('c5-cui-207', 2, T, 'Avant de napper les choux, les pâtissiers ont', 'fondre', 'fondu', 'le chocolat noir au bain-marie.', 'Après l\'auxiliaire « ont », il faut le participe passé. « Fondre » fait son participe en -u : fondu.'),
    C('c5-cui-208', 2, T, 'Au petit déjeuner, malgré la chaleur, j\'ai', 'boire', 'bu', 'un grand bol de chocolat fumant.', '« J\'ai » annonce le passé composé, malgré le complément qui s\'intercale avant. Le participe passé de « boire » est très court : bu.'),
    C('c5-cui-209', 2, T, 'Pour l\'anniversaire de papi, ma sœur a généreusement', 'garnir', 'garni', 'la pizza d\'olives et de poivrons.', '« Généreusement » se glisse entre « a » et le participe passé. « Garnir » est comme « finir » : participe en -i, garni.'),
    C('c5-cui-210', 2, T, 'L\'an dernier, en classe, nous avons attentivement', 'lire', 'lu', 'un livre de recettes venues du Japon.', '« Attentivement » sépare « avons » du participe passé. Le participe passé de « lire » est lu, en -u.'),

    // Palier 3 : saisie, participes en -is, -it, -ert, -int, et quelques verbes avec être
    C('c5-cui-301', 3, T, 'Avant l\'arrivée des invités, mon cousin et moi avons', 'mettre', 'mis', 'la grande nappe brodée de mamie.', '« Mon cousin et moi », c\'est « nous » : avons. Au féminin, on dit « mise » : on entend le s, donc mis s\'écrit avec un s.'),
    C('c5-cui-302', 3, T, 'Qu\'a donc', 'prendre', 'pris', 'le chef pour découper ce melon si mûr ?', 'Le sujet « le chef » est placé après le verbe. « A » annonce le passé composé ; au féminin, on dirait « prise » : pris finit par un s.'),
    C('c5-cui-303', 3, T, 'Hier soir, pour accompagner le poisson, ma tante a', 'cuire', 'cuit', 'des légumes croquants à la vapeur.', 'Après l\'auxiliaire « a », on écrit le participe passé. Au féminin, on dit « cuite » : cuit se termine donc par un t.'),
    C('c5-cui-304', 3, T, 'Pour le goûter des cousins, nous avons enfin', 'ouvrir', 'ouvert', 'le pot de confiture d\'abricots de l\'été.', '« Enfin » sépare « avons » du participe passé. « Ouvrir » a un participe irrégulier en -ert : ouvert.'),
    C('c5-cui-305', 3, T, 'Dans un vieux carnet à spirale, mamie a', 'écrire', 'écrit', 'sa fameuse recette de clafoutis.', 'L\'auxiliaire « a » forme le passé composé. Au féminin, « écrite » : on entend le t, donc écrit.'),
    C('c5-cui-306', 3, T, 'Pour la fête du pain, les enfants de l\'école ont', 'peindre', 'peint', 'une immense affiche aux couleurs vives.', 'Après l\'auxiliaire « ont », il faut le participe passé. « Peindre » fait -int : peint, avec un t comme « peinte ».'),
    C('c5-cui-307', 3, T, 'Ce matin, ma sœur, qui se lève toujours tôt, est', 'aller', 'allée', 'chercher des croissants à la boulangerie.', 'Avec « être », le participe s\'accorde avec le sujet, même éloigné. Le sujet est « ma sœur », féminin : allée.'),
    C('c5-cui-308', 3, T, 'Hier, bien avant l\'ouverture, les cuisiniers du restaurant sont', 'arriver', 'arrivés', 'pour préparer le grand banquet.', 'Avec « être », le participe s\'accorde avec le sujet. « Les cuisiniers » est masculin pluriel : arrivés, avec un s.'),
    C('c5-cui-309', 3, T, 'Pour la fête des voisins, vous avez gentiment', 'offrir', 'offert', 'des macarons à la framboise à tout l\'immeuble.', '« Gentiment » sépare « avez » du participe passé. « Offrir » a un participe irrégulier en -ert : offert.'),
    C('c5-cui-310', 3, T, 'Samedi, Lucie et sa cousine Emma sont', 'venir', 'venues', 'préparer des crêpes à la maison.', 'Avec « être », le participe s\'accorde avec le sujet. « Lucie et sa cousine Emma » est féminin pluriel : venues, avec -es.'),

    // Palier 4 : saisie, participes difficiles et accords avec être
    C('c5-cui-401', 4, T, 'Hier, à l\'aube, mes cousines, impatientes de trouver les premières asperges, sont', 'partir', 'parties', 'au marché.', 'Avec « être », le participe s\'accorde avec le sujet, ici très éloigné. « Mes cousines » est féminin pluriel : parties, avec -es.'),
    C('c5-cui-402', 4, T, 'Ce matin, les pâtissières ont', 'découvrir', 'découvert', 'une nouvelle recette de cannelés bordelais.', 'Piège : avec « avoir », le participe ne s\'accorde pas avec le sujet. Même avec « les pâtissières », on écrit découvert, en -ert.'),
    C('c5-cui-403', 4, T, 'Une fois le gâteau doré, Léa et Manon ont', 'éteindre', 'éteint', 'le four, puis sorti le moule avec précaution.', 'Avec « avoir », pas d\'accord avec le sujet « Léa et Manon ». « Éteindre » fait -int : éteint, avec un t comme dans « éteinte ».'),
    C('c5-cui-404', 4, T, 'Lors de son voyage à Tokyo, ma grande sœur a', 'apprendre', 'appris', 'à rouler des makis au concombre.', 'Avec « avoir », le participe ne s\'accorde pas avec « ma grande sœur » : appris, avec un s final comme « prendre », pris.'),
    C('c5-cui-405', 4, T, 'Pour ses élèves venus de toute l\'Europe, la cheffe a', 'traduire', 'traduit', 'une recette indienne de dhal aux lentilles.', 'Avec « avoir », pas d\'accord avec « la cheffe ». Au féminin, on dirait « traduite » : traduit finit donc par un t.'),
    C('c5-cui-406', 4, T, 'Ce midi, sans faire le moindre bruit, les deux sœurs sont', 'descendre', 'descendues', 'au jardin cueillir des fraises.', 'Avec « être », le participe s\'accorde avec le sujet. « Les deux sœurs » est féminin pluriel : descendues, avec -es.'),
    C('c5-cui-407', 4, T, 'Ce matin, Inès et sa mère ont', 'recevoir', 'reçu', 'un panier de légumes du potager de mamie.', 'Avec « avoir », pas d\'accord avec le sujet : reçu, en -u. La cédille garde le son [s] devant le u.'),
    C('c5-cui-408', 4, T, 'Chargée d\'un lourd panier de pêches, Inès est', 'rentrer', 'rentrée', 'du marché juste avant l\'orage.', 'Avec l\'auxiliaire « être », le participe s\'accorde avec le sujet « Inès », féminin : on ajoute un e, rentrée.'),
    C('c5-cui-409', 4, T, 'Pour le café du dimanche, papi a', 'moudre', 'moulu', 'des grains dans son vieux moulin en bois.', '« Moudre » est un verbe rare et irrégulier : son participe passé change de radical, moulu, en -u.'),
    C('c5-cui-410', 4, T, 'Dans l\'eau tiède, la pâtissière a', 'dissoudre', 'dissous', 'le sucre avant d\'ajouter le jus de citron.', 'Exception : au féminin, on dit « dissoute », mais le masculin s\'écrit dissous, avec un s (l\'orthographe rectifiée accepte aussi dissout). Et pas d\'accord avec « la pâtissière ».', { variants: ['dissout'] })
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er avec « si + imparfait » ou « à ta place »
    D('c6-cui-101', 1, T, 'Si j\'avais un four à pain, je', 'préparer', 'préparerais', 'des baguettes tous les matins.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['préparerai', 'préparais', 'préparerait']),
    D('c6-cui-102', 1, T, 'Si nous avions des fraises, nous', 'cuisiner', 'cuisinerions', 'une belle charlotte.', '« Si nous avions » (imparfait) appelle le conditionnel. Avec « nous », on ajoute -rions à l\'infinitif.', ['cuisinerons', 'cuisinons', 'cuisineraient']),
    D('c6-cui-103', 1, T, 'Si tu aimais les épices, tu', 'goûter', 'goûterais', 'ce curry de lentilles.', '« Si tu aimais » est à l\'imparfait : l\'autre verbe se met au conditionnel. Avec « tu », la terminaison est -rais.', ['goûteras', 'goûtes', 'goûterait']),
    D('c6-cui-104', 1, T, 'Si le marché était ouvert, Marcovaldo', 'acheter', 'achèterait', 'des champignons.', '« Si le marché était » appelle le conditionnel. Avec « Marcovaldo » (il), la terminaison est -rait : achèterait.', ['achètera', 'achète', 'achèterais']),
    D('c6-cui-105', 1, T, 'Si vous aviez une poêle, vous', 'retourner', 'retourneriez', 'les crêpes en l\'air.', '« Si vous aviez » est à l\'imparfait : il faut le conditionnel. Avec « vous », la terminaison est -riez.', ['retournerez', 'retournez', 'retournerions']),
    D('c6-cui-106', 1, T, 'À ta place, j\'', 'ajouter', 'ajouterais', 'un peu de cannelle dans la compote.', '« À ta place » imagine une situation : c\'est le conditionnel. Avec « je », la terminaison est -rais, avec un s.', ['ajouterai', 'ajoutais', 'ajouterait']),
    D('c6-cui-107', 1, T, 'Si les enfants avaient le temps, ils', 'décorer', 'décoreraient', 'des sablés en forme d\'étoile.', '« Si les enfants avaient » appelle le conditionnel. Avec « ils », la terminaison est -raient : décoreraient.', ['décoreront', 'décoraient', 'décorerait']),
    D('c6-cui-108', 1, T, 'Si papi avait un grand chaudron, il', 'mitonner', 'mitonnerait', 'une soupe pour tout le village.', '« Si papi avait » est à l\'imparfait : l\'autre verbe est au conditionnel. Avec « il », on écrit -rait.', ['mitonnera', 'mitonne', 'mitonnerais']),
    D('c6-cui-109', 1, T, 'Si nous avions un jardin, nous', 'planter', 'planterions', 'des tomates et des courgettes.', '« Si nous avions » appelle le conditionnel. Avec « nous », la terminaison est -rions : planterions.', ['planterons', 'plantons', 'planteraient']),
    D('c6-cui-110', 1, T, 'Si j\'avais du chocolat, j\'en', 'donner', 'donnerais', 'un carré à chacun.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », on écrit -rais : donnerais.', ['donnerai', 'donne', 'donnerait']),

    // Palier 2 : saisie, 2e et 3e groupes, politesse et « à ta place »
    D('c6-cui-201', 2, T, 'En entrant à la boulangerie, Jade demande poliment : « Je', 'vouloir', 'voudrais', 'deux croissants aux amandes, s\'il vous plaît. »', 'Pour demander poliment, on emploie le conditionnel. « Vouloir » a le radical « voud- » : je voudrais, en -rais.'),
    D('c6-cui-202', 2, T, 'Le pâtissier', 'finir', 'finirait', 'ses macarons avant midi s\'il avait un peu plus de temps.', 'La condition « s\'il avait » (imparfait) est placée après le verbe : il faut le conditionnel. On ajoute -ait à « finir ».'),
    D('c6-cui-203', 2, T, 'Nous', 'réussir', 'réussirions', 'une brioche bien gonflée si nous avions de la levure fraîche.', 'La condition « si nous avions » arrive en fin de phrase, mais elle appelle le conditionnel. Avec « nous », -ions.'),
    D('c6-cui-204', 2, T, 'Si tu lisais attentivement la recette, tu', 'comprendre', 'comprendrais', 'chaque étape de ce gâteau marbré.', '« Si tu lisais » appelle le conditionnel. L\'infinitif perd son e final : comprendr-, puis -ais avec « tu ».'),
    D('c6-cui-205', 2, T, 'Si vous emportiez un panier en osier au verger, vous le', 'remplir', 'rempliriez', 'de cerises bien mûres.', '« Si vous emportiez » est à l\'imparfait : il faut le conditionnel. Avec « vous », on écrit « remplir » + -iez.'),
    D('c6-cui-206', 2, T, 'À ta place, devant cette vitrine de gâteaux, je', 'choisir', 'choisirais', 'sans hésiter la tarte aux framboises.', '« À ta place » imagine ce qu\'on ferait : c\'est le conditionnel. Avec « je », on ajoute -ais : choisirais.'),
    D('c6-cui-207', 2, T, 'Les pâtes', 'ramollir', 'ramolliraient', 'dans la casserole si elles cuisaient trop longtemps.', 'La condition « si elles cuisaient » vient après le verbe et appelle le conditionnel. Avec « elles », -aient.'),
    D('c6-cui-208', 2, T, 'Si papa ouvrait un jour une crêperie, il', 'vendre', 'vendrait', 'des crêpes au sucre et au citron.', '« Si papa ouvrait » est à l\'imparfait : conditionnel. « Vendre » perd son e : vendr-, puis -ait avec « il ».'),
    D('c6-cui-209', 2, T, 'Si tu aimais vraiment le piquant, tu', 'mettre', 'mettrais', 'du piment d\'Espelette dans ta sauce.', '« Si tu aimais » appelle le conditionnel. « Mettre » perd son e final : mettr-, puis -ais avec « tu ».'),
    D('c6-cui-210', 2, T, 'Nos invités', 'attendre', 'attendraient', 'le dessert dans le jardin s\'ils arrivaient en avance.', 'La condition « s\'ils arrivaient » est en fin de phrase : conditionnel. « Attendre » devient attendr-, puis -aient.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-cui-301', 3, T, 'Si tu goûtais ce gratin dauphinois, tu', 'être', 'serais', 'sûrement surpris par sa douceur.', '« Si tu goûtais » appelle le conditionnel. « Être » a un radical irrégulier, « ser- » : tu serais, en -ais.'),
    D('c6-cui-302', 3, T, 'Nous', 'faire', 'ferions', 'une omelette aux cèpes si nous trouvions des œufs frais.', 'La condition « si nous trouvions » est placée après : conditionnel. « Faire » a le radical « fer- » : nous ferions.'),
    D('c6-cui-303', 3, T, 'Si le marché était plus proche, mes parents et moi y', 'aller', 'irions', 'tous les samedis matin.', '« Mes parents et moi », c\'est « nous ». « Aller » change de radical au conditionnel, « ir- » : nous irions.'),
    D('c6-cui-304', 3, T, 'Si tu m\'aidais à éplucher les légumes, nous', 'pouvoir', 'pourrions', 'préparer un couscous pour vingt personnes.', '« Si tu m\'aidais » demande le conditionnel. « Pouvoir » a le radical « pourr- », avec deux r : nous pourrions.'),
    D('c6-cui-305', 3, T, 'Vous', 'savoir', 'sauriez', 'rouler des sushis si vous suiviez un atelier de cuisine japonaise.', 'La condition « si vous suiviez » vient après le verbe. « Savoir » a le radical « saur- » : vous sauriez.'),
    D('c6-cui-306', 3, T, 'Si mamie préparait ses fameux beignets, tous mes cousins', 'venir', 'viendraient', 'en courant.', '« Si mamie préparait » demande le conditionnel. Le sujet est « tous mes cousins » : ils viendraient, radical « viendr- ».'),
    D('c6-cui-307', 3, T, 'Si le four avait une porte vitrée, on', 'voir', 'verrait', 'le soufflé au fromage gonfler lentement.', '« Si le four avait » appelle le conditionnel. « Voir » a le radical « verr- », avec deux r : on verrait.'),
    D('c6-cui-308', 3, T, 'Tu', 'avoir', 'aurais', 'de quoi préparer une citronnade si tu cueillais ces citrons.', 'La condition « si tu cueillais » est en fin de phrase : conditionnel. « Avoir » a le radical « aur- » : tu aurais.'),
    D('c6-cui-309', 3, T, 'Si la pâte reposait une heure au frais, elle', 'devenir', 'deviendrait', 'plus souple sous le rouleau.', '« Si la pâte reposait » demande le conditionnel. « Devenir » fait comme « venir » : elle deviendrait.'),
    D('c6-cui-310', 3, T, 'Si j\'entendais sonner le minuteur, je', 'courir', 'courrais', 'aussitôt sortir les cookies du four.', '« Si j\'entendais » appelle le conditionnel. « Courir » prend deux r au conditionnel : je courrais.'),

    // Palier 4 : saisie, pièges -rai (futur) contre -rais (conditionnel) avec « je »
    D('c6-cui-401', 4, T, 'Si j\'ai le temps demain matin, je', 'préparer', 'préparerai', 'des pancakes pour toute la famille.', 'Piège : après « si » + présent (« j\'ai »), on emploie le futur, pas le conditionnel. Avec « je », -rai, sans s.'),
    D('c6-cui-402', 4, T, 'Je', 'mettre', 'mettrais', 'des myrtilles dans les muffins si j\'en trouvais au marché.', 'La condition « si j\'en trouvais » (imparfait) arrive après : c\'est le conditionnel. Avec « je », on écrit -rais.'),
    D('c6-cui-403', 4, T, 'Quand tu viendras dimanche, je', 'cuisiner', 'cuisinerai', 'un tajine aux abricots et aux amandes.', '« Quand tu viendras » est au futur : l\'action est certaine. Avec « je », le futur se termine par -rai, sans s.'),
    D('c6-cui-404', 4, T, 'Si je savais faire le pain comme mon grand-père, je', 'pétrir', 'pétrirais', 'la pâte chaque matin avant l\'aube.', '« Si je savais » (imparfait) montre une supposition : conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-cui-405', 4, T, 'Dès que la pâte aura levé, je', 'façonner', 'façonnerai', 'les petits pains aux graines de sésame.', '« Dès que la pâte aura levé » parle d\'un moment futur certain : c\'est le futur. Avec « je », on écrit -rai.'),
    D('c6-cui-406', 4, T, 'J\'', 'inventer', 'inventerais', 'un gâteau à la pistache et à la framboise si j\'étais pâtissier.', 'La supposition « si j\'étais pâtissier » est en fin de phrase : c\'est le conditionnel. Avec « je », -rais.'),
    D('c6-cui-407', 4, T, 'Si mes cousins viennent cet été, je', 'griller', 'grillerai', 'des épis de maïs au barbecue.', 'Piège : « si » suivi du présent (« viennent ») appelle le futur, pas le conditionnel. Avec « je », -rai, sans s.'),
    D('c6-cui-408', 4, T, 'Si j\'avais un potager derrière la maison, je', 'cultiver', 'cultiverais', 'des radis, des salades et des herbes aromatiques.', '« Si j\'avais » est une supposition à l\'imparfait : la suite est au conditionnel, en -rais avec « je ».'),
    D('c6-cui-409', 4, T, 'S\'il fait beau demain, j\'', 'aller', 'irai', 'au marché acheter des poireaux.', 'Piège : « s\'il fait » est au présent, donc la suite est au futur. « Aller » a le radical « ir- » ; avec « je », -ai.'),
    D('c6-cui-410', 4, T, 'Si je trouvais des pommes reinettes, je', 'faire', 'ferais', 'une compote parfumée à la cannelle.', '« Si je trouvais » (imparfait) pose une condition : c\'est le conditionnel. « Faire » donne « fer- » + -ais.')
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
    O('c7-cui-201', 2, T, '', 'choisir', 'Choisis', 'les pêches les plus mûres pour la salade de fruits, Sami.', 'On parle à Sami, nommé à la fin : impératif avec « tu ». « Choisir » n\'est pas en -er, il garde son s : choisis.'),
    O('c7-cui-202', 2, T, 'Avant de goûter au dessert, les enfants,', 'finir', 'finissez', 'vos haricots verts.', 'On parle à plusieurs enfants (« vos ») : impératif avec « vous ». « Finir » prend -iss- puis -ez : finissez.'),
    O('c7-cui-203', 2, T, '', 'prendre', 'Prenons', 'le grand panier en osier et partons au marché, toi et moi.', '« Toi et moi », placé en fin de phrase, c\'est « nous », comme « partons ». « Prendre » fait prenons, en -ons.'),
    O('c7-cui-204', 2, T, '', 'mettre', 'Mets', 'ton tablier et attache tes cheveux avant de cuisiner, Nina.', 'On parle à Nina (« ton », « tes ») : impératif avec « tu ». « Mettre » n\'est pas en -er : il garde le s, mets.'),
    O('c7-cui-205', 2, T, 'Puisque le bouillon est prêt,', 'servir', 'sers', 'la soupe bien chaude à ton petit frère, Élise.', 'On parle à Élise (« ton ») : impératif avec « tu ». « Servir » n\'est pas en -er, donc il prend un s : sers.'),
    O('c7-cui-206', 2, T, 'Avant d\'enfourner, mamie et toi,', 'attendre', 'attendez', 'que la pâte à pain double de volume.', '« Mamie et toi », c\'est « vous » : à l\'impératif, le verbe se termine par -ez : attendez.'),
    O('c7-cui-207', 2, T, '', 'couper', 'Coupe', 'le pain de campagne en tranches fines, s\'il te plaît, Tom.', 'On parle à Tom (« te ») : impératif avec « tu ». Verbe en -er, donc pas de s : coupe.'),
    O('c7-cui-208', 2, T, '', 'pétrir', 'Pétrissons', 'la pâte ensemble, toi et moi, pendant dix bonnes minutes.', '« Toi et moi », c\'est « nous ». « Pétrir » se conjugue comme « finir » : -iss- puis -ons, pétrissons.'),
    O('c7-cui-209', 2, T, '', 'remplir', 'Remplis', 'la carafe d\'eau fraîche avant l\'arrivée des invités, Hugo.', 'On parle à Hugo, nommé à la fin : impératif avec « tu ». « Remplir » n\'est pas en -er : il garde le s, remplis.'),
    O('c7-cui-210', 2, T, 'Papi et toi, avec des gants épais,', 'sortir', 'sortez', 'les pizzas brûlantes du four.', '« Papi et toi », c\'est « vous » : à l\'impératif, on écrit le verbe avec -ez, sans sujet : sortez.'),

    // Palier 3 : saisie, être, avoir et verbes irréguliers
    O('c7-cui-301', 3, T, 'Pendant la cuisson, Lila,', 'être', 'sois', 'patiente et n\'ouvre pas le four.', 'On parle à Lila (« n\'ouvre pas ») : impératif avec « tu ». « Être » est irrégulier : sois, avec un s.'),
    O('c7-cui-302', 3, T, 'Toi et moi,', 'être', 'soyons', 'prêts à servir le dîner à sept heures.', '« Toi et moi », c\'est « nous ». À l\'impératif, « être » devient soyons, avec un y et -ons.'),
    O('c7-cui-303', 3, T, 'Les enfants,', 'avoir', 'ayez', 'toujours un torchon propre près de vous.', '« Près de vous » montre qu\'on parle à « vous ». L\'impératif d\'« avoir » est irrégulier : ayez, avec un y.'),
    O('c7-cui-304', 3, T, 'Arthur,', 'avoir', 'aie', 'confiance : ta mayonnaise va bien prendre.', 'On parle à Arthur (« ta ») : impératif avec « tu ». « Avoir » donne aie, avec un e final et sans s.'),
    O('c7-cui-305', 3, T, 'Pendant que je prépare la pâte, papa et toi,', 'faire', 'faites', 'chauffer le four à cent quatre-vingts degrés.', '« Papa et toi », c\'est « vous ». À l\'impératif, « faire » est irrégulier : faites, et non « faisez ».'),
    O('c7-cui-306', 3, T, 'Jules, toi qui es près du réfrigérateur,', 'aller', 'va', 'chercher trois œufs bien frais.', 'On parle à Jules : impératif avec « tu ». « Aller » s\'écrit va, sans s, comme les verbes en -er.'),
    O('c7-cui-307', 3, T, '', 'venir', 'Venez', 'goûter vos crêpes tant qu\'elles sont chaudes, les enfants !', 'On parle à plusieurs enfants, nommés à la fin : impératif avec « vous ». « Venir » fait venez, en -ez.'),
    O('c7-cui-308', 3, T, 'Maman et toi, puisque vous êtes près de la porte,', 'dire', 'dites', 'aux invités que le repas est servi.', '« Maman et toi », c\'est « vous ». À l\'impératif, « dire » est irrégulier : dites, et non « disez ».'),
    O('c7-cui-309', 3, T, 'Clara,', 'savoir', 'sache', 'qu\'on sale l\'eau des pâtes quand elle bout.', 'On parle à Clara : impératif avec « tu ». « Savoir » change de radical : sache, avec un e et sans s.'),
    O('c7-cui-310', 3, T, '', 'installer', 'Installons', '-nous à table : le couscous est prêt.', 'Le pronom « nous » après le trait d\'union montre la personne : impératif avec « nous », en -ons.'),

    // Palier 4 : saisie, pièges (vas-y, manges-en, verbes en -ir qui font comme -er)
    O('c7-cui-401', 4, T, '', 'aller', 'Vas', '-y, Lucie : le boulanger t\'attend avec ta baguette.', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-cui-402', 4, T, 'Il reste de la soupe :', 'manger', 'manges', '-en encore un bol, Théo.', 'Devant « en », un verbe en -er prend un s pour la liaison : manges-en. Sans « en », on écrit « mange ».'),
    O('c7-cui-403', 4, T, '', 'cueillir', 'Cueille', 'les framboises mûres, Anna, et garde-les pour la tarte.', 'On parle à Anna : « tu ». « Cueillir » se conjugue comme un verbe en -er : à l\'impératif, cueille, sans s.'),
    O('c7-cui-404', 4, T, 'La pâte est trop épaisse :', 'ajouter', 'ajoutes', '-y un peu de lait, Nour.', 'Devant « y », un verbe en -er prend un s pour la liaison : ajoutes-y. Sans « y », on écrit « ajoute ».'),
    O('c7-cui-405', 4, T, '', 'offrir', 'Offre', 'une part de gâteau à ta voisine, Margaux.', 'On parle à Margaux (« ta ») : « tu ». « Offrir » se conjugue comme un verbe en -er : offre, sans s.'),
    O('c7-cui-406', 4, T, 'Ces tomates cerises sont délicieuses :', 'cueillir', 'cueilles', '-en une poignée pour la salade, Basile.', '« Cueillir » se conjugue comme un verbe en -er : cueille. Devant « en », on ajoute un s pour la liaison : cueilles-en.'),
    O('c7-cui-407', 4, T, '', 'ouvrir', 'Ouvre', 'ton panier, Ethan, et montre-moi tes légumes.', 'On parle à Ethan (« ton ») : « tu ». « Ouvrir » se conjugue comme un verbe en -er : ouvre, sans s.'),
    O('c7-cui-408', 4, T, 'Les apprentis,', 'savoir', 'sachez', 'que la pâte feuilletée demande de la patience.', 'On parle à plusieurs apprentis : « vous ». « Savoir » a un impératif irrégulier : sachez, et non « savez ».'),
    O('c7-cui-409', 4, T, '', 'faire', 'Fais', '-en encore, Romane : tes crêpes sont délicieuses !', '« Faire » n\'est pas en -er : à l\'impératif avec « tu », il garde son s, fais-en, comme « fais » tout seul.'),
    O('c7-cui-410', 4, T, 'Les enfants,', 'boire', 'buvez', 'vos jus de pomme avec une paille.', 'On parle à plusieurs enfants (« vos ») : « vous ». « Boire » change de radical : buvez, avec -ez.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er à la 3e personne surtout
    S('c8-cui-101', 1, T, 'Soudain, le chef', 'goûter', 'goûta', 'la sauce et ajouta une pincée de sel.', '« Soudain » et « ajouta » montrent une action brève : c\'est le passé simple. Avec « il », un verbe en -er finit par -a.', ['goûtait', 'goûte', 'goûtat']),
    S('c8-cui-102', 1, T, 'Ce jour-là, les enfants', 'préparer', 'préparèrent', 'une salade de fruits et la dégustèrent au goûter.', '« Ce jour-là » et « dégustèrent » racontent des actions terminées : passé simple. Avec « ils », un verbe en -er s\'écrit -èrent.', ['prépara', 'préparent', 'préparairent']),
    S('c8-cui-103', 1, T, 'Tout à coup, la pâte', 'gonfler', 'gonfla', 'et doubla de volume.', '« Tout à coup » et « doubla » montrent une action soudaine : passé simple. Verbe en -er avec « elle » : -a.', ['gonflait', 'gonfle', 'gonflat']),
    S('c8-cui-104', 1, T, 'Alors, mamie', 'retourner', 'retourna', 'la crêpe d\'un geste vif et la posa dans mon assiette.', '« Alors » et « posa » racontent des actions brèves et terminées : passé simple. Avec « mamie » (elle), on écrit -a.', ['retournas', 'retourne', 'retournat']),
    S('c8-cui-105', 1, T, 'Ce matin-là, je', 'cuisiner', 'cuisinai', 'mon tout premier gâteau et je le partageai avec ma sœur.', '« Ce matin-là » et « partageai » racontent des actions finies : passé simple. Avec « je », un verbe en -er prend -ai.', ['cuisina', 'cuisine', 'cuisinas']),
    S('c8-cui-106', 1, T, 'Soudain, les pizzaïolos', 'lancer', 'lancèrent', 'la pâte à pizza en l\'air et la rattrapèrent du bout des doigts.', '« Soudain » et « rattrapèrent » racontent des actions brèves : passé simple. Avec « ils », un verbe en -er se termine par -èrent.', ['lançaient', 'lancent', 'lançairent']),
    S('c8-cui-107', 1, T, 'Tout à coup, nous', 'remarquer', 'remarquâmes', 'une délicieuse odeur de pain chaud et courûmes à la boulangerie.', '« Tout à coup » et « courûmes » montrent des actions soudaines : passé simple. Avec « nous », on écrit -âmes, avec un accent circonflexe.', ['remarquions', 'remarquons', 'remarquames']),
    S('c8-cui-108', 1, T, 'Ce jour-là, Paul', 'inventer', 'inventa', 'une recette de cookies, puis il la recopia.', '« Ce jour-là » et « recopia » racontent des actions terminées : passé simple. Avec « Paul » (il), on écrit -a.', ['inventait', 'invente', 'inventat']),
    S('c8-cui-109', 1, T, 'Alors, les deux amies', 'partager', 'partagèrent', 'le dernier croissant et le mangèrent en riant.', '« Alors » et « mangèrent » racontent des actions terminées : passé simple. Avec « elles », on écrit -èrent.', ['partagea', 'partagent', 'partagèrant']),
    S('c8-cui-110', 1, T, 'Soudain, le boulanger', 'saupoudrer', 'saupoudra', 'les beignets de sucre glace et les posa dans la vitrine.', '« Soudain » et « posa » montrent des actions brèves et finies : passé simple. Avec « il », un verbe en -er se termine par -a.', ['saupoudrait', 'saupoudre', 'saupoudrat']),

    // Palier 2 : saisie, verbes en -ir et -re, et « je » ou « nous »
    S('c8-cui-201', 2, T, 'Soudain, le pâtissier', 'saisir', 'saisit', 'une poche à douille et dessina une rose.', '« Soudain » et « dessina » montrent le passé simple. « Saisir » est comme « finir » : avec « il », -it.'),
    S('c8-cui-202', 2, T, 'Ce jour-là, après des heures d\'efforts, les apprentis', 'réussir', 'réussirent', 'leurs croissants feuilletés.', '« Ce jour-là » raconte une action terminée : passé simple. Le sujet « les apprentis » est pluriel : -irent.'),
    S('c8-cui-203', 2, T, 'Tout à coup, papa', 'ouvrir', 'ouvrit', 'la porte du four et sortit un gratin bien doré.', '« Tout à coup » et « sortit » racontent des actions brèves : passé simple. « Ouvrir » fait -it avec « il ».'),
    S('c8-cui-204', 2, T, 'Alors, affamés comme Gargantua, les invités', 'applaudir', 'applaudirent', 'le cuisinier qui apportait le dessert.', '« Alors » introduit une action soudaine et terminée : passé simple. Avec « ils », « applaudir » fait -irent.'),
    S('c8-cui-205', 2, T, 'Ce soir-là, pour réchauffer tout le monde, je', 'servir', 'servis', 'une soupe de légumes, puis je découpai le pain.', '« Ce soir-là » et « je découpai » racontent des actions finies : passé simple. Avec « je », « servir » fait -is.'),
    S('c8-cui-206', 2, T, 'Soudain, au milieu du silence, nous', 'entendre', 'entendîmes', 'la sonnerie stridente du minuteur.', '« Soudain » annonce le passé simple. Avec « nous », « entendre » fait -îmes, avec un accent circonflexe sur le i.'),
    S('c8-cui-207', 2, T, 'Tout à coup, les oignons', 'brunir', 'brunirent', 'dans la poêle et embaumèrent toute la cuisine.', '« Tout à coup » et « embaumèrent » montrent le passé simple. « Brunir » est comme « finir » : -irent.'),
    S('c8-cui-208', 2, T, 'Ce jour-là, la marchande de primeurs', 'choisir', 'choisit', 'ses plus belles pêches et nous les offrit.', '« Ce jour-là » et « offrit » racontent des actions finies : passé simple. Avec « elle », « choisir » fait -it.'),
    S('c8-cui-209', 2, T, 'Alors, sans attendre la fin du repas, j\'', 'attraper', 'attrapai', 'une cuillère et goûtai la confiture.', '« Alors » et « goûtai » enchaînent des actions : passé simple. Avec « je », un verbe en -er finit par -ai.'),
    S('c8-cui-210', 2, T, 'Soudain, d\'une seule voix, les enfants', 'répondre', 'répondirent', 'à leur grand-mère : « Des crêpes ! »', '« Soudain » montre une action brève : passé simple. « Répondre » se termine par -irent avec « ils ».'),

    // Palier 3 : saisie, passés simples irréguliers
    S('c8-cui-301', 3, T, 'Soudain, le chef', 'prendre', 'prit', 'un fouet et battit les œufs.', '« Soudain » et « battit » montrent le passé simple. « Prendre » est irrégulier : il prit, avec -it.'),
    S('c8-cui-302', 3, T, 'Ce jour-là, mamie', 'mettre', 'mit', 'des pépites de chocolat dans la pâte, puis elle l\'enfourna.', '« Ce jour-là » et « enfourna » racontent des actions finies : passé simple. « Mettre » fait elle mit.'),
    S('c8-cui-303', 3, T, 'Tout à coup, les enfants, émerveillés,', 'voir', 'virent', 'arriver le gâteau d\'anniversaire couvert de bougies.', '« Tout à coup » annonce le passé simple. « Voir » est irrégulier : ils virent, avec la terminaison -irent.'),
    S('c8-cui-304', 3, T, 'Alors, le boulanger se tourna et', 'dire', 'dit', 'à son apprenti : « Façonne les baguettes. »', '« Se tourna » est au passé simple, donc « dire » aussi. « Dire » fait il dit, en -it, comme au présent.'),
    S('c8-cui-305', 3, T, 'Ce matin-là, nous', 'boire', 'bûmes', 'un chocolat chaud, puis nous rentrâmes du marché.', '« Rentrâmes » est au passé simple. « Boire » fait nous bûmes, avec -ûmes et un accent circonflexe.'),
    S('c8-cui-306', 3, T, 'Soudain, alertée par une odeur de brûlé, la cuisinière', 'courir', 'courut', 'vers le four pour sauver les madeleines.','« Soudain » montre une action brève : passé simple. « Courir » fait elle courut, avec la terminaison -ut.'),
    S('c8-cui-307', 3, T, 'Ce jour-là, les apprentis', 'écrire', 'écrivirent', 'une recette de tarte au citron, puis ils la testèrent.', '« Ce jour-là » et « testèrent » montrent le passé simple. « Écrire » prend un v : ils écrivirent.'),
    S('c8-cui-308', 3, T, 'Tout à coup, mon petit frère, si gourmand,', 'vouloir', 'voulut', 'goûter la sauce au chocolat encore tiède.', '« Tout à coup » annonce une action soudaine : passé simple. « Vouloir » fait il voulut, en -ut.'),
    S('c8-cui-309', 3, T, 'Alors, je', 'lire', 'lus', 'la recette à voix haute, puis je pesai la farine.', '« Alors » et « je pesai » enchaînent des actions : passé simple. « Lire » fait je lus, en -us.'),
    S('c8-cui-310', 3, T, 'Ce jour-là, le pâtissier', 'cuire', 'cuisit', 'trois cents macarons, puis il les garnit.', '« Ce jour-là » et « garnit » montrent le passé simple. « Cuire » prend un s : il cuisit, en -it.'),

    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-cui-401', 4, T, 'Soudain, attirés par l\'odeur des beignets, mes cousins', 'venir', 'vinrent', 'nous aider à éplucher les pommes.', '« Soudain » montre le passé simple. « Venir » est très irrégulier : ils vinrent, avec -inrent, et non « venirent ».'),
    S('c8-cui-402', 4, T, 'Ce jour-là, le marchand', 'tenir', 'tint', 'sa promesse et nous offrit des clémentines.', '« Ce jour-là » et « offrit » racontent des actions finies : passé simple. « Tenir » fait il tint, en -int.'),
    S('c8-cui-403', 4, T, 'Enfin, à midi, le repas', 'être', 'fut', 'prêt, et chacun s\'assit à table.', '« Enfin » et « s\'assit » montrent le passé simple. « Être » devient il fut, avec la terminaison -ut.', { variants: ['était'] }),
    S('c8-cui-404', 4, T, 'Alors, nous', 'faire', 'fîmes', 'une pâte à pizza et l\'étalâmes au rouleau.', '« Alors » et « étalâmes » montrent le passé simple. « Faire » fait nous fîmes, avec un accent circonflexe.'),
    S('c8-cui-405', 4, T, 'Ce matin-là, j\'', 'avoir', 'eus', 'l\'idée de préparer un pain perdu, et je me mis au travail.', '« Ce matin-là » et « je me mis » montrent le passé simple. « Avoir » fait j\'eus, en -us.'),
    S('c8-cui-406', 4, T, 'Soudain, en voyant les légumes du marché, les deux chefs, pourtant épuisés,', 'avoir', 'eurent', 'envie de cuisiner une paella.', 'Le sujet « les deux chefs » est séparé du verbe : passé simple au pluriel. « Avoir » fait ils eurent, en -urent.'),
    S('c8-cui-407', 4, T, 'Ce jour-là, nous', 'venir', 'vînmes', 'au marché dès l\'aube et choisîmes des melons.', '« Ce jour-là » et « choisîmes » montrent le passé simple. « Venir » fait nous vînmes, avec un accent circonflexe.'),
    S('c8-cui-408', 4, T, 'Tout à coup, les pâtissiers, qui travaillaient depuis l\'aube,', 'faire', 'firent', 'une pause pour goûter leurs éclairs.', 'Piège : « travaillaient » est à l\'imparfait, mais l\'action soudaine des pâtissiers est au passé simple : ils firent.'),
    S('c8-cui-409', 4, T, 'Alors, je', 'tenir', 'tins', 'la poêle à deux mains et fis sauter la crêpe.', '« Alors » et « fis sauter » montrent le passé simple. « Tenir » fait je tins, avec la terminaison -ins.'),
    S('c8-cui-410', 4, T, 'Ce soir-là, les invités', 'être', 'furent', 'ravis et redemandèrent du couscous.', '« Ce soir-là » et « redemandèrent » montrent le passé simple. « Être » fait ils furent, en -urent.', { variants: ['étaient'] })
  ]);
})();
