/** Thème voyages : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'voyages';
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
    // Palier 1 : QCM, -eau des noms masculins, au et o très courants
    O('u9-voy-101', 1, T, 'Bashō quitte Edo en', 'bat…', 'bateau', ', puis il part à pied vers le nord du Japon.', 'C\'est un nom masculin qui finit par le son « o » : il s\'écrit très souvent -eau, comme un oiseau.', ['batau', 'bato', 'bateo']),
    O('u9-voy-102', 1, T, 'Sous le soleil de Séville, je porte un grand', 'chap…', 'chapeau', 'à larges bords.', 'Pense au « chapelier », qui fabrique les chapeaux : la famille garde le e. On écrit donc -eau.', ['chapau', 'chapo', 'chapot']),
    O('u9-voy-103', 1, T, 'Mon oncle traverse toute l\'Italie à', 'mot…', 'moto', ', de Milan jusqu\'à Naples.', 'Moto finit par un simple o, comme vélo ou métro. C\'est le début du mot « motocyclette ».', ['motau', 'moteau', 'motot']),
    O('u9-voy-104', 1, T, 'Devant la gare, un', '…tobus', 'autobus', 'rouge attend les voyageurs.', 'Autobus commence par au, comme automobile. Retiens bien ses trois syllabes : au-to-bus.', ['otobus', 'eautobus', 'hautobus']),
    O('u9-voy-105', 1, T, 'À midi, il fait très', 'ch…d', 'chaud', 'sur les marches de l\'Acropole.', 'Au féminin, on dit « chaude » : le son « o » s\'y écrit au, et le d muet se réveille.', ['chod', 'cheaud', 'chôd']),
    O('u9-voy-106', 1, T, 'Ma valise pèse un', 'kil…', 'kilo', 'de trop : je retire deux livres.', 'Kilo finit par un simple o, comme vélo. C\'est le petit nom du « kilogramme ».', ['kilau', 'kileau', 'kilot']),
    O('u9-voy-107', 1, T, 'À New York, presque tous les taxis sont peints en', 'j…ne', 'jaune', '.', 'Jaune s\'écrit avec au, comme le verbe « jaunir » : toute la famille garde au. C\'est un mot à mémoriser.', ['jone', 'jeaune', 'jône']),
    O('u9-voy-108', 1, T, 'Dans le train de nuit, je tire le', 'rid…', 'rideau', 'pour dormir tranquille.', 'Rideau est un nom masculin qui finit par le son « o » : on écrit -eau, comme un bateau ou un manteau.', ['ridau', 'rido', 'rideaut']),
    O('u9-voy-109', 1, T, 'À la sortie du métro, tournez à', 'g…che', 'gauche', 'pour voir la cathédrale.', 'Gauche s\'écrit avec au, comme « gaucher », celui qui écrit de la main gauche. Mot à mémoriser.', ['goche', 'geauche', 'gôche']),
    O('u9-voy-110', 1, T, 'Sur le quai, un', 'pann…', 'panneau', 'lumineux annonce le train pour Venise.', 'Panneau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des panneaux.', ['pannau', 'panno', 'panneo']),

    // Palier 2 : saisie, mots fréquents
    O('u9-voy-201', 2, T, 'Dans le hall de la gare, le grand', 'tabl…', 'tableau', 'affiche l\'heure de chaque train.', 'Tableau est un nom masculin qui finit par le son « o » : on l\'écrit -eau, comme un rideau.'),
    O('u9-voy-202', 2, T, 'Le', 'ch…ffeur', 'chauffeur', 'du car nous dépose devant le musée.', 'Chauffeur s\'écrit avec au, comme « chaud » et « chauffer » : toute la famille garde au.'),
    O('u9-voy-203', 2, T, 'Pour ma grand-mère, je rapporte un joli', 'cad…', 'cadeau', 'de Lisbonne.', 'Cadeau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des cadeaux.'),
    O('u9-voy-204', 2, T, 'Notre train part du quai', 'numér…', 'numéro', 'sept dans dix minutes.', 'Numéro finit par un simple o, comme zéro. Pense à « numéroter » : on y voit bien le o.'),
    O('u9-voy-205', 2, T, 'Sur le balcon de l\'hôtel, un', 'ois…', 'oiseau', 'chante dès le matin.', 'Oiseau est un nom masculin qui finit par « o » : on écrit -eau. Au pluriel : des oiseaux.'),
    O('u9-voy-206', 2, T, 'À Stockholm, en hiver, il faut un', 'mant…', 'manteau', 'bien épais.', 'Manteau est un nom masculin qui finit par le son « o » : il s\'écrit -eau, comme un chapeau.'),
    O('u9-voy-207', 2, T, 'Dans la gare, une voyageuse joue du', 'pian…', 'piano', 'en attendant son train.', 'Piano finit par un simple o, comme moto ou kilo. C\'est un mot venu de l\'italien, à mémoriser.'),
    O('u9-voy-208', 2, T, 'Le Canada est magnifique en', '…tomne', 'automne', ', quand les érables rougissent.', 'Automne commence par au, comme « automnal ». C\'est un mot à mémoriser : au-tom-ne.'),
    O('u9-voy-209', 2, T, 'À Naples, chacun mange un', 'morc…', 'morceau', 'de pizza dans la rue.', 'Pense à « morceler », couper en morceaux : la famille garde le e. On écrit donc -eau.'),
    O('u9-voy-210', 2, T, 'Je porte mon sac de voyage sur l\'', 'ép…le', 'épaule', 'droite.', 'Épaule s\'écrit avec au, comme « épauler », aider quelqu\'un. C\'est un mot à mémoriser : é-pau-le.'),

    // Palier 3 : saisie, mots plus longs ou moins fréquents
    O('u9-voy-301', 3, T, 'Sur la route du col, un', 'troup…', 'troupeau', 'de moutons traverse devant le car.', 'Troupeau est un nom masculin qui finit par « o » : on l\'écrit -eau. Au pluriel : des troupeaux.'),
    O('u9-voy-302', 3, T, 'Le sentier mène à un', 'ham…', 'hameau', 'de cinq maisons en pierre.', 'Un hameau est un tout petit village. C\'est un nom masculin qui finit par « o » : on écrit -eau.'),
    O('u9-voy-303', 3, T, 'Un immense', 'paqueb…t', 'paquebot', 'blanc entre lentement dans le port de Gênes.', 'Ici, le son « o » final s\'écrit -ot, avec un t muet, comme dans « canot ». C\'est un mot à mémoriser.'),
    O('u9-voy-304', 3, T, 'En Norvège, des', '…rores', 'aurores', 'boréales dansent dans le ciel d\'hiver.', 'Aurore commence par au, comme automne. Au pluriel, on ajoute simplement un s : des aurores.'),
    O('u9-voy-305', 3, T, 'Dans ce parc du Kenya, on observe des animaux', 's…vages', 'sauvages', 'en liberté.', 'Sauvage s\'écrit avec au, comme « sauvagement ». C\'est un mot à mémoriser : sau-va-ge.'),
    O('u9-voy-306', 3, T, 'Dans le port d\'Anvers, un immense', 'carg…', 'cargo', 'décharge des conteneurs venus d\'Asie.', 'Un cargo est un grand bateau de marchandises. Il finit par un simple o, comme piano ou numéro : mot à mémoriser.'),
    O('u9-voy-307', 3, T, 'Nous remplissons nos gourdes dans un', 'ruiss…', 'ruisseau', 'de montagne.', 'Ruisseau est un nom masculin qui finit par « o » : on écrit -eau. Pense à « ruisseler ».'),
    O('u9-voy-308', 3, T, 'Au carrefour des sentiers, un vieil', 'écrit…', 'écriteau', 'en bois indique la direction du refuge.', 'Un écriteau est un petit panneau sur lequel on a écrit. Nom masculin en « o » : on écrit -eau, comme panneau.'),
    O('u9-voy-309', 3, T, 'Sur l\'', '…toroute', 'autoroute', 'du Soleil, nous roulons vers la mer.', 'Autoroute est fait de « auto » et de « route » : le début s\'écrit au, comme dans autobus.'),
    O('u9-voy-310', 3, T, 'À Porto, nous louons un petit', 'studi…', 'studio', 'avec vue sur le fleuve.', 'Studio finit par un simple o, comme piano ou lavabo. C\'est un mot à mémoriser : stu-di-o.'),

    // Palier 4 : saisie, pièges (-au, -ot, lettres muettes, pluriel en x, homophones)
    O('u9-voy-401', 4, T, 'Sur le quai, un bébé dort dans son', 'land…', 'landau', 'pendant que le train arrive.', 'Piège : landau finit par -au, sans e. C\'est un mot à mémoriser, comme un tuyau ou un noyau.'),
    O('u9-voy-402', 4, T, 'Devant l\'hôtel flottent les', 'drap…x', 'drapeaux', 'de vingt pays.', 'Un drapeau finit par -eau, comme un bateau. Piège : au pluriel, il prend un x et pas un s.'),
    O('u9-voy-403', 4, T, 'Depuis le', 'h…t', 'haut', 'du phare, on voit toutes les îles.', 'Pense à « haute » et à « hauteur » : le son « o » s\'écrit au, et le t muet se réveille.'),
    O('u9-voy-404', 4, T, 'Dans ce ranch du Montana, les chevaux passent la nuit dans un vaste', 'encl…s', 'enclos', 'de bois.', 'Piège : ni -eau ni -ot ! Pense à « clos », un terrain fermé : le o est simple et le s final reste muet.'),
    O('u9-voy-405', 4, T, 'Après trois jours de marche, nous prenons un jour de', 'rep…s', 'repos', 'au bord du lac.', 'Pense au verbe « se reposer » : on y voit le o simple et le s. « Repos » garde ce s muet.'),
    O('u9-voy-406', 4, T, 'Assise près du', 'hubl…t', 'hublot', ', Jade regarde les nuages sous l\'avion.', 'Piège : hublot finit par -ot, avec un t muet, comme « paquebot ». C\'est un mot à mémoriser.'),
    O('u9-voy-407', 4, T, 'Sur la plage, je remplis mon', 's…', 'seau', 'de jolis coquillages.', 'Piège : le seau de plage s\'écrit -eau, comme un bateau. Un « saut », lui, est un bond.'),
    O('u9-voy-408', 4, T, 'Sur la plage de Camargue, les chevaux blancs partent au', 'gal…p', 'galop', '.', 'Pense au verbe « galoper » : on y voit le o simple et on entend le p, muet dans « galop ».'),
    O('u9-voy-409', 4, T, 'Ce soir, nous mangeons dans un petit', 'rest…rant', 'restaurant', 'du port.', 'Piège : on dit parfois « resto », mais « restaurant » s\'écrit avec au, comme « restaurer ».'),
    O('u9-voy-410', 4, T, 'Avec ses coupoles dorées, ce palais est le', 'joy…', 'joyau', 'de la ville.', 'Piège : joyau finit par -au, sans e, comme noyau et tuyau. Au pluriel : des joyaux.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, le petit mot devant le nom donne la fin
    L('u10-voy-101', 1, T, 'Sur la côte, Helena Campbell guette le coucher du', 'sol…', 'soleil', '.', 'On dit « le soleil » : c\'est un nom masculin, donc la fin est courte, -eil, sans e final.', ['soleille', 'solei', 'soleile']),
    L('u10-voy-102', 1, T, 'Avant la randonnée, je glisse une', 'bout…', 'bouteille', 'd\'eau dans mon sac.', 'Avec « une », la fin est longue : une bouteille, avec -eille, comme une abeille.', ['bouteil', 'bouteile', 'boutaille']),
    L('u10-voy-103', 1, T, 'Pour ne pas manquer l\'avion, mon', 'rév…', 'réveil', 'sonne à cinq heures.', 'Avec « mon », c\'est un nom masculin : la fin est courte, un réveil, sans e, comme un soleil.', ['réveille', 'réveile', 'révail']),
    L('u10-voy-104', 1, T, 'Dans le train, mon', 'faut…', 'fauteuil', 'est tourné vers le paysage.', 'Avec « mon », c\'est un nom masculin : la fin est courte, un fauteuil, avec -euil, sans e final.', ['fauteuille', 'fauteil', 'fauteuile']),
    L('u10-voy-105', 1, T, 'Au Canada, je ramasse une', 'f…', 'feuille', 'd\'érable toute rouge.', 'On dit « une feuille » : c\'est un nom féminin, donc la fin est longue, -euille, avec un e final.', ['feuil', 'feuile', 'feille']),
    L('u10-voy-106', 1, T, 'Au zoo de Berlin, un petit éléphant remue une', 'or…', 'oreille', '.', 'On dit « une oreille » : c\'est un nom féminin, donc la fin est longue, -eille, comme une bouteille.', ['oreil', 'oreile', 'oraille']),
    L('u10-voy-107', 1, T, 'À l\'hôtel, une', 'corb…', 'corbeille', 'de fruits nous attend sur la table.', 'Avec « une », la fin est longue : une corbeille, avec -eille. Ce nom féminin finit par -lle.', ['corbeil', 'corbeile', 'corbaille']),
    L('u10-voy-108', 1, T, 'Derrière le', 'port…', 'portail', 'bleu se cache un jardin plein d\'orangers.', 'Avec « le », c\'est un nom masculin : la fin est courte, un portail, avec -ail, sans e final.', ['portaille', 'portaile', 'porteil']),
    L('u10-voy-109', 1, T, 'Sur la plage, je bois mon jus avec une', 'p…', 'paille', 'rayée.', 'On dit « une paille » : c\'est un nom féminin, donc la fin est longue, -aille, avec un e final.', ['pail', 'paile', 'peille']),
    L('u10-voy-110', 1, T, 'Au bord de la rizière, une', 'gren…', 'grenouille', 'verte saute dans l\'eau.', 'On dit « une grenouille » : c\'est un nom féminin, donc la fin est longue, -ouille, avec un e final.', ['grenouil', 'grenouile', 'grenoulle']),

    // Palier 2 : saisie, noms courants
    L('u10-voy-201', 2, T, 'Bercée par le train de nuit, Lina trouve vite le', 'somm…', 'sommeil', '.', 'On dit « le sommeil » : c\'est un nom masculin, donc la fin est courte, -eil, comme le soleil.'),
    L('u10-voy-202', 2, T, 'En Provence, une', 'ab…', 'abeille', 'butine les fleurs de lavande.', 'Avec « une », la fin est longue : une abeille, avec -eille. Ce nom féminin finit par -lle.'),
    L('u10-voy-203', 2, T, 'En Chine, nous marchons sur la plus longue', 'mur…', 'muraille', 'du monde.', 'Avec « la », c\'est un nom féminin : la fin est longue, une muraille, avec -aille.'),
    L('u10-voy-204', 2, T, 'Le guide nous montre chaque', 'dét…', 'détail', 'de la façade sculptée.', 'On dit « un détail » : c\'est un nom masculin. La fin est donc courte : -ail, sans e final.'),
    L('u10-voy-205', 2, T, 'Dans la cathédrale de Chartres, un', 'vitr…', 'vitrail', 'bleu colore la lumière.', 'Avec « un », la fin est courte : un vitrail, avec -ail. Au pluriel, attention : des vitraux.'),
    L('u10-voy-206', 2, T, 'Je sors mon', 'appar…', 'appareil', 'photo pour garder un souvenir du volcan.', 'Avec « mon », c\'est un nom masculin : la fin est courte, un appareil, avec -eil, sans e final.'),
    L('u10-voy-207', 2, T, 'Sur le', 's…', 'seuil', 'de l\'auberge, un chat roux nous regarde arriver.', 'Avec « le », c\'est un nom masculin : la fin est courte, le seuil, avec -euil, comme un fauteuil.'),
    L('u10-voy-208', 2, T, 'Grâce au bon', 'cons…', 'conseil', 'd\'une habitante, nous trouvons une plage secrète.', 'On dit « un conseil » : nom masculin, donc fin courte, -eil. Le verbe, lui, s\'allonge : elle conseille.'),
    L('u10-voy-209', 2, T, 'Le vieux tramway de Lisbonne grince sur ses', 'r…s', 'rails', 'en montant la colline.', 'Un rail est un nom masculin : la fin est courte, -ail. Au pluriel, il prend juste un s : des rails.'),
    L('u10-voy-210', 2, T, 'Les pyramides d\'Égypte font partie des', 'merv…s', 'merveilles', 'du monde.', 'On dit « une merveille » : nom féminin, donc fin longue, -eille. Au pluriel : des merveilles.'),

    // Palier 3 : saisie, noms moins fréquents et premier verbe
    L('u10-voy-301', 3, T, 'À Séville, une danseuse agite son', 'évent…', 'éventail', 'rouge et noir.', 'Avec « son », c\'est un nom masculin : la fin est courte, un éventail, avec -ail, sans e final.'),
    L('u10-voy-302', 3, T, 'Le capitaine tient le', 'gouvern…', 'gouvernail', 'et dirige le voilier vers le port.', 'Avec « le », c\'est un nom masculin : la fin est courte, un gouvernail, comme un portail.'),
    L('u10-voy-303', 3, T, 'La', 'v…', 'veille', 'du grand voyage, je prépare ma valise.', 'La veille, c\'est le jour d\'avant. Avec « la », c\'est un nom féminin : la fin est longue, -eille.'),
    L('u10-voy-304', 3, T, 'Pendant que papa achète les billets, je', 'surv…', 'surveille', 'nos sacs.', 'Ici, c\'est le verbe surveiller : je surveille. Les verbes prennent toujours la fin longue, -eille.'),
    L('u10-voy-305', 3, T, 'Au marché aux puces, ce vieux globe est une belle', 'trouv…', 'trouvaille', '.', 'Avec « une », la fin est longue : une trouvaille, avec -aille, comme une muraille.'),
    L('u10-voy-306', 3, T, 'À Central Park, un', 'écur…', 'écureuil', 'gris vient manger près de notre banc.', 'Avec « un », la fin est courte : un écureuil, avec -euil, sans e final, comme un seuil.'),
    L('u10-voy-307', 3, T, 'À l\'aube, un', 'chevr…', 'chevreuil', 'traverse le sentier devant les randonneurs.', 'Avec « un », c\'est un nom masculin : la fin est courte, un chevreuil, avec -euil, sans e final.'),
    L('u10-voy-308', 3, T, 'Le chemin se cache un instant sous les', 'brouss…s', 'broussailles', '.', 'On dit « une broussaille » : nom féminin, donc fin longue, -aille. Au pluriel : des broussailles.'),
    L('u10-voy-309', 3, T, 'À Pékin, nous mangeons un grand bol de', 'nou…s', 'nouilles', 'avec des baguettes.', 'Une nouille est un nom féminin : la fin est longue, -ouille. Au pluriel : des nouilles.'),
    L('u10-voy-310', 3, T, 'À Nice, nous commandons une', 'ratat…', 'ratatouille', 'pleine de légumes du soleil.', 'Avec « une », la fin est longue : une ratatouille, avec -ouille, comme une grenouille.'),

    // Palier 4 : saisie, pièges (-ueil, masculins à fin longue, verbes, adjectifs)
    L('u10-voy-401', 4, T, 'À l\'hôtel, l\'', 'acc…', 'accueil', 'est ouvert jour et nuit.', 'Piège : après c, on écrit -ueil et non -euil, pour garder le son « k ». Nom masculin : pas de e final.'),
    L('u10-voy-402', 4, T, 'Ce pont immense fait l\'', 'org…', 'orgueil', 'de toute la ville.', 'Piège : après g, on écrit -ueil et non -euil, pour garder le g dur. L\'orgueil, ici, c\'est la fierté.'),
    L('u10-voy-403', 4, T, 'Je range mon billet de train dans mon', 'portef…', 'portefeuille', '.', 'Piège : c\'est un nom masculin, mais il garde la fin longue, car il contient le mot « feuille ».'),
    L('u10-voy-404', 4, T, 'Le', 'chèvref…', 'chèvrefeuille', 'en fleur parfume la terrasse de l\'auberge.', 'Piège : nom masculin, mais fin longue ! Comme portefeuille, il contient le mot « feuille ».'),
    L('u10-voy-405', 4, T, 'En Andalousie, on', 'c…', 'cueille', 'des oranges dans les jardins et on les goûte tout de suite.', 'Piège : c\'est un verbe, donc fin longue. Et après c, on écrit -ueille pour garder le son « k ».'),
    L('u10-voy-406', 4, T, 'À la ferme, le chant du coq nous', 'rév…', 'réveille', 'de bonne heure et nous sautons du lit.', 'Piège : ici, c\'est le verbe. Le coq nous réveille : fin longue, -eille. Le nom, lui, est court : un réveil.'),
    L('u10-voy-407', 4, T, 'Le guide nous', 'cons…', 'conseille', 'de partir avant la chaleur, et nous l\'écoutons.', 'Piège : c\'est le verbe conseiller. Il conseille : fin longue, -eille. Le nom reste court : un conseil.'),
    L('u10-voy-408', 4, T, 'Nous flânons dans la', 'vi…', 'vieille', 'ville aux maisons colorées.', 'Piège : vieille est un adjectif féminin, accordé avec « ville ». Il prend donc la fin longue, -eille.'),
    L('u10-voy-409', 4, T, 'Quelle chance de découvrir une cascade', 'par…', 'pareille', '!', 'Piège : pareille s\'accorde avec « une cascade », nom féminin : fin longue, -eille. Au masculin : pareil.'),
    L('u10-voy-410', 4, T, 'Je', 'f…', 'fouille', 'dans mon sac et je retrouve enfin mon passeport.', 'Piège : c\'est un verbe, je fouille. Les verbes prennent toujours la fin longue : -ouille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-voy-101', 1, T, 'Avant de partir, je vérifie', 'toujour…', 'toujours', 'que mon passeport est dans mon sac.', 'Toujours est invariable et finit par un s muet, même au singulier. Range-le avec jamais et depuis.', ['toujour', 'toujourt', 'toujoure']),
    I('u11-voy-102', 1, T, 'Mon petit frère n\'a', 'jam…', 'jamais', 'pris l\'avion : il est tout excité.', 'Jamais finit par -ais, avec un s muet. Ce mot invariable se range avec toujours et depuis.', ['jamai', 'jamait', 'jamés']),
    I('u11-voy-103', 1, T, 'Il y a', 'beauc…', 'beaucoup', 'de voyageurs dans la gare ce matin.', 'Beaucoup est fait de « beau » et de « coup » : il garde le p muet de « coup ». Il ne change jamais.', ['beaucou', 'beaucoud', 'beaucoups']),
    I('u11-voy-104', 1, T, 'Le train roule', 'longtem…', 'longtemps', 'le long de la mer.', 'Longtemps, c\'est « long » collé à « temps » : on garde le p et le s muets de « temps ».', ['longtemp', 'longtems', 'longtant']),
    I('u11-voy-105', 1, T, 'Notre train pour Venise est', 'tr…', 'très', 'rapide.', 'Très finit par -ès : un accent grave sur le e et un s muet, comme après et près.', ['trés', 'trè', 'trais']),
    I('u11-voy-106', 1, T, 'Nous marchons', 'depui…', 'depuis', 'ce matin sur le sentier des douaniers.', 'Depuis finit par un s muet, comme « puis », qu\'on voit dedans. Range-le avec toujours et jamais.', ['depui', 'depuit', 'depuie']),
    I('u11-voy-107', 1, T, 'Nous visitons le musée, et', 'ensui…', 'ensuite', 'nous montons sur la colline.', 'Ensuite contient le mot « suite » : c\'est ce qui vient à la suite. Il finit donc par -te.', ['ensuit', 'ensuitte', 'ensuis']),
    I('u11-voy-108', 1, T, 'Je regarde le paysage', 'pend…', 'pendant', 'tout le trajet.', 'Pendant finit par un t muet, comme souvent et maintenant, les invariables rangés avec t.', ['pendan', 'pendent', 'pendand']),
    I('u11-voy-109', 1, T, 'En Écosse, il pleut', 'souv…', 'souvent', ', alors j\'emporte un parapluie.', 'Souvent finit par -ent avec un t muet. Range-le avec pendant et maintenant, les mots en t.', ['souvant', 'souven', 'souvents']),
    I('u11-voy-110', 1, T, 'Les valises sont dans le coffre : nous pouvons partir', 'mainten…', 'maintenant', '.', 'Maintenant finit par -ant avec un t muet, comme pendant. Ce mot ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenants']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-voy-201', 2, T, 'Nous sommes arrivés à Rome', '…ier', 'hier', 'soir, juste avant la nuit.', 'Hier est un petit mot invariable à mémoriser : il commence par un h muet et finit par un r.'),
    I('u11-voy-202', 2, T, 'Le bateau pour la Corse part', 'dem…', 'demain', 'à huit heures.', 'Demain finit par -ain, comme « main », qu\'on voit dedans. Il ne prend ni s ni t.'),
    I('u11-voy-203', 2, T, 'Cette valise est', 'tro…', 'trop', 'lourde pour monter en cabine.', 'Trop finit par un p muet, comme beaucoup. Range-les tous les deux avec la lettre p.'),
    I('u11-voy-204', 2, T, 'Nous verrons', 'bient…', 'bientôt', 'les lumières de la ville.', 'Bientôt, c\'est « bien » collé à « tôt » : on garde le chapeau sur le o et le t muet de « tôt ».'),
    I('u11-voy-205', 2, T, 'Il y a', 'ass…', 'assez', 'de place pour nos trois sacs.', 'Assez prend deux s et finit par -ez, comme « chez » et « nez ». C\'est un mot à mémoriser.'),
    I('u11-voy-206', 2, T, 'Cet été, nous dormons', 'ch…', 'chez', 'des amis à Berlin.', 'Chez finit par -ez, comme « assez » et « nez ». Ce petit mot invariable ne change jamais.'),
    I('u11-voy-207', 2, T, 'Il faut arriver à l\'aéroport deux heures', 'av…', 'avant', 'le décollage.', 'Avant finit par -ant, avec un t muet qu\'on entend dans « avantage ». Il ne change jamais.'),
    I('u11-voy-208', 2, T, 'Nous prenons une glace', 'apr…', 'après', 'la visite du château.', 'Après finit par -ès, avec un accent grave et un s muet, comme « très » et « près ».'),
    I('u11-voy-209', 2, T, 'Mon sac de voyage est rangé', 'sou…', 'sous', 'mon siège.', 'Sous finit par un s muet. Ne le confonds pas avec « un sou », la petite pièce de monnaie.'),
    I('u11-voy-210', 2, T, 'Le refuge est encore', 'loi…', 'loin', ', mais le sentier est très beau.', 'Loin finit par -oin, sans lettre muette, comme « coin ». Pense à « lointain » : pas de s.'),

    // Palier 3 : saisie, mots faits de deux petits mots collés
    I('u11-voy-301', 3, T, 'On voyageait', 'autref…', 'autrefois', 'en diligence, tirée par des chevaux.', 'Autrefois, c\'est « autre » collé à « fois » : on garde le s de « fois ». Il ne change jamais.'),
    I('u11-voy-302', 3, T, 'Nous partons en balade', 'malg…', 'malgré', 'le ciel gris.', 'Malgré finit par un é, sans s ni t. On y voit « mal » et « gré ». Mot invariable à mémoriser.'),
    I('u11-voy-303', 3, T, 'À Amsterdam, on voit des vélos', 'part…', 'partout', '.', 'Partout, c\'est « par » collé à « tout » : on garde le t muet de « tout ». Il ne change jamais.'),
    I('u11-voy-304', 3, T, 'La terrasse est pleine : nous irons déjeuner', 'aill…', 'ailleurs', '.', 'Ailleurs prend deux l et finit par un s muet, comme toujours. Ce mot invariable est à mémoriser.'),
    I('u11-voy-305', 3, T, 'J\'ouvre ma valise et je range mes souvenirs', 'ded…', 'dedans', '.', 'Dedans, c\'est « de » collé à « dans » : on garde le s muet de « dans ». Il ne change jamais.'),
    I('u11-voy-306', 3, T, 'Courage, nous sommes', 'pres…', 'presque', 'arrivés au sommet !', 'Presque finit par -que, comme le petit mot « que », avec un e muet. Ce mot invariable ne change jamais.'),
    I('u11-voy-307', 3, T, 'Le vol de Paris à Rome dure', 'envir…', 'environ', 'deux heures.', 'Environ finit par -on, sans lettre muette : ni s ni t. C\'est un mot à mémoriser : en-vi-ron.'),
    I('u11-voy-308', 3, T, 'Du train, on aperçoit', 'parf…', 'parfois', 'un château sur une colline.', 'Parfois, c\'est « par » collé à « fois » : on garde le s de « fois », comme dans autrefois.'),
    I('u11-voy-309', 3, T, 'J\'aime', 'surt…', 'surtout', 'les voyages en train de nuit.', 'Surtout, c\'est « sur » collé à « tout » : on garde le t muet de « tout », comme dans partout.'),
    I('u11-voy-310', 3, T, 'Je te prêterai', 'volonti…', 'volontiers', 'mon guide de voyage.', 'Volontiers finit par un s muet, même au singulier. Il veut dire « avec plaisir ». À mémoriser.'),

    // Palier 4 : saisie, pièges et homophones
    I('u11-voy-401', 4, T, 'Grâce au nouveau pont, on rejoint', 'désorm…', 'désormais', 'l\'île en dix minutes.', 'Désormais veut dire « à partir de maintenant ». Il finit par -ais avec un s muet, comme jamais.'),
    I('u11-voy-402', 4, T, 'Un dauphin suit', 'quelquef…', 'quelquefois', 'le bateau jusqu\'au large.', 'Quelquefois s\'écrit en un seul mot, sans s à « quelque », et garde le s de « fois ».'),
    I('u11-voy-403', 4, T, 'La montée est longue ;', 'cepend…', 'cependant', 'la vue en vaut la peine.', 'Dans cependant, on voit le mot « pendant » : il finit donc par -ant, avec le même t muet.'),
    I('u11-voy-404', 4, T, 'Le village est minuscule ;', 'pourt…', 'pourtant', 'il possède trois musées.', 'Pourtant, c\'est « pour » collé à « tant » : on garde le t muet de « tant ». Il ne change jamais.'),
    I('u11-voy-405', 4, T, 'Le train s\'arrête et les portes s\'ouvrent', 'aussit…', 'aussitôt', '.', 'Aussitôt, c\'est « aussi » collé à « tôt » : on garde le chapeau sur le o et le t muet de « tôt ».'),
    I('u11-voy-406', 4, T, 'Les quatre cousins voyagent', 'ensembl…', 'ensemble', 'dans le même wagon.', 'Piège : ensemble est ici un mot invariable. Même avec « les cousins », il ne prend pas de s.'),
    I('u11-voy-407', 4, T, 'Demain, nous marcherons', 'davant…', 'davantage', 'pour atteindre le lac.', 'Davantage s\'écrit en un seul mot, sans apostrophe. Il veut dire « plus » et finit comme « avantage ».'),
    I('u11-voy-408', 4, T, 'Notre hôtel se trouve tout', 'pr…', 'près', 'de la gare.', 'Piège : près, « pas loin », prend un accent grave et un s. « Prêt », avec un t, veut dire « préparé ».'),
    I('u11-voy-409', 4, T, 'Nous sommes venus', 'expr…', 'exprès', 'pour voir le carnaval de Venise.', 'Piège : exprès finit par -ès, avec un accent grave et un s muet, comme près et après.'),
    I('u11-voy-410', 4, T, 'Comme il pleut sur Londres, nous visiterons', 'plut…', 'plutôt', 'le grand musée d\'histoire naturelle.', 'Piège : « plutôt », en un mot, veut dire « de préférence ». « Plus tôt », en deux mots, s\'oppose à « plus tard ».')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-voy-101', 1, T, 'Sur le quai, nous attendons le', 'dépar…', 'départ', 'du train pour Vienne.', 'Pense au verbe « partir » : on y entend le t. Le mot « départ » finit donc par un t muet.', ['dépar', 'dépard', 'déparc']),
    Do('u12-voy-102', 1, T, 'Dans le wagon, je m\'installe sur une', 'banque…e', 'banquette', 'moelleuse.', 'Pour la fin -ette, on double le t : une banquette, comme une couchette ou une casquette.', ['banquète', 'banquete', 'banquet']),
    Ac('u12-voy-103', 1, T, 'Une', 'rivi…re', 'rivière', 'tranquille traverse le centre de Prague.', 'Coupe : ri-viè-re. Devant la syllabe « re » avec un e muet, on écrit è, avec un accent grave.', ['riviére', 'riviêre', 'riviere']),
    Mb('u12-voy-104', 1, T, 'Notre', 'cha…bre', 'chambre', 'd\'hôtel donne sur un jardin fleuri.', 'Devant le b, on écrit m au lieu de n : une chambre, comme un timbre. Les lèvres se ferment.', ['chanbre', 'chenbre', 'chambbre']),
    Ss('u12-voy-105', 1, T, 'Dans le ballon du docteur Fergusson, chaque', 'pa…ager', 'passager', 'admire l\'Afrique.', 'Entre deux voyelles, il faut deux s pour entendre « s » : passager. Avec un seul s, on lirait « pazager ».', ['pasager', 'paçager', 'pascager']),
    Gu('u12-voy-106', 1, T, 'Sur le fleuve, une longue', 'piro…e', 'pirogue', 'glisse entre les arbres.', 'Devant e, il faut un u pour garder le g dur : une pirogue. Sans le u, on lirait « piroje ».', ['piroge', 'pirogge', 'pirogeu']),
    Sa('u12-voy-107', 1, T, 'À Paris, nous grimpons tout en haut de l\'Arc de', 'triom…e', 'triomphe', '.', 'Triomphe garde le ph grec, qui se prononce « f », comme dans « triomphal ». Et m devant p !', ['triomfe', 'triomffe', 'triompe']),
    Ti('u12-voy-108', 1, T, 'Près du port, une boutique propose la', 'loca…', 'location', 'de vélos.', 'Pense à « locataire » : on y voit un t. Le nom s\'écrit donc -tion, la fin la plus fréquente.', ['locassion', 'locasion', 'locacion']),
    Ob('u12-voy-109', 1, T, 'À Vienne, nous dégustons un', 'gât…', 'gâteau', 'au chocolat très connu.', 'Gâteau est un nom masculin qui finit par le son « o » : on écrit -eau. Au pluriel : des gâteaux.', ['gâtau', 'gâto', 'gâteo']),
    Ai('u12-voy-110', 1, T, 'Au bord du lac, je trempe un', 'ort…', 'orteil', 'dans l\'eau froide.', 'Avec « un », la fin est courte : un orteil, avec -eil, sans e final, comme un réveil.', ['orteille', 'orteile', 'ortail']),

    // Palier 2 : saisie
    Mu('u12-voy-201', 2, T, 'En Grèce, le', 'clima…', 'climat', 'est doux et ensoleillé.', 'Pense à « climatique » ou à « climatisé » : on y entend le t. « Climat » finit par un t muet.'),
    Do('u12-voy-202', 2, T, 'Le train ralentit : il', 'a…roche', 'approche', 'de la gare de Lyon.', 'Au début du mot, ap- double souvent le p : il approche, comme apporter et apprendre.'),
    Ac('u12-voy-203', 2, T, 'Par la', 'fen…tre', 'fenêtre', 'du train, je vois défiler les champs.', 'Le ê remplace un ancien s : autrefois, on écrivait « fenestre ». C\'est un mot à mémoriser.'),
    Mb('u12-voy-204', 2, T, 'À Dubaï, la', 'te…pérature', 'température', 'dépasse souvent quarante degrés en été.', 'Devant le p, on écrit m au lieu de n : la température, comme le temps et le printemps.'),
    Ss('u12-voy-205', 2, T, 'Le TGV roule à une', 'vite…e', 'vitesse', 'de trois cents kilomètres à l\'heure.', 'Entre deux voyelles, il faut deux s pour entendre « s » : la vitesse. Avec un seul s, on lirait « viteze ».'),
    Gu('u12-voy-206', 2, T, 'En décembre, des', '…irlandes', 'guirlandes', 'illuminent le marché de Noël de Strasbourg.', 'Devant i, il faut un u pour garder le g dur : des guirlandes, comme une guitare.'),
    Sa('u12-voy-207', 2, T, 'Les', '…oraires', 'horaires', 'des trains sont affichés dans le hall.', 'Horaire commence par un h muet, comme « heure » et « horloge » : toute la famille le garde.'),
    Ti('u12-voy-208', 2, T, 'Avant la randonnée, nous achetons des', 'provi…s', 'provisions', 'pour le pique-nique.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « télévision » ou « décision ».'),
    Ai('u12-voy-209', 2, T, 'En haut du col, le guide nous remet une', 'méd…', 'médaille', 'en chocolat.', 'Avec « une », la fin est longue : une médaille, avec -aille. Ce nom féminin finit par -lle.'),
    In('u12-voy-210', 2, T, 'Il reste', 'enc…', 'encore', 'deux places dans le car pour Madrid.', 'Encore finit par -ore, avec un e muet à la fin. Ce mot invariable ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-voy-301', 3, T, 'Sous le soleil de midi, les coupoles bleues de Samarcande brillent d\'un vif', 'écla…', 'éclat', '.', 'Pense à « éclatant » et à « éclater » : on y entend le t. Le nom « éclat » finit donc par un t muet.'),
    Do('u12-voy-302', 3, T, 'Avec mes', 'jume…es', 'jumelles', ', j\'observe un aigle au-dessus de la vallée.', 'Pour la fin -elle, on double le l : des jumelles, comme une passerelle ou une chapelle.'),
    Ac('u12-voy-303', 3, T, 'Sur la carte, papa trace notre', 'itin…raire', 'itinéraire', 'au crayon.', 'Coupe : i-ti-né-rai-re. Le e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    Mb('u12-voy-304', 3, T, 'Dans notre', 'co…partiment', 'compartiment', ', six voyageurs partagent des biscuits.', 'Devant le p, on écrit m au lieu de n : un compartiment, comme une compagnie.'),
    Ss('u12-voy-305', 3, T, 'Dans la file, nous', 'avan…ons', 'avançons', 'pas à pas vers la porte de l\'avion.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : nous avançons, comme un garçon.'),
    Gu('u12-voy-306', 3, T, 'Dans le train, nous', 'ran…ons', 'rangeons', 'nos sacs au-dessus des sièges.', 'Devant o, il faut un e pour garder le g doux : nous rangeons, comme un pigeon.'),
    Sa('u12-voy-307', 3, T, 'Notre guide est très', 'sympa…ique', 'sympathique', 'et connaît toutes les ruelles.', 'Sympathique vient du grec : il garde un th, qui se prononce « t », comme dans « sympathie ».'),
    Ti('u12-voy-308', 3, T, 'Sur cette île tropicale, la', 'végéta…', 'végétation', 'est d\'un vert éclatant.', 'Pense à « végétal » : on y voit un t. Le nom s\'écrit donc -tion, comme la natation.'),
    Ob('u12-voy-309', 3, T, 'En Norvège, on nous sert du', 's…mon', 'saumon', 'avec des pommes de terre.', 'Saumon s\'écrit avec au, au milieu du mot, comme « sauce » ou « jaune ». C\'est un mot à mémoriser.'),
    In('u12-voy-310', 3, T, 'Il fait si beau que nous déjeunons', 'deh…', 'dehors', ', sous un figuier.', 'Dehors, c\'est « de » collé à « hors » : on garde le h et le s muet. Il ne change jamais.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-voy-401', 4, T, 'Quand la pluie arrive, nous trouvons un', 'abr…', 'abri', 'sous un vieux pont.', 'Piège ! On dit « abriter », mais « abri » s\'écrit sans t à la fin. C\'est un mot à mémoriser : un abri.'),
    Do('u12-voy-402', 4, T, 'Dans la savane, notre jeep s\'arrête à l\'ombre d\'un grand', 'a…acia', 'acacia', '.', 'Piège ! Acacia est une exception : malgré son début en ac-, il ne prend qu\'un seul c.'),
    Ac('u12-voy-403', 4, T, 'À Madrid, mon cousin commande le repas en', '…spagnol', 'espagnol', '.', 'Piège ! Coupe : es-pa-gnol. Le e est suivi du s dans la même syllabe : il ne prend pas d\'accent.'),
    Mb('u12-voy-404', 4, T, 'L\'Afrique est un', 'co…tinent', 'continent', 'immense, grand comme trois fois l\'Europe.', 'Piège ! Devant le t, on écrit n : un continent. Le m va devant m, b et p ; ailleurs, on écrit presque toujours n.'),
    Ss('u12-voy-405', 4, T, 'Après le plat, le serveur nous apporte un', 'de…ert', 'dessert', 'glacé.', 'Piège ! Deux s pour entendre « s » : le dessert se mange. Avec un seul s, c\'est le désert de sable.'),
    Gu('u12-voy-406', 4, T, 'Un', 'villa…ois', 'villageois', 'nous indique gentiment le chemin du lac.', 'Devant o, il faut un e pour garder le g doux de « village » : un villageois, comme nous mangeons.'),
    Sa('u12-voy-407', 4, T, 'Le soir, l\'', 'atmos…ère', 'atmosphère', 'du vieux marché est joyeuse.', 'Piège ! Atmosphère contient le mot « sphère », avec ph. Mais il n\'y a pas de h après le t : at-mos-phè-re.'),
    Ti('u12-voy-408', 4, T, 'Guide de montagne est une belle', 'profe…', 'profession', 'pour qui aime marcher.', 'Piège ! Pense à « professeur » : on y voit deux s. On écrit donc profession, avec -ssion.'),
    Ai('u12-voy-409', 4, T, 'Ma sœur se', 'débr…', 'débrouille', 'très bien en anglais : elle parle avec tous les passants.', 'Piège : c\'est un verbe, elle se débrouille. Les verbes prennent toujours la fin longue, -ouille.'),
    In('u12-voy-410', 4, T, 'Le sentier est raide ;', 'toutef…', 'toutefois', 'il reste facile pour les enfants.', 'Toutefois s\'écrit en un seul mot : « toute » collé à « fois ». On garde le e et le s muet.')
  ]);
})();
