/** Thème mystère : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'mystere';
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

  // Les mauvais choix : tous ceux de la liste, sauf la bonne réponse
  const autres = (liste, bonne) => liste.filter(x => x !== bonne);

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
  const QUE = [CSUB, 'pronom relatif', CCOO, 'pronom personnel'];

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

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    P('g9-mys-101', 1, T, 'Combien de propositions compte la phrase [Le détective ouvre son carnet et il note un indice] ?', 'deux', autres(NB, 'deux'), 'On compte deux verbes conjugués, « ouvre » et « note » : la phrase a donc deux propositions.'),
    P('g9-mys-102', 1, T, 'Combien de propositions compte la phrase [La jeune enquêtrice examine la serrure avec une grosse loupe] ?', 'une', autres(NB, 'une'), 'Le seul verbe conjugué est « examine ». Un verbe conjugué, une proposition, même si la phrase est longue.'),
    P('g9-mys-103', 1, T, 'Combien de propositions compte la phrase [Léa cherche, Tom fouille, Inès réfléchit] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « cherche », « fouille » et « réfléchit ». Cela fait trois propositions.'),
    P('g9-mys-104', 1, T, 'Combien de propositions compte la phrase [Notre club prépare un grand jeu de piste pour samedi] ?', 'une', autres(NB, 'une'), 'Il n\'y a qu\'un verbe conjugué, « prépare » : la phrase ne contient qu\'une proposition.'),
    P('g9-mys-105', 1, T, 'Combien de propositions compte la phrase [Le coffre s\'ouvre et une vieille carte apparaît] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « s\'ouvre » et « apparaît », donc deux propositions reliées par « et ».'),
    P('g9-mys-106', 1, T, 'Combien de propositions compte la phrase [Hugo déchiffre le code ; sa sœur recopie le message] ?', 'deux', autres(NB, 'deux'), 'De chaque côté du point-virgule, il y a un verbe conjugué : « déchiffre » et « recopie ». Deux propositions.'),
    P('g9-mys-107', 1, T, 'Combien de propositions compte la phrase [Depuis ce matin, la clé du grenier reste introuvable] ?', 'une', autres(NB, 'une'), 'Un seul verbe conjugué, « reste ». « Depuis ce matin » est un complément, pas une proposition.'),
    P('g9-mys-108', 1, T, 'Combien de propositions compte la phrase [Zoé lit le plan, Sacha compte les pas, Nina creuse, le trésor brille] ?', 'quatre', autres(NB, 'quatre'), 'Compte les verbes conjugués : lit, compte, creuse, brille. Quatre verbes, donc quatre propositions.'),
    P('g9-mys-109', 1, T, 'Combien de propositions compte la phrase [Mamie cherche ses lunettes, mais elle les porte sur le nez] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « cherche » et « porte » : deux propositions, reliées par « mais ».'),
    P('g9-mys-110', 1, T, 'Combien de propositions compte la phrase [Le chien renifle, il aboie, il gratte et la balle réapparaît] ?', 'quatre', autres(NB, 'quatre'), 'Quatre verbes conjugués : renifle, aboie, gratte, réapparaît. La phrase a donc quatre propositions.'),
    // Palier 2 : comment la phrase est construite
    P('g9-mys-201', 2, T, 'Comment est construite la phrase [La lampe s\'allume, le passage secret apparaît] ?', JUX, autres(ST, JUX), 'Deux verbes conjugués, « s\'allume » et « apparaît », séparés par une simple virgule : les propositions sont juxtaposées.'),
    P('g9-mys-202', 2, T, 'Comment est construite la phrase [Les enquêteurs suivent les flèches et ils arrivent à la fontaine] ?', COO, autres(ST, COO), 'Les deux verbes conjugués sont reliés par « et », une conjonction de coordination : les propositions sont coordonnées.'),
    P('g9-mys-203', 2, T, 'Comment est construite la phrase [Nous ouvrirons l\'enveloppe quand tout le monde sera là] ?', SUB, autres(ST, SUB), '« quand » introduit « quand tout le monde sera là », qui dépend de l\'autre proposition : c\'est une subordonnée.'),
    P('g9-mys-204', 2, T, 'Comment est construite la phrase [La gardienne du musée range les clés dans un tiroir] ?', UNE, autres(ST, UNE), 'On ne trouve qu\'un verbe conjugué, « range » : la phrase ne contient qu\'une seule proposition.'),
    P('g9-mys-205', 2, T, 'Comment est construite la phrase [Le message est court ; il tient sur une seule ligne] ?', JUX, autres(ST, JUX), 'Deux verbes conjugués, « est » et « tient », séparés par un point-virgule sans mot de liaison : elles sont juxtaposées.'),
    P('g9-mys-206', 2, T, 'Comment est construite la phrase [Je prends ma loupe, car ces empreintes sont minuscules] ?', COO, autres(ST, COO), '« car » fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    P('g9-mys-207', 2, T, 'Comment est construite la phrase [Tom sourit parce que son code reste secret] ?', SUB, autres(ST, SUB), '« parce que » introduit « parce que son code reste secret », qui dépend de « Tom sourit » : c\'est une subordonnée.'),
    P('g9-mys-208', 2, T, 'Comment est construite la phrase [L\'enquêtrice devine que le chat a déplacé la pelote] ?', SUB, autres(ST, SUB), 'Deux verbes conjugués, « devine » et « a déplacé ». « que » introduit la seconde proposition, qui dépend de la première.'),
    P('g9-mys-209', 2, T, 'Comment est construite la phrase [Ce matin, les jumeaux fabriquent une encre invisible au citron] ?', UNE, autres(ST, UNE), 'Le seul verbe conjugué est « fabriquent » : un verbe conjugué, donc une seule proposition.'),
    P('g9-mys-210', 2, T, 'Comment est construite la phrase [La piste s\'arrête ici, mais le trésor n\'est pas loin] ?', COO, autres(ST, COO), '« s\'arrête » et « est » sont conjugués. « mais » fait partie de la liste mais, ou, et, or, ni, car : propositions coordonnées.'),
    // Palier 3 : principale, subordonnée, indépendante ; mots de liaison
    P('g9-mys-301', 3, T, 'Combien de propositions compte la phrase [Quand la cloche sonne, les équipes partent et le jeu commence] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « sonne », « partent » et « commence ». La phrase a donc trois propositions.'),
    P('g9-mys-302', 3, T, 'Dans « [Lorsque le coffre s\'ouvre], tout le monde applaudit », quelle est la nature de la proposition entre crochets ?', PSUB, autres(NP, PSUB), '« Lorsque » est une conjonction de subordination : la proposition qu\'il introduit dépend de « tout le monde applaudit ».'),
    P('g9-mys-303', 3, T, 'Dans « [Les enfants rient] parce que l\'énigme cachait une blague », quelle est la nature de la proposition entre crochets ?', PPRI, autres(NP, PPRI), 'Cette proposition commande la subordonnée « parce que l\'énigme cachait une blague » : c\'est la proposition principale.'),
    P('g9-mys-304', 3, T, 'Dans « Le plan est déchiré, mais [Inès recolle les morceaux] », quelle est la nature de la proposition entre crochets ?', PIND, autres(NP, PIND), 'Elle est reliée à l\'autre par « mais » et ne dépend d\'aucune proposition : c\'est une proposition indépendante.'),
    P('g9-mys-305', 3, T, 'Dans « Nous trouverons la solution [si] nous relisons chaque indice », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« si » introduit la proposition « si nous relisons chaque indice », qui dépend de l\'autre : conjonction de subordination.'),
    P('g9-mys-306', 3, T, 'Dans « Hugo range sa loupe, [car] l\'enquête est terminée », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« car » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions indépendantes. Conjonction de coordination.'),
    P('g9-mys-307', 3, T, 'Combien de propositions compte la phrase [Si tu tournes la clé, tu entendras un déclic et une petite musique] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués : « tournes » et « entendras ». Ici, « et » relie deux noms, « déclic » et « musique », pas deux propositions.'),
    P('g9-mys-308', 3, T, 'Dans « [Le facteur dépose un colis] et les détectives l\'examinent », quelle est la nature de la proposition entre crochets ?', PIND, autres(NP, PIND), 'Les deux propositions sont reliées par « et » ; aucune ne dépend de l\'autre. Chacune est une proposition indépendante.'),
    P('g9-mys-309', 3, T, 'Dans « La maîtresse annonce [que le trésor se cache dans la cour] », quelle est la nature de la proposition entre crochets ?', PSUB, autres(NP, PSUB), 'Elle commence par la conjonction « que » et complète le verbe « annonce » : elle dépend de lui, c\'est une subordonnée.'),
    P('g9-mys-310', 3, T, 'Combien de propositions compte la phrase [Le gardien que nous interrogeons affirme qu\'il n\'a rien vu] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « interrogeons », « affirme » et « a vu ». La relative est glissée au milieu, et « n\'… rien » entoure l\'auxiliaire.'),
    // Palier 4 : pièges (infinitif, temps composé, virgules sans verbe, relative au milieu)
    P('g9-mys-401', 4, T, 'Combien de propositions compte la phrase [Les enquêteurs espèrent retrouver la bague avant midi] ?', 'une', autres(NB, 'une'), '« retrouver » est à l\'infinitif : il ne compte pas. Seul « espèrent » est conjugué, donc une seule proposition.'),
    P('g9-mys-402', 4, T, 'Combien de propositions compte la phrase [Le voisin a retrouvé son vélo derrière la haie] ?', 'une', autres(NB, 'une'), '« a retrouvé » est un seul verbe, au passé composé : l\'auxiliaire et le participe vont ensemble. Une seule proposition.'),
    P('g9-mys-403', 4, T, 'Combien de propositions compte la phrase [Dans son sac, Léa range une loupe, un carnet, une lampe et un crayon] ?', 'une', autres(NB, 'une'), 'Les virgules séparent des noms d\'objets, pas des verbes. Seul « range » est conjugué : une seule proposition.'),
    P('g9-mys-404', 4, T, 'Combien de propositions compte la phrase [Le garçon qui tient la carte guide toute l\'équipe] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués : « tient » et « guide ». La proposition « qui tient la carte » est glissée au milieu de l\'autre.'),
    P('g9-mys-405', 4, T, 'Comment est construite la phrase [Nous allons suivre la piste et ouvrir le coffre] ?', UNE, autres(ST, UNE), '« suivre » et « ouvrir » sont des infinitifs : ils ne comptent pas. Seul « allons » est conjugué : une proposition.'),
    P('g9-mys-406', 4, T, 'Combien de propositions compte la phrase [En entendant le signal, Tom court vers l\'arbre que Nina désigne] ?', 'deux', autres(NB, 'deux'), '« entendant » est un participe présent, pas un verbe conjugué : il ne compte pas. Restent « court » et « désigne » : deux propositions.'),
    P('g9-mys-407', 4, T, 'Comment est construite la phrase [Écoute, quelqu\'un frappe trois petits coups] ?', JUX, autres(ST, JUX), '« Écoute » est conjugué, à l\'impératif : il compte. Avec « frappe », cela fait deux propositions séparées par une virgule.'),
    P('g9-mys-408', 4, T, 'Dans « Le gardien affirme [que] la statue est revenue à sa place », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), 'Aucun nom ne se trouve juste avant « que » : il introduit la proposition « que la statue est revenue ». Conjonction de subordination.'),
    P('g9-mys-409', 4, T, 'Combien de propositions compte la phrase [Je crois que le message disparaîtra quand l\'encre séchera] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « crois », « disparaîtra » et « séchera ». Il y a donc trois propositions, même sans virgule.'),
    P('g9-mys-410', 4, T, 'Comment est construite la phrase [La boîte que mamie a rangée contient un secret] ?', SUB, autres(ST, SUB), 'Deux verbes conjugués : « a rangée » et « contient ». « que mamie a rangée » est une subordonnée glissée dans la principale.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : repérer le pronom relatif et son antécédent tout proche
    R('g10-mys-101', 1, T, 'Quel est le pronom relatif dans la phrase [Le détective qui habite Baker Street joue du violon] ?', 'qui', autres(PR, 'qui'), '« qui » suit le nom « détective » et le reprend : c\'est le pronom relatif. Les autres mots ne sont pas dans la phrase.'),
    R('g10-mys-102', 1, T, 'Quel est le pronom relatif dans la phrase [L\'énigme que je préfère parle d\'un perroquet] ?', 'que', autres(PR, 'que'), '« que » se trouve juste après le nom « énigme » et le reprend : c\'est le pronom relatif de la phrase.'),
    R('g10-mys-103', 1, T, 'Quel est le pronom relatif dans la phrase [Voici le tiroir où dort la vieille clé] ?', 'où', autres(PR, 'où'), '« où » reprend le nom « tiroir » et dit le lieu : la clé dort dans le tiroir. C\'est le pronom relatif.'),
    R('g10-mys-104', 1, T, 'Quel est le pronom relatif dans la phrase [Le trésor dont rêvent les enfants est bien caché] ?', 'dont', autres(PR, 'dont'), '« dont » reprend le nom « trésor » : les enfants rêvent du trésor. C\'est le pronom relatif de la phrase.'),
    R('g10-mys-105', 1, T, 'Quel est le pronom relatif dans la phrase [Nous remercions la voisine qui a retrouvé notre chat] ?', 'qui', autres(PR, 'qui'), '« qui » est placé juste après le nom « voisine » et le reprend : c\'est le pronom relatif.'),
    R('g10-mys-106', 1, T, 'Dans « Le carnet [que] Léa remplit appartient au club », quel est l\'antécédent du pronom relatif ?', 'carnet', ['club', 'remplit', 'appartient'], 'Le nom placé juste avant « que » est « carnet » : Léa remplit le carnet. C\'est l\'antécédent.'),
    R('g10-mys-107', 1, T, 'Dans « Mon frère dessine un plan [qui] montre la cachette », quel est l\'antécédent du pronom relatif ?', 'plan', ['frère', 'cachette', 'montre'], 'Juste avant « qui », il y a le nom « plan » : c\'est le plan qui montre la cachette. C\'est l\'antécédent.'),
    R('g10-mys-108', 1, T, 'Dans « J\'aime les énigmes [qui] finissent par une surprise », quel est l\'antécédent du pronom relatif ?', 'énigmes', ['surprise', 'finissent', 'aime'], 'Le nom juste avant « qui » est « énigmes » : ce sont les énigmes qui finissent par une surprise.'),
    R('g10-mys-109', 1, T, 'Dans « Nous visitons le grenier [où] dorment de vieilles malles », quel est l\'antécédent du pronom relatif ?', 'grenier', ['malles', 'dorment', 'nous'], 'Le nom juste avant « où » est « grenier » : les malles dorment dans le grenier. C\'est l\'antécédent.'),
    R('g10-mys-110', 1, T, 'Dans « Voici la loupe [que] ma tante m\'a offerte », quel est l\'antécédent du pronom relatif ?', 'loupe', ['tante', 'offerte', 'voici'], 'Juste avant « que », on lit le nom « loupe » : ma tante m\'a offert la loupe. C\'est l\'antécédent.'),
    // Palier 2 : délimiter la relative ; antécédent suivi d'un adjectif
    R('g10-mys-201', 2, T, 'Quelle est la proposition relative dans la phrase [Le coffre qui brille au soleil attire les curieux] ?', 'qui brille au soleil', ['le coffre', 'attire les curieux', 'le coffre attire les curieux'], 'La relative commence par le pronom « qui » et donne une précision sur « coffre » : « qui brille au soleil ».'),
    R('g10-mys-202', 2, T, 'Quelle est la proposition relative dans la phrase [Les enfants suivent la piste que Sacha a tracée] ?', 'que Sacha a tracée', ['les enfants suivent', 'la piste', 'suivent la piste'], 'Elle commence par « que » et précise le nom « piste » : la relative est « que Sacha a tracée ».'),
    R('g10-mys-203', 2, T, 'Quelle est la proposition relative dans la phrase [L\'enquêtrice dont je connais la fille adore les codes] ?', 'dont je connais la fille', ['l\'enquêtrice', 'adore les codes', 'l\'enquêtrice adore les codes'], 'Elle commence par « dont » et précise le nom « enquêtrice » : la relative est « dont je connais la fille ».'),
    R('g10-mys-204', 2, T, 'Quelle est la proposition relative dans la phrase [Nous fouillons la cabane où se trouve le dernier indice] ?', 'où se trouve le dernier indice', ['nous fouillons la cabane', 'nous fouillons', 'la cabane'], 'Elle commence par « où » et précise le nom « cabane » : la relative est « où se trouve le dernier indice ».'),
    R('g10-mys-205', 2, T, 'Dans « Il ramasse un bouton doré [qui] traîne sous la table », quel est l\'antécédent du pronom relatif ?', 'bouton', ['doré', 'table', 'ramasse'], '« doré » est un adjectif : l\'antécédent est un nom. C\'est le bouton qui traîne, donc l\'antécédent est « bouton ».'),
    R('g10-mys-206', 2, T, 'Dans « Les détectives relisent les notes [que] le gardien leur donne », quel est l\'antécédent du pronom relatif ?', 'notes', ['détectives', 'gardien', 'relisent'], 'Le nom juste avant « que » est « notes » : le gardien leur donne les notes. C\'est l\'antécédent du pronom relatif.'),
    R('g10-mys-207', 2, T, 'Dans « La boîte ronde [dont] le couvercle est bleu cache une bille », quel est l\'antécédent du pronom relatif ?', 'boîte', ['couvercle', 'ronde', 'bille'], '« ronde » est un adjectif qui décrit la boîte. L\'antécédent est le nom « boîte » : le couvercle de la boîte est bleu.'),
    R('g10-mys-208', 2, T, 'Dans « Le parc [où] nous jouons demain cache dix enveloppes », quel est l\'antécédent du pronom relatif ?', 'parc', ['enveloppes', 'demain', 'nous'], 'Le nom juste avant « où » est « parc » : nous jouons demain dans le parc. C\'est l\'antécédent.'),
    R('g10-mys-209', 2, T, 'Quelle est la proposition relative dans la phrase [Le code que la classe invente utilise des chiffres] ?', 'que la classe invente', ['le code', 'utilise des chiffres', 'le code utilise des chiffres'], 'Elle commence par « que » et précise le nom « code » : la relative est « que la classe invente ».'),
    R('g10-mys-210', 2, T, 'Dans « Papa possède un cadenas ancien [qui] s\'ouvre avec quatre chiffres », quel est l\'antécédent du pronom relatif ?', 'cadenas', ['ancien', 'chiffres', 'papa'], '« ancien » est un adjectif. Le nom repris par « qui » est « cadenas » : c\'est le cadenas qui s\'ouvre avec quatre chiffres.'),
    // Palier 3 : supprimer la relative, dire ce qu'elle précise
    R('g10-mys-301', 3, T, 'Si on supprime la relative de la phrase [La clé qui ouvre le coffre dort sous un pot de fleurs], que reste-t-il ?', 'La clé dort sous un pot de fleurs', ['La clé ouvre le coffre', 'Qui ouvre le coffre', 'La clé qui ouvre le coffre'], 'On enlève « qui ouvre le coffre » et la phrase reste correcte : « La clé dort sous un pot de fleurs ».'),
    R('g10-mys-302', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le message que je lis est codé.', ['Je lis que le message est codé.', 'Je lis le message codé.', 'Le message est codé et je le lis.'], 'Dans « Le message que je lis », « que » suit le nom « message » et le reprend : c\'est un pronom relatif.'),
    R('g10-mys-303', 3, T, 'Dans « La loupe qui grossit dix fois révèle une empreinte », quel mot la relative [qui grossit dix fois] précise-t-elle ?', 'le nom loupe', ['le verbe révèle', 'le nom empreinte', 'le verbe grossit'], 'La relative joue le rôle d\'un adjectif : elle précise le nom placé juste avant « qui », c\'est-à-dire « loupe ».'),
    R('g10-mys-304', 3, T, 'Si on supprime la relative de la phrase [Les équipes qui ont trouvé trois indices passeront à l\'étape suivante], que reste-t-il ?', 'Les équipes passeront à l\'étape suivante', ['Les équipes ont trouvé trois indices', 'Qui ont trouvé trois indices', 'Les équipes qui ont trouvé trois indices'], 'On retire « qui ont trouvé trois indices » : il reste « Les équipes passeront à l\'étape suivante », une phrase correcte.'),
    R('g10-mys-305', 3, T, 'Dans « La guide tend aux visiteurs une enveloppe [qui] contient un rébus », quel est l\'antécédent du pronom relatif ?', 'enveloppe', ['guide', 'visiteurs', 'contient'], 'Le nom juste avant « qui » est « enveloppe » : c\'est l\'enveloppe qui contient un rébus. C\'est l\'antécédent.'),
    R('g10-mys-306', 3, T, 'Quelle est la proposition relative dans la phrase [Dès que la cloche sonne, nous cherchons la lanterne que Tom a cachée] ?', 'que Tom a cachée', ['dès que la cloche sonne', 'nous cherchons la lanterne', 'nous cherchons'], '« dès que la cloche sonne » est une subordonnée, mais pas une relative. La relative commence par « que » après « lanterne ».'),
    R('g10-mys-307', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'La statue que le gardien cherche réapparaîtra.', ['Le gardien pense que la statue réapparaîtra.', 'Le gardien cherche la statue.', 'La statue réapparaîtra et le gardien sourira.'], 'Ici, « que » suit le nom « statue » et le reprend : pronom relatif. Dans « pense que », aucun nom n\'est placé avant.'),
    R('g10-mys-308', 3, T, 'Dans « Celui [qui] trouvera la clé gagnera le grand prix », quel est l\'antécédent du pronom relatif ?', 'celui', ['clé', 'prix', 'trouvera'], 'Ici, l\'antécédent n\'est pas un nom mais le pronom « Celui », placé juste avant « qui » : c\'est celui qui trouvera la clé.'),
    R('g10-mys-309', 3, T, 'Dans « Nous reviendrons le jour [où] le brouillard quittera le parc », quel est l\'antécédent du pronom relatif ?', 'jour', ['brouillard', 'parc', 'reviendrons'], 'Ici, « où » ne dit pas un lieu mais un moment : le brouillard quittera le parc ce jour-là. L\'antécédent est le nom « jour ».'),
    R('g10-mys-310', 3, T, 'Si on supprime la relative de la phrase [Le plan que mon grand-père m\'a donné indique un puits], que reste-t-il ?', 'Le plan indique un puits', ['Mon grand-père m\'a donné le plan', 'Que mon grand-père m\'a donné', 'Le plan que mon grand-père m\'a donné'], 'On retire « que mon grand-père m\'a donné » : il reste « Le plan indique un puits », une phrase qui tient seule.'),
    // Palier 4 : pièges (que conjonction, antécédent repéré par l'accord, relative longue)
    R('g10-mys-401', 4, T, 'Dans « La détective annonce [que] l\'énigme est résolue », quelle est la nature du mot entre crochets ?', CSUB, autres(QUE, CSUB), 'Aucun nom n\'est placé juste avant « que » : il ne reprend rien. C\'est une conjonction de subordination, pas un pronom relatif.'),
    R('g10-mys-402', 4, T, 'Dans « L\'énigme [que] la détective résout est amusante », quelle est la nature du mot entre crochets ?', 'pronom relatif', autres(QUE, 'pronom relatif'), 'Ici, « que » suit le nom « énigme » et le reprend : la détective résout l\'énigme. C\'est un pronom relatif.'),
    R('g10-mys-403', 4, T, 'Dans « Les pages du carnet [que] tu as numérotées sont en ordre », quel est l\'antécédent du pronom relatif ?', 'pages', ['carnet', 'ordre', 'numérotées'], 'Piège : le nom juste avant est « carnet », mais « numérotées » est au féminin pluriel. Tu as numéroté les pages.'),
    R('g10-mys-404', 4, T, 'Dans « Je garde le coffret à bijoux [que] ma marraine m\'a prêté », quel est l\'antécédent du pronom relatif ?', 'coffret', ['bijoux', 'marraine', 'prêté'], 'Piège : « prêté » est au singulier, il ne va pas avec « bijoux ». Ma marraine m\'a prêté le coffret : c\'est l\'antécédent.'),
    R('g10-mys-405', 4, T, 'Dans « Les enfants espèrent [que] le trésor contient des bonbons », quelle est la nature du mot entre crochets ?', CSUB, autres(QUE, CSUB), 'Juste avant « que », il y a un verbe, « espèrent », et non un nom : « que » ne reprend rien. Conjonction de subordination.'),
    R('g10-mys-406', 4, T, 'Si on supprime la relative de la phrase [La dame que tu vois près du kiosque organise le jeu], que reste-t-il ?', 'La dame organise le jeu', ['Tu vois la dame près du kiosque', 'La dame que tu vois', 'Que tu vois près du kiosque'], 'La relative va jusqu\'à « kiosque » : « que tu vois près du kiosque ». Sans elle, il reste « La dame organise le jeu ».'),
    R('g10-mys-407', 4, T, 'Dans « Le cousin avec [qui] Nina a résolu l\'énigme habite près du port », quel est l\'antécédent du pronom relatif ?', 'cousin', ['résolu', 'énigme', 'port'], 'Piège : la préposition « avec » sépare le nom du pronom. Nina a résolu l\'énigme avec le cousin : l\'antécédent est « cousin ».'),
    R('g10-mys-408', 4, T, 'Dans « La pièce [où] travaillent les enquêteurs sent bon la cire », quel est l\'antécédent du pronom relatif ?', 'pièce', ['enquêteurs', 'travaillent', 'cire'], 'Le nom juste avant « où » est « pièce ». « enquêteurs » vient après le pronom : c\'est le sujet de « travaillent ».'),
    R('g10-mys-409', 4, T, 'Quelle est la proposition relative dans la phrase [L\'indice que les jumeaux ont découvert sous le banc mène au vieux kiosque à musique du parc] ?', 'que les jumeaux ont découvert sous le banc', ['l\'indice mène au vieux kiosque à musique du parc', 'mène au vieux kiosque à musique du parc', 'l\'indice'], 'La relative va de « que » jusqu\'à « banc » : « sous le banc » dit où l\'indice a été découvert. Il reste « L\'indice mène au vieux kiosque à musique du parc ».'),
    R('g10-mys-410', 4, T, 'Dans « Tu vois la trappe [que] Nina montre du doigt ? », quelle est la nature du mot entre crochets ?', 'pronom relatif', autres(QUE, 'pronom relatif'), '« que » suit le nom « trappe » et le reprend : Nina montre la trappe. C\'est un pronom relatif, même dans une question.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : cas nets
    V('g11-mys-101', 1, T, 'Dans « Ce coffre est [très] lourd pour deux enfants », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« très » ne change jamais et nuance l\'adjectif « lourd » : lourd, et même très lourd. C\'est un adverbe.'),
    V('g11-mys-102', 1, T, 'Dans « Le Fantôme de Canterville rôde [sous] les toits », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« sous » introduit le groupe « les toits » pour dire où rôde le fantôme : c\'est une préposition.'),
    V('g11-mys-103', 1, T, 'Dans « Le code est court, [mais] personne ne le devine », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« mais » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-mys-104', 1, T, 'Dans « Nous partirons [quand] le plan sera recopié », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« quand » introduit la proposition « quand le plan sera recopié » : c\'est une conjonction de subordination.'),
    V('g11-mys-105', 1, T, 'Dans « Inès tourne [doucement] la poignée de la malle », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« doucement » ne change jamais et précise le verbe « tourne » : elle tourne comment ? doucement. C\'est un adverbe.'),
    V('g11-mys-106', 1, T, 'Dans « Tom éclaire le placard [avec] sa lampe de poche », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« avec » introduit le groupe « sa lampe de poche » : c\'est une préposition, comme à, de, dans, pour ou sans.'),
    V('g11-mys-107', 1, T, 'Dans « Cherches-tu la bague au salon [ou] à la cuisine ? », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« ou » sans accent (on peut dire « ou bien ») relie « au salon » et « à la cuisine » : c\'est une conjonction de coordination.'),
    V('g11-mys-108', 1, T, 'Dans « Zoé applaudit [parce que] son équipe trouve la réponse », quelle est la nature du groupe entre crochets ?', CSUB, autres(INV, CSUB), '« parce que » introduit la proposition « parce que son équipe trouve la réponse » : conjonction de subordination.'),
    V('g11-mys-109', 1, T, 'Dans « Nous jouons [souvent] aux détectives dans le jardin », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« souvent » ne change jamais et précise le verbe « jouons » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-mys-110', 1, T, 'Dans « Sacha observe [et] dessine chaque empreinte du couloir », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« et » relie les deux verbes « observe » et « dessine » : c\'est une conjonction de coordination, comme mais, ou, car.'),
    // Palier 2
    V('g11-mys-201', 2, T, 'Dans « Le club prépare une surprise [pour] les nouveaux membres », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« pour » introduit le groupe « les nouveaux membres » : c\'est une préposition. Elle ne relie pas deux propositions.'),
    V('g11-mys-202', 2, T, 'Dans « Le message apparaît [lorsque] la feuille chauffe », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« lorsque » introduit la proposition « lorsque la feuille chauffe » : c\'est une conjonction de subordination.'),
    V('g11-mys-203', 2, T, 'Dans « Cette énigme est [assez] facile pour les petits », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« assez » ne change jamais et nuance l\'adjectif « facile » : un adverbe peut préciser un adjectif, comme « très ».'),
    V('g11-mys-204', 2, T, 'Dans « Léa relit le plan, [car] un détail lui échappe », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« car » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. Conjonction de coordination.'),
    V('g11-mys-205', 2, T, 'Dans « Le chat traverse la pièce [sans] bruit », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« sans » introduit le mot « bruit » pour dire comment le chat traverse la pièce : c\'est une préposition.'),
    V('g11-mys-206', 2, T, 'Dans « [Si] tu inverses les lettres, tu liras un prénom », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« Si » introduit la proposition « si tu inverses les lettres », qui dépend de l\'autre : conjonction de subordination.'),
    V('g11-mys-207', 2, T, 'Dans « Le gardien ferme [toujours] la vitrine à clé », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« toujours » ne change jamais et précise le verbe « ferme » : il dit quand. C\'est un adverbe de temps.'),
    V('g11-mys-208', 2, T, 'Dans « Le vieux plan n\'indique ni le nord [ni] le sud », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« ni » fait partie de la liste mais, ou, et, or, ni, car : il relie « le nord » et « le sud ». Conjonction de coordination.'),
    V('g11-mys-209', 2, T, 'Dans « Les flèches bleues mènent [vers] le vieux lavoir », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« vers » introduit le groupe « le vieux lavoir » pour dire où mènent les flèches : c\'est une préposition.'),
    V('g11-mys-210', 2, T, 'Dans « [Comme] la piste est longue, nous emportons un goûter », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« Comme » introduit la proposition « comme la piste est longue », qui donne la cause : conjonction de subordination.'),
    // Palier 3
    V('g11-mys-301', 3, T, 'Dans « La clé devait être dans le tiroir, [or] le tiroir est vide », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), '« or » fait partie de la liste mais, ou, et, or, ni, car : il relie deux propositions. C\'est une conjonction de coordination.'),
    V('g11-mys-302', 3, T, 'Dans « [Selon] le gardien, la statue a changé de place cette nuit », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« Selon » ne change jamais et introduit le groupe « le gardien » : c\'est une préposition, même placée en tête de phrase.'),
    V('g11-mys-303', 3, T, 'Dans « [Puisque] tu connais le code, ouvre le cadenas », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« Puisque » introduit la proposition « puisque tu connais le code » : c\'est une conjonction de subordination.'),
    V('g11-mys-304', 3, T, 'Dans « Nous chercherons la clé, [puis] nous ouvrirons la malle », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« puis » relie deux propositions, mais il n\'est pas dans la liste mais, ou, et, or, ni, car : il dit quand. C\'est un adverbe de temps.'),
    V('g11-mys-305', 3, T, 'Dans « Les détectives attendent le signal [auprès de] la fontaine », quelle est la nature du groupe entre crochets ?', PREP, autres(INV, PREP), '« auprès de » forme un seul bloc qui introduit le groupe « la fontaine » : c\'est une locution prépositionnelle, qui a la nature d\'une préposition.'),
    V('g11-mys-306', 3, T, 'Dans « Nina a trouvé une bille [pendant] la fouille du grenier », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« pendant » introduit le groupe « la fouille du grenier » pour dire quand : c\'est une préposition.'),
    V('g11-mys-307', 3, T, 'Dans « Le tiroir secret glisse [vraiment] lentement hors du bureau », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« vraiment » ne change jamais et nuance un autre adverbe, « lentement » : un adverbe peut préciser un adverbe. C\'est un adverbe.'),
    V('g11-mys-308', 3, T, 'Dans « [Dès que] le sifflet retentit, les équipes s\'élancent », quelle est la nature du groupe entre crochets ?', CSUB, autres(INV, CSUB), '« Dès que » introduit la proposition « dès que le sifflet retentit » : c\'est une conjonction de subordination.'),
    V('g11-mys-309', 3, T, 'Dans « Le rébus est long, [donc] nous le lisons à deux », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« donc » peut changer de place dans la proposition (« nous le lisons donc », « donc nous le lisons ») : c\'est un adverbe, pas une conjonction de coordination.'),
    V('g11-mys-310', 3, T, 'Dans « Mamie cherche [partout] son étui à lunettes », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« partout » ne change jamais et n\'introduit aucun groupe : il précise le verbe « cherche » en disant où. C\'est un adverbe.'),
    // Palier 4 : pièges (avant, derrière, si, pour, que, car)
    V('g11-mys-401', 4, T, 'Dans « Nous relirons tous les indices [avant] le goûter », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), 'Ici, « avant » est suivi du groupe « le goûter », qu\'il introduit : c\'est une préposition.'),
    V('g11-mys-402', 4, T, 'Dans « Tom a trouvé la clé à midi ; Léa l\'avait vue [avant] », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « avait vue » : c\'est un adverbe.'),
    V('g11-mys-403', 4, T, 'Dans « Ton nouveau code secret est [si] malin ! », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), 'Piège : ici, « si » n\'introduit pas de proposition. Il nuance l\'adjectif « malin », comme « très » : c\'est un adverbe.'),
    V('g11-mys-404', 4, T, 'Dans « Les enfants avancent et le chien trotte [derrière] », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), 'Piège : « derrière » n\'est suivi d\'aucun groupe. Il précise le verbe « trotte » en disant où : c\'est un adverbe.'),
    V('g11-mys-405', 4, T, 'Dans « Le chaton se glisse [derrière] le rideau du salon », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), 'Cette fois, « derrière » est suivi du groupe « le rideau du salon », qu\'il introduit : c\'est une préposition.'),
    V('g11-mys-406', 4, T, 'Dans « Léa plisse les yeux [pour] lire les petites lettres », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« lire » est un infinitif, pas un verbe conjugué : « pour » ne lance pas de proposition. Il introduit « lire » : préposition.'),
    V('g11-mys-407', 4, T, 'Dans « Je parie [que] la clé est dans ta poche », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« que » suit un verbe et introduit la proposition « que la clé est dans ta poche » : conjonction de subordination.'),
    V('g11-mys-408', 4, T, 'Dans « Le gardien attend [dehors] sous le grand porche », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« dehors » n\'introduit aucun groupe : il précise le verbe « attend » en disant où. C\'est un adverbe de lieu.'),
    V('g11-mys-409', 4, T, 'Dans « Nous recopions le code [pendant que] Sacha surveille la porte », quelle est la nature du groupe entre crochets ?', CSUB, autres(INV, CSUB), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition. Conjonction de subordination.'),
    V('g11-mys-410', 4, T, 'Dans « Le jeu continue dans le salon, [car] il pleut sur le jardin », quelle est la nature du mot entre crochets ?', CCOO, autres(INV, CCOO), 'Piège : « parce que » est une conjonction de subordination, mais « car » fait partie de la liste mais, ou, et, or, ni, car : coordination.')
  ]);

  LettresBank.add('gram-12', [
    // Palier 1
    M.nat('g12-mys-101', 1, T, 'Dans « Un perroquet bavard répète le mot de passe », quelle est la nature du mot [bavard] ?', 'adjectif', autres(NAT, 'adjectif'), '« bavard » décrit le nom « perroquet » et s\'accorde avec lui : une perruche bavarde. C\'est un adjectif.'),
    M.suj('g12-mys-102', 1, T, 'Dans « Chaque soir, une petite lanterne brille sur le rebord », quel est le sujet du verbe [brille] ?', 'une petite lanterne', ['chaque soir', 'le rebord', 'sur le rebord'], 'On dit « C\'est une petite lanterne qui brille ». Le sujet est placé juste avant le verbe.'),
    M.typ('g12-mys-103', 1, T, 'Quel est le type de cette phrase : [Qui a lu les aventures d\'Arsène Lupin ?]', 'interrogative', autres(TYP, 'interrogative'), 'La phrase pose une question avec « Qui » et se termine par un point d\'interrogation : elle est interrogative.'),
    M.det('g12-mys-104', 1, T, 'Dans « Ma sœur trouve une bille et elle [la] glisse dans sa poche », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], '« la » est collé au verbe « glisse » et remplace « une bille » : c\'est un pronom.'),
    M.cod('g12-mys-105', 1, T, 'Dans « La gardienne compte [les tableaux] avant la fermeture », quelle est la fonction du groupe entre crochets ?', COD, autres(F5, COD), 'La gardienne compte quoi ? les tableaux. On peut dire « elle les compte » : ce groupe est le COD du verbe.'),
    M.coi('g12-mys-106', 1, T, 'Dans « Les détectives écrivent [à leurs amis] chaque semaine », quelle est la fonction du groupe entre crochets ?', COI, autres(F6, COI), 'Ils écrivent à qui ? à leurs amis. Le petit mot « à » est là, et on dit « ils leur écrivent » : c\'est un COI.'),
    M.cc('g12-mys-107', 1, T, 'Dans « [Demain matin], nous ouvrirons la malle du grenier », quelle est la fonction du groupe entre crochets ?', TEMPS, autres(F7, TEMPS), 'Nous ouvrirons la malle quand ? demain matin. On peut le supprimer ou le déplacer : complément circonstanciel de temps.'),
    M.att('g12-mys-108', 1, T, 'Dans « Le cadenas du vieux coffre est [minuscule] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CC], 'Après le verbe « est », le mot dit comment est le cadenas : cadenas = minuscule. C\'est un attribut du sujet.'),
    M.pro('g12-mys-109', 1, T, 'Combien de propositions compte la phrase [La cloche sonne et la chasse au trésor commence] ?', 'deux', autres(NB, 'deux'), 'Deux verbes conjugués, « sonne » et « commence » : la phrase a deux propositions, reliées par « et ».'),
    M.inv('g12-mys-110', 1, T, 'Dans « Le tiroir s\'ouvre [facilement] avec cette petite clé », quelle est la nature du mot entre crochets ?', ADV, autres(INV, ADV), '« facilement » ne change jamais et précise le verbe « s\'ouvre » : il s\'ouvre comment ? facilement. C\'est un adverbe.'),
    // Palier 2
    M.det('g12-mys-201', 2, T, 'Dans « Les jumeaux cachent [leur] boîte sous l\'escalier », quelle est la nature du mot entre crochets ?', 'déterminant', ['pronom', 'nom', 'adverbe'], '« leur » est suivi du nom « boîte » qu\'il accompagne : c\'est un déterminant, comme « notre » ou « votre ».'),
    M.suj('g12-mys-202', 2, T, 'Dans « Au milieu du jardin se dresse [une cabane en bois] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, CC, ATT], 'On dit « C\'est une cabane en bois qui se dresse ». Même placé après le verbe, ce groupe est le sujet.'),
    M.typ('g12-mys-203', 2, T, 'Quels sont le type et la forme de cette phrase : [Le perroquet ne répète jamais le bon code.]', 'déclarative et négative', ['déclarative et affirmative', 'interrogative et négative', 'impérative et négative'], 'La phrase raconte un fait et finit par un point : déclarative. « ne… jamais » encadre le verbe : elle est négative.'),
    M.cod('g12-mys-204', 2, T, 'Dans « Le chien déterre [un vieil os] près du rosier », quelle est la fonction du groupe entre crochets ?', COD, autres(F5, COD), 'Le chien déterre quoi ? un vieil os. « Il le déterre » marche, et on ne peut pas le déplacer : c\'est le COD.'),
    M.coi('g12-mys-205', 2, T, 'Dans « Mon cousin se souvient [du mot de passe] sans hésiter », quelle est la fonction du groupe entre crochets ?', COI, autres(F6, COI), 'Il se souvient de quoi ? du mot de passe. « du » contient le petit mot « de », qui relie le verbe au complément : COI.'),
    M.cc('g12-mys-206', 2, T, 'Dans « Inès recopie le message codé [avec patience] », quelle est la fonction du groupe entre crochets ?', MAN, autres(F7, MAN), 'Elle le recopie comment ? avec patience. On peut le supprimer : c\'est un complément circonstanciel de manière.'),
    M.att('g12-mys-207', 2, T, 'Dans « Grâce à ses lectures, Sacha est devenu [un vrai détective] », quelle est la fonction du groupe entre crochets ?', ATT, [COD, SUJ, CC], 'Après « est devenu », le groupe dit ce qu\'est Sacha : Sacha = un vrai détective. C\'est un attribut du sujet.'),
    M.rel('g12-mys-208', 2, T, 'Dans « Le sentier [que] nous suivons longe la rivière », quel est l\'antécédent du pronom relatif ?', 'sentier', ['nous', 'suivons', 'rivière'], 'Le nom juste avant « que » est « sentier » : nous suivons le sentier. C\'est l\'antécédent.'),
    M.pro('g12-mys-209', 2, T, 'Comment est construite la phrase [Le rideau bouge, un chaton apparaît] ?', JUX, autres(ST, JUX), 'Deux verbes conjugués, « bouge » et « apparaît », séparés par une virgule sans mot de liaison : propositions juxtaposées.'),
    M.inv('g12-mys-210', 2, T, 'Dans « Tu trouveras la cachette [si] tu comptes vingt pas », quelle est la nature du mot entre crochets ?', CSUB, autres(INV, CSUB), '« si » introduit la proposition « si tu comptes vingt pas », qui dépend de l\'autre : conjonction de subordination.'),
    // Palier 3
    M.nat('g12-mys-301', 3, T, 'Dans « Le [goûter] des enquêteurs attend dans le panier », quelle est la nature du mot entre crochets ?', 'nom', autres(NAT, 'nom'), 'Le déterminant « Le » est devant : ici, « goûter » est un nom, et non le verbe « goûter ».'),
    M.det('g12-mys-302', 3, T, 'Dans « Ces empreintes sont nettes ; Zoé [les] mesure avec soin », quelle est la nature du mot entre crochets ?', 'pronom', ['déterminant', 'nom', 'adverbe'], 'Ici, « mesure » est un verbe : « les » est collé à lui et remplace « ces empreintes ». C\'est un pronom.'),
    M.typ('g12-mys-303', 3, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Quelle belle cachette nous avons trouvée derrière la bibliothèque !]', 'déclarative', autres(TYP, 'déclarative'), 'L\'exclamation est une forme, pas un type : la phrase donne une information (déclarative) en criant l\'admiration (forme exclamative).'),
    M.cod('g12-mys-304', 3, T, 'Dans « Ce rébus, nous [le] résolvons en deux minutes », quelle est la fonction du mot entre crochets ?', COD, autres(F5, COD), 'Nous résolvons quoi ? « le », qui remplace « ce rébus ». Ici, ce pronom placé devant le verbe est un COD.'),
    M.coi('g12-mys-305', 3, T, 'Dans « Le gardien pose une question, et Léa [lui] répond », quelle est la fonction du mot entre crochets ?', COI, autres(F6, COI), 'On répond à quelqu\'un : Léa répond à qui ? au gardien. « lui » veut dire « à lui » : c\'est un COI.'),
    M.cc('g12-mys-306', 3, T, 'Dans « [À cause d\'un courant d\'air], la carte s\'envole du bureau », quelle est la fonction du groupe entre crochets ?', CAUSE, autres(F7, CAUSE), 'La carte s\'envole pourquoi ? à cause d\'un courant d\'air. On peut le supprimer : complément circonstanciel de cause.'),
    M.rel('g12-mys-307', 3, T, 'Quelle est la proposition relative dans la phrase [Le libraire qui nous a prêté ce vieux plan tient la boutique voisine] ?', 'qui nous a prêté ce vieux plan', ['le libraire tient la boutique voisine', 'tient la boutique voisine', 'le libraire'], 'La relative commence par « qui », précise « libraire » et s\'arrête avant le verbe « tient » : « qui nous a prêté ce vieux plan ».'),
    M.pro('g12-mys-308', 3, T, 'Combien de propositions compte la phrase [Lorsque la boîte s\'ouvre, une musique joue et une danseuse tourne] ?', 'trois', autres(NB, 'trois'), 'Trois verbes conjugués : « s\'ouvre », « joue » et « tourne ». La phrase a donc trois propositions.'),
    M.att('g12-mys-309', 3, T, 'Dans « Après la pluie, les traces de pas paraissent [plus nettes] », quelle est la fonction du groupe entre crochets ?', ATT, [COD, SUJ, CC], 'Après « paraissent », le groupe dit comment sont les traces : traces = plus nettes. C\'est un attribut du sujet.'),
    M.inv('g12-mys-310', 3, T, 'Dans « Une fausse piste se cache [parmi] les dix indices », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« parmi » introduit le groupe « les dix indices » : c\'est une préposition, comme dans, sous ou avec.'),
    // Palier 4 : pièges mélangés
    M.nat('g12-mys-401', 4, T, 'Dans « Le [rouge] du ruban met Léa sur la bonne piste », quelle est la nature du mot entre crochets ?', 'nom', autres(NAT, 'nom'), 'Piège : « rouge » est souvent un adjectif, mais ici le déterminant « Le » est devant. C\'est un nom : la couleur du ruban.'),
    M.suj('g12-mys-402', 4, T, 'Dans « Voici le code qu\'ont inventé [les deux cousines] », quelle est la fonction du groupe entre crochets ?', SUJ, [COD, COI, CC], 'Ce sont les deux cousines qui ont inventé : ce groupe est le sujet de « ont inventé », placé après le verbe.'),
    M.typ('g12-mys-403', 4, T, 'Quel est le type de cette phrase : [Ne déplacez surtout pas les indices !]', 'impérative', autres(TYP, 'impérative'), 'Le point d\'exclamation ne change pas le type : « déplacez » est à l\'impératif, la phrase donne un ordre. Elle est impérative.'),
    M.cod('g12-mys-404', 4, T, 'Dans « Nous cherchons les indices [toute la matinée] », quelle est la fonction du groupe entre crochets ?', CC, autres(F5, CC), 'Nous cherchons combien de temps ? toute la matinée. On peut le déplacer en tête de phrase : complément circonstanciel, pas un COD.'),
    M.coi('g12-mys-405', 4, T, 'Dans « La directrice [les] remercie pour leur belle enquête », quelle est la fonction du mot entre crochets ?', COD, autres(F6, COD), 'Piège : « les » n\'est pas « leur ». La directrice remercie qui ? les, sans petit mot « à » : c\'est un COD.'),
    M.att('g12-mys-406', 4, T, 'Dans « Au kiosque, l\'enquêtrice retrouve [un vieil ami] », quelle est la fonction du groupe entre crochets ?', COD, [ATT, SUJ, CC], '« retrouve » n\'est pas un verbe comme être ou sembler : l\'enquêtrice n\'est pas son ami. Elle retrouve qui ? C\'est un COD.'),
    M.rel('g12-mys-407', 4, T, 'Dans « Les tiroirs de la commode [qui] ont été vidés sont rangés », quel est l\'antécédent du pronom relatif ?', 'tiroirs', ['commode', 'rangés', 'vidés'], 'Piège : « vidés » est au masculin pluriel, il ne va pas avec « commode ». Ce sont les tiroirs qui ont été vidés.'),
    M.pro('g12-mys-408', 4, T, 'Combien de propositions compte la phrase [Les jumeaux veulent résoudre l\'énigme sans demander d\'aide] ?', 'une', autres(NB, 'une'), '« résoudre » et « demander » sont des infinitifs : ils ne comptent pas. Seul « veulent » est conjugué : une proposition.'),
    M.inv('g12-mys-409', 4, T, 'Dans « Hugo traverse le couloir [sans] réveiller le chat », quelle est la nature du mot entre crochets ?', PREP, autres(INV, PREP), '« réveiller » est un infinitif : « sans » ne lance pas de proposition. Il introduit « réveiller le chat » : préposition.'),
    M.rel('g12-mys-410', 4, T, 'Dans « Le guide précise [que] le passage mène à la bibliothèque », quelle est la nature du mot entre crochets ?', CSUB, autres(QUE, CSUB), 'Juste avant « que », il y a le verbe « précise », pas un nom : « que » ne reprend rien. Conjonction de subordination.')
  ]);
})();
