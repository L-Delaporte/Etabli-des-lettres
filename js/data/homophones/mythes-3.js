/** Thème mythes : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mythes';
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
    SS('h9-myt-101', 1, T, 'Le cheval Pégase vole', 'sans', 'effort au-dessus des nuages.', 'Le contraire serait « avec effort » : le mot veut dire « pas de ». Pégase vole facilement, on écrit « sans ».'),
    SS('h9-myt-102', 1, T, 'Le dieu Thor ne part jamais', 'sans', 'son marteau Mjöllnir.', 'Le contraire est « avec son marteau » : Thor emporte toujours Mjöllnir. Le mot veut dire « pas de », donc « sans ».'),
    SS('h9-myt-103', 1, T, 'Le dieu égyptien Bès danse', 'sans', 'arrêt pour faire rire les enfants.', '« Sans arrêt » veut dire « tout le temps », le contraire de « avec des pauses ». On écrit donc « sans ».'),
    SS('h9-myt-104', 1, T, 'Son message livré, Hermès', 's\'en', 'va vers l\'Olympe.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller », donc « s\'en ».'),
    SS('h9-myt-105', 1, T, 'Thor adore son marteau et il', 's\'en', 'sert pour faire gronder le tonnerre.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir », donc « s\'en ».'),
    SS('h9-myt-106', 1, T, 'La déesse Mnémosyne garde chaque souvenir et elle', 's\'en', 'souvient toujours.', 'Avec « je », on dirait « je m\'en souviens » : c\'est le verbe « se souvenir », on écrit « s\'en ».'),
    SS('h9-myt-107', 1, T, 'Dans le jardin des Hespérides, on', 'sent', 'le doux parfum des pommes d\'or.', 'On peut dire « on sentait le parfum » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-myt-108', 1, T, 'Devant sa forge, Héphaïstos', 'sent', 'la chaleur du feu sur ses mains.', 'On peut dire « Héphaïstos sentait la chaleur » : c\'est le verbe sentir, on écrit « sent ».'),
    SS('h9-myt-109', 1, T, 'Le poète Homère appelait Thèbes, en Égypte, la ville aux', 'cent', 'portes.', 'Il s\'agit du nombre 100 : la ville aux 100 portes. Ce n\'est ni « sans » ni un verbe, on écrit « cent ».'),
    SS('h9-myt-110', 1, T, 'Sur la queue du paon, la déesse Héra a placé', 'cent', 'yeux brillants.', 'C\'est le nombre 100 : Héra a posé 100 yeux sur les plumes du paon. On écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-myt-201', 2, T, 'Le dieu Poséidon habite', 'dans', 'un palais au fond de la mer.', 'Le mot indique un lieu : le palais est au fond de la mer. On ne peut pas dire « de cela », c\'est « dans ».'),
    DD('h9-myt-202', 2, T, 'Les deux corbeaux d\'Odin volent', 'dans', 'le ciel du matin au soir.', 'On parle du lieu où volent les corbeaux, le ciel. « De cela le ciel » ne veut rien dire : on écrit « dans ».'),
    DD('h9-myt-203', 2, T, '', 'Dans', 'les temples égyptiens, on gravait les noms des dieux en hiéroglyphes.', 'Le mot indique un lieu : à l\'intérieur des temples. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-myt-204', 2, T, 'Les neuf Muses chantent', 'dans', 'les bois du mont Hélicon.', 'On parle du lieu où chantent les Muses, les bois. Le mot est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-myt-205', 2, T, 'L\'ambroisie est si bonne que les dieux ont toujours envie', 'd\'en', 'manger.', 'On peut dire « envie de manger de cela » : c\'est « de » + « en », suivi du verbe « manger ». On écrit « d\'en ».'),
    DD('h9-myt-206', 2, T, 'Grâce au fil d\'Ariane, Thésée entre dans le labyrinthe et il est sûr', 'd\'en', 'sortir.', 'On peut dire « sûr de sortir de cela », du labyrinthe : c\'est « de » + « en », devant le verbe « sortir ».'),
    DD('h9-myt-207', 2, T, 'Les pommes d\'or des Hespérides sont si belles qu\'Héraclès rêve', 'd\'en', 'cueillir une.', 'On peut dire « rêve de cueillir une de ces pommes » : c\'est « de » + « en », avant un verbe. On écrit « d\'en ».'),
    DD('h9-myt-208', 2, T, 'Les trois Grées se partagent un seul œil et une seule', 'dent', '.', '« Dent » est ici un nom : une dent, comme une dent de lait. Ce n\'est ni un lieu ni « de cela ».'),
    DD('h9-myt-209', 2, T, 'Au Moyen Âge, on vendait la longue', 'dent', 'du narval comme une corne de licorne.', 'Le narval a une très longue dent : c\'est un nom, « une dent ». On écrit « dent », ni « dans » ni « d\'en ».'),
    DD('h9-myt-210', 2, T, 'Le dieu Hâpy vit', 'dans', 'une grotte, près des sources du Nil.', 'Le mot indique un lieu : à l\'intérieur d\'une grotte. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-myt-301', 3, T, 'La chouette d\'Athéna vole la nuit', 'sans', 'faire de bruit.', 'Le contraire serait « en faisant du bruit » : le mot veut dire « pas de ». Avec « je », « m\'en » ne va pas : « sans ».'),
    SS('h9-myt-302', 3, T, 'Le phénix déploie ses ailes de feu et il', 's\'en', 'va vers le soleil.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller », donc « s\'en ».'),
    SS('h9-myt-303', 3, T, 'Au printemps, Perséphone se', 'sent', 'heureuse de retrouver sa mère.', 'On peut dire « elle se sentait heureuse » : c\'est le verbe « se sentir », donc « sent ».'),
    SS('h9-myt-304', 3, T, 'Selon le poète Hésiode, Briarée, Cottos et Gyès ont chacun', 'cent', 'bras.', 'Il s\'agit du nombre 100 : chacun de ces géants a 100 bras. On écrit « cent », comme le nombre.'),
    SS('h9-myt-305', 3, T, '', 'Sans', 'ses sandales ailées, Hermès ne pourrait pas voler si vite.', 'Le contraire est « avec ses sandales » : le mot veut dire « s\'il n\'avait pas ». On écrit « sans ».'),
    DD('h9-myt-306', 3, T, 'L\'écureuil Ratatosk court', 'dans', 'les branches du frêne Yggdrasil.', 'Le mot indique un lieu : l\'écureuil court au milieu des branches. Il est suivi d\'un nom : c\'est « dans ».'),
    DD('h9-myt-307', 3, T, 'Les Muses connaissent mille chansons et ne se lassent jamais', 'd\'en', 'chanter.', 'On peut dire « de chanter de ces chansons » : c\'est « de » + « en », suivi du verbe « chanter ». On écrit « d\'en ».'),
    DD('h9-myt-308', 3, T, 'La corne torsadée de la licorne ressemble beaucoup à la', 'dent', 'du narval.', 'Le narval a une longue dent en spirale : c\'est un nom, « une dent ». Ce n\'est ni un lieu ni « de cela ».'),
    DD('h9-myt-309', 3, T, '', 'Dans', 'son atelier, Héphaïstos fabrique des bijoux pour les déesses.', 'Le mot indique un lieu : à l\'intérieur de l\'atelier. Il est suivi d\'un nom, pas d\'un verbe : c\'est « dans ».'),
    DD('h9-myt-310', 3, T, 'La jeune Hébé verse le nectar aux dieux, qui sont ravis', 'd\'en', 'boire une coupe.', 'On peut dire « ravis de boire de cela », du nectar : c\'est « de » + « en », devant le verbe « boire ».'),

    // Palier 4 : pièges
    SS('h9-myt-401', 4, T, 'Le messager Hermès', 's\'en', 'va sans bruit sur ses sandales ailées.', 'Avec « je », on dirait « je m\'en vais » : c\'est « s\'en ». Plus loin, « sans bruit » est le contraire de « avec du bruit ».'),
    SS('h9-myt-402', 4, T, 'Freyja s\'en va sur son char tiré par des chats, mais jamais', 'sans', 'son collier.', '« S\'en va » vient de « s\'en aller ». Ici, le contraire est « avec son collier » : on écrit « sans ».'),
    DD('h9-myt-403', 4, T, '', 'Dans', 'la grande salle d\'Asgard, les dieux racontent des histoires et rient sans arrêt.', 'Le mot indique un lieu, à l\'intérieur de la salle : « dans ». Plus loin, « sans arrêt » veut dire « tout le temps ».'),
    DD('h9-myt-404', 4, T, 'Les pommes d\'Idunn sont rangées dans un coffret, et les dieux sont contents', 'd\'en', 'croquer.', '« Dans un coffret » indique un lieu. Ici, on peut dire « contents de croquer de ces pommes » : c\'est « d\'en ».'),
    SS('h9-myt-405', 4, T, 'Avec son manteau de plumes de faucon, Freyja vole sans peine et se', 'sent', 'légère.', '« Sans peine » veut dire « pas de peine ». Ici, on dirait « elle se sentait légère » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-myt-406', 4, T, 'Argos veillait sans dormir tout à fait : ce géant avait', 'cent', 'yeux !', '« Sans dormir » veut dire « pas de sommeil ». Ici, c\'est le nombre 100 : le géant avait 100 yeux. On écrit « cent ».'),
    DD('h9-myt-407', 4, T, 'Dans les légendes, quand le petit Freyr a eu sa première', 'dent', ', les dieux lui ont offert Alfheim.', '« Dans les légendes » indique un lieu. Ici, c\'est un nom : sa première dent, comme une dent de lait.'),
    DD('h9-myt-408', 4, T, 'Le mont Cyllène ? Hermès est toujours heureux', 'd\'en', 'parler, car il est né dans une de ses grottes.', 'On peut dire « heureux de parler de cela », du mont : c\'est « d\'en ». Plus loin, « dans une grotte » indique un lieu.'),
    SS('h9-myt-409', 4, T, 'Le chat de la déesse Bastet sent l\'odeur du poisson et il', 's\'en', 'approche à pas de velours.', '« Sent » vient du verbe sentir. Ici, avec « je », on dirait « je m\'en approche » : c\'est « s\'en ».'),
    DD('h9-myt-410', 4, T, 'Les Nornes, qui arrosent chaque jour le frêne Yggdrasil, vivent', 'dans', 'une salle près du puits d\'Urd.', 'Le mot est loin des « Nornes », mais il indique un lieu : à l\'intérieur d\'une salle. On écrit « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-myt-101', 1, T, 'Je colle', 'mes', 'images de Pégase et de la licorne dans mon cahier.', '« Mes » veut dire « les miennes » : au singulier, on dirait « mon image », comme « mon cahier ». On écrit « mes ».'),
    MM('h10-myt-102', 1, T, 'Pour le spectacle, je dessine', 'mes', 'propres hiéroglyphes sur un papyrus.', 'Ce sont les miens : au singulier, on dirait « mon propre hiéroglyphe ». Devant un nom pluriel, on écrit « mes ».'),
    MM('h10-myt-103', 1, T, 'Thor est très fort,', 'mais', 'il aime aussi les grands festins.', 'On peut dire « Thor est très fort, pourtant il aime aussi les festins » : on écrit « mais ».'),
    MM('h10-myt-104', 1, T, 'Pégase ressemble à un cheval,', 'mais', 'il a de grandes ailes blanches.', 'On peut dire « pourtant il a de grandes ailes » : le mot oppose deux idées. On écrit « mais ».'),
    MM('h10-myt-105', 1, T, 'Les Égyptiens vivaient près du désert,', 'mais', 'le Nil leur offrait une terre fertile.', 'On peut dire « pourtant le Nil leur offrait une terre fertile » : ça marche, c\'est donc « mais ».'),
    MM('h10-myt-106', 1, T, 'Pour voyager, Hermès', 'met', 'son casque ailé et ses sandales.', 'On peut dire « Hermès mettait son casque » : c\'est le verbe mettre avec « il », donc « met ».'),
    MM('h10-myt-107', 1, T, 'La jeune déesse Hébé', 'met', 'du nectar dans la coupe de chaque dieu.', 'On peut dire « Hébé mettait du nectar » : c\'est le verbe mettre avec « elle », on écrit « met ».'),
    MM('h10-myt-108', 1, T, 'Pour jouer Athéna au théâtre, je', 'mets', 'un casque et je prends une chouette en peluche.', 'On peut dire « je mettais un casque » : c\'est le verbe mettre avec « je », donc « mets ».'),
    MM('h10-myt-109', 1, T, 'L\'ambroisie est le', 'mets', 'préféré des dieux de l\'Olympe.', 'Ici, « mets » est un nom : un plat. L\'ambroisie est la nourriture des dieux. On écrit « mets », avec un s.'),
    MM('h10-myt-110', 1, T, 'Tu', 'mets', 'une plume de faucon sur ton dessin du dieu Horus.', 'On peut dire « tu mettais une plume » : c\'est le verbe mettre avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-myt-201', 2, T, 'Le mont Olympe se trouve', 'près', 'de la mer, en Grèce.', 'On ne peut pas dire « prête de la mer » : le mot veut dire « pas loin » et il est suivi de « de ». C\'est « près ».'),
    PR('h10-myt-202', 2, T, 'Les Égyptiens construisaient leurs villages', 'près', 'du Nil.', 'Les villages ne sont pas loin du Nil : on ne peut pas dire « prêts du Nil ». Avec « de », on écrit « près ».'),
    PR('h10-myt-203', 2, T, 'La chouette d\'Athéna se pose', 'près', 'de la déesse.', 'La chouette est tout proche : « prête de la déesse » n\'a pas de sens. Le mot est suivi de « de », donc « près ».'),
    PR('h10-myt-204', 2, T, 'Le char de Thor est', 'prêt', ': ses deux chèvres l\'attendent.', 'Au féminin, on dirait « la barque est prête » : le char est préparé. On écrit « prêt ».'),
    PR('h10-myt-205', 2, T, 'Hermès est toujours', 'prêt', 'à porter un message.', 'Hermès est préparé : une déesse serait « prête à porter un message ». Le mot est suivi de « à », donc « prêt ».'),
    PR('h10-myt-206', 2, T, 'La barque du dieu Râ est', 'prête', 'pour son voyage dans le ciel.', '« Barque » est un nom féminin : la barque est préparée. On écrit « prête », avec un e.'),
    PR('h10-myt-207', 2, T, 'Iris, la messagère des dieux, est', 'prête', 'à glisser sur l\'arc-en-ciel.', 'Iris est préparée, et c\'est une déesse : au féminin, on écrit « prête à glisser », avec un e.'),
    PR('h10-myt-208', 2, T, 'Les nains sont', 'prêts', 'à forger un trésor pour les dieux.', 'Les nains sont préparés : au singulier, on dirait « prêt ». Ici, c\'est masculin pluriel, donc « prêts ».'),
    PR('h10-myt-209', 2, T, 'Les dieux de l\'Olympe sont', 'prêts', 'pour le grand festin.', 'Les dieux sont préparés : c\'est masculin pluriel. On écrit « prêts », avec un s.'),
    PR('h10-myt-210', 2, T, 'Selon les Vikings, le pont Bifröst commence', 'près', 'de la maison du dieu Heimdall.', 'Le pont commence tout proche de la maison : « prêt de la maison » n\'a pas de sens. Avec « de », c\'est « près ».'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-myt-301', 3, T, 'Le centaure Chiron a le corps d\'un cheval,', 'mais', 'il est très savant.', 'On peut dire « pourtant il est très savant » : le mot oppose deux idées. On écrit « mais ».'),
    MM('h10-myt-302', 3, T, 'Ce soir, je raconte à', 'mes', 'parents l\'histoire de Thor et de son marteau.', 'Ce sont les miens : au singulier, on dirait « mon parent ». Devant un nom pluriel, on écrit « mes ».'),
    MM('h10-myt-303', 3, T, 'La déesse Isis', 'met', 'son fils Horus à l\'abri dans les roseaux.', 'On peut dire « Isis mettait son fils à l\'abri » : c\'est le verbe mettre avec « elle », donc « met ».'),
    MM('h10-myt-304', 3, T, 'Quand je joue au dieu Thor, je', 'mets', 'une cape rouge et je prends un marteau en carton.', 'On peut dire « je mettais une cape » : c\'est le verbe mettre avec « je », on écrit « mets ».'),
    MM('h10-myt-305', 3, T, 'Les dieux grecs vivent sur l\'Olympe,', 'mais', 'ils visitent souvent la Terre.', 'On peut dire « pourtant ils visitent souvent la Terre » : ça marche, on écrit donc « mais ».'),
    PR('h10-myt-306', 3, T, 'Le chat sacré de la déesse Bastet dort', 'près', 'du feu.', 'Le chat dort tout proche du feu : « prêt du feu » n\'a pas de sens. Le mot est suivi de « du », donc « près ».'),
    PR('h10-myt-307', 3, T, 'Après son long voyage, Ulysse est enfin', 'prêt', 'à rentrer chez lui, à Ithaque.', 'Ulysse est préparé : une héroïne serait « prête à rentrer ». Le mot est suivi de « à », donc « prêt ».'),
    PR('h10-myt-308', 3, T, 'La sage déesse Athéna est', 'prête', 'à aider les héros.', 'Athéna est préparée, et c\'est une déesse : au féminin, on écrit « prête », avec un e.'),
    PR('h10-myt-309', 3, T, 'Sur leur navire Argo, les Argonautes sont', 'prêts', 'à partir avec Jason.', 'Les Argonautes sont préparés : c\'est masculin pluriel. On écrit « prêts », avec un s.'),
    PR('h10-myt-310', 3, T, 'Les nymphes des eaux vivent', 'près', 'des sources et des rivières.', 'Les nymphes vivent tout proche des sources : « prêtes des sources » n\'a pas de sens. C\'est « près ».'),

    // Palier 4 : pièges
    MM('h10-myt-401', 4, T, 'Je mets', 'mes', 'sandales, mais elles n\'ont pas d\'ailes comme celles d\'Hermès !', '« Je mets » vient de mettre, et « mais » veut dire « pourtant ». Ici, ce sont les miennes : « mes ».'),
    MM('h10-myt-402', 4, T, 'Hermès met ses sandales,', 'mais', 'il oublie son casque ailé.', '« Met » vient du verbe mettre. Ici, on peut dire « pourtant il oublie son casque » : on écrit « mais ».'),
    PR('h10-myt-403', 4, T, 'Prêt à partir, Hermès attend', 'près', 'de la porte de l\'Olympe.', '« Prêt à partir » veut dire préparé. Ici, on ne peut pas dire « prête de la porte » : c\'est « près de », pas loin.'),
    PR('h10-myt-404', 4, T, 'Assise près de son métier à tisser, Athéna est', 'prête', 'à créer une belle étoffe.', '« Près de son métier » veut dire pas loin. Ici, Athéna est préparée : au féminin, c\'est « prête ».'),
    MM('h10-myt-405', 4, T, 'Le dieu Héphaïstos, qui travaille près de son feu chaque jour,', 'met', 'un bijou dans un coffret d\'or.', 'Le mot est loin d\'« Héphaïstos », mais on peut dire « il mettait un bijou » : c\'est le verbe mettre, donc « met ».'),
    PR('h10-myt-406', 4, T, 'Mes amis et moi, nous sommes', 'prêts', 'pour la pièce sur Pégase.', '« Mes » veut dire « les miens ». Ici, nous sommes préparés, et le groupe est au pluriel : on écrit « prêts ».'),
    MM('h10-myt-407', 4, T, 'Je mets ma cape de Thor,', 'mais', 'mon marteau est resté à la maison.', '« Je mets » vient de mettre. Ici, on peut dire « pourtant mon marteau est resté » : on écrit « mais ».'),
    PR('h10-myt-408', 4, T, 'Le dieu Horus, que les Égyptiens dessinent avec une tête de faucon, vole', 'près', 'du soleil.', 'Le mot est loin d\'« Horus », mais il veut dire « pas loin » et il est suivi de « du ». On écrit « près ».'),
    MM('h10-myt-409', 4, T, 'Mais oui, je', 'mets', 'mes ailes en papier pour jouer Pégase !', '« Mais » et « mes » sont déjà là. Ici, on dirait « je mettais » : c\'est le verbe mettre avec « je », donc « mets ».'),
    PR('h10-myt-410', 4, T, 'Ses deux chats sont tout près : Freyja est', 'prête', 'à partir sur son char.', '« Tout près » veut dire pas loin. Ici, Freyja est préparée : au féminin, on écrit « prête ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-myt-101', 1, T, '', 'Quoique', 'Pégase soit un cheval, il vole plus haut que les oiseaux.', 'On peut dire « bien que Pégase soit un cheval » : ça marche, on écrit « quoique » en un seul mot.'),
    QO('h11-myt-102', 1, T, 'Le dieu Bès protège les enfants avec force,', 'quoique', 'sa taille soit petite.', 'On peut dire « bien que sa taille soit petite » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-myt-103', 1, T, 'La licorne est très forte,', 'quoique', 'son allure soit douce et gracieuse.', 'On peut dire « bien que son allure soit douce » : ça marche, c\'est donc « quoique » en un seul mot.'),
    QO('h11-myt-104', 1, T, 'Le phénix est un oiseau très rare,', 'quoique', 'son nom soit connu partout.', 'On peut dire « bien que son nom soit connu partout » : ça marche, on écrit « quoique » en un mot.'),
    QO('h11-myt-105', 1, T, '', 'Quoique', 'Thot soit le dieu des scribes, il veille aussi sur la Lune.', 'On peut dire « bien que Thot soit le dieu des scribes » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-myt-106', 1, T, '', 'Quoi que', 'fasse le petit Hermès, il trouve toujours une idée amusante.', 'On ne peut pas dire « bien que fasse Hermès » : on veut dire « peu importe ce qu\'il fait ». En deux mots.'),
    QO('h11-myt-107', 1, T, 'Les Muses chantent avec joie,', 'quoi que', 'leur propose Apollon.', '« Bien que leur propose Apollon » ne veut rien dire : on veut dire « peu importe ce qu\'il propose ». En deux mots.'),
    QO('h11-myt-108', 1, T, 'Si tu as besoin de', 'quoi que', 'ce soit, demande au centaure Chiron.', '« Quoi que ce soit » veut dire « n\'importe quoi » : on ne peut pas dire « bien que ce soit ». En deux mots.'),
    QO('h11-myt-109', 1, T, '', 'Quoi que', 'dise le dieu Thot, les scribes l\'écrivent avec soin.', 'On ne peut pas dire « bien que dise Thot » : on veut dire « peu importe ce qu\'il dit ». On écrit « quoi que ».'),
    QO('h11-myt-110', 1, T, 'Hermès trouve toujours une solution,', 'quoi que', 'Zeus lui demande.', '« Bien que Zeus lui demande » n\'a pas de sens ici : on veut dire « peu importe ce qu\'il demande ». En deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-myt-201', 2, T, 'Le dieu Thot écrit', 'quelques', 'mots sur son rouleau de papyrus.', '« Mots » est au pluriel : le mot veut dire « un petit nombre de mots ». On écrit « quelques », avec un s.'),
    QL('h11-myt-202', 2, T, 'En', 'quelques', 'secondes, Hermès traverse toute la Grèce.', '« Secondes » est au pluriel : le mot veut dire « un petit nombre de secondes ». On écrit « quelques ».'),
    QL('h11-myt-203', 2, T, 'La licorne se cache', 'quelque', 'part dans la forêt.', '« Quelque part » veut dire « dans un endroit » : il n\'y a ni pluriel ni verbe « être ». On écrit « quelque ».'),
    QL('h11-myt-204', 2, T, 'Les nains préparent', 'quelque', 'chose de merveilleux pour Thor.', 'Dans « quelque chose », « quelque » s\'écrit en un mot, sans s : il n\'y a ni pluriel ni verbe « être » après.'),
    QL('h11-myt-205', 2, T, 'Ulysse est resté', 'quelque', 'temps chez la magicienne Circé.', '« Quelque temps » veut dire « un certain temps » : le nom est au singulier et sans verbe « être ». En un mot.'),
    QL('h11-myt-206', 2, T, '', 'Quel que', 'soit le temps, Hélios conduit son char dans le ciel.', 'Devant « soit », on écrit en deux mots. « Le temps » est masculin singulier : on écrit « quel que ».'),
    QL('h11-myt-207', 2, T, 'Hermès livre toujours ses messages,', 'quel que', 'soit le chemin.', 'Devant « soit », on écrit en deux mots et on accorde. « Le chemin » est masculin singulier : « quel que ».'),
    QL('h11-myt-208', 2, T, '', 'Quelle que', 'soit la saison, le frêne Yggdrasil reste vert.', 'Devant « soit », on écrit en deux mots. « La saison » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-myt-209', 2, T, 'Athéna aide les héros,', 'quelle que', 'soit leur quête.', '« Quête » est féminin singulier : devant « soit », on écrit « quelle que », en deux mots.'),
    QL('h11-myt-210', 2, T, 'Le dieu Pan joue', 'quelques', 'notes sur sa flûte.', '« Notes » est au pluriel : le mot veut dire « un petit nombre de notes ». On écrit « quelques », avec un s.'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QO('h11-myt-301', 3, T, '', 'Quoique', 'Hermès soit très occupé, il prend le temps de jouer de la lyre.', 'On peut dire « bien qu\'Hermès soit très occupé » : ça marche, on écrit « quoique » en un seul mot.'),
    QO('h11-myt-302', 3, T, '', 'Quoi que', 'tu fasses, le dieu Bès veillera sur ta maison.', 'On ne peut pas dire « bien que tu fasses » seul : on veut dire « peu importe ce que tu fais ». En deux mots.'),
    QO('h11-myt-303', 3, T, 'Le centaure Chiron est très sage,', 'quoique', 'son corps soit à moitié celui d\'un cheval.', 'On peut dire « bien que son corps soit à moitié cheval » : le test marche, c\'est « quoique » en un mot.'),
    QO('h11-myt-304', 3, T, 'Les nains forgent des merveilles,', 'quoi que', 'leur commandent les dieux.', '« Bien que leur commandent les dieux » ne veut rien dire : on veut dire « peu importe ce qu\'ils commandent ».'),
    QO('h11-myt-305', 3, T, 'Pégase est très doux,', 'quoique', 'son galop soit puissant.', 'On peut dire « bien que son galop soit puissant » : ça marche, on écrit « quoique » en un seul mot.'),
    QL('h11-myt-306', 3, T, 'Hermès a', 'quelque', 'chose d\'important à dire à Zeus.', '« Quelque chose » s\'écrit sans s : le nom « chose » est au singulier et il n\'y a pas de verbe « être » après.'),
    QL('h11-myt-307', 3, T, 'Sur ce vase grec, on voit', 'quelques', 'Muses qui jouent de la lyre.', '« Muses » est au pluriel : le mot veut dire « un petit nombre de Muses ». On écrit « quelques », avec un s.'),
    QL('h11-myt-308', 3, T, 'Selon la légende, le phénix renaît toujours,', 'quel que', 'soit le siècle.', 'Devant « soit », on écrit en deux mots. « Le siècle » est masculin singulier : on écrit « quel que ».'),
    QL('h11-myt-309', 3, T, '', 'Quelle que', 'soit la question, le dieu Thot connaît la réponse.', 'Devant « soit », on écrit en deux mots. « La question » est féminin singulier : on écrit « quelle que ».'),
    QL('h11-myt-310', 3, T, 'La déesse Idunn offre', 'quelques', 'pommes aux dieux pour qu\'ils restent jeunes.', '« Pommes » est au pluriel : le mot veut dire « un petit nombre de pommes ». On écrit « quelques ».'),

    // Palier 4 : pièges
    QO('h11-myt-401', 4, T, 'Quoique Thor soit fort, il écoute Odin,', 'quoi que', 'celui-ci lui demande.', '« Quoique Thor soit fort » veut dire « bien que ». Ici, on veut dire « peu importe ce qu\'il demande » : en deux mots.'),
    QL('h11-myt-402', 4, T, 'Quel que soit le vent, Pégase vole', 'quelques', 'heures sans se poser.', '« Quel que soit » est en deux mots devant « soit ». Ici, « heures » est au pluriel : on écrit « quelques ».'),
    QO('h11-myt-403', 4, T, 'Hâpy apporte quelque chose de précieux à l\'Égypte,', 'quoique', 'personne ne le voie jamais.', 'Dans « quelque chose », « quelque » est en un mot. Ici, on peut dire « bien que personne ne le voie » : c\'est « quoique ».'),
    QL('h11-myt-404', 4, T, 'Quoique le voyage soit long, Ulysse garde espoir,', 'quelle que', 'soit la distance.', '« Quoique » veut dire « bien que ». Ici, « la distance » est féminin singulier, devant « soit » : « quelle que ».'),
    QO('h11-myt-405', 4, T, 'Le dieu Râ éclaire la Terre,', 'quoique', 'quelques nuages cachent parfois le soleil.', 'On peut dire « bien que quelques nuages cachent le soleil » : c\'est « quoique ». « Quelques » va avec « nuages ».'),
    QL('h11-myt-406', 4, T, 'Avec quelques étoiles sur le corps, Nout couvre le ciel,', 'quel que', 'soit le moment de la nuit.', '« Quelques étoiles » est au pluriel. Ici, devant « soit », « le moment » est masculin singulier : « quel que ».'),
    QO('h11-myt-407', 4, T, 'Les nains, qui forgent de vrais trésors, réussissent toujours,', 'quoi que', 'Thor leur demande.', 'Le mot est loin des « nains » : on veut dire « peu importe ce que Thor demande ». En deux mots, « quoi que ».'),
    QL('h11-myt-408', 4, T, 'Quel que soit son chemin, Hermès rapporte toujours', 'quelque', 'chose de beau de ses voyages.', '« Quel que soit » est en deux mots devant « soit ». Ici, dans « quelque chose », « quelque » s\'écrit en un mot, sans s.'),
    QO('h11-myt-409', 4, T, '', 'Quoique', 'le phénix vive très longtemps, on n\'en voit jamais plus d\'un à la fois.', 'On peut dire « bien que le phénix vive très longtemps » : ça marche, on écrit « quoique » en un seul mot.'),
    QL('h11-myt-410', 4, T, 'Les nymphes, qui gardent les sources et les bois, offrent', 'quelques', 'fleurs aux voyageurs.', 'Le mot est loin des « nymphes », mais il va avec « fleurs », au pluriel : un petit nombre de fleurs, « quelques ».')
  ]);

  LettresBank.add('homo-12', [
    // Palier 1 : saisie, phrases simples
    XA('h12-myt-101', 1, T, 'Hermès porte un message', 'à', 'Zeus.', 'On ne peut pas dire « un message avait Zeus » : c\'est la petite préposition « à », avec un accent.'),
    XE('h12-myt-102', 1, T, 'La chouette', 'est', 'l\'oiseau de la déesse Athéna.', 'On peut dire « la chouette était l\'oiseau d\'Athéna » : c\'est le verbe être, donc « est ».'),
    XS('h12-myt-103', 1, T, 'Thor et Odin', 'sont', 'des dieux nordiques.', 'On peut dire « Thor et Odin étaient des dieux nordiques » : c\'est le verbe être, donc « sont ».'),
    XO('h12-myt-104', 1, T, 'Les Égyptiens', 'ont', 'construit de grands temples pour leurs dieux.', 'On peut dire « les Égyptiens avaient construit » : c\'est le verbe avoir, donc « ont ».'),
    XU('h12-myt-105', 1, T, 'Le mont Olympe est l\'endroit', 'où', 'vivent les dieux grecs.', '« Ou bien vivent les dieux » ne veut rien dire : le mot indique un lieu. On écrit « où », avec un accent.'),
    XC('h12-myt-106', 1, T, 'Le chat de la déesse Bastet', 'se', 'lave avec sa patte.', 'Avec « je », on dirait « je me lave » : c\'est le verbe « se laver », donc « se ».'),
    XR('h12-myt-107', 1, T, 'Les Muses accordent', 'leurs', 'lyres avant de chanter.', 'Le nom « lyres » est au pluriel, et le mot est devant un nom, pas un verbe : on écrit « leurs », avec un s.'),
    XPP('h12-myt-108', 1, T, 'Le dieu Horus', 'peut', 'voler comme un faucon.', 'On peut dire « Horus pouvait voler » : c\'est le verbe pouvoir, donc « peut ».'),
    XL('h12-myt-109', 1, T, 'Le cheval Pégase est', 'là', ', tout en haut du ciel !', 'Le mot indique un lieu : on pourrait dire « Pégase est ici, en haut du ciel ». On écrit « là », avec un accent.'),
    XTT('h12-myt-110', 1, T, 'Les nymphes connaissent', 'toutes', 'les plantes de la forêt.', '« Les plantes » est un nom féminin pluriel : on écrit « toutes les plantes », avec -es.'),

    // Palier 2 : saisie, cartes plus récentes
    XCE('h12-myt-201', 2, T, '', 'C\'est', 'Thot qui a inventé l\'écriture, selon les Égyptiens.', 'On peut dire « cela est Thot qui a inventé l\'écriture » : on présente le dieu, donc « c\'est ».'),
    XPT('h12-myt-202', 2, T, 'La déesse Freyja est', 'plutôt', 'douce et rêveuse.', 'Cela veut dire « assez douce » : « Freyja est plus tard douce » n\'a pas de sens. On écrit « plutôt », en un mot.'),
    XQQ('h12-myt-203', 2, T, 'Chaque année, le Nil déborde', 'quand', 'arrive l\'été.', 'On peut dire « lorsque arrive l\'été » : on parle du moment, donc « quand ».'),
    XQE('h12-myt-204', 2, T, '', 'Quelle', 'belle lumière dans le palais d\'Hélios !', 'On s\'exclame sur « lumière », un nom féminin singulier : « qu\'il lumière » n\'a pas de sens. On écrit « quelle ».'),
    XNY('h12-myt-205', 2, T, 'Le jardin des dieux est secret : personne', 'n\'y', 'entre sans permission.', 'On peut dire « personne n\'entre là » : c\'est « ne » + « y », donc « n\'y ».'),
    XSS('h12-myt-206', 2, T, 'La licorne court', 'sans', 'bruit dans la forêt.', 'Le contraire serait « avec du bruit » : le mot veut dire « pas de ». On écrit « sans ».'),
    XDD('h12-myt-207', 2, T, 'Ces histoires d\'Odin sont si belles que j\'ai envie', 'd\'en', 'lire une autre.', 'On peut dire « envie de lire une de ces histoires » : c\'est « de » + « en », devant un verbe. On écrit « d\'en ».'),
    XMM('h12-myt-208', 2, T, 'Hermès est petit,', 'mais', 'il court plus vite que le vent.', 'On peut dire « pourtant il court plus vite que le vent » : ça marche, on écrit « mais ».'),
    XPR('h12-myt-209', 2, T, 'Les chevaux d\'Hélios sont', 'prêts', 'à tirer le char du soleil.', 'Les chevaux sont préparés : c\'est masculin pluriel, suivi de « à ». On écrit « prêts », avec un s.'),
    XA('h12-myt-210', 2, T, 'Dans les légendes, le dieu Thor', 'a', 'une barbe rousse.', 'On peut dire « Thor avait une barbe rousse » : c\'est le verbe avoir, donc « a », sans accent.'),

    // Palier 3 : saisie, toutes les terres
    XQO('h12-myt-301', 3, T, '', 'Quoique', 'le pont Bifröst soit fragile, les dieux le traversent chaque jour.', 'On peut dire « bien que le pont soit fragile » : ça marche, on écrit « quoique » en un seul mot.'),
    XQL('h12-myt-302', 3, T, 'Depuis son trône, Odin voit tout,', 'quel que', 'soit le monde.', 'Devant « soit », on écrit en deux mots. « Le monde » est masculin singulier : on écrit « quel que ».'),
    XCS('h12-myt-303', 3, T, 'Freyja caresse', 'ses', 'propres chats, ceux qui tirent son char.', 'On dirait « son propre chat », comme « son char » : les chats sont à Freyja, ce sont les siens. On écrit « ses ».'),
    XE('h12-myt-304', 3, T, 'Isis', 'et', 'Osiris sont les parents du dieu Horus.', 'On ne peut pas dire « Isis était Osiris » : le mot relie deux noms. On écrit « et ».'),
    XO('h12-myt-305', 3, T, 'Dans l\'Égypte ancienne,', 'on', 'écrivait sur des feuilles de papyrus.', 'On peut dire « il écrivait » : c\'est le pronom « on ». « Avaient écrivait » n\'a pas de sens.'),
    XR('h12-myt-306', 3, T, 'Les dieux aiment Idunn, car elle', 'leur', 'offre des pommes de jeunesse.', 'Devant le verbe « offre », on peut dire « elle lui offre » : ici, « leur » ne prend jamais de s.'),
    XL('h12-myt-307', 3, T, 'Le feu ? Prométhée', 'l\'a', 'offert aux humains.', 'On peut dire « Prométhée l\'avait offert » : c\'est « l\' » + le verbe avoir, donc « l\'a ».'),
    XCE('h12-myt-308', 3, T, 'Selon les Grecs, le phénix', 's\'est', 'posé sur le temple du Soleil, en Égypte.', 'Avec « je », on dirait « je me suis posé » : c\'est le verbe « se poser », donc « s\'est ».'),
    XTT('h12-myt-309', 3, T, 'Le dieu Odin connaît', 'tous', 'les secrets des runes.', '« Les secrets » est un nom masculin pluriel : on écrit « tous les secrets », avec un s.'),
    XSS('h12-myt-310', 3, T, 'Ce collier d\'or plaît à Freyja, et elle', 's\'en', 'pare pour la fête.', 'Avec « je », on dirait « je m\'en pare » : c\'est le verbe « se parer », donc « s\'en ».'),

    // Palier 4 : saisie, pièges
    XA('h12-myt-401', 4, T, 'Thor a', 'à', 'traverser la mer pour rendre visite aux géants.', '« Thor a » vient du verbe avoir. Ensuite, « Thor a avait traverser » ne marche pas : c\'est « à ».'),
    XS('h12-myt-402', 4, T, 'Les chèvres de Thor sont attelées à', 'son', 'char.', '« Sont » vient du verbe être. Ici, on peut dire « à mon char » : c\'est le possessif « son ».'),
    XU('h12-myt-403', 4, T, 'Où vit le phénix : en Égypte', 'ou', 'en Arabie ?', '« Où » ouvre la question. Ici, on peut dire « en Égypte ou bien en Arabie » : c\'est « ou », sans accent.'),
    XE('h12-myt-404', 4, T, 'Hermès est rapide et Iris', 'est', 'aussi rapide que lui.', 'Le premier « et » relie deux idées. Ici, on peut dire « Iris était aussi rapide » : c\'est le verbe être, donc « est ».'),
    XQE('h12-myt-405', 4, T, 'Quelle chance pour Perséphone : sa mère est si heureuse', 'qu\'elle', 'fait fleurir la terre.', '« Quelle chance » s\'exclame. Ici, on peut dire « si heureux qu\'il fait fleurir » : c\'est « qu\'elle ».'),
    XQQ('h12-myt-406', 4, T, 'Quand Hélios guide le soleil, Séléné se repose ;', 'quant', 'à Éos, elle ouvre les portes de l\'aube.', '« Quand » veut dire « lorsque ». Ici, le mot est suivi de « à » : « pour ce qui est d\'Éos ». On écrit « quant ».'),
    XPP('h12-myt-407', 4, T, 'Héphaïstos peut forger des merveilles, même avec', 'peu', 'de métal.', '« Peut » vient de pouvoir. Ici, « avec pouvait de métal » n\'a pas de sens : le mot veut dire « pas beaucoup ».'),
    XNY('h12-myt-408', 4, T, 'Le pont Bifröst n\'a', 'ni', 'pierre ni bois : il est fait des couleurs de l\'arc-en-ciel.', 'On écarte deux choses, la pierre et le bois : on ne peut pas ajouter « là ». On écrit « ni ».'),
    XCS('h12-myt-409', 4, T, 'Ses ailes déployées, la déesse Isis contemple', 'ces', 'étoiles-ci au-dessus du Nil.', '« Ses ailes » sont à Isis. Ici, on montre les étoiles-ci : au singulier, « cette étoile-ci ». On écrit « ces ».'),
    XPR('h12-myt-410', 4, T, 'Idunn, qui garde les pommes de jeunesse dans son coffret, est', 'prête', 'à les partager.', 'Le mot est loin d\'« Idunn », mais elle est préparée : au féminin, on écrit « prête », avec un e.')
  ]);
})();
