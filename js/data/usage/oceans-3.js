/** Thème océans : phrases des terres 9 à 12 de la route des Lettres Muettes (orthographe d'usage). Textes originaux. */
(function () {
  const T = 'oceans';
  const O = LettresBank.form('us-9', 'us-o-au-eau');
  const A = LettresBank.form('us-10', 'us-ail-eil');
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
  const Ea = LettresBank.form('us-12', 'us-o-au-eau');
  const Ai = LettresBank.form('us-12', 'us-ail-eil');
  const In = LettresBank.form('us-12', 'us-invariables');

  LettresBank.add('us-9', [
    // Palier 1 : QCM, des noms masculins en -eau et quelques mots très connus
    O('u9-oce-101', 1, T, 'Dans Le Robinson suisse, le père fabrique un', 'bat…', 'bateau', '.', 'Un bateau est un nom masculin, et -eau finit très souvent les noms masculins : un bateau, un oiseau.', ['batau', 'bato', 'batot']),
    O('u9-oce-102', 1, T, 'Tom porte un', 'chap…', 'chapeau', 'de paille sur la plage.', 'Un chapeau est un nom masculin qui finit par le son « o » : on écrit -eau, comme dans un bateau.', ['chapau', 'chapo', 'chapot']),
    O('u9-oce-103', 1, T, 'Le garçon remplit son', 's…', 'seau', 'avec de l\'eau de mer.', 'Un seau est un nom masculin : il finit par -eau, comme un bateau. Au pluriel, on écrit des seaux.', ['sau', 'so', 'seaut']),
    O('u9-oce-104', 1, T, 'Un poisson', 'j…ne', 'jaune', 'nage entre les coraux.', 'Pense au verbe « jaunir » : le son « o » de « jaune » s\'écrit au dans toute la famille du mot.', ['jone', 'jeaune', 'jône']),
    O('u9-oce-105', 1, T, 'Les enfants bâtissent un', 'chât…', 'château', 'de sable près des vagues.', 'Un château est un nom masculin qui finit par le son « o » : il s\'écrit avec -eau, comme un bateau.', ['châtau', 'châto', 'châtot']),
    O('u9-oce-106', 1, T, 'Un', 'drap…', 'drapeau', 'bleu flotte en haut du mât.', 'Un drapeau est un nom masculin : -eau finit très souvent ces noms. Au pluriel, on écrit des drapeaux.', ['drapau', 'drapo', 'drapot']),
    O('u9-oce-107', 1, T, 'Les enfants fabriquent un petit', 'rad…', 'radeau', 'avec des branches.', 'Un radeau est un nom masculin qui finit par le son « o » : on l\'écrit -eau, comme un bateau.', ['radau', 'rado', 'radot']),
    O('u9-oce-108', 1, T, 'Le phare est très', 'h…t', 'haut', 'et on le voit de loin.', 'Pense à la « hauteur » : on garde au dans toute la famille. Haut, hauteur, hausser s\'écrivent avec au.', ['hot', 'heaut', 'haud']),
    O('u9-oce-109', 1, T, 'Le pêcheur part en mer à l\'', '…be', 'aube', ', quand le jour se lève.', 'L\'aube est un mot à mémoriser : il commence par au, comme « aurore », un autre mot du lever du jour.', ['obe', 'eaube', 'ôbe']),
    O('u9-oce-110', 1, T, 'Un', 'rob…', 'robot', 'sous-marin explore le fond de l\'océan.', 'Pense à la « robotique » : on y entend le t. Le mot « robot » s\'écrit donc avec o et un t muet.', ['robeau', 'robau', 'robo']),

    // Palier 2 : saisie, des noms en -eau et deux adjectifs (beau, nouveau)
    O('u9-oce-201', 2, T, 'Ce coquillage est un joli', 'cad…', 'cadeau', 'pour maman.', 'Un cadeau est un nom masculin qui finit par le son « o » : on écrit -eau. Au pluriel : des cadeaux.'),
    O('u9-oce-202', 2, T, 'Quel', 'b…', 'beau', 'coucher de soleil sur la mer !', 'Au féminin, on dit « belle » : beau et belle vont ensemble. Le masculin s\'écrit donc avec -eau.'),
    O('u9-oce-203', 2, T, 'Tom essaie son', 'nouv…', 'nouveau', 'masque de plongée.', 'Au féminin, on dit « nouvelle » : nouveau et nouvelle vont ensemble, comme beau et belle. On écrit -eau.'),
    O('u9-oce-204', 2, T, 'Le phoque sort son', 'mus…', 'museau', 'de l\'eau pour respirer.', 'Un museau est un nom masculin qui finit par le son « o » : on l\'écrit -eau, comme un bateau.'),
    O('u9-oce-205', 2, T, 'À marée haute, le', 'niv…', 'niveau', 'de la mer est au plus haut.', 'Un niveau est un nom masculin : -eau finit très souvent ces noms. Au pluriel, on écrit des niveaux.'),
    O('u9-oce-206', 2, T, 'Le', 'maquer…', 'maquereau', 'nage en grands bancs près des côtes.', 'Le maquereau est un nom masculin qui finit par le son « o » : on écrit -eau, comme un bateau.'),
    O('u9-oce-207', 2, T, 'Lina ramasse un', 'bigorn…', 'bigorneau', 'sur le rocher mouillé.', 'Un bigorneau est un nom masculin : son son « o » final s\'écrit -eau. Au pluriel : des bigorneaux.'),
    O('u9-oce-208', 2, T, 'Le', 'balein…', 'baleineau', 'nage tout près de sa mère.', 'Le petit de la baleine est un baleineau : -eau finit souvent les noms de petits animaux (un lionceau).'),
    O('u9-oce-209', 2, T, 'Le marin attache la corde à un', 'ann…', 'anneau', 'de fer.', 'Un anneau est un nom masculin qui finit par le son « o » : on l\'écrit -eau. Au pluriel : des anneaux.'),
    O('u9-oce-210', 2, T, 'Un', 'pann…', 'panneau', 'indique la plage des tortues.', 'Un panneau est un nom masculin : -eau finit très souvent ces noms. Au pluriel, on écrit des panneaux.'),

    // Palier 3 : saisie, au ou o au milieu du mot, et quelques fins en -o ou -ot
    O('u9-oce-301', 3, T, 'Le phare se trouve à', 'g…che', 'gauche', 'du port.', 'Au milieu d\'un mot, on trouve o ou au. « Gauche » est à mémoriser avec au, comme « gaucher ».'),
    O('u9-oce-302', 3, T, 'Le', 's…mon', 'saumon', 'grandit dans la mer, puis remonte les rivières.', 'Le saumon est un mot à mémoriser avec au au milieu, comme « sauce » ou « sauter ».'),
    O('u9-oce-303', 3, T, 'La', 'f…ne', 'faune', 'marine est très riche autour du récif.', 'La faune, ce sont tous les animaux d\'un lieu. Ce mot se retient avec au au milieu, comme « jaune ».'),
    O('u9-oce-304', 3, T, 'Le', 's…veteur', 'sauveteur', 'surveille les nageurs de sa grande chaise.', 'Pense au verbe « sauver » et au « sauvetage » : toute la famille s\'écrit avec au.'),
    O('u9-oce-305', 3, T, 'En', '…tomne', 'automne', ', la plage est calme et presque vide.', 'L\'automne est un mot à mémoriser : il commence par au, et il garde un m muet devant le n.'),
    O('u9-oce-306', 3, T, 'Une', '…tarie', 'otarie', 'joue avec un ballon dans l\'eau.', 'Au milieu ou au début d\'un mot, on trouve surtout o. « Otarie » est un mot à mémoriser avec un simple o.'),
    O('u9-oce-307', 3, T, 'Le capitaine allume la', 'radi…', 'radio', 'du bateau.', 'La radio finit par un simple o, comme la photo, le vélo ou le piano : c\'est un mot à mémoriser.'),
    O('u9-oce-308', 3, T, 'Malo regarde une', 'vidé…', 'vidéo', 'sur les baleines.', '« Vidéo » est un nom féminin : il ne finit donc pas par -eau. Comme la radio, la vidéo finit par un simple o.'),
    O('u9-oce-309', 3, T, 'Les enfants rament dans un petit', 'can…', 'canot', '.', 'Pense au « canotage », la promenade en canot : on y entend le t. On écrit donc « canot » avec ot.'),
    O('u9-oce-310', 3, T, 'Lina enfile ses', 'ch…ssons', 'chaussons', 'de plongée.', 'Pense à la « chaussure » et au verbe « chausser » : toute la famille s\'écrit avec au.'),

    // Palier 4 : saisie, les pièges de la carte (la peau, -au, pluriels en x, fins en -ot et -aud)
    O('u9-oce-401', 4, T, 'La', 'p…', 'peau', 'du dauphin est lisse et douce.', 'Piège ! Un nom féminin ne finit jamais par -eau, sauf deux mots : l\'eau et la peau. On écrit « la peau ».'),
    O('u9-oce-402', 4, T, 'Le plongeur vérifie le', 'tuy…', 'tuyau', 'de sa bouteille.', 'Piège ! « Tuyau » finit par -au, pas par -eau : c\'est à mémoriser. Au pluriel, on écrit des tuyaux.'),
    O('u9-oce-403', 4, T, 'Ce coquillage nacré est un vrai', 'joy…', 'joyau', '.', 'Piège ! Comme « tuyau », « joyau » finit par -au et non par -eau. Au pluriel, on écrit des joyaux.'),
    O('u9-oce-404', 4, T, 'Les deux frères', 'jum…x', 'jumeaux', 'ramassent des coquillages.', 'Au féminin, on dit « jumelle », comme belle pour beau : on écrit donc -eau, et le pluriel prend un x.'),
    O('u9-oce-405', 4, T, 'Maman étend une serviette à', 'carr…x', 'carreaux', 'sur le sable.', 'Un carreau est un nom masculin en -eau. Piège : les mots en -eau font leur pluriel en x, des carreaux.'),
    O('u9-oce-406', 4, T, 'Le', 'cabill…', 'cabillaud', 'est un poisson des mers froides.', 'Piège ! « Cabillaud » finit par -aud, avec un d muet, comme « chaud ». C\'est un mot à mémoriser.'),
    O('u9-oce-407', 4, T, 'Le', 'cachal…', 'cachalot', 'plonge très profond pour chercher sa nourriture.', 'Piège ! Ce grand animal n\'est pas en -eau : « cachalot » finit par -ot, avec un t muet. À mémoriser.'),
    O('u9-oce-408', 4, T, 'Le', 'turb…', 'turbot', 'est un poisson plat qui vit sur le sable.', 'Piège ! Comme « cachalot », le « turbot » finit par -ot, avec un t muet. C\'est un mot à mémoriser.'),
    O('u9-oce-409', 4, T, 'Au large, les', '…x', 'eaux', 'du lagon prennent une couleur bleu sombre.', 'Piège ! L\'eau est un nom féminin, et pourtant ce nom finit par -eau, comme la peau. Au pluriel : des eaux, avec un x.'),
    O('u9-oce-410', 4, T, 'Les', 'matel…s', 'matelots', 'hissent la grande voile.', 'Piège ! Un « matelot » finit par -ot, pas par -eau. Son pluriel prend donc un s et non un x.')
  ]);

  LettresBank.add('us-10', [
    // Palier 1 : QCM, le petit mot (un, une, le, la) montre la fin courte ou longue
    A('u10-oce-101', 1, T, 'Un', 'cor…', 'corail', 'rouge pousse au fond de la mer.', 'On dit « un corail » : avec « un », la fin est courte. On écrit -ail, sans e, comme un travail.', ['coraille', 'coraile', 'corrail']),
    A('u10-oce-102', 1, T, 'Le', 'sol…', 'soleil', 'brille sur les vagues.', 'On dit « le soleil » : c\'est un nom masculin, donc la fin est courte. On écrit -eil, comme un réveil.', ['soleille', 'soleile', 'solleil']),
    A('u10-oce-103', 1, T, 'Le plongeur respire grâce à une', 'bout…', 'bouteille', 'd\'air.', 'On dit « une bouteille » : avec « une », la fin est longue. On écrit -eille, comme une abeille.', ['bouteil', 'bouteile', 'boutteille']),
    A('u10-oce-104', 1, T, 'Malo colle une', 'or…', 'oreille', 'contre le coquillage pour écouter.', 'On dit « une oreille » : c\'est un nom féminin, donc la fin est longue. On écrit -eille.', ['oreil', 'oreile', 'orreille']),
    A('u10-oce-105', 1, T, 'Une', 'f…', 'feuille', 'flotte sur l\'eau du port.', 'On dit « une feuille » : avec « une », la fin est longue. On écrit -euille, avec un e à la fin.', ['feuil', 'feuile', 'feille']),
    A('u10-oce-106', 1, T, 'Lina gagne une', 'méd…', 'médaille', 'au concours de châteaux de sable.', 'On dit « une médaille » : c\'est un nom féminin, donc la fin est longue. On écrit -aille.', ['médail', 'médaile', 'médalle']),
    A('u10-oce-107', 1, T, 'Le', 'rév…', 'réveil', 'sonne tôt pour la sortie en mer.', 'On dit « le réveil » : c\'est un nom masculin, donc la fin est courte. On écrit -eil, sans e.', ['réveille', 'réveile', 'révail']),
    A('u10-oce-108', 1, T, 'Sur la plage, Tom boit son jus avec une', 'p…', 'paille', '.', 'On dit « une paille » : avec « une », la fin est longue. On écrit -aille, comme une médaille.', ['pail', 'paile', 'paye']),
    A('u10-oce-109', 1, T, 'Le gros', 'ort…', 'orteil', 'de Malo touche l\'eau froide.', 'On dit « le gros orteil » : c\'est un nom masculin, donc la fin est courte. On écrit -eil.', ['orteille', 'orteile', 'ortail']),
    A('u10-oce-110', 1, T, 'Lina emporte un', 'appar…', 'appareil', 'photo étanche.', 'On dit « un appareil » : avec « un », la fin est courte. On écrit -eil, comme un soleil.', ['appareille', 'appareile', 'apparail']),

    // Palier 2 : saisie, noms masculins et féminins
    A('u10-oce-201', 2, T, 'Ce coquillage rare est une belle', 'trouv…', 'trouvaille', '.', 'On dit « une trouvaille » : avec « une », la fin est longue. On écrit -aille, avec un e.'),
    A('u10-oce-202', 2, T, 'Après la plongée, Tom tombe dans un', 'somm…', 'sommeil', 'profond.', 'On dit « un sommeil » : c\'est un nom masculin, donc la fin est courte. On écrit -eil, sans e.'),
    A('u10-oce-203', 2, T, 'Le poisson-lion ouvre ses nageoires comme un', 'évent…', 'éventail', '.', 'On dit « un éventail » : avec « un », la fin est courte. On écrit -ail, sans e à la fin.'),
    A('u10-oce-204', 2, T, 'Le', 'trav…', 'travail', 'du gardien de phare commence le soir.', 'On dit « le travail » : c\'est un nom masculin, donc la fin est courte. On écrit -ail.'),
    A('u10-oce-205', 2, T, 'Lina remarque un', 'dét…', 'détail', 'sur le coquillage : une petite étoile.', 'On dit « un détail » : avec « un », la fin est courte. On écrit -ail, comme un éventail.'),
    A('u10-oce-206', 2, T, 'Ce récif de corail est une', 'merv…', 'merveille', '.', 'On dit « une merveille » : c\'est un nom féminin, donc la fin est longue. On écrit -eille.'),
    A('u10-oce-207', 2, T, 'Mamie pose une', 'corb…', 'corbeille', 'remplie de coquillages.', 'On dit « une corbeille » : avec « une », la fin est longue. On écrit -eille, avec un e.'),
    A('u10-oce-208', 2, T, 'La baleine bleue a une', 't…', 'taille', 'immense.', 'On dit « une taille » : c\'est un nom féminin, donc la fin est longue. On écrit -aille.'),
    A('u10-oce-209', 2, T, 'Grand-père lit dans un', 'faut…', 'fauteuil', 'face à la mer.', 'On dit « un fauteuil » : avec « un », la fin est courte. On écrit -euil, sans e à la fin.'),
    A('u10-oce-210', 2, T, 'Le moniteur donne un', 'cons…', 'conseil', 'avant la plongée.', 'On dit « un conseil » : c\'est un nom masculin, donc la fin est courte. On écrit -eil.'),

    // Palier 3 : saisie, les verbes prennent toujours la forme longue
    A('u10-oce-301', 3, T, 'Le voilier', 'mou…', 'mouille', 'dans une petite baie.', 'Ici, « mouille » est un verbe : le bateau jette l\'ancre. Pour les verbes, c\'est toujours la forme longue.'),
    A('u10-oce-302', 3, T, 'Le gardien', 'surv…', 'surveille', 'la mer depuis le haut du phare.', 'C\'est le verbe « surveiller » : pour les verbes, c\'est toujours la forme longue, -eille.'),
    A('u10-oce-303', 3, T, 'Avec sa pelle, Tom', 'f…', 'fouille', 'le sable mouillé.', 'C\'est le verbe « fouiller » : il fouille. Pour les verbes, on écrit toujours la forme longue, -ouille.'),
    A('u10-oce-304', 3, T, 'Les enfants s\'', 'émerv…ent', 'émerveillent', 'devant les dauphins.', 'C\'est le verbe « s\'émerveiller » : forme longue, -eill-, puis la fin -ent des verbes au pluriel.'),
    A('u10-oce-305', 3, T, 'Le petit phoque se', 'débr…', 'débrouille', 'déjà tout seul.', 'C\'est le verbe « se débrouiller » : pour les verbes, on écrit toujours la forme longue, -ouille.'),
    A('u10-oce-306', 3, T, 'La nuit, le phare', 'v…', 'veille', 'sur les bateaux.', 'Ici, « veille » est un verbe : le phare veille. Pour les verbes, c\'est toujours la forme longue.'),
    A('u10-oce-307', 3, T, 'Un', 'tr…', 'treuil', 'remonte l\'ancre du bateau.', 'On dit « un treuil » : avec « un », la fin est courte. On écrit -euil, sans e, comme un fauteuil.'),
    A('u10-oce-308', 3, T, 'Le bateau des gardes-côtes', 'patr…', 'patrouille', 'le long de la plage.', 'C\'est le verbe « patrouiller » : il patrouille. Pour les verbes, c\'est toujours la forme longue.'),
    A('u10-oce-309', 3, T, 'Aucune vague n\'est', 'par…', 'pareille', 'à une autre.', 'L\'adjectif s\'accorde avec « une vague », au féminin : la fin est longue. On écrit « pareille ».'),
    A('u10-oce-310', 3, T, 'Une petite vague', 'chat…', 'chatouille', 'les pieds de Tom.', 'C\'est le verbe « chatouiller » : la vague chatouille. Pour les verbes, c\'est toujours la forme longue.'),

    // Palier 4 : saisie, les pièges (-ueil après c, noms masculins à fin longue, vieil)
    A('u10-oce-401', 4, T, 'Le phare signale un', 'éc…', 'écueil', 'aux bateaux.', 'Piège ! Après c, on écrit -ueil et non -euil, pour garder le son « k » : un écueil, comme l\'accueil.'),
    A('u10-oce-402', 4, T, 'Le club de plongée offre un', 'acc…', 'accueil', 'chaleureux.', 'Piège ! Après c, on écrit -ueil : sinon on lirait « ce ». On dit « un accueil », fin courte, sans e.'),
    A('u10-oce-403', 4, T, 'Mamie', 'c…', 'cueille', 'des salicornes près de la mer.', 'Piège ! Après c, on écrit -ueille. Et c\'est un verbe, cueillir : la forme est donc longue.'),
    A('u10-oce-404', 4, T, 'Papa range les billets du bateau dans un', 'portef…', 'portefeuille', '.', 'Piège ! On dit « un portefeuille », mais la fin est longue : il est fait avec le mot « feuille ».'),
    A('u10-oce-405', 4, T, 'Un', 'chèvref…', 'chèvrefeuille', 'fleurit au pied du phare.', 'Piège ! On dit « un chèvrefeuille », mais la fin est longue : ce nom est fait avec « feuille ».'),
    A('u10-oce-406', 4, T, 'Un', 'vi…', 'vieil', 'albatros plane au-dessus des vagues.', 'Piège ! Devant un nom masculin qui commence par une voyelle, on dit « vieil », avec la fin courte.'),
    A('u10-oce-407', 4, T, 'Lina lit un', 'rec…', 'recueil', 'de contes de la mer.', 'Piège ! Après c, on écrit -ueil, pour garder le son « k ». On dit « un recueil », fin courte.'),
    A('u10-oce-408', 4, T, 'Le vieux pêcheur montre sa plus belle prise avec', 'org…', 'orgueil', '.', 'Piège ! Après g, on écrit -ueil et non -euil, pour garder le son dur du g, comme après c dans « accueil ».'),
    A('u10-oce-409', 4, T, 'Avant la plongée, le moniteur nous', 'cons…', 'conseille', 'de rester groupés.', 'Piège ! On connaît le nom « un conseil », fin courte. Mais ici, c\'est le verbe « conseiller » : il conseille, forme longue.'),
    A('u10-oce-410', 4, T, 'Au port, le matelot', 'ravit…', 'ravitaille', 'le bateau en eau douce.', 'Piège ! Ce n\'est pas un nom : c\'est le verbe « ravitailler ». Pour les verbes, on écrit -aille.')
  ]);

  LettresBank.add('us-11', [
    // Palier 1 : QCM, les mots invariables de la carte
    I('u11-oce-101', 1, T, 'Le gardien du phare est', 'toujour…', 'toujours', 'de bonne humeur.', '« Toujours » est un mot invariable : il finit toujours par un s, comme « jamais » et « depuis ».', ['toujour', 'toujourt', 'toujoure']),
    I('u11-oce-102', 1, T, 'Il y a', 'beauc…', 'beaucoup', 'de coquillages sur la plage.', '« Beaucoup » est un mot invariable : il finit par un p muet, comme « trop ». Retiens-le par cœur.', ['beaucou', 'beaucout', 'beaucoupe']),
    I('u11-oce-103', 1, T, 'Lina n\'oublie', 'jama…', 'jamais', 'son masque de plongée.', '« Jamais » est un mot invariable : il finit par -ais, avec un s muet. Il ne change jamais.', ['jamai', 'jamait', 'jamès']),
    I('u11-oce-104', 1, T, 'Robinson Crusoé guette', 'souven…', 'souvent', 'les bateaux.', '« Souvent » est un mot invariable : il finit par -ent, avec un t muet, comme « pendant ».', ['souven', 'souvant', 'souvend']),
    I('u11-oce-105', 1, T, 'Une petite étoile de mer se cache', 'parm…', 'parmi', 'les galets.', '« Parmi » est un mot invariable qui n\'a jamais de s, alors que « jamais » en a un. À retenir !', ['parmis', 'parmit', 'parmie']),
    I('u11-oce-106', 1, T, 'Tom chante', 'pend…', 'pendant', 'toute la balade en bateau.', '« Pendant » est un mot invariable : il s\'écrit avec en puis an, et finit par un t muet.', ['pendan', 'pendent', 'pendand']),
    I('u11-oce-107', 1, T, 'Ce gros coquillage est', 'tr…', 'trop', 'lourd pour Malo.', '« Trop » est un mot invariable : il finit par un p muet, comme « beaucoup ». Retiens-le par cœur.', ['tro', 'trot', 'trôt']),
    I('u11-oce-108', 1, T, 'Les tortues marines vivent très', 'longte…', 'longtemps', '.', '« Longtemps » est un mot invariable : il garde le mot « temps », avec son p et son s muets.', ['longtemp', 'longtems', 'longtant']),
    I('u11-oce-109', 1, T, 'Mamie habite près du port', 'depui…', 'depuis', 'cinquante ans.', '« Depuis » est un mot invariable : il finit par un s muet, comme « toujours » et « jamais ».', ['depui', 'depuit', 'depuie']),
    I('u11-oce-110', 1, T, 'D\'abord on plonge,', 'ensuit…', 'ensuite', 'on remonte au bateau.', '« Ensuite » est un mot invariable : il finit par un e, qu\'on n\'entend pas. Retiens-le par cœur.', ['ensuit', 'ensuitte', 'ensuites']),

    // Palier 2 : saisie, d'autres invariables de la carte et de même niveau
    I('u11-oce-201', 2, T, 'La mer monte, et', 'maintenan…', 'maintenant', 'la plage est toute petite.', '« Maintenant » est un mot invariable : il finit par un t muet, comme « souvent » et « pendant ».'),
    I('u11-oce-202', 2, T, 'Les enfants se baignent', 'malgr…', 'malgré', 'l\'eau fraîche.', '« Malgré » est un mot invariable : il finit par un é avec un accent aigu, et rien d\'autre après.'),
    I('u11-oce-203', 2, T, 'Nous avons vu des dauphins', '…ier', 'hier', 'matin.', '« Hier » est un mot invariable qui commence par un h muet. On ne l\'entend pas : retiens-le par cœur.'),
    I('u11-oce-204', 2, T, 'Le bateau partira', 'dem…n', 'demain', 'de très bonne heure.', '« Demain » est un mot invariable : on entend « in », mais on écrit -ain, comme dans « main ».'),
    I('u11-oce-205', 2, T, 'Les phoques aiment le soleil, et les tortues', 'auss…', 'aussi', '.', '« Aussi » est un mot invariable : il finit par un simple i, sans s ni t. Retiens-le par cœur.'),
    I('u11-oce-206', 2, T, 'Lina est', 'ass…', 'assez', 'grande pour plonger avec papa.', '« Assez » est un mot invariable : on entend « é » à la fin, mais on écrit -ez, comme « chez ».'),
    I('u11-oce-207', 2, T, 'La mouette se pose sur le rocher et dort', 'dessu…', 'dessus', '.', '« Dessus » est un mot invariable : il finit par un s muet, comme « dessous ». Il ne change jamais.'),
    I('u11-oce-208', 2, T, 'La baleine bleue est', 'tr…s', 'très', 'grande.', '« Très » est un mot invariable : il s\'écrit avec un è accent grave, puis un s muet à la fin.'),
    I('u11-oce-209', 2, T, 'Les enfants goûtent', 'apr…s', 'après', 'la baignade.', '« Après » est un mot invariable : comme « très », il s\'écrit avec un è, puis un s muet.'),
    I('u11-oce-210', 2, T, 'Le gardien allumait', 'autrefoi…', 'autrefois', 'le phare avec une lampe à huile.', '« Autrefois » est un mot invariable : il est fait avec « fois », qui garde son s muet.'),

    // Palier 3 : saisie, des invariables moins fréquents
    I('u11-oce-301', 3, T, 'Regarde, la marée montera', 'bient…', 'bientôt', '.', '« Bientôt » est un mot invariable : il garde le mot « tôt », avec son accent circonflexe et son t muet.'),
    I('u11-oce-302', 3, T, 'Les pêcheurs sont', 'dé…', 'déjà', 'rentrés au port.', '« Déjà » est un mot invariable avec deux accents : un é au début et un à à la fin. Retiens-les.'),
    I('u11-oce-303', 3, T, 'Le vent se lève,', 'alor…', 'alors', 'les marins hissent la voile.', '« Alors » est un mot invariable : il finit par un s muet, comme « toujours ». Retiens-le par cœur.'),
    I('u11-oce-304', 3, T, 'Il y a des coquillages', 'partou…', 'partout', 'sur la plage.', '« Partout » est un mot invariable : il finit par un t muet, comme « surtout ». Retiens-le par cœur.'),
    I('u11-oce-305', 3, T, 'Les poissons tournent', '…tour', 'autour', 'du plongeur.', '« Autour » est un mot invariable : il commence par au, comme « aussi ». Il ne change jamais.'),
    I('u11-oce-306', 3, T, 'On voit', 'parfoi…', 'parfois', 'des phoques sur ces rochers.', '« Parfois » est un mot invariable : il est fait avec « fois », qui garde son s muet.'),
    I('u11-oce-307', 3, T, 'Les oiseaux migrateurs passent l\'hiver', 'ailleur…', 'ailleurs', '.', '« Ailleurs » est un mot invariable : il finit par un s muet. Retiens-le avec « toujours ».'),
    I('u11-oce-308', 3, T, 'Les tortues luths mangent', 'surtou…', 'surtout', 'des méduses.', '« Surtout » est un mot invariable : il est fait avec « tout », qui garde son t muet.'),
    I('u11-oce-309', 3, T, 'Le soleil a', 'pres…', 'presque', 'disparu derrière la mer.', '« Presque » est un mot invariable : il finit par -que, comme « lorsque ». Retiens-le par cœur.'),
    I('u11-oce-310', 3, T, 'Ce coucher de soleil est', 'vraimen…', 'vraiment', 'magnifique.', '« Vraiment » est un mot invariable : il garde le e de « vraie » au milieu et finit par un t muet.'),

    // Palier 4 : saisie, les pièges (un seul mot, lettre finale inattendue)
    I('u11-oce-401', 4, T, 'Le capitaine siffle', 'quel…fois', 'quelquefois', 'en tenant la barre.', 'Piège ! « Quelquefois » s\'écrit en un seul mot, et il garde le s muet de « fois » à la fin.'),
    I('u11-oce-402', 4, T, 'Les pêcheurs partent', 'd…s', 'dès', 'l\'aube.', 'Piège ! « Dès » veut dire « à partir de » : il prend un accent grave. Sans accent, « des » est un déterminant.'),
    I('u11-oce-403', 4, T, 'Le bébé dauphin reste', 'aupr…s', 'auprès', 'de sa mère.', 'Piège ! « Auprès » s\'écrit en un seul mot, avec un è et un s muet, comme « près ».'),
    I('u11-oce-404', 4, T, 'Le capitaine accepte', 'volontier…', 'volontiers', 'de nous montrer le phare.', 'Piège ! « Volontiers » finit par un s muet, même quand on parle d\'une seule personne.'),
    I('u11-oce-405', 4, T, 'Le phare mesure', 'enviro…', 'environ', 'trente mètres.', 'Piège ! « Environ » finit par n, sans s ni t, même devant un nombre. Il ne change jamais.'),
    I('u11-oce-406', 4, T, 'Cette plage est', 'désormai…', 'désormais', 'protégée pour les tortues.', 'Piège ! « Désormais » s\'écrit en un seul mot et finit par un s muet, comme « jamais ».'),
    I('u11-oce-407', 4, T, 'Le phoque reste', 'plut…', 'plutôt', 'au soleil qu\'à l\'ombre.', 'Piège ! « Plutôt » veut dire « de préférence » : un seul mot. « Plus tôt », en deux mots, veut dire « avant ».'),
    I('u11-oce-408', 4, T, 'Lina aime', 'tan…', 'tant', 'les tortues marines !', 'Piège ! « Tant » finit par un t muet. Il ne prend jamais de s, même devant un pluriel.'),
    I('u11-oce-409', 4, T, 'Avec un masque, on voit', 'mieu…', 'mieux', 'sous l\'eau.', 'Piège ! « Mieux » finit par un x muet, et non par un s. C\'est un mot invariable à retenir.'),
    I('u11-oce-410', 4, T, 'Le dauphin veut', 'encor…', 'encore', 'jouer avec le ballon.', 'Piège ! « Encore » finit par un e qu\'on n\'entend pas, et jamais par un s. Retiens-le par cœur.')
  ]);

  LettresBank.add('us-12', [
    // Palier 1 : QCM, une carte différente par phrase
    Mu('u12-oce-101', 1, T, 'Le sable de cette plage est très', 'blan…', 'blanc', '.', 'Au féminin, on dit « blanche » : on y entend le son du c. Le mot « blanc » finit donc par un c muet.', ['blanq', 'blant', 'blans']),
    Do('u12-oce-102', 1, T, 'Le goéland plonge pour', 'a…raper', 'attraper', 'un poisson.', 'Au début du mot, at- double souvent la consonne, comme ap- et ac- : attraper, attendre, attacher.', ['atraper', 'attrapper', 'atrapper']),
    Ac('u12-oce-103', 1, T, 'Un', 'p…lican', 'pélican', 'pêche avec son grand bec.', 'Coupe en syllabes : pé-li-can. Le e finit la syllabe et se dit « é » : il prend un accent aigu.', ['pèlican', 'pelican', 'pêlican']),
    Mb('u12-oce-104', 1, T, 'L\'', 'a…poule', 'ampoule', 'du phare éclaire très loin.', 'Regarde la lettre qui suit : c\'est un p. Devant m, b ou p, on écrit m au lieu de n : une ampoule.', ['anpoule', 'enpoule', 'empoule']),
    Ss('u12-oce-105', 1, T, 'Le capitaine Nemo regarde sa', 'bou…ole', 'boussole', 'pour guider le Nautilus.', 'Entre deux voyelles, on entend « s » : il faut deux s. Avec un seul s, on lirait « bouzole ».', ['bousole', 'bouçole', 'boucole']),
    Gu('u12-oce-106', 1, T, 'Les enfants marchent sur la', 'di…e', 'digue', 'du port.', 'Devant e, le g devient doux. Pour garder le son dur de « digue », on ajoute un u : gu, comme une bague.', ['dige', 'digge', 'dighe']),
    Sa('u12-oce-107', 1, T, 'Un', 'dau…in', 'dauphin', 'saute hors de l\'eau.', 'Le mot « dauphin » vient du grec ancien : le son « f » s\'y écrit ph, comme dans « phare ».', ['daufin', 'dauffin', 'dôphin']),
    Ti('u12-oce-108', 1, T, 'Lina adore les cours de', 'nata…', 'natation', '.', 'La fin la plus fréquente est -tion : la natation, la récréation. Le t s\'y prononce « s ».', ['natassion', 'natasion', 'natacion']),
    Ea('u12-oce-109', 1, T, 'Un grand', 'vaiss…', 'vaisseau', 'traverse l\'océan.', 'Un vaisseau est un nom masculin qui finit par le son « o » : on l\'écrit -eau, comme un bateau.', ['vaissau', 'vaisso', 'vaissot']),
    Ai('u12-oce-110', 1, T, 'Le marin enfile un', 'chand…', 'chandail', 'de laine.', 'On dit « un chandail » : avec « un », la fin est courte. On écrit -ail, sans e, comme un travail.', ['chandaille', 'chandaile', 'chandaye']),

    // Palier 2 : saisie, mélange des cartes
    Mu('u12-oce-201', 2, T, 'On entend le', 'brui…', 'bruit', 'des vagues sur les galets.', 'Pense au « bruitage » ou au verbe « bruiter » : on y entend le t. « Bruit » finit donc par un t muet.'),
    Do('u12-oce-202', 2, T, 'Une', 'nave…e', 'navette', 'emmène les touristes jusqu\'à l\'île.', 'À la fin d\'un nom, -ette double le t, comme une mouette ou une crevette. On écrit « navette ».'),
    Ac('u12-oce-203', 2, T, 'La mer couvre une grande partie de notre', 'plan…te', 'planète', '.', 'Coupe en syllabes : pla-nè-te. Devant une syllabe avec un e muet, le son « è » s\'écrit è.'),
    Mb('u12-oce-204', 2, T, 'Le capitaine dort dans une petite', 'cha…bre', 'chambre', '.', 'La lettre qui suit est un b : devant m, b ou p, on écrit m au lieu de n. Une chambre, une jambe.'),
    Ss('u12-oce-205', 2, T, 'Un', 'our…in', 'oursin', 'vit accroché au rocher.', 'Après une consonne, ici le r, un seul s suffit pour faire le son « s ». On écrit donc « oursin ».'),
    Gu('u12-oce-206', 2, T, 'Le dauphin fait un joli', 'plon…on', 'plongeon', 'dans les vagues.', 'Pour garder un g doux devant o, on glisse un e : un plongeon, comme un pigeon. Sans e, on lirait « plongon ».'),
    Ti('u12-oce-207', 2, T, 'La', 'construc…', 'construction', 'du phare a duré trois ans.', 'Pense au « constructeur » : il y a un t dans la famille. On écrit donc -tion, la fin la plus fréquente.'),
    Ea('u12-oce-208', 2, T, 'Le', 'tabl…', 'tableau', 'des marées est affiché au port.', 'Un tableau est un nom masculin : -eau finit très souvent ces noms. Au pluriel, on écrit des tableaux.'),
    Ai('u12-oce-209', 2, T, 'Le pêcheur répare une', 'ma…e', 'maille', 'de son filet.', 'On dit « une maille » : avec « une », la fin est longue. On écrit -aille, comme une paille.'),
    In('u12-oce-210', 2, T, 'Le dauphin plonge,', 'pui…', 'puis', 'il saute très haut.', '« Puis » est un mot invariable : il finit par un s muet, comme « depuis ». Il ne change jamais.'),

    // Palier 3 : saisie, mélange des cartes
    Mu('u12-oce-301', 3, T, 'Le plongeur remonte lentement du', 'fon…', 'fond', 'de l\'océan.', 'Pense à « profonde » et à la « profondeur » : on y entend le d. Le mot « fond » finit donc par un d muet.'),
    Ac('u12-oce-302', 3, T, 'Le moniteur prépare le', 'mat…riel', 'matériel', 'de plongée.', 'Coupe en syllabes : ma-té-riel. Le e finit la syllabe et se dit « é » : il prend un accent aigu.'),
    Mb('u12-oce-303', 3, T, 'Le capitaine attend la fin de la', 'te…pête', 'tempête', 'pour quitter le port.', 'La lettre qui suit est un p : devant m, b ou p, on écrit m au lieu de n. On écrit « tempête ».'),
    Ss('u12-oce-304', 3, T, 'Depuis le bateau, Lina', 'aper…oit', 'aperçoit', 'une baleine.', 'Devant o, le c fait « k ». Pour qu\'il fasse le son « s », on lui met une cédille : il aperçoit.'),
    Gu('u12-oce-305', 3, T, 'Le petit bateau', 'tan…e', 'tangue', 'sur les vagues.', 'Devant e, le g devient doux. Pour garder le son dur de « tangue », on ajoute un u : gu.'),
    Sa('u12-oce-306', 3, T, 'Un', '…élicoptère', 'hélicoptère', 'survole la plage.', 'C\'est un mot savant venu du grec, qui commence par un h muet : l\'hélice, l\'hélicoptère.'),
    Ti('u12-oce-307', 3, T, 'Le scaphandre est une belle', 'inven…', 'invention', '.', 'Pense au verbe « inventer » : il contient un t. On écrit donc -tion : une invention.'),
    Ea('u12-oce-308', 3, T, 'Au large, un', 'ép…lard', 'épaulard', ', l\'autre nom de l\'orque, chasse avec sa famille.', 'Pense à l\'« épaule » : ce mot de la même famille garde son au au milieu. L\'épaulard est un autre nom de l\'orque.'),
    Ai('u12-oce-309', 3, T, 'Une haute', 'mur…', 'muraille', 'entoure le vieux port.', 'On dit « une muraille » : avec « une », la fin est longue. On écrit -aille, avec un e.'),
    In('u12-oce-310', 3, T, 'Le dauphin nage', 'ver…', 'vers', 'le bateau.', '« Vers » est un mot invariable : il finit par un s muet. Ne le confonds pas avec la couleur, vert.'),

    // Palier 4 : saisie, les pièges de chaque carte
    Mu('u12-oce-401', 4, T, 'Le goéland construit son', 'ni…', 'nid', 'sur la falaise.', 'Piège ! « Nid » finit par un d muet, qu\'on retrouve dans « nidification ». C\'est un mot à mémoriser.'),
    Do('u12-oce-402', 4, T, 'La cloche du port', 'so…e', 'sonne', 'midi.', 'Piège ! Le verbe « sonner » double le n, alors que « sonore », de la même famille, n\'en a qu\'un.'),
    Ac('u12-oce-403', 4, T, 'Le gardien monte l\'', '…scalier', 'escalier', 'du phare.', 'Piège ! Coupe en syllabes : es-ca-lier. Le e est suivi d\'un s dans la même syllabe : pas d\'accent.'),
    Mb('u12-oce-404', 4, T, 'Au', 'pri…temps', 'printemps', ', les macareux reviennent sur l\'île.', 'Piège ! La lettre qui suit est un t, pas m, b ou p : on écrit donc n. Au printemps, comme un enfant.'),
    Ss('u12-oce-405', 4, T, 'Depuis la jetée, nous', 'lan…ons', 'lançons', 'nos lignes le plus loin possible.', 'Piège ! Le verbe « lancer » garde le son « s » partout : devant o, le c prend une cédille. Nous lançons, mais vous lancez.'),
    Gu('u12-oce-406', 4, T, 'Le personnel', 'navi…ant', 'navigant', 'du paquebot accueille les passagers.', 'Piège ! On écrit « en naviguant » avec un u, mais l\'adjectif « navigant » n\'en a pas : devant a, le g reste dur sans u.'),
    Ti('u12-oce-407', 4, T, 'Le navigateur trace sa route avec', 'préci…', 'précision', '.', 'Piège ! On entend « zion » : c\'est -sion avec un seul s, comme une décision. On écrit « précision ».'),
    Ea('u12-oce-408', 4, T, 'Deux', 'land…s', 'landaus', 'roulent sur la promenade du port.', 'Piège ! Les mots en -au font leur pluriel en x, sauf « landau » et « sarrau » : des landaus.'),
    Ai('u12-oce-409', 4, T, 'Le voilier', 'appar…', 'appareille', 'à l\'aube pour rejoindre l\'île.', 'Piège ! On pense au nom « un appareil », mais ici c\'est le verbe « appareiller », quitter le port : il appareille, forme longue.'),
    In('u12-oce-410', 4, T, 'L\'eau est fraîche,', 'pourtan…', 'pourtant', 'les enfants se baignent.', 'Piège ! « Pourtant » est fait avec « tant » : il garde son t muet et ne prend jamais de s.')
  ]);
})();
