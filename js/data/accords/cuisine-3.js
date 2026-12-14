/** Thème cuisine : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'cuisine';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const W = LettresBank.form('acc-11', 'mots-composes');
  // Citadelle : toutes les cartes d'accord des terres 1 à 11
  const XP = LettresBank.form('acc-12', 'pluriel-nom');
  const XA = LettresBank.form('acc-12', 'accord-adj');
  const XV = LettresBank.form('acc-12', 'sujet-verbe');
  const XC = LettresBank.form('acc-12', 'chaine');
  const XE = LettresBank.form('acc-12', 'pp-etre');
  const XH = LettresBank.form('acc-12', 'pp-avoir');
  const XK = LettresBank.form('acc-12', 'couleurs');
  const XN = LettresBank.form('acc-12', 'nombres');
  const XM = LettresBank.form('acc-12', 'tout-meme');
  const XR = LettresBank.form('acc-12', 'pronominaux');
  const XW = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, tout devant un nom, même au sens de « pareil » ou « aussi »
    M('a9-cui-101', 1, T, 'Le boulanger travaille', 'tout', 'toute', 'la nuit pour préparer le pain du matin.', '« Tout » est devant le nom « la nuit », féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-cui-102', 1, T, 'Nous allons au marché', 'tout', 'tous', 'les samedis avec un grand panier.', '« Tout » est devant « les samedis », masculin pluriel : il s\'accorde et prend la forme « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-cui-103', 1, T, 'Ma sœur a goûté', 'tout', 'toutes', 'les confitures de la boutique.', '« Tout » est devant « les confitures », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».', ['tout', 'tous', 'toute']),
    M('a9-cui-104', 1, T, 'Le pâtissier utilise toujours le', 'même', 'même', 'moule pour ses cakes.', '« Même » veut dire « pareil » et parle de « le moule », masculin singulier : il reste « même », sans s.', ['mêmes', 'mème', 'mêmme']),
    M('a9-cui-105', 1, T, 'Les deux cuisiniers portent les', 'même', 'mêmes', 'tabliers rayés.', '« Même » veut dire « pareil » et parle de « les tabliers », au pluriel : il s\'accorde et prend un s, « mêmes ».', ['même', 'mèmes', 'mêmmes']),
    M('a9-cui-106', 1, T, '', 'même', 'Même', 'les petits adorent cette soupe de potiron.', 'Ici, « même » veut dire « aussi » : dans ce sens, il ne change jamais, même devant « les petits » au pluriel.', ['Mêmes', 'Mème', 'Mèmes']),
    M('a9-cui-107', 1, T, 'Papa a mangé', 'tout', 'tout', 'le gratin de courgettes.', '« Tout » est devant « le gratin », masculin singulier : il garde sa forme de départ, « tout ».', ['toute', 'tous', 'toutes']),
    M('a9-cui-108', 1, T, 'Léa a bu', 'tout', 'tout', 'le jus d\'orange.', '« Tout » est devant « le jus », masculin singulier : il garde sa forme de départ, « tout ».', ['tous', 'toute', 'toutes']),
    M('a9-cui-109', 1, T, 'Le chat a léché', 'tout', 'toute', 'la crème du bol.', '« Tout » est devant « la crème », féminin singulier : il s\'accorde avec ce nom et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-cui-110', 1, T, 'Le primeur ouvre', 'tout', 'toutes', 'les caisses de pêches.', '« Tout » est devant « les caisses », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».', ['tout', 'tous', 'toute']),
    // Palier 2 : saisie, tout devant un nom, même « pareil » ou « aussi »
    M('a9-cui-201', 2, T, 'Le grand four à bois de la boulangerie reste chaud', 'tout', 'toute', 'cette longue journée d\'hiver.', '« Tout » se rapporte au nom « journée », féminin singulier, placé après « cette longue » : il devient « toute ».'),
    M('a9-cui-202', 2, T, 'Avant de les couper en dés, nous lavons soigneusement', 'tout', 'tous', 'nos légumes du potager.', '« Tout » est devant « nos légumes », masculin pluriel : il s\'accorde et prend la forme « tous ».'),
    M('a9-cui-203', 2, T, 'Au goûter, les jumeaux réclament toujours les', 'même', 'mêmes', 'grosses crêpes au chocolat.', '« Même » veut dire « pareil » et parle des « crêpes », au pluriel, malgré l\'adjectif « grosses » : il prend un s.'),
    M('a9-cui-204', 2, T, 'Avant le service, le chef goûte attentivement', 'tout', 'toutes', 'ces sauces parfumées.', '« Tout » est devant « ces sauces », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».'),
    M('a9-cui-205', 2, T, 'Cette soupe de lentilles a exactement le', 'même', 'même', 'goût délicieux que celle de ma tante.', '« Même » parle de « le goût », masculin singulier, même si l\'on compare deux soupes : il reste « même », sans s.'),
    M('a9-cui-206', 2, T, 'En une seule soirée, ma sœur a lu', 'tout', 'tout', 'ce gros livre de recettes.', '« Tout » est devant « ce gros livre », masculin singulier : il garde sa forme de départ, « tout ».'),
    M('a9-cui-207', 2, T, '', 'même', 'Même', 'les épinards ont du succès à la cantine aujourd\'hui.', '« Même » veut dire « aussi » dans cette phrase : il ne change pas, même devant « les épinards » au pluriel.'),
    M('a9-cui-208', 2, T, 'Le marché aux fruits et aux fleurs s\'installe', 'tout', 'tous', 'les premiers dimanches du mois.', '« Tout » est devant « les premiers dimanches », masculin pluriel : il s\'accorde et prend la forme « tous ».'),
    M('a9-cui-209', 2, T, 'Mes cousines raffolent des', 'même', 'mêmes', 'fruits exotiques que moi.', '« Des » veut dire « de les » : « même » (pareil) parle de « fruits », au pluriel, et prend un s.'),
    M('a9-cui-210', 2, T, 'Dans ce café, on sert des crêpes', 'tout', 'toute', 'l\'année.', '« Tout » est devant « l\'année », féminin singulier : il s\'accorde avec ce nom et devient « toute ».'),
    // Palier 3 : saisie, tout devant un adjectif, même « aussi »
    M('a9-cui-301', 3, T, 'Le cuisinier sert de', 'tout', 'toutes', 'jeunes carottes du jardin.', 'Devant « jeunes », un féminin qui commence par une consonne, « tout » s\'accorde avec « carottes » : toutes jeunes.'),
    M('a9-cui-302', 3, T, 'La crème fouettée est', 'tout', 'toute', 'légère et mousseuse.', 'Devant « légère », un féminin qui commence par une consonne, « tout » s\'accorde avec « la crème » : toute légère.'),
    M('a9-cui-303', 3, T, 'Le pain sort du four', 'tout', 'tout', 'chaud et croustillant.', 'Devant l\'adjectif « chaud », « tout » veut dire « très » et parle du « pain », masculin : il reste « tout ».'),
    M('a9-cui-304', 3, T, 'La pâte à crêpes est', 'tout', 'tout', 'onctueuse ce matin.', '« Onctueuse » est féminin, mais il commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    M('a9-cui-305', 3, T, 'Les pêches de ce verger sont', 'tout', 'toutes', 'sucrées cette année.', 'Devant « sucrées », un féminin pluriel qui commence par une consonne, « tout » s\'accorde : il devient « toutes ».'),
    M('a9-cui-306', 3, T, 'Mon oncle prépare une', 'tout', 'toute', 'nouvelle recette de lasagnes.', 'Devant « nouvelle », un féminin qui commence par une consonne, « tout » s\'accorde avec « recette » : toute.'),
    M('a9-cui-307', 3, T, 'Les boulangers du quartier vendent le', 'même', 'même', 'pain aux noix.', '« Même » veut dire « pareil » et parle de « le pain », au singulier : il reste « même », malgré « les boulangers ».'),
    M('a9-cui-308', 3, T, 'Le cuisinier ajoute', 'même', 'même', 'une pincée de cannelle dans la compote.', 'Ici, « même » veut dire « aussi » : il est placé près du verbe et ne change jamais de forme.'),
    M('a9-cui-309', 3, T, 'Ces deux cuisinières, qui ne se sont jamais rencontrées, suivent les', 'même', 'mêmes', 'vieilles recettes de famille.', '« Même » veut dire « pareil » et parle des « recettes », plus loin, au pluriel : il s\'accorde et prend un s.'),
    M('a9-cui-310', 3, T, 'Le chef prépare de', 'tout', 'tout', 'petits choux à la crème.', 'Devant l\'adjectif « petits », « tout » veut dire « très » : avec un masculin pluriel, il reste « tout ».'),
    // Palier 4 : saisie, pièges (voyelle, h muet, à toute heure, même devant un pluriel)
    M('a9-cui-401', 4, T, 'Ma cousine est', 'tout', 'tout', 'heureuse devant son gâteau d\'anniversaire.', '« Heureuse » est féminin, mais il commence par un h muet, comme une voyelle : « tout » (très) ne change pas.'),
    M('a9-cui-402', 4, T, 'Après l\'été passé aux vendanges, ma tante est revenue', 'tout', 'toute', 'hâlée.', '« Hâlée » commence par un h aspiré, qui compte comme une consonne : devant ce féminin, « tout » s\'accorde, toute hâlée.'),
    M('a9-cui-403', 4, T, 'Tes crêpes sont délicieuses : demain, je ferai exactement les', 'même', 'mêmes', 'pour mes amis.', '« Les mêmes » remplace « les mêmes crêpes » : « même » veut dire « pareil » et s\'accorde au pluriel, même sans nom après.'),
    M('a9-cui-404', 4, T, 'À la table de Gargantua,', 'tout', 'tout', 'le monde réclame encore du jambon.', '« Le monde » est un nom masculin singulier, même s\'il désigne beaucoup de personnes : « tout » reste au singulier.'),
    M('a9-cui-405', 4, T, 'Pour Noël, le chef invente une', 'tout', 'tout', 'autre recette de bûche.', 'Ici, « tout » veut dire « complètement » (une recette très différente) : devant « autre », qui commence par une voyelle, il ne change pas.'),
    M('a9-cui-406', 4, T, 'La salade est', 'tout', 'tout', 'humide après le lavage.', '« Humide » commence par un h muet, comme une voyelle : « tout », qui veut dire « très », reste « tout ».'),
    M('a9-cui-407', 4, T, 'Pour ce chef curieux,', 'tout', 'toute', 'idée nouvelle mérite d\'être goûtée.', '« Idée » est un nom féminin : « tout » placé devant un nom s\'accorde, même devant une voyelle. Toute idée, c\'est « chaque idée ».'),
    M('a9-cui-408', 4, T, 'Ma sœur a mangé la galette', 'tout', 'tout', 'entière !', 'Devant « entière », un féminin qui commence par une voyelle, « tout » (complètement) ne change pas : tout entière.'),
    M('a9-cui-409', 4, T, 'Ces deux pâtisseries ont exactement la', 'même', 'même', 'forme.', '« Même » parle de « la forme », au singulier, et non des deux pâtisseries : il reste « même », sans s.'),
    M('a9-cui-410', 4, T, 'Le pain est frais à', 'tout', 'toute', 'heure dans cette boulangerie.', 'Ici, « heure » est un nom, féminin singulier : « tout » placé devant un nom s\'accorde, à « toute » heure.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-cui-101', 1, T, 'Ce matin, la boulangère s\'est', 'lever', 'levée', 'à trois heures.', 'Le participe s\'accorde avec le sujet « la boulangère », féminin singulier : on ajoute un e, levée.', ['levé', 'levés', 'lever']),
    R('a10-cui-102', 1, T, 'Les invités se sont', 'régaler', 'régalés', 'avec le couscous de Malik.', 'Le sujet « les invités » est masculin pluriel : le participe du verbe en « se » prend un s, régalés.', ['régalé', 'régalées', 'régaler']),
    R('a10-cui-103', 1, T, 'Mes deux sœurs se sont', 'installer', 'installées', 'à la table de la cuisine.', 'Le sujet « mes deux sœurs » est féminin pluriel : le participe prend -es, installées.', ['installé', 'installés', 'installer']),
    R('a10-cui-104', 1, T, 'Le pâtissier s\'est', 'appliquer', 'appliqué', 'pour décorer la pièce montée.', 'Le sujet « le pâtissier » est masculin singulier : le participe s\'écrit simplement appliqué.', ['appliquée', 'appliqués', 'appliquer']),
    R('a10-cui-105', 1, T, 'Les marchandes se sont', 'arrêter', 'arrêtées', 'pour manger une crêpe.', 'Le sujet « les marchandes » est féminin pluriel : le participe prend -es, arrêtées.', ['arrêté', 'arrêtés', 'arrêter']),
    R('a10-cui-106', 1, T, 'Les petits cuisiniers se sont', 'amuser', 'amusés', 'à pétrir la pâte à pizza.', 'Le sujet « les petits cuisiniers » est masculin pluriel : le participe prend un s, amusés.', ['amusé', 'amusées', 'amuser']),
    R('a10-cui-107', 1, T, 'Ma tante s\'est', 'promener', 'promenée', 'entre les étals du marché.', 'Le sujet « ma tante » est féminin singulier : le participe du verbe en « se » prend un e, promenée.', ['promené', 'promenés', 'promener']),
    R('a10-cui-108', 1, T, 'Les garçons se sont', 'dépêcher', 'dépêchés', 'pour arriver à l\'heure au thé du Chapelier fou.', 'Le sujet « les garçons » est masculin pluriel : le participe prend un s, dépêchés.', ['dépêché', 'dépêchées', 'dépêcher']),
    R('a10-cui-109', 1, T, 'Dans Un chant de Noël, la famille s\'est', 'retrouver', 'retrouvée', 'autour d\'une oie rôtie.', 'Le sujet « la famille » est un nom féminin singulier : le participe prend un e, retrouvée.', ['retrouvé', 'retrouvés', 'retrouver']),
    R('a10-cui-110', 1, T, 'Les apprentis boulangers se sont', 'réveiller', 'réveillés', 'avant l\'aube.', 'Le sujet « les apprentis boulangers » est masculin pluriel : le participe prend un s, réveillés.', ['réveillé', 'réveillées', 'réveiller']),
    // Palier 2 : saisie, accord avec le sujet, participes variés
    R('a10-cui-201', 2, T, 'Les cuisinières se sont', 'préparer', 'préparées', 'pour le grand repas de fête.', 'Le sujet « les cuisinières » est féminin pluriel : le participe du verbe en « se » prend -es, préparées.'),
    R('a10-cui-202', 2, T, 'Dès six heures, le jeune chef s\'est aussitôt', 'installer', 'installé', 'derrière ses fourneaux.', 'Malgré le mot « aussitôt » glissé avant lui, le participe s\'accorde avec « le chef », masculin singulier : installé.'),
    R('a10-cui-203', 2, T, 'Mes amies se sont vraiment', 'régaler', 'régalées', 'avec les beignets aux pommes de Mamie.', 'Le sujet « mes amies » est féminin pluriel : malgré « vraiment » glissé avant lui, le participe prend -es, régalées.'),
    R('a10-cui-204', 2, T, 'Le petit garçon s\'est', 'servir', 'servi', 'deux fois à la cantine.', 'Le sujet « le petit garçon » est masculin singulier : le participe de « servir » s\'écrit servi.'),
    R('a10-cui-205', 2, T, 'Les boulangères se sont', 'mettre', 'mises', 'au travail avant le lever du soleil.', 'Le sujet « les boulangères » est féminin pluriel : le participe de « mettre » devient mises.'),
    R('a10-cui-206', 2, T, 'Nous, les filles de la classe, nous nous sommes', 'inscrire', 'inscrites', 'à l\'atelier de pâtisserie.', '« Nous » désigne ici des filles, féminin pluriel : le participe de « s\'inscrire » devient inscrites.'),
    R('a10-cui-207', 2, T, 'Les clients se sont', 'asseoir', 'assis', 'en terrasse pour déjeuner.', 'Le sujet « les clients » est masculin pluriel : le participe de « s\'asseoir » s\'écrit assis, avec un s.'),
    R('a10-cui-208', 2, T, 'Après une matinée entière en cuisine, ma grand-mère s\'est enfin', 'reposer', 'reposée', 'dans son fauteuil.', 'Le sujet « ma grand-mère » est féminin singulier : malgré « enfin » glissé avant lui, le participe prend un e.'),
    R('a10-cui-209', 2, T, 'À l\'ouverture de la salle, les gourmands se sont tous', 'précipiter', 'précipités', 'vers le buffet de desserts.', 'Le sujet « les gourmands » est masculin pluriel : malgré « tous » glissé avant lui, le participe prend un s.'),
    R('a10-cui-210', 2, T, 'Julie et Inès se sont', 'entraîner', 'entraînées', 'à faire des macarons.', 'Le sujet « Julie et Inès », deux filles, est féminin pluriel : le participe prend -es, entraînées.'),
    // Palier 3 : saisie, sujet plus difficile à trouver
    R('a10-cui-301', 3, T, 'Avant le repas, les enfants de la colonie s\'étaient', 'laver', 'lavés', 'avec soin.', 'Le sujet est « les enfants », masculin pluriel, et non « la colonie » : le participe prend un s, lavés.'),
    R('a10-cui-302', 3, T, 'Toute la classe de Léo s\'est', 'rendre', 'rendue', 'au marché couvert.', 'Le sujet est « la classe », féminin singulier, et non « Léo » : le participe de « se rendre » devient rendue.'),
    R('a10-cui-303', 3, T, 'Les fraises du jardin se sont', 'vendre', 'vendues', 'en une matinée.', 'Le sujet est « les fraises », féminin pluriel, et non « le jardin » : le participe devient vendues.'),
    R('a10-cui-304', 3, T, 'Mes cousins et ma tante se sont', 'retrouver', 'retrouvés', 'à la crêperie.', 'Le sujet réunit des noms masculins et un nom féminin : le participe se met au masculin pluriel, retrouvés.'),
    R('a10-cui-305', 3, T, 'Les serveuses qui se sont', 'occuper', 'occupées', 'du dessert ont reçu des compliments.', 'Le sujet est « qui », qui remplace « les serveuses », féminin pluriel : le participe prend -es, occupées.'),
    R('a10-cui-306', 3, T, 'Vous, les garçons, vous vous êtes', 'lever', 'levés', 'tôt pour aller chercher les croissants.', '« Vous » désigne ici « les garçons », masculin pluriel : le participe prend un s, levés.'),
    R('a10-cui-307', 3, T, 'Après la cueillette, les pommes se sont', 'conserver', 'conservées', 'tout l\'hiver dans la cave.', 'Le sujet est « les pommes », féminin pluriel, et non « la cueillette » : le participe devient conservées.'),
    R('a10-cui-308', 3, T, 'Dans la cuisine du restaurant, la jeune serveuse s\'est', 'habiller', 'habillée', 'en blanc.', 'Le sujet est « la jeune serveuse », féminin singulier, et non « le restaurant » : le participe devient habillée.'),
    R('a10-cui-309', 3, T, 'Dans la boîte en fer, les biscuits se sont', 'émietter', 'émiettés', 'un peu.', 'Le sujet est « les biscuits », masculin pluriel, et non « la boîte » : le participe prend un s, émiettés.'),
    R('a10-cui-310', 3, T, 'Au marché de Noël, les visiteurs s\'étaient', 'arrêter', 'arrêtés', 'devant le stand de pain d\'épices.', 'Le sujet est « les visiteurs », masculin pluriel : le participe du verbe en « se » prend un s, arrêtés.'),
    // Palier 4 : saisie, pièges (une chose après le verbe, parler à, sourire à, que placé avant)
    R('a10-cui-401', 4, T, 'Avant de cuisiner, les filles se sont', 'laver', 'lavé', 'les mains.', 'Elles ont lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-cui-402', 4, T, 'Les deux pâtissières se sont', 'parler', 'parlé', 'pendant toute la préparation.', 'On parle À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe ne s\'accorde pas, parlé.'),
    R('a10-cui-403', 4, T, 'Les cousines se sont', 'sourire', 'souri', 'en goûtant la tarte.', 'On sourit À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste souri, sans e ni s.'),
    R('a10-cui-404', 4, T, 'Ma sœur s\'est', 'préparer', 'préparé', 'un chocolat chaud.', 'Elle a préparé quoi ? « un chocolat chaud », placé après le verbe : le participe ne s\'accorde pas.'),
    R('a10-cui-405', 4, T, 'Les crêpes que Lou s\'est', 'préparer', 'préparées', 'étaient délicieuses.', 'Lou a préparé quoi ? « que », qui remplace « les crêpes », placé avant : accord au féminin pluriel.'),
    R('a10-cui-406', 4, T, 'Mes tantes se sont', 'téléphoner', 'téléphoné', 'pour échanger une recette.', 'On téléphone À quelqu\'un : « se » ne répond pas à « quoi ? ». Le participe reste téléphoné.'),
    R('a10-cui-407', 4, T, 'Les clientes se sont', 'acheter', 'acheté', 'des abricots bien mûrs.', 'Elles ont acheté quoi ? « des abricots », placés après le verbe : le participe ne s\'accorde pas.'),
    R('a10-cui-408', 4, T, 'Les deux amies se sont', 'partager', 'partagé', 'une énorme part de fraisier.', 'Elles ont partagé quoi ? « une part », placée après le verbe : le participe ne s\'accorde pas.'),
    R('a10-cui-409', 4, T, 'Les plats se sont', 'succéder', 'succédé', 'tout au long du repas.', 'Un plat succède À un autre : « se » ne répond pas à « quoi ? ». Le participe reste succédé.'),
    R('a10-cui-410', 4, T, 'Les petites pâtissières se sont', 'rendre', 'rendu', 'compte que la pâte avait bien levé.', 'Elles ont rendu quoi ? « compte », placé après le verbe : le participe ne s\'accorde pas, rendu.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + nom, adjectif + nom, un singulier
    W('a11-cui-101', 1, T, 'Au marché, Papa choisit deux', 'chou-fleur', 'choux-fleurs', 'bien blancs.', 'Les deux morceaux sont des noms (des choux qui sont des fleurs) : tous deux prennent la marque du pluriel.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    W('a11-cui-102', 1, T, 'Mes deux', 'grand-père', 'grands-pères', 'cuisinent ensemble le dimanche.', '« Grand » est un adjectif et « père » un nom : après « mes deux », les deux morceaux prennent un s.', ['grand-pères', 'grands-père', 'grand-père']),
    W('a11-cui-103', 1, T, 'Le pâtissier dispose des', 'petit-four', 'petits-fours', 'sur un plateau doré.', '« Petit » est un adjectif et « four » un nom : après « des », les deux morceaux prennent un s.', ['petit-fours', 'petits-four', 'petit-four']),
    W('a11-cui-104', 1, T, 'Mes deux', 'grand-oncle', 'grands-oncles', 'font un très bon cassoulet.', '« Grand » est un adjectif et « oncle » un nom : après « mes deux », les deux morceaux prennent un s.', ['grand-oncles', 'grands-oncle', 'grand-oncle']),
    W('a11-cui-105', 1, T, 'La maraîchère vend des', 'chou-rave', 'choux-raves', 'violets et croquants.', '« Chou » et « rave » sont deux noms : après « des », chacun prend la marque du pluriel, choux-raves.', ['chou-raves', 'choux-rave', 'chous-raves']),
    W('a11-cui-106', 1, T, 'Ce gâteau de mariage est un', 'chef-d\'œuvre', 'chef-d\'œuvre', 'de la pâtisserie.', 'Après « un », il n\'y a qu\'un seul gâteau : le nom composé reste au singulier, chef-d\'œuvre.', ['chefs-d\'œuvre', 'chef-d\'œuvres', 'chefs-d\'œuvres']),
    W('a11-cui-107', 1, T, 'Mes deux', 'beau-frère', 'beaux-frères', 'préparent le barbecue.', '« Beau » est un adjectif et « frère » un nom : les deux morceaux s\'accordent, beaux (avec un x) et frères.', ['beau-frères', 'beaux-frère', 'beau-frère']),
    W('a11-cui-108', 1, T, 'Les', 'grand-mère', 'grands-mères', 'de la famille partagent leurs recettes.', '« Grand » est un adjectif et « mère » un nom : après « les », les deux morceaux prennent un s, grands-mères.', ['grand-mère', 'grands-mère', 'grandes-mères']),
    W('a11-cui-109', 1, T, 'Sur la place, il y a deux', 'café-restaurant', 'cafés-restaurants', 'très animés.', '« Café » et « restaurant » sont deux noms : après « deux », chacun prend la marque du pluriel.', ['café-restaurants', 'cafés-restaurant', 'café-restaurant']),
    W('a11-cui-110', 1, T, 'Au goûter, je mange deux', 'petit-beurre', 'petits-beurres', 'avec du lait.', '« Petit » est un adjectif et « beurre » un nom : après « deux », les deux morceaux prennent un s.', ['petit-beurres', 'petits-beurre', 'petit-beurre']),
    // Palier 2 : saisie, nom + nom, adjectif + nom, nom + de + nom
    W('a11-cui-201', 2, T, 'Les', 'pomme de terre', 'pommes de terre', 'sautées accompagnent le poulet.', 'Ce sont plusieurs pommes, mais une seule terre : seul le premier nom prend un s, pommes de terre.'),
    W('a11-cui-202', 2, T, 'Mes deux', 'belle-sœur', 'belles-sœurs', 'préparent un couscous pour toute la famille.', '« Belle » est un adjectif et « sœur » un nom : après « mes deux », les deux morceaux prennent un s.'),
    W('a11-cui-203', 2, T, 'Ma tante et mon oncle sont deux', 'cordon-bleu', 'cordons-bleus', 'très gourmands.', '« Cordon » est un nom et « bleu » un adjectif : après « deux », les deux morceaux prennent un s.'),
    W('a11-cui-204', 2, T, 'Les', 'petit-déjeuner', 'petits-déjeuners', 'de cet hôtel sont copieux.', '« Petit » est un adjectif et « déjeuner » un nom : après « les », les deux prennent un s, petits-déjeuners.', { variants: ['petits déjeuners'] }),
    W('a11-cui-205', 2, T, 'Au goûter, Mamie nous offre des', 'pain au chocolat', 'pains au chocolat', 'encore chauds.', 'Il y a plusieurs pains, mais le chocolat n\'est pas compté : seul « pain » prend un s, pains au chocolat.'),
    W('a11-cui-206', 2, T, 'Les', 'arrière-cuisine', 'arrière-cuisines', 'des grands restaurants sont pleines de bocaux.', '« Arrière » est un petit mot qui ne change pas ; seul le nom « cuisine » prend un s après « les ».'),
    W('a11-cui-207', 2, T, 'Le boulanger vend aussi des', 'demi-baguette', 'demi-baguettes', 'pour les petites faims.', 'Placé devant le nom avec un trait d\'union, « demi » ne change jamais : seul « baguette » prend un s.'),
    W('a11-cui-208', 2, T, 'Le cuisinier prépare une paella aux', 'fruit de mer', 'fruits de mer', 'et au safran.', 'Ce sont plusieurs fruits, mais une seule mer : seul le premier nom prend un s, fruits de mer.'),
    W('a11-cui-209', 2, T, 'Les', 'wagon-restaurant', 'wagons-restaurants', 'de ce train servent des plats chauds.', '« Wagon » et « restaurant » sont deux noms : après « les », chacun prend un s, wagons-restaurants.'),
    W('a11-cui-210', 2, T, 'Les deux', 'sous-chef', 'sous-chefs', 'goûtent chaque sauce avant le service.', '« Sous » est un petit mot qui ne change pas ; seul le nom « chef » prend un s après « les deux ».'),
    // Palier 3 : saisie, verbe + nom, graphies de 1990
    W('a11-cui-301', 3, T, 'Les enfants rangent leurs', 'porte-monnaie', 'porte-monnaie', 'avant d\'aller au marché.', 'Ils portent la monnaie : « porte » est un verbe et « monnaie » ne prend pas de s. Depuis 1990, porte-monnaies est admis.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    W('a11-cui-302', 3, T, 'Dans cette vieille ferme, on trouve deux', 'garde-manger', 'garde-manger', 'remplis de fromages.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : rien ne prend de s. Depuis 1990, garde-mangers est aussi admis.', { variants: ['garde-mangers'] }),
    W('a11-cui-303', 3, T, 'Nous avons cuisiné tous les', 'après-midi', 'après-midi', 'de la semaine.', '« Après » est un petit mot qui ne change pas, et « midi » non plus. Depuis 1990, on admet aussi après-midis.', { variants: ['après-midis'] }),
    W('a11-cui-304', 3, T, 'Le magasin vend des', 'grille-pain', 'grille-pain', 'de toutes les couleurs.', 'Chacun grille du pain : « grille » est un verbe et « pain » reste au singulier. Depuis 1990, grille-pains est admis.', { variants: ['grille-pains'] }),
    W('a11-cui-305', 3, T, 'Les cantines utilisent de grands', 'lave-vaisselle', 'lave-vaisselle', 'très rapides.', 'Ils lavent la vaisselle : « lave » est un verbe et « vaisselle » ne change pas. Depuis 1990, lave-vaisselles est admis.', { variants: ['lave-vaisselles'] }),
    W('a11-cui-306', 3, T, 'Dans le tiroir, il y a deux', 'presse-purée', 'presse-purée', 'en métal.', 'Ils pressent la purée : « presse » est un verbe et « purée » ne change pas. Depuis 1990, presse-purées est admis.', { variants: ['presse-purées'] }),
    W('a11-cui-307', 3, T, 'Au camp, les cuisiniers ont deux', 'ouvre-boîte', 'ouvre-boîtes', 'pour les conserves.', '« Ouvre » est un verbe et ne change pas ; on ouvre des boîtes, donc « boîte » prend un s : ouvre-boîtes.', { variants: ['ouvre-boites'] }),
    W('a11-cui-308', 3, T, 'Sur la table de Noël, on pose deux', 'casse-noix', 'casse-noix', 'à côté des noisettes.', '« Casse » est un verbe et ne change pas ; « noix » finit déjà par un x : le mot reste casse-noix.'),
    W('a11-cui-309', 3, T, 'Au café, on commande deux', 'croque-monsieur', 'croque-monsieur', 'avec une salade.', '« Croque » est un verbe et « monsieur » ne change pas : on écrit des croque-monsieur. Depuis 1990, croque-monsieurs est admis.', { variants: ['croque-monsieurs'] }),
    W('a11-cui-310', 3, T, 'Le traiteur garde les plats au chaud sur des', 'chauffe-plat', 'chauffe-plats', 'électriques.', '« Chauffe » est un verbe et ne change pas ; on chauffe des plats, donc « plat » prend un s : chauffe-plats.'),
    // Palier 4 : saisie, pièges (singulier après chaque, demi, arrière-grand, mot + à + nom)
    W('a11-cui-401', 4, T, 'Les', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de ce pâtissier sont exposés en vitrine.', 'Ce sont plusieurs chefs, mais « d\'œuvre » ne change pas : seul « chef » prend un s, chefs-d\'œuvre.'),
    W('a11-cui-402', 4, T, 'Chaque', 'chou-fleur', 'chou-fleur', 'du panier pèse près d\'un kilo.', 'Après « chaque », le nom reste toujours au singulier : on écrit chou-fleur, sans x ni s.'),
    W('a11-cui-403', 4, T, 'Ces', 'arrière-grand-père', 'arrière-grands-pères', 'ont transmis leurs recettes de confiture.', '« Arrière » ne change pas ; l\'adjectif « grand » et le nom « père » prennent un s : arrière-grands-pères.'),
    W('a11-cui-404', 4, T, 'Cet hiver, la cantine a servi plusieurs', 'pot-au-feu', 'pot-au-feu', 'bien fumants.', 'Contrairement à « chefs-d\'œuvre », ce nom ne change jamais : on écrit des pot-au-feu, sans aucun s.'),
    W('a11-cui-405', 4, T, 'Le cuisinier prépare des sauces', 'aigre-doux', 'aigres-douces', 'pour accompagner le canard.', 'Ce mot composé est fait de deux adjectifs : tous deux s\'accordent avec « des sauces », féminin pluriel.'),
    W('a11-cui-406', 4, T, 'On a rangé les', 'sous-verre', 'sous-verre', 'dans le buffet.', '« Sous » est un petit mot : chacun se met sous un verre, qui ne change pas. Depuis 1990, sous-verres est admis.', { variants: ['sous-verres'] }),
    W('a11-cui-407', 4, T, 'Au bord de la terrasse du restaurant poussent deux', 'laurier-sauce', 'lauriers-sauce', 'bien verts.', 'Ce sont des lauriers pour la sauce : seul « laurier » prend un s, et « sauce » reste au singulier.'),
    W('a11-cui-408', 4, T, 'Les', 'basse-cour', 'basses-cours', 'de la ferme fournissent des œufs frais.', '« Basse » est un adjectif et « cour » un nom : après « les », les deux morceaux prennent un s, basses-cours.'),
    W('a11-cui-409', 4, T, 'Les randonneurs sortent leurs', 'casse-croûte', 'casse-croûte', 'au sommet.', '« Casse » est un verbe et « croûte » ne change pas : des casse-croûte. Depuis 1990, casse-croûtes est aussi admis.', { variants: ['casse-croûtes', 'casse-croutes'] }),
    W('a11-cui-410', 4, T, 'La pâte à brioche doit reposer deux heures et', 'demi', 'demie', 'avant la cuisson.', 'Placé après le nom, « demi » s\'accorde en genre avec « heures » (féminin), mais jamais en nombre : et demie, sans s.')
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, une carte par phrase
    XP('a12-cui-101', 1, T, 'Le boulanger sort du four des', 'pain', 'pains', 'aux céréales encore chauds.', 'Après « des », le nom est au pluriel : « pain » prend simplement un s, « pains ».', ['pain', 'painx', 'painent']),
    XA('a12-cui-102', 1, T, 'La cuisinière verse une soupe', 'épais', 'épaisse', 'dans de grands bols.', 'L\'adjectif parle de « une soupe », féminin singulier : « épais » double son s et prend un e, épaisse.', ['épais', 'épaisses', 'épaise']),
    XV('a12-cui-103', 1, T, 'Les pâtissiers', 'décorer', 'décorent', 'les gâteaux avec des fruits.', 'Le sujet « les pâtissiers » est au pluriel : le verbe au présent prend -ent, ils décorent.', ['décore', 'décores', 'décorer']),
    XE('a12-cui-104', 1, T, 'Les premières cerises sont', 'arriver', 'arrivées', 'au marché au début de l\'été.', 'Avec « être », le participe s\'accorde avec le sujet « les cerises », féminin pluriel : arrivées.', ['arrivé', 'arrivés', 'arriver']),
    XH('a12-cui-105', 1, T, 'Nous avons', 'cueillir', 'cueilli', 'des framboises pour la tarte.', 'Avec « avoir », on a cueilli quoi ? « des framboises », placées après : le participe ne s\'accorde pas.', ['cueillies', 'cueillis', 'cueillir']),
    XK('a12-cui-106', 1, T, 'Le serveur pose sur la table des serviettes', 'vert', 'vertes', 'en tissu.', '« Vert » est une couleur simple, un vrai adjectif : il s\'accorde avec « des serviettes », féminin pluriel.', ['vert', 'verts', 'verte']),
    XN('a12-cui-107', 1, T, 'Samedi, cette crêperie a servi', '200', 'deux cents', 'crêpes.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux cens', 'deus cents']),
    XM('a12-cui-108', 1, T, 'Au marché, la fromagère connaît', 'tout', 'tous', 'ses clients par leur prénom.', '« Tout » est devant « ses clients », masculin pluriel : il s\'accorde et prend la forme « tous ».', ['tout', 'toute', 'toutes']),
    XR('a12-cui-109', 1, T, 'Après le repas, les invitées se sont', 'reposer', 'reposées', 'dans le jardin.', 'Le sujet « les invitées » est féminin pluriel : le participe du verbe en « se » prend -es, reposées.', ['reposé', 'reposés', 'reposer']),
    XW('a12-cui-110', 1, T, 'Au marché, la fermière vend des', 'chou-fleur', 'choux-fleurs', 'bien blancs.', '« Chou » et « fleur » sont deux noms : après « des », chacun prend la marque du pluriel, choux-fleurs.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    // Palier 2 : saisie, cartes mélangées
    XC('a12-cui-201', 2, T, 'Les petites tartes aux pommes', 'refroidir', 'refroidissent', 'sur le rebord de la fenêtre.', 'Le chef de la chaîne est « les tartes », au pluriel, et non « les pommes » : le verbe devient refroidissent.'),
    XA('a12-cui-202', 2, T, 'Le boulanger prépare des brioches', 'moelleux', 'moelleuses', 'pour le petit-déjeuner.', 'L\'adjectif parle de « des brioches », féminin pluriel : « moelleux » devient « moelleuses », comme heureux, heureuses.'),
    XH('a12-cui-203', 2, T, 'La recette que Maman a', 'choisir', 'choisie', 'vient du Maroc.', 'Maman a choisi quoi ? « que », qui remplace « la recette », placé avant « avoir » : accord au féminin, choisie.'),
    XE('a12-cui-204', 2, T, 'Mes cousines sont', 'venir', 'venues', 'nous aider à préparer le repas.', 'Avec « être », le participe s\'accorde avec le sujet « mes cousines », féminin pluriel : venues.'),
    XN('a12-cui-205', 2, T, 'Pour ses omelettes, le chef a besoin de', '80', 'quatre-vingts', 'œufs.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.'),
    XP('a12-cui-206', 2, T, 'Le fermier dépose sur l\'étal des', 'chou', 'choux', 'bien verts.', 'Après « des », le nom est au pluriel, et « chou » fait partie des sept noms en -ou qui prennent un x.'),
    XK('a12-cui-207', 2, T, 'Les macarons', 'vert clair', 'vert clair', 'sont parfumés à la pistache.', '« Vert clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les macarons ».'),
    XM('a12-cui-208', 2, T, 'Mes frères et moi avons les', 'même', 'mêmes', 'goûts en cuisine.', '« Même » veut dire « pareil » et parle de « les goûts », au pluriel : il s\'accorde et prend un s.'),
    XR('a12-cui-209', 2, T, 'Mes amies se sont', 'inscrire', 'inscrites', 'à un cours de cuisine japonaise.', 'Le sujet « mes amies » est féminin pluriel : le participe de « s\'inscrire » devient inscrites.'),
    XW('a12-cui-210', 2, T, 'Nos', 'pique-nique', 'pique-niques', 'du dimanche se terminent toujours par des fruits.', '« Pique » vient d\'un verbe et ne change pas ; après « nos », seul « nique » prend un s : pique-niques.', { variants: ['piqueniques'] }),
    // Palier 3 : saisie, phrases plus riches
    XV('a12-cui-301', 3, T, 'Dans la cuisine du restaurant', 'travailler', 'travaillent', 'dix cuisiniers très rapides.', 'Qui est-ce qui travaille ? « dix cuisiniers », placés après le verbe : il est au pluriel, donc -ent.'),
    XC('a12-cui-302', 3, T, 'Les abricots de ce verger', 'être', 'sont', 'mûrs dès le mois de juillet.', 'Le chef de la chaîne est « les abricots », au pluriel, et non « le verger » : le verbe être devient sont.'),
    XH('a12-cui-303', 3, T, 'Les crêpes que nous avons', 'faire', 'faites', 'ce matin ont vite disparu.', 'Nous avons fait quoi ? « que », qui remplace « les crêpes », placé avant : accord au féminin pluriel.'),
    XE('a12-cui-304', 3, T, 'Ma grand-mère et ma tante sont', 'partir', 'parties', 'acheter des fruits au marché.', 'Avec « être », le participe s\'accorde avec deux sujets féminins : féminin pluriel, parties.'),
    XN('a12-cui-305', 3, T, 'Ce grand livre réunit', '280', 'deux cent quatre-vingts', 'recettes du monde entier.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt » est multiplié et termine le nombre : quatre-vingts.'),
    XK('a12-cui-306', 3, T, 'Les framboises', 'écarlate', 'écarlates', 'brillent au fond du panier.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les framboises », il prend un s.'),
    XM('a12-cui-307', 3, T, 'Cuite à feu doux, la confiture de figues devient', 'tout', 'toute', 'sombre et parfumée.', 'Devant « sombre », un adjectif qui commence par une consonne, « tout » (très) s\'accorde avec « la confiture » : toute.'),
    XR('a12-cui-308', 3, T, 'Après le marché, Paul et son père se sont', 'arrêter', 'arrêtés', 'à la boulangerie.', 'Le sujet « Paul et son père » est masculin pluriel : le participe du verbe en « se » prend un s.'),
    XW('a12-cui-309', 3, T, 'Sur la grande table de fête, le serveur a disposé des', 'porte-couteau', 'porte-couteaux', 'en argent.', '« Porte » est un verbe et ne change pas ; le nom « couteau » prend la marque du pluriel, un x : porte-couteaux.'),
    XA('a12-cui-310', 3, T, 'Ces galettes', 'breton', 'bretonnes', 'sont garnies de jambon et de fromage.', 'L\'adjectif parle de « ces galettes », féminin pluriel : « breton » double son n, bretonnes.'),
    // Palier 4 : saisie, pièges mélangés
    XV('a12-cui-401', 4, T, 'Les fraises que tu', 'cueillir', 'cueilles', 'sont très parfumées.', 'Qui est-ce qui cueille ? « tu », et non « les fraises » : avec « tu », le verbe au présent prend -es, tu cueilles.'),
    XH('a12-cui-402', 4, T, 'Ces tartes, le pâtissier les a', 'décorer', 'décorées', 'avec des amandes.', 'Il a décoré quoi ? « les », qui remplace « ces tartes », placé avant « avoir » : accord au féminin pluriel.'),
    XR('a12-cui-403', 4, T, 'Les deux sœurs se sont', 'offrir', 'offert', 'des pains au chocolat.', 'Elles ont offert quoi ? « des pains au chocolat », placés après le verbe : le participe ne s\'accorde pas.'),
    XE('a12-cui-404', 4, T, 'Léo et sa sœur sont', 'rentrer', 'rentrés', 'du marché avec des paniers pleins.', 'Le sujet réunit un garçon et une fille : avec « être », le participe se met au masculin pluriel, rentrés.'),
    XA('a12-cui-405', 4, T, 'Le melon et la pêche sont bien', 'sucré', 'sucrés', '.', 'L\'adjectif parle d\'un nom masculin et d\'un nom féminin : il se met au masculin pluriel, sucrés.'),
    XN('a12-cui-406', 4, T, 'Ce marché accueille', '1200', 'mille deux cents', 'visiteurs chaque dimanche.', '« Mille » ne prend jamais de s ; « cent » est multiplié par deux et termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),
    XM('a12-cui-407', 4, T, 'Ma petite sœur est', 'tout', 'tout', 'émue devant son premier gâteau réussi.', '« Émue » est féminin, mais il commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    XW('a12-cui-408', 4, T, 'Le poissonnier conseille deux', 'court-bouillon', 'courts-bouillons', 'différents pour cuire le saumon.', 'Ici, « court » n\'est pas un verbe mais un adjectif (un bouillon court, peu abondant) : les deux morceaux prennent un s.'),
    XC('a12-cui-409', 4, T, 'Sur la table du goûter', 'trôner', 'trônent', 'un gâteau et une grande tarte aux prunes.', 'Qui est-ce qui trône ? « un gâteau et une grande tarte », deux sujets placés après : le verbe prend -ent.'),
    XK('a12-cui-410', 4, T, 'Ma tante a acheté des nappes', 'jaune citron', 'jaune citron', 'pour le pique-nique.', '« Jaune citron » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des nappes ».')
  ]);
})();
