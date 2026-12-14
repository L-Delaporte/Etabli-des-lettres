/** Thème mythes : phrases des terres 9 à 12 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'mythes';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const L = LettresBank.form('us-10', 'us-ail-eil');
  const I = LettresBank.form('us-11', 'us-invariables');
  // Terre 12 : toutes les cartes de la route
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
    // Palier 1 : QCM, -eau des noms masculins, au et o bien connus
    O('u9-myt-101', 1, T, 'Jason et les Argonautes naviguent sur un grand', 'bat…', 'bateau', 'nommé Argo.', 'C\'est un nom masculin qui finit par le son « o » : comme oiseau ou chapeau, il s\'écrit avec -eau.', ['bato', 'batau', 'bateaut']),
    O('u9-myt-102', 1, T, 'Le magicien Gandalf porte un grand', 'chap…', 'chapeau', 'bleu et pointu.', 'Pense à « chapelier », celui qui fait les chapeaux : la famille garde le e. On écrit donc -eau.', ['chapo', 'chapau', 'chapot']),
    O('u9-myt-103', 1, T, 'Le phénix est un', 'ois…', 'oiseau', 'de légende aux plumes rouge et or.', 'Un nom masculin qui finit par le son « o » s\'écrit très souvent -eau. Pense aussi à « oiselet ».', ['oisau', 'oiso', 'oiseaut']),
    O('u9-myt-104', 1, T, 'Le dieu Éole offre à Ulysse un', 'cad…', 'cadeau', 'étonnant.', 'Cadeau est un nom masculin qui finit par le son « o » : on l\'écrit -eau, comme un gâteau.', ['cado', 'cadau', 'cadot']),
    O('u9-myt-105', 1, T, 'La déesse Sif a des cheveux d\'un', 'j…ne', 'jaune', 'éclatant.', 'Au milieu du mot, le son « o » s\'écrit ici au, comme dans « sauce ». Retiens : j-au-ne.', ['jone', 'jeaune', 'jône']),
    O('u9-myt-106', 1, T, 'Le dieu Râ traverse le ciel d\'Égypte, de l\'', '…be', 'aube', 'jusqu\'au soir.', 'Aube commence par au, comme automne ou autre. Ce petit mot est à mémoriser : au-be.', ['obe', 'eaube', 'haube']),
    O('u9-myt-107', 1, T, 'Le dieu Apollon garde un', 'troup…', 'troupeau', 'de belles vaches.', 'Troupeau est un nom masculin qui finit par le son « o » : on écrit -eau. Pense à « une troupe ».', ['troupo', 'troupau', 'troupot']),
    O('u9-myt-108', 1, T, 'Dans le jardin des Hespérides poussent des', 'p…mmes', 'pommes', 'd\'or.', 'Au milieu du mot, le son « o » s\'écrit souvent avec un simple o : pomme, comme pommier.', ['paummes', 'peaummes', 'pômmes']),
    O('u9-myt-109', 1, T, 'Athéna porte une chouette perchée sur l\'', 'ép…le', 'épaule', '.', 'Au milieu du mot, le son « o » s\'écrit ici au : é-pau-le. C\'est un mot à mémoriser, comme « jaune ».', ['épole', 'épeaule', 'épôle']),
    O('u9-myt-110', 1, T, 'Thor tient son', 'mart…', 'marteau', 'magique, appelé Mjöllnir.', 'Pense à « marteler », frapper au marteau : la famille garde le e. On écrit donc -eau.', ['marto', 'martau', 'marteaut']),

    // Palier 2 : saisie, mots fréquents
    O('u9-myt-201', 2, T, 'Odin a deux', 'corb…x', 'corbeaux', 'qui lui racontent les nouvelles du monde.', 'Un corbeau finit par -eau, comme un oiseau. Au pluriel, on ajoute un x : des corbeaux.'),
    O('u9-myt-202', 2, T, 'La déesse Éos ouvre les portes du ciel pour annoncer l\'', '…rore', 'aurore', '.', 'Aurore commence par au, comme aube ou automne. C\'est un mot à mémoriser : au-ro-re.'),
    O('u9-myt-203', 2, T, 'Le berger Pâris garde ses', 'agn…x', 'agneaux', 'sur le mont Ida.', 'Pense à « agnelet » : la famille garde le e. Un agneau finit par -eau, et prend un x au pluriel.'),
    O('u9-myt-204', 2, T, 'Les Grecs disaient que Déméter fait mûrir les fruits en', '…tomne', 'automne', '.', 'Automne commence par au, comme auteur ou aurore. Ce mot est à mémoriser : au-tom-ne.'),
    O('u9-myt-205', 2, T, 'Athéna a tissé elle-même sa belle', 'r…be', 'robe', 'brodée.', 'Au milieu du mot, le son « o » s\'écrit ici avec un simple o : une robe, comme une rose.'),
    O('u9-myt-206', 2, T, 'Le dieu Thot écrit avec un', 'ros…', 'roseau', 'taillé en pointe.', 'Roseau est un nom masculin qui finit par le son « o » : il s\'écrit donc -eau, comme bateau.'),
    O('u9-myt-207', 2, T, 'Le cheval Pégase peut', 's…ter', 'sauter', 'par-dessus les nuages.', 'Sauter s\'écrit avec au, comme « un saut » et « une sauterelle » : toute la famille garde au.'),
    O('u9-myt-208', 2, T, 'Les dauphins de Poséidon bondissent sur tous les', '…céans', 'océans', 'du monde.', 'Océan commence par un simple o, comme orange ou olive. C\'est un mot à mémoriser : o-cé-an.'),
    O('u9-myt-209', 2, T, 'Pour éclairer les chemins, la déesse Hécate tient un', 'flamb…', 'flambeau', 'dans chaque main.', 'Flambeau est un nom masculin qui finit par « o » : on écrit -eau. Pense à « flamber ».'),
    O('u9-myt-210', 2, T, 'Lina colle dans son cahier une', 'phot…', 'photo', 'du grand Sphinx de Gizeh.', 'Photo finit par un simple o, comme vélo ou radio. C\'est le mot « photographie » en plus court.'),

    // Palier 3 : saisie, mots plus longs
    O('u9-myt-301', 3, T, 'Zeus se change en', 'taur…', 'taureau', 'blanc pour approcher la princesse Europe.', 'Taureau commence par au et finit par -eau, comme bateau : tau-reau. C\'est un mot à mémoriser.'),
    O('u9-myt-302', 3, T, 'Le dieu égyptien Khnoum est un', 'p…tier', 'potier', 'qui façonne les humains dans l\'argile.', 'Pense à « un pot » et à « la poterie » : toute la famille s\'écrit avec un simple o.'),
    O('u9-myt-303', 3, T, 'À peine sorti de son', 'berc…', 'berceau', ', le bébé Hermès invente la lyre.', 'Berceau est un nom masculin qui finit par le son « o » : on écrit -eau. Pense à « bercer ».'),
    O('u9-myt-304', 3, T, 'Le dieu Horus a la tête d\'un', 'f…con', 'faucon', '.', 'Au milieu du mot, le son « o » s\'écrit ici au : fau-con. C\'est un mot à mémoriser.'),
    O('u9-myt-305', 3, T, 'Aphrodite arrive sur le rivage, portée par un grand', 'c…quillage', 'coquillage', '.', 'Pense à « une coque » et à « une coquille » : toute la famille s\'écrit avec un simple o.'),
    O('u9-myt-306', 3, T, 'Sous le volcan Etna, Héphaïstos fait fondre le bronze dans un énorme', 'ch…dron', 'chaudron', '.', 'Pense à « chaud » : un chaudron sert à faire chauffer. Comme dans « chaud », le son « o » s\'écrit au.'),
    O('u9-myt-307', 3, T, 'Dans les mythes nordiques, Asgard est le', 'roy…me', 'royaume', 'des dieux.', 'Au milieu du mot, le son « o » s\'écrit ici au : roy-au-me. C\'est un mot à mémoriser.'),
    O('u9-myt-308', 3, T, 'Le dieu égyptien Sobek a une tête de', 'cr…codile', 'crocodile', '.', 'Au milieu du mot, on écrit ici un simple o, deux fois de suite : cro-co-di-le.'),
    O('u9-myt-309', 3, T, 'Artémis protège chaque animal', 's…vage', 'sauvage', 'de la forêt.', 'Au milieu du mot, le son « o » s\'écrit ici au : sau-va-ge. C\'est un mot à mémoriser.'),
    O('u9-myt-310', 3, T, 'Déguisés en voyageurs, Zeus et Hermès frappent à toutes les portes du', 'ham…', 'hameau', 'avant d\'être accueillis par Baucis.', 'Un hameau est un tout petit village. C\'est un nom masculin qui finit par le son « o » : on écrit -eau, comme château.'),

    // Palier 4 : saisie, pièges (nom féminin, -au, -ot, pluriels en x)
    O('u9-myt-401', 4, T, 'Le dieu égyptien Amon est souvent peint avec la', 'p…', 'peau', 'bleue.', 'Piège ! Un nom féminin ne finit jamais en -eau, sauf l\'eau et la peau. On écrit donc « la peau ».'),
    O('u9-myt-402', 4, T, 'La flûte de Pan est faite de plusieurs', 'tuy…x', 'tuyaux', 'de longueurs différentes.', 'Piège ! Tuyau s\'écrit avec -au, sans e. Au pluriel, il prend un x : des tuyaux.'),
    O('u9-myt-403', 4, T, 'Le collier de la déesse Freyja est un', 'joy…', 'joyau', 'merveilleux.', 'Piège ! Joyau finit par -au, sans e, comme tuyau. Ce mot est à mémoriser ; au pluriel : des joyaux.'),
    O('u9-myt-404', 4, T, 'Apollon passe pour l\'un des plus', 'b…x', 'beaux', 'dieux de l\'Olympe.', 'Piège ! Beau finit par -eau, comme dans « beauté ». Au pluriel, il prend un x et pas un s : beaux.'),
    O('u9-myt-405', 4, T, 'Thor a un très', 'gr…s', 'gros', 'appétit : il peut manger un bœuf entier.', 'Pense au féminin « grosse » : on y entend le s. « Gros » s\'écrit donc avec un simple o et un s muet.'),
    O('u9-myt-406', 4, T, 'Le héros Héraclès accomplit douze', 'trav…x', 'travaux', 'célèbres.', 'Piège ! Un travail, des travaux : la fin -ail devient -aux, sans e. On n\'écrit jamais « traveaux ».'),
    O('u9-myt-407', 4, T, 'Aux jeux d\'Olympie, les athlètes lancent le', 'javel…', 'javelot', '.', 'Piège ! Ici, le son « o » final s\'écrit -ot, avec un t muet, comme dans « sabot ». Mot à mémoriser.'),
    O('u9-myt-408', 4, T, 'Quand Héraclès porte le ciel à sa place, le géant Atlas fait enfin une', 'p…se', 'pause', '.', 'Piège ! Une pause, c\'est un arrêt : elle s\'écrit avec au. La « pose », c\'est la façon de se tenir.'),
    O('u9-myt-409', 4, T, 'Face à la devinette du Sphinx, Œdipe fait', 'zér…', 'zéro', 'faute.', 'Piège ! Zéro finit par un simple o, pas par -eau, comme numéro ou vélo. C\'est un mot à mémoriser.'),
    O('u9-myt-410', 4, T, 'Rejeté par la mer sur l\'île des Phéaciens, Ulysse goûte enfin un long', 'rep…', 'repos', 'sous les oliviers.', 'Piège ! Repos est un nom masculin, mais il ne finit pas par -eau. Pense à « reposer » : un simple o, puis un s muet.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une devant le nom
    L('u10-myt-101', 1, T, 'Le berger Aristée soigne une', 'ab…', 'abeille', 'tombée de la ruche.', 'Avec « une », la fin est longue : une abeille, avec -eille. Ce nom féminin finit par -lle.', ['abeil', 'abeile', 'abeye']),
    L('u10-myt-102', 1, T, 'Sur son île, Ulysse a un', 'rév…', 'réveil', 'plein de surprises.', 'Avec « un », la fin est courte : un réveil, sans e final. C\'est un nom masculin.', ['réveille', 'réveile', 'révei']),
    L('u10-myt-103', 1, T, 'Le coiffeur du roi Midas aperçoit une', 'or…', 'oreille', 'd\'âne sous son bonnet.', 'Avec « une », la fin est longue : une oreille, avec -eille, comme une abeille.', ['oreil', 'oreile', 'aureille']),
    L('u10-myt-104', 1, T, 'Héphaïstos fabrique un', 'faut…', 'fauteuil', 'd\'or pour sa mère Héra.', 'Avec « un », la fin est courte : un fauteuil, avec -euil, sans e final.', ['fauteuille', 'fauteil', 'fauteuile']),
    L('u10-myt-105', 1, T, 'Apollon choisit une', 'f…', 'feuille', 'de laurier pour sa couronne.', 'Avec « une », la fin est longue : une feuille, avec -euille. Ce nom féminin finit par -lle.', ['feuil', 'feille', 'feuile']),
    L('u10-myt-106', 1, T, 'À Olympie, le vainqueur reçoit une couronne, pas une', 'méd…', 'médaille', '.', 'Avec « une », la fin est longue : une médaille, avec -aille. Ce nom féminin finit par -lle.', ['médail', 'médaile', 'médaye']),
    L('u10-myt-107', 1, T, 'Hypnos est le dieu grec du', 'somm…', 'sommeil', '.', 'On dit « le sommeil » : c\'est un nom masculin, donc la fin est courte, -eil, comme un réveil.', ['sommeille', 'someil', 'sommeile']),
    L('u10-myt-108', 1, T, 'La déesse égyptienne Héqet ressemble à une', 'gren…', 'grenouille', '.', 'Avec « une », la fin est longue : une grenouille, avec -ouille. Ce nom féminin finit par -lle.', ['grenouil', 'grenouile', 'grenoulle']),
    L('u10-myt-109', 1, T, 'Les visiteurs entrent dans le temple d\'Athéna par un haut', 'port…', 'portail', '.', 'Avec « un », la fin est courte : un portail, avec -ail, sans e final. Pense à « une porte ».', ['portaille', 'portaile', 'portai']),
    L('u10-myt-110', 1, T, 'Déméter porte une', 'corb…', 'corbeille', 'remplie d\'épis et de fruits.', 'Avec « une », la fin est longue : une corbeille, avec -eille, comme une abeille.', ['corbeil', 'corbeile', 'corbeye']),

    // Palier 2 : saisie, noms courants
    L('u10-myt-201', 2, T, 'Thétis tient le petit Achille par le talon, pas par un', 'ort…', 'orteil', '.', 'Avec « un », la fin est courte : un orteil, avec -eil, sans e final, comme un réveil.'),
    L('u10-myt-202', 2, T, 'Le toit de la cabane de Baucis est couvert d\'une', 'p…', 'paille', 'bien sèche.', 'Avec « une », la fin est longue : une paille, avec -aille. Ce nom féminin finit par -lle.'),
    L('u10-myt-203', 2, T, 'Hermès raconte son voyage à Zeus sans oublier un', 'dét…', 'détail', '.', 'Avec « un », la fin est courte : un détail, avec -ail, sans e final, comme un portail.'),
    L('u10-myt-204', 2, T, 'Le géant Atlas est d\'une', 't…', 'taille', 'immense.', 'Avec « une », la fin est longue : une taille, avec -aille, comme une paille ou une médaille.'),
    L('u10-myt-205', 2, T, 'Baucis attend ses invités sur le', 's…', 'seuil', 'de sa petite maison.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, comme un fauteuil.'),
    L('u10-myt-206', 2, T, 'Un', 'écur…', 'écureuil', 'nommé Ratatosk court le long du grand arbre Yggdrasil.', 'Avec « un », la fin est courte : un écureuil, avec -euil, comme un fauteuil. Pas de e final.'),
    L('u10-myt-207', 2, T, 'Le palais de Poséidon est décoré d\'un', 'cor…', 'corail', 'rouge.', 'Avec « un », la fin est courte : un corail, avec -ail, sans e final, comme un détail.'),
    L('u10-myt-208', 2, T, 'Sur la queue du dieu marin Triton brille une', 'éc…', 'écaille', 'argentée.', 'Avec « une », la fin est longue : une écaille, avec -aille. Ce nom féminin finit par -lle.'),
    L('u10-myt-209', 2, T, 'Sur le navire Argo, Tiphys tient le', 'gouvern…', 'gouvernail', '.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme un portail.'),
    L('u10-myt-210', 2, T, 'Aucun cheval n\'est', 'par…', 'pareil', 'à Sleipnir, qui a huit pattes.', 'Pareil se rapporte à « aucun cheval », un masculin : la fin est courte, -eil. Au féminin : pareille.'),

    // Palier 3 : saisie, noms et verbes
    L('u10-myt-301', 3, T, 'Le paon, oiseau d\'Héra, ouvre sa queue comme un', 'évent…', 'éventail', '.', 'Avec « un », la fin est courte : un éventail, avec -ail. Il n\'y a pas de e à la fin.'),
    L('u10-myt-302', 3, T, 'Le dieu nordique Heimdall', 'surv…', 'surveille', 'le pont arc-en-ciel qui mène chez les dieux.', 'C\'est un verbe : il surveille. Pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-myt-303', 3, T, 'La lyre, faite d\'une carapace de tortue, est une', 'trouv…', 'trouvaille', 'du jeune Hermès.', 'Avec « une », la fin est longue : une trouvaille, avec -aille, comme une médaille.'),
    L('u10-myt-304', 3, T, 'La déesse Hestia', 'v…', 'veille', 'sur le feu de chaque maison grecque.', 'C\'est un verbe : elle veille. Les verbes prennent toujours la fin longue : -eille.'),
    L('u10-myt-305', 3, T, 'Apollon et Poséidon ont bâti une haute', 'mur…', 'muraille', 'autour de la ville de Troie.', 'Avec « une », la fin est longue : une muraille, avec -aille. Pense à « un mur ».'),
    L('u10-myt-306', 3, T, 'Le chant des Muses', 'émerv…', 'émerveille', 'tous les dieux de l\'Olympe.', 'C\'est un verbe : le chant émerveille. Les verbes prennent toujours la fin longue : -eille.'),
    L('u10-myt-307', 3, T, 'Le dieu Pan protège le', 'bét…', 'bétail', 'dans les prés de la montagne.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme un portail.'),
    L('u10-myt-308', 3, T, 'Prométhée cache une braise dans un', 'fen…', 'fenouil', 'creux pour l\'offrir aux humains.', 'Avec « un », la fin est courte : un fenouil, avec -ouil, sans e final. C\'est une plante à tige creuse.'),
    L('u10-myt-309', 3, T, 'Dans le bois sacré, un oiseau', 'gaz…', 'gazouille', 'pour saluer Artémis.', 'C\'est un verbe : l\'oiseau gazouille. Pour les verbes, c\'est toujours la fin longue : -ouille.'),
    L('u10-myt-310', 3, T, 'Chaque matin, sur l\'Olympe, Zeus réunit autour de lui un grand', 'cons…', 'conseil', 'des dieux.', 'Le mot « grand » s\'intercale, mais c\'est bien « un conseil » : nom masculin, fin courte -eil, sans e final.'),

    // Palier 4 : saisie, pièges (-ueil, portefeuille, verbes, adjectif)
    L('u10-myt-401', 4, T, 'Le roi Alcinoos réserve à Ulysse un', 'acc…', 'accueil', 'chaleureux.', 'Piège ! Après c, on écrit -ueil et pas -euil, pour garder le son « k » : un accueil, un recueil.'),
    L('u10-myt-402', 4, T, 'Noé lit un', 'rec…', 'recueil', 'des plus beaux mythes d\'Égypte.', 'Piège ! Après c, on écrit -ueil pour garder le son « k ». Et avec « un », pas de e final : un recueil.'),
    L('u10-myt-403', 4, T, 'La déesse Idunn', 'cu…', 'cueille', 'les pommes qui gardent les dieux toujours jeunes.', 'Piège ! C\'est un verbe, donc fin longue. Après c, on écrit -ueille pour garder le son « k ».'),
    L('u10-myt-404', 4, T, 'Sans', 'org…', 'orgueil', ', le sage Chiron partage tout son savoir.', 'Piège ! Après g, on écrit -ueil et pas -euil, pour garder le g dur : l\'orgueil, comme l\'accueil.'),
    L('u10-myt-405', 4, T, 'Athéna se déguise en', 'vi…', 'vieille', 'dame pour parler à Arachné.', 'Piège ! Vieille est un adjectif féminin, accordé avec « dame » : il prend la fin longue, -eille.'),
    L('u10-myt-406', 4, T, 'Dans son', 'portef…', 'portefeuille', ', Noé garde une image du cheval Pégase.', 'Piège ! C\'est un nom masculin, mais il garde la fin longue -euille, car il est fait du mot « feuille ».'),
    L('u10-myt-407', 4, T, 'Un archéologue', 'f…', 'fouille', 'le sol pour retrouver le temple d\'Apollon.', 'Piège ! C\'est un verbe : il fouille. Pour les verbes, c\'est toujours la fin longue : -ouille.'),
    L('u10-myt-408', 4, T, 'Nuit et jour, dans sa forge brûlante, Héphaïstos', 'trav…', 'travaille', 'le bronze des dieux.', 'Piège ! Le nom « un travail » a la fin courte, mais ici c\'est un verbe : il travaille, avec la fin longue -aille.'),
    L('u10-myt-409', 4, T, 'Grâce au fil d\'Ariane, Thésée se', 'débr…', 'débrouille', 'très bien dans le labyrinthe.', 'Piège ! C\'est un verbe : il se débrouille. Pour les verbes, on écrit toujours la fin longue : -ouille.'),
    L('u10-myt-410', 4, T, 'Au matin, la déesse Éos', 'rév…', 'réveille', 'les dieux encore plongés dans le sommeil.', 'Piège ! Le nom « un réveil » a la fin courte, mais ici c\'est un verbe : Éos réveille, avec la fin longue -eille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-myt-101', 1, T, 'Sur l\'Olympe, les dieux restent', 'toujour…', 'toujours', 'jeunes.', 'Toujours est invariable et finit toujours par un s. Range-le avec jamais et depuis, les mots en s.', ['toujour', 'toujourt', 'toujourd']),
    I('u11-myt-102', 1, T, 'La lance du dieu Odin ne manque', 'jam…', 'jamais', 'sa cible.', 'Jamais est un mot invariable qui finit par -ais, avec un s muet. Range-le avec toujours et depuis.', ['jamai', 'jamait', 'jamés']),
    I('u11-myt-103', 1, T, 'Le centaure Chiron a', 'beauc…', 'beaucoup', 'd\'élèves célèbres.', 'Beaucoup commence comme « beau » et finit par un p muet, comme trop. Ce mot ne change jamais.', ['beaucou', 'beaucoud', 'beaucoups']),
    I('u11-myt-104', 1, T, 'Pénélope attend', 'longtem…', 'longtemps', 'le retour d\'Ulysse.', 'Longtemps est fait de « long » et de « temps » : il garde le p et le s muets de « temps ».', ['longtemp', 'longtems', 'longtant']),
    I('u11-myt-105', 1, T, 'Athéna est la plus sage', 'parm…', 'parmi', 'les dieux grecs.', 'Parmi finit par un i, sans s ni t. Ce petit mot invariable ne change jamais.', ['parmis', 'parmit', 'parmie']),
    I('u11-myt-106', 1, T, 'Les Grecs racontent ces mythes', 'depui…', 'depuis', 'près de trois mille ans.', 'Depuis est invariable et finit par un s muet, comme puis. Range-le avec toujours et jamais.', ['depui', 'depuit', 'depuix']),
    I('u11-myt-107', 1, T, 'Thésée déroule le fil d\'Ariane,', 'ensui…', 'ensuite', 'il le suit pour ressortir.', 'Ensuite est invariable et finit par -te, comme « suite ». Pense : en-suite, ce qui vient après.', ['ensuit', 'ensuitte', 'ensuis']),
    I('u11-myt-108', 1, T, 'Ulysse voyage', 'pend…', 'pendant', 'dix ans avant de revoir Ithaque.', 'Pendant finit par un t muet, comme souvent et maintenant. Ce mot invariable ne change jamais.', ['pendan', 'pendent', 'pendand']),
    I('u11-myt-109', 1, T, 'Zeus se change', 'souv…', 'souvent', 'en animal pour visiter la Terre.', 'Souvent finit par -ent avec un t muet, comme pendant et maintenant, les mots invariables en t.', ['souvant', 'souven', 'souvents']),
    I('u11-myt-110', 1, T, 'Lina sait', 'mainten…', 'maintenant', 'que Mars est le nom romain du dieu Arès.', 'Maintenant finit par un t muet, comme pendant et souvent. Ce mot invariable ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenants']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-myt-201', 2, T, 'Lina a lu', 'hi…', 'hier', 'soir l\'histoire du cheval Pégase.', 'Hier est un mot invariable court à mémoriser : h-i-e-r, avec un h muet au début.'),
    I('u11-myt-202', 2, T, 'Le dieu Râ reviendra', 'dem…', 'demain', 'matin dans sa barque de lumière.', 'Demain finit par -ain, comme « main ». Ce mot invariable ne prend jamais de s ni de t.'),
    I('u11-myt-203', 2, T, 'Le roi Midas trouve vite qu\'il a', 'tro…', 'trop', 'd\'or autour de lui.', 'Trop finit par un p muet, comme beaucoup. Range-le avec les mots invariables qui finissent par p.'),
    I('u11-myt-204', 2, T, 'Perséphone revient : les fleurs vont', 'bient…', 'bientôt', 'pousser.', 'Bientôt est fait de « bien » et de « tôt » : il garde l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-myt-205', 2, T, 'Héraclès est', 'ass…', 'assez', 'fort pour porter le ciel un moment.', 'Assez finit par -ez, comme « nez ». C\'est un mot invariable à mémoriser, avec deux s.'),
    I('u11-myt-206', 2, T, 'Le dieu Thot est', 'tr…s', 'très', 'savant : il a inventé l\'écriture.', 'Très est invariable : il finit par -ès, avec un accent grave et un s muet, comme « près ».'),
    I('u11-myt-207', 2, T, 'Le temple d\'Athéna se dresse', 'enc…', 'encore', 'sur l\'Acropole.', 'Encore est invariable et finit par -ore, avec un e muet à la fin. Il ne prend jamais de s.'),
    I('u11-myt-208', 2, T, 'Dès sa naissance, Athéna porte', 'dé…', 'déjà', 'son casque.', 'Déjà prend deux accents : un accent aigu sur le é et un accent grave sur le à final. Mot à mémoriser.'),
    I('u11-myt-209', 2, T, 'Pégase s\'envole', 've…', 'vers', 'le sommet de l\'Olympe.', 'Vers finit par un s muet. Ne le confonds pas avec « vert », la couleur, ni avec « verre ».'),
    I('u11-myt-210', 2, T, 'Orphée voyage', 'av…', 'avec', 'les Argonautes et chante pour eux.', 'Avec finit par un c qu\'on entend bien. Ce mot invariable ne change jamais : a-v-e-c.'),

    // Palier 3 : saisie, mots faits de petits mots
    I('u11-myt-301', 3, T, 'Les Égyptiens croyaient', 'autref…', 'autrefois', 'que le ciel était une déesse nommée Nout.', 'Autrefois est fait de « autre » et de « fois » : il garde le s de « fois ». Il ne change jamais.'),
    I('u11-myt-302', 3, T, 'Hermès vole vite', 'malg…', 'malgré', 'le vent contraire.', 'Malgré finit par un é accentué, sans e ni s. Ce mot invariable est à mémoriser : mal-gré.'),
    I('u11-myt-303', 3, T, 'Les Athéniens choisissent', 'plut…', 'plutôt', 'l\'olivier d\'Athéna que la source de Poséidon.', 'Plutôt est fait de « plus » et de « tôt » : il prend l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-myt-304', 3, T, 'La déesse Iris porte', 'part…', 'partout', 'les messages des dieux.', 'Partout finit par un t muet, comme « tout ». Pense : par-tout. Ce mot ne change jamais.'),
    I('u11-myt-305', 3, T, 'Les dieux nordiques habitent Asgard ; les humains vivent', 'aill…', 'ailleurs', ', à Midgard.', 'Ailleurs finit par un s muet, comme toujours. Ce mot invariable s\'écrit avec deux l.'),
    I('u11-myt-306', 3, T, 'Baucis et Philémon ne laissent personne', 'deh…', 'dehors', ': ils ouvrent leur porte.', 'Dehors finit par un s muet, comme « hors ». Pense : de-hors. Ce mot ne change jamais.'),
    I('u11-myt-307', 3, T, 'Hermès est', 'pres…', 'presque', 'aussi rapide que la lumière.', 'Presque finit par -que, comme le petit mot « que ». Ce mot invariable ne prend jamais de s.'),
    I('u11-myt-308', 3, T, 'Le grand Sphinx de Gizeh a', 'envir…', 'environ', 'quatre mille cinq cents ans.', 'Environ finit par -on, sans lettre muette. Ce mot invariable est à mémoriser : en-vi-ron.'),
    I('u11-myt-309', 3, T, 'Athéna prend', 'parf…', 'parfois', 'l\'apparence d\'un vieil ami pour aider Télémaque.', 'Parfois est fait de « par » et de « fois » : il garde le s de « fois », comme autrefois.'),
    I('u11-myt-310', 3, T, 'Orphée prend sa lyre, et', 'al…', 'alors', 'les arbres se penchent pour écouter.', 'Alors finit par un s muet, comme dehors. Ce mot invariable ne change jamais : a-l-o-r-s.'),

    // Palier 4 : saisie, pièges et homophones
    I('u11-myt-401', 4, T, 'Grâce à Prométhée, les humains savent', 'désorm…', 'désormais', 'allumer un feu.', 'Désormais finit comme jamais, par -ais avec un s muet. Il veut dire « à partir de maintenant ».'),
    I('u11-myt-402', 4, T, 'Zeus descend', 'quelquef…', 'quelquefois', 'sur Terre, déguisé en voyageur.', 'Quelquefois s\'écrit en un seul mot et garde le s de « fois », comme parfois et autrefois.'),
    I('u11-myt-403', 4, T, 'Loki est farceur ;', 'cepend…', 'cependant', ', il sait aussi tirer les dieux d\'embarras.', 'Cependant finit par -ant avec un t muet, comme pendant, qu\'on entend dedans : ce-pendant.'),
    I('u11-myt-404', 4, T, 'Le dieu Bès est tout petit ;', 'pourt…', 'pourtant', ', il protège toute la maison.', 'Pourtant finit par -ant avec un t muet. Pense : pour-tant, comme « tant ». Il ne change jamais.'),
    I('u11-myt-405', 4, T, 'Zeus lève la main et la pluie cesse', 'aussit…', 'aussitôt', '.', 'Aussitôt est fait de « aussi » et de « tôt » : il garde l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-myt-406', 4, T, 'La déesse Freyja aime', 'aut…', 'autant', 'les chats que les bijoux.', 'Autant commence par au et finit par -ant avec un t muet. Ce mot invariable ne change jamais.'),
    I('u11-myt-407', 4, T, 'Les nymphes vivent tout', 'pr…', 'près', 'des rivières et des fontaines.', 'Piège ! Près, qui veut dire « pas loin », prend un accent grave et un s. Ne le confonds pas avec « prêt ».'),
    I('u11-myt-408', 4, T, 'Héraclès soulève le rocher', 's…', 'sans', 'le moindre effort.', 'Piège ! Sans, le contraire de « avec », s\'écrit -ans. Ne le confonds pas avec « sang » ni « cent ».'),
    I('u11-myt-409', 4, T, 'Avant de bâtir Rome, Romulus trace d\'', 'ab…', 'abord', 'un sillon tout autour de la future ville.', 'Piège ! D\'abord ne prend jamais de s, même s\'il finit par une consonne muette : c\'est un d, comme dans « bord ».'),
    I('u11-myt-410', 4, T, 'Sleipnir galope', 'tellem…', 'tellement', 'vite qu\'il dépasse le vent.', 'Tellement est un adverbe en -ment, fait sur « telle » avec deux l. Comme presque tous les adverbes, il est invariable.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-myt-101', 1, T, 'Ilia de Mourom devient le plus', 'gran…', 'grand', 'héros de Kiev.', 'Au féminin, on dit « grande » : on y entend le d. Le mot « grand » finit donc par un d muet.', ['gran', 'grant', 'grans']),
    Do('u12-myt-102', 1, T, 'La déesse Bastet a la tête d\'une', 'cha…e', 'chatte', '.', 'Pense au masculin « chat » : au féminin, le t se double, comme cadet, cadette. On écrit chatte.', ['chate', 'châte', 'chatt']),
    Ac('u12-myt-103', 1, T, 'Râ est le dieu égyptien de la', 'lumi…re', 'lumière', 'et du soleil.', 'Coupe : lu-miè-re. Devant la syllabe « re » au e muet, on écrit è, comme dans « rivière ».', ['lumiére', 'lumiere', 'lumiêre']),
    Mb('u12-myt-104', 1, T, 'Sous un olivier, Athéna se repose à l\'', 'o…bre', 'ombre', '.', 'Devant le b, on écrit m au lieu de n : l\'ombre, comme le nombre. Les lèvres se ferment.', ['onbre', 'ombe', 'hombre']),
    Ss('u12-myt-105', 1, T, 'Le dieu nordique Loki sait se changer en', 'poi…on', 'poisson', '.', 'Entre deux voyelles, il faut deux s pour entendre « s » : poisson. Avec un seul s, le mot change !', ['poison', 'poiçon', 'poisçon']),
    Gu('u12-myt-106', 1, T, 'Asclépios est le dieu grec qui sait', '…érir', 'guérir', 'toutes les maladies.', 'Devant é, il faut un u pour garder le g dur : gu-é-rir. Sans le u, on lirait « jérir ».', ['gérir', 'ghérir', 'guairir']),
    Sa('u12-myt-107', 1, T, 'La déesse égyptienne Taouret ressemble à un', '…ippopotame', 'hippopotame', '.', 'Ce mot vient du grec « hippos », le cheval : il commence par un h muet et prend deux p.', ['ippopotame', 'hipopotame', 'hypopotame']),
    Ti('u12-myt-108', 1, T, 'Pour les Égyptiens, l\'écriture est une', 'inven…', 'invention', 'du dieu Thot.', 'Pense au verbe « inventer » : il contient un t. Le nom s\'écrit donc avec -tion : invention.', ['invension', 'invenssion', 'invencion']),
    Ob('u12-myt-109', 1, T, 'Chiron est un', 'cent…re', 'centaure', 'sage, mi-homme, mi-cheval.', 'Au milieu du mot, le son « o » s\'écrit ici au : cen-tau-re. C\'est un mot à mémoriser.', ['centore', 'centeaure', 'santaure']),
    Ai('u12-myt-110', 1, T, 'Sur la plage, Lina trouve une', 'bout…', 'bouteille', 'ornée d\'un dessin de Poséidon.', 'Avec « une », la fin est longue : une bouteille, avec -eille, comme une abeille.', ['bouteil', 'bouteile', 'boutteille']),

    // Palier 2 : saisie
    Mu('u12-myt-201', 2, T, 'Nettoyer les écuries d\'Augias en un jour est un bel', 'exploi…', 'exploit', 'd\'Héraclès.', 'Pense au verbe « exploiter » : on y entend le t. Le mot « exploit » finit donc par un t muet.'),
    Do('u12-myt-202', 2, T, 'Thor fait gronder le', 'to…erre', 'tonnerre', 'en roulant dans son char.', 'Tonnerre double le n, comme le verbe « tonner ». Il double aussi le r : ton-ner-re.'),
    Ac('u12-myt-203', 2, T, 'Le petit dieu Éros tire une', 'fl…che', 'flèche', 'qui rend amoureux.', 'Coupe : flè-che. Devant la syllabe « che » au e muet, on écrit è, comme dans « mèche ».'),
    Mb('u12-myt-204', 2, T, 'Psyché allume une', 'la…pe', 'lampe', 'pour voir le visage d\'Éros.', 'Devant le p, on écrit m au lieu de n : une lampe, comme une rampe. Les lèvres se ferment.'),
    Ss('u12-myt-205', 2, T, 'Apollon donne au jeune Orphée sa première', 'le…on', 'leçon', 'de lyre.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : une leçon, comme un garçon.'),
    Gu('u12-myt-206', 2, T, 'Néphélé est une nymphe que Zeus a faite avec un', 'nua…e', 'nuage', '.', 'Devant e, le g est doux comme un j : un nuage. Pas besoin d\'ajouter une lettre.'),
    Sa('u12-myt-207', 2, T, 'Selon la légende, le héros Cadmos apporte l\'', 'al…abet', 'alphabet', 'aux Grecs.', 'Ce mot vient des lettres grecques alpha et bêta : le son « f » s\'y écrit ph, comme dans « photo ».'),
    Ti('u12-myt-208', 2, T, 'Le poète Ovide raconte la', 'transforma…', 'transformation', 'de Daphné en laurier.', 'Pense à « transformer » : les noms en « -ation » s\'écrivent avec -tion, la fin la plus fréquente.'),
    Ai('u12-myt-209', 2, T, 'Dans ce musée, un', 'vitr…', 'vitrail', 'coloré montre le char du Soleil.', 'Avec « un », la fin est courte : un vitrail, avec -ail, sans e final. Pense à « une vitre ».'),
    In('u12-myt-210', 2, T, 'Après un long voyage, Jason rapporte', 'enf…', 'enfin', 'la Toison d\'or.', 'Enfin est fait de « en » et de « fin » : rien après le n. Ce mot invariable ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-myt-301', 3, T, 'Avant le', 'dépar…', 'départ', 'des Argonautes, Orphée chante pour donner du courage.', 'Pense au verbe « partir » : on y entend le t. Le mot « départ » finit donc par un t muet.'),
    Do('u12-myt-302', 3, T, 'Un', 'gri…on', 'griffon', ', mi-aigle, mi-lion, garde l\'or des montagnes du Nord.', 'Griffon prend deux f, comme « une griffe » et « griffer » : toute la famille double le f.'),
    Ac('u12-myt-303', 3, T, 'Le grand Sphinx regarde le soleil se lever sur le', 'd…sert', 'désert', '.', 'Coupe : dé-sert. Le e qui finit la première syllabe se prononce « é » : il prend un accent aigu.'),
    Mb('u12-myt-304', 3, T, 'La flamme', 'oly…pique', 'olympique', 'est allumée en Grèce, à Olympie.', 'Devant le p, on écrit m au lieu de n : olympique, comme Olympie. Ici, « ym » se prononce « in ».'),
    Ss('u12-myt-305', 3, T, 'Ersa, la déesse de la', 'ro…ée', 'rosée', ', est une fille de Zeus et de la Lune.', 'Entre deux voyelles, un seul s chante « z » : la rosée, comme une rose. Avec deux s, on entendrait « s ».'),
    Gu('u12-myt-306', 3, T, 'Chaque', 'villa…ois', 'villageois', 'apporte des fruits au temple de Déméter.', 'Devant o, il faut un e pour garder le g doux : villageois, comme un pigeon. Pense à « village ».'),
    Sa('u12-myt-307', 3, T, 'Chaque soir, la barque du dieu Râ descend derrière l\'', '…orizon', 'horizon', '.', 'Horizon commence par un h muet, qu\'on retrouve dans « horizontal ». C\'est un mot à mémoriser.'),
    Ti('u12-myt-308', 3, T, 'Chaque été, l\'', 'inonda…', 'inondation', 'du Nil, offerte par le dieu Hâpy, rend la terre fertile.', 'Pense à « inonder » : les noms en « -ation » s\'écrivent avec -tion, comme « natation ».'),
    Ob('u12-myt-309', 3, T, 'Après un terrible', 'n…frage', 'naufrage', ', Ulysse est rejeté seul sur le rivage des Phéaciens.', 'Au début du mot, le son « o » s\'écrit ici au : nau-fra-ge. Ce mot savant vient du latin « navis », le navire.'),
    In('u12-myt-310', 3, T, 'Le dieu Apollon aime', 'surt…', 'surtout', 'la musique et la poésie.', 'Surtout est fait de « sur » et de « tout » : il garde le t muet de « tout ». Il ne change jamais.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-myt-401', 4, T, 'Les Grecs écoutent avec', 'respe…', 'respect', 'les avis de la déesse Athéna.', 'Piège ! Pense à « respecter » : on y entend le c et le t. « Respect » finit par deux lettres muettes.'),
    Do('u12-myt-402', 4, T, 'Le Parthénon se dresse sur une', 'co…ine', 'colline', 'au-dessus d\'Athènes.', 'Piège ! Colline prend deux l, mais un seul n : col-li-ne. C\'est un mot à mémoriser.'),
    Ac('u12-myt-403', 4, T, 'Le', 'v…rger', 'verger', 'du roi Alcinoos donne des fruits toute l\'année.', 'Piège ! Coupe : ver-ger. Le r se prononce dans la même syllabe que le e : pas d\'accent.'),
    Mb('u12-myt-404', 4, T, 'La lyre d\'Orphée peut', 'e…chanter', 'enchanter', 'même les pierres.', 'Piège ! Devant le c, on écrit n : enchanter. Le m vient devant m, b et p ; ailleurs, presque toujours n.'),
    Ss('u12-myt-405', 4, T, 'Apollon voyage sur un char tiré par des', '…ygnes', 'cygnes', '.', 'Piège ! Devant y, le c se prononce « s » : un cygne, l\'oiseau blanc. Le « signe », lui, est une marque.'),
    Gu('u12-myt-406', 4, T, 'Le dieu Hermès est un messager', 'infati…able', 'infatigable', '.', 'Piège ! « Fatiguer » prend un u, mais devant a le g est déjà dur : infatigable s\'écrit sans u.'),
    Sa('u12-myt-407', 4, T, 'Pour le spectacle sur les Muses, la classe répète une', '…orégraphie', 'chorégraphie', '.', 'Piège ! Dans ce mot grec, ch se prononce « k », comme dans « chorale », et ph se prononce « f ».'),
    Ti('u12-myt-408', 4, T, 'Chaque victoire est l\'', 'occa…', 'occasion', 'de remercier les dieux par des chants.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « décision ». Et oc- double le c.'),
    Ai('u12-myt-409', 4, T, 'L\'été, Hélios', 'ensol…', 'ensoleille', 'toute la Grèce.', 'Piège ! Le nom « soleil » a la fin courte, mais ici c\'est un verbe : il prend la fin longue, -eille.'),
    In('u12-myt-410', 4, T, 'Baucis partage', 'volonti…', 'volontiers', 'son repas avec les voyageurs.', 'Volontiers finit toujours par un s muet, même au singulier. Ce mot invariable est à mémoriser.')
  ]);
})();
