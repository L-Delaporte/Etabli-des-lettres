/** Thème espace : phrases des terres 9 à 12 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'espace';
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
    O('u9-esp-101', 1, T, 'Le', 'vaiss…', 'vaisseau', 'spatial s\'approche doucement de la station.', 'C\'est un nom masculin qui finit par le son « o » : comme bateau ou oiseau, il s\'écrit avec -eau.', ['vaissau', 'vaisso', 'vaisseo']),
    O('u9-esp-102', 1, T, 'Les astronautes ont planté un', 'drap…', 'drapeau', 'sur le sol de la Lune.', 'Un nom masculin qui finit par « o » s\'écrit très souvent -eau, comme chapeau ou bateau.', ['drapo', 'drapau', 'drapeaut']),
    O('u9-esp-103', 1, T, 'Vu de la Terre, le Soleil paraît', 'j…ne', 'jaune', 'dans le ciel bleu.', 'Au milieu du mot, le son « o » s\'écrit ici au, comme dans « sauce ». Retiens : j-au-ne.', ['jone', 'jeaune', 'jaunne']),
    O('u9-esp-104', 1, T, 'Un', 'nouv…', 'nouveau', 'satellite a été lancé ce matin.', 'Pense à « nouvelle » : la famille garde le e. Au masculin, le mot finit donc par -eau : nouveau.', ['nouvo', 'nouvau', 'nouveaut']),
    O('u9-esp-105', 1, T, 'L\'', 'astron…te', 'astronaute', 'enfile son scaphandre avant la sortie.', 'Le mot vient de « astro » (étoile) et « naute » (navigateur), comme dans « nautique » : on écrit au.', ['astronote', 'astroneaute', 'astronôte']),
    O('u9-esp-106', 1, T, 'Le professeur nous montre une', 'vidé…', 'vidéo', 'du décollage de la fusée.', 'Vidéo finit par un simple o, comme radio ou photo. Ce mot est à mémoriser : v-i-d-é-o.', ['vidéau', 'vidéeau', 'vidéot']),
    O('u9-esp-107', 1, T, 'Une', '…rore', 'aurore', 'boréale colore le ciel en vert au-dessus du pôle.', 'Aurore commence par au, comme automne ou auteur. C\'est un mot à mémoriser : au-ro-re.', ['orore', 'eaurore', 'haurore']),
    O('u9-esp-108', 1, T, 'Depuis la station spatiale, la Terre ressemble à un', 'gl…be', 'globe', 'bleu.', 'Au milieu du mot, le son « o » s\'écrit souvent avec un simple o, comme dans « tomate » : globe.', ['glaube', 'gleaube', 'glôbe']),
    O('u9-esp-109', 1, T, 'La station spatiale porte d\'immenses', 'pann…x', 'panneaux', 'solaires.', 'Un nom masculin en -eau, comme bateau. Au pluriel, il prend un x : un panneau, des panneaux.', ['pannaux', 'pannox', 'panneaus']),
    O('u9-esp-110', 1, T, 'Le', 'm…teur', 'moteur', 'de la fusée crache une longue flamme.', 'Au milieu du mot, on écrit ici un simple o. Pense à la « moto » et à « motoriser » : la famille garde le o.', ['mauteur', 'meauteur', 'motteur']),

    // Palier 2 : saisie, mots fréquents
    O('u9-esp-201', 2, T, 'Saturne est entourée de grands', 'ann…x', 'anneaux', 'de glace et de poussière.', 'Un anneau finit par -eau, comme bateau. Au pluriel, on ajoute un x : des anneaux.'),
    O('u9-esp-202', 2, T, 'En', '…tomne', 'automne', ', les nuits plus longues laissent plus de temps pour observer les étoiles.', 'Automne commence par au, comme auteur ou aurore. Ce mot est à mémoriser : au-tom-ne.'),
    O('u9-esp-203', 2, T, 'La Lune se trouve à environ 384 000', 'kil…mètres', 'kilomètres', 'de la Terre.', 'Le mot est formé de « kilo » et de « mètre ». Kilo finit par un simple o, comme vélo.'),
    O('u9-esp-204', 2, T, 'Le télescope envoie un', 'faisc…', 'faisceau', 'laser vers la Lune.', 'Faisceau est un nom masculin qui finit par le son « o » : comme rideau, il s\'écrit avec -eau.'),
    O('u9-esp-205', 2, T, 'Le centre de contrôle parle à l\'équipage par', 'radi…', 'radio', '.', 'Radio finit par un simple o, comme vidéo ou piano. C\'est un mot à mémoriser : r-a-d-i-o.'),
    O('u9-esp-206', 2, T, 'La Lune tourne', '…tour', 'autour', 'de la Terre en environ vingt-sept jours.', 'Autour commence par au, comme autre ou auto. Pense à « tour » : la Lune fait le tour de la Terre.'),
    O('u9-esp-207', 2, T, 'L\'observatoire est construit sur un', 'plat…', 'plateau', ', loin des lumières de la ville.', 'Plateau est un nom masculin qui finit par « o » : on écrit -eau, comme gâteau ou château.'),
    O('u9-esp-208', 2, T, 'Dans la station, l\'astronaute écrit avec un', 'styl…', 'stylo', 'spécial.', 'Stylo finit par un simple o, comme vélo ou piano. C\'est un mot à mémoriser : s-t-y-l-o.'),
    O('u9-esp-209', 2, T, 'Le scaphandre est bien serré sur chaque', 'ép…le', 'épaule', 'de l\'astronaute.', 'Au milieu du mot, le son « o » s\'écrit ici au, comme dans « sauce » : é-pau-le. Mot à mémoriser.'),
    O('u9-esp-210', 2, T, 'Un', 'rés…', 'réseau', 'de satellites permet de se repérer partout sur la Terre.', 'Réseau est un nom masculin qui finit par le son « o » : il s\'écrit donc -eau, comme bateau.'),

    // Palier 3 : saisie, mots plus longs
    O('u9-esp-301', 3, T, 'En apesanteur, le', 'cerv…', 'cerveau', 'de l\'astronaute doit apprendre où sont le haut et le bas.', 'Cerveau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des cerveaux.'),
    O('u9-esp-302', 3, T, 'Sur la porte de la fusée, on lit le', 'numér…', 'numéro', 'de la mission.', 'Numéro finit par un simple o, comme zéro ou vélo. C\'est un mot à mémoriser : nu-mé-ro.'),
    O('u9-esp-303', 3, T, 'À l\'', '…be', 'aube', ', la planète Vénus brille encore au-dessus de l\'horizon.', 'Aube commence par au, comme aurore, autre ou auteur. Ce petit mot est à mémoriser : au-be.'),
    O('u9-esp-304', 3, T, 'En une heure et demie, la station survole presque tous les', 'fus…x', 'fuseaux', 'horaires de la Terre.', 'On dit « un fuseau horaire » : c\'est un nom masculin en -eau, comme bateau. Au pluriel, il prend un x : des fuseaux.'),
    O('u9-esp-305', 3, T, 'Un', 'chari…t', 'chariot', 'transporte les outils jusqu\'au pied de la fusée.', 'Le son « o » final s\'écrit ici -ot, avec un t muet, comme dans robot ou escargot. Mot à mémoriser.'),
    O('u9-esp-306', 3, T, 'Par temps de brume, un large', 'hal…', 'halo', 'lumineux entoure parfois la Lune.', 'Halo est un nom masculin, mais il finit par un simple o, comme vélo ou piano. C\'est un mot à mémoriser : h-a-l-o.'),
    O('u9-esp-307', 3, T, 'L\'', '…teur', 'auteur', 'de ce livre sur les comètes est une astronome.', 'Auteur commence par au, comme automne ou aurore. C\'est un mot à mémoriser : au-teur.'),
    O('u9-esp-308', 3, T, 'Dans la fusée, les astronautes respirent de l\'', '…xygène', 'oxygène', 'gardé dans des réservoirs.', 'Oxygène commence par un simple o, comme orbite ou orange. Ce mot savant est à mémoriser.'),
    O('u9-esp-309', 3, T, 'Le phare du robot projette un mince', 'pinc…', 'pinceau', 'de lumière sur les rochers de Mars.', 'Un pinceau de lumière, c\'est un rayon étroit. Le nom est masculin et finit par « o » : on l\'écrit -eau, comme bateau.'),
    O('u9-esp-310', 3, T, 'Les', 'ch…ssures', 'chaussures', 'de l\'astronaute ont des semelles très épaisses.', 'Chaussure s\'écrit avec au, comme le verbe « chausser ». Toute la famille garde au : chaussette.'),

    // Palier 4 : saisie, pièges (noms féminins, -au, pluriels)
    O('u9-esp-401', 4, T, 'Dans la station, la', 'p…', 'peau', 'des astronautes devient très sèche.', 'Piège : un nom féminin ne finit jamais en -eau, sauf l\'eau et la peau ! On écrit donc « la peau ».'),
    O('u9-esp-402', 4, T, 'Des', 'tuy…x', 'tuyaux', 'transportent l\'eau dans toute la station.', 'Piège : tuyau s\'écrit avec -au, pas -eau. Au pluriel, il prend un x : des tuyaux.'),
    O('u9-esp-403', 4, T, 'Le', 'noy…', 'noyau', 'de la comète est fait de glace et de poussière.', 'Piège : noyau finit par -au, comme tuyau. Ce mot est à mémoriser : noy-au, et au pluriel « noyaux ».'),
    O('u9-esp-404', 4, T, 'Jupiter est un astre si', 'gr…s', 'gros', 'qu\'il contiendrait plus de mille Terres.', 'Pense au féminin « grosse » : on y entend un o simple. Le mot « gros » s\'écrit donc avec o et un s muet.'),
    O('u9-esp-405', 4, T, 'Cette nébuleuse brille d\'une jolie couleur', 'm…ve', 'mauve', '.', 'Piège : mauve s\'écrit avec au, comme la fleur du même nom. C\'est un mot à mémoriser : m-au-ve.'),
    O('u9-esp-406', 4, T, 'De toutes les planètes,', '…cune', 'aucune', 'n\'est plus chaude que Vénus.', 'Aucune commence par au, comme autre ou aussi. Pense à « aucun » : le son « o » s\'y écrit déjà au.'),
    O('u9-esp-407', 4, T, 'Un', 'fl…', 'flot', 'de particules venues du Soleil frappe sans cesse la Terre.', 'Piège : flot est masculin mais ne finit pas par -eau. Pense à « flotter », où l\'on entend le t : un flot, avec un t muet.'),
    O('u9-esp-408', 4, T, 'Avec ses anneaux, Saturne est le plus beau', 'joy…', 'joyau', 'du système solaire.', 'Piège : malgré « beau » juste avant, joyau finit par -au, comme tuyau et noyau. Au pluriel : des joyaux.'),
    O('u9-esp-409', 4, T, 'Ce soir, le télescope nous offre de très', 'b…x', 'beaux', 'spectacles.', 'Piège : beau finit par -eau. Au pluriel, il prend un x et pas un s : de beaux spectacles.'),
    O('u9-esp-410', 4, T, 'Pour une étude, des savants ont comparé deux astronautes', 'jum…x', 'jumeaux', ': l\'un est resté près d\'un an dans l\'espace, l\'autre sur la Terre.', 'Piège : au féminin, on dit « jumelle », mais le masculin finit par -eau, comme bateau. Au pluriel, il prend un x : des jumeaux.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une devant le nom
    L('u10-esp-101', 1, T, 'Chaque étoile du ciel est un', 'sol…', 'soleil', 'très lointain.', 'Avec « un », la fin est courte : un soleil, comme un réveil. Il n\'y a pas de e à la fin.', ['soleille', 'solei', 'soleile']),
    L('u10-esp-102', 1, T, 'En lisant Micromégas, je rêve des anneaux de Saturne, une vraie', 'merv…', 'merveille', '.', 'Avec « une », la fin est longue : une merveille, comme une abeille. Ce nom féminin finit par -lle.', ['merveil', 'merveile', 'merveye']),
    L('u10-esp-103', 1, T, 'Le', 'trav…', 'travail', 'des astronautes commence tôt le matin.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme dans « un éventail ».', ['travaille', 'travaile', 'travai']),
    L('u10-esp-104', 1, T, 'L\'astronaute reçoit une', 'méd…', 'médaille', 'pour sa mission réussie.', 'Avec « une », la fin est longue : -aille, comme une paille. Ce nom féminin finit par -lle.', ['médail', 'médaile', 'médaye']),
    L('u10-esp-105', 1, T, 'Le pilote s\'attache dans son', 'faut…', 'fauteuil', 'avant le décollage.', 'Avec « son », c\'est un nom masculin : la fin est courte, un fauteuil, sans e final, comme un seuil.', ['fauteuille', 'fauteil', 'fautueil']),
    L('u10-esp-106', 1, T, 'Sur une', 'f…', 'feuille', ', Lina dessine les huit planètes du système solaire.', 'Avec « une », la fin est longue : une feuille, avec -euille. Ce nom féminin finit par -lle.', ['feuil', 'feille', 'feuile']),
    L('u10-esp-107', 1, T, 'Dans la station, un', 'rév…', 'réveil', 'sonne pour lancer la journée.', 'Avec « un », la fin est courte : un réveil, sans e. Le verbe, lui, prend la forme longue : il se réveille.', ['réveille', 'réveile', 'révei']),
    L('u10-esp-108', 1, T, 'L\'astronaute vérifie sa', 'bout…', 'bouteille', 'd\'air avant de sortir.', 'Avec « sa », c\'est un nom féminin : la fin est longue, -eille, comme une abeille.', ['bouteil', 'bouteile', 'boutteille']),
    L('u10-esp-109', 1, T, 'Avec ce casque, l\'astronaute entend la radio dans une seule', 'or…', 'oreille', '.', 'C\'est une oreille : avec « une », la fin est longue, -eille, comme une abeille ou une bouteille.', ['oreil', 'oreile', 'aureille']),
    L('u10-esp-110', 1, T, 'Ce soir, la Lune pleine et orange ressemble à une', 'citr…', 'citrouille', '.', 'Avec « une », la fin est longue : une citrouille, avec -ouille, comme une grenouille.', ['citrouil', 'citrouile', 'citrouye']),

    // Palier 2 : saisie, noms courants
    L('u10-esp-201', 2, T, 'Après sa sortie dans l\'espace, l\'astronaute a besoin de', 'somm…', 'sommeil', '.', 'On dit « le sommeil » : c\'est un nom masculin, donc la fin est courte, -eil, comme un réveil.'),
    L('u10-esp-202', 2, T, 'Le', 'port…', 'portail', 'de l\'observatoire s\'ouvre à la tombée de la nuit.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme un travail.'),
    L('u10-esp-203', 2, T, 'En apesanteur, les astronautes boivent avec une', 'p…', 'paille', '.', 'Avec « une », la fin est longue : une paille, avec -aille. Ce nom féminin finit par -lle.'),
    L('u10-esp-204', 2, T, 'Dans sa botte, l\'astronaute bouge chaque', 'ort…', 'orteil', 'pour se réchauffer.', 'On dit « un orteil » : c\'est un nom masculin, donc la fin est courte, -eil, sans e, comme un réveil.'),
    L('u10-esp-205', 2, T, 'Le commandant donne un', 'cons…', 'conseil', 'à la jeune astronaute.', 'Avec « un », la fin est courte : un conseil, comme un soleil. Il n\'y a pas de e à la fin.'),
    L('u10-esp-206', 2, T, 'La', 't…', 'taille', 'd\'une étoile peut dépasser cent fois celle du Soleil.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille, comme une paille.'),
    L('u10-esp-207', 2, T, 'L\'astronaute s\'arrête sur le', 's…', 'seuil', 'du sas avant de sortir.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, comme un fauteuil.'),
    L('u10-esp-208', 2, T, 'Un petit train transporte la fusée sur des', 'r…s', 'rails', 'jusqu\'au pas de tir.', 'On dit « un rail » : nom masculin, donc fin courte, -ail. Au pluriel, on ajoute un s : des rails.'),
    L('u10-esp-209', 2, T, 'Aucun cratère de la Lune n\'est', 'par…', 'pareil', 'à un autre.', 'Pareil se rapporte à « aucun cratère », un masculin : la fin est courte, -eil. Au féminin : pareille.'),
    L('u10-esp-210', 2, T, 'Le télescope montre chaque', 'dét…', 'détail', 'des cratères lunaires.', 'On dit « un détail » : c\'est un nom masculin, donc la fin est courte, -ail, comme un portail.'),

    // Palier 3 : saisie, noms et verbes
    L('u10-esp-301', 3, T, 'Une fois en orbite, les grands panneaux solaires se déploient en', 'évent…', 'éventail', '.', 'Ici, pas de déterminant devant le mot : pense à « un éventail ». C\'est un nom masculin, donc la fin est courte, -ail, sans e.'),
    L('u10-esp-302', 3, T, 'La', 'v…', 'veille', 'du décollage, l\'équipage se repose.', 'Avec « la », c\'est un nom féminin : la fin est longue, -eille, comme une abeille.'),
    L('u10-esp-303', 3, T, 'Cette petite météorite est une belle', 'trouv…', 'trouvaille', 'pour le musée.', 'Avec « une », la fin est longue : une trouvaille, avec -aille, comme une médaille.'),
    L('u10-esp-304', 3, T, 'Au centre de contrôle, l\'ingénieur', 'surv…', 'surveille', 'les écrans toute la nuit.', 'C\'est un verbe : il surveille. Pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-esp-305', 3, T, 'Le ciel rempli d\'étoiles', 'émerv…', 'émerveille', 'les enfants du club.', 'C\'est un verbe : le ciel émerveille. Les verbes prennent toujours la fin longue : -eille.'),
    L('u10-esp-306', 3, T, 'Depuis l\'espace, à l\'œil nu, on ne distingue pas la longue', 'mur…', 'muraille', 'de Chine.', 'Avec « la », c\'est un nom féminin : la fin est longue, une muraille, avec -aille, comme une paille.'),
    L('u10-esp-307', 3, T, 'Mars doit sa couleur rouge à une sorte de', 'r…', 'rouille', 'présente dans ses roches.', 'Le déterminant est loin : pense à « la rouille ». C\'est un nom féminin, donc la fin est longue, -ouille, comme une grenouille.'),
    L('u10-esp-308', 3, T, 'Les astronautes mangent des', 'nou…', 'nouilles', 'en sachet.', 'On dit « une nouille » : nom féminin, donc fin longue, -ouille. Au pluriel : des nouilles.'),
    L('u10-esp-309', 3, T, 'Ce soir, la', 'gris…', 'grisaille', 'cache les étoiles, mais le ciel sera bientôt clair.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille, comme une paille.'),
    L('u10-esp-310', 3, T, 'Une grande', 'f…', 'faille', 'traverse la surface de Mars sur des milliers de kilomètres.', 'Avec « une », la fin est longue : une faille, avec -aille, comme une médaille.'),

    // Palier 4 : saisie, pièges (-ueil, portefeuille, verbes, adjectif)
    L('u10-esp-401', 4, T, 'À leur retour, les astronautes reçoivent un', 'acc…', 'accueil', 'joyeux.', 'Piège : après c, on écrit -ueil et pas -euil, pour garder le son « k » : un accueil, un recueil.'),
    L('u10-esp-402', 4, T, 'Elle lit un', 'rec…', 'recueil', 'de poèmes sur les étoiles.', 'Piège : après c, on écrit -ueil pour garder le son « k ». Et avec « un », pas de e final : un recueil.'),
    L('u10-esp-403', 4, T, 'L\'astronaute garde une photo de sa famille dans son', 'portef…', 'portefeuille', '.', 'Piège : c\'est un nom masculin, mais il garde la fin longue -euille, car il est fait du mot « feuille ».'),
    L('u10-esp-404', 4, T, 'Dans la serre de la station, on', 'cu…', 'cueille', 'des salades poussées en apesanteur.', 'Piège : c\'est un verbe, donc fin longue. Après c, on écrit -ueille pour garder le son « k » : on cueille.'),
    L('u10-esp-405', 4, T, 'Le robot', 'f…', 'fouille', 'le sol de Mars à la recherche de traces d\'eau.', 'Piège : c\'est un verbe, il fouille. Pour les verbes, c\'est toujours la fin longue : -ouille.'),
    L('u10-esp-406', 4, T, 'Même la nuit, le petit robot martien', 'trav…', 'travaille', 'sans relâche.', 'Piège : on entend comme « le travail », mais ici c\'est le verbe : le robot travaille. Les verbes prennent toujours la fin longue, -aille.'),
    L('u10-esp-407', 4, T, 'Sans l\'aide du centre de contrôle, l\'équipage se', 'débr…', 'débrouille', 'très bien.', 'Piège : c\'est un verbe, il se débrouille. Pour les verbes, on écrit toujours la fin longue : -ouille.'),
    L('u10-esp-408', 4, T, 'Sur la Lune, l\'astronaute s\'', 'agen…', 'agenouille', 'pour ramasser une pierre.', 'C\'est un verbe de la famille de « genou » : il s\'agenouille. Fin longue -ouille, comme tous les verbes.'),
    L('u10-esp-409', 4, T, 'La lumière de cette', 'vi…', 'vieille', 'étoile a voyagé pendant des siècles.', 'Piège : vieille est un adjectif féminin, comme dans « une vieille étoile » : il prend la fin longue -eille.'),
    L('u10-esp-410', 4, T, 'Dès que sonne son réveil, l\'astronaute se', 'rév…', 'réveille', 'et salue la Terre par le hublot.', 'Piège : la phrase contient le nom « un réveil », sans e. Mais ici c\'est le verbe : il se réveille, avec la fin longue -eille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-esp-101', 1, T, 'Les étoiles brillent', 'toujour…', 'toujours', 'au-dessus de nous, même en plein jour.', 'Toujours est invariable et finit toujours par un s. Range-le avec jamais et depuis, les mots en s.', ['toujour', 'toujourt', 'toujourd']),
    I('u11-esp-102', 1, T, 'Le Petit Prince ne renonce', 'jam…', 'jamais', 'à une question qu\'il a posée.', 'Jamais est un mot invariable qui finit par -ais, avec un s muet. Range-le avec toujours et depuis.', ['jamai', 'jamait', 'jamè']),
    I('u11-esp-103', 1, T, 'Il y a', 'beauc…', 'beaucoup', 'd\'étoiles dans notre galaxie.', 'Beaucoup commence comme « beau » et finit par un p muet, comme trop. Ce mot ne change jamais.', ['beaucou', 'beaucoud', 'beaucoups']),
    I('u11-esp-104', 1, T, 'Les astronautes s\'entraînent', 'longtem…', 'longtemps', 'avant leur premier vol.', 'Longtemps est fait de « long » et de « temps » : il garde le p et le s muets de « temps ».', ['longtemp', 'longtems', 'longtant']),
    I('u11-esp-105', 1, T, 'Avec son télescope, Inès observe', 'auss…', 'aussi', 'la Lune ce soir.', 'Aussi est invariable : il s\'écrit avec deux s au milieu et finit par un simple i, sans lettre muette.', ['ausi', 'aussit', 'aussie']),
    I('u11-esp-106', 1, T, 'La station tourne autour de la Terre', 'depui…', 'depuis', 'plus de vingt ans.', 'Depuis est invariable et finit par un s muet, comme puis. Range-le avec toujours et jamais.', ['depui', 'depuit', 'depuix']),
    I('u11-esp-107', 1, T, 'La fusée monte d\'abord tout droit, et', 'ensui…', 'ensuite', 'elle penche vers l\'horizon.', 'Ensuite est invariable et finit par -te, comme « suite ». Pense : en-suite, ce qui vient après.', ['ensuit', 'ensuitte', 'ensuis']),
    I('u11-esp-108', 1, T, 'Les astronautes dorment dans un sac attaché', 'pend…', 'pendant', 'le vol.', 'Pendant finit par un t muet, comme souvent et maintenant. Ce mot invariable ne change jamais.', ['pendan', 'pendent', 'pendand']),
    I('u11-esp-109', 1, T, 'On voit', 'souv…', 'souvent', 'la station spatiale passer dans le ciel du soir.', 'Souvent finit par -ent avec un t muet, comme pendant et maintenant, les mots invariables en t.', ['souvant', 'souven', 'souvents']),
    I('u11-esp-110', 1, T, 'La fusée est prête : le décollage peut commencer', 'mainten…', 'maintenant', '.', 'Maintenant finit par un t muet, comme pendant et souvent. Ce mot invariable ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenants']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-esp-201', 2, T, 'L\'équipage est arrivé à la station', 'hi…', 'hier', 'soir.', 'Hier est un mot invariable court à mémoriser : h-i-e-r, avec un h muet au début.'),
    I('u11-esp-202', 2, T, 'Le télescope sera tourné vers Mars', 'dem…', 'demain', 'matin.', 'Demain finit par -ain, comme « main ». Ce mot invariable ne prend jamais de s ni de t.'),
    I('u11-esp-203', 2, T, 'Il fait', 'tro…', 'trop', 'froid sur Neptune pour y vivre.', 'Trop finit par un p muet, comme beaucoup. Range-le avec les mots invariables qui finissent par p.'),
    I('u11-esp-204', 2, T, 'La comète sera visible', 'bien…', 'bientôt', 'à l\'œil nu.', 'Bientôt est fait de « bien » et de « tôt » : il garde l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-esp-205', 2, T, 'Le ciel est', 'ass…', 'assez', 'clair pour voir la Voie lactée.', 'Assez finit par -ez, comme « nez ». C\'est un mot invariable à mémoriser, avec deux s.'),
    I('u11-esp-206', 2, T, 'Pluton est', 'tr…', 'très', 'loin du Soleil.', 'Très est invariable : il finit par -ès, avec un accent grave et un s muet, comme « près ».'),
    I('u11-esp-207', 2, T, 'Le robot roule', 'enc…', 'encore', 'sur Mars après des années de travail.', 'Encore est invariable et finit par -ore, avec un e muet à la fin, comme dans « aurore ».'),
    I('u11-esp-208', 2, T, 'À six ans, Noé connaissait', 'dé…', 'déjà', 'le nom de toutes les planètes.', 'Déjà prend deux accents : é au début et à à la fin. Ce mot invariable est à mémoriser.'),
    I('u11-esp-209', 2, T, 'La sonde file', 've…', 'vers', 'le bout du système solaire.', 'Vers finit par un s muet. Ne le confonds pas avec « vert », la couleur, ni avec « verre ».'),
    I('u11-esp-210', 2, T, 'L\'astronaute parle', 'av…', 'avec', 'sa famille par vidéo.', 'Avec finit par un c qu\'on entend bien. Ce mot invariable ne change jamais : a-v-e-c.'),

    // Palier 3 : saisie, mots composés de petits mots
    I('u11-esp-301', 3, T, 'On croyait', 'autref…', 'autrefois', 'que le Soleil tournait autour de la Terre.', 'Autrefois est fait de « autre » et de « fois » : il garde le s de « fois ». Il ne change jamais.'),
    I('u11-esp-302', 3, T, 'Le décollage a lieu', 'malg…', 'malgré', 'quelques nuages.', 'Malgré finit par un é accentué, sans e ni s. Ce mot invariable est à mémoriser : mal-gré.'),
    I('u11-esp-303', 3, T, 'Ce soir, nous observerons', 'plut…', 'plutôt', 'Jupiter que Mars.', 'Plutôt est fait de « plus » et de « tôt » : il prend l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-esp-304', 3, T, 'Des satellites tournent', 'part…', 'partout', 'autour de la Terre.', 'Partout finit par un t muet, comme « tout ». Pense : par-tout. Ce mot ne change jamais.'),
    I('u11-esp-305', 3, T, 'Les savants cherchent la vie', 'aill…', 'ailleurs', 'que sur la Terre.', 'Ailleurs finit par un s muet, comme toujours. Ce mot invariable s\'écrit avec deux l.'),
    I('u11-esp-306', 3, T, 'Pour réparer la station, l\'astronaute travaille', 'deh…', 'dehors', '.', 'Dehors finit par un s muet, comme « hors ». Pense : de-hors. Ce mot ne change jamais.'),
    I('u11-esp-307', 3, T, 'La fusée est', 'pres…', 'presque', 'prête à partir.', 'Presque finit par -que, comme le petit mot « que ». Ce mot invariable ne prend jamais de s.'),
    I('u11-esp-308', 3, T, 'La lumière du Soleil met', 'envir…', 'environ', 'huit minutes pour arriver jusqu\'à nous.', 'Environ finit par -on, sans lettre muette. Ce mot invariable est à mémoriser : en-vi-ron.'),
    I('u11-esp-309', 3, T, 'On voit', 'parf…', 'parfois', 'une étoile filante traverser le ciel.', 'Parfois est fait de « par » et de « fois » : il garde le s de « fois », comme autrefois.'),
    I('u11-esp-310', 3, T, 'Le compte à rebours arrive à zéro et', 'al…', 'alors', 'la fusée s\'élève.', 'Alors finit par un s muet, comme dehors. Ce mot invariable ne change jamais : a-l-o-r-s.'),

    // Palier 4 : saisie, pièges et homophones
    I('u11-esp-401', 4, T, 'Les nouveaux panneaux solaires donnent', 'désorm…', 'désormais', 'plus d\'énergie à la station.', 'Désormais finit comme jamais, par -ais avec un s muet. Il veut dire « à partir de maintenant ».'),
    I('u11-esp-402', 4, T, 'On aperçoit', 'quelquef…', 'quelquefois', 'une comète sans télescope.', 'Quelquefois s\'écrit en un seul mot et garde le s de « fois », comme parfois et autrefois.'),
    I('u11-esp-403', 4, T, 'Le ciel est nuageux ;', 'cepend…', 'cependant', 'la Lune reste visible.', 'Cependant finit par -ant avec un t muet, comme pendant, qu\'on entend dedans : ce-pendant.'),
    I('u11-esp-404', 4, T, 'Vénus est brûlante ;', 'pourt…', 'pourtant', 'elle est plus loin du Soleil que Mercure.', 'Pourtant finit par -ant avec un t muet. Pense : pour-tant, comme « tant ». Il ne change jamais.'),
    I('u11-esp-405', 4, T, 'La fusée décolle et disparaît', 'aussit…', 'aussitôt', 'dans les nuages.', 'Aussitôt est fait de « aussi » et de « tôt » : il garde l\'accent circonflexe et le t muet de « tôt ».'),
    I('u11-esp-406', 4, T, 'À la fin de la conférence, l\'astronaute répond', 'volonti…', 'volontiers', 'aux questions des élèves.', 'Piège : volontiers finit par -iers, avec un s muet, même quand il ne s\'agit que d\'une seule chose. Ce mot invariable ne change jamais.'),
    I('u11-esp-407', 4, T, 'Depuis la station, l\'astronaute voit les nuages de très', 'pr…', 'près', '.', 'Piège : près, qui veut dire « pas loin », prend un accent grave et un s. Ne le confonds pas avec « prêt ».'),
    I('u11-esp-408', 4, T, 'Dans l\'espace, on ne peut pas sortir', 's…', 'sans', 'son scaphandre.', 'Piège : sans, le contraire de « avec », s\'écrit -ans. Ne le confonds pas avec « sang » ni « cent ».'),
    I('u11-esp-409', 4, T, 'La station spatiale brille', 'parm…', 'parmi', 'les milliers d\'étoiles visibles ce soir.', 'Piège : parmi est suivi d\'un pluriel, mais il ne prend jamais de s, alors que jamais et toujours en ont un. Il s\'écrit p-a-r-m-i.'),
    I('u11-esp-410', 4, T, 'Saturne est', 'tellem…', 'tellement', 'peu dense qu\'elle flotterait sur l\'eau.', 'Tellement est un adverbe en -ment : il est invariable. Il vient de « telle », avec deux l.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-esp-101', 1, T, 'Pour travailler dans le noir, l\'astronaute fixe une lampe sur son', 'fron…', 'front', '.', 'Pense à la lampe « frontale » : on y entend le t. Le mot « front » finit donc par un t muet.', ['fron', 'frond', 'fronc']),
    Do('u12-esp-102', 1, T, 'Le Gun-Club rêve de viser la Lune, le', 'sate…ite', 'satellite', 'de la Terre.', 'Satellite prend deux l mais un seul t : sa-tel-li-te. C\'est un mot à mémoriser.', ['satelite', 'sattelite', 'sattellite']),
    Ac('u12-esp-103', 1, T, 'Les étoiles sont faites d\'une', 'mati…re', 'matière', 'très chaude appelée plasma.', 'Coupe : ma-tiè-re. Le e est suivi d\'une syllabe avec un e muet : il prend un accent grave.', ['matiére', 'matiere', 'matièrre']),
    Mb('u12-esp-104', 1, T, 'Loin des villes, le ciel', 'so…bre', 'sombre', 'laisse voir des milliers d\'étoiles.', 'Devant b, on écrit m et pas n : sombre, comme ombre et nombre. Les lèvres se ferment.', ['sonbre', 'sombe', 'sombrre']),
    Ss('u12-esp-105', 1, T, 'Entre Mars et Jupiter, une', '…einture', 'ceinture', 'd\'astéroïdes tourne autour du Soleil.', 'Devant e, le c se prononce « s » : ceinture, comme cerise. C\'est un mot à mémoriser avec un c.', ['seinture', 'sceinture', 'ceintture']),
    Gu('u12-esp-106', 1, T, 'Le sol de Mars est', 'ru…eux', 'rugueux', ', couvert de cailloux et de poussière rouge.', 'Devant e, il faut un u pour garder le g dur : ru-gu-eux. Sans le u, on lirait « rujeux ».', ['rugeux', 'rugueu', 'rugeu']),
    Sa('u12-esp-107', 1, T, 'La nuit, la Lune éclaire la mer comme un', '…are', 'phare', '.', 'Phare s\'écrit avec ph, qui se dit « f » : c\'est une lettre venue du grec, comme dans photo.', ['fare', 'phar', 'phart']),
    Ti('u12-esp-108', 1, T, 'Le décollage de la fusée donne une grande', 'émo…', 'émotion', 'au public.', 'On entend « sion », mais on écrit -tion, comme dans potion ou addition : é-mo-tion.', ['émossion', 'émosion', 'émocion']),
    Ob('u12-esp-109', 1, T, 'Les Anciens voyaient un', 'taur…', 'taureau', 'dans un groupe d\'étoiles.', 'Taureau commence par au et finit par -eau, comme bateau : tau-reau. C\'est un mot à mémoriser.', ['toreau', 'taurau', 'tauro']),
    Ai('u12-esp-110', 1, T, 'Sous les étoiles, une', 'gren…', 'grenouille', 'chante au bord de l\'étang de l\'observatoire.', 'Avec « une », la fin est longue : une grenouille, avec -ouille, comme une citrouille.', ['grenouil', 'grenouile', 'grenoulle']),

    // Palier 2 : saisie
    Mu('u12-esp-201', 2, T, 'Le', 'toi…', 'toit', 'de l\'observatoire s\'ouvre pour que le télescope vise le ciel.', 'Pense à « toiture » : on y entend le t. Le mot « toit » finit donc par un t muet.'),
    Do('u12-esp-202', 2, T, 'Grâce au télescope spatial, l\'image de la galaxie est très', 'ne…e', 'nette', '.', 'Pense au masculin « net » : au féminin, le t se double, comme cadet, cadette. On écrit nette.'),
    Ac('u12-esp-203', 2, T, 'Au', 'p…le', 'pôle', 'Sud, la nuit d\'hiver dure plusieurs mois.', 'Pôle prend un accent circonflexe sur le o. C\'est un mot à mémoriser ; « polaire », lui, n\'en a pas.'),
    Mb('u12-esp-204', 2, T, 'Sur la Lune, l\'', 'e…preinte', 'empreinte', 'd\'une botte reste intacte pendant des années.', 'Devant p, on écrit m et pas n : em-preinte, comme emporter. Les lèvres se ferment pour dire p.'),
    Ss('u12-esp-205', 2, T, 'La', 'ma…e', 'masse', 'de Jupiter dépasse celle de toutes les autres planètes réunies.', 'Entre deux voyelles, il faut deux s pour entendre « s » : masse. Avec un seul s, on lirait « maze ».'),
    Gu('u12-esp-206', 2, T, 'Les dunes de Mars ont la forme d\'une', 'va…e', 'vague', 'figée.', 'Devant e, il faut un u pour garder le g dur : va-gue. Sans le u, on lirait « vaje ».'),
    Ti('u12-esp-207', 2, T, 'Une', 'colli…', 'collision', 'entre deux galaxies fait naître de nouvelles étoiles.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans décision ou télévision.'),
    Ob('u12-esp-208', 2, T, 'Pendant la sortie, les astronautes font de courtes', 'p…ses', 'pauses', 'pour boire.', 'Pause s\'écrit avec au. Ne la confonds pas avec « pose », la façon de se tenir pour une photo.'),
    Ai('u12-esp-209', 2, T, 'Un', 'écur…', 'écureuil', 'grimpe sur le dôme de l\'observatoire.', 'Avec « un », la fin est courte : un écureuil, avec -euil, comme un fauteuil. Pas de e final.'),
    In('u12-esp-210', 2, T, 'Sais-tu', 'combi…', 'combien', 'de lunes tournent autour de Mars ?', 'Combien finit par -ien, comme « bien », avec un m devant b. Ce mot invariable ne prend jamais de s.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-esp-301', 3, T, 'Chaque', 'candida…', 'candidat', 'astronaute passe de longs tests avant d\'être choisi.', 'Pense à « candidature » : on y entend le t. Le mot « candidat » finit donc par un t muet.'),
    Do('u12-esp-302', 3, T, 'Pour démarrer les moteurs, le pilote doit', 'a…uyer', 'appuyer', 'sur un gros bouton.', 'Au début du mot, ap- double souvent la consonne : apporter, appuyer. On écrit deux p.'),
    Ac('u12-esp-303', 3, T, 'Il y a plus d\'un', 's…cle', 'siècle', ', des savants rêvaient déjà de voyager jusqu\'à la Lune.', 'Coupe : siè-cle. Le e est suivi d\'une syllabe avec un e muet (cle) : il prend un accent grave, comme dans « père ».'),
    Mb('u12-esp-304', 3, T, 'Autour de la Terre, un', 'cha…p', 'champ', 'magnétique nous protège des vents du Soleil.', 'Devant p, on écrit m et pas n : champ. Le p est muet, mais on le retrouve dans « champêtre ».'),
    Ss('u12-esp-305', 3, T, 'Chaque matin, la station', 're…oit', 'reçoit', 'des messages du centre de contrôle.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : il reçoit, comme un reçu.'),
    Gu('u12-esp-306', 3, T, 'Pour nous entraîner comme les astronautes, nous', 'plon…ons', 'plongeons', 'dans une grande piscine.', 'Devant o, il faut un e pour garder le g doux : nous plongeons, comme nous mangeons.'),
    Sa('u12-esp-307', 3, T, 'Pour calculer la route des fusées, les ingénieurs font des', 'ma…ématiques', 'mathématiques', '.', 'Mathématiques vient du grec et garde un th, qui se prononce « t ». C\'est un mot savant à mémoriser.'),
    Ti('u12-esp-308', 3, T, 'L\'', 'ascen…', 'ascension', 'de la fusée jusqu\'à l\'orbite dure moins de dix minutes.', 'Ascension finit par -sion, comme tension ou dimension, et commence par asc-. C\'est un mot à mémoriser.'),
    Ob('u12-esp-309', 3, T, 'Pour les savants, cette météorite est un vrai', 'trés…r', 'trésor', '.', 'Au milieu du mot, le son « o » s\'écrit ici avec un simple o : tré-sor. C\'est un mot à mémoriser.'),
    In('u12-esp-310', 3, T, 'Avec la lunette, Sacha voit', 'mie…', 'mieux', 'les cratères de la Lune.', 'Mieux finit par un x muet, comme « deux ». Ce mot invariable ne change jamais : m-i-e-u-x.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-esp-401', 4, T, 'En apesanteur, les astronautes boivent leur', 'sir…', 'sirop', 'à la paille, dans une poche fermée.', 'Piège : le verbe « siroter » fait penser à un t, mais sirop finit par un p muet. C\'est un mot à mémoriser.'),
    Do('u12-esp-402', 4, T, 'Ce grand musée', 'ho…ore', 'honore', 'les pionniers de la conquête spatiale.', 'Piège : honneur prend deux n, mais le verbe honorer n\'en prend qu\'un : le musée honore, comme honorable.'),
    Ac('u12-esp-403', 4, T, 'Dans le club d\'astronomie, chaque', 'él…ve', 'élève', 'dessine une comète.', 'Coupe : é-lè-ve. Le premier e dit « é » ; le second, devant une syllabe avec un e muet, prend un accent grave.'),
    Mb('u12-esp-404', 4, T, 'Les astronautes', 'e…ènent', 'emmènent', 'des fourmis pour les observer en apesanteur.', 'Piège : emmener est fait de « en » et de « mener ». Devant m, le n devient m : em-mè-nent, avec aussi un accent grave.'),
    Ss('u12-esp-405', 4, T, 'Dans la serre de la station, un', 'tourne…ol', 'tournesol', 'a fleuri en apesanteur.', 'Piège : un seul s entre deux voyelles, et pourtant on entend « s », car le mot est fait de « tourne » et de « sol », le soleil.'),
    Gu('u12-esp-406', 4, T, 'Un', 'diri…able', 'dirigeable', 'gonflé d\'hélium flotte au-dessus de l\'observatoire.', 'Devant a, il faut un e pour garder le g doux : diri-gea-ble, comme dans « nous mangeons ».'),
    Sa('u12-esp-407', 4, T, 'Sur les cartes du ciel, chaque planète a son', 's…mbole', 'symbole', '.', 'Symbole vient du grec et prend un y qui se dit « i ». Et devant b, on écrit m : sym-bo-le.'),
    Ai('u12-esp-408', 4, T, 'Au coucher, le disque', 'verm…', 'vermeil', 'du Soleil glisse derrière l\'horizon.', 'Vermeil veut dire « d\'un rouge vif ». Il se rapporte à « le disque », un masculin : la fin est courte, -eil. Au féminin : vermeille.'),
    In('u12-esp-409', 4, T, 'Avec le nouveau télescope, les astronomes verront', '…vantage', 'davantage', 'd\'étoiles.', 'Piège : davantage, qui veut dire « plus », s\'écrit en un seul mot, sans apostrophe. Ne le confonds pas avec « un avantage ».'),
    In('u12-esp-410', 4, T, 'Toutes les planètes ont au moins une lune,', 'horm…', 'hormis', 'Mercure et Vénus.', 'Hormis veut dire « sauf ». Il commence par un h muet et finit par un s qu\'on prononce. Ce mot invariable ne change jamais.')
  ]);
})();
