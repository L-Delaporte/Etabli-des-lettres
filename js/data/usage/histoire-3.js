/** Thème histoire : phrases des terres 9 à 12 de la route de l'orthographe d'usage. Textes originaux. */
(function () {
  const T = 'histoire';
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
    O('u9-his-101', 1, T, 'Les Vikings partent explorer la mer sur un long', 'bat…', 'bateau', 'à voile carrée.', 'Un bateau : nom masculin terminé par le son « o ». Comme château ou gâteau, il prend -eau.', ['bato', 'batau', 'bateaut']),
    O('u9-his-102', 1, T, 'Cyrano de Bergerac salue la foule avec son grand', 'chap…', 'chapeau', 'à plume.', 'Le chapelier fabrique des chapeaux : le e de la famille revient dans -eau.', ['chapo', 'chapau', 'chapot']),
    O('u9-his-103', 1, T, 'Léonard de Vinci observe chaque', 'ois…', 'oiseau', 'pour imaginer une machine volante.', 'Oiseau est masculin et finit par le son « o » : on écrit -eau, comme dans « oiselier ».', ['oisau', 'oiso', 'oiseaut']),
    O('u9-his-104', 1, T, 'Au XIXe siècle, un enfant reçoit une orange en', 'cad…', 'cadeau', 'à Noël.', 'Cadeau, nom masculin, finit par le son « o » écrit -eau, comme bureau ou manteau.', ['cado', 'cadau', 'cadot']),
    O('u9-his-105', 1, T, 'À Lascaux, les peintres utilisent de l\'ocre', 'j…ne', 'jaune', 'et rouge.', 'Dans jaune, le son « o » du milieu s\'écrit au, comme dans « chaud ». Retiens : j-au-ne.', ['jone', 'jeaune', 'jône']),
    O('u9-his-106', 1, T, 'Au château, le boulanger allume son four dès l\'', '…be', 'aube', '.', 'L\'aube, le tout début du jour, commence par au, comme « aurore ». Mot à retenir : au-be.', ['obe', 'eaube', 'haube']),
    O('u9-his-107', 1, T, 'Au Moyen Âge, le berger mène son', 'troup…', 'troupeau', 'dans les prés.', 'Troupeau vient de « troupe » ; c\'est un nom masculin en son « o » : il finit par -eau.', ['troupo', 'troupau', 'troupot']),
    O('u9-his-108', 1, T, 'Au Moyen Âge, les Normands pressent des', 'p…mmes', 'pommes', 'pour faire du cidre.', 'Dans pomme, le son « o » s\'écrit avec un simple o, comme dans « pommier » et « pommade ».', ['paummes', 'peaummes', 'pômmes']),
    O('u9-his-109', 1, T, 'En Chine, le marchand de thé porte sa charge sur l\'', 'ép…le', 'épaule', '.', 'Épaule s\'écrit avec au au milieu : é-pau-le. Ce mot est à apprendre par cœur.', ['épole', 'épeaule', 'épôle']),
    O('u9-his-110', 1, T, 'Le forgeron gaulois frappe le fer avec son', 'mart…', 'marteau', '.', 'Le verbe « marteler » garde le e : le nom masculin marteau finit donc par -eau.', ['marto', 'martau', 'marteaut']),

    // Palier 2 : saisie, mots fréquents
    O('u9-his-201', 2, T, 'Dans le jardin du monastère, un jeune moine nourrit deux', 'corb…x', 'corbeaux', 'apprivoisés.', 'Un corbeau s\'écrit -eau, comme un moineau ou un étourneau. Au pluriel : x, des corbeaux.'),
    O('u9-his-202', 2, T, 'Les bâtisseurs de la cathédrale de Chartres se mettent au travail dès l\'', '…rore', 'aurore', '.', 'Aurore, le lever du jour, commence par au, comme aube. Retiens : au-ro-re.'),
    O('u9-his-203', 2, T, 'Au printemps, la bergère du village compte les', 'agn…x', 'agneaux', 'nés dans la bergerie.', 'On dit « agnelle » et « agneler » : le e de la famille reste. Un agneau, des agneaux avec un x.'),
    O('u9-his-204', 2, T, 'Au Moyen Âge, les paysans font les vendanges en', '…tomne', 'automne', '.', 'Automne commence par au, comme automobile ou autruche. Le m ne se prononce pas : au-tom-ne.'),
    O('u9-his-205', 2, T, 'Pour le carnaval de Venise, Bianca porte une', 'r…be', 'robe', 'de soie brodée.', 'Dans robe, le son « o » du milieu s\'écrit avec un simple o, comme dans « globe ».'),
    O('u9-his-206', 2, T, 'Sur le papyrus, les Romains écrivent avec un', 'ros…', 'roseau', 'taillé en pointe.', 'Roseau est un nom masculin terminé par le son « o » : on l\'écrit -eau, comme ruisseau.'),
    O('u9-his-207', 2, T, 'Aux Jeux olympiques antiques, les athlètes s\'entraînent à', 's…ter', 'sauter', 'en longueur.', 'Un saut, un sauteur, sauter : toute la famille s\'écrit avec au.'),
    O('u9-his-208', 2, T, 'À la Renaissance, les grands explorateurs traversent les', '…céans', 'océans', 'sur de fragiles navires.', 'Océan commence par un simple o, comme « océanique ». Mot à mémoriser : o-cé-an.'),
    O('u9-his-209', 2, T, 'Lors de certaines fêtes d\'Athènes, les coureurs se passent un', 'flamb…', 'flambeau', 'allumé.', 'Flambeau vient de « flamme » ; c\'est un nom masculin en son « o » : il finit par -eau.'),
    O('u9-his-210', 2, T, 'Léo regarde une', 'phot…', 'photo', 'de la tour Eiffel en construction.', 'Photo est l\'abréviation de « photographie » : elle finit par un simple o, comme auto ou moto.'),

    // Palier 3 : saisie, mots plus longs
    O('u9-his-301', 3, T, 'Dans la grotte de Lascaux, un peintre de la préhistoire a représenté un immense', 'taur…', 'taureau', 'noir.', 'Taureau a deux sons « o » : le premier s\'écrit au, le second -eau. Retiens : tau-reau.'),
    O('u9-his-302', 3, T, 'Dans son atelier chinois, le', 'p…tier', 'potier', 'façonne une porcelaine blanche et bleue.', 'Le potier fabrique des pots et de la poterie : toute la famille garde le simple o.'),
    O('u9-his-303', 3, T, 'On dit souvent que la Grèce antique est le', 'berc…', 'berceau', 'du théâtre.', 'Le berceau sert à bercer ; c\'est un nom masculin en son « o » : il finit par -eau.'),
    O('u9-his-304', 3, T, 'Au château, le fauconnier apprend à un jeune', 'f…con', 'faucon', 'à revenir sur son gant.', 'Faucon s\'écrit avec au au milieu, comme fauconnier : fau-con. Mot à retenir.'),
    O('u9-his-305', 3, T, 'Sur la route de Compostelle, chaque pèlerin accroche à son sac un', 'c…quillage', 'coquillage', ', la coquille Saint-Jacques.', 'Coquillage appartient à la famille de « coque » et de « coquille » : un simple o partout.'),
    O('u9-his-306', 3, T, 'Au Danemark, on a retrouvé un grand', 'ch…dron', 'chaudron', 'd\'argent orné de figures celtiques.', 'Le chaudron sert à faire chauffer : il garde le au de « chaud » et de « chauffer ».'),
    O('u9-his-307', 3, T, 'Le roi Charles V installe au Louvre la plus riche bibliothèque du', 'roy…me', 'royaume', '.', 'Dans royaume, le son « o » s\'écrit au, après le y : ro-yau-me. Mot à mémoriser.'),
    O('u9-his-308', 3, T, 'À la cour de Louis XIV, les dames aiment boire du', 'ch…colat', 'chocolat', 'chaud.', 'Chocolat s\'écrit avec un simple o deux fois : cho-co-lat. Pense aussi au t muet final.'),
    O('u9-his-309', 3, T, 'Dans les bois, le moine herboriste cueille chaque plante', 's…vage', 'sauvage', 'utile aux remèdes.', 'Sauvage s\'écrit avec au : sau-va-ge. On le retrouve dans « sauvagement ».'),
    O('u9-his-310', 3, T, 'Dans le parc de Versailles, la reine Marie-Antoinette se fait bâtir un petit', 'ham…', 'hameau', 'avec une ferme et un moulin.', 'Un hameau est un petit groupe de maisons. Nom masculin en son « o » : il finit par -eau.'),

    // Palier 4 : saisie, pièges (nom féminin, -au, -ot, pluriels en x)
    O('u9-his-401', 4, T, 'Sous Louis XIV, les dames de la cour gardent la', 'p…', 'peau', 'très blanche, selon la mode du temps.', 'Piège ! Les noms féminins ne finissent pas en -eau, sauf deux : l\'eau et la peau. Ici, « la peau ».'),
    O('u9-his-402', 4, T, 'Le grand orgue de Notre-Dame de Paris compte des milliers de', 'tuy…x', 'tuyaux', '.', 'Piège ! Tuyau finit par -au, sans e. Il prend un x au pluriel : des tuyaux.'),
    O('u9-his-403', 4, T, 'Avec ses immenses vitraux, la Sainte-Chapelle est un', 'joy…', 'joyau', 'de l\'art gothique.', 'Piège ! Joyau s\'écrit -au, sans e, comme tuyau. Au pluriel, on écrit des joyaux.'),
    O('u9-his-404', 4, T, 'Les châteaux de la Loire comptent parmi les plus', 'b…x', 'beaux', 'de France.', 'Piège ! Beau, comme « beauté », s\'écrit -eau. Au pluriel, c\'est un x qu\'on ajoute : beaux.'),
    O('u9-his-405', 4, T, 'Pour bâtir le pont du Gard, les Romains ont taillé de très', 'gr…s', 'gros', 'blocs de pierre.', 'Piège ! Au féminin, on dit « grosse » et on entend le s. Gros prend un simple o et un s muet.'),
    O('u9-his-406', 4, T, 'Pour creuser le canal du Midi, Pierre-Paul Riquet lance d\'immenses', 'trav…x', 'travaux', '.', 'Piège ! Un travail, des travaux : -ail devient -aux, sans e. « Traveaux » n\'existe pas.'),
    O('u9-his-407', 4, T, 'Aux Jeux olympiques de la Grèce antique, le pentathlon comprend le lancer du', 'javel…', 'javelot', '.', 'Piège ! Le son « o » final s\'écrit -ot, avec un t muet, comme dans « grelot ». Mot à retenir.'),
    O('u9-his-408', 4, T, 'À midi, les bâtisseurs de la cathédrale s\'arrêtent pour une', 'p…se', 'pause', 'et partagent leur pain.', 'Piège ! La pause, le moment où l\'on s\'arrête, prend au. La « pose », c\'est la position qu\'on prend.'),
    O('u9-his-409', 4, T, 'Bien avant les Européens, les Mayas utilisaient un signe pour le', 'zér…', 'zéro', 'dans leurs calculs.', 'Piège ! Zéro finit par un simple o, et non par -eau, comme numéro ou piano.'),
    O('u9-his-410', 4, T, 'Au Moyen Âge, le dimanche est pour les paysans un jour de', 'rep…', 'repos', 'et de fête.', 'Piège ! Repos est masculin mais ne finit pas en -eau. Le verbe « reposer » montre le simple o ; le s final est muet.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, un ou une devant le nom
    L('u10-his-101', 1, T, 'Dans La Gloire de mon père, Marcel observe une', 'ab…', 'abeille', 'sur une fleur.', 'Devant « une », c\'est la forme longue : abeille, avec -eille. Ce nom féminin finit par -lle.', ['abeil', 'abeile', 'abeye']),
    L('u10-his-102', 1, T, 'Au XIXe siècle, un horloger français invente un', 'rév…', 'réveil', 'réglable.', 'Devant « un », c\'est la forme courte : réveil, avec -eil, sans e final.', ['réveille', 'réveile', 'révei']),
    L('u10-his-103', 1, T, 'À la cour de France, le jeune Mozart a une', 'or…', 'oreille', 'extraordinaire.', 'Devant « une », c\'est la forme longue : oreille, avec -eille, comme abeille.', ['oreil', 'oreile', 'aureille']),
    L('u10-his-104', 1, T, 'À l\'Académie française, chaque membre a son', 'faut…', 'fauteuil', '.', 'Devant « son », un nom masculin : la forme est courte, fauteuil avec -euil, sans e.', ['fauteuille', 'fauteil', 'fauteuile']),
    L('u10-his-105', 1, T, 'L\'écolier de 1882 écrit sa dictée sur une', 'f…', 'feuille', 'blanche.', 'Devant « une », c\'est la forme longue : feuille, avec -euille et un e final.', ['feuil', 'feille', 'feuile']),
    L('u10-his-106', 1, T, 'En 1896, aux premiers Jeux modernes, le vainqueur reçoit une', 'méd…', 'médaille', 'd\'argent.', 'Devant « une », c\'est la forme longue : médaille, avec -aille et un e final.', ['médail', 'médaile', 'médaye']),
    L('u10-his-107', 1, T, 'Chez Perrault, la Belle dort d\'un long', 'somm…', 'sommeil', '.', 'Devant « un long », le nom est masculin : la forme est courte, sommeil avec -eil.', ['sommeille', 'someil', 'sommeile']),
    L('u10-his-108', 1, T, 'Dans une fable de La Fontaine, une', 'gren…', 'grenouille', 'veut devenir aussi grosse qu\'un bœuf.', 'Devant « une », c\'est la forme longue : grenouille, avec -ouille et un e final.', ['grenouil', 'grenouile', 'grenoulle']),
    L('u10-his-109', 1, T, 'On entre dans la cathédrale de Reims par un immense', 'port…', 'portail', 'sculpté.', 'Devant « un », c\'est la forme courte : portail, avec -ail. C\'est une grande porte.', ['portaille', 'portaile', 'portai']),
    L('u10-his-110', 1, T, 'Au marché du Moyen Âge, la fermière vend ses œufs dans une', 'corb…', 'corbeille', '.', 'Devant « une », c\'est la forme longue : corbeille, avec -eille et un e final.', ['corbeil', 'corbeile', 'corbeye']),

    // Palier 2 : saisie, noms courants
    L('u10-his-201', 2, T, 'Les sandales des Romains laissent voir chaque', 'ort…', 'orteil', 'du pied.', 'On dit « un orteil » : nom masculin, forme courte en -eil, sans e final.'),
    L('u10-his-202', 2, T, 'Les Gaulois couvrent le toit de leur maison avec de la', 'p…', 'paille', 'bien sèche.', 'On dit « la paille » : nom féminin, forme longue en -aille, avec un e final.'),
    L('u10-his-203', 2, T, 'Avec un pinceau très fin, l\'enlumineur peint chaque', 'dét…', 'détail', 'de l\'image.', 'On dit « un détail » : nom masculin, forme courte en -ail, sans e final.'),
    L('u10-his-204', 2, T, 'Le temple du Parthénon, à Athènes, est d\'une', 't…', 'taille', 'impressionnante.', 'On dit « une taille » : nom féminin, forme longue en -aille, comme une médaille.'),
    L('u10-his-205', 2, T, 'Le maître d\'école attend ses élèves sur le', 's…', 'seuil', 'de la classe.', 'Le seuil est l\'entrée d\'une porte. Avec « le », nom masculin : forme courte en -euil.'),
    L('u10-his-206', 2, T, 'Au XVIIe siècle, le ministre Fouquet choisit un', 'écur…', 'écureuil', 'comme emblème.', 'On dit « un écureuil » : nom masculin, forme courte en -euil, comme fauteuil.'),
    L('u10-his-207', 2, T, 'Depuis longtemps, des pêcheurs de Méditerranée remontent le', 'cor…', 'corail', 'rouge.', 'On dit « le corail » : nom masculin, forme courte en -ail, sans e final.'),
    L('u10-his-208', 2, T, 'Pour la fête des enfants, au Japon, Kenji peint une', 'éc…', 'écaille', 'dorée sur sa carpe de tissu.', 'On dit « une écaille » : nom féminin, forme longue en -aille, avec un e final.'),
    L('u10-his-209', 2, T, 'Les Chinois ont inventé le', 'gouvern…', 'gouvernail', 'placé à l\'arrière du bateau.', 'Le gouvernail sert à gouverner le bateau. Avec « le », forme courte en -ail.'),
    L('u10-his-210', 2, T, 'Aucun château n\'est', 'par…', 'pareil', 'à Chambord et à son escalier à double révolution.', 'Pareil se rapporte à « aucun château », masculin : forme courte en -eil. Au féminin, pareille.'),

    // Palier 3 : saisie, noms et verbes
    L('u10-his-301', 3, T, 'Au Japon, la danseuse du théâtre traditionnel tient un', 'évent…', 'éventail', 'peint.', 'L\'éventail sert à s\'éventer. Avec « un », la forme est courte : -ail, sans e.'),
    L('u10-his-302', 3, T, 'Sur le chantier de la cathédrale, le maître d\'œuvre', 'surv…', 'surveille', 'chaque pierre posée.', 'Ici, c\'est le verbe surveiller : il surveille. Le verbe prend toujours la forme longue, -eille.'),
    L('u10-his-303', 3, T, 'La photographie est une', 'trouv…', 'trouvaille', 'de Nicéphore Niépce.', 'Une trouvaille, c\'est ce qu\'on a trouvé. Avec « une », forme longue en -aille.'),
    L('u10-his-304', 3, T, 'Au monastère, un moine', 'v…', 'veille', 'sur les précieux manuscrits de la bibliothèque.', 'Ici, c\'est le verbe veiller : il veille. Un verbe prend toujours la forme longue, -eille.'),
    L('u10-his-305', 3, T, 'Les Chinois ont bâti une immense', 'mur…', 'muraille', 'longue de milliers de kilomètres.', 'Une muraille est un grand mur. Avec « une », la forme est longue : -aille.'),
    L('u10-his-306', 3, T, 'Dans les jardins de Versailles, le feu d\'artifice', 'émerv…', 'émerveille', 'toute la cour.', 'Ici, c\'est le verbe émerveiller : le feu d\'artifice émerveille. Forme longue, -eille.'),
    L('u10-his-307', 3, T, 'Dans les Andes, les lamas forment le principal', 'bét…', 'bétail', 'des Incas.', 'Le bétail, ce sont les animaux de la ferme. Avec « le », nom masculin : forme courte en -ail.'),
    L('u10-his-308', 3, T, 'Dans le jardin des simples, le moine cultive le', 'fen…', 'fenouil', 'pour soulager les maux de ventre.', 'Avec « le », nom masculin : forme courte en -ouil, sans e final. Le fenouil est une plante.'),
    L('u10-his-309', 3, T, 'Dans la ménagerie de Versailles, un oiseau des îles', 'gaz…', 'gazouille', 'pour les promeneurs.', 'Ici, c\'est le verbe gazouiller : l\'oiseau gazouille. Un verbe prend la forme longue, -ouille.'),
    L('u10-his-310', 3, T, 'Dans Mémoires d\'Hadrien, l\'empereur donne un précieux', 'cons…', 'conseil', 'au jeune Marc Aurèle.', 'Le mot « précieux » s\'intercale, mais on dit bien « un conseil » : masculin, forme courte en -eil.'),

    // Palier 4 : saisie, pièges (-ueil, portefeuille, verbes, adjectif)
    L('u10-his-401', 4, T, 'Dans son salon, Madame Geoffrin réserve aux savants un', 'acc…', 'accueil', 'chaleureux.', 'Piège ! Après c, on écrit -ueil et non -euil, sinon le c se lirait « s » : un accueil.'),
    L('u10-his-402', 4, T, 'En 1697, Charles Perrault publie un', 'rec…', 'recueil', 'de contes.', 'Piège ! Après c, -ueil garde le son « k ». Avec « un », pas de e final : un recueil.'),
    L('u10-his-403', 4, T, 'Dans le jardin du monastère, sœur Agnès', 'cu…', 'cueille', 'la lavande.', 'Piège ! Verbe cueillir, donc forme longue ; après c, on écrit -ueille pour garder le son « k ».'),
    L('u10-his-404', 4, T, 'Sans', 'org…', 'orgueil', ', Marie Curie refuse de déposer un brevet sur le radium.', 'Piège ! Après g, on écrit -ueil pour garder le g dur, comme dans accueil : l\'orgueil.'),
    L('u10-his-405', 4, T, 'Au Mont-Saint-Michel, une', 'vi…', 'vieille', 'abbaye se dresse sur son rocher.', 'Piège ! Vieille est un adjectif accordé avec « abbaye », un nom féminin : forme longue, -eille.'),
    L('u10-his-406', 4, T, 'Dans son', 'portef…', 'portefeuille', ', grand-père garde un ticket du métro de Paris de 1900.', 'Piège ! Ce nom est masculin, mais il contient le mot « feuille » : il garde la forme longue -euille.'),
    L('u10-his-407', 4, T, 'Une archéologue', 'f…', 'fouille', 'le sol de Bibracte, une ancienne ville gauloise.', 'Piège ! Ici, c\'est le verbe fouiller : elle fouille. Les verbes prennent la forme longue, -ouille.'),
    L('u10-his-408', 4, T, 'Au soir de sa vie, à Amboise, Léonard de Vinci', 'trav…', 'travaille', 'encore à ses carnets.', 'Piège ! Le nom « un travail » est court, mais le verbe s\'écrit avec la forme longue : il travaille.'),
    L('u10-his-409', 4, T, 'Loin de Venise, le jeune Marco Polo se', 'débr…', 'débrouille', 'très bien à la cour de Chine.', 'Piège ! Il se débrouille : c\'est un verbe, donc la forme longue -ouille.'),
    L('u10-his-410', 4, T, 'À Versailles, chaque matin, le premier valet de chambre', 'rév…', 'réveille', 'le roi : c\'est la cérémonie du lever.', 'Piège ! Le nom « un réveil » est court, mais ici c\'est le verbe : le valet réveille, forme longue -eille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les invariables de la carte
    I('u11-his-101', 1, T, 'Le pont du Gard est', 'toujour…', 'toujours', 'debout après deux mille ans.', 'Toujours ne change jamais et finit par un s muet, comme jamais et depuis.', ['toujour', 'toujourt', 'toujourd']),
    I('u11-his-102', 1, T, 'Avant 1783, personne n\'avait', 'jam…', 'jamais', 'volé en ballon.', 'Jamais finit par -ais avec un s muet. C\'est un mot invariable, comme toujours.', ['jamai', 'jamait', 'jamés']),
    I('u11-his-103', 1, T, 'Charlemagne fait ouvrir', 'beauc…', 'beaucoup', 'd\'écoles.', 'Beaucoup commence par « beau » et finit par un p muet. Il ne prend jamais de s.', ['beaucou', 'beaucoud', 'beaucoups']),
    I('u11-his-104', 1, T, 'Les bâtisseurs ont travaillé', 'longtem…', 'longtemps', 'sur Notre-Dame de Paris.', 'Longtemps réunit « long » et « temps » : il garde le p et le s muets de « temps ».', ['longtemp', 'longtems', 'longtant']),
    I('u11-his-105', 1, T, 'Lascaux compte', 'parm…', 'parmi', 'les grottes ornées les plus célèbres.', 'Parmi se termine par un simple i, sans lettre muette. Il ne change jamais.', ['parmis', 'parmit', 'parmie']),
    I('u11-his-106', 1, T, 'Le Tour de France existe', 'depui…', 'depuis', '1903.', 'Depuis contient le petit mot « puis » : il finit par un s muet.', ['depui', 'depuit', 'depuix']),
    I('u11-his-107', 1, T, 'Le copiste écrit le texte,', 'ensui…', 'ensuite', 'l\'enlumineur peint les images.', 'Ensuite, c\'est « en suite » en un seul mot : il finit par -te, comme « la suite ».', ['ensuit', 'ensuitte', 'ensuis']),
    I('u11-his-108', 1, T, 'Les marchands restent', 'pend…', 'pendant', 'plusieurs semaines à la foire de Troyes.', 'Pendant finit par -ant et un t muet, comme souvent et maintenant. Il est invariable.', ['pendan', 'pendent', 'pendand']),
    I('u11-his-109', 1, T, 'Selon la tradition, saint Louis rend', 'souv…', 'souvent', 'la justice sous un chêne.', 'Souvent finit par -ent et un t muet. Ce mot invariable ne prend jamais de s.', ['souvant', 'souven', 'souvents']),
    I('u11-his-110', 1, T, 'Léo sait', 'mainten…', 'maintenant', 'que Lutèce est l\'ancien nom de Paris.', 'Maintenant finit par -ant et un t muet, comme pendant. Il ne change jamais.', ['maintenan', 'maintenent', 'maintenants']),

    // Palier 2 : saisie, petits mots fréquents
    I('u11-his-201', 2, T, 'En classe, nous avons étudié', 'hi…', 'hier', 'les peintures de Lascaux.', 'Hier commence par un h qu\'on n\'entend pas : h-i-e-r. Mot invariable à retenir.'),
    I('u11-his-202', 2, T, 'Notre classe visitera', 'dem…', 'demain', 'le château de Chambord.', 'Demain se termine par -ain, comme « pain ». Il ne prend ni s ni t.'),
    I('u11-his-203', 2, T, 'Le carrosse du roi est', 'tro…', 'trop', 'large pour cette ruelle du vieux Paris.', 'Trop se termine par un p muet, comme beaucoup. Il ne change jamais.'),
    I('u11-his-204', 2, T, 'Les ouvriers posent les derniers rivets : la tour Eiffel sera', 'bient…', 'bientôt', 'terminée.', 'Bientôt réunit « bien » et « tôt » : il garde l\'accent circonflexe et le t de « tôt ».'),
    I('u11-his-205', 2, T, 'En 1909, Louis Blériot pense que son avion est', 'ass…', 'assez', 'solide pour traverser la Manche.', 'Assez prend deux s et finit par -ez, comme « chez ». Mot invariable à retenir.'),
    I('u11-his-206', 2, T, 'La cité inca du Machu Picchu est', 'tr…s', 'très', 'haut perchée dans les Andes.', 'Très porte un accent grave et finit par un s muet, comme « après ». Il ne change jamais.'),
    I('u11-his-207', 2, T, 'Les arènes romaines de Nîmes accueillent', 'enc…', 'encore', 'des spectacles aujourd\'hui.', 'Encore se termine par -ore et un e muet. Ce mot invariable ne prend pas de s.'),
    I('u11-his-208', 2, T, 'À sept ans, Mozart joue', 'dé…', 'déjà', 'devant la cour de France.', 'Déjà porte deux accents : aigu sur le é, grave sur le à. Mot à mémoriser.'),
    I('u11-his-209', 2, T, 'En 1783, une montgolfière s\'élève', 've…', 'vers', 'le ciel de Versailles.', 'Vers, qui indique la direction, finit par un s muet. À ne pas confondre avec « vert » ou « verre ».'),
    I('u11-his-210', 2, T, 'Gutenberg imprime des livres', 'av…', 'avec', 'des caractères mobiles en métal.', 'Avec se termine par un c qui se prononce. Ce petit mot ne change jamais.'),

    // Palier 3 : saisie, mots faits de petits mots
    I('u11-his-301', 3, T, 'La ville de Paris s\'appelait', 'autref…', 'autrefois', 'Lutèce, et la tribu gauloise qui l\'habitait, les Parisii.', 'Autrefois réunit « autre » et « fois » : il garde le s final de « fois ».'),
    I('u11-his-302', 3, T, 'Louis Braille invente son alphabet', 'malg…', 'malgré', 'son jeune âge : il n\'a que quinze ans.', 'Malgré finit par un é, sans lettre muette. Ce mot invariable est à retenir : mal-gré.'),
    I('u11-his-303', 3, T, 'Pour écrire, les lettrés chinois utilisent', 'plut…', 'plutôt', 'le pinceau que la plume.', 'Plutôt réunit « plus » et « tôt » : accent circonflexe et t muet, comme bientôt.'),
    I('u11-his-304', 3, T, 'Grâce à l\'imprimerie, les livres circulent', 'part…', 'partout', 'en Europe.', 'Partout contient le mot « tout » : il garde son t muet. Il ne change jamais.'),
    I('u11-his-305', 3, T, 'Les Vikings ne restent pas chez eux : ils partent explorer', 'aill…', 'ailleurs', ', jusqu\'en Islande et au Groenland.', 'Ailleurs prend deux l et se termine par un s muet, comme toujours.'),
    I('u11-his-306', 3, T, 'Dans la Grèce antique, les pièces de théâtre se jouent', 'deh…', 'dehors', ', en plein air.', 'Dehors contient « hors » : il garde le h et le s muet final.'),
    I('u11-his-307', 3, T, 'Sans son socle, la statue de la Liberté de Bartholdi mesure', 'pres…', 'presque', 'cinquante mètres.', 'Presque se termine par -que, sans s. Ce mot invariable ne change jamais.'),
    I('u11-his-308', 3, T, 'Les peintres de Lascaux ont orné la grotte il y a', 'envir…', 'environ', 'vingt mille ans.', 'Environ se termine par -on, sans lettre muette. Mot invariable à retenir : en-vi-ron.'),
    I('u11-his-309', 3, T, 'François Ier séjourne', 'parf…', 'parfois', 'à Chambord, sans jamais y rester très longtemps.', 'Parfois réunit « par » et « fois » : il garde le s final, comme autrefois.'),
    I('u11-his-310', 3, T, 'Le ballon se remplit d\'air chaud, et', 'al…', 'alors', 'il monte doucement dans le ciel.', 'Alors se termine par un s muet, comme dehors. Ce mot invariable ne change jamais.'),

    // Palier 4 : saisie, pièges et homophones
    I('u11-his-401', 4, T, 'Grâce au mètre, tous les Français peuvent', 'désorm…', 'désormais', 'mesurer de la même façon.', 'Désormais veut dire « à partir de maintenant » ; il finit comme jamais, par -ais et un s muet.'),
    I('u11-his-402', 4, T, 'Le jeune Louis XIV danse', 'quelquef…', 'quelquefois', 'dans les ballets de la cour.', 'Quelquefois s\'écrit en un seul mot et garde le s de « fois », comme parfois.'),
    I('u11-his-403', 4, T, 'Les Vikings sont d\'audacieux marins ;', 'cepend…', 'cependant', ', ils sont aussi de très habiles artisans.', 'Cependant contient le mot « pendant » : il finit par -ant et un t muet.'),
    I('u11-his-404', 4, T, 'La Joconde est un petit tableau ;', 'pourt…', 'pourtant', ', c\'est l\'œuvre la plus célèbre du Louvre.', 'Pourtant réunit « pour » et « tant » : il garde le t muet final. Il ne change jamais.'),
    I('u11-his-405', 4, T, 'En 1895, au Grand Café, les spectateurs découvrent le cinématographe et applaudissent', 'aussit…', 'aussitôt', '.', 'Aussitôt réunit « aussi » et « tôt » : accent circonflexe et t muet, comme plutôt.'),
    I('u11-his-406', 4, T, 'Léonard de Vinci aime', 'aut…', 'autant', 'la peinture que les machines.', 'Autant commence par au et finit par -ant et un t muet. Mot invariable.'),
    I('u11-his-407', 4, T, 'Le château de Versailles se trouve tout', 'pr…', 'près', 'de Paris.', 'Piège ! Près, « pas loin », prend un accent grave et un s. « Prêt », c\'est être préparé.'),
    I('u11-his-408', 4, T, 'Les Incas ont bâti le Machu Picchu', 's…', 'sans', 'utiliser la roue.', 'Piège ! Sans, le contraire de « avec », s\'écrit -ans. À ne pas confondre avec « cent » ou « sang ».'),
    I('u11-his-409', 4, T, 'Avant de peindre, l\'enlumineur trace d\'', 'ab…', 'abord', 'un dessin très léger.', 'Piège ! D\'abord finit par un d muet, comme « le bord », et ne prend jamais de s.'),
    I('u11-his-410', 4, T, 'À Annonay, la première montgolfière monte', 'tellem…', 'tellement', 'haut que la foule n\'en revient pas.', 'Tellement est un adverbe en -ment formé sur « telle », avec deux l. Il est invariable.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte par question
    Mu('u12-his-101', 1, T, 'Chambord est un très', 'gran…', 'grand', 'château de la Loire.', 'Au féminin, on dit « grande » et on entend le d : grand finit donc par un d muet.', ['gran', 'grant', 'grans']),
    Do('u12-his-102', 1, T, 'Au monastère, une', 'cha…e', 'chatte', 'garde les manuscrits des souris.', 'Chat, chatte : au féminin, le t se double, comme dans « sotte ».', ['chate', 'châte', 'chatt']),
    Ac('u12-his-103', 1, T, 'Grâce à ses vitraux, la Sainte-Chapelle est pleine de', 'lumi…re', 'lumière', '.', 'Coupe : lu-miè-re. Devant une syllabe avec un e muet, on écrit è, comme dans « fière ».', ['lumiére', 'lumiere', 'lumiêre']),
    Mb('u12-his-104', 1, T, 'François Ier lit à l\'', 'o…bre', 'ombre', 'des grands arbres.', 'Devant b, on écrit m et non n : ombre, comme sombre et nombre.', ['onbre', 'ombe', 'hombre']),
    Ss('u12-his-105', 1, T, 'Au Moyen Âge, on mange du', 'poi…on', 'poisson', 'le vendredi.', 'Entre deux voyelles, il faut ss pour le son « s » : poisson. Avec un seul s, on lirait « poison » !', ['poison', 'poiçon', 'poisçon']),
    Gu('u12-his-106', 1, T, 'Au Moyen Âge, les moines cultivent des plantes pour', '…érir', 'guérir', 'les malades.', 'Devant é, on ajoute un u pour que le g reste dur : gu-é-rir.', ['gérir', 'ghérir', 'guairir']),
    Sa('u12-his-107', 1, T, 'Les Grecs organisent des courses de chars dans un', '…ippodrome', 'hippodrome', '.', 'Ce mot grec réunit « hippos », le cheval, et « dromos », la course : un h muet et deux p.', ['ippodrome', 'hipodrome', 'hypodrome']),
    Ti('u12-his-108', 1, T, 'Le cinématographe est une', 'inven…', 'invention', 'des frères Lumière.', 'Inventer contient un t : le nom de la même famille s\'écrit donc -tion, invention.', ['invension', 'invenssion', 'invencion']),
    Ob('u12-his-109', 1, T, 'Au Moyen Âge, le cordonnier coud chaque', 'ch…ssure', 'chaussure', 'à la main.', 'La chaussure se met au pied, comme une chaussette : toute la famille garde au.', ['chossure', 'cheaussure', 'chôssure']),
    Ai('u12-his-110', 1, T, 'Au XVIIIe siècle, un marin jette à la mer une', 'bout…', 'bouteille', 'avec un message.', 'Devant « une », c\'est la forme longue : bouteille, avec -eille et un e final.', ['bouteil', 'bouteile', 'boutteille']),

    // Palier 2 : saisie
    Mu('u12-his-201', 2, T, 'Traverser la Manche en avion, en 1909, est un bel', 'exploi…', 'exploit', 'de Louis Blériot.', 'Le verbe « exploiter » fait entendre le t : exploit finit donc par un t muet.'),
    Do('u12-his-202', 2, T, 'Selon son propre récit, Benjamin Franklin étudie la foudre et le', 'to…erre', 'tonnerre', 'grâce à un cerf-volant.', 'Tonnerre double le n, comme « tonner », puis double aussi le r : ton-ner-re.'),
    Ac('u12-his-203', 2, T, 'Des charpentiers ont reconstruit la', 'fl…che', 'flèche', 'de Notre-Dame de Paris.', 'Coupe : flè-che. Devant une syllabe avec un e muet, on écrit è, comme dans « crèche ».'),
    Mb('u12-his-204', 2, T, 'Les Romains s\'éclairent avec une', 'la…pe', 'lampe', 'à huile en terre cuite.', 'Devant p, on écrit m et non n : lampe, comme camp et tempête.'),
    Ss('u12-his-205', 2, T, 'L\'instituteur de 1882 commence sa', 'le…on', 'leçon', 'par une phrase écrite au tableau.', 'Devant o, le c prend une cédille pour faire le son « s » : leçon, comme maçon.'),
    Gu('u12-his-206', 2, T, 'Le Concorde vole bien au-dessus du moindre', 'nua…e', 'nuage', '.', 'Devant e, le g se prononce « j » tout seul : nuage. Aucune lettre à ajouter.'),
    Sa('u12-his-207', 2, T, 'Louis Braille invente un', 'al…abet', 'alphabet', 'que l\'on lit du bout des doigts.', 'Alphabet vient des deux premières lettres grecques, alpha et bêta : le son « f » s\'écrit ph.'),
    Ti('u12-his-208', 2, T, 'Au XIXe siècle, le baron Haussmann dirige la', 'transforma…', 'transformation', 'de Paris.', 'Transformer donne transformation : le son « assion » s\'écrit presque toujours -ation.'),
    Ai('u12-his-209', 2, T, 'À Chartres, un', 'vitr…', 'vitrail', 'raconte une histoire en couleurs.', 'Avec « un », c\'est la forme courte : vitrail, avec -ail, sans e final. Pense à « vitre ».'),
    In('u12-his-210', 2, T, 'Après vingt-quatre ans de voyage, Marco Polo retrouve', 'enf…', 'enfin', 'Venise.', 'Enfin réunit « en » et « fin » : rien après le n. Ce mot ne change jamais.'),

    // Palier 3 : saisie, mots plus longs
    Mu('u12-his-301', 3, T, 'Au', 'dépar…', 'départ', 'du premier Tour de France, en 1903, soixante coureurs s\'élancent.', 'Le verbe « partir » fait entendre le t : départ finit donc par un t muet.'),
    Do('u12-his-302', 3, T, 'Au XVIIe siècle, le roi traverse Paris dans un', 'ca…osse', 'carrosse', 'doré tiré par six chevaux.', 'Carrosse double deux consonnes : deux r au milieu, deux s à la fin. Mot à retenir : car-ros-se.'),
    Ac('u12-his-303', 3, T, 'Sur la route de la soie, les caravanes de chameaux traversent le', 'd…sert', 'désert', 'de Gobi.', 'Coupe : dé-sert. Le e qui termine la syllabe se prononce « é » : il prend un accent aigu.'),
    Mb('u12-his-304', 3, T, 'Pierre de Coubertin veut faire renaître l\'esprit', 'oly…pique', 'olympique', 'de la Grèce antique.', 'Devant p, on écrit m et non n : olympique, comme Olympie. Ici « ym » se dit « in ».'),
    Ss('u12-his-305', 3, T, 'Dans un haïku japonais, la', 'ro…ée', 'rosée', 'du matin brille sur une feuille de bambou.', 'Entre deux voyelles, un seul s se prononce « z » : rosée, comme rose. Deux s feraient « s ».'),
    Gu('u12-his-306', 3, T, 'Chaque', 'villa…ois', 'villageois', 'apporte son blé au moulin du seigneur.', 'Devant o, on ajoute un e pour garder le g doux : villageois, comme bourgeois.'),
    Sa('u12-his-307', 3, T, 'Du sommet de la tour Eiffel, on voit très loin, jusqu\'à l\'', '…orizon', 'horizon', '.', 'Horizon commence par un h muet, comme « horizontal ». Mot d\'origine grecque à retenir.'),
    Ti('u12-his-308', 3, T, 'Grâce à la boussole venue de Chine, la', 'naviga…', 'navigation', 'en haute mer devient plus sûre.', 'Naviguer donne navigation : comme la plupart des noms en « -ation », il s\'écrit -tion.'),
    Ob('u12-his-309', 3, T, 'Sur le chemin de Compostelle, l\'', '…bergiste', 'aubergiste', 'offre aux pèlerins un repas chaud.', 'L\'aubergiste tient une auberge : toute la famille commence par au.'),
    In('u12-his-310', 3, T, 'Le roi Louis XIV aime', 'surt…', 'surtout', 'la danse et les jardins.', 'Surtout réunit « sur » et « tout » : il garde le t muet de « tout ».'),

    // Palier 4 : saisie, pièges de toutes les cartes
    Mu('u12-his-401', 4, T, 'La Déclaration de 1789 demande le', 'respe…', 'respect', 'des droits de chaque citoyen.', 'Piège ! « Respecter » fait entendre le c et le t : respect finit par deux lettres muettes, -ct.'),
    Do('u12-his-402', 4, T, 'Bibracte, la ville gauloise, est bâtie sur une', 'co…ine', 'colline', ', le mont Beuvray.', 'Piège ! Colline double le l mais garde un seul n : col-li-ne. Mot à retenir.'),
    Ac('u12-his-403', 4, T, 'Le', 'v…rger', 'verger', 'du monastère donne des pommes et des poires.', 'Piège ! Coupe : ver-ger. Le e est suivi d\'un r dans la même syllabe : pas d\'accent.'),
    Mb('u12-his-404', 4, T, 'Depuis plus de trois siècles, les fables de La Fontaine continuent d\'', 'e…chanter', 'enchanter', 'les écoliers.', 'Piège ! Devant c, on écrit n : enchanter. Le m s\'écrit devant m, b et p ; ailleurs, presque toujours n.'),
    Ss('u12-his-405', 4, T, 'Dans les jardins de Versailles, des', '…ygnes', 'cygnes', 'glissent sur le Grand Canal.', 'Piège ! Devant y, le c se dit « s » : le cygne est l\'oiseau ; le « signe » est une marque.'),
    Gu('u12-his-406', 4, T, 'Marie Curie est une chercheuse', 'infati…able', 'infatigable', '.', 'Piège ! « Fatiguer » prend un u, mais devant a le g est déjà dur : infatigable, sans u.'),
    Sa('u12-his-407', 4, T, 'Pour la fête de l\'école, la classe répète la', '…orégraphie', 'chorégraphie', 'd\'une danse de la Renaissance.', 'Piège ! Ce mot grec s\'écrit ch prononcé « k », comme dans « chœur », puis ph prononcé « f ».'),
    Ti('u12-his-408', 4, T, 'Le 14 juillet est l\'', 'occa…', 'occasion', 'de danser dans les rues de France.', 'Piège ! On entend « zion » : -sion avec un seul s, comme dans « décision ». Et oc- prend deux c.'),
    Ai('u12-his-409', 4, T, 'L\'été, le soleil', 'ensol…', 'ensoleille', 'le théâtre d\'Épidaure, en Grèce.', 'Piège ! Le nom « soleil » est court, mais ici c\'est un verbe : il ensoleille, forme longue -eille.'),
    In('u12-his-410', 4, T, 'Au Moyen Âge, les moines accueillent', 'volonti…', 'volontiers', 'les pèlerins de passage.', 'Piège ! Volontiers garde toujours un s muet, même quand on parle d\'une seule personne.')
  ]);
})();
