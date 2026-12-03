/** Thème aventure : phrases des terres 9 à 12 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'aventure';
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
    // Palier 1 : QCM, -eau à la fin des noms masculins, o et au au milieu du mot
    O('u9-ave-101', 1, T, 'Tom Sawyer et Huckleberry Finn filent sur un', 'rad…', 'radeau', 'vers une île.', '« Un radeau » est un nom masculin : pour le son « o » de la fin, la carte dit -eau, comme pour « un bateau ».', ['rado', 'radau', 'radeo']),
    O('u9-ave-102', 1, T, 'L\'exploratrice porte un grand', 'chap…', 'chapeau', 'pour se protéger du soleil.', 'Pense au « chapelier », qui fabrique les chapeaux : le e est déjà là. Le nom masculin finit par -eau.', ['chapo', 'chapau', 'chapot']),
    O('u9-ave-103', 1, T, 'Un perroquet', 's…vage', 'sauvage', 'se pose sur l\'épaule du guide.', 'Ici, le son « o » est au milieu du mot : on l\'écrit au, comme dans « une sauce ». Retiens : sau-va-ge.', ['sovage', 'seauvage', 'sôvage']),
    O('u9-ave-104', 1, T, 'Les marcheurs remplissent leurs gourdes dans un', 'ruiss…', 'ruisseau', 'bien frais.', 'Pense au verbe « ruisseler » : le e est déjà là. Ce nom masculin finit par -eau, comme un bateau.', ['ruisso', 'ruissau', 'ruissot']),
    O('u9-ave-105', 1, T, 'La carte au trésor est cachée sous un gros', 'r…cher', 'rocher', 'gris.', 'Pense à « la roche » : toute la famille s\'écrit avec un simple o, comme « une tomate ».', ['raucher', 'reaucher', 'rôcher']),
    O('u9-ave-106', 1, T, 'Au bout du sentier, on découvre un vieux', 'chât…', 'château', 'couvert de lierre.', 'Pense au « châtelain », le maître du château : le e est déjà là. Le nom masculin finit par -eau.', ['châto', 'châtau', 'châtot']),
    O('u9-ave-107', 1, T, 'Dans la jungle, un', 'ois…', 'oiseau', 'multicolore chante au-dessus des tentes.', 'Devant « oiseau », il y a « un » : c\'est un nom masculin. Le son « o » de la fin s\'écrit -eau, comme pour « un bateau ».', ['oiso', 'oisau', 'oisot']),
    O('u9-ave-108', 1, T, 'Sur le plan, la grotte se trouve à', 'g…che', 'gauche', 'de la cascade.', 'Au milieu du mot, le son « o » s\'écrit ici au, comme dans « une sauce ». Pense aussi au « gaucher ».', ['goche', 'geauche', 'gôche']),
    O('u9-ave-109', 1, T, 'Pendant la pause, Tom partage un gros', 'morc…', 'morceau', 'de pain.', 'Pense au verbe « morceler », couper en morceaux : le e est déjà là. Ce nom masculin finit par -eau.', ['morco', 'morcau', 'morcot']),
    O('u9-ave-110', 1, T, 'Pour planter les piquets de la tente, Malo prend un', 'mart…', 'marteau', '.', 'Pense au verbe « marteler », frapper avec un marteau : le e est déjà là. Le nom finit par -eau.', ['marto', 'martau', 'martot']),

    // Palier 2 : saisie, mots fréquents
    O('u9-ave-201', 2, T, 'Un petit', 'bat…', 'bateau', 'attend les explorateurs au bord du fleuve.', 'Pense au « batelier », qui conduit un bateau : le e est déjà là. C\'est l\'exemple de la carte : -eau.'),
    O('u9-ave-202', 2, T, 'Avec son', 'cout…', 'couteau', ', le guide coupe une mangue en deux.', 'Pense à « la coutellerie », où l\'on fabrique les couteaux : le e est déjà là. Le nom finit par -eau.'),
    O('u9-ave-203', 2, T, 'Au sommet, l\'alpiniste plante un petit', 'drap…', 'drapeau', 'rouge.', '« Un drapeau » est un nom masculin : le son « o » de la fin s\'écrit -eau, comme pour « un bateau ».'),
    O('u9-ave-204', 2, T, 'Dans la vallée, un berger garde son', 'troup…', 'troupeau', 'de moutons.', 'Pense à « la troupe » : un troupeau est une troupe d\'animaux. Ce nom masculin finit par -eau, comme un bateau.'),
    O('u9-ave-205', 2, T, 'La caravane compte douze', 'cham…x', 'chameaux', 'chargés de sacs.', 'Pense à « la chamelle » : le e est déjà là. Un chameau finit par -eau, et le pluriel prend un x.'),
    O('u9-ave-206', 2, T, 'Lina pose la pépite d\'or dans la', 'p…me', 'paume', 'de sa main.', '« La paume » de la main s\'écrit avec au, comme « une sauce ». Ne la confonds pas avec « une pomme », le fruit.'),
    O('u9-ave-207', 2, T, 'Mon oncle a fait le tour du pays à', 'vél…', 'vélo', '.', 'C\'est l\'exemple de la carte : « vélo » finit par un simple o, comme « une photo ». À mémoriser.'),
    O('u9-ave-208', 2, T, 'Le chef du village offre un', 'cad…', 'cadeau', 'à chaque voyageur.', 'Devant « cadeau », il y a « un ». Les noms masculins finissent très souvent par -eau, comme « un oiseau ».'),
    O('u9-ave-209', 2, T, 'Ce soir, le groupe dort dans une petite', '…berge', 'auberge', 'de montagne.', 'Au début du mot, le son « o » s\'écrit ici au, comme dans « un automne » : au-ber-ge. À mémoriser.'),
    O('u9-ave-210', 2, T, 'Les pièces d\'or sont rangées dans un vieux', 'tonn…', 'tonneau', 'en bois.', 'Pense au « tonnelier », qui fabrique les tonneaux : le e est déjà là. Le nom masculin finit par -eau.'),

    // Palier 3 : saisie, mots plus longs et « au » caché au milieu
    O('u9-ave-301', 3, T, 'Au croisement, des', 'écrit…x', 'écriteaux', 'en bois indiquent le chemin du refuge.', 'Un écriteau est un panneau où l\'on a écrit quelque chose : ce nom masculin finit par -eau. Au pluriel, il prend un x : des écriteaux.'),
    O('u9-ave-302', 3, T, 'Le guide traverse le désert sur une vieille', 'mot…', 'moto', 'rouge.', 'On dit « une moto » : un nom féminin ne finit presque jamais en -eau. Il s\'écrit avec un simple o, comme « photo ».'),
    O('u9-ave-303', 3, T, 'L\'alpiniste déroule un long', 'roul…', 'rouleau', 'de corde.', 'Pense au verbe « rouler » : un rouleau, c\'est une corde bien roulée. Ce nom masculin finit par -eau.'),
    O('u9-ave-304', 3, T, 'Après la traversée du torrent, Zoé fait sécher ses', 'ch…ssettes', 'chaussettes', 'au soleil.', 'On retrouve « au » dans toute la famille : chausser, une chaussure, des chaussettes. Le son « o » s\'y écrit au.'),
    O('u9-ave-305', 3, T, 'Dans la savane, une', '…truche', 'autruche', 'court plus vite que notre jeep.', 'Au début du mot, le son « o » s\'écrit ici au, comme dans « un automne » : au-tru-che. À mémoriser.'),
    O('u9-ave-306', 3, T, 'Un', 'lionc…', 'lionceau', 'joue avec la queue de sa mère.', 'Le lionceau est le petit du lion. Comme « un souriceau » ou « un oiseau », ce nom masculin finit par -eau.'),
    O('u9-ave-307', 3, T, 'Sur la rive, un', 'cr…codile', 'crocodile', 'dort au soleil, loin du radeau.', 'Au milieu du mot, on trouve surtout un simple o, comme dans « une tomate » : cro-co-di-le.'),
    O('u9-ave-308', 3, T, 'Le tapir plonge son', 'mus…', 'museau', 'dans la rivière pour boire.', 'Pense à « la muselière », qu\'on met sur le museau : le e est déjà là. Le nom masculin finit par -eau.'),
    O('u9-ave-309', 3, T, 'Les ours pêchent le', 's…mon', 'saumon', 'dans le torrent.', 'Le saumon saute pour remonter les torrents : comme « sauter », il s\'écrit avec au. Une astuce pour le retenir !'),
    O('u9-ave-310', 3, T, 'Au campement, on fait griller des', 's…cisses', 'saucisses', 'sur le feu.', 'Au milieu du mot, le son « o » s\'écrit au, comme dans « une sauce », l\'exemple de la carte.'),

    // Palier 4 : saisie, pièges (noms féminins, -au, lettres muettes après le o)
    O('u9-ave-401', 4, T, 'Avec de la crème, les explorateurs protègent leur', 'p…', 'peau', 'du soleil.', 'Piège ! « La peau » est un nom féminin, et pourtant il finit par -eau. Avec « l\'eau », c\'est la seule exception.'),
    O('u9-ave-402', 4, T, 'Mia plante le', 'noy…', 'noyau', 'de sa mangue près du campement.', 'Piège ! Pas de e dans « noyau » : après le y, on écrit seulement -au, comme dans « un tuyau ». À mémoriser.'),
    O('u9-ave-403', 4, T, 'Le coffre est rempli de', 'joy…x', 'joyaux', 'qui brillent.', 'Piège ! Un joyau s\'écrit -au, sans e, après le y. Comme « des tuyaux », il prend un x quand il y en a plusieurs.'),
    O('u9-ave-404', 4, T, 'Le sherpa porte les tentes sur son', 'd…s', 'dos', '.', '« Sac à dos » : pense à « s\'adosser » et à « un dossier ». On y voit le o simple et on entend le s, muet dans « dos ».'),
    O('u9-ave-405', 4, T, 'Les chevaux traversent la plaine au', 'gal…p', 'galop', '.', 'Piège ! Pense au verbe « galoper » : on y entend le o et le p. « Galop » s\'écrit donc o, puis p muet.'),
    O('u9-ave-406', 4, T, 'Deux rameurs font avancer le', 'can…t', 'canot', 'sur le lac.', 'Piège ! Ce nom masculin ne finit pas par -eau. Pense au verbe « canoter » : o, puis un t muet.'),
    O('u9-ave-407', 4, T, 'Après deux jours de marche, une journée de', 'rep…s', 'repos', 'fait du bien.', 'Piège ! Pense au verbe « se reposer » : on y entend le o et le s. « Repos » s\'écrit o, puis s muet.'),
    O('u9-ave-408', 4, T, 'Au refuge, on verse du', 'sir…p', 'sirop', 'de menthe dans les gourdes.', 'Piège ! Pense au verbe « siroter », boire à petites gorgées : le o est simple. « Sirop » finit par un p muet.'),
    O('u9-ave-409', 4, T, 'Tom remplit un', 's…', 'seau', 'à la rivière pour éteindre le feu de camp.', 'Piège ! Le « seau » qui porte l\'eau s\'écrit -eau, comme « eau ». Ne le confonds pas avec « un saut ».'),
    O('u9-ave-410', 4, T, 'Au marché du village, deux mamans promènent leurs bébés dans des', 'land…', 'landaus', 'en osier.', 'Piège ! Les mots en -au prennent un x au pluriel (des tuyaux, des noyaux), mais « landau » fait exception : des landaus, avec un s.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une devant le nom
    L('u10-ave-101', 1, T, 'À midi, un', 'sol…', 'soleil', 'de plomb chauffe les dunes.', 'Devant le mot, il y a « un » : la fin est donc courte, -eil. Un soleil s\'écrit comme un réveil, sans e final.', ['soleille', 'soleile', 'solail']),
    L('u10-ave-102', 1, T, 'Une', 'ab…', 'abeille', 'sauvage guide les explorateurs vers le miel.', 'Devant le mot, il y a « une » : la fin est donc longue, -eille. « Une abeille » est l\'exemple de la carte.', ['abeil', 'abeile', 'abaille']),
    L('u10-ave-103', 1, T, 'Une', 'gren…', 'grenouille', 'verte saute sur le radeau.', '« Une grenouille » : le petit mot « une » annonce la fin longue, -ouille, avec deux l et un e. Exemple de la carte.', ['grenouil', 'grenouile', 'grenouye']),
    L('u10-ave-104', 1, T, 'Le capitaine tient un', 'gouvern…', 'gouvernail', 'en bois pour diriger le radeau.', '« Un gouvernail » : le petit mot « un » annonce la fin courte, -ail, sans e. Il sert à gouverner le radeau.', ['gouvernaille', 'gouvernaile', 'gouverneil']),
    L('u10-ave-105', 1, T, 'Les villageois offrent une', 'corb…', 'corbeille', 'de fruits aux voyageurs.', 'On dit « une corbeille » : c\'est un nom féminin. Il prend donc la fin longue, -eille, avec deux l et un e.', ['corbeil', 'corbeile', 'corbaille']),
    L('u10-ave-106', 1, T, 'Un', 'écur…', 'écureuil', 'curieux fouine près des sacs à dos.', 'Le mot est précédé de « un » : c\'est un nom masculin. Sa fin est courte, -euil, comme celle d\'un fauteuil.', ['écureuille', 'écureuile', 'écureil']),
    L('u10-ave-107', 1, T, 'Sous la tente, un', 'rév…', 'réveil', 'sonne avant le lever du jour.', 'Avec « un », la fin est courte : un réveil. C\'est l\'exemple de la carte, sans e à la fin.', ['réveille', 'réveile', 'révail']),
    L('u10-ave-108', 1, T, 'Au campement, le cuisinier prépare une', 'ratat…', 'ratatouille', 'bien chaude.', 'La phrase dit « une ratatouille » : nom féminin, donc fin longue. On écrit -ouille, avec deux l et un e final.', ['ratatouil', 'ratatouile', 'ratatoulle']),
    L('u10-ave-109', 1, T, 'À l\'aube, un', 'chevr…', 'chevreuil', 'traverse la clairière sans bruit.', 'On dit « un chevreuil » : avec « un », la fin reste courte. On écrit -euil, sans e final, comme pour un fauteuil.', ['chevreuille', 'chevreuile', 'chevreil']),
    L('u10-ave-110', 1, T, 'Les grimpeurs longent une', 'mur…', 'muraille', 'de rochers.', 'Regarde le petit mot devant : « une ». La fin est donc longue : une muraille, avec -aille, comme une paille.', ['murail', 'muraile', 'mureille']),

    // Palier 2 : saisie, noms courants
    L('u10-ave-201', 2, T, 'Après une longue marche, le', 'somm…', 'sommeil', 'vient très vite.', 'On dit « le sommeil », « un sommeil profond » : nom masculin, donc fin courte, -eil, comme un réveil.'),
    L('u10-ave-202', 2, T, 'Le plongeur admire un', 'cor…', 'corail', 'rouge au fond du lagon.', 'Regarde le petit mot devant : « un ». La fin est donc courte : un corail, avec -ail, sans e final.'),
    L('u10-ave-203', 2, T, 'Dans la jungle, de grandes', 'f…s', 'feuilles', 'servent de parapluie.', 'On dit « une feuille » : nom féminin, donc fin longue, -euille. C\'est l\'exemple de la carte, ici au pluriel.'),
    L('u10-ave-204', 2, T, 'Un petit crabe pince le gros', 'ort…', 'orteil', 'de Tom, qui éclate de rire.', '« Le gros orteil », « un orteil » : c\'est un nom masculin. Sa fin est courte, -eil, comme celle d\'un réveil.'),
    L('u10-ave-205', 2, T, 'Le sentier disparaît sous les', 'brouss…s', 'broussailles', '.', 'On dit « une broussaille » : nom féminin, donc fin longue, -aille, comme une paille. Ici, il est au pluriel.'),
    L('u10-ave-206', 2, T, 'Le guide tend l\'', 'or…', 'oreille', ': une cascade chante tout près.', '« Tendre l\'oreille » : on dit « une oreille », nom féminin. La fin est donc longue, -eille, avec un e final.'),
    L('u10-ave-207', 2, T, 'Avant le départ, le vieux marin donne un', 'cons…', 'conseil', 'aux enfants.', 'Devant le mot, il y a « un » : c\'est le nom, un conseil, avec la fin courte -eil. Le verbe, lui, s\'allonge.'),
    L('u10-ave-208', 2, T, 'Dans Le Robinson suisse, le père sauve de l\'épave tout un', 'attir…', 'attirail', ': outils, cordes et clous.', '« Tout un attirail » : le petit mot « un » annonce la fin courte, -ail, sans e final, comme pour un travail.'),
    L('u10-ave-209', 2, T, 'Au soleil, les', 'éc…s', 'écailles', 'du lézard brillent comme de l\'or.', 'On dit « une écaille » : nom féminin, donc fin longue, -aille, comme une paille. Ici, il est au pluriel.'),
    L('u10-ave-210', 2, T, 'Les enfants s\'arrêtent sur le', 's…', 'seuil', 'de la grotte et allument leurs lampes.', '« Le seuil » de la grotte, « un seuil » : nom masculin. La fin est donc courte, -euil, sans e final.'),

    // Palier 3 : saisie, noms plus longs et verbes
    L('u10-ave-301', 3, T, 'Avec sa loupe, Nora étudie chaque', 'dét…', 'détail', 'de la carte au trésor.', '« Chaque détail », « un détail » : c\'est un nom masculin. Sa fin est courte, -ail, comme celle d\'un travail.'),
    L('u10-ave-302', 3, T, 'Cette cascade cachée dans la jungle est une vraie', 'merv…', 'merveille', '.', 'Devant le mot, il y a « une vraie » : nom féminin, donc fin longue. Une merveille s\'écrit -eille.'),
    L('u10-ave-303', 3, T, 'Au retour de l\'expédition, la famille fête les', 'retrouv…s', 'retrouvailles', '.', 'C\'est un nom féminin : la fin est longue, -aille, comme une paille. Il s\'emploie toujours au pluriel.'),
    L('u10-ave-304', 3, T, 'Au sommet, la plus jeune grimpeuse brandit fièrement sa', 'méd…', 'médaille', 'd\'or.', 'Ici, ni « un » ni « une » devant le mot : remplace « sa » par un petit mot. On dit « une médaille » : nom féminin, donc fin longue, -aille.'),
    L('u10-ave-305', 3, T, 'Toute la soirée, le guide', 'v…', 'veille', 'sur le feu de camp.', 'Ici, « veille » dit ce que fait le guide : c\'est un verbe. La carte le dit : pour les verbes, la forme est longue.'),
    L('u10-ave-306', 3, T, 'Avant de traverser le désert, la caravane se', 'ravit…', 'ravitaille', 'en eau.', 'C\'est un verbe : elle se ravitaille. Pour les verbes, c\'est toujours la forme longue, -aille.'),
    L('u10-ave-307', 3, T, 'Au lever du soleil, un oiseau', 'gaz…', 'gazouille', 'au-dessus des tentes.', 'Que fait l\'oiseau ? Il gazouille : c\'est un verbe. Les verbes prennent toujours la forme longue, ici -ouille.'),
    L('u10-ave-308', 3, T, 'Le vieux coffre du pirate est couvert de', 'r…', 'rouille', 'orange.', 'Ici, « de » ne dit rien : essaie avec un petit mot. On dit « la rouille », « une rouille » : nom féminin, donc fin longue, -ouille, comme une grenouille.'),
    L('u10-ave-309', 3, T, 'Au milieu du champ, un', 'épouvant…', 'épouvantail', 'porte le chapeau d\'un explorateur.', 'Devant le mot, il y a « un » : la fin est courte. Un épouvantail s\'écrit -ail, sans e, même s\'il est très long.'),
    L('u10-ave-310', 3, T, 'Lina', 'f…', 'fouille', 'son sac pour retrouver sa boussole.', 'C\'est un verbe : elle fouille. La carte le dit : pour les verbes, c\'est toujours la forme longue.'),

    // Palier 4 : saisie, pièges (-ueil après c ou g, noms masculins à fin longue, verbes)
    L('u10-ave-401', 4, T, 'Au village, les voyageurs reçoivent un', 'acc…', 'accueil', 'plein de sourires.', 'Piège ! Après c, on écrit -ueil et pas -euil : un accueil. Et avec « un », pas de e final.'),
    L('u10-ave-402', 4, T, 'Le vieux guide raconte ses exploits sans', 'org…', 'orgueil', '.', 'Piège ! Après g, on écrit -ueil et pas -euil : l\'orgueil, comme l\'accueil. C\'est le piège de la carte.'),
    L('u10-ave-403', 4, T, 'L\'exploratrice a écrit un', 'rec…', 'recueil', 'de ses plus beaux récits de voyage.', 'Piège ! Après c, on écrit -ueil et pas -euil : un recueil, comme un accueil. Pas de e final.'),
    L('u10-ave-404', 4, T, 'Malik glisse le plan plié dans son', 'portef…', 'portefeuille', '.', 'Piège ! On dit « un portefeuille », et pourtant la fin est longue : le mot est fait de « porte » et de « feuille ».'),
    L('u10-ave-405', 4, T, 'Sur le chemin, Zoé', 'c…', 'cueille', 'des mûres pour toute l\'équipe.', 'Piège ! C\'est un verbe, donc forme longue. Et après c, on écrit -ueille, comme dans « accueil ».'),
    L('u10-ave-406', 4, T, 'Chaque matin, le chant des perroquets', 'rév…', 'réveille', 'les campeurs.', 'Piège ! Ici, c\'est le verbe : il réveille, forme longue. Le nom, lui, a la fin courte : un réveil.'),
    L('u10-ave-407', 4, T, 'Toute l\'équipe', 'trav…', 'travaille', 'à la construction du radeau.', 'Piège ! Ici, c\'est le verbe : elle travaille, forme longue. Le nom, lui, a la fin courte : un travail.'),
    L('u10-ave-408', 4, T, 'Avec son canif, Paul', 't…', 'taille', 'un bâton de marche.', 'Piège ! Ici, « taille » dit ce que fait Paul : c\'est un verbe, donc forme longue. Il taille, avec -aille.'),
    L('u10-ave-409', 4, T, 'Une', 'vi…', 'vieille', 'carte jaunie dort au fond de la malle.', 'Piège ! « Vieille » est un adjectif au féminin, avec « une carte » : il prend la fin longue, -eille.'),
    L('u10-ave-410', 4, T, 'Au bord du sentier pousse du', 'fen…', 'fenouil', 'sauvage qui sent bon.', 'Piège ! On dit « du fenouil », « un fenouil » : nom masculin, donc fin courte, -ouil, sans e final.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-ave-101', 1, T, 'Les mules du village connaissent', 'toujour…', 'toujours', 'le chemin du refuge.', '« Toujours » ne change jamais et finit par un s muet. La carte le range avec « depuis » et « jamais ».', ['toujour', 'toujourt', 'toujoure']),
    I('u11-ave-102', 1, T, 'Un bon explorateur ne part', 'jam…', 'jamais', 'sans sa gourde.', '« Jamais » finit par -ais : le s ne s\'entend pas, mais il est toujours là. C\'est un mot en s de la carte.', ['jamai', 'jamait', 'jamès']),
    I('u11-ave-103', 1, T, 'Il y a', 'beauc…', 'beaucoup', 'de singes dans cette forêt.', 'Dans « beaucoup », on voit « beau » puis « coup » : il garde le p muet de « coup ». La carte le range avec « trop ».', ['beaucou', 'beaucout', 'beaucoud']),
    I('u11-ave-104', 1, T, 'Les héros de Deux ans de vacances explorent', 'longtem…', 'longtemps', 'leur île.', 'Coupe le mot en deux : « long » et « temps ». Il garde toutes leurs lettres, même le p et le s qu\'on n\'entend pas.', ['longtemp', 'longtems', 'longtant']),
    I('u11-ave-105', 1, T, 'Le guide se lève', 'av…', 'avant', 'le soleil.', '« Avant » finit par -ant, avec un t muet, comme « pendant » et « maintenant ». C\'est un mot en t, il ne change jamais.', ['avan', 'avand', 'avans']),
    I('u11-ave-106', 1, T, 'Le radeau descend le fleuve', 'depui…', 'depuis', 'trois jours.', 'Dans « depuis », on retrouve le petit mot « puis » : il finit par un s muet. C\'est un mot en s de la carte.', ['depui', 'depuit', 'depuie']),
    I('u11-ave-107', 1, T, 'On monte la tente, et', 'ensui…', 'ensuite', 'on allume le feu de camp.', 'Dans « ensuite », on voit le mot « suite » : c\'est ce qui vient à la suite du reste. Il finit donc par -te.', ['ensuit', 'ensuitte', 'ensuie']),
    I('u11-ave-108', 1, T, 'Le guide raconte des légendes', 'pend…', 'pendant', 'la veillée.', '« Pendant » finit par -ant, avec un t qu\'on n\'entend pas. La carte le range avec « souvent », dans les mots en t.', ['pendan', 'pendent', 'pendans']),
    I('u11-ave-109', 1, T, 'En montagne, le temps change', 'souv…', 'souvent', 'très vite.', '« Souvent » finit par -ent, avec un t muet, comme « pendant » et « maintenant ». Il ne change jamais.', ['souvant', 'souven', 'souvend']),
    I('u11-ave-110', 1, T, 'La pluie a cessé : nous pouvons repartir', 'mainten…', 'maintenant', '.', '« Maintenant » finit par -ant, avec un t muet. Avec « pendant » et « souvent », c\'est un des mots en t de la carte.', ['maintenan', 'maintenent', 'maintenand']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-ave-201', 2, T, 'Les explorateurs ont atteint le sommet', 'hi…', 'hier', 'soir.', '« Hier » est sur la liste de la carte : un petit mot à mémoriser, avec un h muet au début et un r à la fin.'),
    I('u11-ave-202', 2, T, 'Le groupe traversera le pont de lianes', 'dem…', 'demain', 'matin.', '« Demain », le jour d\'après, finit par -ain, comme « la main ». Rien après le n : ni s, ni t.'),
    I('u11-ave-203', 2, T, 'Ce sac est', 'tro…', 'trop', 'lourd pour grimper jusqu\'au col.', '« Trop » finit par un p muet. La carte le range avec « beaucoup », les mots invariables en p.'),
    I('u11-ave-204', 2, T, 'Le campement sera monté', 'apr…', 'après', 'la traversée du torrent.', '« Après » prend un accent grave et un s muet : -ès. Le contraire, « avant », n\'a ni accent ni s. À mémoriser.'),
    I('u11-ave-205', 2, T, 'Les marcheurs boivent un peu d\'eau,', 'pui…', 'puis', 'ils repartent.', '« Puis » finit par un s muet : on le retrouve dans « depuis ». Ne le confonds pas avec « un puits ».'),
    I('u11-ave-206', 2, T, 'Ce soir, les voyageurs dorment', 'ch…', 'chez', 'un berger de la vallée.', '« Chez » finit par -ez, comme « le nez » et « assez ». Ce petit mot invariable est à mémoriser.'),
    I('u11-ave-207', 2, T, 'Il est', 'tar…', 'tard', ': les étoiles brillent déjà au-dessus des tentes.', '« Tard » finit par un d muet. Pense au verbe « tarder » et à « un retard » : le d s\'y fait entendre.'),
    I('u11-ave-208', 2, T, 'À l\'ombre des grands arbres, il fait', 'moin…', 'moins', 'chaud.', '« Moins » finit toujours par un s muet, comme « toujours ». Ce mot invariable ne change jamais.'),
    I('u11-ave-209', 2, T, 'Tom ouvre le coffre : une carte ancienne se trouve', 'ded…', 'dedans', '.', '« Dedans » contient le petit mot « dans » : il finit par -ans, avec un s muet. Pense : de-dans.'),
    I('u11-ave-210', 2, T, 'Il reste', 'ass…', 'assez', 'de riz pour tout le voyage.', '« Assez » finit par -ez, comme « chez » et « le nez ». Ce mot invariable prend deux s au milieu.'),

    // Palier 3 : saisie, mots plus longs
    I('u11-ave-301', 3, T, 'Des caravanes passaient', 'autref…', 'autrefois', 'par ce col de montagne.', 'Dans « autrefois », on voit « autre » et « fois » : le s muet de « fois » reste. Il veut dire « il y a longtemps ».'),
    I('u11-ave-302', 3, T, 'Le groupe avance bien', 'malg…', 'malgré', 'la chaleur.', '« Malgré » est sur la liste de la carte : il finit par un é, sans e ni s après. Pense : mal-gré.'),
    I('u11-ave-303', 3, T, 'Pour traverser la rivière, le guide choisit', 'plut…', 'plutôt', 'le radeau que le pont de lianes.', '« Plutôt », en un seul mot, veut dire « de préférence ». On y voit « tôt », avec son accent et son t muet.'),
    I('u11-ave-304', 3, T, 'Léa soulève la pierre plate : le coffre est caché', 'dessou…', 'dessous', '.', '« Dessous » contient le petit mot « sous » : il finit par un s muet. Et il prend deux s au milieu.'),
    I('u11-ave-305', 3, T, 'La grotte se cache', 'derri…', 'derrière', 'un rideau de lianes.', '« Derrière » prend deux r, puis -ière avec un accent grave, comme « rivière ». Il ne change jamais.'),
    I('u11-ave-306', 3, T, 'Le sentier est long et raide ;', 'néanm…', 'néanmoins', ', personne ne se plaint.', '« Néanmoins » veut dire « pourtant ». Il prend un accent aigu sur le é, puis finit comme « moins », avec un s muet.'),
    I('u11-ave-307', 3, T, 'Un toucan vient', 'parf…', 'parfois', 'se poser près du campement.', '« Parfois » réunit « par » et « fois » : il garde le s muet du mot « fois », comme « autrefois ».'),
    I('u11-ave-308', 3, T, 'Cette fleur géante ne pousse nulle part', 'aill…', 'ailleurs', 'que dans cette jungle.', '« Ailleurs » veut dire « dans un autre endroit ». Il prend deux l et finit par un s muet, comme « toujours ».'),
    I('u11-ave-309', 3, T, 'Quand il fait beau, les explorateurs dorment', 'deh…', 'dehors', ', sous les étoiles.', '« Dehors » contient le mot « hors » : un h au milieu et un s muet à la fin. Pense : de-hors.'),
    I('u11-ave-310', 3, T, 'Le radeau est', 'pres…', 'presque', 'terminé : il manque la voile.', '« Presque » finit par -que : on y voit le petit mot « que ». Pas de s à la fin, ce mot ne change jamais.'),

    // Palier 4 : saisie, pièges et mots qui se ressemblent
    I('u11-ave-401', 4, T, 'Grâce au nouveau pont, on traverse', 'désorm…', 'désormais', 'le torrent à pied sec.', 'On retrouve « mais » à la fin de « désormais », comme dans « jamais » : -ais, avec un s muet. Il veut dire « à partir de maintenant ».'),
    I('u11-ave-402', 4, T, 'Au fond du coffre, une bague en or brille', 'parm…', 'parmi', 'des dizaines de pièces anciennes.', 'Piège ! Même suivi d\'un pluriel, « parmi » ne prend jamais de s : il s\'arrête au i, alors que « jamais » et « toujours » en ont un.'),
    I('u11-ave-403', 4, T, 'Pour éviter la chaleur, les marcheurs partent', 'plus t…', 'plus tôt', 'que la veille.', 'Piège ! Ici, c\'est le contraire de « plus tard » : on écrit en deux mots, « plus tôt ». « Plutôt », en un seul mot, veut dire « de préférence ».'),
    I('u11-ave-404', 4, T, 'Le guide siffle et la mule arrive', 'aussit…', 'aussitôt', '.', 'Coupe le mot en deux : « aussi » et « tôt ». Il garde le ô et le t muet de « tôt ». Il veut dire « tout de suite ».'),
    I('u11-ave-405', 4, T, 'Le berger partage', 'volonti…', 'volontiers', 'son fromage avec les marcheurs.', 'Piège ! « Volontiers » finit par -ers : le r et le s sont muets. Pense à « volontaire », où le r s\'entend.'),
    I('u11-ave-406', 4, T, 'Le campement est installé tout', 'pr…', 'près', 'de la cascade.', 'Piège ! Tout « près » de la cascade veut dire « pas loin » : accent grave et s muet. « Prêt » veut dire « préparé ».'),
    I('u11-ave-407', 4, T, 'En montagne, on ne part pas', 's…', 'sans', 'prévenir le gardien du refuge.', 'Piège ! « Sans », le contraire de « avec », finit par -ans. Ne le confonds pas avec « cent », le nombre.'),
    I('u11-ave-408', 4, T, 'Demain, il faudra emporter', 'dav…tage', 'davantage', 'd\'eau pour traverser les dunes.', 'Piège ! « Davantage », qui veut dire « plus », s\'écrit en un seul mot, sans apostrophe, avec -an- au milieu.'),
    I('u11-ave-409', 4, T, 'Les singes se taisent', 'quan…', 'quand', 'la pluie commence à tomber.', 'Piège ! « Quand », qui veut dire « au moment où », finit par un d muet. Avec un t, « quant à » a un autre sens.'),
    I('u11-ave-410', 4, T, 'Le guide a choisi', 'expr…', 'exprès', 'un chemin facile pour les plus jeunes.', 'Piège ! « Exprès » finit comme « près » et « après » : un accent grave et un s muet. À mémoriser.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-ave-101', 1, T, 'Les tentes sont plantées au', 'bor…', 'bord', 'de la lagune.', 'Pense à « la bordure » et au verbe « border » : on y entend le d. « Bord » finit donc par un d muet.', ['bor', 'bort', 'borc']),
    Do('u12-ave-102', 1, T, 'Une', 'passere…e', 'passerelle', 'de cordes relie les deux falaises.', 'La fin -elle double le l : une passerelle. On entend « è » devant les deux l, comme dans « belle ».', ['passerele', 'passerèle', 'passerèlle']),
    Ac('u12-ave-103', 1, T, 'Dans la savane, un', 'z…bre', 'zèbre', 'galope près de la piste.', 'Coupe en syllabes : zè-bre. La syllabe d\'après a un e muet, donc on met un accent grave, comme pè-re.', ['zébre', 'zebre', 'zêbre']),
    Mb('u12-ave-104', 1, T, 'Au village, un', 'ta…bour', 'tambour', 'annonce le retour des explorateurs.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m au lieu de n : un tambour.', ['tanbour', 'tenbour', 'tembour']),
    Ss('u12-ave-105', 1, T, 'Le guide garde des pansements dans sa', 'trou…e', 'trousse', 'de secours.', 'Entre deux voyelles, il faut deux s pour entendre « s » : une trousse. Avec un seul, on lirait « trouze ».', ['trouse', 'trouze', 'trouçe']),
    Gu('u12-ave-106', 1, T, 'Les rameurs font glisser la', 'piro…e', 'pirogue', 'sur le fleuve.', 'Pour garder un g dur devant e, on ajoute un u : une pirogue, comme une bague. Sans lui, on lirait « piroje ».', ['piroge', 'piroghe', 'pirogeu']),
    Sa('u12-ave-107', 1, T, 'Au coin du feu, la guide raconte une', '…istoire', 'histoire', 'de pirates.', 'Le h du début ne se prononce pas, comme dans « l\'heure » et « l\'hiver ». Pense à « un historien ».', ['istoire', 'isthoire', 'ystoire']),
    Ti('u12-ave-108', 1, T, 'L\'', 'explora…', 'exploration', 'de la grotte dure tout l\'après-midi.', '-tion est la fin la plus fréquente, comme dans « la natation ». Le t s\'y prononce « s » : exploration.', ['explorassion', 'explorasion', 'exploracion']),
    Ob('u12-ave-109', 1, T, 'L\'entrée de la grotte est cachée par un', 'rid…', 'rideau', 'de lianes.', 'Devant « rideau », il y a « un ». Ce nom masculin finit par -eau, comme beaucoup d\'autres : un bateau, un oiseau.', ['rido', 'ridau', 'ridot']),
    Ai('u12-ave-110', 1, T, 'Au bord du chemin, Lou goûte une', 'gros…', 'groseille', 'bien rouge.', 'On dit « une groseille » : nom féminin, donc fin longue. On écrit -eille, avec deux l et un e final.', ['groseil', 'groseile', 'grosaille']),

    // Palier 2 : saisie
    Mu('u12-ave-201', 2, T, 'D\'un', 'regar…', 'regard', ', le guide compte tous les marcheurs.', 'Pense au verbe « regarder » : on y entend le d. Le mot « regard » finit donc par un d muet.'),
    Do('u12-ave-202', 2, T, 'Chaque soir, le cuisinier', 'a…orte', 'apporte', 'la soupe près du feu.', 'Au début du mot, ap- double souvent le p : apporter. C\'est l\'exemple de la carte, avec deux p.'),
    Ac('u12-ave-203', 2, T, 'Une vieille', 'l…gende', 'légende', 'parle d\'un trésor caché sous le volcan.', 'Coupe en syllabes : lé-gen-de. Le premier e finit sa syllabe et se dit « é » : il prend un accent aigu.'),
    Mb('u12-ave-204', 2, T, 'À midi, la caravane s\'arrête à l\'', 'o…bre', 'ombre', 'd\'un grand rocher.', 'Regarde la lettre qui suit : c\'est un b. Devant b, on écrit m au lieu de n : une ombre.'),
    Ss('u12-ave-205', 2, T, 'Un jeune', 'gar…on', 'garçon', 'du village guide les voyageurs jusqu\'au gué.', 'Devant o, le c a besoin d\'une cédille pour faire « s » : un garçon. C\'est l\'exemple de la carte.'),
    Gu('u12-ave-206', 2, T, 'Le singe a chipé la', 'man…e', 'mangue', 'que Léo venait de cueillir.', 'Pour garder un g dur devant e, on ajoute un u : une mangue, comme une bague. Sans lui, on lirait « manje ».'),
    Ti('u12-ave-207', 2, T, 'Les enfants ont la', 'permi…', 'permission', 'de dormir sous la tente.', 'Pense au verbe « permettre » : avec les verbes en -mettre, la carte dit -ssion. Une permission.'),
    Ob('u12-ave-208', 2, T, 'Une', 's…terelle', 'sauterelle', 'verte bondit sur le sac de couchage.', 'Pense au verbe « sauter » : la sauterelle saute. Toute la famille s\'écrit avec au.'),
    Ai('u12-ave-209', 2, T, 'Dans la vallée, les bergers rassemblent le', 'bét…', 'bétail', 'avant la nuit.', '« Le bétail » est un nom masculin : sa fin est courte, -ail, sans e final. Ce sont les bêtes du troupeau.'),
    In('u12-ave-210', 2, T, 'En randonnée, il faut', 'surtou…', 'surtout', 'boire de l\'eau très souvent.', '« Surtout » réunit « sur » et « tout » : il garde le t muet du mot « tout ». Il ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-ave-301', 3, T, 'Dans cette jungle, le', 'clima…', 'climat', 'est chaud et humide toute l\'année.', 'Pense à « climatique » et à « climatiser » : on y entend le t. « Climat » finit donc par un t muet.'),
    Do('u12-ave-302', 3, T, 'Le radeau', 'a…oste', 'accoste', 'en douceur sur une plage de sable blanc.', 'Au début du mot, ac- double souvent le c : accoster, c\'est-à-dire toucher la côte. Retiens les deux c.'),
    Ac('u12-ave-303', 3, T, 'Qui a dessiné ce plan ? C\'est un vrai', 'myst…re', 'mystère', '.', 'Coupe en syllabes : mys-tè-re. La syllabe d\'après a un e muet, donc on met un accent grave.'),
    Mb('u12-ave-304', 3, T, 'À la source, Mia', 're…plit', 'remplit', 'les gourdes de toute l\'équipe.', 'Regarde la lettre qui suit : c\'est un p. Devant p, on écrit m au lieu de n : elle remplit.'),
    Ss('u12-ave-305', 3, T, 'Le sentier longe une haute', 'falai…e', 'falaise', 'au-dessus de la mer.', 'On entend « z » : entre deux voyelles, un seul s chante « z », comme dans « une rose ». Une falaise.'),
    Gu('u12-ave-306', 3, T, 'Un vieux', 'villa…ois', 'villageois', 'indique le chemin de la cascade.', 'Pour garder un g doux devant o, on glisse un e : un villageois, comme « un pigeon ».'),
    Sa('u12-ave-307', 3, T, 'Les galeries de la grotte forment un vrai', 'lab…rinthe', 'labyrinthe', '.', 'Ce mot vient du grec : il prend un y qui se dit « i », puis un th qui se dit « t ». À mémoriser.'),
    Ti('u12-ave-308', 3, T, 'Dans la neige, la', 'progre…', 'progression', 'du groupe est lente mais joyeuse.', 'Pense au verbe « progresser », avec deux s : le nom garde ces deux s. Une progression, comme la passion.'),
    Ob('u12-ave-309', 3, T, 'Dans la neige, les', 'traîn…x', 'traîneaux', 'glissent derrière une meute de chiens.', 'Un traîneau est un nom masculin : le son « o » de la fin s\'écrit -eau. Comme ils sont plusieurs, on ajoute un x : des traîneaux.'),
    In('u12-ave-310', 3, T, 'Après l\'averse,', 'soud…', 'soudain', 'un arc-en-ciel apparaît au-dessus de la vallée.', '« Soudain » veut dire « tout à coup ». Il finit par -ain, comme « demain », sans e ni s quand il est invariable.'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-ave-401', 4, T, 'Au loin, un jeune', 'lou…', 'loup', 'joue dans la neige.', 'Piège ! La famille trompe : « louve » et « louveteau » ont un v, mais « loup » finit par un p muet. À mémoriser.'),
    Do('u12-ave-402', 4, T, 'Le vent', 'a…latit', 'aplatit', 'les hautes herbes de la savane.', 'Piège ! « Aplatir » vient de « plat » : un seul p, même s\'il commence par ap-, comme « apercevoir ».'),
    Ac('u12-ave-403', 4, T, 'Une grosse', 'pi…rre', 'pierre', 'plate sert de table aux campeurs.', 'Piège ! Le e est suivi de deux consonnes, deux r : pas d\'accent. On l\'entend pourtant « è », comme dans « belle ».'),
    Mb('u12-ave-404', 4, T, 'Au', 'pri…temps', 'printemps', ', les cols de montagne s\'ouvrent de nouveau.', 'Piège ! Devant le t, on écrit n : prin-temps. Mais plus loin, devant le p, on écrit bien m, comme « temps ».'),
    Ss('u12-ave-405', 4, T, 'Une', 'sour…e', 'source', 'd\'eau claire jaillit entre les rochers.', 'Piège ! Après une consonne, le son « s » peut aussi s\'écrire c devant e : une source, comme une cerise.'),
    Gu('u12-ave-406', 4, T, 'Tout au long de la montée, le guide', 'encoura…ait', 'encourageait', 'les plus jeunes.', 'Piège ! Pour garder un g doux devant a, on glisse un e : il encourageait, comme « il nageait ».'),
    Sa('u12-ave-407', 4, T, 'Autour du feu, les villageois dansent au', 'r…me', 'rythme', 'des tambours.', 'Piège ! Ce mot grec cache deux lettres savantes : un y qui se dit « i », puis un th qui se dit « t ». R-y-t-h-m-e.'),
    Ti('u12-ave-408', 4, T, 'Chaque conteur du village a sa', 'ver…', 'version', 'de la légende du trésor.', 'Piège ! Après r, la carte le dit, on trouve aussi -sion avec un seul s : une version, une excursion.'),
    Ai('u12-ave-409', 4, T, 'Le gardien du refuge nous', 'cons…', 'conseille', 'de partir avant le lever du soleil.', 'Piège ! Ici, c\'est le verbe : il conseille, forme longue. Le nom, lui, a la fin courte : un conseil.'),
    In('u12-ave-410', 4, T, 'Cette traversée en radeau était', 'vrai…', 'vraiment', 'magnifique.', 'Piège ! « Vraiment » vient de « vrai » : on ajoute -ment tout de suite, sans e entre les deux.')
  ]);
})();
