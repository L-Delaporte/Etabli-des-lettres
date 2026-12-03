/** Thème inventions : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'inventions';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const L = LettresBank.form('us-10', 'us-ail-eil');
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
    O('u9-inv-101', 1, T, 'Dans L\'Île mystérieuse, les naufragés construisent un', 'bat…', 'bateau', 'en bois.', 'Un nom masculin qui finit par le son « o » s\'écrit très souvent -eau : un bateau, comme un chapeau.', ['bato', 'batau', 'bateaut']),
    O('u9-inv-102', 1, T, 'Le forgeron frappe le fer rouge avec son', 'mart…', 'marteau', '.', 'Marteau est un nom masculin : à la fin, le son « o » s\'écrit -eau. Pense à « marteler », qui garde le e.', ['martau', 'marto', 'martot']),
    O('u9-inv-103', 1, T, 'Le fil de cuivre s\'enroule autour d\'une', 'b…bine', 'bobine', '.', 'Au milieu d\'un mot, le son « o » s\'écrit le plus souvent avec un simple o, comme dans tomate : bo-bi-ne.', ['baubine', 'beaubine', 'bôbine']),
    O('u9-inv-104', 1, T, 'Dans ce musée, une ancienne', '…tomobile', 'automobile', 'de 1900 brille comme neuve.', 'Le mot commence par « auto », qui veut dire « soi-même » : on écrit au, comme dans automatique.', ['otomobile', 'eautomobile', 'hautomobile']),
    O('u9-inv-105', 1, T, 'Ce', 'pian…', 'piano', 'mécanique joue tout seul grâce à une bande de papier trouée.', 'Piano finit par un simple o, comme vélo ou domino. C\'est un mot à mémoriser : p-i-a-n-o.', ['pianeau', 'pianau', 'pianot']),
    O('u9-inv-106', 1, T, 'L\'imprimeur étale l\'encre noire avec un', 'roul…', 'rouleau', '.', 'Rouleau est un nom masculin qui finit par le son « o » : il s\'écrit -eau, comme un marteau ou un bateau.', ['roulau', 'roulo', 'rouleot']),
    O('u9-inv-107', 1, T, 'Niépce a pris la plus ancienne', 'phot…', 'photo', 'conservée, de l\'étage de sa maison.', 'Photo finit par un simple o : c\'est le début du mot « photographie », où l\'on voit bien ce o.', ['photau', 'photeau', 'photot']),
    O('u9-inv-108', 1, T, 'Le métal qui sort du four est très', 'ch…d', 'chaud', 'et tout rouge.', 'Au féminin, on dit « chaude », et on pense à « chauffer » : toute la famille s\'écrit avec au.', ['chod', 'cheaud', 'chôd']),
    O('u9-inv-109', 1, T, 'Avec un', 'pinc…', 'pinceau', 'très fin, l\'horloger nettoie les rouages de la montre.', 'Pinceau est un nom masculin qui finit par le son « o » : on écrit -eau. Au pluriel : des pinceaux.', ['pinço', 'pinçau', 'pinceo']),
    O('u9-inv-110', 1, T, 'Le ballon des frères Montgolfier est monté très', 'h…t', 'haut', 'dans le ciel.', 'Pense à « haute » et à « hauteur » : toute la famille s\'écrit avec au, et on y entend le t, muet dans « haut ».', ['hot', 'heaut', 'hôt']),

    // Palier 2 : saisie, mots fréquents
    O('u9-inv-201', 2, T, 'L\'ingénieure dessine le plan du pont sur un grand', 'tabl…', 'tableau', 'blanc.', 'Tableau est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel : des tableaux.'),
    O('u9-inv-202', 2, T, 'Sur son', 'bur…', 'bureau', ', l\'inventeur empile des croquis et des carnets.', 'Bureau est un nom masculin qui finit par « o » : on écrit -eau, comme pour un chapeau ou un rideau.'),
    O('u9-inv-203', 2, T, 'Pour son anniversaire, Zoé reçoit en', 'cad…', 'cadeau', 'un kit pour construire un robot.', 'On dit « un cadeau » : c\'est un nom masculin, et le son « o » de la fin s\'écrit alors -eau.'),
    O('u9-inv-204', 2, T, 'Grâce à la', 'radi…', 'radio', ', la voix voyage sans fil d\'une ville à l\'autre.', 'Radio est un nom féminin : à part l\'eau et la peau, les noms féminins ne finissent pas en -eau. On écrit un simple o, comme piano.'),
    O('u9-inv-205', 2, T, 'La', 'mot…', 'moto', 'de Daimler, en 1885, avait un cadre en bois.', 'Moto est le début du mot « motocyclette » : il finit par un simple o, comme photo ou vélo.'),
    O('u9-inv-206', 2, T, 'La', 'ch…dière', 'chaudière', 'de la locomotive transforme l\'eau en vapeur.', 'Une chaudière sert à chauffer : c\'est la famille de « chaud », qui s\'écrit toujours avec au.'),
    O('u9-inv-207', 2, T, 'Le premier', 'métr…', 'métro', 'du monde a roulé à Londres en 1863.', 'Métro est le début de « métropolitain » : il finit par un simple o, comme vélo ou piano.'),
    O('u9-inv-208', 2, T, 'Avec un', 'niv…', 'niveau', 'à bulle, le maçon vérifie que le mur est bien droit.', 'Niveau est un nom masculin qui finit par « o » : il s\'écrit -eau. Pense à « niveler », qui garde le e.'),
    O('u9-inv-209', 2, T, 'Dans le', 'fourn…', 'fourneau', 'de la forge, le fer devient rouge et mou.', 'Fourneau vient de « four » ; c\'est un nom masculin qui finit par le son « o » : on écrit -eau.'),
    O('u9-inv-210', 2, T, 'Les engins de chantier sont peints en', 'j…ne', 'jaune', 'pour être vus de loin.', 'Au milieu du mot, le son « o » s\'écrit ici au : j-au-ne. C\'est un mot à mémoriser, comme « sauce ».'),

    // Palier 3 : saisie, mots plus longs
    O('u9-inv-301', 3, T, 'Vaucanson a construit un', '…tomate', 'automate', 'célèbre : un canard qui battait des ailes.', 'Automate commence par « auto », qui veut dire « soi-même » : il bouge tout seul. On écrit donc au.'),
    O('u9-inv-302', 3, T, 'Le', 'cerv…', 'cerveau', 'de ce robot est un ordinateur pas plus grand qu\'une carte.', 'Cerveau est un nom masculin qui finit par « o » : on écrit -eau. Pense à « cervelle », qui garde le e.'),
    O('u9-inv-303', 3, T, 'Internet est un immense', 'rés…', 'réseau', 'qui relie des ordinateurs du monde entier.', 'Réseau est un nom masculin qui finit par le son « o » : il s\'écrit -eau. Au pluriel : des réseaux.'),
    O('u9-inv-304', 3, T, 'Le soudeur allume son', 'chalum…', 'chalumeau', 'pour assembler deux tubes d\'acier.', 'Chalumeau est un nom masculin : le son « o » de la fin s\'écrit -eau, comme dans marteau.'),
    O('u9-inv-305', 3, T, 'La caméra enregistre une', 'vidé…', 'vidéo', 'du premier vol du drone.', 'Vidéo est un nom féminin : à part l\'eau et la peau, un nom féminin ne finit pas en -eau. On écrit un simple o, comme radio.'),
    O('u9-inv-306', 3, T, 'Enfant, Thomas Pesquet rêvait de devenir', 'astron…te', 'astronaute', '; il a ensuite vécu plusieurs mois dans la Station spatiale internationale.', 'Astronaute vient du grec « nautês », le marin, comme « nautique » et « Argonautes » : au milieu du mot, on écrit au.'),
    O('u9-inv-307', 3, T, 'L\'électricien monte sur un', 'escab…', 'escabeau', 'pour changer l\'ampoule du plafond.', 'Escabeau est un nom masculin qui finit par « o » : on écrit -eau, comme un bureau ou un tableau.'),
    O('u9-inv-308', 3, T, 'Après cent réglages, le prototype n\'a plus aucun', 'déf…t', 'défaut', '.', 'Défaut s\'écrit avec au, comme « faute », un mot cousin. Le t muet est déjà là : écris au juste devant.'),
    O('u9-inv-309', 3, T, 'L\'inventeur colle le dernier', 'morc…', 'morceau', 'de sa maquette.', 'Morceau est un nom masculin : le son « o » final s\'écrit -eau. Pense à « morceler », qui garde le e.'),
    O('u9-inv-310', 3, T, 'Toutes les dix minutes, l\'ordinateur', 's…vegarde', 'sauvegarde', 'les plans de l\'ingénieur.', 'Sauvegarder, c\'est mettre à l\'abri : le mot vient de « sauver », qui s\'écrit avec au.'),

    // Palier 4 : saisie, pièges (-au sans e, pluriels en -aux et en -aus, deux « o » dans un mot)
    O('u9-inv-401', 4, T, 'Un', 'tuy…', 'tuyau', 'de cuivre amène la vapeur jusqu\'au piston de la machine.', 'Piège : tuyau finit par -au, sans e, comme noyau. Au pluriel, il prend quand même un x : des tuyaux.'),
    O('u9-inv-402', 4, T, 'Au musée, deux vieux', 'land…s', 'landaus', 'montrent comment on promenait les bébés il y a cent ans.', 'Piège : landau finit par -au, sans e. Et au pluriel, il prend un s, pas un x : des landaus.'),
    O('u9-inv-403', 4, T, 'Les ingénieurs testent de nouveaux', 'matéri…x', 'matériaux', 'plus légers que l\'acier.', 'Piège : un matériau finit par -au, sans e. Au pluriel, on ajoute seulement un x : des matériaux.'),
    O('u9-inv-404', 4, T, 'Le télégraphe envoie des', 'sign…x', 'signaux', 'faits de traits et de points.', 'Piège : un signal, des signaux. Comme un cheval, des chevaux, ce pluriel s\'écrit -aux, sans e devant le a.'),
    O('u9-inv-405', 4, T, 'Une presse rotative imprime des milliers de', 'journ…x', 'journaux', 'en une heure.', 'Piège : un journal, des journaux. On entend « o », mais ce pluriel s\'écrit -aux, jamais -eaux.'),
    O('u9-inv-406', 4, T, 'James Watt comparait la force de ses machines à celle des', 'chev…x', 'chevaux', '.', 'Piège : un cheval, des chevaux. Le a de « cheval » reste dans le pluriel : -aux, et non -eaux.'),
    O('u9-inv-407', 4, T, 'Par le', 'hubl…t', 'hublot', 'du sous-marin, on observe les poissons.', 'Piège : ici, le son « o » s\'écrit avec un simple o, suivi d\'un t muet, comme dans robot ou escargot.'),
    O('u9-inv-408', 4, T, 'Ce robot', '…tonome', 'autonome', 'trouve tout seul la prise pour se recharger.', 'Piège : trois sons « o », deux graphies ! Le mot commence par « auto » (au), puis les deux autres « o » s\'écrivent avec un simple o.'),
    O('u9-inv-409', 4, T, 'Les ouvriers grimpent sur l\'', 'échaf…dage', 'échafaudage', 'pour assembler la charpente de la tour.', 'Échafaudage est un mot long à mémoriser : le son « o » s\'y écrit au, comme dans le verbe « échafauder ».'),
    O('u9-inv-410', 4, T, 'Léonard de Vinci observait le vol des', 'ois…x', 'oiseaux', 'pour dessiner ses machines volantes.', 'Piège : ne l\'écris pas comme des chevaux ! Au singulier, on a déjà -eau, un oiseau, comme un bateau : on garde le e et on ajoute un x, des oiseaux.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une devant le nom
    L('u10-inv-101', 1, T, 'Le', 'trav…', 'travail', 'de l\'horloger demande une grande patience.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail. La forme longue est pour le verbe : il travaille.', ['travaille', 'travaye', 'travai']),
    L('u10-inv-102', 1, T, 'Ce', 'rév…', 'réveil', 'mécanique sonne grâce à deux petites cloches.', 'On dit « un réveil » : c\'est un nom masculin, donc la fin est courte, -eil, sans e à la fin.', ['réveille', 'réveile', 'réveye']),
    L('u10-inv-103', 1, T, 'Ce four cuit les aliments avec la seule chaleur du', 'sol…', 'soleil', '.', 'On dit « un soleil » : avec « un », la fin est courte, -eil, comme un réveil. Pas de e final.', ['soleille', 'soleile', 'solail']),
    L('u10-inv-104', 1, T, 'La presse dépose l\'encre sur une', 'f…', 'feuille', 'de papier blanc.', 'Avec « une », la fin est longue : une feuille, avec -euille. C\'est le e final qui marque le féminin.', ['feuil', 'feuile', 'feille']),
    L('u10-inv-105', 1, T, 'Cette', 'bout…', 'bouteille', 'à double paroi garde l\'eau glacée toute la journée.', 'On dit « une bouteille » : nom féminin, donc fin longue, -eille, comme une groseille.', ['bouteil', 'bouteile', 'boutaille']),
    L('u10-inv-106', 1, T, 'Le téléphone se tient contre une', 'or…', 'oreille', '.', 'Avec « une », la fin est longue : une oreille, avec -eille. Le e final marque le féminin.', ['oreil', 'oreile', 'oreye']),
    L('u10-inv-107', 1, T, 'Au concours des jeunes inventeurs, Lina gagne une', 'méd…', 'médaille', 'd\'or.', 'Avec « une », la fin est longue : une médaille, avec -aille, comme une muraille.', ['médail', 'médaile', 'médaye']),
    L('u10-inv-108', 1, T, 'Ce', 'faut…', 'fauteuil', 'roulant électrique monte seul les trottoirs.', 'Avec « ce », c\'est un nom masculin : la fin est courte, -euil, sans e final : un fauteuil.', ['fauteuille', 'fauteil', 'fautueil']),
    L('u10-inv-109', 1, T, 'Cette', 'p…', 'paille', 'en carton se recycle facilement après le repas.', 'On dit « une paille » : c\'est un nom féminin, donc la fin est longue, -aille, avec un e.', ['pail', 'paile', 'païlle']),
    L('u10-inv-110', 1, T, 'Ce minuscule drone vole et bourdonne comme une', 'ab…', 'abeille', '.', 'Avec « une », la fin est longue : une abeille, avec -eille. Seuls les noms masculins ont la fin courte.', ['abeil', 'abeile', 'abeye']),

    // Palier 2 : saisie, noms courants
    L('u10-inv-201', 2, T, 'Avant de lancer sa machine, Tom demande un', 'cons…', 'conseil', 'à son professeur.', 'Avec « un », la fin est courte : un conseil, avec -eil. La forme longue est pour le verbe : il conseille.'),
    L('u10-inv-202', 2, T, 'L\'horloger examine chaque', 'dét…', 'détail', 'de la montre à la loupe.', 'On dit « un détail » : c\'est un nom masculin, donc la fin est courte, -ail, sans e final.'),
    L('u10-inv-203', 2, T, 'Avec la télécommande, le', 'port…', 'portail', 'du garage s\'ouvre tout seul.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail, comme un chandail.'),
    L('u10-inv-204', 2, T, 'La', 't…', 'taille', 'des ordinateurs a bien diminué en cinquante ans.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille, avec le e du féminin.'),
    L('u10-inv-205', 2, T, 'Les ouvriers posent les', 'r…s', 'rails', 'de la future ligne de train.', 'On dit « un rail » : nom masculin, donc fin courte, -ail. Au pluriel, on ajoute seulement un s.'),
    L('u10-inv-206', 2, T, 'Après une bonne nuit de', 'somm…', 'sommeil', ', l\'inventrice trouve la solution.', 'On dit « le sommeil » : c\'est un nom masculin, donc la fin est courte, -eil, comme le soleil.'),
    L('u10-inv-207', 2, T, 'L\'inventeur jette ses brouillons dans une', 'corb…', 'corbeille', 'à papier.', 'Avec « une », la fin est longue : une corbeille, avec -eille. Le e final marque le féminin.'),
    L('u10-inv-208', 2, T, 'Le robot attend les visiteurs sur le', 's…', 'seuil', 'de la porte d\'entrée.', 'Avec « le », c\'est un nom masculin : la fin est courte, -euil, comme un fauteuil.'),
    L('u10-inv-209', 2, T, 'Cette montre aux cent rouages est une', 'merv…', 'merveille', 'de précision.', 'On dit « une merveille » : nom féminin, donc fin longue, -eille, avec un e à la fin.'),
    L('u10-inv-210', 2, T, 'Ce moteur est', 'par…', 'pareil', 'à celui de l\'an dernier, mais il est plus silencieux.', 'Pareil se rapporte à « ce moteur », un masculin : la fin est courte, -eil. Au féminin, on écrirait pareille.'),

    // Palier 3 : saisie, noms moins courants et verbes
    L('u10-inv-301', 3, T, 'Les pales de cette éolienne pliante s\'ouvrent comme un', 'évent…', 'éventail', '.', 'Avec « un », la fin est courte : un éventail, avec -ail. Il n\'y a pas de e à la fin.'),
    L('u10-inv-302', 3, T, 'La', 'v…', 'veille', 'du concours, l\'équipe resserre chaque vis du robot.', 'Avec « la », c\'est un nom féminin : la veille, le jour d\'avant. La fin est longue, -eille.'),
    L('u10-inv-303', 3, T, 'Ce vieux carnet rempli de croquis est une vraie', 'trouv…', 'trouvaille', 'pour les historiens.', 'Avec « une », la fin est longue : une trouvaille, avec -aille. Le nom vient du verbe « trouver ».'),
    L('u10-inv-304', 3, T, 'Un capteur', 'surv…', 'surveille', 'la chaleur du four jour et nuit.', 'C\'est un verbe : le capteur surveille. Pour les verbes, c\'est toujours la forme longue, -eille.'),
    L('u10-inv-305', 3, T, 'Avec de la', 'ferr…', 'ferraille', 'récupérée, Noé fabrique un robot rigolo.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille. Ferraille vient de « fer », mais prend deux r.'),
    L('u10-inv-306', 3, T, 'Le verrier assemble les pièces de verre coloré pour créer un', 'vitr…', 'vitrail', '.', 'Avec « un », la fin est courte : un vitrail, avec -ail. Le mot vient de « vitre ».'),
    L('u10-inv-307', 3, T, 'Le', 'gouvern…', 'gouvernail', 'permet au capitaine de diriger le navire.', 'Avec « le », c\'est un nom masculin : la fin est courte, -ail. Il sert à « gouverner » le navire.'),
    L('u10-inv-308', 3, T, 'Sur son carnet, l\'inventeur', 'grib…', 'gribouille', 'une drôle de machine à roulettes.', 'C\'est un verbe : il gribouille. Les verbes prennent toujours la fin longue, ici -ouille.'),
    L('u10-inv-309', 3, T, 'Une couche de peinture protège le pont contre la', 'r…', 'rouille', '.', 'Avec « la », c\'est un nom féminin : la fin est longue, -ouille, comme une grenouille.'),
    L('u10-inv-310', 3, T, 'Pour arracher le vieux clou, le menuisier prend une', 'ten…', 'tenaille', '.', 'Avec « une », la fin est longue : une tenaille, avec -aille. Elle « tient » fort ce qu\'elle serre.'),

    // Palier 4 : saisie, pièges (-ueil après c et g, portefeuille, verbes, adjectif)
    L('u10-inv-401', 4, T, 'Au salon des inventions, le public réserve un', 'acc…', 'accueil', 'joyeux aux jeunes chercheurs.', 'Piège : après c, on écrit -ueil et non -euil, pour garder le son « k ». Et avec « un », pas de e final.'),
    L('u10-inv-402', 4, T, 'Ce', 'rec…', 'recueil', 'rassemble les plus beaux dessins de Léonard de Vinci.', 'Piège : après c, les lettres s\'inversent : -ueil, pour que le c sonne « k ». Un recueil, sans e final.'),
    L('u10-inv-403', 4, T, 'Ce', 'portef…', 'portefeuille', 'malin sonne quand on l\'oublie sur la table.', 'Piège : c\'est un nom masculin, mais il garde la fin longue -euille, car il contient le mot « feuille ».'),
    L('u10-inv-404', 4, T, 'Dans le verger, une machine', 'cu…', 'cueille', 'les pommes une à une.', 'Piège : c\'est un verbe, donc fin longue. Et après c, on écrit -ueille pour garder le son « k » : elle cueille.'),
    L('u10-inv-405', 4, T, 'Après sa longue journée à l\'usine, l\'inventrice', 'trav…', 'travaille', 'encore tard sur ses plans.', 'Piège : on entend la même chose que dans « le travail », mais ici c\'est le verbe, conjugué avec « l\'inventrice » : elle travaille, avec la fin longue -aille.'),
    L('u10-inv-406', 4, T, 'Pour souder sans danger, la professeure nous', 'cons…', 'conseille', 'de toujours porter des gants épais.', 'Piège : « nous » n\'est pas le sujet, c\'est « la professeure ». Ici, c\'est le verbe conseiller, donc la fin longue -eille, et non le nom « un conseil ».'),
    L('u10-inv-407', 4, T, 'Cette', 'vi…', 'vieille', 'machine à écrire fonctionne parfaitement.', 'Piège : vieille est un adjectif féminin, accordé avec « machine » : il prend la fin longue -eille.'),
    L('u10-inv-408', 4, T, 'Le jeune inventeur présente sa machine sans le moindre', 'org…', 'orgueil', '.', 'Piège : après g, on écrit -ueil et non -euil, pour garder le g dur. « Le moindre » annonce un nom masculin.'),
    L('u10-inv-409', 4, T, 'Ce panneau solaire produit davantage d\'électricité par une journée bien', 'ensol…', 'ensoleillée', '.', 'Piège : « soleil » a la fin courte, mais dès qu\'une terminaison suit, on écrit -eill- avec deux l : ensoleillée, comme réveil et réveiller.'),
    L('u10-inv-410', 4, T, 'Dès que son réveil sonne, le petit robot domestique se', 'rév…', 'réveille', 'et allume la cafetière.', 'Piège : deux mots de la même famille dans la phrase ! « Son réveil » est un nom masculin, fin courte ; « il se réveille » est un verbe, fin longue -eille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-inv-101', 1, T, 'Willy Wonka invente', 'toujour…', 'toujours', 'de nouveaux bonbons.', 'Toujours est invariable : il garde son s muet même au singulier. Range-le avec jamais et depuis.', ['toujour', 'toujourt', 'toujoure']),
    I('u11-inv-102', 1, T, 'Sans électricité, cette usine ne pourrait', 'jam…', 'jamais', 'tourner.', 'Jamais finit par -ais, avec un s muet qui ne s\'entend pas. Ce mot invariable ne change jamais !', ['jamai', 'jamait', 'jamès']),
    I('u11-inv-103', 1, T, 'Léonard de Vinci a dessiné', 'beauc…', 'beaucoup', 'de machines dans ses carnets.', 'Beaucoup est fait de « beau » et de « coup » : il garde le p muet de « coup ». Il ne prend jamais de s.', ['beaucou', 'beaucoups', 'bocoup']),
    I('u11-inv-104', 1, T, 'Les savants ont cherché', 'longtem…', 'longtemps', 'avant de fabriquer une pile.', 'Longtemps est fait de « long » et de « temps » : il garde le p et le s muets du mot « temps ».', ['longtemp', 'longtems', 'longtant']),
    I('u11-inv-105', 1, T, 'Ce robot sait marcher ; il sait', 'au…', 'aussi', 'parler.', 'Aussi s\'écrit avec deux s et finit par un simple i. Ce mot invariable ne change jamais.', ['ausi', 'aussie', 'aussit']),
    I('u11-inv-106', 1, T, 'On imprime des livres en Europe', 'depui…', 'depuis', 'plus de cinq cents ans.', 'Depuis est fait de « de » et de « puis » : il garde le s muet de « puis ». Il ne change jamais.', ['depui', 'depuit', 'depuie']),
    I('u11-inv-107', 1, T, 'L\'imprimeur encre d\'abord les lettres ;', 'ensui…', 'ensuite', 'il presse le papier.', 'Ensuite est fait de « en » et de « suite » : il finit par -te. Ce mot invariable ne prend pas de s.', ['ensuit', 'ensuitte', 'ensuites']),
    I('u11-inv-108', 1, T, 'L\'aspirateur robot nettoie le salon', 'pend…', 'pendant', 'notre absence.', 'Pendant finit par -ant avec un t muet, comme maintenant. Range-le avec les mots invariables en t.', ['pandant', 'pendent', 'pendan']),
    I('u11-inv-109', 1, T, 'Les grandes découvertes arrivent', 'souv…', 'souvent', 'après des années de recherche.', 'Souvent finit par -ent avec un t muet. Attention : on entend « an », mais on écrit e-n-t.', ['souvant', 'souven', 'souvend']),
    I('u11-inv-110', 1, T, 'Le prototype est réparé : il roule', 'mainten…', 'maintenant', 'sans faire de bruit.', 'Maintenant finit par -ant avec un t muet, comme pendant. Ce mot invariable ne prend jamais de s.', ['maintenan', 'maintenent', 'maintenand']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-inv-201', 2, T, 'Le facteur a livré', 'hi…', 'hier', 'les pièces du nouveau robot.', 'Hier est un petit mot invariable à mémoriser : un h muet au début, puis i-e-r. Rien de plus à la fin.'),
    I('u11-inv-202', 2, T, 'Nous testerons la fusée à eau', 'dem…', 'demain', 'matin, dans la cour.', 'Demain finit par -ain, comme « main » et « pain ». Ce mot invariable ne prend ni s ni t.'),
    I('u11-inv-203', 2, T, 'Ce robot est', 'tro…', 'trop', 'lourd pour grimper la pente.', 'Trop finit par un p muet, comme beaucoup. Range-le dans la petite liste des mots invariables en p.'),
    I('u11-inv-204', 2, T, 'La voiture sans conducteur roulera', 'bient…', 'bientôt', 'dans nos rues.', 'Dans bientôt, on reconnaît « bien » et « tôt » : garde le chapeau sur le o et le t muet de la fin.'),
    I('u11-inv-205', 2, T, 'La pile est', 'ass…', 'assez', 'puissante pour allumer trois ampoules.', 'Assez finit par -ez, comme « nez ». Ce mot invariable s\'écrit aussi avec deux s.'),
    I('u11-inv-206', 2, T, 'Cette locomotive de 1900 roule', 'enc…', 'encore', 'les jours de fête.', 'Encore finit par -ore, avec un e muet. Ce mot invariable ne prend jamais de s : e-n-c-o-r-e.'),
    I('u11-inv-207', 2, T, 'À dix ans, Lou savait', 'dé…', 'déjà', 'programmer un petit jeu.', 'Déjà porte deux accents : un accent aigu sur le e, un accent grave sur le a. Mot à mémoriser.'),
    I('u11-inv-208', 2, T, 'Le moteur chauffe,', 'al…', 'alors', 'un ventilateur se met en marche.', 'Alors finit par un s muet, comme toujours. Ce mot invariable s\'écrit a-l-o-r-s, sans e.'),
    I('u11-inv-209', 2, T, 'Le robot avance,', 'pui…', 'puis', 'il tourne à gauche devant le mur.', 'Puis finit par un s muet, qu\'on retrouve dans « depuis » et « puisque ». Il ne change jamais.'),
    I('u11-inv-210', 2, T, 'Après trois ans de chantier, le pont est', 'enf…', 'enfin', 'terminé.', 'Enfin est fait de « en » et de « fin » : il finit par -in, sans t ni s. Il ne change jamais.'),

    // Palier 3 : saisie, mots faits de petits mots
    I('u11-inv-301', 3, T, 'On s\'éclairait', 'autref…', 'autrefois', 'avec des bougies.', 'Autrefois est fait de « autre » et de « fois » : il garde le s de « fois », même s\'il ne s\'entend pas.'),
    I('u11-inv-302', 3, T, 'Le ballon s\'envole', 'malg…', 'malgré', 'le petit vent du matin.', 'Malgré finit par un é, sans e ni s derrière. Ce mot invariable est à mémoriser : mal-gré.'),
    I('u11-inv-303', 3, T, 'De nos jours, on trouve des écrans', 'part…', 'partout', ', même dans les voitures.', 'Partout est fait de « par » et de « tout » : il garde le t muet de « tout ». Il ne change jamais.'),
    I('u11-inv-304', 3, T, 'Faute de place, l\'inventeur range ses machines', 'aill…', 'ailleurs', ', dans une grange.', 'Ailleurs finit par un s muet et s\'écrit avec deux l. Ce mot invariable veut dire « dans un autre lieu ».'),
    I('u11-inv-305', 3, T, 'Pour tester son cerf-volant, la jeune inventrice sort', 'deh…', 'dehors', '.', 'Dehors est fait de « de » et de « hors » : il garde le h et le s muet de « hors ».'),
    I('u11-inv-306', 3, T, 'La tour Eiffel mesure', 'envir…', 'environ', 'trois cent trente mètres.', 'Environ finit par -on, sans lettre muette : pas de t, pas de s. Découpe-le pour le retenir : en-vi-ron.'),
    I('u11-inv-307', 3, T, 'Une surprise donne', 'parf…', 'parfois', 'une belle invention, comme le four à micro-ondes.', 'Parfois est fait de « par » et de « fois » : il garde le s de « fois », comme dans « une fois ».'),
    I('u11-inv-308', 3, T, 'Pour ce pont, l\'ingénieur choisit', 'plut…', 'plutôt', 'l\'acier que le bois.', 'Plutôt, en un seul mot, veut dire « de préférence ». Il porte un accent circonflexe et finit par un t muet.'),
    I('u11-inv-309', 3, T, 'La maquette est', 'pres…', 'presque', 'finie : il ne manque que les roues.', 'Presque finit par -que, comme « lorsque » et « puisque ». Ce mot invariable ne prend jamais de s.'),
    I('u11-inv-310', 3, T, 'Les enfants aiment', 'surt…', 'surtout', 'les robots qui parlent.', 'Surtout est fait de « sur » et de « tout » : il garde le t muet de « tout », en un seul mot.'),

    // Palier 4 : saisie, pièges (mots longs, finales trompeuses, exceptions)
    I('u11-inv-401', 4, T, 'Grâce au moteur électrique, ce bus roule', 'désorm…', 'désormais', 'sans fumée.', 'Désormais veut dire « à partir de maintenant ». Il se termine par -ais, avec un s muet, comme jamais.'),
    I('u11-inv-402', 4, T, 'Un inventeur doit', 'quelquef…', 'quelquefois', 'tout recommencer avec patience.', 'Piège : quelquefois s\'écrit en un seul mot, sans s à « quelque », et garde le s final de « fois ».'),
    I('u11-inv-403', 4, T, 'La pile de Volta était très simple ;', 'cepend…', 'cependant', 'elle a ouvert la voie à l\'électricité.', 'Dans cependant, on retrouve « pendant » : même fin en -ant avec un t muet. Le début s\'écrit ce.'),
    I('u11-inv-404', 4, T, 'Au concours, le jury a classé la pile de Volta', 'parm…', 'parmi', 'les inventions les plus utiles de son siècle.', 'Piège : parmi finit par un simple i, sans s ni t, même devant un pluriel. Ne le range pas avec jamais et toujours !'),
    I('u11-inv-405', 4, T, 'On appuie sur le bouton et', 'aussit…', 'aussitôt', 'l\'écran s\'allume.', 'Aussitôt réunit « aussi » et « tôt » : deux s, un accent circonflexe sur le o et un t muet à la fin.'),
    I('u11-inv-406', 4, T, 'L\'horloger montre', 'volonti…', 'volontiers', 'son atelier aux enfants du quartier.', 'Piège : volontiers finit par un s muet, même au singulier. Il veut dire « avec plaisir » et ne change jamais.'),
    I('u11-inv-407', 4, T, 'Le robot est tombé deux fois ;', 'néanmoin…', 'néanmoins', 'l\'équipe garde le sourire.', 'Néanmoins finit comme « moins », par un s muet. Autre piège : il garde son n devant le m, c\'est une exception.'),
    I('u11-inv-408', 4, T, 'Les élèves passent la matinée', 'che…', 'chez', 'un fabricant de jouets en bois.', 'Piège : chez finit par un z muet, comme « nez » et « assez ». Ce petit mot invariable ne prend jamais de s.'),
    I('u11-inv-409', 4, T, 'Vue de', 'pr…s', 'près', ', la puce électronique ressemble à une petite ville.', 'Piège : près, le contraire de « loin », prend un accent grave et un s. « Prêt », lui, veut dire « préparé ».'),
    I('u11-inv-410', 4, T, 'L\'inventeur a laissé', 'expr…', 'exprès', 'un trou dans le couvercle pour que l\'air circule.', 'Piège : exprès finit par -ès, avec un accent grave et un s muet, comme près. Pas d\'accent sur le premier e.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-inv-101', 1, T, 'Un câble très', 'lon…', 'long', 'relie les deux continents sous l\'océan.', 'Au féminin, on dit « longue » : on entend le g. Le mot « long » finit donc par un g muet.', ['lon', 'lont', 'lond']),
    Do('u12-inv-102', 1, T, 'Avant de souder, l\'ouvrière met ses', 'lune…es', 'lunettes', 'de protection.', 'Le son « ette » à la fin d\'un nom s\'écrit avec deux t : des lunettes, comme une trompette.', ['lunètes', 'lunetes', 'lunaites']),
    Ac('u12-inv-103', 1, T, 'Dans le Nautilus, l\'électricité donne une', 'lumi…re', 'lumière', 'douce dans tout le salon.', 'Coupe : lu-miè-re. Devant la syllabe « re », qui a un e muet, le e prend un accent grave.', ['lumiére', 'lumiere', 'lumiêre']),
    Mb('u12-inv-104', 1, T, 'Le mineur fixe une', 'la…pe', 'lampe', 'sur son casque avant de descendre.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m et pas n : une lampe.', ['lanpe', 'lempe', 'lamppe']),
    Ss('u12-inv-105', 1, T, 'Le train à grande', 'vite…e', 'vitesse', 'relie Paris à Lyon en deux heures.', 'Entre deux voyelles, il faut deux s pour entendre « s » : vitesse. Avec un seul s, on lirait « viteze ».', ['vitese', 'vitece', 'vitesce']),
    Gu('u12-inv-106', 1, T, 'Sur le toit de l\'atelier, une', '…irouette', 'girouette', 'montre d\'où vient le vent.', 'Devant i, le g est doux comme un j : une girouette, comme une girafe. Pas besoin d\'autre lettre.', ['jirouette', 'guirouette', 'geirouette']),
    Sa('u12-inv-107', 1, T, 'Le', '…armacien', 'pharmacien', 'prépare un sirop dans son laboratoire.', 'Pense à « pharmacie » : toute la famille garde le ph savant, qui se prononce « f ».', ['farmacien', 'pfarmacien', 'fharmacien']),
    Ti('u12-inv-108', 1, T, 'En 1889, la tour Eiffel attire les visiteurs d\'une grande', 'exposi…', 'exposition', '.', 'C\'est la fin la plus fréquente, -tion, comme dans addition ou natation : le t s\'y prononce « s ».', ['exposission', 'exposision', 'exposicion']),
    Ob('u12-inv-109', 1, T, 'Un', 'pot…', 'poteau', 'en bois porte les fils du télégraphe.', 'Poteau est un nom masculin qui finit par le son « o » : il s\'écrit -eau, comme un chapeau.', ['potau', 'poto', 'poteaut']),
    Ai('u12-inv-110', 1, T, 'Dans la vitrine du musée, un', 'écur…', 'écureuil', 'mécanique croque une noisette.', 'Avec « un », la fin est courte : un écureuil, avec -euil. Il n\'y a pas de e à la fin.', ['écureuille', 'écureil', 'écurueil']),

    // Palier 2 : saisie
    Mu('u12-inv-201', 2, T, 'Au', 'dépar…', 'départ', 'de la course, chaque robot attend le coup de sifflet.', 'Pense au verbe « partir » : on y entend le t. Le mot « départ » finit donc par un t muet.'),
    Do('u12-inv-202', 2, T, 'Le grutier doit', 'a…rocher', 'accrocher', 'la poutre au câble.', 'Au début du mot, ac- double souvent la consonne : accrocher, comme accorder. On écrit deux c.'),
    Ac('u12-inv-203', 2, T, 'Par la', 'fen…tre', 'fenêtre', 'du laboratoire, on aperçoit les éprouvettes.', 'Fenêtre porte un accent circonflexe, comme tête et fête. C\'est un mot à mémoriser : fe-nê-tre.'),
    Mb('u12-inv-204', 2, T, 'Le linge tourne dans le', 'ta…bour', 'tambour', 'de la machine à laver.', 'Devant b, on écrit m et pas n : un tambour, comme une jambe. Les lèvres se ferment pour dire b.'),
    Ss('u12-inv-205', 2, T, 'Ce matin, la', 'le…on', 'leçon', 'de sciences porte sur les aimants.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : une leçon. Sans elle, on lirait « lekon ».'),
    Gu('u12-inv-206', 2, T, 'La grande', 'horlo…e', 'horloge', 'de la gare donne l\'heure aux voyageurs.', 'Devant e, le g est doux comme un j : une horloge. Pas de u, sinon on lirait « horlogue ».'),
    Sa('u12-inv-207', 2, T, 'L\'', '…istoire', 'histoire', 'de l\'imprimerie commence bien avant Gutenberg, en Asie.', 'Histoire commence par un h muet, qu\'on retrouve dans « historien » et « historique ».'),
    Ti('u12-inv-208', 2, T, 'La', 'télévi…', 'télévision', 'en couleur est arrivée en France en 1967.', 'On entend « zion » : c\'est -sion avec un seul s, comme dans « vision » ou « décision ».'),
    Ai('u12-inv-209', 2, T, 'L\'aimant attire la', 'lim…', 'limaille', 'de fer, qui dessine de jolies lignes.', 'Avec « la », c\'est un nom féminin : la fin est longue, -aille. La limaille, ce sont des grains de métal limé.'),
    In('u12-inv-210', 2, T, 'Ce nouveau moteur consomme', 'moin…', 'moins', 'd\'énergie que l\'ancien.', 'Moins finit par un s muet, même devant un singulier. Ce mot invariable s\'écrit m-o-i-n-s.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-inv-301', 3, T, 'Le train à vapeur a été un grand', 'progrè…', 'progrès', 'pour les voyageurs.', 'Pense au verbe « progresser » : on y entend le s. Le mot « progrès » finit donc par un s muet.'),
    Do('u12-inv-302', 3, T, 'Cette voiture électrique', 'a…élère', 'accélère', 'sans faire de bruit.', 'Au début du mot, ac- double souvent le c : accélérer. Le premier c sonne « k », le second « s ».'),
    Ac('u12-inv-303', 3, T, 'Le', 'r…servoir', 'réservoir', 'de la locomotive contient des milliers de litres d\'eau.', 'Coupe : ré-ser-voir. Le e finit la première syllabe et se dit « é » : il prend un accent aigu.'),
    Mb('u12-inv-304', 3, T, 'Un capteur mesure la', 'te…pérature', 'température', 'du four à chaque seconde.', 'Devant p, on écrit m et pas n : tem-pé-ra-tu-re, comme dans « temps » et « tempête ».'),
    Ss('u12-inv-305', 3, T, 'Dans son laboratoire, Marie Curie répète la même', 'expérien…e', 'expérience', 'des dizaines de fois.', 'Devant e, le c se prononce « s » : expérience, comme science ou patience. Pas besoin de cédille.'),
    Gu('u12-inv-306', 3, T, 'Avant le télégraphe, un', 'pi…on', 'pigeon', 'voyageur portait les messages urgents.', 'Devant o, il faut glisser un e pour garder le g doux : un pigeon. Sans le e, on lirait « pigon ».'),
    Sa('u12-inv-307', 3, T, 'Le métronome donne le', 'r…thme', 'rythme', 'au pianiste qui répète.', 'Rythme vient du grec : il s\'écrit avec un y qui se dit « i », et avec th. Pense à « rythmique ».'),
    Ti('u12-inv-308', 3, T, 'Cette courroie assure la', 'transmi…', 'transmission', 'du mouvement jusqu\'à la roue.', 'Pense au verbe « transmettre » : avec les verbes en -mettre, le nom finit par -ssion, avec deux s.'),
    Ob('u12-inv-309', 3, T, 'Le rabot du menuisier fait tomber de fins', 'cop…x', 'copeaux', 'de bois.', 'Un copeau finit par -eau, comme un morceau. Au pluriel, les mots en -eau prennent un x.'),
    In('u12-inv-310', 3, T, 'Le potier tourne la roue avec son pied :', 'ain…', 'ainsi', 'ses deux mains restent libres.', 'Ainsi veut dire « de cette façon ». Il finit par un i tout seul : pas de s, pas de t, jamais.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Do('u12-inv-401', 4, T, 'Le jeune savant rêve de présenter ses travaux devant une', 'a…adémie', 'académie', 'des sciences.', 'Piège : académie est une exception. Malgré son début en ac-, elle ne prend qu\'un seul c.'),
    Ac('u12-inv-402', 4, T, 'Avant le grand jour, l\'équipe fait un dernier', '…ssai', 'essai', 'du moteur.', 'Piège : on entend « é », mais le e est suivi de deux s : pas d\'accent, comme dans « essayer ».'),
    Mb('u12-inv-403', 4, T, 'Une machine enveloppe chaque', 'bo…bon', 'bonbon', 'dans un papier brillant.', 'Piège : bonbon est une exception. Il vient de « bon » répété deux fois et garde son n devant le b.'),
    Ss('u12-inv-404', 4, T, 'La jeune inventrice reçoit une', 'récompen…e', 'récompense', 'pour son robot jardinier.', 'Piège : après une consonne, ici n, un seul s suffit pour entendre « s » : récompense, comme danse.'),
    Gu('u12-inv-405', 4, T, 'Cette pile', 'rechar…able', 'rechargeable', 'sert des centaines de fois.', 'Piège : devant a, il faut glisser un e pour garder le g doux, comme dans « charge » : rechar-gea-ble.'),
    Sa('u12-inv-406', 4, T, 'L\'arbitre lance son', '…ronomètre', 'chronomètre', 'dès que les robots s\'élancent.', 'Piège : on entend « k », mais ce mot savant s\'écrit ch. Il vient du grec « chrono », le temps.'),
    Ti('u12-inv-407', 4, T, 'La', 'ten…', 'tension', 'électrique se mesure en volts, du nom du savant Volta.', 'Piège : tension est à mémoriser. Elle finit par -sion, comme pension, et non par -tion comme attention.'),
    Ob('u12-inv-408', 4, T, 'Le menuisier serre la planche dans un', 'ét…', 'étau', 'avant de la scier.', 'Piège : étau finit par -au, sans e, comme tuyau. Au pluriel, il prend un x : des étaux.'),
    Ai('u12-inv-409', 4, T, 'Grâce à la lumière tournante du phare, le navire évite de justesse un dangereux', 'éc…', 'écueil', '.', 'Piège : après c, on écrit -ueil et non -euil, pour garder le son « k » : un écueil, comme un accueil. Un écueil est un rocher caché sous l\'eau.'),
    In('u12-inv-410', 4, T, 'Ce robot danseur est', 'vrai…', 'vraiment', 'amusant à regarder.', 'Piège : vraiment vient de « vrai » et s\'écrit sans e avant -ment. Les adverbes en -ment sont invariables.')
  ]);
})();
