/** Thème cuisine : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'cuisine';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-cui-101', 1, T, 'Ce matin, la boulangère est', 'arriver', 'arrivée', 'à quatre heures pour pétrir la pâte.', 'Avec « être », le participe s\'accorde avec le sujet « la boulangère », féminin singulier : on ajoute un e, arrivée.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-cui-102', 1, T, 'Les pommes de terre sont', 'rester', 'restées', 'au chaud dans le four.', 'Le sujet « les pommes de terre » est féminin pluriel : avec « être », le participe prend -es, restées.', ['resté', 'restés', 'rester']),
    E('a5-cui-103', 1, T, 'Mon oncle est', 'partir', 'parti', 'au marché avec un grand panier.', 'Qui est-ce qui est parti ? « Mon oncle », masculin singulier : avec « être », le participe reste « parti ».', ['partie', 'partis', 'partir']),
    E('a5-cui-104', 1, T, 'Les petits pains sont', 'sortir', 'sortis', 'du four bien dorés.', 'Le sujet « les petits pains » est masculin pluriel : avec « être », le participe prend un s, sortis.', ['sorti', 'sorties', 'sortir']),
    E('a5-cui-105', 1, T, 'La pâte à brioche est', 'monter', 'montée', 'pendant la nuit.', 'Qui est-ce qui est monté ? « La pâte à brioche », féminin singulier : le participe prend un e, montée.', ['monté', 'montées', 'monter']),
    E('a5-cui-106', 1, T, 'Une cerise est', 'tomber', 'tombée', 'dans le bol de crème fouettée.', 'Le sujet « une cerise » est féminin singulier : avec « être », on ajoute un e au participe, tombée.', ['tombé', 'tombées', 'tomber']),
    E('a5-cui-107', 1, T, 'Les cuisiniers du restaurant sont', 'venir', 'venus', 'tôt pour préparer le grand buffet.', 'Le sujet « les cuisiniers » est masculin pluriel : avec « être », le participe prend un s, venus.', ['venu', 'venues', 'venir']),
    E('a5-cui-108', 1, T, 'Ma tante Rose est', 'devenir', 'devenue', 'cheffe pâtissière à Lyon.', 'Le sujet « ma tante Rose » est féminin singulier : avec « être », le participe prend un e, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-cui-109', 1, T, 'Les deux marchandes de fruits sont', 'aller', 'allées', 'chercher des fraises chez le producteur.', 'Qui est-ce qui est allé ? « Les deux marchandes », féminin pluriel : avec « être », on ajoute -es, allées.', ['allé', 'allés', 'aller']),
    E('a5-cui-110', 1, T, 'Le livreur de légumes est', 'entrer', 'entré', 'par la porte de la cuisine.', 'Le sujet « le livreur » est masculin singulier : avec « être », le participe s\'écrit « entré », sans e ni s.', ['entrée', 'entrés', 'entrer']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-cui-201', 2, T, 'Hier, Clara est', 'aller', 'allée', 'acheter du pain à la boulangerie.', 'Le sujet « Clara » est une fille, féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-cui-202', 2, T, 'Les fraises du jardin sont', 'arriver', 'arrivées', 'à maturité au mois de juin.', 'Le sujet « les fraises » est féminin pluriel : avec « être », le participe prend -es, arrivées.'),
    E('a5-cui-203', 2, T, 'Bilbon le hobbit est', 'descendre', 'descendu', 'à la cave chercher à boire pour les nains.', 'Qui est-ce qui est descendu ? « Bilbon le hobbit », masculin singulier : le participe s\'écrit « descendu ».'),
    E('a5-cui-204', 2, T, 'Sous un torchon, les crêpes sont', 'rester', 'restées', 'tièdes jusqu\'au goûter.', 'Le sujet « les crêpes » est féminin pluriel : avec « être », on ajoute -es au participe, restées.'),
    E('a5-cui-205', 2, T, 'Dimanche dernier, mes grands-parents de Valence sont', 'venir', 'venus', 'déguster une paella à la maison.', 'Le sujet est « mes grands-parents de Valence », masculin pluriel : avec « être », le participe prend un s, venus.'),
    E('a5-cui-206', 2, T, 'La soupe de potiron est', 'devenir', 'devenue', 'le plat préféré de mon petit frère.', 'Le sujet « la soupe de potiron » est féminin singulier : avec « être », le participe prend un e, devenue.'),
    E('a5-cui-207', 2, T, 'Avec leurs paniers, mes cousins du Jura sont', 'partir', 'partis', 'cueillir des mûres le long du chemin.', 'Qui est-ce qui est parti ? « Mes cousins du Jura », masculin pluriel, et non « leurs paniers » : le participe prend un s, partis.'),
    E('a5-cui-208', 2, T, 'Une bonne odeur de cannelle est', 'monter', 'montée', 'jusqu\'à ma chambre.', 'Le sujet « une bonne odeur » est féminin singulier : avec « être », on ajoute un e au participe, montée.'),
    E('a5-cui-209', 2, T, 'Doré à souhait, le gâteau aux noisettes est', 'sortir', 'sorti', 'du four à seize heures.', 'Le sujet est « le gâteau aux noisettes », masculin singulier, et non « noisettes » : le participe reste « sorti ».'),
    E('a5-cui-210', 2, T, 'La galette de sarrasin est', 'naître', 'née', 'en Bretagne il y a bien longtemps.', 'Le sujet « la galette » est féminin singulier : le participe de « naître » est « né », et il prend un e, née.'),

    // Palier 3 : saisie, je / tu / nous avec le genre lisible ailleurs, sujets variés
    E('a5-cui-301', 3, T, 'Ma sœur et moi, deux grandes gourmandes, nous sommes', 'aller', 'allées', 'à la crêperie.', '« Nous », ce sont deux grandes gourmandes, deux filles : avec « être », le participe se met au féminin pluriel, allées.'),
    E('a5-cui-302', 3, T, 'Papa et moi, nous sommes', 'revenir', 'revenus', 'du marché avec des paniers pleins.', '« Nous » réunit papa et moi : dès qu\'il y a un garçon ou un homme, le participe se met au masculin pluriel, revenus.'),
    E('a5-cui-303', 3, T, 'Julie, tu es', 'arriver', 'arrivée', 'juste à temps pour goûter la tarte !', 'Ici, « tu », c\'est Julie, une fille : avec « être », le participe s\'accorde au féminin singulier, arrivée.'),
    E('a5-cui-304', 3, T, 'Moi, Emma, je suis', 'retourner', 'retournée', 'à la pâtisserie pour acheter un éclair.', '« Je », c\'est Emma, une fille : avec « être », le participe prend un e, retournée.'),
    E('a5-cui-305', 3, T, 'Les poires du vieux poirier, bien trop mûres, sont', 'tomber', 'tombées', 'dans l\'herbe du verger.', 'Qui est-ce qui est tombé ? « Les poires », féminin pluriel, séparées du verbe par « du vieux poirier, bien trop mûres » : tombées.'),
    E('a5-cui-306', 3, T, 'Grand-mère et ses voisines sont', 'sortir', 'sorties', 'ramasser des châtaignes dans le bois.', 'Le sujet « grand-mère et ses voisines » ne compte que des femmes : le participe va au féminin pluriel, sorties.'),
    E('a5-cui-307', 3, T, 'Toi et ta sœur, mes deux petites gourmandes, vous êtes', 'monter', 'montées', 'au grenier chercher le vieux moule à kouglof ?', '« Vous », c\'est toi et ta sœur, « mes deux petites gourmandes » : deux filles, donc féminin pluriel, montées.'),
    E('a5-cui-308', 3, T, 'Le pain d\'épices de Dijon est', 'devenir', 'devenu', 'célèbre dans tout le pays.', 'Le chef de l\'accord est « le pain d\'épices », masculin singulier, et non « épices » : on écrit « devenu ».'),
    E('a5-cui-309', 3, T, 'Les lourds paniers de pommes sont', 'descendre', 'descendus', 'du verger jusqu\'à la ferme.', 'Le chef du sujet est « les paniers », masculin pluriel, et non « pommes » : avec « être », on écrit descendus.'),
    E('a5-cui-310', 3, T, 'Les apprentis du fournil, encore ensommeillés, sont', 'parvenir', 'parvenus', 'à allumer le four avant l\'aube.', '« Parvenir » se conjugue avec « être ». Qui est-ce qui est parvenu ? « Les apprentis », masculin pluriel : parvenus.'),

    // Palier 4 : saisie, pièges (sujets multiples, inversion, sujet éloigné, vous de politesse)
    E('a5-cui-401', 4, T, 'Tomates, courgettes, aubergines et poivrons sont', 'arriver', 'arrivés', 'ensemble dans le panier de la ratatouille.', 'Trois noms féminins et un nom masculin, « poivrons » : un seul masculin suffit, le participe va au masculin pluriel, arrivés.'),
    E('a5-cui-402', 4, T, 'Le pain et la confiture sont', 'rester', 'restés', 'sur la table du petit-déjeuner.', 'Le sujet mêle un nom masculin, « le pain », et un nom féminin, « la confiture » : le participe va au masculin pluriel.'),
    E('a5-cui-403', 4, T, 'Monsieur le boulanger, vous êtes', 'partir', 'parti', 'très tôt ce matin !', 'Ce « vous » de politesse désigne un seul homme, le boulanger : le participe reste au masculin singulier, parti.'),
    E('a5-cui-404', 4, T, 'La tarte aux pommes que prépare Mamie chaque dimanche est', 'devenir', 'devenue', 'une vraie tradition.', 'Le sujet est loin : c\'est « la tarte aux pommes », féminin singulier, qui est devenue une tradition. On ajoute un e.'),
    E('a5-cui-405', 4, T, 'Ce matin, dans la cuisine du restaurant, sont', 'entrer', 'entrées', 'deux nouvelles apprenties.', 'Le sujet est placé après le verbe : qui est entré ? « Deux nouvelles apprenties », féminin pluriel, donc entrées.'),
    E('a5-cui-406', 4, T, 'C\'est moi, la plus gourmande de la famille, qui suis', 'venir', 'venue', 'goûter la première part.', '« Qui » reprend « moi », et ce « moi » est « la plus gourmande de la famille », une fille : féminin singulier, venue.'),
    E('a5-cui-407', 4, T, 'Les mangues et les ananas sont', 'arriver', 'arrivés', 'des Antilles en bateau.', 'Le sujet mêle « les mangues » (féminin) et « les ananas » (masculin) : le participe va au masculin pluriel, arrivés.'),
    E('a5-cui-408', 4, T, 'C\'est chez les sœurs Tatin, en Sologne, qu\'est', 'naître', 'née', 'la célèbre tarte aux pommes renversée.', 'Le sujet est après le verbe : qui est-ce qui est né ? « La célèbre tarte », féminin singulier, et non « les sœurs » : née.'),
    E('a5-cui-409', 4, T, 'Sophie, Paul et leurs enfants sont', 'retourner', 'retournés', 'dans la crêperie de leurs vacances.', 'Le sujet compte des filles et des garçons, dont Paul : le participe va au masculin pluriel, retournés.'),
    E('a5-cui-410', 4, T, 'La recette du gâteau de mon arrière-grand-mère est', 'rester', 'restée', 'un secret de famille.', 'Qui est-ce qui est resté un secret ? « La recette », féminin singulier, et non « le gâteau » : on écrit restée.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-cui-101', 1, T, 'Ce matin, Lina a', 'préparer', 'préparé', 'une tarte aux prunes.', 'Lina a préparé quoi ? « une tarte », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['préparée', 'préparés', 'préparer']),
    H('a6-cui-102', 1, T, 'Les boulangers ont', 'pétrir', 'pétri', 'la pâte avant l\'aube.', 'Ils ont pétri quoi ? « la pâte », placée après : avec « avoir », pas d\'accord avec le sujet, on écrit « pétri ».', ['pétris', 'pétrie', 'pétrir']),
    H('a6-cui-103', 1, T, 'Mamie a', 'cuire', 'cuit', 'des confitures de fraises dans une grande bassine.', 'Elle a cuit quoi ? « des confitures », placées après le verbe : avec « avoir », le participe reste « cuit ».', ['cuite', 'cuites', 'cuire']),
    H('a6-cui-104', 1, T, 'Mes cousines ont', 'goûter', 'goûté', 'les bonbons de Willy Wonka.', 'Avec « avoir », on n\'accorde pas avec le sujet « mes cousines ». Elles ont goûté quoi ? La réponse vient après.', ['goûtées', 'goûtés', 'goûter']),
    H('a6-cui-105', 1, T, 'Le chef a', 'choisir', 'choisi', 'des herbes fraîches au marché.', 'Il a choisi quoi ? « des herbes fraîches », placées après le verbe : avec « avoir », pas d\'accord, choisi.', ['choisie', 'choisis', 'choisir']),
    H('a6-cui-106', 1, T, 'Nous avons', 'manger', 'mangé', 'un couscous aux sept légumes.', 'Nous avons mangé quoi ? « un couscous », placé après le verbe : avec « avoir », le participe ne change pas.', ['mangés', 'mangées', 'manger']),
    H('a6-cui-107', 1, T, 'Le pâtissier a', 'mettre', 'mis', 'du sucre glace sur les gaufres.', 'Il a mis quoi ? « du sucre glace », placé après : avec « avoir », pas d\'accord. Le participe de « mettre » est « mis ».', ['mise', 'mit', 'mettre']),
    H('a6-cui-108', 1, T, 'Les enfants ont', 'éplucher', 'épluché', 'les carottes pour la soupe.', 'Ils ont épluché quoi ? « les carottes », placées après le verbe : avec « avoir », le participe reste « épluché ».', ['épluchés', 'épluchées', 'éplucher']),
    H('a6-cui-109', 1, T, 'Dans Le Festin de Babette, la cuisinière a', 'cuisiner', 'cuisiné', 'toute la journée.', 'Il n\'y a pas de réponse à « quoi ? », et avec « avoir » on n\'accorde pas avec le sujet : on écrit « cuisiné ».', ['cuisinée', 'cuisinés', 'cuisiner']),
    H('a6-cui-110', 1, T, 'Au marché, papa a', 'prendre', 'pris', 'trois melons bien mûrs.', 'Il a pris quoi ? « trois melons », placés après le verbe : avec « avoir », pas d\'accord. Le participe est « pris ».', ['prit', 'prise', 'prendre']),

    // Palier 2 : saisie, pas d'accord (réponse à « quoi ? » après le verbe, ou absente)
    H('a6-cui-201', 2, T, 'Pour la kermesse, les élèves de CM2 ont joyeusement', 'faire', 'fait', 'des dizaines de crêpes.', 'Un mot s\'intercale, mais la question reste : ils ont fait quoi ? « des dizaines de crêpes », après le verbe : fait.'),
    H('a6-cui-202', 2, T, 'Ma grand-mère a', 'écrire', 'écrit', 'ses recettes dans un carnet bleu.', 'Elle a écrit quoi ? « ses recettes », placées après le verbe : avec « avoir », pas d\'accord, on écrit « écrit ».'),
    H('a6-cui-203', 2, T, 'Les marchandes ont', 'vendre', 'vendu', 'leurs pêches avant midi.', 'Avec « avoir », on ne regarde pas le sujet « les marchandes ». La réponse à « quoi ? » vient après : vendu.'),
    H('a6-cui-204', 2, T, 'Hier, Théo a', 'battre', 'battu', 'les blancs d\'œufs en neige.', 'Il a battu quoi ? « les blancs d\'œufs », placés après le verbe : avec « avoir », le participe reste « battu ».'),
    H('a6-cui-205', 2, T, 'Ce soir, les deux cheffes du restaurant ont déjà', 'servir', 'servi', 'une soupe froide de concombre.', 'Pas d\'accord avec « les deux cheffes ». Elles ont servi quoi ? « une soupe », placée après le verbe : servi.'),
    H('a6-cui-206', 2, T, 'Au petit-déjeuner, nous avons', 'ouvrir', 'ouvert', 'un nouveau pot de miel.', 'Nous avons ouvert quoi ? « un nouveau pot », placé après : avec « avoir », pas d\'accord, on écrit « ouvert ».'),
    H('a6-cui-207', 2, T, 'Les cuisinières ont', 'réussir', 'réussi', 'leur sauce du premier coup.', 'Avec « avoir », pas d\'accord avec le sujet « les cuisinières » : la réponse à « quoi ? », « leur sauce », vient après.'),
    H('a6-cui-208', 2, T, 'Mes petites sœurs ont patiemment', 'remplir', 'rempli', 'le grand saladier de framboises.', 'Avec « avoir », pas d\'accord avec « mes petites sœurs ». Elles ont rempli quoi ? « le grand saladier », après : rempli.'),
    H('a6-cui-209', 2, T, 'Après la course, les filles ont', 'boire', 'bu', 'un grand verre de jus d\'orange.', 'Elles ont bu quoi ? « un grand verre », placé après : avec « avoir », pas d\'accord avec « les filles », on écrit « bu ».'),
    H('a6-cui-210', 2, T, 'À Tokyo, Yuki a', 'apprendre', 'appris', 'la recette des sushis à sa fille.', 'Elle a appris quoi ? « la recette », placée après le verbe : avec « avoir », le participe reste « appris ».'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant (que, la, l', les) : accord
    H('a6-cui-301', 3, T, 'Les crêpes que Léo a', 'faire', 'faites', 'sont délicieuses.', 'Léo a fait quoi ? « que », qui remplace « les crêpes », placé avant : on accorde au féminin pluriel, faites.'),
    H('a6-cui-302', 3, T, 'La tarte que nous avons', 'acheter', 'achetée', 'sent bon la cannelle.', 'Nous avons acheté quoi ? « que », c\'est-à-dire « la tarte », placé avant : accord au féminin singulier, achetée.'),
    H('a6-cui-303', 3, T, 'Ces fraises, je les ai', 'cueillir', 'cueillies', 'ce matin au jardin.', 'J\'ai cueilli quoi ? « les », qui remplace « ces fraises », placé avant le verbe : accord au féminin pluriel.'),
    H('a6-cui-304', 3, T, 'Les gâteaux que la pâtissière a', 'décorer', 'décorés', 'brillent dans la vitrine.', 'Elle a décoré quoi ? « que », c\'est-à-dire « les gâteaux », placé avant : accord au masculin pluriel, décorés.'),
    H('a6-cui-305', 3, T, 'Cette soupe, papa l\'a', 'préparer', 'préparée', 'avec des légumes du potager.', 'Papa a préparé quoi ? « l\' », qui remplace « cette soupe », placé avant : accord au féminin singulier, préparée.'),
    H('a6-cui-306', 3, T, 'Les pommes que tu as', 'choisir', 'choisies', 'sont parfaites pour la compote.', 'Tu as choisi quoi ? « que », qui remplace « les pommes », placé avant : on accorde au féminin pluriel, choisies.'),
    H('a6-cui-307', 3, T, 'Le pain que le boulanger a', 'cuire', 'cuit', 'ce matin est encore tiède.', 'Il a cuit quoi ? « que », c\'est-à-dire « le pain », masculin singulier, placé avant : le participe reste « cuit ».'),
    H('a6-cui-308', 3, T, 'Les recettes que ma tante a', 'écrire', 'écrites', 'tiennent dans un gros classeur.', 'Elle a écrit quoi ? « que », qui remplace « les recettes », placé avant : accord au féminin pluriel, écrites.'),
    H('a6-cui-309', 3, T, 'Les biscuits de Mamie, mes amis les ont', 'adorer', 'adorés', 'au goûter.', 'Mes amis ont adoré quoi ? « les », qui remplace « les biscuits », placé avant : accord au masculin pluriel.'),
    H('a6-cui-310', 3, T, 'La recette du tajine, maman l\'a', 'apprendre', 'apprise', 'au Maroc.', 'Maman a appris quoi ? « l\' », qui remplace « la recette », placé avant : accord au féminin singulier, apprise.'),

    // Palier 4 : saisie, accord avec la réponse placée avant, pièges (sujet d'un autre genre, deux noms, éloignement)
    H('a6-cui-401', 4, T, 'Les brioches que les deux boulangers ont', 'sortir', 'sorties', 'du four sentent le beurre.', 'On n\'accorde pas avec « les boulangers » : ils ont sorti quoi ? « que », c\'est-à-dire « les brioches », féminin pluriel.'),
    H('a6-cui-402', 4, T, 'Les tomates et les poivrons que j\'ai', 'acheter', 'achetés', 'viennent du marché.', '« Que » remplace « les tomates et les poivrons », un nom féminin et un nom masculin : accord au masculin pluriel.'),
    H('a6-cui-403', 4, T, 'La mousse au chocolat, mes frères l\'ont', 'finir', 'finie', 'en deux minutes !', 'Pas d\'accord avec « mes frères » : ils ont fini quoi ? « l\' », qui remplace « la mousse », féminin singulier.'),
    H('a6-cui-404', 4, T, 'Les galettes qu\'a', 'préparer', 'préparées', 'notre voisin breton sont croustillantes.', 'Le sujet, « notre voisin », est placé après : on n\'accorde pas avec lui. Il a préparé quoi ? « que », les galettes : préparées.'),
    H('a6-cui-405', 4, T, 'Les oranges que Mamie a', 'presser', 'pressées', 'donnent un jus très sucré.', 'Mamie a pressé quoi ? « que », c\'est-à-dire « les oranges », et non « un jus » : accord au féminin pluriel.'),
    H('a6-cui-406', 4, T, 'Nos invitées sont arrivées, et nous leur avons', 'servir', 'servi', 'un gratin dauphinois.', '« Leur » est placé avant, mais il répond à « à qui ? », pas à « quoi ? ». Nous avons servi quoi ? « un gratin », après : servi.'),
    H('a6-cui-407', 4, T, 'La pâte à pizza que vous avez', 'étaler', 'étalée', 'est très fine.', 'Vous avez étalé quoi ? « que », c\'est-à-dire « la pâte », et non « pizza » : accord au féminin singulier, étalée.'),
    H('a6-cui-408', 4, T, 'Les nems que nos voisins nous ont', 'offrir', 'offerts', 'sont bien croustillants.', 'Ils ont offert quoi ? « que », qui remplace « les nems », masculin pluriel, placés avant : on écrit offerts.'),
    H('a6-cui-409', 4, T, 'Quelle belle omelette aux herbes Jules a', 'réussir', 'réussie', 'du premier coup !', 'Jules a réussi quoi ? « quelle belle omelette », placée tout au début, avant le verbe : accord au féminin singulier, réussie.'),
    H('a6-cui-410', 4, T, 'Les courgettes que les jardiniers ont', 'récolter', 'récoltées', 'cet été serviront pour la ratatouille.', 'Pas d\'accord avec « les jardiniers » : ils ont récolté quoi ? « que », c\'est-à-dire « les courgettes », féminin pluriel.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs venant d'un nom
    K('a7-cui-101', 1, T, 'Le cuisinier ajoute des olives', 'vert', 'vertes', 'dans la salade.', '« Vert » est une couleur simple : elle s\'accorde avec « des olives », féminin pluriel, et prend -es.', ['verts', 'vert', 'verte']),
    K('a7-cui-102', 1, T, 'Les serveurs portent des tabliers', 'blanc', 'blancs', 'bien repassés.', '« Blanc » est une couleur simple : il s\'accorde avec « des tabliers », masculin pluriel, et prend un s.', ['blanc', 'blanches', 'blanche']),
    K('a7-cui-103', 1, T, 'Pour le pique-nique, ma tante prend des nappes', 'orange', 'orange', 'en papier.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des nappes ».', ['oranges', 'orangent', 'orangés']),
    K('a7-cui-104', 1, T, 'Sur l\'étal du marché, les prunes', 'violet', 'violettes', 'sont bien mûres.', '« Violet » est une couleur simple : il s\'accorde avec « les prunes », féminin pluriel, et devient violettes.', ['violets', 'violet', 'violette']),
    K('a7-cui-105', 1, T, 'Le boulanger range ses pains dans des corbeilles', 'marron', 'marron', 'en osier.', '« Marron » est d\'abord un fruit, la châtaigne : cette couleur vient d\'un nom et ne s\'accorde pas avec « corbeilles ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-cui-106', 1, T, 'Au goûter, nous croquons des bonbons', 'rose', 'roses', 'à la fraise.', '« Rose » vient d\'une fleur, mais il fait partie des couleurs qui s\'accordent : avec « des bonbons », il prend un s.', ['rose', 'rosent', 'rosées']),
    K('a7-cui-107', 1, T, 'Pour aller au potager, ma petite sœur enfile des bottes', 'kaki', 'kaki', '.', '« Kaki » vient d\'un mot de l\'Inde qui veut dire « couleur de poussière » : cette couleur ne s\'accorde pas avec « des bottes », elle reste kaki.', ['kakis', 'kakies', 'kakie']),
    K('a7-cui-108', 1, T, 'Le chef coupe des poivrons', 'jaune', 'jaunes', 'en fines lamelles.', '« Jaune » est une couleur simple : elle s\'accorde avec « des poivrons », masculin pluriel, et prend un s.', ['jaune', 'jaunent', 'jaunies']),
    K('a7-cui-109', 1, T, 'La pâtissière emballe ses éclairs dans des boîtes', 'crème', 'crème', '.', '« Crème » est d\'abord un nom, celui de la crème du lait : cette couleur ne s\'accorde pas avec « des boîtes ».', ['crèmes', 'crêmes', 'crémes']),
    K('a7-cui-110', 1, T, 'Au marché, on trouve des radis', 'noir', 'noirs', 'à côté des radis roses.', '« Noir » est une couleur simple : il s\'accorde avec « des radis », masculin pluriel, et prend un s.', ['noir', 'noires', 'noire']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-cui-201', 2, T, 'Mon frère adore les cerises', 'noir', 'noires', 'du verger de Mamie.', '« Noir » est une couleur simple : elle s\'accorde avec « les cerises », féminin pluriel, et prend -es.'),
    K('a7-cui-202', 2, T, 'La cuisinière porte une toque', 'blanc', 'blanche', 'et un tablier rayé.', '« Blanc » s\'accorde avec « une toque », féminin singulier : au féminin, il devient « blanche ».'),
    K('a7-cui-203', 2, T, 'Pour la fête, maman achète des serviettes', 'turquoise', 'turquoise', 'en papier.', '« Turquoise » est d\'abord le nom d\'une pierre : cette couleur ne s\'accorde pas avec « des serviettes ».'),
    K('a7-cui-204', 2, T, 'Les lentilles', 'vert', 'vertes', 'du Puy cuisent doucement dans la marmite.', '« Vert » est une couleur simple : elle s\'accorde avec « les lentilles », féminin pluriel, et prend -es.'),
    K('a7-cui-205', 2, T, 'Grand-mère sort ses petites cuillères', 'argent', 'argent', 'pour le dessert.', '« Argent » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « cuillères ».'),
    K('a7-cui-206', 2, T, 'Au Mexique, on cuisine souvent des haricots', 'rouge', 'rouges', 'avec du riz.', '« Rouge » est une couleur simple : elle s\'accorde avec « des haricots », masculin pluriel, et prend un s.'),
    K('a7-cui-207', 2, T, 'Pour le goûter, la maîtresse distribue des gobelets', 'citron', 'citron', '.', '« Citron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des gobelets ».'),
    K('a7-cui-208', 2, T, 'En automne, les marchands vendent des courges', 'orange', 'orange', 'et des choux verts.', '« Orange » est d\'abord un fruit : la couleur vient d\'un nom et ne s\'accorde pas avec « des courges ».'),
    K('a7-cui-209', 2, T, 'Les murs de la vieille boulangerie sont', 'ocre', 'ocre', 'comme ceux de Provence.', '« Ocre » est d\'abord le nom d\'une terre colorée : cette couleur ne s\'accorde pas avec « les murs ».'),
    K('a7-cui-210', 2, T, 'L\'aubergine a une peau', 'violet', 'violette', 'et brillante.', '« Violet » est une couleur simple : il s\'accorde avec « une peau », féminin singulier, et devient violette.'),

    // Palier 3 : saisie, couleurs composées et couleurs qui s'accordent malgré leur nom
    K('a7-cui-301', 3, T, 'Le pâtissier choisit des rubans', 'bleu clair', 'bleu clair', 'pour ses boîtes de macarons.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des rubans ».'),
    K('a7-cui-302', 3, T, 'Les framboises du jardin sont', 'rouge vif', 'rouge vif', 'et très parfumées.', '« Rouge vif » est une couleur de deux mots : elle reste invariable, même avec « les framboises », féminin pluriel.'),
    K('a7-cui-303', 3, T, 'Le sirop de grenadine donne des boissons', 'rose', 'roses', '.', '« Rose » est le nom d\'une fleur, mais cette couleur fait partie de celles qui s\'accordent : des boissons roses.'),
    K('a7-cui-304', 3, T, 'Mamie fait de la confiture avec des prunes', 'mauve', 'mauves', '.', '« Mauve » vient du nom d\'une fleur, mais il s\'accorde quand même avec « des prunes » : on ajoute un s.'),
    K('a7-cui-305', 3, T, 'Le chef porte des sabots', 'vert foncé', 'vert foncé', 'pour travailler en cuisine.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des sabots ».'),
    K('a7-cui-306', 3, T, 'Au soleil d\'août, les tomates deviennent', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les tomates », féminin pluriel, il prend un s.'),
    K('a7-cui-307', 3, T, 'Pour Noël, le chocolatier enveloppe ses truffes dans des papiers', 'or', 'or', 'et argent.', '« Or » est le nom d\'un métal précieux : cette couleur vient d\'un nom et ne s\'accorde pas avec « des papiers ».'),
    K('a7-cui-308', 3, T, 'Les nappes de la crêperie sont', 'gris perle', 'gris perle', '.', '« Gris perle » est une couleur faite de deux mots : elle reste invariable, même après « les nappes ».'),
    K('a7-cui-309', 3, T, 'Le chou rouge a de grandes feuilles', 'pourpre', 'pourpres', '.', '« Pourpre » fait partie des couleurs qui s\'accordent : avec « de grandes feuilles », il prend un s.'),
    K('a7-cui-310', 3, T, 'Le pâtissier dépose des feuilles de menthe sur des assiettes', 'émeraude', 'émeraude', '.', '« Émeraude » est d\'abord le nom d\'une pierre précieuse : cette couleur ne s\'accorde pas avec « des assiettes ».'),

    // Palier 4 : saisie, pièges mélangés
    K('a7-cui-401', 4, T, 'Dans la vitrine, les macarons à la fraise sont', 'rose pâle', 'rose pâle', 'et très légers.', 'Seul, « rose » s\'accorde. Mais « rose pâle » est une couleur faite de deux mots : elle reste invariable, même après « sont ».'),
    K('a7-cui-402', 4, T, 'Mamie coud des maniques', 'rose', 'roses', 'et blanches pour la cuisine.', 'Deux couleurs simples qui s\'accordent chacune avec « des maniques », féminin pluriel : roses et blanches.'),
    K('a7-cui-403', 4, T, 'Au four, les patates douces prennent des teintes', 'orangé', 'orangées', 'et dorées.', 'Attention : « orangé » n\'est pas « orange ». C\'est un vrai adjectif de couleur, comme « doré » : il s\'accorde, orangées.'),
    K('a7-cui-404', 4, T, 'Sur l\'étal, les figues mûres semblent', 'violet', 'violettes', '.', 'Après « semblent », la couleur simple parle des figues, féminin pluriel : « violet » devient violettes.'),
    K('a7-cui-405', 4, T, 'Le chef mexicain fait griller des piments', 'vermillon', 'vermillon', 'sur la braise.', '« Vermillon » est d\'abord le nom d\'une poudre d\'un rouge vif : comme « orange », cette couleur ne s\'accorde pas.'),
    K('a7-cui-406', 4, T, 'Sur la table, les bols', 'bleu', 'bleus', 'et les assiettes jaunes attendent la soupe.', 'La couleur « bleu » parle des bols, masculin pluriel, pas des assiettes : couleur simple, elle prend un s.'),
    K('a7-cui-407', 4, T, 'Le petit marmiton aux cheveux', 'châtain', 'châtains', 'goûte la sauce du bout de la cuillère.', 'Piège : « châtain » n\'est pas le nom « châtaigne », comme « marron ». C\'est un vrai adjectif : il s\'accorde avec « cheveux ».'),
    K('a7-cui-408', 4, T, 'En grillant, les noisettes prennent des reflets', 'fauve', 'fauves', '.', '« Fauve » fait partie des couleurs qui s\'accordent : avec « des reflets », masculin pluriel, il prend un s.'),
    K('a7-cui-409', 4, T, 'Pour le guacamole, il faut des citrons', 'vert', 'verts', 'et des avocats bien mûrs.', 'Ici, « citrons » est le nom et « vert » la couleur simple : elle s\'accorde avec « des citrons » et prend un s.'),
    K('a7-cui-410', 4, T, 'Les verres de jus de carotte sont', 'orange', 'orange', 'comme un coucher de soleil.', 'Même après « les verres … sont », « orange » reste invariable : cette couleur vient du nom d\'un fruit.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-cui-101', 1, T, 'La boulangerie vend', '80', 'quatre-vingts', 'baguettes chaque matin.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingt']),
    N('a8-cui-102', 1, T, 'Pour la Chandeleur, le chef prépare', '300', 'trois cents', 'crêpes.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois cens', 'troi cents']),
    N('a8-cui-103', 1, T, 'Ce gâteau géant pèse', '2000', 'deux mille', 'grammes.', '« Mille » ne prend jamais de s, même quand il est multiplié : on écrit deux mille.', ['deux milles', 'deux-milles', 'deus mille']),
    N('a8-cui-104', 1, T, 'Le samedi, le marché compte', '92', 'quatre-vingt-douze', 'stands.', '« Vingt » est suivi d\'un autre nombre, « douze » : il ne prend pas de s, quatre-vingt-douze.', ['quatre-vingts-douze', 'quatres-vingt-douze', 'quatre-vingt-douzes']),
    N('a8-cui-105', 1, T, 'Ma recette de pain demande', '500', 'cinq cents', 'grammes de farine.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinq cens', 'cinqs cents']),
    N('a8-cui-106', 1, T, 'Le pâtissier empile', '120', 'cent vingt', 'macarons en forme de pyramide.', '« Cent » n\'est pas multiplié et « vingt » non plus : aucun des deux ne prend de s, cent vingt.', ['cent vingts', 'cents vingt', 'cents vingts']),
    N('a8-cui-107', 1, T, 'Notre cantine sert', '350', 'trois cent cinquante', 'repas chaque midi.', '« Cent » est suivi de « cinquante » : il ne termine pas le nombre et ne prend pas de s.', ['trois cents cinquante', 'trois cent cinquantes', 'trois cents-cinquante']),
    N('a8-cui-108', 1, T, 'Cette ferme élève', '400', 'quatre cents', 'poules pour leurs œufs.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatres cents', 'quatre cens']),
    N('a8-cui-109', 1, T, 'Le livre de pâtisserie propose', '81', 'quatre-vingt-un', 'desserts.', '« Vingt » est suivi de « un » : pas de s, et on n\'ajoute pas « et » après quatre-vingt, quatre-vingt-un.', ['quatre-vingts-un', 'quatre-vingt-et-un', 'quatres-vingt-un']),
    N('a8-cui-110', 1, T, 'Ce sac de farine pèse', '1000', 'mille', 'grammes, soit un kilo.', '« Mille » ne prend jamais de s, et on ne met pas « un » devant : on écrit simplement mille.', ['milles', 'un mille', 'mile']),

    // Palier 2 : saisie
    N('a8-cui-201', 2, T, 'Le dimanche, le restaurant sert', '280', 'deux cent quatre-vingts', 'repas.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt » est multiplié et finit le nombre : il prend un s.', { variants: ['deux-cent-quatre-vingts'] }),
    N('a8-cui-202', 2, T, 'La pâte à crêpes demande', '250', 'deux cent cinquante', 'grammes de farine.', '« Cent » est multiplié par deux, mais il est suivi de « cinquante » : il ne prend pas de s.', { variants: ['deux-cent-cinquante'] }),
    N('a8-cui-203', 2, T, 'Il y a', '24', 'vingt-quatre', 'œufs dans ces deux boîtes.', '« Vingt » est suivi de « quatre » : pas de s, et un trait d\'union relie les deux nombres, vingt-quatre.'),
    N('a8-cui-204', 2, T, 'Ce grand marché accueille', '600', 'six cents', 'visiteurs chaque samedi.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', { variants: ['six-cents'] }),
    N('a8-cui-205', 2, T, 'La pâtisserie du quartier vend', '85', 'quatre-vingt-cinq', 'éclairs par jour.', '« Vingt » est suivi de « cinq » : il ne termine pas le nombre et ne prend pas de s, quatre-vingt-cinq.'),
    N('a8-cui-206', 2, T, 'Le marchand pèse', '3000', 'trois mille', 'grammes de pommes de terre.', '« Mille » reste toujours invariable, même multiplié par trois : on écrit trois mille, sans s.', { variants: ['trois-mille'] }),
    N('a8-cui-207', 2, T, 'Mon gros livre de recettes compte', '100', 'cent', 'pages.', '« Cent » tout seul n\'est multiplié par rien : il ne prend pas de s, et on ne met pas « un » devant.'),
    N('a8-cui-208', 2, T, 'La cuisine centrale prépare', '420', 'quatre cent vingt', 'repas chaque midi.', '« Cent » est suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.', { variants: ['quatre-cent-vingt'] }),
    N('a8-cui-209', 2, T, 'Ce grand pot contient', '700', 'sept cents', 'grammes de confiture d\'abricots.', '« Cent » est multiplié par sept et termine le nombre : il prend un s, sept cents.', { variants: ['sept-cents'] }),
    N('a8-cui-210', 2, T, 'Pour la kermesse, nous préparons', '96', 'quatre-vingt-seize', 'gaufres.', '« Vingt » est suivi de « seize » : il ne prend pas de s. Des traits d\'union relient les trois mots.'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-cui-301', 3, T, 'La boulangerie vend', '1280', 'mille deux cent quatre-vingts', 'baguettes par semaine.', '« Mille » ne change pas, « cent » est suivi d\'autres nombres, et « vingt », multiplié, termine le nombre : quatre-vingts.', { variants: ['mille-deux-cent-quatre-vingts', 'douze cent quatre-vingts', 'douze-cent-quatre-vingts'] }),
    N('a8-cui-302', 3, T, 'La pièce montée du mariage compte', '204', 'deux cent quatre', 'choux à la crème.', '« Cent » est multiplié par deux, mais il est suivi de « quatre » : il ne prend pas de s.', { variants: ['deux-cent-quatre'] }),
    N('a8-cui-303', 3, T, 'Pour le grand goûter de l\'école, le cuisinier commande', '2500', 'deux mille cinq cents', 'grammes de farine.', '« Mille » ne prend jamais de s, et « cent », multiplié par cinq, termine le nombre : cinq cents.', { variants: ['deux-mille-cinq-cents'] }),
    N('a8-cui-304', 3, T, 'La fête de la crêpe attire', '8300', 'huit mille trois cents', 'gourmands sur la place du village.', '« Mille », même multiplié par huit, ne prend jamais de s, et « cent », multiplié par trois, termine le nombre : trois cents.', { variants: ['huit-mille-trois-cents'] }),
    N('a8-cui-305', 3, T, 'Cet automne, le verger donne', '380', 'trois cent quatre-vingts', 'kilos de pommes.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre, finit le nombre : quatre-vingts.', { variants: ['trois-cent-quatre-vingts'] }),
    N('a8-cui-306', 3, T, 'Le grand four de l\'usine cuit', '180', 'cent quatre-vingts', 'baguettes à la fois.', '« Cent » n\'est pas multiplié : pas de s. Mais « vingt », multiplié par quatre, termine le nombre : quatre-vingts.', { variants: ['cent-quatre-vingts'] }),
    N('a8-cui-307', 3, T, 'La cantine utilise', '1500', 'mille cinq cents', 'œufs par mois.', '« Mille » reste invariable, et « cent », multiplié par cinq, termine le nombre : il prend un s.', { variants: ['mille-cinq-cents', 'quinze cents', 'quinze-cents'] }),
    N('a8-cui-308', 3, T, 'La boulangerie prépare', '890', 'huit cent quatre-vingt-dix', 'pains au chocolat pour la kermesse.', '« Cent » et « vingt » sont tous deux suivis d\'un autre nombre : aucun ne prend de s.', { variants: ['huit-cent-quatre-vingt-dix'] }),
    N('a8-cui-309', 3, T, 'Pour ses confitures, Mamie achète', '3200', 'trois mille deux cents', 'grammes de sucre.', '« Mille » ne change jamais, et « cent », multiplié par deux, termine le nombre : deux cents.', { variants: ['trois-mille-deux-cents'] }),
    N('a8-cui-310', 3, T, 'Ce gros livre de cuisine contient', '480', 'quatre cent quatre-vingts', 'recettes du monde entier.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt » est multiplié par quatre et finit le nombre : il prend un s.', { variants: ['quatre-cent-quatre-vingts'] }),

    // Palier 4 : saisie, pièges (vingt devant mille, cent un, vingt et un, soixante et onze)
    N('a8-cui-401', 4, T, 'Le salon du chocolat accueille', '80 000', 'quatre-vingt mille', 'visiteurs.', '« Vingt » est suivi de « mille » : il ne termine pas le nombre et ne prend pas de s. « Mille » reste invariable.', { variants: ['quatre-vingt-mille'] }),
    N('a8-cui-402', 4, T, 'Le verger de mon oncle compte', '71', 'soixante et onze', 'pommiers.', 'On dit « soixante et onze », avec « et », comme vingt et un. On l\'écrit sans trait d\'union, ou, depuis 1990, soixante-et-onze.', { variants: ['soixante-et-onze'] }),
    N('a8-cui-403', 4, T, 'Aujourd\'hui, la vieille boulangerie fête ses', '101', 'cent un', 'ans !', '« Cent » n\'est pas multiplié et il est suivi de « un » : pas de s, et pas de « et » entre les deux.', { variants: ['cent-un'] }),
    N('a8-cui-404', 4, T, 'Pour ce gâteau géant, il faut', '21', 'vingt et un', 'pots de yaourt.', 'Pour 21, on dit « vingt et un », avec « et ». On l\'écrit sans trait d\'union, ou, depuis 1990, vingt-et-un : les deux sont justes.', { variants: ['vingt-et-un'] }),
    N('a8-cui-405', 4, T, 'Cette biscuiterie fabrique', '200 000', 'deux cent mille', 'biscuits par jour.', '« Cent » est multiplié par deux, mais il est suivi de « mille » : il ne termine pas le nombre et ne prend pas de s.', { variants: ['deux-cent-mille'] }),
    N('a8-cui-406', 4, T, 'Pour la fête du village, la grande pâtisserie livre', '1080', 'mille quatre-vingts', 'gâteaux.', '« Mille » reste invariable, et « vingt », multiplié par quatre, termine le nombre : quatre-vingts prend un s.', { variants: ['mille-quatre-vingts'] }),
    N('a8-cui-407', 4, T, 'Depuis son ouverture, cette biscuiterie a vendu', '200 000 000', 'deux cents millions', 'de petits gâteaux.', '« Million » est un nom, pas un nombre comme « mille » : « cent », multiplié par deux, termine donc le nombre et prend un s.', { variants: ['deux-cents millions'] }),
    N('a8-cui-408', 4, T, 'Pour réussir les crêpes, ouvre le livre de recettes à la page', '80', 'quatre-vingt', '.', 'Ici, « quatre-vingt » veut dire « la quatre-vingtième page » : il ne prend pas de s, comme dans « les années quatre-vingt ».'),
    N('a8-cui-409', 4, T, 'En été, le marché vend', '4280', 'quatre mille deux cent quatre-vingts', 'melons.', '« Mille » ne change pas, « cent » est suivi d\'autres nombres, et le dernier « vingt », multiplié, prend un s.', { variants: ['quatre-mille-deux-cent-quatre-vingts'] }),
    N('a8-cui-410', 4, T, 'Le salon de la pâtisserie reçoit', '90 200', 'quatre-vingt-dix mille deux cents', 'visiteurs.', 'Le premier « vingt » est suivi de « dix » : pas de s. « Mille » ne change pas, et « deux cents » finit le nombre.', { variants: ['quatre-vingt-dix-mille-deux-cents'] })
  ]);
})();
