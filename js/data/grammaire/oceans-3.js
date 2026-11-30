/** Thème océans : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'oceans';
  const P = LettresBank.choice('gram-9', 'gram-propositions');
  const R = LettresBank.choice('gram-10', 'gram-relatives');
  const V = LettresBank.choice('gram-11', 'gram-invariables');

  // Terre 12 : toutes les cartes de la route
  const M = {
    nat: LettresBank.choice('gram-12', 'gram-nature'),
    suj: LettresBank.choice('gram-12', 'gram-sujet'),
    typ: LettresBank.choice('gram-12', 'gram-types-phrases'),
    det: LettresBank.choice('gram-12', 'gram-det-pronoms'),
    cod: LettresBank.choice('gram-12', 'gram-cod'),
    coi: LettresBank.choice('gram-12', 'gram-coi'),
    cc: LettresBank.choice('gram-12', 'gram-cc'),
    att: LettresBank.choice('gram-12', 'gram-attribut'),
    pro: LettresBank.choice('gram-12', 'gram-propositions'),
    rel: LettresBank.choice('gram-12', 'gram-relatives'),
    inv: LettresBank.choice('gram-12', 'gram-invariables')
  };

  // La bonne réponse, puis les trois autres de la liste comme mauvais choix
  const sauf = (liste, bonne) => liste.filter(x => x !== bonne);

  // Propositions
  const NB = ['une', 'deux', 'trois', 'quatre'];
  const JUX = 'deux propositions juxtaposées';
  const COO = 'deux propositions coordonnées';
  const SUB = 'une principale et une subordonnée';
  const UNE = 'une seule proposition';
  const ST = [JUX, COO, SUB, UNE];
  const PIND = 'proposition indépendante';
  const PPRI = 'proposition principale';
  const PSUB = 'proposition subordonnée';
  const PREL = 'proposition relative';
  const NP = [PIND, PPRI, PSUB, PREL];

  // Mots invariables
  const ADV = 'adverbe';
  const PREP = 'préposition';
  const CCOO = 'conjonction de coordination';
  const CSUB = 'conjonction de subordination';
  const INV = [ADV, PREP, CCOO, CSUB];
  const PR = ['qui', 'que', 'dont', 'où'];
  const QUE = [CSUB, 'pronom relatif', PREP, ADV];

  // Fonctions et compléments
  const SUJ = 'sujet';
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const CC = 'complément circonstanciel';
  const ATT = 'attribut du sujet';
  const F5 = [COD, SUJ, CC, ATT];
  const F6 = [COD, COI, SUJ, CC];
  const LIEU = 'complément circonstanciel de lieu';
  const TEMPS = 'complément circonstanciel de temps';
  const MAN = 'complément circonstanciel de manière';
  const CAUSE = 'complément circonstanciel de cause';
  const F7 = [LIEU, TEMPS, MAN, CAUSE];
  const TYP = ['déclarative', 'interrogative', 'exclamative', 'injonctive'];
  const NAT = ['nom', 'verbe', 'adjectif', 'adverbe'];

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-oce-101', 1, T, 'Combien de propositions compte la phrase [Le dauphin saute et les enfants rient] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « saute » et « rient » : la phrase a donc deux propositions, reliées par « et ».'),
    P('g9-oce-102', 1, T, 'Combien de propositions compte la phrase [La tortue marine nage lentement près du récif de corail] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « nage » : même si la phrase est longue, elle n\'a qu\'une proposition.'),
    P('g9-oce-103', 1, T, 'Combien de propositions compte la phrase [La mer monte, les vagues grossissent, les bateaux rentrent au port] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « monte », « grossissent » et « rentrent ». Autant de verbes, autant de propositions : trois.'),
    P('g9-oce-104', 1, T, 'Combien de propositions compte la phrase [Mon grand-père repeint la coque de son bateau bleu] ?', 'une', sauf(NB, 'une'), 'Le seul verbe conjugué est « repeint » : un verbe conjugué, donc une seule proposition.'),
    P('g9-oce-105', 1, T, 'Combien de propositions compte la phrase [La baleine souffle, puis elle plonge sous l\'eau] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « souffle » et « plonge » : la phrase compte deux propositions.'),
    P('g9-oce-106', 1, T, 'Combien de propositions compte la phrase [Le phare s\'allume ; sa lumière balaie la mer] ?', 'deux', sauf(NB, 'deux'), 'On trouve deux verbes conjugués, « s\'allume » et « balaie », de chaque côté du point-virgule : deux propositions.'),
    P('g9-oce-107', 1, T, 'Combien de propositions compte la phrase [Ce matin, nous ramassons des coquillages sur la plage] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « ramassons ». « Ce matin » et « sur la plage » sont des compléments, pas des propositions.'),
    P('g9-oce-108', 1, T, 'Combien de propositions compte la phrase [Le moniteur fait signe, les plongeurs descendent, les poissons approchent, un mérou les observe] ?', 'quatre', sauf(NB, 'quatre'), 'Compte les verbes conjugués : fait, descendent, approchent, observe. Quatre verbes, donc quatre propositions.'),
    P('g9-oce-109', 1, T, 'Combien de propositions compte la phrase [La marée est basse, mais les crabes restent cachés] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « est » et « restent » : deux propositions, reliées par « mais ».'),
    P('g9-oce-110', 1, T, 'Combien de propositions compte la phrase [Les dauphins sifflent, les phoques plongent, les mouettes crient et le vent souffle] ?', 'quatre', sauf(NB, 'quatre'), 'Quatre verbes conjugués : sifflent, plongent, crient, souffle. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-oce-201', 2, T, 'Comment est construite la phrase [Le bateau quitte le port, il file vers le large] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « quitte » et « file », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-oce-202', 2, T, 'Comment est construite la phrase [La plongeuse enfile ses palmes et elle saute dans l\'eau] ?', COO, sauf(ST, COO), 'Deux verbes conjugués reliés par « et », une conjonction de coordination : les deux propositions sont coordonnées.'),
    P('g9-oce-203', 2, T, 'Comment est construite la phrase [Nous verrons les baleines quand le bateau sera au large] ?', SUB, sauf(ST, SUB), '« quand » introduit « quand le bateau sera au large », qui dépend de l\'autre proposition : c\'est une subordonnée.'),
    P('g9-oce-204', 2, T, 'Comment est construite la phrase [Le gardien du phare nettoie la grande lampe chaque matin] ?', UNE, sauf(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « nettoie » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-oce-205', 2, T, 'Comment est construite la phrase [La mer est calme ; les voiliers glissent sans bruit] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « est » et « glissent », séparés par un point-virgule sans mot de liaison : propositions juxtaposées.'),
    P('g9-oce-206', 2, T, 'Comment est construite la phrase [Léo met son masque, car il veut voir les poissons du récif] ?', COO, sauf(ST, COO), '« car » fait partie de « Mais où est donc Ornicar ? » : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-oce-207', 2, T, 'Comment est construite la phrase [Les touristes applaudissent parce que le dauphin fait un saut] ?', SUB, sauf(ST, SUB), '« parce que » introduit « parce que le dauphin fait un saut », qui dépend de la première proposition : une subordonnée.'),
    P('g9-oce-208', 2, T, 'Comment est construite la phrase [Le capitaine annonce que la marée montera vers midi] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués, « annonce » et « montera ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-oce-209', 2, T, 'Comment est construite la phrase [Une petite tortue marine rejoint la mer au lever du soleil] ?', UNE, sauf(ST, UNE), 'Le seul verbe conjugué est « rejoint » : un verbe conjugué, donc une seule proposition.'),
    P('g9-oce-210', 2, T, 'Comment est construite la phrase [Le coquillage est minuscule, mais il brille au soleil] ?', COO, sauf(ST, COO), '« est » et « brille » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : propositions coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-oce-301', 3, T, 'Combien de propositions compte la phrase [Quand la marée descend, les rochers apparaissent et les enfants cherchent des crabes] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « descend », « apparaissent » et « cherchent ». La phrase a donc trois propositions.'),
    P('g9-oce-302', 3, T, 'Dans « [Lorsque le phare s\'allume], les marins voient la côte », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « les marins voient la côte ».'),
    P('g9-oce-303', 3, T, 'Dans « [Les plongeurs remontent] parce que leur bouteille est presque vide », quelle est la nature de la proposition entre crochets ?', PPRI, sauf(NP, PPRI), 'Cette proposition commande la subordonnée « parce que leur bouteille est presque vide » : c\'est la principale.'),
    P('g9-oce-304', 3, T, 'Dans « Le voilier part ce matin et [il reviendra dans trois jours] », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Elle est reliée par « et » et ne dépend d\'aucune autre : c\'est une proposition indépendante, coordonnée à la première.'),
    P('g9-oce-305', 3, T, 'Dans « Nous irons sur la plage [quand] la mer sera haute », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand la mer sera haute », qui dépend de l\'autre : c\'est une conjonction de subordination.'),
    P('g9-oce-306', 3, T, 'Dans « Nina garde ce coquillage, [car] il vient de sa première plongée », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« car » est dans « Mais où est donc Ornicar ? » : il relie deux propositions indépendantes. C\'est une conjonction de coordination.'),
    P('g9-oce-307', 3, T, 'Combien de propositions compte la phrase [Si la mer reste calme, nous verrons les dauphins et les baleines] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « reste » et « verrons ». Ici, « et » relie deux noms, « dauphins » et « baleines », pas deux propositions.'),
    P('g9-oce-308', 3, T, 'Dans « [La baleine sort la tête de l\'eau] et son petit la suit », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est une proposition indépendante.'),
    P('g9-oce-309', 3, T, 'Dans « Le guide nous explique [que les tortues marines pondent sur la plage] », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « explique » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-oce-310', 3, T, 'Combien de propositions compte la phrase [Le pêcheur prépare ses filets, il monte dans sa barque, il salue ses voisins] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués, séparés par des virgules : « prépare », « monte » et « salue ». Donc trois propositions.'),
    // Palier 4 : pièges (infinitif, temps composé, virgules sans verbe, impératif, relative au milieu)
    P('g9-oce-401', 4, T, 'Combien de propositions compte la phrase [Les dauphins aiment jouer dans les vagues du bateau] ?', 'une', sauf(NB, 'une'), '« jouer » est à l\'infinitif : il ne compte pas. Seul « aiment » est conjugué, donc une seule proposition.'),
    P('g9-oce-402', 4, T, 'Combien de propositions compte la phrase [La tortue marine a traversé tout l\'océan] ?', 'une', sauf(NB, 'une'), '« a traversé » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-oce-403', 4, T, 'Combien de propositions compte la phrase [Dans mon seau, je garde des coquillages, des galets, des algues et un crabe] ?', 'une', sauf(NB, 'une'), 'Les virgules séparent des noms, pas des verbes. Seul « garde » est conjugué : la phrase n\'a qu\'une proposition.'),
    P('g9-oce-404', 4, T, 'Combien de propositions compte la phrase [Le marin qui guide le bateau connaît chaque rocher] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « guide » et « connaît ». La proposition « qui guide le bateau » est glissée au milieu de l\'autre.'),
    P('g9-oce-405', 4, T, 'Comment est construite la phrase [Nous voulons plonger près du récif et observer les poissons] ?', UNE, sauf(ST, UNE), '« plonger » et « observer » sont des infinitifs : ils ne comptent pas. Seul « voulons » est conjugué : une proposition.'),
    P('g9-oce-406', 4, T, 'Combien de propositions compte la phrase [Quand le bateau approche du port, le phare clignote et les mouettes tournent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « approche », « clignote » et « tournent ». La phrase a trois propositions.'),
    P('g9-oce-407', 4, T, 'Comment est construite la phrase [Écoute, une baleine chante au loin] ?', JUX, sauf(ST, JUX), '« Écoute » est conjugué, à l\'impératif : il compte. Avec « chante », cela fait deux propositions séparées par une virgule.'),
    P('g9-oce-408', 4, T, 'Dans « Le capitaine affirme [que] la baleine reviendra demain », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), 'Aucun nom n\'est juste avant « que » : il introduit la proposition « que la baleine reviendra demain ». C\'est une conjonction de subordination.'),
    P('g9-oce-409', 4, T, 'Combien de propositions compte la phrase [Maman dit que nous plongerons quand l\'eau sera plus chaude] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « dit », « plongerons » et « sera ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-oce-410', 4, T, 'Comment est construite la phrase [Le coquillage que Tom a trouvé est très rare] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués : « a trouvé » et « est ». « que Tom a trouvé » est une subordonnée relative glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif et son antécédent tout proche
    R('g10-oce-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le dauphin qui suit le bateau saute très haut] ?', 'qui', sauf(PR, 'qui'), '« qui » suit le nom « dauphin » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-oce-102', 1, T, 'Quel est le pronom relatif dans la phrase [La baleine que nous observons mesure vingt mètres] ?', 'que', sauf(PR, 'que'), '« que » se trouve juste après le nom « baleine » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-oce-103', 1, T, 'Quel est le pronom relatif dans la phrase [Voici le récif où vivent des milliers de poissons] ?', 'où', sauf(PR, 'où'), '« où » reprend le nom « récif » et indique le lieu : c\'est le pronom relatif. N\'oublie pas l\'accent sur le « u ».'),
    R('g10-oce-104', 1, T, 'Quel est le pronom relatif dans la phrase [Le phare dont tu parles se trouve en Bretagne] ?', 'dont', sauf(PR, 'dont'), '« dont » reprend le nom « phare » : tu parles du phare. C\'est le pronom relatif de la phrase.'),
    R('g10-oce-105', 1, T, 'Quel est le pronom relatif dans la phrase [Nous admirons les tortues marines qui nagent sous le bateau] ?', 'qui', sauf(PR, 'qui'), '« qui » est placé juste après « tortues marines » et les reprend : c\'est le pronom relatif.'),
    R('g10-oce-106', 1, T, 'Dans « Le coquillage [que] j\'ai ramassé brille au soleil », quel est l\'antécédent du pronom relatif ?', 'coquillage', ['soleil', 'ramassé', 'brille'], 'Le nom placé juste avant « que » est « coquillage » : j\'ai ramassé le coquillage. C\'est l\'antécédent.'),
    R('g10-oce-107', 1, T, 'Dans « Mon oncle pilote un bateau [qui] transporte des touristes », quel est l\'antécédent du pronom relatif ?', 'bateau', ['oncle', 'touristes', 'transporte'], 'Juste avant « qui », il y a le nom « bateau » : c\'est le bateau qui transporte des touristes. C\'est l\'antécédent.'),
    R('g10-oce-108', 1, T, 'Dans « J\'aime les vagues [qui] roulent sur le sable », quel est l\'antécédent du pronom relatif ?', 'vagues', ['sable', 'roulent', 'aime'], 'Le nom juste avant « qui » est « vagues » : ce sont les vagues qui roulent sur le sable. C\'est l\'antécédent.'),
    R('g10-oce-109', 1, T, 'Dans « Nous visitons la crique [où] dorment les phoques », quel est l\'antécédent du pronom relatif ?', 'crique', ['phoques', 'dorment', 'nous'], 'Le nom juste avant « où » est « crique » : les phoques dorment dans la crique. C\'est l\'antécédent.'),
    R('g10-oce-110', 1, T, 'Dans « Voici la combinaison [que] le moniteur m\'a prêtée », quel est l\'antécédent du pronom relatif ?', 'combinaison', ['moniteur', 'prêtée', 'voici'], 'Juste avant « que », on lit le nom « combinaison » : le moniteur m\'a prêté la combinaison. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent suivi d'un adjectif
    R('g10-oce-201', 2, T, 'Quelle est la proposition relative dans la phrase [Le phare qui éclaire la baie est rouge et blanc] ?', 'qui éclaire la baie', ['le phare', 'est rouge et blanc', 'le phare est rouge et blanc'], 'La relative commence par le pronom « qui » et donne une précision sur « phare » : « qui éclaire la baie ».'),
    R('g10-oce-202', 2, T, 'Quelle est la proposition relative dans la phrase [Les enfants admirent la tortue que les soigneurs ont relâchée] ?', 'que les soigneurs ont relâchée', ['les enfants admirent', 'la tortue', 'admirent la tortue'], 'Elle commence par « que » et précise le nom « tortue » : la relative est « que les soigneurs ont relâchée ».'),
    R('g10-oce-203', 2, T, 'Quelle est la proposition relative dans la phrase [La baleine dont nous voyons le souffle approche du bateau] ?', 'dont nous voyons le souffle', ['la baleine', 'approche du bateau', 'la baleine approche du bateau'], 'Elle commence par « dont » et précise le nom « baleine » : la relative est « dont nous voyons le souffle ».'),
    R('g10-oce-204', 2, T, 'Quelle est la proposition relative dans la phrase [Nous partons vers l\'île où se trouve le vieux phare] ?', 'où se trouve le vieux phare', ['nous partons vers l\'île', 'nous partons', 'vers l\'île'], 'La relative commence par « où » et précise le nom « île » : c\'est « où se trouve le vieux phare ».'),
    R('g10-oce-205', 2, T, 'Dans « Lou observe un poisson multicolore [qui] se cache dans le corail », quel est l\'antécédent du pronom relatif ?', 'poisson', ['multicolore', 'corail', 'observe'], '« multicolore » est un adjectif : l\'antécédent est un nom. C\'est le poisson qui se cache dans le corail.'),
    R('g10-oce-206', 2, T, 'Dans « Les marins réparent les voiles [que] le vent a déchirées », quel est l\'antécédent du pronom relatif ?', 'voiles', ['marins', 'vent', 'réparent'], 'Le nom juste avant « que » est « voiles » : le vent a déchiré les voiles. C\'est l\'antécédent.'),
    R('g10-oce-207', 2, T, 'Dans « La plage [dont] le sable est blanc attire les familles », quel est l\'antécédent du pronom relatif ?', 'plage', ['sable', 'blanc', 'familles'], '« dont » suit le nom « plage » : le sable de la plage est blanc. L\'antécédent est donc « plage ».'),
    R('g10-oce-208', 2, T, 'Dans « Le port [où] nous dormons ce soir est très animé », quel est l\'antécédent du pronom relatif ?', 'port', ['soir', 'nous', 'dormons'], 'Le nom juste avant « où » est « port » : nous dormons dans le port ce soir. C\'est l\'antécédent.'),
    R('g10-oce-209', 2, T, 'Quelle est la proposition relative dans la phrase [Le voilier que mon père répare partira demain] ?', 'que mon père répare', ['le voilier', 'partira demain', 'le voilier partira demain'], 'Elle commence par « que » et précise le nom « voilier », glissée au milieu de la phrase : « que mon père répare ».'),
    R('g10-oce-210', 2, T, 'Dans « Mamie possède un bateau rapide [qui] file sur les vagues », quel est l\'antécédent du pronom relatif ?', 'bateau', ['rapide', 'vagues', 'mamie'], '« rapide » est un adjectif, il décrit le bateau. L\'antécédent est le nom « bateau » : c\'est lui qui file sur les vagues.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise
    R('g10-oce-301', 3, T, 'Si on supprime la relative de la phrase [Le dauphin qui joue avec la balle amuse les enfants], que reste-t-il ?', 'Le dauphin amuse les enfants', ['Le dauphin joue avec la balle', 'Qui joue avec la balle', 'Le dauphin qui joue'], 'On enlève « qui joue avec la balle » : il reste « Le dauphin amuse les enfants », une phrase toujours correcte.'),
    R('g10-oce-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le bateau qui arrive porte un drapeau.', ['Je sais que le bateau arrive.', 'Le bateau arrive avec un drapeau.', 'Le bateau arrive et il porte un drapeau.'], 'Dans « Le bateau qui arrive », « qui » reprend le nom « bateau » : c\'est une relative. Dans « Je sais que… », aucun nom ne précède « que ».'),
    R('g10-oce-303', 3, T, 'Dans « La tortue qui pond sur la plage revient chaque année », quel mot la relative [qui pond sur la plage] précise-t-elle ?', 'le nom tortue', ['le nom plage', 'le verbe revient', 'le verbe pond'], 'La relative suit « tortue » et donne une précision sur elle : c\'est la tortue qui pond. Elle précise le nom « tortue ».'),
    R('g10-oce-304', 3, T, 'Si on supprime la relative de la phrase [Les plongeurs qui ont vu la raie racontent leur aventure], que reste-t-il ?', 'Les plongeurs racontent leur aventure', ['Les plongeurs ont vu la raie', 'Les plongeurs qui ont vu', 'Qui ont vu la raie'], 'La relative est « qui ont vu la raie ». Sans elle, il reste « Les plongeurs racontent leur aventure ».'),
    R('g10-oce-305', 3, T, 'Dans « Le guide montre aux touristes un récif [qui] abrite des poissons-clowns », quel est l\'antécédent du pronom relatif ?', 'récif', ['guide', 'touristes', 'abrite'], 'Le nom juste avant « qui » est « récif » : c\'est le récif qui abrite des poissons-clowns. C\'est l\'antécédent.'),
    R('g10-oce-306', 3, T, 'Quelle est la proposition relative dans la phrase [Quand la marée monte, nous cherchons le coquillage que Léna a perdu] ?', 'que Léna a perdu', ['quand la marée monte', 'nous cherchons le coquillage', 'le coquillage'], '« quand la marée monte » est une subordonnée, mais pas une relative. La relative commence par « que » et précise « coquillage ».'),
    R('g10-oce-307', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le phare que le gardien entretient brille.', ['Le gardien dit que le phare brille.', 'Le gardien entretient le phare.', 'Le phare brille et le gardien sourit.'], '« que » suit le nom « phare » et le reprend : c\'est une relative. Après « dit », le « que » ne reprend aucun nom.'),
    R('g10-oce-308', 3, T, 'Dans « Les marins [qui] partent ce soir préparent leurs cordes », quel est l\'antécédent du pronom relatif ?', 'marins', ['soir', 'partent', 'cordes'], 'Le nom juste avant « qui » est « marins » : ce sont les marins qui partent ce soir. C\'est l\'antécédent.'),
    R('g10-oce-309', 3, T, 'Dans « Nous admirons la baie [où] glissent des centaines de voiliers », quel est l\'antécédent du pronom relatif ?', 'baie', ['voiliers', 'centaines', 'glissent'], 'Le nom juste avant « où » est « baie » : des voiliers glissent dans la baie. C\'est l\'antécédent.'),
    R('g10-oce-310', 3, T, 'Si on supprime la relative de la phrase [La bouée que le pêcheur a peinte flotte près du port], que reste-t-il ?', 'La bouée flotte près du port', ['Le pêcheur a peint la bouée', 'Que le pêcheur a peinte', 'La bouée que le pêcheur a peinte'], 'On retire « que le pêcheur a peinte » : il reste « La bouée flotte près du port », qui a encore un sens complet.'),
    // Palier 4 : pièges (que conjonction, antécédent repéré par l'accord, relative longue)
    R('g10-oce-401', 4, T, 'Dans « Le capitaine annonce [que] les dauphins arrivent », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-oce-402', 4, T, 'Dans « La baleine [que] le capitaine a repérée approche du bateau », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « baleine » et le reprend : le capitaine a repéré la baleine. C\'est un pronom relatif.'),
    R('g10-oce-403', 4, T, 'Dans « Les photos du récif [que] tu as prises sont magnifiques », quel est l\'antécédent du pronom relatif ?', 'photos', ['récif', 'magnifiques', 'prises'], 'Piège : le nom juste avant est « récif ». Mais « prises » est au féminin pluriel : tu as pris les photos, pas le récif.'),
    R('g10-oce-404', 4, T, 'Dans « Je garde la carte des phares [que] mon oncle a dessinée », quel est l\'antécédent du pronom relatif ?', 'carte', ['phares', 'oncle', 'dessinée'], 'Piège : « dessinée » est au féminin singulier, il ne va pas avec « phares ». Mon oncle a dessiné la carte : l\'antécédent est « carte ».'),
    R('g10-oce-405', 4, T, 'Dans « Le moniteur est sûr [que] l\'eau sera claire demain », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a l\'adjectif « sûr », pas un nom : « que » ne reprend rien. C\'est une conjonction de subordination.'),
    R('g10-oce-406', 4, T, 'Si on supprime la relative de la phrase [La plongeuse que tout le port applaudit vient de battre un record], que reste-t-il ?', 'La plongeuse vient de battre un record', ['Tout le port applaudit la plongeuse', 'La plongeuse que tout le port applaudit', 'Que tout le port applaudit'], 'La relative « que tout le port applaudit » est glissée au milieu. Sans elle : « La plongeuse vient de battre un record ».'),
    R('g10-oce-407', 4, T, 'Dans « Nous suivons une baleine grise [qui] chante sous l\'eau », quel est l\'antécédent du pronom relatif ?', 'baleine', ['grise', 'eau', 'chante'], '« grise » est un adjectif placé entre le nom et « qui ». L\'antécédent est le nom « baleine » : c\'est elle qui chante.'),
    R('g10-oce-408', 4, T, 'Dans « L\'océan [où] vivent les baleines bleues est immense », quel est l\'antécédent du pronom relatif ?', 'océan', ['baleines', 'vivent', 'immense'], 'Le nom juste avant « où » est « océan » : les baleines bleues vivent dans l\'océan. C\'est l\'antécédent.'),
    R('g10-oce-409', 4, T, 'Quelle est la proposition relative dans la phrase [Le bateau que les élèves ont construit en classe flotte très bien] ?', 'que les élèves ont construit en classe', ['le bateau flotte très bien', 'flotte très bien', 'le bateau que les élèves ont construit'], 'La relative commence à « que » et s\'arrête juste avant le verbe principal « flotte » : « que les élèves ont construit en classe ».'),
    R('g10-oce-410', 4, T, 'Dans « Tu vois le phare [que] papa nous montre ? », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), '« que » suit le nom « phare » et le reprend : papa nous montre le phare. C\'est un pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-oce-101', 1, T, 'Dans « Le dauphin nage [très] vite derrière le bateau », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« très » ne change jamais et nuance le mot « vite » : il nage vite, et même très vite. C\'est un adverbe.'),
    V('g11-oce-102', 1, T, 'Dans « Les poissons se cachent [dans] le récif de corail », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« dans » introduit le groupe « le récif de corail » pour dire où ils se cachent : c\'est une préposition.'),
    V('g11-oce-103', 1, T, 'Dans « La mer est fraîche, [mais] les enfants se baignent », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« mais » est le premier mot de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-oce-104', 1, T, 'Dans « Nous plongerons [quand] le moniteur sera prêt », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand le moniteur sera prêt » : c\'est une conjonction de subordination.'),
    V('g11-oce-105', 1, T, 'Dans « La tortue marine avance [lentement] sur le sable », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« lentement » ne change jamais et précise le verbe « avance » : elle avance comment ? lentement. C\'est un adverbe.'),
    V('g11-oce-106', 1, T, 'Dans « Je nage [avec] un masque et un tuba », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« avec » introduit le groupe « un masque et un tuba » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-oce-107', 1, T, 'Dans « Tu préfères voir les dauphins [ou] les baleines ? », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ou » sans accent fait partie de « Mais où est donc Ornicar ? » : il relie deux groupes. C\'est une conjonction de coordination.'),
    V('g11-oce-108', 1, T, 'Dans « Le phare s\'allume [parce que] la nuit arrive », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« parce que » introduit la proposition « parce que la nuit arrive » : c\'est une conjonction de subordination.'),
    V('g11-oce-109', 1, T, 'Dans « Nous ramassons [souvent] des coquillages après la marée », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« souvent » ne change jamais et précise le verbe « ramassons » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-oce-110', 1, T, 'Dans « Le marin hisse la voile [et] prend la barre », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« et » relie les deux verbes « hisse » et « prend » : c\'est une conjonction de coordination, comme mais, ou, or, ni, car.'),
    // Palier 2
    V('g11-oce-201', 2, T, 'Dans « Le voilier part [pour] trois semaines en mer », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pour » introduit le groupe « trois semaines » : il ne relie pas deux propositions. C\'est une préposition.'),
    V('g11-oce-202', 2, T, 'Dans « Les crabes sortent [lorsque] la mer descend », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque la mer descend », qui dépend de l\'autre : c\'est une conjonction de subordination.'),
    V('g11-oce-203', 2, T, 'Dans « Cette baleine est [vraiment] énorme », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« vraiment » ne change jamais et nuance l\'adjectif « énorme » : c\'est un adverbe, comme très ou trop.'),
    V('g11-oce-204', 2, T, 'Dans « Lina reste sur le pont, [car] elle guette les baleines », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« car » est le dernier mot caché dans « Ornicar » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-oce-205', 2, T, 'Dans « Le plongeur descend [sans] bruit vers l\'épave », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« sans » introduit le mot « bruit » pour dire comment il descend : c\'est une préposition, comme avec ou pour.'),
    V('g11-oce-206', 2, T, 'Dans « [Si] la mer est calme, nous irons en kayak », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Si » introduit la proposition « si la mer est calme », qui pose une condition : c\'est une conjonction de subordination.'),
    V('g11-oce-207', 2, T, 'Dans « Le gardien du phare monte [toujours] l\'escalier en chantant », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« toujours » ne change jamais et précise le verbe « monte » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-oce-208', 2, T, 'Dans « Il n\'y a ni vent [ni] vagues ce matin », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ni » fait partie de « Mais où est donc Ornicar ? » : il relie « vent » et « vagues ». C\'est une conjonction de coordination.'),
    V('g11-oce-209', 2, T, 'Dans « Le bateau avance [vers] la petite île », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« vers » introduit le groupe « la petite île » pour dire où va le bateau : c\'est une préposition.'),
    V('g11-oce-210', 2, T, 'Dans « [Comme] la marée est haute, le bateau peut entrer au port », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Comme » introduit la proposition « comme la marée est haute », qui donne la cause : c\'est une conjonction de subordination.'),
    // Palier 3
    V('g11-oce-301', 3, T, 'Dans « Nous voulions plonger, [or] l\'eau était trop trouble », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« or » fait partie de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-oce-302', 3, T, 'Dans « Les tortues marines existent [depuis] des millions d\'années », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« depuis » introduit le groupe « des millions d\'années » : aucun verbe conjugué ne suit. C\'est une préposition.'),
    V('g11-oce-303', 3, T, 'Dans « [Puisque] tu aimes la mer, voici un livre sur les phares », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes la mer », qui donne la cause : c\'est une conjonction de subordination.'),
    V('g11-oce-304', 3, T, 'Dans « Les dauphins reviendront [bientôt] dans la baie », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« bientôt » ne change jamais et précise le verbe « reviendront » : ils reviendront quand ? bientôt. C\'est un adverbe.'),
    V('g11-oce-305', 3, T, 'Dans « Nous dormons [chez] le gardien du phare cette nuit », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« chez » introduit le groupe « le gardien du phare » pour dire où nous dormons : c\'est une préposition.'),
    V('g11-oce-306', 3, T, 'Dans « Le bateau tangue [pendant] la traversée », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pendant » est suivi du groupe « la traversée », sans verbe conjugué : c\'est une préposition.'),
    V('g11-oce-307', 3, T, 'Dans « La baleine souffle [bruyamment] à la surface », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« bruyamment » ne change jamais et précise le verbe « souffle » : elle souffle comment ? C\'est un adverbe.'),
    V('g11-oce-308', 3, T, 'Dans « [Dès que] la marée descend, les enfants courent sur le sable », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« Dès que » introduit la proposition « dès que la marée descend » : c\'est une conjonction de subordination.'),
    V('g11-oce-309', 3, T, 'Dans « Le vent se lève, [et] les voiliers rentrent au port », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« et » relie deux propositions : « le vent se lève » et « les voiliers rentrent au port ». C\'est une conjonction de coordination.'),
    V('g11-oce-310', 3, T, 'Dans « Les plongeurs remontent [ensemble] vers la surface », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« ensemble » ne change jamais et précise le verbe « remontent » : ils remontent comment ? C\'est un adverbe.'),
    // Palier 4 : pièges (avant, après, si, pour, car ou parce que)
    V('g11-oce-401', 4, T, 'Dans « Nous rangerons les palmes [après] la plongée », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), 'Ici, « après » est suivi du groupe « la plongée » : il l\'introduit. C\'est une préposition.'),
    V('g11-oce-402', 4, T, 'Dans « Le bateau est parti à midi ; nous l\'avons rejoint [après] », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : « après » n\'est suivi d\'aucun groupe, il termine la phrase. Il précise le verbe : c\'est un adverbe.'),
    V('g11-oce-403', 4, T, 'Dans « Ce petit dauphin est [si] joueur avec les enfants », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « joueur », comme « très » : c\'est un adverbe.'),
    V('g11-oce-404', 4, T, 'Dans « Nous partirons en mer [si] le vent tombe », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), 'Ici, « si » introduit la proposition « si le vent tombe », qui pose une condition : c\'est une conjonction de subordination.'),
    V('g11-oce-405', 4, T, 'Dans « [Avant] la plongée, le moniteur vérifie les bouteilles », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« Avant » est suivi du groupe « la plongée », qu\'il introduit : c\'est une préposition, pas un adverbe.'),
    V('g11-oce-406', 4, T, 'Dans « Les marins s\'entraînent [pour] gagner la course de voiliers », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« gagner » est un infinitif, pas un verbe conjugué : « pour » introduit un groupe, pas une proposition. C\'est une préposition.'),
    V('g11-oce-407', 4, T, 'Dans « Je crois [que] la baleine va remonter », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« que » introduit la proposition « que la baleine va remonter » et ne reprend aucun nom : c\'est une conjonction de subordination.'),
    V('g11-oce-408', 4, T, 'Dans « Les enfants jouent [dehors] pendant la marée basse », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« dehors » n\'introduit aucun groupe et ne change jamais : il précise où ils jouent. C\'est un adverbe.'),
    V('g11-oce-409', 4, T, 'Dans « Nous ramassons des coquillages [pendant que] papa répare la barque », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit la proposition « papa répare la barque ». Conjonction de subordination.'),
    V('g11-oce-410', 4, T, 'Dans « Le phare est fermé, [car] le gardien est en vacances », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), 'Piège : « car » a le même sens que « parce que », mais il est dans « Ornicar » : c\'est une conjonction de coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-oce-101', 1, T, 'Dans « Un dauphin joyeux saute près du bateau », quelle est la nature du mot [joyeux] ?', 'adjectif', sauf(NAT, 'adjectif'), '« joyeux » décrit le nom « dauphin » et s\'accorde avec lui : un dauphin joyeux, une baleine joyeuse. C\'est un adjectif.'),
    M.suj('g12-oce-102', 1, T, 'Dans « Sur le rocher se repose un vieux phoque gris », quel est le sujet du verbe [se repose] ?', 'un vieux phoque gris', ['le rocher', 'sur le rocher', 'un rocher gris'], 'On dit « C\'est un vieux phoque gris qui se repose ». Le sujet est placé après le verbe, mais c\'est lui qui fait l\'action.'),
    M.typ('g12-oce-103', 1, T, 'Quel est le type de cette phrase : [Combien de bras possède une étoile de mer ?]', 'interrogative', sauf(TYP, 'interrogative'), 'La phrase pose une question et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-oce-104', 1, T, 'Dans « Lucas trouve une étoile de mer et il [la] remet dans l\'eau », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], '« la » est collé au verbe « remet » et remplace « une étoile de mer » : c\'est un pronom.'),
    M.cod('g12-oce-105', 1, T, 'Dans « Le pêcheur répare [ses filets] sur le quai », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'Le pêcheur répare quoi ? ses filets. On peut dire « il les répare » : ce groupe est le COD du verbe.'),
    M.coi('g12-oce-106', 1, T, 'Dans « Les marins écrivent [à leurs familles] depuis le bateau », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Ils écrivent à qui ? à leurs familles. Le petit mot « à » est là, et on dit « ils leur écrivent » : c\'est un COI.'),
    M.cc('g12-oce-107', 1, T, 'Dans « [Demain matin], nous verrons les baleines », quelle est la fonction du groupe entre crochets ?', TEMPS, sauf(F7, TEMPS), 'Nous verrons les baleines quand ? demain matin. On peut le supprimer ou le déplacer : complément circonstanciel de temps.'),
    M.att('g12-oce-108', 1, T, 'Dans « La baleine bleue est [gigantesque] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après le verbe « est », le mot dit comment est la baleine : baleine = gigantesque. C\'est un attribut du sujet.'),
    M.pro('g12-oce-109', 1, T, 'Combien de propositions compte la phrase [Le phare s\'éteint et le jour se lève] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « s\'éteint » et « se lève » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-oce-110', 1, T, 'Dans « Le voilier glisse [silencieusement] sur l\'eau », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« silencieusement » ne change jamais et précise le verbe « glisse » : il glisse comment ? C\'est un adverbe.'),
    // Palier 2
    M.det('g12-oce-201', 2, T, 'Dans « Les plongeurs vérifient [leur] matériel avant de partir », quelle est la nature du mot entre crochets ?', 'déterminant', ['pronom', 'nom', 'adverbe'], '« leur » est suivi du nom « matériel » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-oce-202', 2, T, 'Dans « Au-dessus des vagues volent [les mouettes] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, CC, ATT], 'On dit « Ce sont les mouettes qui volent ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-oce-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Les dauphins ne dorment pas comme nous.]', 'déclarative négative', ['déclarative affirmative', 'interrogative négative', 'injonctive négative'], 'La phrase donne une information et finit par un point : déclarative. « ne… pas » encadre le verbe : elle est négative.'),
    M.cod('g12-oce-204', 2, T, 'Dans « La loutre de mer casse [un coquillage] sur une pierre », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'La loutre casse quoi ? un coquillage. « Elle le casse » marche, et on ne peut pas le déplacer : c\'est le COD.'),
    M.coi('g12-oce-205', 2, T, 'Dans « Le petit mousse rêve [de grands voyages] », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Il rêve de quoi ? de grands voyages. Le petit mot « de » relie le verbe à son complément : c\'est un COI.'),
    M.cc('g12-oce-206', 2, T, 'Dans « Les plongeurs longent le récif [en silence] », quelle est la fonction du groupe entre crochets ?', MAN, sauf(F7, MAN), 'Ils longent le récif comment ? en silence. On peut le supprimer : c\'est un complément circonstanciel de manière.'),
    M.att('g12-oce-207', 2, T, 'Dans « Après des années de travail, ma tante est devenue [capitaine] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après « est devenue », le mot dit ce qu\'est ma tante : tante = capitaine. C\'est un attribut du sujet.'),
    M.rel('g12-oce-208', 2, T, 'Dans « Le récif [que] nous explorons abrite des tortues », quel est l\'antécédent du pronom relatif ?', 'récif', ['nous', 'explorons', 'tortues'], 'Le nom juste avant « que » est « récif » : nous explorons le récif. C\'est l\'antécédent.'),
    M.pro('g12-oce-209', 2, T, 'Comment est construite la phrase [La vague arrive, les enfants courent vers la plage] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « arrive » et « courent », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-oce-210', 2, T, 'Dans « Nous visiterons le phare [lorsque] la pluie cessera », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque la pluie cessera », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-oce-301', 3, T, 'Dans « La [plongée] de ce matin était magnifique », quelle est la nature du mot entre crochets ?', 'nom', sauf(NAT, 'nom'), 'Le déterminant « La » est devant : ici, « plongée » est un nom. Ce n\'est pas le verbe « plonger ».'),
    M.det('g12-oce-302', 3, T, 'Dans « Ces coquillages sont jolis ; je [les] collectionne depuis l\'été », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « collectionne » et remplace « ces coquillages ». C\'est un pronom.'),
    M.typ('g12-oce-303', 3, T, 'Quel est le type de cette phrase : [Quelle baleine immense !]', 'exclamative', sauf(TYP, 'exclamative'), 'La phrase crie l\'émerveillement et finit par un point d\'exclamation, sans poser de question : elle est exclamative.'),
    M.cod('g12-oce-304', 3, T, 'Dans « Ce phare, les marins [le] voient de très loin », quelle est la fonction du mot entre crochets ?', COD, sauf(F5, COD), 'Les marins voient quoi ? le, qui remplace « ce phare ». Un pronom « le, la, les » devant le verbe est souvent un COD.'),
    M.coi('g12-oce-305', 3, T, 'Dans « Le dauphin s\'approche de la plongeuse, et elle [lui] sourit », quelle est la fonction du mot entre crochets ?', COI, sauf(F6, COI), 'On sourit à quelqu\'un : elle sourit à qui ? au dauphin. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-oce-306', 3, T, 'Dans « [À cause du brouillard], le bateau reste au port », quelle est la fonction du groupe entre crochets ?', CAUSE, sauf(F7, CAUSE), 'Le bateau reste au port pourquoi ? à cause du brouillard. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-oce-307', 3, T, 'Quelle est la proposition relative dans la phrase [Les enfants saluent le bateau qui entre dans le port] ?', 'qui entre dans le port', ['les enfants saluent', 'le bateau', 'saluent le bateau'], 'La relative commence par « qui » et précise le nom « bateau » : c\'est « qui entre dans le port ».'),
    M.pro('g12-oce-308', 3, T, 'Combien de propositions compte la phrase [Quand la nuit tombe, le phare s\'allume et les bateaux rentrent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « tombe », « s\'allume » et « rentrent ». La phrase a donc trois propositions.'),
    M.att('g12-oce-309', 3, T, 'Dans « Après la plongée, les enfants semblent [très heureux] », quelle est la fonction du groupe entre crochets ?', ATT, [COD, SUJ, CC], 'Après « semblent », le groupe dit comment paraissent les enfants : enfants = très heureux. C\'est un attribut du sujet.'),
    M.inv('g12-oce-310', 3, T, 'Dans « La tortue marine nage [parmi] les algues », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« parmi » introduit le groupe « les algues » pour dire où elle nage : c\'est une préposition, comme dans ou sous.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-oce-401', 4, T, 'Dans « Les marins chantent [fort] sur le pont du bateau », quelle est la nature du mot entre crochets ?', 'adverbe', sauf(NAT, 'adverbe'), 'Ici, « fort » précise le verbe « chantent » et ne s\'accorde pas : on n\'écrit pas « forts ». C\'est un adverbe.'),
    M.suj('g12-oce-402', 4, T, 'Dans « Voici les coquillages que ramassent [les enfants] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, COI, CC], 'Ce sont les enfants qui ramassent : ce groupe est le sujet de « ramassent », placé après lui. « que » est le COD.'),
    M.typ('g12-oce-403', 4, T, 'Quel est le type de cette phrase : [Ne touche pas aux œufs de la tortue !]', 'injonctive', sauf(TYP, 'injonctive'), 'Le point d\'exclamation trompe : « touche » est à l\'impératif et donne un ordre. La phrase est injonctive, à la forme négative.'),
    M.cod('g12-oce-404', 4, T, 'Dans « Le bateau navigue [trois jours] avant d\'arriver », quelle est la fonction du groupe entre crochets ?', CC, sauf(F5, CC), 'Il navigue combien de temps ? trois jours. Ce n\'est pas « quoi ? » : ce groupe est un complément circonstanciel, pas un COD.'),
    M.coi('g12-oce-405', 4, T, 'Dans « Le moniteur [la] félicite pour sa belle plongée », quelle est la fonction du mot entre crochets ?', COD, sauf(F6, COD), 'Piège : « la » n\'est pas « lui ». Le moniteur félicite qui ? la, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-oce-406', 4, T, 'Dans « Sur la plage, Zoé observe [une tortue marine] », quelle est la fonction du groupe entre crochets ?', COD, [ATT, SUJ, CC], '« observe » n\'est pas un verbe comme être ou sembler : Zoé n\'est pas la tortue. Elle observe quoi ? C\'est un COD.'),
    M.rel('g12-oce-407', 4, T, 'Dans « Les voiles du bateau [qui] ont été recousues sèchent au soleil », quel est l\'antécédent du pronom relatif ?', 'voiles', ['bateau', 'soleil', 'recousues'], 'Piège : « ont été recousues » est au féminin pluriel, il ne va pas avec « bateau ». Ce sont les voiles qui ont été recousues.'),
    M.pro('g12-oce-408', 4, T, 'Combien de propositions compte la phrase [Les plongeurs espèrent apercevoir une raie manta] ?', 'une', sauf(NB, 'une'), '« apercevoir » est un infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc la phrase a une seule proposition.'),
    M.inv('g12-oce-409', 4, T, 'Dans « Les enfants courent vers la mer [sans] attendre leurs parents », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« attendre » est un infinitif : « sans » ne lance pas de proposition. Il introduit le groupe « attendre leurs parents » : préposition.'),
    M.rel('g12-oce-410', 4, T, 'Dans « Le guide explique [que] les baleines chantent pour communiquer », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a le verbe « explique », pas un nom : « que » ne reprend rien. C\'est une conjonction de subordination.')
  ]);
})();
