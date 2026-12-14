/** Thème histoire : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'histoire';
  const P = LettresBank.choice('gram-9', 'gram-propositions');
  const R = LettresBank.choice('gram-10', 'gram-relatives');
  const V = LettresBank.choice('gram-11', 'gram-invariables');

  // Terre 12 : les onze cartes de la route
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
  const COMBIEN = 'Combien de propositions compte la phrase ';
  const CONSTR = 'Comment est construite la phrase ';
  const NPROP = 'quelle est la nature de la proposition entre crochets ?';

  // Mots invariables
  const ADV = 'adverbe';
  const PREP = 'préposition';
  const CCOO = 'conjonction de coordination';
  const CSUB = 'conjonction de subordination';
  const INV = [ADV, PREP, CCOO, CSUB];
  const PR = ['qui', 'que', 'dont', 'où'];
  const QUE = [CSUB, 'pronom relatif', PREP, CCOO];
  const NMOT = 'quelle est la nature du mot entre crochets ?';
  const NGRP = 'quelle est la nature du groupe entre crochets ?';
  const ANT = 'quel est l\'antécédent du pronom relatif ?';
  const QREL = 'Quelle est la proposition relative dans la phrase ';

  // Fonctions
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
  const TYP = ['déclarative', 'interrogative', 'impérative', 'exclamative'];
  const NAT = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const DP = ['déterminant', 'pronom', 'nom', 'adverbe'];
  const FGRP = 'quelle est la fonction du groupe entre crochets ?';
  const FMOT = 'quelle est la fonction du mot entre crochets ?';

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-his-101', 1, T, COMBIEN + '[Les Gaulois cultivent le blé et les forgerons travaillent le fer] ?', 'deux', sauf(NB, 'deux'), 'On trouve deux verbes conjugués, « cultivent » et « travaillent » : la phrase compte deux propositions.'),
    P('g9-his-102', 1, T, COMBIEN + '[Le peintre de Lascaux décore les parois de la grotte avec des couleurs] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « décore » : la phrase n\'a qu\'une proposition, même si elle est longue.'),
    P('g9-his-103', 1, T, COMBIEN + '[Le potier chinois façonne, le peintre décore, le four cuit la porcelaine] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « façonne », « décore » et « cuit ». Cela fait trois propositions.'),
    P('g9-his-104', 1, T, COMBIEN + '[Avec sa plume d\'oie, le moine copie un vieux livre] ?', 'une', sauf(NB, 'une'), 'Le seul verbe conjugué est « copie ». « Avec sa plume d\'oie » est un complément, pas une proposition.'),
    P('g9-his-105', 1, T, COMBIEN + '[Les frères Montgolfier allument le feu et le ballon s\'élève] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « allument » et « s\'élève » : deux propositions, reliées par « et ».'),
    P('g9-his-106', 1, T, COMBIEN + '[Le train siffle ; les voyageurs montent] ?', 'deux', sauf(NB, 'deux'), 'Il y a un verbe conjugué de chaque côté du point-virgule, « siffle » et « montent » : deux propositions.'),
    P('g9-his-107', 1, T, COMBIEN + '[Depuis le Moyen Âge, les pèlerins admirent la cathédrale de Chartres] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « admirent » : une seule proposition. « Depuis le Moyen Âge » est un complément.'),
    P('g9-his-108', 1, T, COMBIEN + '[Le jongleur danse, le ménestrel chante, la dame sourit, le seigneur applaudit] ?', 'quatre', sauf(NB, 'quatre'), 'Compte les verbes conjugués : danse, chante, sourit, applaudit. Quatre verbes, donc quatre propositions.'),
    P('g9-his-109', 1, T, COMBIEN + '[Gutenberg imprime des Bibles, mais les moines copient encore des livres] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « imprime » et « copient » : deux propositions reliées par « mais ».'),
    P('g9-his-110', 1, T, COMBIEN + '[Le Nôtre dessine, les jardiniers plantent, l\'eau jaillit et le roi admire] ?', 'quatre', sauf(NB, 'quatre'), 'Quatre verbes conjugués : dessine, plantent, jaillit, admire. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-his-201', 2, T, CONSTR + '[La montgolfière monte, la foule applaudit] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « monte » et « applaudit », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-his-202', 2, T, CONSTR + '[Les frères Lumière filment des ouvriers et ils montrent le film au public] ?', COO, sauf(ST, COO), 'Deux verbes conjugués, « filment » et « montrent », reliés par « et », une conjonction de coordination : propositions coordonnées.'),
    P('g9-his-203', 2, T, CONSTR + '[Les promeneurs s\'émerveillent quand la tour Eiffel s\'illumine] ?', SUB, sauf(ST, SUB), '« quand » introduit « quand la tour Eiffel s\'illumine », qui dépend de l\'autre proposition : c\'est une subordonnée.'),
    P('g9-his-204', 2, T, CONSTR + '[Le pont du Gard portait l\'eau des sources jusqu\'à la ville de Nîmes] ?', UNE, sauf(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « portait » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-his-205', 2, T, CONSTR + '[Marie Curie travaille sans relâche ; elle reçoit deux prix Nobel] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « travaille » et « reçoit », séparés par un point-virgule sans mot de liaison : elles sont juxtaposées.'),
    P('g9-his-206', 2, T, CONSTR + '[Les marins chinois retrouvent leur route, car ils possèdent une boussole] ?', COO, sauf(ST, COO), '« car » fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-his-207', 2, T, CONSTR + '[Le petit copiste sourit parce que son enluminure est terminée] ?', SUB, sauf(ST, SUB), '« parce que » introduit « parce que son enluminure est terminée », qui dépend de « Le petit copiste sourit » : c\'est une subordonnée.'),
    P('g9-his-208', 2, T, CONSTR + '[Les savants décident que le mètre servira de mesure dans tout le pays] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués, « décident » et « servira ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-his-209', 2, T, CONSTR + '[La grande jonque des marchands chinois traverse la mer de Chine] ?', UNE, sauf(ST, UNE), 'Le seul verbe conjugué est « traverse » : un verbe conjugué, donc une seule proposition.'),
    P('g9-his-210', 2, T, CONSTR + '[Les Vikings aiment la mer, mais ils cultivent aussi la terre] ?', COO, sauf(ST, COO), '« aiment » et « cultivent » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : propositions coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-his-301', 3, T, COMBIEN + '[Quand le roi arrive dans les jardins, les trompettes sonnent et les fontaines jaillissent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « arrive », « sonnent » et « jaillissent ». La phrase a donc trois propositions.'),
    P('g9-his-302', 3, T, 'Dans « [Lorsque Blériot atterrit à Douvres], son exploit fait le tour du monde », ' + NPROP, PSUB, sauf(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « son exploit fait le tour du monde ».'),
    P('g9-his-303', 3, T, 'Dans « [Les aveugles remercient Louis Braille] parce que son alphabet leur permet de lire », ' + NPROP, PPRI, sauf(NP, PPRI), 'Cette proposition commande la subordonnée « parce que son alphabet leur permet de lire » : c\'est la proposition principale.'),
    P('g9-his-304', 3, T, 'Dans « Léonard de Vinci présente ses inventions et [François Ier l\'écoute avec admiration] », ' + NPROP, PIND, sauf(NP, PIND), 'Elle est reliée par « et » et ne dépend d\'aucune autre : c\'est une proposition indépendante, coordonnée à la première.'),
    P('g9-his-305', 3, T, 'Dans « Les spectateurs rient [dès que] Molière entre en scène », ' + NGRP, CSUB, sauf(INV, CSUB), '« dès que » introduit la proposition « dès que Molière entre en scène », qui dépend de l\'autre : conjonction de subordination.'),
    P('g9-his-306', 3, T, 'Dans « Les écoliers sont fiers, [car] ils savent enfin écrire leur nom », ' + NMOT, CCOO, sauf(INV, CCOO), '« car » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions indépendantes. C\'est une conjonction de coordination.'),
    P('g9-his-307', 3, T, COMBIEN + '[Si le vent reste calme, Pilâtre de Rozier et le marquis d\'Arlandes voleront au-dessus de Paris] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « reste » et « voleront ». Ici, « et » relie deux noms, « Pilâtre de Rozier » et « le marquis d\'Arlandes ».'),
    P('g9-his-308', 3, T, 'Dans « [Le moulin tourne] et le meunier prépare la farine », ' + NPROP, PIND, sauf(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est une proposition indépendante.'),
    P('g9-his-309', 3, T, 'Dans « Les astronomes mayas savaient [que l\'année comptait environ 365 jours] », ' + NPROP, PSUB, sauf(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « savaient » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-his-310', 3, T, COMBIEN + '[Les tailleurs façonnent les pierres, les vitraux colorent la lumière et la cathédrale grandit] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « façonnent », « colorent » et « grandit ». Une virgule puis « et » séparent les trois propositions.'),
    // Palier 4 : pièges (infinitif, temps composé, virgules sans verbe, relative au milieu)
    P('g9-his-401', 4, T, COMBIEN + '[À l\'école de Jules Ferry, les élèves apprennent à lire et à compter] ?', 'une', sauf(NB, 'une'), '« lire » et « compter » sont à l\'infinitif : ils ne comptent pas. Seul « apprennent » est conjugué, donc une proposition.'),
    P('g9-his-402', 4, T, COMBIEN + '[Les frères Montgolfier ont fabriqué un ballon de toile et de papier] ?', 'une', sauf(NB, 'une'), '« ont fabriqué » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-his-403', 4, T, COMBIEN + '[À la foire de Troyes, les marchands vendent du drap, des épices, de la soie et du vin] ?', 'une', sauf(NB, 'une'), 'Les virgules séparent des noms, pas des verbes. Seul « vendent » est conjugué : la phrase a une seule proposition.'),
    P('g9-his-404', 4, T, COMBIEN + '[Le train qui relie Paris à Saint-Germain transporte ses premiers voyageurs] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « relie » et « transporte ». La proposition « qui relie Paris à Saint-Germain » est glissée au milieu de l\'autre.'),
    P('g9-his-405', 4, T, CONSTR + '[Pasteur veut comprendre les microbes et protéger les enfants] ?', UNE, sauf(ST, UNE), '« comprendre » et « protéger » sont des infinitifs : ils ne comptent pas. Seul « veut » est conjugué : une seule proposition.'),
    P('g9-his-406', 4, T, COMBIEN + '[Quand le moine a terminé son livre, l\'abbé vient l\'admirer et les novices applaudissent] ?', 'trois', sauf(NB, 'trois'), '« a terminé » compte pour un seul verbe (passé composé) et « admirer » est un infinitif. Restent « a terminé », « vient », « applaudissent » : trois.'),
    P('g9-his-407', 4, T, CONSTR + '[Regarde, la tour Eiffel scintille dans la nuit] ?', JUX, sauf(ST, JUX), '« Regarde » est conjugué, à l\'impératif : il compte. Avec « scintille », cela fait deux propositions séparées par une virgule.'),
    P('g9-his-408', 4, T, 'Dans « Les Incas croyaient [que] leur empereur descendait du Soleil », ' + NMOT, CSUB, sauf(INV, CSUB), '« que » ne reprend aucun nom : il n\'a pas d\'antécédent. Il introduit « que leur empereur descendait du Soleil », qui complète « croyaient ». C\'est une conjonction de subordination.'),
    P('g9-his-409', 4, T, COMBIEN + '[Le guide explique que Louis XIV dînait devant ses courtisans quand il était à Versailles] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « explique », « dînait » et « était ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-his-410', 4, T, CONSTR + '[Le vitrail que l\'artisan assemble scintille comme un trésor] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués : « assemble » et « scintille ». « que l\'artisan assemble » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif et son antécédent tout proche
    R('g10-his-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le château qui domine la Loire s\'appelle Amboise] ?', 'qui', sauf(PR, 'qui'), '« qui » suit le nom « château » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-his-102', 1, T, 'Quel est le pronom relatif dans la phrase [La troupe que suit Sigognac joue dans toute la France] ?', 'que', sauf(PR, 'que'), '« que » vient juste après le nom « troupe » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-his-103', 1, T, 'Quel est le pronom relatif dans la phrase [Versailles est le palais où vit la cour de Louis XIV] ?', 'où', sauf(PR, 'où'), '« où » reprend le nom « palais » et indique le lieu : c\'est le pronom relatif. Il porte un accent, pour ne pas le confondre avec « ou » (ou bien).'),
    R('g10-his-104', 1, T, 'Quel est le pronom relatif dans la phrase [L\'invention dont Niépce est fier s\'appelle la photographie] ?', 'dont', sauf(PR, 'dont'), '« dont » reprend le nom « invention » : Niépce est fier de cette invention. C\'est le pronom relatif de la phrase.'),
    R('g10-his-105', 1, T, 'Quel est le pronom relatif dans la phrase [Les voyageurs admirent la Grande Muraille qui serpente sur les montagnes] ?', 'qui', sauf(PR, 'qui'), '« qui » est placé juste après le nom « Grande Muraille » et le reprend : c\'est la muraille qui serpente sur les montagnes.'),
    R('g10-his-106', 1, T, 'Dans « Le vitrail [que] le maître a posé éclaire la nef », ' + ANT, 'vitrail', ['maître', 'nef', 'posé'], 'Le nom placé juste avant « que » est « vitrail » : le maître a posé le vitrail. C\'est l\'antécédent.'),
    R('g10-his-107', 1, T, 'Dans « Charlemagne encourage les écoles [qui] accueillent les enfants », ' + ANT, 'écoles', ['encourage', 'enfants', 'accueillent'], 'Juste avant « qui », il y a le nom « écoles » : ce sont les écoles qui accueillent les enfants. C\'est l\'antécédent.'),
    R('g10-his-108', 1, T, 'Dans « Les Japonais écrivent des poèmes [qui] tiennent en trois vers », ' + ANT, 'poèmes', ['écrivent', 'vers', 'tiennent'], 'Le nom juste avant « qui » est « poèmes » : ce sont les poèmes, les haïkus, qui tiennent en trois vers. C\'est l\'antécédent.'),
    R('g10-his-109', 1, T, 'Dans « Voici la grotte [où] les hommes préhistoriques ont peint des chevaux », ' + ANT, 'grotte', ['hommes', 'chevaux', 'voici'], 'Le nom juste avant « où » est « grotte » : les hommes ont peint des chevaux dans la grotte. C\'est l\'antécédent.'),
    R('g10-his-110', 1, T, 'Dans « Molière écrit une comédie [que] toute la cour applaudit », ' + ANT, 'comédie', ['écrit', 'cour', 'applaudit'], 'Juste avant « que », on lit le nom « comédie » : la cour applaudit la comédie. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent suivi d'un adjectif
    R('g10-his-201', 2, T, QREL + '[Le canal qui relie Toulouse à la Méditerranée s\'appelle le canal du Midi] ?', 'qui relie Toulouse à la Méditerranée', ['le canal', 's\'appelle le canal du Midi', 'le canal s\'appelle le canal du Midi'], 'La relative commence par le pronom « qui » et donne une précision sur « canal » : « qui relie Toulouse à la Méditerranée ».'),
    R('g10-his-202', 2, T, QREL + '[Les élèves recopient la dictée que le maître écrit au tableau] ?', 'que le maître écrit au tableau', ['les élèves recopient la dictée', 'la dictée', 'recopient la dictée'], 'Elle commence par « que » et précise le nom « dictée » : la relative est « que le maître écrit au tableau ».'),
    R('g10-his-203', 2, T, QREL + '[Le savant dont les vaccins protègent les enfants s\'appelle Louis Pasteur] ?', 'dont les vaccins protègent les enfants', ['le savant', 's\'appelle Louis Pasteur', 'le savant s\'appelle Louis Pasteur'], 'Elle commence par « dont » et précise le nom « savant » : la relative est « dont les vaccins protègent les enfants ».'),
    R('g10-his-204', 2, T, QREL + '[Les randonneurs atteignent la montagne où se cache le Machu Picchu] ?', 'où se cache le Machu Picchu', ['les randonneurs atteignent la montagne', 'les randonneurs atteignent', 'la montagne'], 'Elle commence par « où » et précise le nom « montagne » : la relative est « où se cache le Machu Picchu ».'),
    R('g10-his-205', 2, T, 'Dans « Bartholdi sculpte une statue géante [qui] éclaire le monde », ' + ANT, 'statue', ['géante', 'sculpte', 'monde'], '« géante » est un adjectif : l\'antécédent est un nom. C\'est la statue qui éclaire le monde, donc l\'antécédent est « statue ».'),
    R('g10-his-206', 2, T, 'Dans « Les Vikings construisent des bateaux légers [que] les vagues portent loin », ' + ANT, 'bateaux', ['légers', 'vagues', 'construisent'], '« légers » est un adjectif qui décrit les bateaux. Les vagues portent les bateaux : l\'antécédent est le nom « bateaux ».'),
    R('g10-his-207', 2, T, 'Dans « Le moine patient [dont] l\'enluminure brille s\'appelle frère Jean », ' + ANT, 'moine', ['patient', 'enluminure', 'brille'], '« patient » est un adjectif. L\'antécédent est le nom « moine » : l\'enluminure du moine brille.'),
    R('g10-his-208', 2, T, 'Dans « Le marché animé [où] se rencontrent les marchands se tient à Troyes », ' + ANT, 'marché', ['animé', 'marchands', 'tient'], '« animé » est un adjectif. Les marchands se rencontrent au marché : l\'antécédent est le nom « marché ».'),
    R('g10-his-209', 2, T, QREL + '[Le savant qui invente la pile électrique s\'appelle Volta] ?', 'qui invente la pile électrique', ['le savant', 's\'appelle Volta', 'le savant s\'appelle Volta'], 'Elle commence par « qui » et précise le nom « savant » : la relative est « qui invente la pile électrique ».'),
    R('g10-his-210', 2, T, 'Dans « Gutenberg utilise une presse solide [que] ses ouvriers actionnent », ' + ANT, 'presse', ['solide', 'ouvriers', 'utilise'], '« solide » est un adjectif. Le nom repris par « que » est « presse » : les ouvriers actionnent la presse.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise
    R('g10-his-301', 3, T, 'Si on supprime la relative de la phrase [La montgolfière qui emporte un mouton monte dans le ciel de Versailles], que reste-t-il ?', 'La montgolfière monte dans le ciel de Versailles', ['La montgolfière emporte un mouton', 'Qui emporte un mouton', 'La montgolfière qui emporte un mouton monte'], 'On enlève « qui emporte un mouton » et la phrase reste correcte : « La montgolfière monte dans le ciel de Versailles ».'),
    R('g10-his-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le carnet que tient Léonard est plein de dessins.', ['Léonard dit que son carnet est plein de dessins.', 'Léonard tient un carnet plein de dessins.', 'Le carnet est plein de dessins et Léonard le tient.'], 'Dans « Le carnet que tient Léonard », « que » suit le nom « carnet » et le reprend : c\'est un pronom relatif.'),
    R('g10-his-303', 3, T, 'Dans « La boussole qui guide les marins vient de Chine », quel mot la relative [qui guide les marins] précise-t-elle ?', 'le nom boussole', ['le nom marins', 'le verbe guide', 'le nom Chine'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « boussole ».'),
    R('g10-his-304', 3, T, 'Si on supprime la relative de la phrase [Les verriers qui travaillent à Chartres fabriquent des vitraux bleus], que reste-t-il ?', 'Les verriers fabriquent des vitraux bleus', ['Les verriers travaillent à Chartres', 'Qui travaillent à Chartres', 'Les verriers fabriquent'], 'On retire « qui travaillent à Chartres » : il reste « Les verriers fabriquent des vitraux bleus », une phrase correcte.'),
    R('g10-his-305', 3, T, 'Dans « Les marchands apportent des sacs de poivre [qui] seront vendus à la foire », ' + ANT, 'sacs', ['poivre', 'marchands', 'foire'], 'Le nom juste avant « qui » est « poivre », mais « seront vendus » est au pluriel : ce sont les sacs qui seront vendus. L\'antécédent est « sacs ».'),
    R('g10-his-306', 3, T, QREL + '[Quand l\'exposition ouvre, les visiteurs montent dans la tour que Gustave Eiffel a construite] ?', 'que Gustave Eiffel a construite', ['quand l\'exposition ouvre', 'les visiteurs montent dans la tour', 'les visiteurs montent'], '« quand l\'exposition ouvre » est une subordonnée, mais pas une relative. La relative commence par « que » après « tour ».'),
    R('g10-his-307', 3, T, 'Laquelle de ces phrases contient une proposition [relative] ?', 'Le livre que Gutenberg imprime est une Bible.', ['Gutenberg sait que ce livre est une Bible.', 'Gutenberg imprime une Bible.', 'Le livre est une Bible et Gutenberg l\'imprime.'], 'Dans cette phrase, « que » suit le nom « livre » et le reprend : pronom relatif. Dans « sait que », « que » ne reprend aucun nom : c\'est une conjonction.'),
    R('g10-his-308', 3, T, 'Dans « Les tailleurs du chantier [qui] sculptent la façade connaissent leur métier », ' + ANT, 'tailleurs', ['chantier', 'façade', 'métier'], '« chantier » est collé à « qui », mais ce sont les tailleurs de pierre qui sculptent la façade (« sculptent » est au pluriel). L\'antécédent est « tailleurs ».'),
    R('g10-his-309', 3, T, 'Dans « Charlemagne visite les écoles [où], chaque matin, étudient les jeunes clercs », ' + ANT, 'écoles', ['clercs', 'matin', 'visite'], 'Les clercs, sujet inversé, étudient dans les écoles : « où » reprend le nom « écoles », placé juste avant lui. C\'est l\'antécédent.'),
    R('g10-his-310', 3, T, 'Si on supprime la relative de la phrase [La lunette que Galilée tourne vers le ciel montre les lunes de Jupiter], que reste-t-il ?', 'La lunette montre les lunes de Jupiter', ['Galilée tourne la lunette vers le ciel', 'Que Galilée tourne vers le ciel', 'La lunette tourne vers le ciel'], 'On retire « que Galilée tourne vers le ciel » : il reste « La lunette montre les lunes de Jupiter », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, qui interrogatif, antécédent repéré par l'accord)
    R('g10-his-401', 4, T, 'Dans « Le crieur annonce [que] la foire de Champagne commence », ' + NMOT, CSUB, sauf(QUE, CSUB), '« que » ne reprend aucun nom : il n\'a pas d\'antécédent et introduit ce que le crieur annonce. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-his-402', 4, T, 'Dans « La lettre [que] Louis Braille écrit en points réjouit son ami », ' + NMOT, 'pronom relatif', sauf(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « lettre » et le reprend : Louis Braille écrit la lettre. C\'est un pronom relatif.'),
    R('g10-his-403', 4, T, 'Dans « Les voiles du bateau [que] les Vikings ont cousues sont colorées », ' + ANT, 'voiles', ['bateau', 'cousues', 'colorées'], 'Piège : le nom juste avant est « bateau », mais « cousues » est au féminin pluriel. Les Vikings ont cousu les voiles.'),
    R('g10-his-404', 4, T, 'Dans « J\'admire le plan de la cathédrale [que] l\'architecte a tracé », ' + ANT, 'plan', ['cathédrale', 'architecte', 'tracé'], 'Piège : « tracé » est au masculin singulier, il ne va pas avec « cathédrale ». L\'architecte a tracé le plan.'),
    R('g10-his-405', 4, T, 'Dans « Les marins de Bougainville espèrent [que] la côte est proche », ' + NMOT, CSUB, sauf(QUE, CSUB), '« que » ne reprend aucun nom : il n\'a pas d\'antécédent et introduit ce que les marins espèrent, après le verbe « espèrent ». Conjonction de subordination.'),
    R('g10-his-406', 4, T, 'Si on supprime la relative de la phrase [Le roi que tu vois sur cette pièce de monnaie s\'appelle Louis XIV], que reste-t-il ?', 'Le roi s\'appelle Louis XIV', ['Tu vois le roi sur cette pièce de monnaie', 'Le roi que tu vois', 'Que tu vois sur cette pièce de monnaie'], 'La relative va jusqu\'à « monnaie » : « que tu vois sur cette pièce de monnaie ». Sans elle, il reste « Le roi s\'appelle Louis XIV ».'),
    R('g10-his-407', 4, T, 'Dans quelle phrase le mot « qui » est-il un [pronom relatif] ?', 'Voici la savante qui étudie le radium.', ['Qui étudie le radium ?', 'À qui Marie Curie écrit-elle ?', 'Qui est Marie Curie ?'], 'Dans « la savante qui étudie », « qui » suit le nom « savante » et le reprend. Ailleurs, il sert à poser une question.'),
    R('g10-his-408', 4, T, 'Dans « La ville [où] vécut le sage Confucius attire de nombreux visiteurs », ' + ANT, 'ville', ['vécut', 'visiteurs', 'sage'], 'Le nom juste avant « où » est « ville » : Confucius vécut dans cette ville. Placé après le verbe, « le sage Confucius » est le sujet.'),
    R('g10-his-409', 4, T, QREL + '[La photographie que Niépce a prise depuis sa fenêtre existe encore] ?', 'que Niépce a prise depuis sa fenêtre', ['la photographie existe encore', 'existe encore', 'la photographie'], 'La relative va de « que » jusqu\'à « fenêtre », qui dit d\'où elle est prise. Il reste « La photographie existe encore ».'),
    R('g10-his-410', 4, T, 'Dans « Connais-tu le roi [que] les jardins de Versailles enchantaient ? », ' + NMOT, 'pronom relatif', sauf(QUE, 'pronom relatif'), '« que » suit le nom « roi » et le reprend : les jardins enchantaient le roi. Pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-his-101', 1, T, 'Dans « Le Concorde vole [très] haut dans le ciel », ' + NMOT, ADV, sauf(INV, ADV), '« très » ne change jamais et nuance le mot « haut » : il vole haut, et même très haut. C\'est un adverbe.'),
    V('g11-his-102', 1, T, 'Dans « Le corbeau de La Fontaine se pose [sur] une branche », ' + NMOT, PREP, sauf(INV, PREP), '« sur » introduit le groupe « une branche » pour dire où il se pose : c\'est une préposition.'),
    V('g11-his-103', 1, T, 'Dans « La grotte est sombre, [mais] les peintures brillent sous la lampe », ' + NMOT, CCOO, sauf(INV, CCOO), '« mais » est le premier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-his-104', 1, T, 'Dans « Les Japonais pique-niquent [quand] les cerisiers fleurissent », ' + NMOT, CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand les cerisiers fleurissent » : c\'est une conjonction de subordination.'),
    V('g11-his-105', 1, T, 'Dans « Le petit copiste trace [lentement] chaque lettre », ' + NMOT, ADV, sauf(INV, ADV), '« lentement » ne change jamais et précise le verbe « trace » : il trace comment ? lentement. C\'est un adverbe.'),
    V('g11-his-106', 1, T, 'Dans « Marco Polo voyage [avec] son père et son oncle », ' + NMOT, PREP, sauf(INV, PREP), '« avec » introduit le groupe « son père et son oncle » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-his-107', 1, T, 'Dans « Préfères-tu les châteaux forts [ou] les châteaux de la Loire ? », ' + NMOT, CCOO, sauf(INV, CCOO), '« ou » sans accent fait partie de la liste mais, ou, et, or, ni, car : il relie deux groupes. Conjonction de coordination.'),
    V('g11-his-108', 1, T, 'Dans « Les élèves applaudissent [parce que] l\'école ouvre une bibliothèque », ' + NGRP, CSUB, sauf(INV, CSUB), '« parce que » introduit la proposition « parce que l\'école ouvre une bibliothèque » : c\'est une conjonction de subordination.'),
    V('g11-his-109', 1, T, 'Dans « Le pont du Gard se dresse [toujours] au-dessus du Gardon », ' + NMOT, ADV, sauf(INV, ADV), '« toujours » ne change jamais et précise le verbe « se dresse » : il dit qu\'il est encore là aujourd\'hui. C\'est un adverbe.'),
    V('g11-his-110', 1, T, 'Dans « Le poète Bashō marche [et] écrit des haïkus », ' + NMOT, CCOO, sauf(INV, CCOO), '« et » relie les deux verbes « marche » et « écrit » : c\'est une conjonction de coordination, comme mais, ou, or, ni, car.'),
    // Palier 2
    V('g11-his-201', 2, T, 'Dans « Les pèlerins partent [pour] Saint-Jacques-de-Compostelle », ' + NMOT, PREP, sauf(INV, PREP), '« pour » introduit le nom « Saint-Jacques-de-Compostelle » : c\'est une préposition. Elle ne relie pas deux propositions.'),
    V('g11-his-202', 2, T, 'Dans « Les spectateurs se lèvent [lorsque] le roi entre au théâtre », ' + NMOT, CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque le roi entre au théâtre » : c\'est une conjonction de subordination.'),
    V('g11-his-203', 2, T, 'Dans « La galerie des Glaces est [vraiment] éblouissante », ' + NMOT, ADV, sauf(INV, ADV), '« vraiment » ne change jamais et nuance l\'adjectif « éblouissante » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-his-204', 2, T, 'Dans « Gutenberg est célèbre, [car] ses presses impriment des livres en grand nombre », ' + NMOT, CCOO, sauf(INV, CCOO), '« car » est le dernier mot de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-his-205', 2, T, 'Dans « En 1909, Blériot traverse la Manche [sans] boussole », ' + NMOT, PREP, sauf(INV, PREP), '« sans » introduit le mot « boussole » pour dire comment il vole : c\'est une préposition.'),
    V('g11-his-206', 2, T, 'Dans « [Si] tu visites Carnac, tu verras des milliers de menhirs », ' + NMOT, CSUB, sauf(INV, CSUB), '« Si » introduit la proposition « si tu visites Carnac », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-his-207', 2, T, 'Dans « Selon la tradition, Saint Louis rendait [souvent] la justice sous un chêne », ' + NMOT, ADV, sauf(INV, ADV), '« souvent » ne change jamais et précise le verbe « rendait » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-his-208', 2, T, 'Dans « Les écoliers n\'oublient ni leur ardoise [ni] leur plumier », ' + NMOT, CCOO, sauf(INV, CCOO), '« ni » fait partie de la liste mais, ou, et, or, ni, car : il relie « leur ardoise » et « leur plumier ». Conjonction de coordination.'),
    V('g11-his-209', 2, T, 'Dans « Au printemps, le grand drakkar glisse [vers] l\'Islande », ' + NMOT, PREP, sauf(INV, PREP), '« vers » introduit le groupe « l\'Islande » pour dire où va le bateau : c\'est une préposition.'),
    V('g11-his-210', 2, T, 'Dans « [Comme] Louis XIV aime la danse, la cour organise des ballets », ' + NMOT, CSUB, sauf(INV, CSUB), '« Comme » introduit la proposition « comme Louis XIV aime la danse », qui donne la cause : conjonction de subordination.'),
    // Palier 3 : mots moins fréquents, chercher le mot dans la phrase
    V('g11-his-301', 3, T, 'Dans « Le roi désire un jardin immense, [or] Le Nôtre connaît parfaitement son métier », ' + NMOT, CCOO, sauf(INV, CCOO), '« or » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-his-302', 3, T, 'Dans « La tour Eiffel domine Paris [depuis] 1889 », ' + NMOT, PREP, sauf(INV, PREP), '« depuis » introduit le groupe « 1889 » pour dire depuis quand : c\'est une préposition.'),
    V('g11-his-303', 3, T, 'Dans « [Puisque] tu aimes les chevaux, admire les peintures de Lascaux », ' + NMOT, CSUB, sauf(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes les chevaux » : c\'est une conjonction de subordination.'),
    V('g11-his-304', 3, T, 'Dans « Le premier train de voyageurs arrivera [bientôt] en gare », ' + NMOT, ADV, sauf(INV, ADV), '« bientôt » ne change jamais et précise le verbe « arrivera » : il dit quand. C\'est un adverbe.'),
    V('g11-his-305', 3, T, 'Dans « Le mercredi, les écrivains se réunissent [chez] Madame Geoffrin », ' + NMOT, PREP, sauf(INV, PREP), '« chez » introduit le groupe « Madame Geoffrin » : c\'est une préposition, qui ne change jamais.'),
    V('g11-his-306', 3, T, 'Quel mot est une [préposition] dans la phrase « Les moines copient patiemment dans le scriptorium et enluminent les pages » ?', 'dans', ['patiemment', 'et', 'copient'], '« dans » introduit le groupe « le scriptorium ». « patiemment » est un adverbe, « et » une conjonction de coordination.'),
    V('g11-his-307', 3, T, 'Quel mot est un [adverbe] dans la phrase « Le verrier souffle délicatement le verre dans sa canne » ?', 'délicatement', ['dans', 'sa', 'souffle'], '« délicatement » ne change jamais et dit comment le verrier souffle le verre. « dans » est une préposition.'),
    V('g11-his-308', 3, T, 'Dans « [Dès que] le jour se lève, les marchands ouvrent leurs étals », ' + NGRP, CSUB, sauf(INV, CSUB), '« Dès que » introduit la proposition « dès que le jour se lève », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-his-309', 3, T, 'Quel mot est une [conjonction de coordination] dans la phrase « Les Vikings naviguent sur la mer, mais ils vivent dans des fermes » ?', 'mais', ['sur', 'dans', 'ils'], '« mais » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. « sur » et « dans » sont des prépositions.'),
    V('g11-his-310', 3, T, 'Dans « Les frères Lumière travaillent [ensemble] à Lyon », ' + NMOT, ADV, sauf(INV, ADV), '« ensemble » ne change jamais et précise le verbe « travaillent » : ils travaillent comment ? ensemble. C\'est un adverbe.'),
    // Palier 4 : pièges (avant, devant, si, pour + infinitif, car ou parce que)
    V('g11-his-401', 4, T, 'Dans « Les Chinois fabriquaient du papier bien [avant] les Européens », ' + NMOT, PREP, sauf(INV, PREP), 'Piège : « bien » est un adverbe qui nuance « avant », mais « avant » introduit le groupe « les Européens » : c\'est une préposition.'),
    V('g11-his-402', 4, T, 'Dans « Blériot a traversé la Manche en avion ; personne ne l\'avait fait [avant] », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « avait fait » : c\'est un adverbe.'),
    V('g11-his-403', 4, T, 'Dans « Les enluminures de ce manuscrit sont [si] lumineuses ! », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « lumineuses », comme « très » : c\'est un adverbe.'),
    V('g11-his-404', 4, T, 'Dans « La route de la soie est longue ; [pourtant], Marco Polo avance avec joie », ' + NMOT, ADV, sauf(INV, ADV), 'Piège : « pourtant » marque une opposition, comme « mais », mais il se déplace (« Marco Polo avance pourtant ») et n\'est pas dans la liste mais, ou, et, or, ni, car : adverbe.'),
    V('g11-his-405', 4, T, 'Dans « [Après] avoir visité Florence, le jeune peintre rentre en France », ' + NMOT, PREP, sauf(INV, PREP), '« avoir visité » est un infinitif passé, pas un verbe conjugué : « Après » ne lance pas de proposition, il introduit ce groupe à l\'infinitif. Préposition.'),
    V('g11-his-406', 4, T, 'Dans « Louis Braille perce de petits points [pour] écrire des lettres », ' + NMOT, PREP, sauf(INV, PREP), '« écrire » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. Il introduit « écrire » : préposition.'),
    V('g11-his-407', 4, T, 'Dans quelle phrase le mot « devant » est-il un [adverbe] ?', 'Le roi arrive ; ses musiciens marchent devant.', ['Les musiciens marchent devant le roi.', 'Les danseurs saluent devant le château.', 'Devant la fontaine, le roi écoute ses musiciens.'], 'Dans « ses musiciens marchent devant. », aucun groupe ne suit « devant » : c\'est un adverbe. Ailleurs, il introduit un groupe.'),
    V('g11-his-408', 4, T, 'Dans « Les villageois festoient [dehors] pour la fête des moissons », ' + NMOT, ADV, sauf(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « festoient » en disant où. C\'est un adverbe de lieu.'),
    V('g11-his-409', 4, T, 'Dans « Le moine écrit [pendant que] ses frères chantent », ' + NGRP, CSUB, sauf(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-his-410', 4, T, 'Dans « Les familles se réjouissent, [car] l\'école de Jules Ferry est gratuite », ' + NMOT, CCOO, sauf(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » fait partie de la liste mais, ou, et, or, ni, car : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-his-101', 1, T, 'Dans « Un petit cheval jaune galope sur la paroi de Lascaux », quelle est la nature du mot [jaune] ?', 'adjectif', sauf(NAT, 'adjectif'), '« jaune » décrit le nom « cheval » et s\'accorde avec lui : un cheval jaune, des chevaux jaunes. C\'est un adjectif.'),
    M.suj('g12-his-102', 1, T, 'Dans « Une foule joyeuse se presse au pied de la tour Eiffel », quel est le sujet du verbe [se presse] ?', 'une foule joyeuse', ['la tour Eiffel', 'le pied de la tour Eiffel', 'le pied'], 'On dit « C\'est une foule joyeuse qui se presse ». Le sujet est placé juste avant le verbe.'),
    M.typ('g12-his-103', 1, T, 'Quel est le type de cette phrase : [Sur quel navire Edmond Dantès revient-il à Marseille ?]', 'interrogative', sauf(TYP, 'interrogative'), 'La phrase pose une question et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-his-104', 1, T, 'Dans « Le moine prend son livre et il [le] range sur l\'étagère », ' + NMOT, 'pronom', sauf(DP, 'pronom'), '« le » est collé au verbe « range » et remplace « son livre » : c\'est un pronom.'),
    M.cod('g12-his-105', 1, T, 'Dans « Les Mayas observent [les étoiles] avec patience », ' + FGRP, COD, sauf(F5, COD), 'Les Mayas observent quoi ? les étoiles. On peut dire « ils les observent » : ce groupe est le COD du verbe.'),
    M.coi('g12-his-106', 1, T, 'Dans « Les élèves d\'Athènes parlent [à leur maître] sous les oliviers », ' + FGRP, COI, sauf(F6, COI), 'Ils parlent à qui ? à leur maître. Le groupe commence par « à », et on dit « ils lui parlent » : c\'est un COI.'),
    M.cc('g12-his-107', 1, T, 'Dans « [Chaque été], les coureurs du Tour de France traversent les montagnes », ' + FGRP, TEMPS, sauf(F7, TEMPS), 'Les coureurs traversent quand ? chaque été. On peut le supprimer ou le déplacer : c\'est un complément circonstanciel de temps.'),
    M.att('g12-his-108', 1, T, 'Dans « Les vitraux de la Sainte-Chapelle sont [lumineux] », ' + FMOT, ATT, [COD, SUJ, CC], 'Après le verbe « sont », le mot dit comment sont les vitraux : vitraux = lumineux. C\'est un attribut du sujet.'),
    M.pro('g12-his-109', 1, T, COMBIEN + '[La cloche sonne et les écoliers entrent en classe] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « sonne » et « entrent » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-his-110', 1, T, 'Dans « Les colporteurs vendent leurs almanachs [partout] en France », ' + NMOT, ADV, sauf(INV, ADV), '« partout » ne change jamais et précise le verbe « vendent » : ils vendent où ? partout. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-his-201', 2, T, 'Dans « Les frères Montgolfier présentent [leur] ballon au roi », ' + NMOT, 'déterminant', sauf(DP, 'déterminant'), '« leur » est suivi du nom « ballon » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-his-202', 2, T, 'Dans « Dans la galerie des Glaces scintillent [les lustres de cristal] », ' + FGRP, SUJ, [COD, CC, ATT], 'On dit « Ce sont les lustres de cristal qui scintillent ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-his-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Le château de Chambord n\'a pas de vrais remparts.]', 'déclarative négative', ['déclarative affirmative', 'interrogative négative', 'impérative négative'], 'La phrase donne une information et finit par un point : déclarative. « ne… pas » encadre le verbe : elle est négative.'),
    M.cod('g12-his-204', 2, T, 'Dans « Le potier gaulois façonne [un vase] avec de l\'argile », ' + FGRP, COD, sauf(F5, COD), 'Le potier façonne quoi ? un vase. « Il le façonne » marche, et on ne peut pas déplacer ce groupe : c\'est le COD.'),
    M.coi('g12-his-205', 2, T, 'Dans « Le jeune apprenti obéit [au maître verrier] », ' + FGRP, COI, sauf(F6, COI), 'L\'apprenti obéit à qui ? au maître verrier. Le petit mot « à » est caché dans « au », et on dit « il lui obéit » : COI.'),
    M.cc('g12-his-206', 2, T, 'Dans « Le moine copiste décore la page [avec soin] », ' + FGRP, MAN, sauf(F7, MAN), 'Il la décore comment ? avec soin. On peut le supprimer : c\'est un complément circonstanciel de manière.'),
    M.att('g12-his-207', 2, T, 'Dans « En 1804, le Code civil devient [la loi commune des Français] », ' + FGRP, ATT, [COD, SUJ, CC], 'Après « devient », le groupe dit ce qu\'est le Code civil : Code civil = la loi commune des Français. C\'est un attribut du sujet.'),
    M.rel('g12-his-208', 2, T, 'Dans « La harpe [que] le ménestrel accorde résonne doucement », ' + ANT, 'harpe', ['résonne', 'accorde', 'doucement'], 'Le nom juste avant « que » est « harpe » : le ménestrel accorde la harpe. C\'est l\'antécédent.'),
    M.pro('g12-his-209', 2, T, CONSTR + '[Le marchand ouvre son étal, la foire de Champagne commence] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « ouvre » et « commence », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-his-210', 2, T, 'Dans « Nous visiterons le musée du Louvre [si] la pluie cesse », ' + NMOT, CSUB, sauf(INV, CSUB), '« si » introduit la proposition « si la pluie cesse », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-his-301', 3, T, 'Dans « Le [dîner] du roi se déroule en musique », ' + NMOT, 'nom', sauf(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « dîner » est un nom, et non le verbe « dîner ».'),
    M.det('g12-his-302', 3, T, 'Dans « Ces vitraux sont magnifiques ; je [les] photographie souvent », ' + NMOT, 'pronom', sauf(DP, 'pronom'), 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « photographie » et remplace « ces vitraux ». C\'est un pronom.'),
    M.typ('g12-his-303', 3, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Quelle magnifique rosace orne la façade de Notre-Dame !]', 'déclarative', sauf(TYP, 'déclarative'), 'L\'exclamation est une forme, pas un type : la phrase donne une information (déclarative) en criant l\'admiration (forme exclamative).'),
    M.cod('g12-his-304', 3, T, 'Dans « Ce secret de la soie, les Chinois [le] gardent longtemps », ' + FMOT, COD, sauf(F5, COD), 'Les Chinois gardent quoi ? le, qui remplace « ce secret de la soie ». Un pronom « le, la, les » devant le verbe est souvent un COD.'),
    M.coi('g12-his-305', 3, T, 'Dans « Léonard retrouve le roi et [lui] parle de ses inventions », ' + FMOT, COI, sauf(F6, COI), 'On parle à quelqu\'un : Léonard parle à qui ? au roi. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-his-306', 3, T, 'Dans « [Grâce à l\'imprimerie], les livres circulent dans toute l\'Europe », ' + FGRP, CAUSE, sauf(F7, CAUSE), 'Les livres circulent pourquoi ? grâce à l\'imprimerie. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-his-307', 3, T, QREL + '[Les Parisiens admirent l\'ingénieur de Dijon qui élève sa tour par étapes] ?', 'qui élève sa tour par étapes', ['qui élève sa tour', 'l\'ingénieur de Dijon', 'les Parisiens admirent l\'ingénieur'], 'La relative commence par « qui » et va jusqu\'au bout de la phrase : « par étapes » dit comment l\'ingénieur élève sa tour. Elle précise « ingénieur ».'),
    M.pro('g12-his-308', 3, T, COMBIEN + '[Dès que le roi arrive, les violons jouent et les courtisans dansent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « arrive », « jouent » et « dansent ». La phrase a donc trois propositions.'),
    M.att('g12-his-309', 3, T, 'Dans « Vu de la montgolfière, le château de Versailles paraît [minuscule et lointain] », ' + FGRP, ATT, [COD, SUJ, CC], 'Après « paraît », le groupe dit comment semble le château : château = minuscule et lointain. C\'est un attribut du sujet.'),
    M.inv('g12-his-310', 3, T, 'Dans « Les bâtisseurs poursuivent leur ouvrage [malgré] le froid de l\'hiver », ' + NMOT, PREP, sauf(INV, PREP), '« malgré » introduit le groupe « le froid de l\'hiver » : c\'est une préposition, comme pour, sans ou avec.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-his-401', 4, T, 'Dans « Les cloches de Notre-Dame sonnent [fort] le soir de Noël », ' + NMOT, 'adverbe', sauf(NAT, 'adverbe'), 'Ici, « fort » précise le verbe « sonnent » et ne s\'accorde pas : on n\'écrit pas « fortes ». C\'est un adverbe.'),
    M.suj('g12-his-402', 4, T, 'Dans « Voici la comédie qu\'écrivit [Molière] », ' + FMOT, SUJ, [COD, COI, CC], 'C\'est Molière qui écrivit : ce mot est le sujet de « écrivit », placé après lui. « que », lui, est le COD.'),
    M.typ('g12-his-403', 4, T, 'Quel est le type de cette phrase : [Ne touchez pas les peintures de la grotte !]', 'impérative', sauf(TYP, 'impérative'), 'Le point d\'exclamation ne change pas le type : « touchez » est à l\'impératif, la phrase donne un ordre. Elle est impérative (et négative).'),
    M.cod('g12-his-404', 4, T, 'Dans « Les bâtisseurs de Notre-Dame travaillent [près de deux siècles] sur le chantier », ' + FGRP, CC, sauf(F5, CC), 'Ils travaillent combien de temps ? près de deux siècles. Ce n\'est pas « quoi ? » : ce groupe est un complément circonstanciel, pas un COD.'),
    M.coi('g12-his-405', 4, T, 'Dans « Le roi reçoit Molière et [le] remercie pour sa comédie », ' + FMOT, COD, sauf(F6, COD), 'Piège : « le » n\'est pas « lui ». Le roi remercie qui ? le, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-his-406', 4, T, 'Dans « À Florence, le jeune artiste rencontre [un grand maître] », ' + FGRP, COD, [ATT, SUJ, CC], '« rencontre » n\'est pas un verbe d\'état comme être ou paraître : l\'artiste n\'est pas le maître. Il rencontre qui ? C\'est un COD.'),
    M.rel('g12-his-407', 4, T, 'Dans « Les pages du manuscrit [qui] brillent sont couvertes d\'or », ' + ANT, 'pages', ['manuscrit', 'or', 'brillent'], 'Piège : « brillent » est au pluriel, il ne va pas avec « manuscrit ». Ce sont les pages qui brillent : l\'antécédent est « pages ».'),
    M.pro('g12-his-408', 4, T, COMBIEN + '[Les spectateurs aiment regarder les premiers films des frères Lumière] ?', 'une', sauf(NB, 'une'), '« regarder » est un infinitif : il ne compte pas. Seul « aiment » est conjugué, donc la phrase a une seule proposition.'),
    M.inv('g12-his-409', 4, T, 'Dans « Le petit copiste travaille [sans] lever les yeux de sa page », ' + NMOT, PREP, sauf(INV, PREP), '« lever » est un infinitif : « sans » ne lance pas de proposition. Il introduit « lever les yeux de sa page » : préposition.'),
    M.rel('g12-his-410', 4, T, 'Dans « Les Gaulois pensaient [que] le gui était une plante sacrée », ' + NMOT, CSUB, sauf(QUE, CSUB), '« que » ne reprend aucun nom : il n\'a pas d\'antécédent et introduit ce que pensaient les Gaulois, après le verbe « pensaient ». Conjonction de subordination.')
  ]);
})();
