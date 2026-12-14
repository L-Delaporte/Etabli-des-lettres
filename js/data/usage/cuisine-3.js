/** Thème cuisine : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'cuisine';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const F = LettresBank.form('us-10', 'us-ail-eil');
  const I = LettresBank.form('us-11', 'us-invariables');
  // Terre 12 : les onze cartes de la route
  const Mu = LettresBank.form('us-12', 'us-muette');
  const Do = LettresBank.form('us-12', 'us-double');
  const Ac = LettresBank.form('us-12', 'us-accent');
  const Mb = LettresBank.form('us-12', 'us-m-mbp');
  const Ss = LettresBank.form('us-12', 'us-s-ss');
  const Gu = LettresBank.form('us-12', 'us-g-gu');
  const Sa = LettresBank.form('us-12', 'us-savants');
  const Ti = LettresBank.form('us-12', 'us-tion');
  const Ob = LettresBank.form('us-12', 'us-o-au-eau');
  const Ai = LettresBank.form('us-12', 'us-ail-eil');
  const In = LettresBank.form('us-12', 'us-invariables');

  LettresBank.add('us-9', [
    // Palier 1 : QCM, -eau des noms masculins, au et o très courants
    O('u9-cui-101', 1, T, 'Pour couper le pain, papa prend un grand', 'cout…', 'couteau', 'à dents.', 'Un nom masculin qui finit par le son « o » s\'écrit très souvent -eau : un couteau, comme un bateau.', ['coutau', 'couto', 'couteaut']),
    O('u9-cui-102', 1, T, 'Je coupe une', 't…mate', 'tomate', 'bien rouge pour la salade.', 'Au milieu d\'un mot, le son « o » s\'écrit le plus souvent avec un simple o : to-ma-te. C\'est l\'exemple de la carte.', ['taumate', 'teaumate', 'thomate']),
    O('u9-cui-103', 1, T, 'Le soir, je bois un verre de lait', 'ch…d', 'chaud', 'avec du miel.', 'Au féminin, on dit « chaude » : on entend le d et on garde au. Le mot « chaud » s\'écrit donc au, puis un d muet.', ['chod', 'cheaud', 'chôd']),
    O('u9-cui-104', 1, T, 'Charlie croque un', 'morc…', 'morceau', 'de sa tablette Willy Wonka.', 'Morceau est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel, il prend un x : des morceaux.', ['morcau', 'morço', 'morceo']),
    O('u9-cui-105', 1, T, 'Dans la soupe, mamie met un', 'poir…', 'poireau', 'et deux pommes de terre.', 'On dit « un poireau » : c\'est un nom masculin en -eau, la fin la plus fréquente pour ces noms (mais pas toujours : un vélo).', ['poirau', 'poiro', 'poireaut']),
    O('u9-cui-106', 1, T, 'Sur la pizza, je pose une', '…live', 'olive', 'noire au milieu.', 'Olive commence par un simple o, comme orange ou omelette. Pense à « l\'huile d\'olive » écrite sur la bouteille.', ['aulive', 'eaulive', 'holive']),
    O('u9-cui-107', 1, T, 'Au Japon, on mange souvent du', 's…mon', 'saumon', 'cru sur une boulette de riz.', 'Dans la première syllabe, le son « o » s\'écrit ici au, comme dans « sauce » : sau-mon. C\'est un mot à mémoriser.', ['somon', 'seaumon', 'sômon']),
    O('u9-cui-108', 1, T, 'Avec un', 'roul…', 'rouleau', 'en bois, j\'étale la pâte à tarte.', 'Rouleau est un nom masculin qui finit par le son « o » : on écrit -eau. Il sert à rouler, d\'où son nom.', ['roulau', 'roulo', 'rouleaut']),
    O('u9-cui-109', 1, T, 'Je verse mes céréales dans un grand', 'b…l', 'bol', 'bleu.', 'Dans ce petit mot, le son « o » s\'écrit avec un simple o, comme dans « sol » ou « vol » : b-o-l.', ['baul', 'beaul', 'bôl']),
    O('u9-cui-110', 1, T, 'Dans sa grande cuisine, le chef allume le', 'fourn…', 'fourneau', 'dès le matin.', 'On dit « un fourneau » : nom masculin en -eau, comme beaucoup de noms masculins. Pense à « four », caché dans le mot.', ['fournau', 'fourno', 'fourneo']),

    // Palier 2 : saisie, mots fréquents
    O('u9-cui-201', 2, T, 'Après le plat, le serveur apporte un', 'plat…', 'plateau', 'de fromages.', 'Plateau est un nom masculin qui finit par le son « o » : on écrit -eau. Il vient de « plat », qu\'on voit au début.'),
    O('u9-cui-202', 2, T, 'Au marché, maman achète un', 'kil…', 'kilo', 'de clémentines.', 'Kilo finit par un simple o : c\'est le début de « kilogramme », coupé en deux. Un kilo, des kilos.'),
    O('u9-cui-203', 2, T, 'En', '…tomne', 'automne', ', nous ramassons des châtaignes pour les faire griller.', 'Automne commence par au, comme « aussi » et « autre ». C\'est un exemple de la carte, à mémoriser : au-tom-ne.'),
    O('u9-cui-204', 2, T, 'Pour remercier la voisine, nous lui offrons un panier de fruits en', 'cad…', 'cadeau', '.', 'On dit « un cadeau » : nom masculin en -eau, comme beaucoup de noms masculins. Au pluriel : des cadeaux, avec un x.'),
    O('u9-cui-205', 2, T, 'Samedi soir, toute la famille mange des pizzas au', 'rest…rant', 'restaurant', '.', 'Au milieu du mot, le son « o » s\'écrit ici au : res-tau-rant. Pense à « restaurer », qui veut dire redonner des forces.'),
    O('u9-cui-206', 2, T, 'Mamie coupe un beau', 'p…tiron', 'potiron', 'orange pour préparer la soupe.', 'Dans la première syllabe, on écrit un simple o : po-ti-ron, comme dans « potage » et « pomme ».'),
    O('u9-cui-207', 2, T, 'Dans ma part de gâteau breton se cache un', 'prun…', 'pruneau', 'bien moelleux.', 'Un pruneau est une prune séchée. C\'est un nom masculin qui finit par le son « o » : on écrit -eau.'),
    O('u9-cui-208', 2, T, 'Pour le guacamole, j\'écrase un', 'av…cat', 'avocat', 'bien tendre.', 'Au milieu du mot, le son « o » s\'écrit avec un simple o : a-vo-cat. Le t final est muet : pense à « avocatier ».'),
    O('u9-cui-209', 2, T, 'Pour le pique-nique, papi coupe des rondelles de', 's…cisson', 'saucisson', '.', 'Saucisson est de la famille de « saucisse » : tous les deux s\'écrivent avec au dans la première syllabe.'),
    O('u9-cui-210', 2, T, 'Le chocolat est fabriqué avec les fèves du', 'caca…', 'cacao', '.', 'Cacao finit par un simple o, sans lettre muette. Ce mot vient d\'Amérique, comme l\'arbre : le cacaoyer.'),

    // Palier 3 : saisie, mots plus longs, verbes et pluriels
    O('u9-cui-301', 3, T, 'Avant de servir, le pâtissier', 's…poudre', 'saupoudre', 'les beignets de sucre fin.', 'Saupoudrer s\'écrit avec au : autrefois, « sau » voulait dire sel. On « poudrait de sel », puis de sucre !'),
    O('u9-cui-302', 3, T, 'À la vapeur, le', 'br…coli', 'brocoli', 'reste bien vert et ferme.', 'Les deux sons « o » de ce légume venu d\'Italie s\'écrivent avec un simple o : bro-co-li. Ni au, ni eau.'),
    O('u9-cui-303', 3, T, 'Dans le conte, la soupe mijote dans un énorme', 'ch…dron', 'chaudron', '.', 'Le chaudron sert à faire chauffer : il vient de « chaud ». Toute la famille s\'écrit avec au.'),
    O('u9-cui-304', 3, T, 'En Italie, on cuit le riz tout doucement pour faire un', 'risott…', 'risotto', 'crémeux.', 'Ce plat finit par un simple o, comme d\'autres mots venus d\'Italie : un risotto, un piano, un scénario.'),
    O('u9-cui-305', 3, T, 'Après la pluie, un', 'escarg…', 'escargot', 'se promène sur les salades du potager.', 'Ici, le son « o » final s\'écrit -ot, avec un t muet, comme dans « haricot » et « abricot ». C\'est un mot à mémoriser.'),
    O('u9-cui-306', 3, T, 'Pendant que nous', 'réch…ffons', 'réchauffons', 'la soupe, mamie coupe le pain.', 'Réchauffer est de la famille de « chaud » : toute la famille garde au, même au milieu d\'un verbe conjugué.'),
    O('u9-cui-307', 3, T, 'Grâce à l\'', '…tocuiseur', 'autocuiseur', ', les légumes sont prêts en dix minutes.', 'Ce mot commence par « auto », qui veut dire « soi-même », comme dans « automatique » : on écrit au.'),
    O('u9-cui-308', 3, T, 'Pour le repas de dimanche, le boucher prépare une', 'ép…le', 'épaule', 'd\'agneau.', 'Au milieu du mot, le son « o » s\'écrit ici au : é-pau-le. Pense à « épaulette », de la même famille.'),
    O('u9-cui-309', 3, T, 'En promenade, nous ramassons des fraises', 's…vages', 'sauvages', 'au bord du chemin.', 'Sauvage s\'écrit avec au dans la première syllabe : sau-va-ge. C\'est un mot à mémoriser, comme « sauter ».'),
    O('u9-cui-310', 3, T, 'Pour le pique-nique, mamie étale un torchon à', 'carr…x', 'carreaux', 'rouges.', 'Un carreau finit par -eau, comme un rouleau. Au pluriel, les mots en -eau prennent un x : des carreaux.'),

    // Palier 4 : saisie, pièges (féminin, -au, -aux, lettres muettes)
    O('u9-cui-401', 4, T, 'Avant de faire la compote, mamie retire la', 'pe…', 'peau', 'des poires.', 'Piège : un nom féminin ne finit presque jamais en -eau. Il y a deux exceptions à retenir : l\'eau et la peau.'),
    O('u9-cui-402', 4, T, 'Au milieu de la cerise se cache un petit', 'noy…', 'noyau', 'très dur.', 'Piège : noyau finit par -au, sans e, même si c\'est un nom masculin. Au pluriel, il prend un x : des noyaux.'),
    O('u9-cui-403', 4, T, 'Au potager, papi déroule le', 'tuy…', 'tuyau', 'pour arroser les salades.', 'Piège : tuyau s\'écrit -au, et pas -eau, comme « noyau ». Au pluriel, on ajoute un x : des tuyaux.'),
    O('u9-cui-404', 4, T, 'Au marché, le fermier vend un', 'gr…s', 'gros', 'chou vert.', 'Pense au féminin « grosse » : on entend un o simple et le s. Le mot « gros » s\'écrit donc o, puis un s muet.'),
    O('u9-cui-405', 4, T, 'Mamie range ses confitures dans de grands', 'boc…x', 'bocaux', 'en verre.', 'Piège : un bocal, des bocaux. Les mots en -al font leur pluriel en -aux, sans e : ce n\'est pas la finale -eau.'),
    O('u9-cui-406', 4, T, 'Le pot de miel est rangé tout en', 'h…t', 'haut', 'du placard.', 'Pense à « haute » et à « hauteur » : on y voit au et on entend le t. Le mot « haut » commence aussi par un h, qu\'on n\'entend pas.'),
    O('u9-cui-407', 4, T, 'J\'étale le coulis de fraises avec le', 'd…s', 'dos', 'd\'une cuillère.', 'Pense à « dossier » et à « adosser » : on y entend un o simple et le s. Le mot « dos » finit donc par un s muet.'),
    O('u9-cui-408', 4, T, 'Une fois pétrie, la pâte à pain a besoin d\'une heure de', 'rep…s', 'repos', '.', 'Pense au verbe « reposer » : on y entend le s. Le mot « repos » s\'écrit donc avec un simple o et un s muet.'),
    O('u9-cui-409', 4, T, 'Je trempe le bout de mon', 'artich…', 'artichaut', 'dans la vinaigrette.', 'Piège : artichaut finit par -aut, avec au et un t muet. C\'est un mot à mémoriser, comme « un saut ».'),
    O('u9-cui-410', 4, T, 'À chaque saison, le chef invente de', 'nouv…x', 'nouveaux', 'plats.', 'Pense à « nouvelle » : la famille garde le e, donc on écrit -eau. Au pluriel, c\'est un x et pas un s : nouveaux.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une (le ou la) devant le nom
    F('u10-cui-101', 1, T, 'Au petit-déjeuner, je sors une', 'bout…', 'bouteille', 'de lait du réfrigérateur.', 'Avec « une », la fin est longue : une bouteille, avec -eille. Ce nom féminin finit par -lle.', ['bouteil', 'bouteile', 'bouteye']),
    F('u10-cui-102', 1, T, 'Pour mon anniversaire, j\'ai reçu un', 'appar…', 'appareil', 'à gaufres.', 'Avec « un », la fin est courte : un appareil, avec -eil et sans e final, comme un réveil.', ['appareille', 'appareile', 'apparei']),
    F('u10-cui-103', 1, T, 'Sur la table, une', 'corb…', 'corbeille', 'de fruits attend les invités.', 'Avec « une », la fin est longue : une corbeille, avec -eille, comme une oreille.', ['corbeil', 'corbeile', 'corbeye']),
    F('u10-cui-104', 1, T, 'Dans mon sandwich, je glisse une', 'feu…', 'feuille', 'de salade bien verte.', 'Avec « une », la fin est longue : une feuille, avec -euille. Ce nom féminin finit par -lle.', ['feuil', 'feille', 'feuile']),
    F('u10-cui-105', 1, T, 'Pour la soupe d\'octobre, papa vide une', 'citr…', 'citrouille', 'bien ronde.', 'Avec « une », la fin est longue : une citrouille, avec -ouille, comme une grenouille.', ['citrouil', 'citrouile', 'citrouye']),
    F('u10-cui-106', 1, T, 'Le', 'trav…', 'travail', 'du boulanger commence au milieu de la nuit.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, sans e. Le travail, comme un rail.', ['travaille', 'travaile', 'travai']),
    F('u10-cui-107', 1, T, 'Attirée par la confiture, une', 'ab…', 'abeille', 'se pose sur le bord du pot.', 'Avec « une », la fin est longue : une abeille, avec -eille. C\'est l\'exemple donné par la carte.', ['abeil', 'abeile', 'abbeille']),
    F('u10-cui-108', 1, T, 'Après le déjeuner, papi savoure sa tisane dans un', 'faut…', 'fauteuil', 'confortable.', 'Avec « un », la fin est courte : un fauteuil, avec -euil et sans e final. C\'est un exemple de la carte.', ['fauteuille', 'fauteil', 'fauteuile']),
    F('u10-cui-109', 1, T, 'Je bois mon jus de pomme avec une', 'pai…', 'paille', 'en carton.', 'Avec « une », la fin est longue : une paille, avec -aille. Le e final s\'accroche au féminin.', ['pail', 'paile', 'paye']),
    F('u10-cui-110', 1, T, 'Sur le balcon, les tomates rougissent grâce à un', 'sol…', 'soleil', 'généreux.', 'Avec « un », la fin est courte : un soleil, avec -eil, sans e final. Il n\'y a rien après le l.', ['soleille', 'soleile', 'solei']),

    // Palier 2 : saisie, noms courants
    F('u10-cui-201', 2, T, 'Le dimanche, mamie fait rôtir une', 'vol…', 'volaille', 'avec des pommes de terre.', 'Avec « une », la fin est longue : une volaille, avec -aille, comme une paille.'),
    F('u10-cui-202', 2, T, 'Le chef me donne un', 'cons…', 'conseil', ': tremper la cuillère dans la sauce avant de saler.', 'Avec « un », la fin est courte : un conseil, avec -eil. Le verbe, lui, prend la fin longue : il conseille.'),
    F('u10-cui-203', 2, T, 'En Chine, on mange les', 'nou…s', 'nouilles', 'avec des baguettes.', 'On dit « une nouille » : c\'est un nom féminin, donc la fin est longue, -ouille. Au pluriel : des nouilles.'),
    F('u10-cui-204', 2, T, 'Le', 'rév…', 'réveil', 'de la boulangère sonne à quatre heures du matin.', 'Avec « le », c\'est un nom masculin : la fin est courte, -eil. Le verbe prend la fin longue : elle se réveille.'),
    F('u10-cui-205', 2, T, 'Une', 'gros…', 'groseille', 'bien rouge décore ma coupe de sorbet.', 'Avec « une », la fin est longue : une groseille, avec -eille. Ce nom féminin finit par -lle.'),
    F('u10-cui-206', 2, T, 'Le', 'fen…', 'fenouil', 'a un léger parfum d\'anis.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ouil, sans e. Le fenouil est un légume croquant.'),
    F('u10-cui-207', 2, T, 'Avec les légumes de l\'été, papa mijote une', 'ratat…', 'ratatouille', '.', 'Avec « une », la fin est longue : une ratatouille, avec -ouille, comme une citrouille.'),
    F('u10-cui-208', 2, T, 'Pour réussir les macarons, chaque', 'dét…', 'détail', 'de la recette compte.', 'On dit « un détail » : c\'est un nom masculin, donc la fin est courte, -ail, sans e, comme le travail.'),
    F('u10-cui-209', 2, T, 'Ce gâteau à trois étages est une vraie', 'merv…', 'merveille', '!', 'C\'est une merveille : nom féminin, donc fin longue, -eille. On la retrouve dans « merveilleux ».'),
    F('u10-cui-210', 2, T, 'Au concours de tartes, mon oncle a gagné une', 'méd…', 'médaille', 'en chocolat.', 'Avec « une », la fin est longue : une médaille, avec -aille, comme une volaille ou une paille.'),

    // Palier 3 : saisie, noms moins fréquents et verbes
    F('u10-cui-301', 3, T, 'Je dispose les tranches de poire comme un', 'évent…', 'éventail', 'sur la tarte.', 'Avec « un », la fin est courte : un éventail, avec -ail et sans e final, comme un travail.'),
    F('u10-cui-302', 3, T, 'Sur l\'omelette, papa ajoute un peu de', 'cerf…', 'cerfeuil', 'haché.', 'On dit « le cerfeuil » : c\'est un nom masculin, donc la fin est courte, -euil, comme un fauteuil.'),
    F('u10-cui-303', 3, T, 'Tandis que le caramel dore, mamie', 'surv…', 'surveille', 'la casserole.', 'C\'est un verbe : mamie surveille. Pour les verbes, c\'est toujours la forme longue, -eille.'),
    F('u10-cui-304', 3, T, 'Avant de cuire le poisson, le chef enlève les', 'éc…s', 'écailles', 'brillantes.', 'On dit « une écaille » : nom féminin, donc fin longue, -aille. Au pluriel, on ajoute un s : des écailles.'),
    F('u10-cui-305', 3, T, 'Mamie cuisine une soupe verte avec de la bonne', 'os…', 'oseille', 'du jardin.', 'Avec « la bonne », c\'est un nom féminin : la fin est longue, -eille. L\'oseille est une plante un peu acide.'),
    F('u10-cui-306', 3, T, 'D\'un geste rapide, le chef', 'ta…', 'taille', 'les carottes en bâtonnets.', 'C\'est un verbe : le chef taille les carottes. Les verbes prennent toujours la fin longue, -aille.'),
    F('u10-cui-307', 3, T, 'Au marché, on trouve les tout petits œufs tachetés de la', 'cai…', 'caille', '.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille. La caille est un petit oiseau des champs.'),
    F('u10-cui-308', 3, T, 'Dès le', 'seu…', 'seuil', 'de la boulangerie, on sent la brioche tiède.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, comme un fauteuil. Le seuil, c\'est l\'entrée.'),
    F('u10-cui-309', 3, T, 'Pour parfumer le gigot, papa écrase une gousse d\'', 'a…', 'ail', 'bien frais.', '« Une » va avec « gousse », pas avec le mot du trou. On dit « l\'ail », un nom masculin : fin courte, -ail, sans e.'),
    F('u10-cui-310', 3, T, 'Cette épice rare est une belle', 'trouv…', 'trouvaille', 'du marché.', 'Avec « une », la fin est longue : une trouvaille, avec -aille. C\'est une chose qu\'on est content d\'avoir trouvée.'),

    // Palier 4 : saisie, pièges (-ueil, portefeuille, verbes, adjectifs)
    F('u10-cui-401', 4, T, 'Dans cette crêperie, les clients reçoivent un', 'acc…', 'accueil', 'chaleureux.', 'Piège : après c, on écrit -ueil et pas -euil, pour garder le son « k ». Et avec « un », pas de e final.'),
    F('u10-cui-402', 4, T, 'Mamie note ses desserts préférés dans un', 'rec…', 'recueil', 'de recettes.', 'Piège : après c, on écrit -ueil, avec le u d\'abord, pour garder le son « k » : un recueil, comme un accueil.'),
    F('u10-cui-403', 4, T, 'Pour payer le pain, papa sort un billet de son', 'portef…', 'portefeuille', '.', 'Piège : c\'est un nom masculin, mais il garde la fin longue, car il est fait du mot « feuille ».'),
    F('u10-cui-404', 4, T, 'Du haut de l\'échelle, papi', 'cu…', 'cueille', 'les pommes les plus rouges du pommier.', 'Piège : c\'est un verbe, donc fin longue. Après c, on écrit -ueille pour garder le son « k » : il cueille.'),
    F('u10-cui-405', 4, T, 'Brin après brin, mamie', 'effeu…', 'effeuille', 'le thym au-dessus de la marmite.', 'C\'est un verbe de la famille de « feuille » : mamie effeuille. Fin longue -euille, comme tous les verbes.'),
    F('u10-cui-406', 4, T, 'Pour former les boulettes de riz, le cuisinier', 'mou…', 'mouille', 'ses mains.', 'C\'est un verbe : le cuisinier mouille ses mains. Pour les verbes, on écrit toujours la fin longue, -ouille.'),
    F('u10-cui-407', 4, T, 'Sans l\'aide de personne, ma sœur se', 'débr…', 'débrouille', 'pour réussir une omelette.', 'Piège : c\'est un verbe, elle se débrouille. Pour les verbes, c\'est toujours la fin longue : -ouille.'),
    F('u10-cui-408', 4, T, 'Ce gâteau aux noix vient d\'une', 'vi…', 'vieille', 'recette de mon arrière-grand-mère.', 'Piège : « vieille » est un adjectif féminin, il va avec « une recette » : il prend la fin longue, -eille.'),
    F('u10-cui-409', 4, T, 'Je voudrais une tarte', 'par…', 'pareille', 'à celle de la vitrine.', 'Piège : l\'adjectif s\'accorde avec « une tarte », un nom féminin. Fin longue : pareille. Au masculin : pareil.'),
    F('u10-cui-410', 4, T, 'L\'odeur du poivre me', 'chat…', 'chatouille', 'le nez et me fait éternuer.', 'C\'est un verbe : l\'odeur chatouille. Les verbes prennent toujours la fin longue, -ouille, même après « me ».')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-cui-101', 1, T, 'Le dimanche, mamie prépare', 'toujour…', 'toujours', 'une tarte pour le dessert.', 'Toujours est invariable : il finit par un s muet, même au singulier. Range-le avec « jamais » et « depuis ».', ['toujour', 'toujourt', 'toujoure']),
    I('u11-cui-102', 1, T, 'Le géant Gargantua ne refuse', 'jam…', 'jamais', 'un bon repas.', 'Jamais finit par -ais, avec un s muet. C\'est un mot invariable de la carte, à ranger avec « toujours ».', ['jamai', 'jamait', 'jamès']),
    I('u11-cui-103', 1, T, 'Il y a', 'beauc…', 'beaucoup', 'de fruits sur l\'étal du marchand.', 'Beaucoup commence comme « beau » et finit par un p muet, comme « trop ». Il ne prend jamais de s.', ['beaucou', 'beaucout', 'bocoup']),
    I('u11-cui-104', 1, T, 'La confiture doit cuire', 'longtem…', 'longtemps', 'à feu doux.', 'Longtemps est fait de « long » et de « temps » : il garde le p et le s muets du mot « temps ».', ['longtemp', 'longtems', 'lontemps']),
    I('u11-cui-105', 1, T, 'Je cherche la fraise la plus rouge', 'parm…', 'parmi', 'toutes celles du panier.', 'Parmi finit par un simple i, sans s ni t. C\'est un mot invariable de la carte : il ne change jamais.', ['parmis', 'parmit', 'parmie']),
    I('u11-cui-106', 1, T, 'Ma grand-mère fait son pain elle-même', 'depui…', 'depuis', 'trente ans.', 'Depuis finit par un s muet, comme « puis », caché dans le mot. Range-le avec « toujours » et « jamais ».', ['depui', 'depuit', 'depuie']),
    I('u11-cui-107', 1, T, 'Je bats les œufs, et', 'ensui…', 'ensuite', 'j\'ajoute le sucre.', 'Ensuite finit par -te, comme « la suite » : c\'est ce qui vient après. Ce mot invariable ne change jamais.', ['ensuit', 'ensuitte', 'ensuis']),
    I('u11-cui-108', 1, T, 'Il ne faut pas ouvrir le four', 'pend…', 'pendant', 'la cuisson du soufflé.', 'Pendant finit par un t muet, comme « souvent » et « maintenant ». C\'est un mot invariable de la carte.', ['pendan', 'pendent', 'pendand']),
    I('u11-cui-109', 1, T, 'Le mercredi, nous faisons', 'souv…', 'souvent', 'des crêpes pour le goûter.', 'Souvent finit par -ent, avec un e et un t muet. Range-le avec « pendant » et « maintenant ».', ['souvant', 'souven', 'souvents']),
    I('u11-cui-110', 1, T, 'La pâte a bien gonflé : tu peux', 'mainten…', 'maintenant', 'la mettre au four.', 'Maintenant finit par -ant avec un t muet, comme « pendant ». Ce mot invariable ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenand']),

    // Palier 2 : saisie, petits mots très fréquents
    I('u11-cui-201', 2, T, 'Les biscuits que nous avons faits', 'hi…', 'hier', 'restent bien croustillants.', 'Hier est un mot court à mémoriser : il commence par un h muet et finit par un r qu\'on entend. H-i-e-r.'),
    I('u11-cui-202', 2, T, 'Nous irons au marché', 'dem…', 'demain', 'matin pour acheter des fraises.', 'Demain finit par -ain, comme « main » et « pain ». Ce mot invariable ne prend ni s ni t.'),
    I('u11-cui-203', 2, T, 'Attention, cette soupe est', 'tro…', 'trop', 'chaude pour être mangée tout de suite.', 'Trop finit par un p muet, comme « beaucoup ». Range-les côte à côte : ce sont les invariables en p.'),
    I('u11-cui-204', 2, T, 'Il y a', 'ass…', 'assez', 'de pâte pour faire douze crêpes.', 'Assez prend deux s et finit par -ez, comme « nez » et « chez ». C\'est un mot invariable à mémoriser.'),
    I('u11-cui-205', 2, T, 'Le piment de ce plat mexicain est', 'trè…', 'très', 'fort.', 'Très prend un accent grave et finit par un s muet, comme « près » et « après ». Il ne change jamais.'),
    I('u11-cui-206', 2, T, 'Je voudrais', 'enc…', 'encore', 'un peu de riz, s\'il te plaît.', 'Encore finit par -ore, avec un seul r et un e muet à la fin. Ce mot invariable est à mémoriser.'),
    I('u11-cui-207', 2, T, 'Quand nous arrivons, la table est', 'dé…', 'déjà', 'mise pour le repas.', 'Déjà porte deux accents : un é au début et un à à la fin. Ce petit mot invariable est à mémoriser.'),
    I('u11-cui-208', 2, T, 'Nous mangerons le dessert', 'apr…', 'après', 'le plat de légumes.', 'Après finit par -ès, avec un accent grave et un s muet, comme « très » et « près ». Il ne change jamais.'),
    I('u11-cui-209', 2, T, 'Le samedi, nous achetons nos baguettes', 'che…', 'chez', 'le boulanger du village.', 'Chez finit par un z muet, comme « nez » et « assez ». Ce petit mot invariable ne change jamais.'),
    I('u11-cui-210', 2, T, 'Ce yaourt nature contient', 'moin…', 'moins', 'de sucre que la crème dessert.', 'Moins finit par un s muet : il est invariable. Retiens-le avec son contraire, « plus », qui a aussi un s.'),

    // Palier 3 : saisie, mots faits de petits mots
    I('u11-cui-301', 3, T, 'On cuisait', 'autref…', 'autrefois', 'la soupe dans la cheminée.', 'Autrefois est fait de « autre » et de « fois » : il garde le s de « fois ». Il s\'écrit en un seul mot.'),
    I('u11-cui-302', 3, T, 'Le pique-nique est réussi', 'malg…', 'malgré', 'quelques gouttes de pluie.', 'Malgré finit par un é, sans s ni t. C\'est un mot invariable de la carte, à mémoriser : mal-gré.'),
    I('u11-cui-303', 3, T, 'Les cerises du jardin seront', 'bien…', 'bientôt', 'bonnes à cueillir.', 'Dans bientôt, on reconnaît « bien » et « tôt » : le mot garde le ô et le t muet de « tôt ».'),
    I('u11-cui-304', 3, T, 'Dans la cuisine, ça sent la vanille', 'part…', 'partout', '.', 'Partout se termine comme « tout », par un t muet : par-tout. Ce mot invariable ne prend jamais de s.'),
    I('u11-cui-305', 3, T, 'J\'aime tous les fruits,', 'surt…', 'surtout', 'les pêches bien juteuses.', 'Surtout est fait de « sur » et de « tout » : il garde le t muet de « tout ». Il s\'écrit en un seul mot.'),
    I('u11-cui-306', 3, T, 'La soupe est', 'pres…', 'presque', 'prête : il ne manque que le sel.', 'Presque finit par -que, comme « lorsque » et « puisque ». Ce mot invariable ne prend jamais de s.'),
    I('u11-cui-307', 3, T, 'Le boulanger offre', 'parf…', 'parfois', 'une chouquette aux enfants.', 'Parfois est fait de « par » et de « fois » : il garde le s de « fois », comme « autrefois ».'),
    I('u11-cui-308', 3, T, 'Pose le gâteau sur la table et mets une cloche', 'dessu…', 'dessus', '.', 'Dessus finit par un s muet et prend deux s au milieu. Ne le confonds pas avec son contraire, « dessous ».'),
    I('u11-cui-309', 3, T, 'Veux-tu une autre part de flan ? Oui, très', 'volont…', 'volontiers', '!', 'Volontiers finit par -iers, avec un s muet, même si une seule personne parle. Il veut dire « avec plaisir ».'),
    I('u11-cui-310', 3, T, 'Ton gâteau est réussi, mais celui de mamie est', 'mie…', 'mieux', 'décoré.', 'Mieux finit par un x muet, comme « deux » et « vieux ». Ce mot invariable ne change jamais.'),

    // Palier 4 : saisie, pièges et mots qui se ressemblent
    I('u11-cui-401', 4, T, 'Grâce au nouveau four, le pain cuit', 'désorm…', 'désormais', 'en vingt minutes.', 'Désormais veut dire « à partir de maintenant ». Il se termine par -ais et un s muet, exactement comme « jamais ».'),
    I('u11-cui-402', 4, T, 'Mon père ajoute', 'quelquef…', 'quelquefois', 'du miel dans sa vinaigrette.', 'Quelquefois s\'écrit en un seul mot, sans s à « quelque », et garde le s final de « fois », comme « parfois ».'),
    I('u11-cui-403', 4, T, 'Ce plat est épicé ;', 'cepend…', 'cependant', 'les enfants l\'adorent.', 'Dans cependant, on retrouve « pendant » : même fin en -ant, avec un t muet. Il veut dire « mais ».'),
    I('u11-cui-404', 4, T, 'Cette tarte est toute simple ;', 'pourt…', 'pourtant', 'c\'est ma préférée.', 'Pourtant est fait de « pour » et de « tant » : il finit par -ant et un t muet. Ne l\'écris pas avec -ent.'),
    I('u11-cui-405', 4, T, 'À peine sortis du four, les cookies disparaissent', 'aussit…', 'aussitôt', '!', 'Aussitôt réunit « aussi » et « tôt » en un seul mot : il garde le ô et le t muet de « tôt ».'),
    I('u11-cui-406', 4, T, 'Pour le goûter, je choisis', 'plut…', 'plutôt', 'une pomme qu\'un biscuit.', 'Piège : en un seul mot, plutôt veut dire « de préférence ». Il garde le ô et le t muet de « tôt », sans s.'),
    I('u11-cui-407', 4, T, 'Assieds-toi tout', 'prè…', 'près', 'de moi pour regarder la pâte lever.', 'Piège : près, qui veut dire « pas loin », prend un accent grave et un s muet. « Prêt » veut dire « préparé ».'),
    I('u11-cui-408', 4, T, 'Mon frère a', 'ta…', 'tant', 'aimé ce gâteau qu\'il en redemande une part.', 'Piège : ici, tant veut dire « tellement » et finit par -ant avec un t muet. Ne le confonds pas avec « le temps » qui passe.'),
    I('u11-cui-409', 4, T, 'Le chef a laissé', 'expr…', 'exprès', 'un peu de pâte au fond du bol pour nous.', 'Exprès finit par -ès, avec un accent grave et un s muet, comme « près ». Il veut dire « volontairement ».'),
    I('u11-cui-410', 4, T, 'Cette soupe de potiron est', 'vrai…', 'vraiment', 'savoureuse.', 'Piège : vraiment vient de « vrai », mais il n\'y a pas de e avant -ment. Il finit par un t muet.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte différente par question
    Mu('u12-cui-101', 1, T, 'Chez son grand-père, Heidi boit le', 'lai…', 'lait', 'frais des chèvres.', 'Pense à « laitier » et à « laitage » : on y entend le t. Le mot « lait » finit donc par un t muet.', ['laid', 'lais', 'lai']),
    Do('u12-cui-102', 1, T, 'Dans ma tablette de chocolat, je croque une', 'noise…e', 'noisette', 'entière.', 'La finale -ette double le t : une noisette, dont le nom vient de « noix ». On écrit deux t, puis un e.', ['noisete', 'noisète', 'noisètte']),
    Ac('u12-cui-103', 1, T, 'Pour la', 'f…te', 'fête', 'de l\'école, chaque famille apporte un gâteau.', 'L\'accent circonflexe remplace un ancien s : on le retrouve dans « festin » et « festival ». On écrit fête.', ['fète', 'féte', 'fette']),
    Mb('u12-cui-104', 1, T, 'Je pose une', 'fra…boise', 'framboise', 'sur chaque petit gâteau.', 'Devant le b, on écrit m au lieu de n : fram-boi-se. Les lèvres se ferment pour dire m, puis b.', ['franboise', 'frenboise', 'fremboise']),
    Ss('u12-cui-105', 1, T, 'En été, je choisis une', 'gla…e', 'glace', 'à la vanille.', 'Le c fait « s » devant e : une glace. Devant le e, pas besoin de cédille ; avec un seul s, on lirait « glaze ».', ['glasse', 'glase', 'glaçe']),
    Gu('u12-cui-106', 1, T, 'Papi ajoute un', 'nua…e', 'nuage', 'de lait dans son thé.', 'Devant le e, le g est doux comme un j : un nuage. Avec gu, on lirait « nuague », avec un g dur.', ['nuaje', 'nuague', 'nuagge']),
    Sa('u12-cui-107', 1, T, 'Ce soir, papa commande des pizzas par', 'télé…one', 'téléphone', '.', 'Le ph se prononce « f » : le téléphone. En grec, « phone » veut dire la voix, comme dans « microphone ».', ['téléfone', 'téléffone', 'télépone']),
    Ti('u12-cui-108', 1, T, 'À la', 'récréa…ion', 'récréation', ', je partage mes quartiers de clémentine avec Inès.', '-tion est la fin la plus fréquente : la récréation, c\'est l\'exemple de la carte. Le t s\'y prononce « s ».', ['récréassion', 'récréasion', 'récréacion']),
    Ob('u12-cui-109', 1, T, 'Ce champignon des bois porte un large', 'chap…', 'chapeau', 'brun.', 'On dit « un chapeau » : nom masculin en -eau, comme un couteau. C\'est la fin la plus fréquente pour ces noms.', ['chapau', 'chapo', 'chapeaut']),
    Ai('u12-cui-110', 1, T, 'Dans le jardin, un', 'écur…', 'écureuil', 'grignote une noix sous la table du goûter.', 'Avec « un », la fin est courte : un écureuil, avec -euil et sans e final, comme un fauteuil.', ['écureuille', 'écureil', 'écureuile']),

    // Palier 2 : saisie
    Mu('u12-cui-201', 2, T, 'En Asie, on mange du', 'ri…', 'riz', 'à la plupart des repas.', 'Pense à « rizière », le champ où pousse cette plante : on y entend le z. Le mot « riz » finit donc par un z muet.'),
    Do('u12-cui-202', 2, T, 'Avant de mettre le couvert, j\'étale une', 'na…e', 'nappe', 'propre sur la table.', 'Nappe prend deux p, comme « napperon », de la même famille. C\'est un mot à mémoriser : nap-pe.'),
    Ac('u12-cui-203', 2, T, 'Au marché, la', 'fermi…re', 'fermière', 'vend les œufs de ses poules.', 'Coupe : fer-miè-re. Devant une syllabe avec un e muet, le e prend un accent grave, comme dans « rivière ».'),
    Mb('u12-cui-204', 2, T, 'Au', 'printe…ps', 'printemps', ', les premières fraises arrivent sur les étals.', 'Devant le p, on écrit m au lieu de n : prin-temps, comme dans « temps ». Le p et le s sont muets.'),
    Ss('u12-cui-205', 2, T, 'À la fête foraine, je choisis un bâton de', 'régli…e', 'réglisse', '.', 'Entre deux voyelles, il faut deux s pour entendre « s » : réglisse. Avec un seul s, on lirait « réglize ».'),
    Gu('u12-cui-206', 2, T, 'Les makis japonais sont roulés dans des', 'al…es', 'algues', 'séchées.', 'Pour garder un g dur devant e, on ajoute un u : une algue. Sans ce u, on lirait « alje ».'),
    Ti('u12-cui-207', 2, T, 'Le chef pâtissier explique sa recette à la', 'télévi…ion', 'télévision', '.', 'On entend « zion » : c\'est -sion avec un seul s. La télévision, c\'est un exemple de la carte.'),
    Ob('u12-cui-208', 2, T, 'Sur la terrasse du café, un', 'moin…', 'moineau', 'picore les miettes de croissant.', 'On dit « un moineau » : nom masculin en -eau, comme un oiseau. C\'est la fin la plus fréquente pour ces noms.'),
    Ai('u12-cui-209', 2, T, 'Chaque samedi, le', 'porta…', 'portail', 'du marché couvert ouvre à sept heures.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, sans e final, comme un travail.'),
    In('u12-cui-210', 2, T, 'J\'aime les tartes aux pommes, et j\'aime', 'auss…', 'aussi', 'les tartes aux poires.', 'Aussi commence par au, prend deux s et finit par un simple i, sans s ni t. Il ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-cui-301', 3, T, 'Je mélange un fromage', 'blan…', 'blanc', 'avec des fines herbes.', 'Au féminin, on écrit « blanche » : on y voit le c, devant le h. « Blanc » finit donc par un c muet.'),
    Do('u12-cui-302', 3, T, 'Une salade verte', 'a…ompagne', 'accompagne', 'très bien la quiche au fromage.', 'Au début du mot, ac- double souvent la consonne : accompagner, comme accrocher. On écrit deux c.'),
    Ac('u12-cui-303', 3, T, 'Le thermomètre indique la', 'temp…rature', 'température', 'du four.', 'Coupe : tem-pé-ra-tu-re. Le e finit sa syllabe et se prononce « é » : il prend un accent aigu.'),
    Mb('u12-cui-304', 3, T, 'Le vendredi soir, nous achetons des crêpes à', 'e…porter', 'emporter', '.', 'Devant le p, on écrit m au lieu de n : em-por-ter. Les lèvres se ferment pour dire m, puis p.'),
    Ss('u12-cui-305', 3, T, 'Ma première', 'le…on', 'leçon', 'de cuisine a lieu mercredi avec un vrai chef.', 'Devant le o, le c a besoin d\'une cédille pour faire « s » : une leçon. Sans elle, on lirait « lecon », avec « k ».'),
    Gu('u12-cui-306', 3, T, 'Après le repas, nous', 'ran…ons', 'rangeons', 'les verres dans le placard.', 'Devant le o, on glisse un e pour garder le g doux : nous rangeons. Sans lui, on lirait « rangons ».'),
    Sa('u12-cui-307', 3, T, 'La paella est un plat', 't…pique', 'typique', 'de l\'Espagne.', 'Typique vient du grec et prend un y qui se prononce « i », comme dans « type », de la même famille.'),
    Ti('u12-cui-308', 3, T, 'Quand l\'eau arrive à', 'ébulli…ion', 'ébullition', ', je plonge les pâtes dans la casserole.', 'Ébullition finit par -tion, la fin la plus fréquente. Le t s\'y prononce « s ». L\'eau fait alors de grosses bulles.'),
    Ob('u12-cui-309', 3, T, 'Avec des', 'cis…x', 'ciseaux', 'de cuisine, je coupe les herbes en petits brins.', 'Les ciseaux finissent par -eau, comme un couteau. Au pluriel, les mots en -eau prennent un x.'),
    In('u12-cui-310', 3, T, 'Quand il fait beau, nous prenons le petit-déjeuner', 'deh…', 'dehors', '.', 'Dehors finit par un s muet, comme « hors », caché dans le mot : de-hors. Il ne change jamais.'),

    // Palier 4 : saisie, les pièges de toutes les cartes
    Mu('u12-cui-401', 4, T, 'Ce miel de fleurs est très', 'dou…', 'doux', 'sur la langue.', 'Piège : au féminin, on dit « douce », mais le masculin finit par un x muet. Retiens-le avec « roux » et « rousse ».'),
    Do('u12-cui-402', 4, T, 'Par la fenêtre de la cuisine, on', 'a…erçoit', 'aperçoit', 'le potager de mamie.', 'Piège : apercevoir n\'a qu\'un p, alors que ap- double souvent la consonne. C\'est une exception de la carte.'),
    Ac('u12-cui-403', 4, T, 'Je sers les parts de flan avec une', 'p…lle', 'pelle', 'à tarte.', 'Piège : pas d\'accent sur un e suivi d\'une consonne double. On écrit pelle, comme « belle » sur la carte.'),
    Mb('u12-cui-404', 4, T, 'Le boulanger', 'e…fourne', 'enfourne', 'ses baguettes à cinq heures du matin.', 'Piège : devant le f, on garde le n : il enfourne, il met au four. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    Ss('u12-cui-405', 4, T, 'Mon', 'cou…in', 'cousin', 'Malo prépare un couscous pour toute la famille.', 'Piège : un seul s entre deux voyelles chante « z » : mon cousin. Avec deux s, ce serait un coussin !'),
    Gu('u12-cui-406', 4, T, 'Pour la randonnée, je remplis ma', '…ourde', 'gourde', 'd\'eau fraîche.', 'Piège : devant o, le g est déjà dur. Pas besoin de u juste après lui : une gourde, comme une goutte.'),
    Sa('u12-cui-407', 4, T, 'Sur les tomates rôties, mamie parsème quelques brins de', '…ym', 'thym', 'du jardin.', 'Piège : on entend seulement « tin », mais ce nom venu du grec cache deux lettres savantes : un th et un y, le thym.'),
    Ti('u12-cui-408', 4, T, 'Avant de cuisiner, papa part faire quelques', 'commi…ions', 'commissions', 'à l\'épicerie.', 'Piège : les verbes en -mettre donnent -ssion, comme permettre → permission. C\'est pareil pour commission.'),
    Ai('u12-cui-409', 4, T, 'Tandis que le pain cuit, le chat', 'somm…', 'sommeille', 'au coin du four.', 'Piège : ici, c\'est un verbe, le chat sommeille. Fin longue, -eille. Le nom, lui, est court : le sommeil.'),
    In('u12-cui-410', 4, T, 'Le dimanche, mes sœurs et moi cuisinons', 'ensem…', 'ensemble', '.', 'Piège : ensemble est invariable. Même avec un sujet au pluriel, il ne prend jamais de s : nous cuisinons ensemble.')
  ]);
})();
