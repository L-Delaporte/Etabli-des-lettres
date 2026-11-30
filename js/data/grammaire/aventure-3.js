/** Thème aventure : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'aventure';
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

  // Les trois autres éléments de la liste servent de mauvais choix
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
  const TYP = ['déclarative', 'interrogative', 'exclamative', 'injonctive'];
  const NAT = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const DP = ['déterminant', 'pronom', 'nom', 'adverbe'];

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-ave-101', 1, T, 'Combien de propositions compte la phrase [Le guide déplie la carte et les enfants s\'approchent] ?', 'deux', sauf(NB, 'deux'), 'Il y a deux verbes conjugués, « déplie » et « s\'approchent » : la phrase a donc deux propositions.'),
    P('g9-ave-102', 1, T, 'Combien de propositions compte la phrase [Notre radeau glisse lentement sur la rivière verte] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « glisse » : autant de verbes conjugués, autant de propositions. Ici, une seule.'),
    P('g9-ave-103', 1, T, 'Combien de propositions compte la phrase [Le vent se lève, la tente claque, le feu crépite] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « se lève », « claque » et « crépite ». Cela fait trois propositions.'),
    P('g9-ave-104', 1, T, 'Combien de propositions compte la phrase [Ma cousine range sa boussole dans la poche de son sac] ?', 'une', sauf(NB, 'une'), 'Le seul verbe conjugué est « range ». La phrase est longue, mais elle n\'a qu\'une proposition.'),
    P('g9-ave-105', 1, T, 'Combien de propositions compte la phrase [La pluie tombe sur la jungle, mais notre abri reste sec] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « tombe » et « reste » : deux propositions, reliées par « mais ».'),
    P('g9-ave-106', 1, T, 'Combien de propositions compte la phrase [Le sentier monte ; il mène à un lac de montagne] ?', 'deux', sauf(NB, 'deux'), 'On trouve un verbe conjugué de chaque côté du point-virgule, « monte » et « mène » : deux propositions.'),
    P('g9-ave-107', 1, T, 'Combien de propositions compte la phrase [Chaque matin, l\'exploratrice note ses découvertes dans un carnet] ?', 'une', sauf(NB, 'une'), 'Un seul verbe conjugué, « note ». « Chaque matin » est un complément sans verbe, pas une proposition.'),
    P('g9-ave-108', 1, T, 'Combien de propositions compte la phrase [Le soleil se lève, les oiseaux chantent, le camp se réveille, le thé chauffe] ?', 'quatre', sauf(NB, 'quatre'), 'Compte les verbes conjugués : se lève, chantent, se réveille, chauffe. Quatre verbes, donc quatre propositions.'),
    P('g9-ave-109', 1, T, 'Combien de propositions compte la phrase [Tom allume sa lampe, car la grotte devient sombre] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « allume » et « devient » : deux propositions, reliées par « car ».'),
    P('g9-ave-110', 1, T, 'Combien de propositions compte la phrase [Le guide siffle, les mules avancent, les enfants suivent et la caravane repart] ?', 'quatre', sauf(NB, 'quatre'), 'Quatre verbes conjugués : siffle, avancent, suivent, repart. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-ave-201', 2, T, 'Comment est construite la phrase [Le pont de lianes se balance, nous avançons pas à pas] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « se balance » et « avançons », séparés par une simple virgule : propositions juxtaposées.'),
    P('g9-ave-202', 2, T, 'Comment est construite la phrase [Les explorateurs trouvent une source et ils remplissent leurs gourdes] ?', COO, sauf(ST, COO), 'Deux verbes conjugués reliés par « et », une conjonction de coordination : les deux propositions sont coordonnées.'),
    P('g9-ave-203', 2, T, 'Comment est construite la phrase [Nous replierons les tentes quand le jour se lèvera] ?', SUB, sauf(ST, SUB), '« quand » introduit la proposition « quand le jour se lèvera », qui dépend de l\'autre : c\'est une subordonnée.'),
    P('g9-ave-204', 2, T, 'Comment est construite la phrase [Le vieux capitaine dessine une carte au trésor pour ses petits-enfants] ?', UNE, sauf(ST, UNE), 'Il n\'y a qu\'un verbe conjugué, « dessine » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-ave-205', 2, T, 'Comment est construite la phrase [La cascade gronde ; son écume brille au soleil] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « gronde » et « brille », séparés par un point-virgule sans mot de liaison : juxtaposées.'),
    P('g9-ave-206', 2, T, 'Comment est construite la phrase [Je mets mon chapeau, car le soleil tape fort sur le sentier] ?', COO, sauf(ST, COO), '« car » fait partie de « Mais où est donc Ornicar ? » : c\'est une conjonction de coordination. Propositions coordonnées.'),
    P('g9-ave-207', 2, T, 'Comment est construite la phrase [Les enfants rient parce que le singe imite le guide] ?', SUB, sauf(ST, SUB), '« parce que » introduit « parce que le singe imite le guide », qui dépend de « Les enfants rient » : subordonnée.'),
    P('g9-ave-208', 2, T, 'Comment est construite la phrase [Le guide affirme que cette grotte est très ancienne] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués, « affirme » et « est ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-ave-209', 2, T, 'Comment est construite la phrase [Toute l\'équipe admire la vallée depuis le sommet de la montagne] ?', UNE, sauf(ST, UNE), 'Le seul verbe conjugué est « admire » : un verbe conjugué, donc une seule proposition.'),
    P('g9-ave-210', 2, T, 'Comment est construite la phrase [Le sac est lourd, mais Nina le porte avec le sourire] ?', COO, sauf(ST, COO), '« est » et « porte » sont conjugués. Ils sont reliés par « mais », une conjonction de coordination : coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-ave-301', 3, T, 'Combien de propositions compte la phrase [Quand le brouillard se lève, le sommet se dévoile et les grimpeurs repartent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « se lève », « se dévoile » et « repartent ». La phrase a donc trois propositions.'),
    P('g9-ave-302', 3, T, 'Dans « [Lorsque la nuit tombe], les explorateurs allument un feu », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « les explorateurs allument un feu ».'),
    P('g9-ave-303', 3, T, 'Dans « [Les grimpeurs s\'arrêtent] parce que la vue est splendide », quelle est la nature de la proposition entre crochets ?', PPRI, sauf(NP, PPRI), 'Cette proposition commande la subordonnée « parce que la vue est splendide » : c\'est la proposition principale.'),
    P('g9-ave-304', 3, T, 'Dans « Le radeau est prêt et [nous partirons à l\'aube] », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Elle est reliée à la première par « et » et ne dépend d\'aucune autre : c\'est une proposition indépendante.'),
    P('g9-ave-305', 3, T, 'Dans « Nous traverserons la rivière [si] le courant est calme », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« si » introduit la proposition « si le courant est calme », qui dépend de l\'autre : conjonction de subordination.'),
    P('g9-ave-306', 3, T, 'Quel mot relie les deux propositions de la phrase [Le sentier est raide, donc nous marchons lentement] ?', 'donc', ['raide', 'nous', 'lentement'], '« donc » annonce la conséquence : c\'est lui qui relie « Le sentier est raide » et « nous marchons lentement ».'),
    P('g9-ave-307', 3, T, 'Combien de propositions compte la phrase [Si la boussole dit vrai, nous atteindrons le lac et sa petite plage] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « dit » et « atteindrons ». Ici, « et » relie deux noms, « le lac » et « sa petite plage », pas deux propositions.'),
    P('g9-ave-308', 3, T, 'Dans « [Le feu crépite] et les campeurs racontent des histoires », quelle est la nature de la proposition entre crochets ?', PIND, sauf(NP, PIND), 'Les deux propositions sont reliées par « et » et aucune ne dépend de l\'autre : chacune est indépendante.'),
    P('g9-ave-309', 3, T, 'Dans « Le guide nous annonce [que le campement est tout proche] », quelle est la nature de la proposition entre crochets ?', PSUB, sauf(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « annonce » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-ave-310', 3, T, 'Combien de propositions compte la phrase [Les porteurs posent les sacs, ils montent les tentes, ils préparent le repas] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués, séparés par des virgules : « posent », « montent », « préparent ». Donc trois propositions.'),
    // Palier 4 : pièges (infinitif, temps composé, liste de noms, proposition glissée au milieu)
    P('g9-ave-401', 4, T, 'Combien de propositions compte la phrase [Les enfants adorent écouter les récits du vieux marin] ?', 'une', sauf(NB, 'une'), '« écouter » est à l\'infinitif : il ne compte pas. Seul « adorent » est conjugué, donc une seule proposition.'),
    P('g9-ave-402', 4, T, 'Combien de propositions compte la phrase [Le radeau a traversé le fleuve avant midi] ?', 'une', sauf(NB, 'une'), '« a traversé » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-ave-403', 4, T, 'Combien de propositions compte la phrase [Dans son sac, Léa range une corde, une lampe, une gourde et une boussole] ?', 'une', sauf(NB, 'une'), 'Les virgules séparent des noms d\'objets, pas des verbes. Seul « range » est conjugué : une seule proposition.'),
    P('g9-ave-404', 4, T, 'Combien de propositions compte la phrase [Le berger qui habite la vallée nous indique le col] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués : « habite » et « indique ». La proposition « qui habite la vallée » est glissée au milieu de l\'autre.'),
    P('g9-ave-405', 4, T, 'Comment est construite la phrase [Nous allons monter la tente et allumer le feu] ?', UNE, sauf(ST, UNE), '« monter » et « allumer » sont des infinitifs : ils ne comptent pas. Seul « allons » est conjugué : une proposition.'),
    P('g9-ave-406', 4, T, 'Combien de propositions compte la phrase [Dès que la pluie cesse, le guide sort la carte et nous repartons] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « cesse », « sort » et « repartons ». La phrase a donc trois propositions.'),
    P('g9-ave-407', 4, T, 'Comment est construite la phrase [Écoute, la cascade chante derrière les arbres] ?', JUX, sauf(ST, JUX), '« Écoute » est conjugué, à l\'impératif : il compte. Avec « chante », cela fait deux propositions séparées par une virgule.'),
    P('g9-ave-408', 4, T, 'Dans « L\'exploratrice pense [que] le trésor dort sous le grand arbre », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), 'Aucun nom ne se trouve juste avant « que » : il introduit la proposition « que le trésor dort… ». Conjonction de subordination.'),
    P('g9-ave-409', 4, T, 'Combien de propositions compte la phrase [Papa dit que nous verrons des perroquets quand nous entrerons dans la jungle] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « dit », « verrons » et « entrerons ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-ave-410', 4, T, 'Comment est construite la phrase [La grotte que nous avons explorée cache un lac] ?', SUB, sauf(ST, SUB), 'Deux verbes conjugués : « avons explorée » et « cache ». « que nous avons explorée » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif, puis l'antécédent tout proche
    R('g10-ave-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le guide qui porte la lanterne ouvre la marche] ?', 'qui', sauf(PR, 'qui'), '« qui » suit le nom « guide » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-ave-102', 1, T, 'Quel est le pronom relatif dans la phrase [La carte que tu tiens indique une île] ?', 'que', sauf(PR, 'que'), '« que » se trouve juste après le nom « carte » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-ave-103', 1, T, 'Quel est le pronom relatif dans la phrase [Voici la clairière où nous dormirons ce soir] ?', 'où', sauf(PR, 'où'), '« où » reprend le nom « clairière » et dit le lieu : c\'est le pronom relatif. Il porte un accent, comme le « où » du lieu.'),
    R('g10-ave-104', 1, T, 'Quel est le pronom relatif dans la phrase [Le trésor dont tu rêves dort peut-être sous ce rocher] ?', 'dont', sauf(PR, 'dont'), '« dont » reprend le nom « trésor » : tu rêves du trésor. C\'est le pronom relatif de la phrase.'),
    R('g10-ave-105', 1, T, 'Quel est le pronom relatif dans la phrase [Nous suivons les traces qui mènent à la rivière] ?', 'qui', sauf(PR, 'qui'), '« qui » est placé juste après le nom « traces » et le reprend : c\'est le pronom relatif.'),
    R('g10-ave-106', 1, T, 'Dans « Le radeau [que] nous construisons flottera très bien », quel est l\'antécédent du pronom relatif ?', 'radeau', ['nous', 'flottera', 'construisons'], 'Le nom placé juste avant « que » est « radeau » : nous construisons le radeau. C\'est l\'antécédent.'),
    R('g10-ave-107', 1, T, 'Dans « Ma sœur photographie un perroquet [qui] siffle dans les branches », quel est l\'antécédent du pronom relatif ?', 'perroquet', ['sœur', 'branches', 'siffle'], 'Juste avant « qui », il y a le nom « perroquet » : c\'est le perroquet qui siffle. C\'est l\'antécédent.'),
    R('g10-ave-108', 1, T, 'Dans « J\'aime les sentiers [qui] grimpent vers les sommets », quel est l\'antécédent du pronom relatif ?', 'sentiers', ['sommets', 'grimpent', 'aime'], 'Le nom juste avant « qui » est « sentiers » : ce sont les sentiers qui grimpent. C\'est l\'antécédent.'),
    R('g10-ave-109', 1, T, 'Dans « Nous cherchons la grotte [où] dorment les chauves-souris », quel est l\'antécédent du pronom relatif ?', 'grotte', ['chauves-souris', 'dorment', 'nous'], 'Le nom juste avant « où » est « grotte » : les chauves-souris dorment dans la grotte. C\'est l\'antécédent.'),
    R('g10-ave-110', 1, T, 'Dans « Voici la boussole [que] grand-père m\'a donnée », quel est l\'antécédent du pronom relatif ?', 'boussole', ['grand-père', 'donnée', 'voici'], 'Juste avant « que », on lit le nom « boussole » : grand-père m\'a donné la boussole. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent suivi d'un adjectif
    R('g10-ave-201', 2, T, 'Quelle est la proposition relative dans la phrase [Le pont qui enjambe le torrent semble solide] ?', 'qui enjambe le torrent', ['le pont', 'semble solide', 'le pont semble solide'], 'La relative commence par le pronom « qui » et donne une précision sur « pont » : « qui enjambe le torrent ».'),
    R('g10-ave-202', 2, T, 'Quelle est la proposition relative dans la phrase [Les enfants admirent la cabane que Malo a construite] ?', 'que Malo a construite', ['les enfants admirent', 'la cabane', 'admirent la cabane'], 'Elle commence par « que » et précise le nom « cabane » : la relative est « que Malo a construite ».'),
    R('g10-ave-203', 2, T, 'Quelle est la proposition relative dans la phrase [L\'explorateur dont je lis le carnet a traversé trois déserts] ?', 'dont je lis le carnet', ['l\'explorateur', 'a traversé trois déserts', 'l\'explorateur a traversé trois déserts'], 'Elle commence par « dont » et précise le nom « explorateur » : la relative est « dont je lis le carnet ».'),
    R('g10-ave-204', 2, T, 'Quelle est la proposition relative dans la phrase [Nous rejoignons la plage où attend notre pirogue] ?', 'où attend notre pirogue', ['nous rejoignons la plage', 'nous rejoignons', 'la plage'], 'Elle commence par « où » et précise le nom « plage » : la relative est « où attend notre pirogue ».'),
    R('g10-ave-205', 2, T, 'Dans « Il suit un sentier étroit [qui] longe la falaise », quel est l\'antécédent du pronom relatif ?', 'sentier', ['étroit', 'il', 'falaise'], '« étroit » est un adjectif : l\'antécédent est un nom. C\'est le sentier qui longe la falaise, donc « sentier ».'),
    R('g10-ave-206', 2, T, 'Dans « Les porteurs déposent les caisses [que] le bateau a livrées », quel est l\'antécédent du pronom relatif ?', 'caisses', ['porteurs', 'bateau', 'déposent'], 'Le nom juste avant « que » est « caisses » : le bateau a livré les caisses. C\'est l\'antécédent du pronom relatif.'),
    R('g10-ave-207', 2, T, 'Dans « La montagne enneigée [dont] le sommet brille nous attire », quel est l\'antécédent du pronom relatif ?', 'montagne', ['sommet', 'enneigée', 'brille'], '« enneigée » est un adjectif qui décrit la montagne. L\'antécédent est le nom « montagne » : le sommet de la montagne brille.'),
    R('g10-ave-208', 2, T, 'Dans « Le campement [où] nous passerons la nuit domine la vallée », quel est l\'antécédent du pronom relatif ?', 'campement', ['vallée', 'nuit', 'nous'], 'Le nom juste avant « où » est « campement » : nous passerons la nuit au campement. C\'est l\'antécédent.'),
    R('g10-ave-209', 2, T, 'Quelle est la proposition relative dans la phrase [La lampe que Zoé allume éclaire toute la grotte] ?', 'que Zoé allume', ['la lampe', 'éclaire toute la grotte', 'la lampe éclaire toute la grotte'], 'Elle commence par « que » et précise le nom « lampe » : la relative est « que Zoé allume ».'),
    R('g10-ave-210', 2, T, 'Dans « Mon oncle possède une carte ancienne [qui] montre des îles lointaines », quel est l\'antécédent du pronom relatif ?', 'carte', ['ancienne', 'îles', 'oncle'], '« ancienne » est un adjectif. Le nom repris par « qui » est « carte » : c\'est la carte qui montre des îles.'),
    // Palier 3 : supprimer la relative, la reconnaître parmi d'autres propositions
    R('g10-ave-301', 3, T, 'Si on supprime la relative de la phrase [Le radeau qui descend la rivière transporte des provisions], que reste-t-il ?', 'Le radeau transporte des provisions', ['Le radeau descend la rivière', 'Qui descend la rivière', 'Le radeau transporte'], 'On enlève « qui descend la rivière » et la phrase reste correcte : « Le radeau transporte des provisions ».'),
    R('g10-ave-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'La grotte que je vois est immense.', ['Je vois que la grotte est immense.', 'Je vois la grotte immense.', 'La grotte est immense et je la vois.'], 'Dans « La grotte que je vois », « que » suit le nom « grotte » et le reprend : c\'est un pronom relatif.'),
    R('g10-ave-303', 3, T, 'Dans « La boussole qui indique le nord guide les marcheurs », quel mot la relative [qui indique le nord] précise-t-elle ?', 'le nom boussole', ['le verbe guide', 'le nom marcheurs', 'le verbe indique'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « boussole ».'),
    R('g10-ave-304', 3, T, 'Si on supprime la relative de la phrase [Les enfants qui ont trouvé la clé ouvriront le coffre], que reste-t-il ?', 'Les enfants ouvriront le coffre', ['Les enfants ont trouvé la clé', 'Qui ont trouvé la clé', 'Les enfants ouvriront'], 'On retire « qui ont trouvé la clé » : il reste « Les enfants ouvriront le coffre », une phrase correcte.'),
    R('g10-ave-305', 3, T, 'Dans « Le guide offre aux enfants une pierre [qui vient du volcan] », quelle est la nature du groupe entre crochets ?', PREL, [PPRI, PIND, 'groupe nominal'], 'Ce groupe commence par le pronom « qui » et précise le nom « pierre », comme un adjectif : c\'est une proposition relative.'),
    R('g10-ave-306', 3, T, 'Quelle est la proposition relative dans la phrase [Quand le jour se lève, nous suivons la piste que le guide a tracée] ?', 'que le guide a tracée', ['quand le jour se lève', 'nous suivons la piste', 'nous suivons'], '« quand le jour se lève » est une subordonnée, mais pas une relative. La relative commence par « que » après « piste ».'),
    R('g10-ave-307', 3, T, 'Parmi ces phrases, laquelle contient une proposition [relative] ?', 'Le trésor que le capitaine cherche existe.', ['Le capitaine croit que le trésor existe.', 'Le capitaine cherche le trésor.', 'Le trésor existe et le capitaine le cherchera.'], 'Dans cette phrase, « que » suit le nom « trésor » et le reprend : pronom relatif. Dans « croit que », aucun nom devant.'),
    R('g10-ave-308', 3, T, 'Dans « Les grimpeurs [qui] partent à l\'aube préparent leurs cordes », quel est l\'antécédent du pronom relatif ?', 'grimpeurs', ['aube', 'cordes', 'partent'], 'Le nom juste avant « qui » est « grimpeurs » : ce sont eux qui partent à l\'aube. C\'est l\'antécédent.'),
    R('g10-ave-309', 3, T, 'Dans « Nous longeons la rivière [où] nagent des poissons argentés », quel est l\'antécédent du pronom relatif ?', 'rivière', ['poissons', 'nagent', 'argentés'], 'Le nom juste avant « où » est « rivière » : les poissons nagent dans la rivière. C\'est l\'antécédent.'),
    R('g10-ave-310', 3, T, 'Si on supprime la relative de la phrase [La gourde que tante Rose m\'a prêtée garde l\'eau froide], que reste-t-il ?', 'La gourde garde l\'eau froide', ['Tante Rose m\'a prêté la gourde', 'Que tante Rose m\'a prêtée', 'La gourde m\'a prêtée'], 'On retire « que tante Rose m\'a prêtée » : il reste « La gourde garde l\'eau froide », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, antécédent trouvé grâce à l'accord, relative longue)
    R('g10-ave-401', 4, T, 'Dans « Le capitaine annonce [que] l\'île est en vue », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-ave-402', 4, T, 'Dans « L\'île [que] le capitaine montre est toute verte », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « île » et le reprend : le capitaine montre l\'île. C\'est un pronom relatif.'),
    R('g10-ave-403', 4, T, 'Dans « Les dessins de la grotte [que] tu as photographiés sont magnifiques », quel est l\'antécédent du pronom relatif ?', 'dessins', ['grotte', 'magnifiques', 'photographiés'], 'Piège : le nom juste avant est « grotte », mais « photographiés » est au masculin pluriel. Tu as photographié les dessins.'),
    R('g10-ave-404', 4, T, 'Dans « Je garde la carte des sentiers [que] mamie m\'a offerte », quel est l\'antécédent du pronom relatif ?', 'carte', ['sentiers', 'mamie', 'offerte'], 'Piège : « offerte » est au féminin singulier, il ne va pas avec « sentiers ». Mamie m\'a offert la carte : l\'antécédent est « carte ».'),
    R('g10-ave-405', 4, T, 'Dans « Les enfants espèrent [que] le coffre contient des pièces d\'or », quelle est la nature du mot entre crochets ?', CSUB, sauf(QUE, CSUB), 'Juste avant « que », il y a un verbe, « espèrent », et non un nom : « que » ne reprend rien. Conjonction de subordination.'),
    R('g10-ave-406', 4, T, 'Si on supprime la relative de la phrase [Le perroquet que tu entends dans l\'arbre s\'appelle Coco], que reste-t-il ?', 'Le perroquet s\'appelle Coco', ['Tu entends le perroquet dans l\'arbre', 'Le perroquet que tu entends', 'Que tu entends dans l\'arbre'], 'La relative va jusqu\'à « arbre » : « que tu entends dans l\'arbre ». Sans elle, il reste « Le perroquet s\'appelle Coco ».'),
    R('g10-ave-407', 4, T, 'Dans « Nous traversons une forêt immense [que] le fleuve coupe en deux », quel est l\'antécédent du pronom relatif ?', 'forêt', ['immense', 'fleuve', 'deux'], '« immense » est un adjectif : l\'antécédent est un nom. Le fleuve coupe la forêt en deux : l\'antécédent est « forêt ».'),
    R('g10-ave-408', 4, T, 'Dans « La cabane [où] dorment les bergers se trouve près du col », quel est l\'antécédent du pronom relatif ?', 'cabane', ['bergers', 'dorment', 'col'], 'Le nom juste avant « où » est « cabane » : les bergers dorment dans la cabane. « bergers » vient après : c\'est le sujet.'),
    R('g10-ave-409', 4, T, 'Quelle est la proposition relative dans la phrase [La carte que le capitaine a dessinée en 1820 mène à une île] ?', 'que le capitaine a dessinée en 1820', ['la carte mène à une île', 'mène à une île', 'la carte'], 'La relative va de « que » jusqu\'à « 1820 » : la date dit quand la carte a été dessinée. Il reste « La carte mène à une île ».'),
    R('g10-ave-410', 4, T, 'Dans « Reconnais-tu le sentier [que] nous avons pris hier ? », quelle est la nature du mot entre crochets ?', 'pronom relatif', sauf(QUE, 'pronom relatif'), '« que » suit le nom « sentier » et le reprend : nous avons pris le sentier. C\'est un pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-ave-101', 1, T, 'Dans « La rivière coule [très] vite après la cascade », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« très » ne change jamais et nuance le mot « vite » : elle coule vite, et même très vite. C\'est un adverbe.'),
    V('g11-ave-102', 1, T, 'Dans « Les explorateurs dorment [dans] une cabane en bois », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« dans » introduit le groupe « une cabane en bois » pour dire où ils dorment : c\'est une préposition.'),
    V('g11-ave-103', 1, T, 'Dans « La grotte est sombre, [mais] nos lampes éclairent bien », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« mais » est le premier mot de « Mais où est donc Ornicar ? » : il relie deux propositions. Conjonction de coordination.'),
    V('g11-ave-104', 1, T, 'Dans « Nous partirons [quand] le guide donnera le signal », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« quand » introduit la proposition « quand le guide donnera le signal » : c\'est une conjonction de subordination.'),
    V('g11-ave-105', 1, T, 'Dans « Le radeau avance [doucement] entre les rochers », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« doucement » ne change jamais et précise le verbe « avance » : il avance comment ? doucement. C\'est un adverbe.'),
    V('g11-ave-106', 1, T, 'Dans « Lola trace le chemin [avec] un crayon rouge », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« avec » introduit le groupe « un crayon rouge » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-ave-107', 1, T, 'Dans « Tu préfères dormir sous la tente [ou] dans le hamac ? », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ou », sans accent, relie « sous la tente » et « dans le hamac » : on peut dire « ou bien ». Conjonction de coordination.'),
    V('g11-ave-108', 1, T, 'Dans « Malik sourit [parce que] le sommet est enfin proche », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« parce que » introduit la proposition « parce que le sommet est enfin proche » : conjonction de subordination.'),
    V('g11-ave-109', 1, T, 'Dans « Le guide regarde [souvent] sa boussole pendant la marche », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« souvent » ne change jamais et précise le verbe « regarde » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-ave-110', 1, T, 'Dans « L\'exploratrice observe [et] dessine les fleurs de la jungle », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« et » relie les deux verbes « observe » et « dessine » : c\'est une conjonction de coordination, comme mais, ou, car.'),
    // Palier 2
    V('g11-ave-201', 2, T, 'Dans « Les grimpeurs partent [pour] trois jours dans la montagne », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pour » introduit le groupe « trois jours » : c\'est une préposition. Elle ne relie pas deux propositions.'),
    V('g11-ave-202', 2, T, 'Dans « Les singes se taisent [lorsque] la pluie commence », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« lorsque » introduit la proposition « lorsque la pluie commence » : c\'est une conjonction de subordination.'),
    V('g11-ave-203', 2, T, 'Dans « Cette corde est [trop] courte pour atteindre la branche », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« trop » ne change jamais et nuance l\'adjectif « courte » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-ave-204', 2, T, 'Dans « Nous faisons une pause, [car] la montée est longue », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« car » est le dernier mot de « Mais où est donc Ornicar ? » : il relie deux propositions. Conjonction de coordination.'),
    V('g11-ave-205', 2, T, 'Dans « La pirogue glisse [sans] bruit sur le lac », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« sans » introduit le mot « bruit » pour dire comment elle glisse : c\'est une préposition.'),
    V('g11-ave-206', 2, T, 'Dans « [Si] la carte dit vrai, le trésor est sous ce palmier », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Si » introduit la proposition « si la carte dit vrai », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-ave-207', 2, T, 'Dans « Le guide vérifie [toujours] les nœuds avant la descente », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« toujours » ne change jamais et précise le verbe « vérifie » : il dit quand. C\'est un adverbe de temps.'),
    V('g11-ave-208', 2, T, 'Dans « Je ne trouve ni ma gourde [ni] mon chapeau ce matin », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ni » fait partie de « Mais où est donc Ornicar ? » : il relie « ma gourde » et « mon chapeau ». Coordination.'),
    V('g11-ave-209', 2, T, 'Dans « Les mules avancent [vers] le col enneigé », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« vers » introduit le groupe « le col enneigé » pour dire où vont les mules : c\'est une préposition.'),
    V('g11-ave-210', 2, T, 'Dans « [Comme] le sentier est glissant, nous marchons lentement », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Comme » introduit la proposition « comme le sentier est glissant », qui donne la cause : conjonction de subordination.'),
    // Palier 3
    V('g11-ave-301', 3, T, 'Dans « Nous voulions partir tôt, [or] le brouillard couvre la vallée », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« or » fait partie de « Mais où est donc Ornicar ? » : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-ave-302', 3, T, 'Dans « Les explorateurs remontent le fleuve [depuis] deux semaines », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« depuis » introduit le groupe « deux semaines » pour dire depuis quand : c\'est une préposition.'),
    V('g11-ave-303', 3, T, 'Dans « [Puisque] tu aimes grimper, voici une belle paroi », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« Puisque » introduit la proposition « puisque tu aimes grimper » : c\'est une conjonction de subordination.'),
    V('g11-ave-304', 3, T, 'Dans « Le campement se montrera [bientôt] derrière la colline », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« bientôt » ne change jamais et précise le verbe « se montrera » : il dit quand. C\'est un adverbe.'),
    V('g11-ave-305', 3, T, 'Dans « Nous dormons [chez] un berger avant de franchir le col », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« chez » introduit le groupe « un berger » : c\'est une préposition, un petit mot qui ne change jamais.'),
    V('g11-ave-306', 3, T, 'Dans « Maman a pris des photos [pendant] la traversée du lac », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« pendant » introduit le groupe « la traversée du lac » pour dire quand : c\'est une préposition.'),
    V('g11-ave-307', 3, T, 'Dans « Le radeau est solide [et] nous pouvons embarquer », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« et » relie deux propositions, « Le radeau est solide » et « nous pouvons embarquer » : conjonction de coordination.'),
    V('g11-ave-308', 3, T, 'Dans « [Dès que] le jour se lève, les oiseaux de la jungle chantent », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), '« Dès que » introduit la proposition « dès que le jour se lève » : c\'est une conjonction de subordination.'),
    V('g11-ave-309', 3, T, 'Dans « Les enfants avancent [prudemment] sur le pont de lianes », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« prudemment » ne change jamais et précise le verbe « avancent » : ils avancent comment ? C\'est un adverbe.'),
    V('g11-ave-310', 3, T, 'Dans « Les campeurs cuisinent [ensemble] près du feu », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« ensemble » ne change jamais et précise le verbe « cuisinent » : ils cuisinent comment ? ensemble. C\'est un adverbe.'),
    // Palier 4 : pièges (avant, devant, si, ni, pour + infinitif, pendant que, car)
    V('g11-ave-401', 4, T, 'Dans « Nous remplirons les gourdes [avant] la grande montée », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), 'Ici, « avant » est suivi du groupe « la grande montée », qu\'il introduit : c\'est une préposition.'),
    V('g11-ave-402', 4, T, 'Dans « Le guide marche [devant] et nous montre le chemin », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : « devant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « marche » en disant où : c\'est un adverbe.'),
    V('g11-ave-403', 4, T, 'Dans « La vue est [si] belle depuis le sommet », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « belle », comme « très » : c\'est un adverbe.'),
    V('g11-ave-404', 4, T, 'Dans « Les marcheurs n\'ont [ni] soif ni sommeil ce matin », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), '« ni » fait partie de « Mais où est donc Ornicar ? » : il relie « soif » et « sommeil ». Conjonction de coordination.'),
    V('g11-ave-405', 4, T, 'Dans « [Après] le repas, tout le camp chante autour du feu », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« Après » est suivi du groupe « le repas », qu\'il introduit : c\'est une préposition, et non un adverbe.'),
    V('g11-ave-406', 4, T, 'Dans « Les grimpeurs s\'encordent [pour] franchir le glacier », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« franchir » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. Il introduit ce groupe : préposition.'),
    V('g11-ave-407', 4, T, 'Dans « Je crois [que] la grotte a une seconde sortie », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« que » suit un verbe et introduit la proposition « que la grotte a une seconde sortie » : conjonction de subordination.'),
    V('g11-ave-408', 4, T, 'Dans « Le guide nous attend [dehors] avec les mules », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « attend » en disant où. C\'est un adverbe de lieu.'),
    V('g11-ave-409', 4, T, 'Dans « Je range les sacs [pendant que] mon frère gonfle le canot », quelle est la nature du groupe entre crochets ?', CSUB, sauf(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-ave-410', 4, T, 'Dans « Nous restons au camp, [car] la soupe est bientôt prête », quelle est la nature du mot entre crochets ?', CCOO, sauf(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » est dans « Mais où est donc Ornicar ? » : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-ave-101', 1, T, 'Dans « Un perroquet bavard accompagne les explorateurs », quelle est la nature du mot [bavard] ?', 'adjectif', sauf(NAT, 'adjectif'), '« bavard » décrit le nom « perroquet » et s\'accorde avec lui : une perruche bavarde. C\'est un adjectif.'),
    M.suj('g12-ave-102', 1, T, 'Dans « Au pied du rocher, près du campement, coule une petite source », quel est le sujet du verbe [coule] ?', 'une petite source', ['au pied du rocher','le campement', 'près du campement'], 'On dit « C\'est une petite source qui coule ». Le sujet est placé après le verbe, mais c\'est lui qui fait l\'action.'),
    M.typ('g12-ave-103', 1, T, 'Quel est le type de cette phrase : [Quel sentier mène au sommet de la montagne ?]', 'interrogative', sauf(TYP, 'interrogative'), 'La phrase pose une question et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-ave-104', 1, T, 'Dans « Ma tante a une vieille boussole et elle [la] nettoie », quelle est la nature du mot entre crochets ?', 'pronom', sauf(DP, 'pronom'), '« la » est collé au verbe « nettoie » et remplace « une vieille boussole » : c\'est un pronom.'),
    M.cod('g12-ave-105', 1, T, 'Dans « Le guide vérifie [les cordes] avant l\'escalade », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'Le guide vérifie quoi ? les cordes. On peut dire « il les vérifie » : ce groupe est le COD du verbe.'),
    M.coi('g12-ave-106', 1, T, 'Dans « Les explorateurs écrivent [à leurs amis] chaque semaine », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Ils écrivent à qui ? à leurs amis. Le petit mot « à » est là, et on dit « ils leur écrivent » : c\'est un COI.'),
    M.cc('g12-ave-107', 1, T, 'Dans « [Demain matin], nous traverserons le lac en pirogue », quelle est la fonction du groupe entre crochets ?', TEMPS, sauf(F7, TEMPS), 'Nous traverserons quand ? demain matin. On peut le supprimer ou le déplacer : complément circonstanciel de temps.'),
    M.att('g12-ave-108', 1, T, 'Dans « Le vieux pont de la rivière est [solide] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après le verbe « est », le mot dit comment est le pont : pont = solide. C\'est un attribut du sujet.'),
    M.pro('g12-ave-109', 1, T, 'Combien de propositions compte la phrase [Le feu s\'allume et la veillée commence] ?', 'deux', sauf(NB, 'deux'), 'Deux verbes conjugués, « s\'allume » et « commence » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-ave-110', 1, T, 'Dans « Le guide parle [calmement] aux enfants », quelle est la nature du mot entre crochets ?', ADV, sauf(INV, ADV), '« calmement » ne change jamais et précise le verbe « parle » : il parle comment ? calmement. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-ave-201', 2, T, 'Dans « Les campeurs déplient [leur] carte sur un rocher plat », quelle est la nature du mot entre crochets ?', 'déterminant', sauf(DP, 'déterminant'), '« leur » est suivi du nom « carte » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-ave-202', 2, T, 'Dans « Au-dessus de la vallée plane [un grand aigle] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, CC, ATT], 'On dit « C\'est un grand aigle qui plane ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-ave-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Les explorateurs ne voyagent jamais sans boussole.]', 'déclarative et négative', ['déclarative et affirmative', 'interrogative et négative', 'injonctive et négative'], 'La phrase raconte un fait et finit par un point : déclarative. « ne… jamais » encadre le verbe : elle est négative.'),
    M.cod('g12-ave-204', 2, T, 'Dans « Le singe attrape [une banane] dans le panier », quelle est la fonction du groupe entre crochets ?', COD, sauf(F5, COD), 'Le singe attrape quoi ? une banane. « Il l\'attrape » marche, et on ne peut pas déplacer ce groupe : c\'est le COD.'),
    M.coi('g12-ave-205', 2, T, 'Dans « Les enfants s\'occupent [des mules] chaque matin », quelle est la fonction du groupe entre crochets ?', COI, sauf(F6, COI), 'Ils s\'occupent de quoi ? des mules. « des » cache le petit mot « de », qui relie le verbe au complément : c\'est un COI.'),
    M.cc('g12-ave-206', 2, T, 'Dans « Les grimpeurs franchissent le torrent [avec prudence] », quelle est la fonction du groupe entre crochets ?', MAN, sauf(F7, MAN), 'Ils le franchissent comment ? avec prudence. On peut le supprimer : complément circonstanciel de manière.'),
    M.att('g12-ave-207', 2, T, 'Dans « Après dix ans d\'études, ma voisine est devenue [exploratrice] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après « est devenue », le mot dit ce qu\'est ma voisine : voisine = exploratrice. C\'est un attribut du sujet.'),
    M.rel('g12-ave-208', 2, T, 'Dans « La pirogue [que] nous louons appartient au pêcheur », quel est l\'antécédent du pronom relatif ?', 'pirogue', ['nous', 'louons', 'pêcheur'], 'Le nom juste avant « que » est « pirogue » : nous louons la pirogue. C\'est l\'antécédent.'),
    M.pro('g12-ave-209', 2, T, 'Comment est construite la phrase [Le rideau de lianes s\'écarte, une grotte secrète se dévoile] ?', JUX, sauf(ST, JUX), 'Deux verbes conjugués, « s\'écarte » et « se dévoile », séparés par une virgule sans mot de liaison : juxtaposées.'),
    M.inv('g12-ave-210', 2, T, 'Dans « Nous camperons au bord du lac [si] le temps reste doux », quelle est la nature du mot entre crochets ?', CSUB, sauf(INV, CSUB), '« si » introduit la proposition « si le temps reste doux », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-ave-301', 3, T, 'Dans « Le [rire] des enfants résonne dans la grotte », quelle est la nature du mot entre crochets ?', 'nom', sauf(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « rire » est un nom, et non le verbe « rire ». Le verbe, c\'est « résonne ».'),
    M.det('g12-ave-302', 3, T, 'Dans « Ces fleurs sont rares ; je [les] dessine dans mon carnet », quelle est la nature du mot entre crochets ?', 'pronom', sauf(DP, 'pronom'), 'Ici, « les » n\'est pas suivi d\'un nom : il est collé au verbe « dessine » et remplace « ces fleurs ». C\'est un pronom.'),
    M.typ('g12-ave-303', 3, T, 'Quel est le type de cette phrase : [Quel beau campement au bord de l\'eau !]', 'exclamative', sauf(TYP, 'exclamative'), 'La phrase exprime l\'admiration et finit par un point d\'exclamation, sans poser de question : elle est exclamative.'),
    M.cod('g12-ave-304', 3, T, 'Dans « Ce sommet, nous [le] voyons depuis notre tente », quelle est la fonction du mot entre crochets ?', COD, sauf(F5, COD), 'Nous voyons quoi ? le, qui remplace « ce sommet ». Un pronom « le, la, les » collé au verbe est un COD.'),
    M.coi('g12-ave-305', 3, T, 'Dans « Le berger salue la guide, et elle [lui] répond gaiement », quelle est la fonction du mot entre crochets ?', COI, sauf(F6, COI), 'On répond à quelqu\'un : elle répond à qui ? au berger. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-ave-306', 3, T, 'Dans « [À cause de la chaleur], les explorateurs partent avant l\'aube », quelle est la fonction du groupe entre crochets ?', CAUSE, sauf(F7, CAUSE), 'Ils partent si tôt pourquoi ? à cause de la chaleur. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-ave-307', 3, T, 'Quelle est la proposition relative dans la phrase [Les explorateurs remercient le pêcheur qui les guide] ?', 'qui les guide', ['les explorateurs remercient', 'le pêcheur', 'remercient le pêcheur'], 'La relative commence par « qui » et précise le nom « pêcheur » : c\'est « qui les guide ».'),
    M.pro('g12-ave-308', 3, T, 'Combien de propositions compte la phrase [Quand le guide siffle, les mules s\'arrêtent et les enfants descendent] ?', 'trois', sauf(NB, 'trois'), 'Trois verbes conjugués : « siffle », « s\'arrêtent » et « descendent ». La phrase a donc trois propositions.'),
    M.att('g12-ave-309', 3, T, 'Dans « Vu du sommet, le village semble [minuscule] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après « semble », le mot dit comment est le village : village = minuscule. C\'est un attribut du sujet.'),
    M.inv('g12-ave-310', 3, T, 'Dans « Le sentier passe [entre] deux rochers géants », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« entre » introduit le groupe « deux rochers géants » pour dire où passe le sentier : c\'est une préposition.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-ave-401', 4, T, 'Dans « Les perroquets volent [haut] au-dessus de la jungle », quelle est la nature du mot entre crochets ?', 'adverbe', sauf(NAT, 'adverbe'), 'Ici, « haut » précise le verbe « volent » et ne s\'accorde pas : on n\'écrit pas « hauts ». C\'est un adverbe.'),
    M.suj('g12-ave-402', 4, T, 'Dans « Voici le radeau que construisent [les enfants] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, COI, CC], 'Ce sont les enfants qui construisent : ce groupe est le sujet de « construisent », placé après lui.'),
    M.typ('g12-ave-403', 4, T, 'Quel est le type de cette phrase : [Ne lâchez pas la corde pendant la descente !]', 'injonctive', sauf(TYP, 'injonctive'), 'Le point d\'exclamation trompe : « lâchez » est à l\'impératif et donne une consigne. La phrase est injonctive.'),
    M.cod('g12-ave-404', 4, T, 'Dans « Les explorateurs marchent [six heures] chaque jour », quelle est la fonction du groupe entre crochets ?', CC, sauf(F5, CC), 'Ils marchent combien de temps ? six heures. Ce n\'est pas « quoi ? » : c\'est un complément circonstanciel, pas un COD.'),
    M.coi('g12-ave-405', 4, T, 'Dans « La guide [les] encourage pendant la montée », quelle est la fonction du mot entre crochets ?', COD, sauf(F6, COD), 'Piège : « les » n\'est pas « leur ». La guide encourage qui ? les, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-ave-406', 4, T, 'Dans « Ce matin, l\'exploratrice rencontre [un vieux berger] », quelle est la fonction du groupe entre crochets ?', COD, [ATT, SUJ, CC], '« rencontre » n\'est pas un verbe comme être ou sembler : l\'exploratrice n\'est pas le berger. Elle rencontre qui ? un vieux berger : COD.'),
    M.rel('g12-ave-407', 4, T, 'Dans « Les cordes du pont [qui] ont été remplacées sont neuves », quel est l\'antécédent du pronom relatif ?', 'cordes', ['pont', 'neuves', 'remplacées'], 'Piège : « ont été remplacées » est au féminin pluriel, il ne va pas avec « pont ». Ce sont les cordes qui ont été remplacées.'),
    M.pro('g12-ave-408', 4, T, 'Combien de propositions compte la phrase [Les grimpeurs espèrent atteindre le refuge avant la nuit] ?', 'une', sauf(NB, 'une'), '« atteindre » est un infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc une seule proposition.'),
    M.inv('g12-ave-409', 4, T, 'Dans « Nous traversons la forêt [sans] quitter le sentier », quelle est la nature du mot entre crochets ?', PREP, sauf(INV, PREP), '« quitter » est un infinitif : « sans » ne lance pas de proposition. Il introduit « quitter le sentier » : préposition.'),
    M.det('g12-ave-410', 4, T, 'Dans « Le capitaine [leur] prête ses jumelles pour observer l\'île », quelle est la nature du mot entre crochets ?', 'pronom', sauf(DP, 'pronom'), 'Piège : ici, « leur » n\'est pas devant un nom. Il est collé au verbe « prête » et remplace des personnes : c\'est un pronom.')
  ]);
})();
