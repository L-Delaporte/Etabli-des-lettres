/** Thème espace : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'espace';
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
    P('g9-esp-101', 1, T, 'Combien de propositions compte la phrase [La fusée décolle et les enfants applaudissent] ?', 'deux', sauf(NB, 'deux'), 'Il y a deux verbes conjugués, « décolle » et « applaudissent » : la phrase a donc deux propositions.'),
    P('g9-esp-102', 1, T, 'Combien de propositions compte la phrase [L\'astronaute flotte doucement dans la cabine de la station] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « flotte » : la phrase n\'a qu\'une proposition, même si elle est longue.'),
    P('g9-esp-103', 1, T, 'Combien de propositions compte la phrase [Le télescope tourne, la coupole s\'ouvre, les étoiles apparaissent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « tourne », « s\'ouvre » et « apparaissent ». Cela fait trois propositions.'),
    P('g9-esp-104', 1, T, 'Combien de propositions compte la phrase [Ma sœur observe Jupiter avec ses jumelles neuves] ?', 'une', sauf(NB, 'une'), 'Le seul verbe conjugué est « observe » : un verbe conjugué, une proposition.'),
    P('g9-esp-105', 1, T, 'Combien de propositions compte la phrase [La comète passe près du Soleil et sa queue grandit] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « passe » et « grandit », donc deux propositions reliées par « et ».'),
    P('g9-esp-106', 1, T, 'Combien de propositions compte la phrase [Le robot roule lentement ; il photographie les rochers de Mars] ?', 'deux', sauf(NB, 'deux'), 'On trouve deux verbes conjugués, « roule » et « photographie », de part et d\'autre du point-virgule : deux propositions.'),
    P('g9-esp-107', 1, T, 'Combien de propositions compte la phrase [Ce soir, nous regardons la Lune depuis le balcon] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « regardons ». « Ce soir » et « depuis le balcon » sont des compléments, pas des propositions.'),
    P('g9-esp-108', 1, T, 'Combien de propositions compte la phrase [La navette atterrit, les astronautes sortent, le public crie, les journalistes filment] ?', 'quatre', sauf(NB, 'quatre'), 'Compte les verbes conjugués : atterrit, sortent, crie, filment. Quatre verbes, donc quatre propositions.'),
    P('g9-esp-109', 1, T, 'Combien de propositions compte la phrase [Mon oncle règle le télescope, mais les nuages cachent la Lune] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « règle » et « cachent » : deux propositions, reliées par « mais ».'),
    P('g9-esp-110', 1, T, 'Combien de propositions compte la phrase [Saturne brille, Mars rougeoie, Vénus scintille et la Lune se lève] ?', 'quatre', sauf(NB, 'quatre'), 'Quatre verbes conjugués : brille, rougeoie, scintille, se lève. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-esp-201', 2, T, 'Comment est construite la phrase [La fusée tremble, elle s\'élève dans le ciel] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « tremble » et « s\'élève », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-esp-202', 2, T, 'Comment est construite la phrase [Les astronautes sortent de la station et ils réparent l\'antenne] ?', COO, sauf(ST, COO), 'Deux verbes conjugués reliés par « et », une conjonction de coordination : les deux propositions sont coordonnées.'),
    P('g9-esp-203', 2, T, 'Comment est construite la phrase [Nous verrons la comète quand le ciel sera noir] ?', SUB, sauf(ST, SUB), '« quand » introduit la proposition « quand le ciel sera noir », qui dépend de l\'autre : c\'est une subordonnée.'),
    P('g9-esp-204', 2, T, 'Comment est construite la phrase [Le directeur de l\'observatoire explique les constellations aux visiteurs] ?', UNE, sauf(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « explique » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-esp-205', 2, T, 'Comment est construite la phrase [La Lune est pleine ; elle éclaire tout le jardin] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « est » et « éclaire », séparés par un point-virgule sans mot de liaison : elles sont juxtaposées.'),
    P('g9-esp-206', 2, T, 'Comment est construite la phrase [Je prends mes jumelles, car Vénus brille très fort ce soir] ?', COO, sauf(ST, COO), '« car » fait partie de « Mais où est donc Ornicar ? » : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-esp-207', 2, T, 'Comment est construite la phrase [Les enfants applaudissent parce que la fusée décolle] ?', SUB, sauf(ST, SUB), '« parce que » introduit « parce que la fusée décolle », qui dépend de « Les enfants applaudissent » : c\'est une subordonnée.'),
    P('g9-esp-208', 2, T, 'Comment est construite la phrase [Le savant pense que cette étoile est très ancienne] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués, « pense » et « est ». « que » introduit la seconde proposition, qui dépend de la première : subordonnée.'),
    P('g9-esp-209', 2, T, 'Comment est construite la phrase [L\'équipage salue la Terre depuis le hublot de la station] ?', UNE, sauf(ST, UNE), 'Le seul verbe conjugué est « salue » : un verbe conjugué, donc une seule proposition.'),
    P('g9-esp-210', 2, T, 'Comment est construite la phrase [Le télescope est lourd, mais quatre élèves le portent sans peine] ?', COO, sauf(ST, COO), '« est » et « portent » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : propositions coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-esp-301', 3, T, 'Combien de propositions compte la phrase [Quand la nuit tombe, les étoiles apparaissent et les enfants sortent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « tombe », « apparaissent » et « sortent ». La phrase a donc trois propositions.'),
    P('g9-esp-302', 3, T, 'Dans « [Lorsque la fusée décolle], la terre tremble », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « la terre tremble ».'),
    P('g9-esp-303', 3, T, 'Dans « [Les astronautes sourient] parce que la mission est réussie », quelle est la nature de la proposition entre crochets ?', PPRI, sauf(NP, PPRI), 'Cette proposition commande la subordonnée « parce que la mission est réussie » : c\'est la proposition principale.'),
    P('g9-esp-304', 3, T, 'Dans « La comète passe ce soir et [nous la verrons depuis la colline] », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Elle est reliée par « et » et ne dépend d\'aucune autre proposition : c\'est une proposition indépendante, coordonnée à la première.'),
    P('g9-esp-305', 3, T, 'Dans « Nous sortirons le télescope [quand] la Lune se lèvera », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand la Lune se lèvera », qui dépend de l\'autre : c\'est une conjonction de subordination.'),
    P('g9-esp-306', 3, T, 'Dans « Léa reste éveillée, [car] elle attend les étoiles filantes », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« car » est dans « Mais où est donc Ornicar ? » : il relie deux propositions indépendantes. C\'est une conjonction de coordination.'),
    P('g9-esp-307', 3, T, 'Combien de propositions compte la phrase [Si le ciel reste clair, nous verrons Saturne et ses anneaux] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « reste » et « verrons ». Ici, « et » relie deux noms, « Saturne » et « ses anneaux », pas deux propositions.'),
    P('g9-esp-308', 3, T, 'Dans « [Le ciel s\'assombrit] et les premières étoiles apparaissent », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est une proposition indépendante.'),
    P('g9-esp-309', 3, T, 'Dans « Le guide nous explique [que la Lune tourne autour de la Terre] », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « explique » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-esp-310', 3, T, 'Combien de propositions compte la phrase [Les astronautes se réveillent, ils déjeunent, ils commencent leurs expériences] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués, séparés par des virgules : « se réveillent », « déjeunent », « commencent ». Donc trois propositions.'),
    // Palier 4 : pièges (infinitif, temps composé, virgules sans verbe, relative au milieu)
    P('g9-esp-401', 4, T, 'Combien de propositions compte la phrase [Les astronautes aiment regarder la Terre par le hublot] ?', 'une', sauf(NB, 'une'), '« regarder » est à l\'infinitif : il ne compte pas. Seul « aiment » est conjugué, donc une seule proposition.'),
    P('g9-esp-402', 4, T, 'Combien de propositions compte la phrase [La fusée a quitté la base ce matin] ?', 'une', sauf(NB, 'une'), '« a quitté » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-esp-403', 4, T, 'Combien de propositions compte la phrase [Ma cousine adore Mars, Vénus, Saturne et Jupiter] ?', 'une', sauf(NB, 'une'), 'Les virgules séparent des noms de planètes, pas des verbes. Seul « adore » est conjugué : une seule proposition.'),
    P('g9-esp-404', 4, T, 'Combien de propositions compte la phrase [L\'astronaute qui pilote la navette salue la foule] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « pilote » et « salue ». La proposition « qui pilote la navette » est glissée au milieu de l\'autre.'),
    P('g9-esp-405', 4, T, 'Comment est construite la phrase [Nous voulons voir la comète et photographier sa queue] ?', UNE, sauf(ST, UNE), '« voir » et « photographier » sont des infinitifs : ils ne comptent pas. Seul « voulons » est conjugué : une proposition.'),
    P('g9-esp-406', 4, T, 'Combien de propositions compte la phrase [Quand la station passe au-dessus de la maison, papa la montre et nous applaudissons] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « passe », « montre » et « applaudissons ». La phrase a trois propositions.'),
    P('g9-esp-407', 4, T, 'Comment est construite la phrase [Regarde, une étoile filante traverse le ciel] ?', JUX, sauf(ST, JUX), '« Regarde » est conjugué, à l\'impératif : il compte. Avec « traverse », cela fait deux propositions séparées par une virgule.'),
    P('g9-esp-408', 4, T, 'Dans « Le guide affirme [que] Vénus est la planète la plus chaude », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), 'Aucun nom ne se trouve juste avant « que » : il introduit la proposition « que Vénus est… ». C\'est une conjonction de subordination.'),
    P('g9-esp-409', 4, T, 'Combien de propositions compte la phrase [Le savant explique que la comète reviendra quand nous serons grands] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « explique », « reviendra » et « serons ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-esp-410', 4, T, 'Comment est construite la phrase [Le télescope que mon père a acheté est très puissant] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués : « a acheté » et « est ». « que mon père a acheté » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif et son antécédent tout proche
    R('g10-esp-101', 1, T, 'Quel est le pronom relatif dans la phrase [L\'astronaute qui répare l\'antenne sourit à la caméra] ?', 'qui', sauf(PR, 'qui'), '« qui » suit le nom « astronaute » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-esp-102', 1, T, 'Quel est le pronom relatif dans la phrase [La planète que je préfère a de beaux anneaux] ?', 'que', sauf(PR, 'que'), '« que » se trouve juste après le nom « planète » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-esp-103', 1, T, 'Quel est le pronom relatif dans la phrase [Voici l\'observatoire où travaille ma tante] ?', 'où', sauf(PR, 'où'), '« où » reprend le nom « observatoire » et dit le lieu : c\'est le pronom relatif. Il porte un accent, à la différence de « ou » (ou bien).'),
    R('g10-esp-104', 1, T, 'Quel est le pronom relatif dans la phrase [La comète dont tout le monde parle passera ce soir] ?', 'dont', sauf(PR, 'dont'), '« dont » reprend le nom « comète » : on parle de la comète. C\'est le pronom relatif de la phrase.'),
    R('g10-esp-105', 1, T, 'Quel est le pronom relatif dans la phrase [Nous saluons les astronautes qui reviennent de la station] ?', 'qui', sauf(PR, 'qui'), '« qui » est placé juste après le nom « astronautes » et le reprend : c\'est le pronom relatif.'),
    R('g10-esp-106', 1, T, 'Dans « Le télescope [que] nous utilisons appartient à l\'école », quel est l\'antécédent du pronom relatif ?', 'télescope', ['école', 'nous', 'utilisons'], 'Le nom placé juste avant « que » est « télescope » : nous utilisons le télescope. C\'est l\'antécédent.'),
    R('g10-esp-107', 1, T, 'Dans « Mon frère dessine une fusée [qui] traverse les nuages », quel est l\'antécédent du pronom relatif ?', 'fusée', ['frère', 'nuages', 'traverse'], 'Juste avant « qui », il y a le nom « fusée » : c\'est la fusée qui traverse les nuages. C\'est l\'antécédent.'),
    R('g10-esp-108', 1, T, 'Dans « J\'aime les étoiles [qui] brillent au-dessus de la mer », quel est l\'antécédent du pronom relatif ?', 'étoiles', ['mer', 'brillent', 'aime'], 'Le nom juste avant « qui » est « étoiles » : ce sont les étoiles qui brillent. C\'est l\'antécédent.'),
    R('g10-esp-109', 1, T, 'Dans « Nous visitons la salle [où] dorment les astronautes », quel est l\'antécédent du pronom relatif ?', 'salle', ['astronautes', 'dorment', 'nous'], 'Le nom juste avant « où » est « salle » : les astronautes dorment dans la salle. C\'est l\'antécédent.'),
    R('g10-esp-110', 1, T, 'Dans « Voici le robot [que] les ingénieurs ont construit », quel est l\'antécédent du pronom relatif ?', 'robot', ['ingénieurs', 'construit', 'voici'], 'Juste avant « que », on lit le nom « robot » : les ingénieurs ont construit le robot. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent précédé d'un adjectif
    R('g10-esp-201', 2, T, 'Quelle est la proposition relative dans la phrase [La fusée qui part demain est très haute] ?', 'qui part demain', ['la fusée', 'est très haute', 'la fusée est très haute'], 'La relative commence par le pronom « qui » et donne une précision sur « fusée » : « qui part demain ».'),
    R('g10-esp-202', 2, T, 'Quelle est la proposition relative dans la phrase [Les élèves admirent la maquette que Lucas a fabriquée] ?', 'que Lucas a fabriquée', ['les élèves admirent', 'la maquette', 'admirent la maquette'], 'Elle commence par « que » et précise le nom « maquette » : la relative est « que Lucas a fabriquée ».'),
    R('g10-esp-203', 2, T, 'Quelle est la proposition relative dans la phrase [Le savant dont je lis le livre étudie les comètes] ?', 'dont je lis le livre', ['le savant', 'étudie les comètes', 'le savant étudie les comètes'], 'Elle commence par « dont » et précise le nom « savant » : la relative est « dont je lis le livre ».'),
    R('g10-esp-204', 2, T, 'Quelle est la proposition relative dans la phrase [Nous visitons la ville où se trouve le grand observatoire] ?', 'où se trouve le grand observatoire', ['nous visitons la ville', 'nous visitons', 'la ville'], 'Elle commence par « où » et précise le nom « ville » : la relative est « où se trouve le grand observatoire ».'),
    R('g10-esp-205', 2, T, 'Dans « Elle observe une étoile lointaine [qui] scintille doucement », quel est l\'antécédent du pronom relatif ?', 'étoile', ['lointaine', 'elle', 'observe'], '« lointaine » est un adjectif : l\'antécédent est un nom. C\'est l\'étoile qui scintille, donc l\'antécédent est « étoile ».'),
    R('g10-esp-206', 2, T, 'Dans « Les astronautes goûtent les repas [que] la base leur envoie », quel est l\'antécédent du pronom relatif ?', 'repas', ['astronautes', 'base', 'goûtent'], 'Le nom juste avant « que » est « repas » : la base envoie les repas. C\'est l\'antécédent du pronom relatif.'),
    R('g10-esp-207', 2, T, 'Dans « La navette spatiale [dont] le moteur est neuf partira bientôt », quel est l\'antécédent du pronom relatif ?', 'navette', ['moteur', 'spatiale', 'bientôt'], '« spatiale » est un adjectif qui décrit la navette. L\'antécédent est le nom « navette » : le moteur de la navette est neuf.'),
    R('g10-esp-208', 2, T, 'Dans « Le planétarium [où] nous allons demain possède un écran géant », quel est l\'antécédent du pronom relatif ?', 'planétarium', ['écran', 'demain', 'nous'], 'Le nom juste avant « où » est « planétarium » : nous allons au planétarium. C\'est l\'antécédent.'),
    R('g10-esp-209', 2, T, 'Quelle est la proposition relative dans la phrase [Le robot que la classe programme ramasse des cailloux] ?', 'que la classe programme', ['le robot', 'ramasse des cailloux', 'le robot ramasse des cailloux'], 'Elle commence par « que » et précise le nom « robot » : la relative est « que la classe programme ».'),
    R('g10-esp-210', 2, T, 'Dans « Ma tante a un télescope puissant [qui] montre les cratères lunaires », quel est l\'antécédent du pronom relatif ?', 'télescope', ['puissant', 'cratères', 'tante'], '« puissant » est un adjectif. Le nom repris par « qui » est « télescope » : c\'est le télescope qui montre les cratères.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise
    R('g10-esp-301', 3, T, 'Si on supprime la relative de la phrase [La station qui tourne autour de la Terre accueille des astronautes], que reste-t-il ?', 'La station accueille des astronautes', ['La station tourne autour de la Terre', 'Qui tourne autour de la Terre', 'La station accueille'], 'On enlève « qui tourne autour de la Terre » et la phrase reste correcte : « La station accueille des astronautes ».'),
    R('g10-esp-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'La fusée que je vois est blanche.', ['Je vois que la fusée est blanche.', 'Je vois la fusée blanche.', 'La fusée est blanche et je la vois.'], 'Dans « La fusée que je vois », « que » suit le nom « fusée » et le reprend : c\'est un pronom relatif.'),
    R('g10-esp-303', 3, T, 'Dans « Le robot qui explore Mars envoie des photos », quel mot la relative [qui explore Mars] précise-t-elle ?', 'le nom robot', ['le verbe envoie', 'le nom photos', 'le verbe explore'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « robot ».'),
    R('g10-esp-304', 3, T, 'Si on supprime la relative de la phrase [Les enfants qui ont gagné le concours visiteront l\'observatoire], que reste-t-il ?', 'Les enfants visiteront l\'observatoire', ['Les enfants ont gagné le concours', 'Qui ont gagné le concours', 'Les enfants visiteront'], 'On retire « qui ont gagné le concours » : il reste « Les enfants visiteront l\'observatoire », une phrase correcte.'),
    R('g10-esp-305', 3, T, 'Dans « Le guide montre aux enfants une météorite [qui] vient de Mars », quel est l\'antécédent du pronom relatif ?', 'météorite', ['guide', 'enfants', 'vient'], 'Le nom juste avant « qui » est « météorite » : c\'est la météorite qui vient de Mars. C\'est l\'antécédent.'),
    R('g10-esp-306', 3, T, 'Quelle est la proposition relative dans la phrase [Quand la nuit tombe, nous cherchons l\'étoile que papa nous a montrée] ?', 'que papa nous a montrée', ['quand la nuit tombe', 'nous cherchons l\'étoile', 'nous cherchons'], '« quand la nuit tombe » est une subordonnée, mais pas une relative. La relative commence par « que » après « étoile ».'),
    R('g10-esp-307', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'La comète que le savant attend reviendra.', ['Le savant pense que la comète reviendra.', 'Le savant attend la comète.', 'La comète reviendra et le savant sera là.'], 'Dans cette phrase, « que » suit le nom « comète » et le reprend : c\'est un pronom relatif. Dans « pense que », aucun nom avant.'),
    R('g10-esp-308', 3, T, 'Dans « Les astronautes [qui] partent demain s\'entraînent beaucoup », quel est l\'antécédent du pronom relatif ?', 'astronautes', ['demain', 'partent', 'beaucoup'], 'Le nom juste avant « qui » est « astronautes » : ce sont eux qui partent demain. C\'est l\'antécédent.'),
    R('g10-esp-309', 3, T, 'Dans « Nous admirons le ciel [où] brillent des milliers d\'étoiles », quel est l\'antécédent du pronom relatif ?', 'ciel', ['étoiles', 'milliers', 'brillent'], 'Le nom juste avant « où » est « ciel » : les étoiles brillent dans le ciel. C\'est l\'antécédent.'),
    R('g10-esp-310', 3, T, 'Si on supprime la relative de la phrase [La lunette que grand-mère m\'a prêtée grossit beaucoup], que reste-t-il ?', 'La lunette grossit beaucoup', ['Grand-mère m\'a prêté la lunette', 'Que grand-mère m\'a prêtée', 'La lunette m\'a prêtée'], 'On retire « que grand-mère m\'a prêtée » : il reste « La lunette grossit beaucoup », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, antécédent repéré par l'accord, relative longue)
    R('g10-esp-401', 4, T, 'Dans « Le pilote annonce [que] la fusée est prête », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-esp-402', 4, T, 'Dans « La fusée [que] le pilote prépare est prête », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « fusée » et le reprend : le pilote prépare la fusée. C\'est un pronom relatif.'),
    R('g10-esp-403', 4, T, 'Dans « Les photos de la comète [que] tu as prises sont superbes », quel est l\'antécédent du pronom relatif ?', 'photos', ['comète', 'superbes', 'prises'], 'Piège : le nom juste avant est « comète », mais « prises » est au féminin pluriel. Tu as pris les photos : l\'antécédent est « photos ».'),
    R('g10-esp-404', 4, T, 'Dans « Je relis le livre sur les planètes [que] mamie m\'a offert », quel est l\'antécédent du pronom relatif ?', 'livre', ['planètes', 'mamie', 'offert'], 'Piège : « offert » est au masculin singulier, il ne va pas avec « planètes ». Mamie m\'a offert le livre : l\'antécédent est « livre ».'),
    R('g10-esp-405', 4, T, 'Dans « Les savants espèrent [que] la sonde trouvera de l\'eau », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a un verbe, « espèrent », et non un nom : « que » ne reprend rien. C\'est une conjonction de subordination.'),
    R('g10-esp-406', 4, T, 'Si on supprime la relative de la phrase [L\'astronaute que tu vois sur la photo s\'appelle Thomas], que reste-t-il ?', 'L\'astronaute s\'appelle Thomas', ['Tu vois l\'astronaute sur la photo', 'L\'astronaute que tu vois', 'Que tu vois sur la photo'], 'La relative va jusqu\'à « photo » : « que tu vois sur la photo ». Sans elle, il reste « L\'astronaute s\'appelle Thomas ».'),
    R('g10-esp-407', 4, T, 'Dans « Nous admirons une nébuleuse colorée [que] le télescope a photographiée », quel est l\'antécédent du pronom relatif ?', 'nébuleuse', ['colorée', 'télescope', 'photographiée'], '« colorée » est un adjectif : l\'antécédent est un nom. Le télescope a photographié la nébuleuse : l\'antécédent est « nébuleuse ».'),
    R('g10-esp-408', 4, T, 'Dans « La planète [où] vivent les humains est la troisième depuis le Soleil », quel est l\'antécédent du pronom relatif ?', 'planète', ['humains', 'vivent', 'troisième'], 'Le nom juste avant « où » est « planète » : les humains vivent sur cette planète. « humains » est après le pronom, il est le sujet.'),
    R('g10-esp-409', 4, T, 'Quelle est la proposition relative dans la phrase [La sonde que les savants ont lancée en 1977 voyage encore] ?', 'que les savants ont lancée en 1977', ['la sonde voyage encore', 'voyage encore', 'la sonde'], 'La relative va de « que » jusqu\'à « 1977 » : la date dit quand la sonde a été lancée. Il reste « La sonde voyage encore ».'),
    R('g10-esp-410', 4, T, 'Dans « Tu reconnais l\'étoile [que] maman montre du doigt ? », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), '« que » suit le nom « étoile » et le reprend : maman montre l\'étoile. C\'est un pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-esp-101', 1, T, 'Dans « La fusée monte [très] haut dans le ciel », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« très » ne change jamais et nuance le mot « haut » : elle monte haut, et même très haut. C\'est un adverbe.'),
    V('g11-esp-102', 1, T, 'Dans « Les astronautes travaillent [dans] la station spatiale », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« dans » introduit le groupe « la station spatiale » pour dire où ils travaillent : c\'est une préposition.'),
    V('g11-esp-103', 1, T, 'Dans « Saturne est belle, [mais] Jupiter est plus grosse », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« mais » est le premier mot de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-esp-104', 1, T, 'Dans « Nous sortirons [quand] la nuit sera noire », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand la nuit sera noire » : c\'est une conjonction de subordination.'),
    V('g11-esp-105', 1, T, 'Dans « Le robot avance [lentement] sur le sable rouge », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« lentement » ne change jamais et précise le verbe « avance » : il avance comment ? lentement. C\'est un adverbe.'),
    V('g11-esp-106', 1, T, 'Dans « Je regarde la Lune [avec] mes jumelles », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« avec » introduit le groupe « mes jumelles » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-esp-107', 1, T, 'Dans « Tu préfères observer Mars [ou] Vénus ce soir ? », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ou », sans accent, veut dire « ou bien » : il relie les deux noms « Mars » et « Vénus ». C\'est une conjonction de coordination.'),
    V('g11-esp-108', 1, T, 'Dans « Léa sourit [parce que] la fusée décolle enfin », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« parce que » introduit la proposition « parce que la fusée décolle enfin » : c\'est une conjonction de subordination.'),
    V('g11-esp-109', 1, T, 'Dans « Nous observons [souvent] le ciel depuis la colline », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« souvent » ne change jamais et précise le verbe « observons » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-esp-110', 1, T, 'Dans « L\'astronaute lit [et] dessine pendant son temps libre », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« et » relie les deux verbes « lit » et « dessine » : c\'est une conjonction de coordination, comme mais, ou, or, ni, car.'),
    // Palier 2
    V('g11-esp-201', 2, T, 'Dans « L\'astronaute part [pour] six mois dans la station », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pour » introduit le groupe « six mois » : c\'est une préposition. Elle ne relie pas deux propositions.'),
    V('g11-esp-202', 2, T, 'Dans « La comète apparaît [lorsque] le Soleil se couche », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque le Soleil se couche » : c\'est une conjonction de subordination.'),
    V('g11-esp-203', 2, T, 'Dans « Ce télescope est [trop] lourd pour moi », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« trop » ne change jamais et nuance l\'adjectif « lourd » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-esp-204', 2, T, 'Dans « Paul reste éveillé, [car] il guette les étoiles filantes », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« car » est le dernier mot de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-esp-205', 2, T, 'Dans « La navette atterrit [sans] bruit sur la piste », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« sans » introduit le mot « bruit » pour dire comment elle atterrit : c\'est une préposition.'),
    V('g11-esp-206', 2, T, 'Dans « [Si] le ciel est clair, nous verrons Mars », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Si » introduit la proposition « si le ciel est clair », qui dépend de l\'autre : c\'est une conjonction de subordination.'),
    V('g11-esp-207', 2, T, 'Dans « Les ingénieurs vérifient [toujours] les moteurs avant le départ », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« toujours » ne change jamais et précise le verbe « vérifient » : il dit quand. C\'est un adverbe de temps.'),
    V('g11-esp-208', 2, T, 'Dans « Je ne vois ni la Lune [ni] les étoiles ce soir », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ni » fait partie de « Mais où est donc Ornicar ? » : il relie « la Lune » et « les étoiles ». Conjonction de coordination.'),
    V('g11-esp-209', 2, T, 'Dans « Le petit robot avance [vers] le cratère », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« vers » introduit le groupe « le cratère » pour dire où va le robot : c\'est une préposition.'),
    V('g11-esp-210', 2, T, 'Dans « [Comme] le ciel est couvert, nous visitons le planétarium », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Comme » introduit la proposition « comme le ciel est couvert », qui donne la cause : c\'est une conjonction de subordination.'),
    // Palier 3
    V('g11-esp-301', 3, T, 'Dans « La fusée devait partir à midi, [or] le vent souffle trop fort », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« or » fait partie de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-esp-302', 3, T, 'Dans « Les astronautes vivent dans la station [depuis] trois mois », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« depuis » introduit le groupe « trois mois » pour dire depuis quand : c\'est une préposition.'),
    V('g11-esp-303', 3, T, 'Dans « [Puisque] tu aimes les planètes, voici un livre sur Saturne », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes les planètes » : c\'est une conjonction de subordination.'),
    V('g11-esp-304', 3, T, 'Dans « Le ciel s\'éclaircira [bientôt] au-dessus de l\'observatoire », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« bientôt » ne change jamais et précise le verbe « s\'éclaircira » : il dit quand. C\'est un adverbe.'),
    V('g11-esp-305', 3, T, 'Dans « Nous dînons [chez] mon oncle astronome avant d\'observer le ciel », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« chez » introduit le groupe « mon oncle astronome » : c\'est une préposition, qui ne change jamais.'),
    V('g11-esp-306', 3, T, 'Dans « Papa m\'a réveillé [pendant] la pluie d\'étoiles filantes », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pendant » introduit le groupe « la pluie d\'étoiles filantes » pour dire quand : c\'est une préposition.'),
    V('g11-esp-307', 3, T, 'Dans « Le guide parle [doucement] dans la coupole silencieuse », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« doucement » ne change jamais et précise le verbe « parle » : il parle comment ? doucement. C\'est un adverbe.'),
    V('g11-esp-308', 3, T, 'Dans « [Dès que] la fusée s\'allume, le sol se met à trembler », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« Dès que » introduit la proposition « dès que la fusée s\'allume » : c\'est une conjonction de subordination.'),
    V('g11-esp-309', 3, T, 'Dans « Le ciel est couvert, [mais] le planétarium reste ouvert », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« mais » relie deux propositions qui pourraient être deux phrases : c\'est une conjonction de coordination.'),
    V('g11-esp-310', 3, T, 'Dans « Les astronautes mangent [ensemble] dans la cuisine de la station », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« ensemble » ne change jamais et précise le verbe « mangent » : ils mangent comment ? ensemble. C\'est un adverbe.'),
    // Palier 4 : pièges (avant, après, si, pour, car ou parce que)
    V('g11-esp-401', 4, T, 'Dans « Nous mangerons un gâteau [avant] le lancement », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), 'Ici, « avant » est suivi du groupe « le lancement », qu\'il introduit : c\'est une préposition.'),
    V('g11-esp-402', 4, T, 'Dans « La fusée a décollé à midi ; le satellite était parti [avant] », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « était parti » : c\'est un adverbe.'),
    V('g11-esp-403', 4, T, 'Dans « La Terre est [si] belle vue de l\'espace », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « belle », comme « très » : c\'est un adverbe.'),
    V('g11-esp-404', 4, T, 'Dans « Les astronautes n\'ont [ni] froid ni faim dans la station », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ni » fait partie de « Mais où est donc Ornicar ? » : il relie « froid » et « faim ». C\'est une conjonction de coordination.'),
    V('g11-esp-405', 4, T, 'Dans « [Après] le lancement, toute l\'équipe fait la fête », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« Après » est suivi du groupe « le lancement », qu\'il introduit : c\'est une préposition, et non un adverbe.'),
    V('g11-esp-406', 4, T, 'Dans « Les astronautes s\'entraînent [pour] partir dans l\'espace », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« partir » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. Il introduit « partir » : préposition.'),
    V('g11-esp-407', 4, T, 'Dans « Je pense [que] la comète sera magnifique », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« que » introduit la proposition « que la comète sera magnifique » et suit un verbe : c\'est une conjonction de subordination.'),
    V('g11-esp-408', 4, T, 'Dans « L\'astronaute travaille [dehors] pendant six heures », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « travaille » en disant où. C\'est un adverbe de lieu.'),
    V('g11-esp-409', 4, T, 'Dans « Nous observons la Lune [pendant que] papa règle le télescope », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. C\'est une conjonction de subordination.'),
    V('g11-esp-410', 4, T, 'Dans « Le lancement est reporté, [car] des nuages couvrent la base », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » est dans « Mais où est donc Ornicar ? » : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-esp-101', 1, T, 'Dans « Une comète brillante traverse le ciel d\'hiver », quelle est la nature du mot [brillante] ?', 'adjectif', sauf(NAT, 'adjectif'), '« brillante » décrit le nom « comète » et s\'accorde avec lui : un astre brillant, une comète brillante. C\'est un adjectif.'),
    M.suj('g12-esp-102', 1, T, 'Dans « Chaque nuit, dans le ciel, clignote un petit satellite », quel est le sujet du verbe [clignote] ?', 'un petit satellite', ['chaque nuit', 'le ciel', 'dans le ciel'], 'On dit « C\'est un petit satellite qui clignote ». Le sujet est placé après le verbe, mais c\'est lui qui fait l\'action.'),
    M.typ('g12-esp-103', 1, T, 'Quel est le type de cette phrase : [Quelle planète est la plus proche du Soleil ?]', 'interrogative', sauf(TYP, 'interrogative'), 'La phrase pose une question et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-esp-104', 1, T, 'Dans « Mon cousin a une fusée en papier et il [la] lance », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], '« la » est collé au verbe « lance » et remplace « une fusée en papier » : c\'est un pronom.'),
    M.cod('g12-esp-105', 1, T, 'Dans « L\'ingénieur vérifie [les moteurs] avant le départ », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'L\'ingénieur vérifie quoi ? les moteurs. On peut dire « il les vérifie » : ce groupe est le COD du verbe.'),
    M.coi('g12-esp-106', 1, T, 'Dans « Les astronautes parlent [à leurs familles] chaque dimanche », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Ils parlent à qui ? à leurs familles. Le petit mot « à » est là, et on dit « ils leur parlent » : c\'est un COI.'),
    M.cc('g12-esp-107', 1, T, 'Dans « [Ce soir], nous observerons Jupiter et ses lunes », quelle est la fonction du groupe entre crochets ?', TEMPS, sauf(F7, TEMPS), 'Nous observerons quand ? ce soir. On peut le supprimer ou le déplacer : c\'est un complément circonstanciel de temps.'),
    M.att('g12-esp-108', 1, T, 'Dans « Le nouveau télescope de l\'observatoire est [immense] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après le verbe « est », le mot dit comment est le télescope : télescope = immense. C\'est un attribut du sujet.'),
    M.pro('g12-esp-109', 1, T, 'Combien de propositions compte la phrase [La fusée s\'allume et le décompte commence] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « s\'allume » et « commence » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-esp-110', 1, T, 'Dans « La navette se pose [doucement] sur la piste », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« doucement » ne change jamais et précise le verbe « se pose » : elle se pose comment ? doucement. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-esp-201', 2, T, 'Dans « Les élèves présentent [leur] maquette de la Lune », quelle est la nature du mot entre crochets ?', 'déterminant', ['pronom', 'nom', 'adverbe'], '« leur » est suivi du nom « maquette » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-esp-202', 2, T, 'Dans « Au-dessus de l\'école passe [la station spatiale] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, CC, ATT], 'On dit « C\'est la station spatiale qui passe ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-esp-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Les astronautes ne dorment jamais dans un vrai lit.]', 'déclarative négative', ['déclarative affirmative', 'interrogative négative', 'injonctive négative'], 'La phrase raconte un fait et finit par un point : déclarative. « ne… jamais » encadre le verbe : elle est négative.'),
    M.cod('g12-esp-204', 2, T, 'Dans « Le robot ramasse [des cailloux] sur le sol de Mars », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'Le robot ramasse quoi ? des cailloux. « Il les ramasse » marche, et on ne peut pas le déplacer : c\'est le COD.'),
    M.coi('g12-esp-205', 2, T, 'Dans « Ma sœur rêve [de la planète Mars] depuis toujours », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Elle rêve de quoi ? de la planète Mars. Le petit mot « de » relie le verbe à son complément : c\'est un COI.'),
    M.cc('g12-esp-206', 2, T, 'Dans « Les astronautes enfilent leur combinaison [avec soin] », quelle est la fonction du groupe entre crochets ?', MAN, sauf(F7, MAN), 'Ils l\'enfilent comment ? avec soin. On peut le supprimer : c\'est un complément circonstanciel de manière.'),
    M.att('g12-esp-207', 2, T, 'Dans « Après des années d\'efforts, la jeune femme est devenue [astronaute] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après « est devenue », le mot dit ce qu\'est la jeune femme : femme = astronaute. C\'est un attribut du sujet.'),
    M.rel('g12-esp-208', 2, T, 'Dans « Le satellite [que] nous suivons tourne très vite », quel est l\'antécédent du pronom relatif ?', 'satellite', ['nous', 'suivons', 'vite'], 'Le nom juste avant « que » est « satellite » : nous suivons le satellite. C\'est l\'antécédent.'),
    M.pro('g12-esp-209', 2, T, 'Comment est construite la phrase [La coupole s\'ouvre, le télescope se tourne vers Vénus] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « s\'ouvre » et « se tourne », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-esp-210', 2, T, 'Dans « Nous irons à l\'observatoire [si] le ciel est clair », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« si » introduit la proposition « si le ciel est clair », qui dépend de l\'autre : c\'est une conjonction de subordination.'),
    // Palier 3
    M.nat('g12-esp-301', 3, T, 'Dans « Le [dîner] des astronautes arrive dans un sachet », quelle est la nature du mot entre crochets ?', 'nom', sauf(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « dîner » est un nom, et non le verbe « dîner ».'),
    M.det('g12-esp-302', 3, T, 'Dans « Ces fusées sont rapides ; je [les] dessine souvent », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « dessine » et remplace « ces fusées ». C\'est un pronom.'),
    M.typ('g12-esp-303', 3, T, 'Quel est le type de cette phrase : [Quelle vue magnifique sur la Terre !]', 'exclamative', sauf(TYP, 'exclamative'), 'La phrase crie l\'émerveillement et finit par un point d\'exclamation, sans poser de question : elle est exclamative.'),
    M.cod('g12-esp-304', 3, T, 'Dans « Cette étoile, nous [la] voyons chaque soir », quelle est la fonction du mot entre crochets ?', COD, sauf(F5, COD), '« la » remplace « cette étoile » : nous voyons cette étoile, sans petit mot « à ». Un pronom le, la, les devant le verbe est souvent un COD.'),
    M.coi('g12-esp-305', 3, T, 'Dans « Le centre de contrôle appelle la navette, et la pilote [lui] répond », quelle est la fonction du mot entre crochets ?', COI, sauf(F6, COI), 'On répond à quelqu\'un : la pilote répond à qui ? au centre de contrôle. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-esp-306', 3, T, 'Dans « [À cause du vent], le lancement de la fusée est retardé », quelle est la fonction du groupe entre crochets ?', CAUSE, sauf(F7, CAUSE), 'Le lancement est retardé pourquoi ? à cause du vent. On peut le supprimer : c\'est un complément circonstanciel de cause.'),
    M.rel('g12-esp-307', 3, T, 'Quelle est la proposition relative dans la phrase [Les astronautes saluent la foule qui les acclame] ?', 'qui les acclame', ['les astronautes saluent', 'la foule', 'saluent la foule'], 'La relative commence par « qui » et précise le nom « foule » : c\'est « qui les acclame ».'),
    M.pro('g12-esp-308', 3, T, 'Combien de propositions compte la phrase [Quand la fusée décolle, le sol tremble et les vitres vibrent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « décolle », « tremble » et « vibrent ». La phrase a donc trois propositions.'),
    M.att('g12-esp-309', 3, T, 'Dans « Vue de la Lune, la Terre semble [toute petite] », quelle est la fonction du groupe entre crochets ?', ATT, [COD, SUJ, CC], 'Après « semble », le groupe dit comment paraît la Terre : Terre = toute petite. C\'est un attribut du sujet.'),
    M.inv('g12-esp-310', 3, T, 'Dans « Nous restons dehors [malgré] le froid de la nuit », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« malgré » introduit le groupe « le froid de la nuit » : c\'est une préposition, comme pour, sans ou avec.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-esp-401', 4, T, 'Dans « Les astronautes parlent [bas] pour ne pas réveiller leurs collègues », quelle est la nature du mot entre crochets ?', 'adverbe', sauf(NAT, 'adverbe'), 'Ici, « bas » précise le verbe « parlent » : ils parlent comment ? bas. Il ne décrit aucun nom et ne change pas : c\'est un adverbe.'),
    M.suj('g12-esp-402', 4, T, 'Dans « Voici la fusée que construisent [les ingénieurs] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, COI, CC], 'Ce sont les ingénieurs qui construisent : ce groupe est le sujet de « construisent », placé après lui. « que » est le COD.'),
    M.typ('g12-esp-403', 4, T, 'Quel est le type de cette phrase : [Ne touchez pas au tableau de bord !]', 'injonctive', sauf(TYP, 'injonctive'), 'Le point d\'exclamation trompe : « touchez » est à l\'impératif et donne un ordre. La phrase est injonctive, à la forme négative.'),
    M.cod('g12-esp-404', 4, T, 'Dans « L\'astronaute dort [huit heures] chaque nuit », quelle est la fonction du groupe entre crochets ?', CC, sauf(F5, CC), 'Il dort combien de temps ? huit heures. Ce n\'est pas « quoi ? » : ce groupe est un complément circonstanciel, pas un COD.'),
    M.coi('g12-esp-405', 4, T, 'Dans « Le commandant [le] félicite pour sa sortie dans l\'espace », quelle est la fonction du mot entre crochets ?', COD, sauf(F6, COD), 'Piège : « le » n\'est pas « lui ». Le commandant félicite qui ? le, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-esp-406', 4, T, 'Dans « Ce matin, l\'astronaute rencontre [une jeune scientifique] », quelle est la fonction du groupe entre crochets ?', COD, [ATT, SUJ, CC], '« rencontre » n\'est pas un verbe comme être ou sembler : l\'astronaute n\'est pas la scientifique. Il rencontre qui ? C\'est un COD.'),
    M.rel('g12-esp-407', 4, T, 'Dans « Les antennes de la station [qui] ont été réparées fonctionnent », quel est l\'antécédent du pronom relatif ?', 'antennes', ['station', 'fonctionnent', 'réparées'], 'Piège : « ont été réparées » est au pluriel, il ne va pas avec « station ». Ce sont les antennes qui ont été réparées.'),
    M.pro('g12-esp-408', 4, T, 'Combien de propositions compte la phrase [Les astronautes espèrent revoir bientôt leurs familles] ?', 'une', sauf(NB, 'une'), '« revoir » est un infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc la phrase a une seule proposition.'),
    M.inv('g12-esp-409', 4, T, 'Dans « Nous partons vers la colline [sans] attendre la nuit », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« attendre » est un infinitif : « sans » ne lance pas de proposition. Il introduit le groupe « attendre la nuit » : préposition.'),
    M.rel('g12-esp-410', 4, T, 'Dans « La maîtresse explique [que] les étoiles sont des soleils lointains », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a le verbe « explique », pas un nom : « que » ne reprend rien. C\'est une conjonction de subordination.')
  ]);
})();
