/** Thème sport : questions des terres 9 à 12 de la route des Architectes (grammaire). Textes originaux. */
(function () {
  const T = 'sport';
  const Pr = LettresBank.choice('gram-9', 'gram-propositions');
  const R = LettresBank.choice('gram-10', 'gram-relatives');
  const V = LettresBank.choice('gram-11', 'gram-invariables');

  // Choix qui reviennent souvent
  const NB = ['une', 'deux', 'trois', 'quatre'];
  const nb = n => NB.filter(x => x !== n);
  const LIEN = ['par juxtaposition', 'par coordination', 'par subordination', 'par une préposition'];
  const lien = n => LIEN.filter(x => x !== n);
  const PROP = ['indépendante', 'principale', 'subordonnée', 'relative'];
  const prop = n => PROP.filter(x => x !== n);
  const QUE = ['pronom relatif', 'conjonction de subordination', 'conjonction de coordination', 'préposition'];
  const que = n => QUE.filter(x => x !== n);
  const INV = ['adverbe', 'préposition', 'conjonction de coordination', 'conjonction de subordination'];
  const inv = n => INV.filter(x => x !== n);
  const CB = 'Combien de propositions compte cette phrase : ';
  const LI = 'Comment les propositions sont-elles reliées dans cette phrase : ';
  const NP = '», quelle est la nature de la proposition entre crochets ?';
  const ANT = 'quel est l\'antécédent du pronom relatif';
  const NAT = 'quelle est la nature du mot';

  LettresBank.add('gram-9', [
    // Palier 1 : compter les verbes conjugués
    Pr('g9-spo-101', 1, T, CB + '[Le gardien plonge et il arrête le ballon.]', 'deux', nb('deux'), 'Il y a deux verbes conjugués, « plonge » et « arrête » : la phrase compte donc deux propositions.'),
    Pr('g9-spo-102', 1, T, CB + '[Les nageuses plongent dans le bassin à huit heures.]', 'une', nb('une'), 'Un seul verbe conjugué, « plongent » : la phrase n\'a qu\'une proposition, même si elle est assez longue.'),
    Pr('g9-spo-103', 1, T, CB + '[Le skieur s\'élance, il dévale la piste, il freine en bas.]', 'trois', nb('trois'), 'Trois verbes conjugués : « s\'élance », « dévale » et « freine ». Autant de verbes, autant de propositions : trois.'),
    Pr('g9-spo-104', 1, T, CB + '[Mon frère joue au basket mais ma sœur préfère le judo.]', 'deux', nb('deux'), 'On trouve « joue » et « préfère », deux verbes conjugués : il y a deux propositions, reliées par « mais ».'),
    Pr('g9-spo-105', 1, T, CB + '[La grimpeuse atteint enfin le sommet du mur d\'escalade.]', 'une', nb('une'), 'Le seul verbe conjugué est « atteint » : cette phrase ne contient qu\'une proposition.'),
    Pr('g9-spo-106', 1, T, CB + '[L\'arbitre siffle, les joueurs entrent sur le terrain.]', 'deux', nb('deux'), 'Deux verbes conjugués, « siffle » et « entrent », séparés par une virgule : la phrase a deux propositions.'),
    Pr('g9-spo-107', 1, T, CB + '[Nous courons autour du stade chaque mardi soir.]', 'une', nb('une'), 'Il n\'y a qu\'un verbe conjugué, « courons » : une seule proposition. « Chaque mardi soir » dit seulement quand.'),
    Pr('g9-spo-108', 1, T, CB + '[Le cycliste pédale, il sourit et il salue le public.]', 'trois', nb('trois'), 'On compte « pédale », « sourit » et « salue » : trois verbes conjugués, donc trois propositions.'),
    Pr('g9-spo-109', 1, T, CB + '[Les judokas se saluent, ensuite le combat commence.]', 'deux', nb('deux'), 'Deux verbes conjugués, « se saluent » et « commence » : la phrase est faite de deux propositions.'),
    Pr('g9-spo-110', 1, T, CB + '[Le ballon rebondit, l\'attaquant le reprend, il tire et il marque.]', 'quatre', nb('quatre'), 'Quatre verbes conjugués : « rebondit », « reprend », « tire » et « marque ». Il y a donc quatre propositions.'),
    // Palier 2 : juxtaposées, coordonnées, subordonnées
    Pr('g9-spo-201', 2, T, LI + '[Le coureur est fatigué, il continue jusqu\'à l\'arrivée.]', 'par juxtaposition', lien('par juxtaposition'), 'Les deux propositions sont seulement séparées par une virgule, sans petit mot pour les relier : elles sont juxtaposées.'),
    Pr('g9-spo-202', 2, T, LI + '[L\'équipe s\'entraîne beaucoup car elle veut gagner la coupe.]', 'par coordination', lien('par coordination'), '« car » fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination. Les propositions sont coordonnées.'),
    Pr('g9-spo-203', 2, T, LI + '[Les skieurs remontent en télésiège quand la descente est finie.]', 'par subordination', lien('par subordination'), '« quand » introduit une proposition qui ne peut pas rester seule : « quand la descente est finie » est subordonnée.'),
    Pr('g9-spo-204', 2, T, LI + '[Le judoka salue le public ; il quitte le tapis.]', 'par juxtaposition', lien('par juxtaposition'), 'Un point-virgule sépare les deux propositions, sans mot de liaison : elles sont juxtaposées.'),
    Pr('g9-spo-205', 2, T, LI + '[Le match est fini et les supporters applaudissent.]', 'par coordination', lien('par coordination'), 'Le mot « et » relie deux propositions qui pourraient rester seules : elles sont coordonnées.'),
    Pr('g9-spo-206', 2, T, LI + '[L\'entraîneuse sourit parce que ses joueuses ont gagné.]', 'par subordination', lien('par subordination'), '« parce que » introduit la cause : « parce que ses joueuses ont gagné » dépend de l\'autre, elle est subordonnée.'),
    Pr('g9-spo-207', 2, T, LI + '[Je préfère le vélo, mon ami adore la natation.]', 'par juxtaposition', lien('par juxtaposition'), 'Une simple virgule sépare « Je préfère le vélo » et « mon ami adore la natation » : elles sont juxtaposées.'),
    Pr('g9-spo-208', 2, T, 'Dans « Marie court vite, mais Léo court encore plus vite », quel mot [coordonne] les deux propositions ?', 'mais', ['vite', 'encore', 'plus'], '« mais » est une conjonction de coordination : il relie « Marie court vite » et « Léo court encore plus vite ».'),
    Pr('g9-spo-209', 2, T, 'Dans « Il pleut fort, donc nous jouons au basket dans le gymnase », quel mot [relie] les deux propositions ?', 'donc', ['fort', 'nous', 'dans'], '« donc » annonce la conséquence : il pleut fort, alors nous jouons dans le gymnase. C\'est lui qui relie les deux propositions.'),
    Pr('g9-spo-210', 2, T, 'Dans « Nous applaudissons quand la championne monte sur le podium », quel mot introduit la proposition [la championne monte sur le podium] ?', 'quand', ['sur', 'nous', 'le'], '« quand » est placé juste devant la proposition et la rattache au verbe « applaudissons » : il l\'introduit.'),
    // Palier 3 : principale, subordonnée, indépendante ; l'infinitif ne compte pas
    Pr('g9-spo-301', 3, T, 'Dans « [Lorsque la cloche sonne], les coureurs entament leur dernier tour ' + NP, 'subordonnée', prop('subordonnée'), 'Elle commence par « lorsque » et ne peut pas rester seule : c\'est une subordonnée, qui dépend de la principale.'),
    Pr('g9-spo-302', 3, T, 'Dans « [Le gardien est prêt] et l\'attaquant prend son élan ' + NP, 'indépendante', prop('indépendante'), 'Elle pourrait rester seule, et elle est reliée par « et » à une autre de même valeur : c\'est une indépendante.'),
    Pr('g9-spo-303', 3, T, 'Dans « [La skieuse sourit] parce qu\'elle a battu son record ' + NP, 'principale', prop('principale'), 'C\'est d\'elle que dépend la subordonnée « parce qu\'elle a battu son record » : c\'est la proposition principale.'),
    Pr('g9-spo-304', 3, T, 'Dans « Le vélo file sur la route, [le vent souffle dans notre dos] ' + NP, 'indépendante', prop('indépendante'), 'Elle est juste séparée de l\'autre par une virgule et pourrait rester seule : c\'est une indépendante juxtaposée.'),
    Pr('g9-spo-305', 3, T, 'Dans « Nous partirons à la piscine [dès que le car arrivera] ' + NP, 'subordonnée', prop('subordonnée'), '« dès que » introduit cette proposition, qui ne peut pas rester seule : elle est subordonnée à « Nous partirons ».'),
    Pr('g9-spo-306', 3, T, 'Dans « [Notre équipe ira en finale] si elle gagne ce match ' + NP, 'principale', prop('principale'), 'La subordonnée « si elle gagne ce match » dépend de cette proposition : c\'est donc la principale.'),
    Pr('g9-spo-307', 3, T, CB + '[Le nageur veut battre son record cette année.]', 'une', nb('une'), 'Seul « veut » est conjugué ; « battre » est à l\'infinitif et ne compte pas. Il y a une seule proposition.'),
    Pr('g9-spo-308', 3, T, CB + '[L\'entraîneur dit que les joueurs ont bien travaillé.]', 'deux', nb('deux'), '« dit » et « ont travaillé » (un seul verbe en deux mots) sont conjugués : la phrase compte deux propositions.'),
    Pr('g9-spo-309', 3, T, CB + '[Le judoka respire calmement avant de saluer son adversaire.]', 'une', nb('une'), 'Seul « respire » est conjugué. « saluer » est un infinitif, il ne compte pas : une seule proposition.'),
    Pr('g9-spo-310', 3, T, 'Dans « Le tir est difficile, [mais le ballon entre dans le panier] ' + NP, 'indépendante', prop('indépendante'), 'Reliée par « mais », elle pourrait rester seule : « Le ballon entre dans le panier. » C\'est une indépendante coordonnée.'),
    // Palier 4 : pièges (infinitifs, impératif, virgule avant « car », « ni »)
    Pr('g9-spo-401', 4, T, CB + '[Pour gagner la course, le cycliste doit garder des forces.]', 'une', nb('une'), 'Piège : « gagner » et « garder » sont des infinitifs. Seul « doit » est conjugué : il n\'y a qu\'une proposition.'),
    Pr('g9-spo-402', 4, T, CB + '[Le coureur qui arrive premier reçoit une médaille d\'or.]', 'deux', nb('deux'), '« arrive » et « reçoit » sont conjugués : deux propositions. La relative « qui arrive premier » compte aussi.'),
    Pr('g9-spo-403', 4, T, LI + '[Le match commence, car tous les joueurs sont arrivés.]', 'par coordination', lien('par coordination'), 'Piège : la virgule ne suffit pas. Le mot « car » relie les deux propositions : elles sont coordonnées.'),
    Pr('g9-spo-404', 4, T, CB + '[Nous ne gagnons pas souvent, mais nous adorons jouer ensemble.]', 'deux', nb('deux'), '« gagnons » et « adorons » sont conjugués ; « jouer » est un infinitif. La phrase compte deux propositions.'),
    Pr('g9-spo-405', 4, T, 'Dans « Le gymnase est fermé le dimanche, [donc nous courons au parc] ' + NP, 'indépendante', prop('indépendante'), 'Piège : « donc » relie les deux idées, mais la proposition peut rester seule : elle est indépendante.'),
    Pr('g9-spo-406', 4, T, CB + '[Regarde : la nageuse plonge et elle file vers le mur !]', 'trois', nb('trois'), 'Piège : « Regarde » est un verbe conjugué à l\'impératif. Avec « plonge » et « file », cela fait trois propositions.'),
    Pr('g9-spo-407', 4, T, CB + '[Ni le froid ni la neige n\'arrêtent les coureurs.]', 'une', nb('une'), 'Piège : « ni » relie ici deux noms, pas deux propositions. Il n\'y a qu\'un verbe conjugué, « arrêtent » : une proposition.'),
    Pr('g9-spo-408', 4, T, LI + '[Les joueuses rient pendant que l\'entraîneur range les plots.]', 'par subordination', lien('par subordination'), 'Piège : « pendant » seul est une préposition, mais « pendant que » introduit une proposition subordonnée.'),
    Pr('g9-spo-409', 4, T, 'Dans « [Quand l\'arbitre sifflera-t-il la fin du match ?] ' + NP, 'indépendante', prop('indépendante'), 'Piège : ici, « Quand » pose une question et n\'introduit pas de subordonnée. Un seul verbe conjugué, « sifflera » : c\'est une indépendante.'),
    Pr('g9-spo-410', 4, T, CB + '[Quand le départ est donné, les nageurs plongent et la foule les encourage.]', 'trois', nb('trois'), '« est donné », « plongent » et « encourage » : trois verbes conjugués. Attention, « est donné » ne compte qu\'une fois.')
  ]);

  LettresBank.add('gram-10', [
    // Palier 1 : l'antécédent, le nom juste avant le pronom relatif
    R('g10-spo-101', 1, T, 'Dans « Le joueur qui marque le but salue ses supporters », ' + ANT + ' [qui] ?', 'joueur', ['but', 'supporters', 'salue'], '« qui » reprend le nom placé juste avant lui : c\'est le joueur qui marque le but. L\'antécédent est « joueur ».'),
    R('g10-spo-102', 1, T, 'Dans « La piscine où nous nageons ouvre à huit heures », ' + ANT + ' [où] ?', 'piscine', ['heures', 'nageons', 'nous'], '« où » reprend le lieu nommé juste avant : nous nageons dans la piscine. L\'antécédent est « piscine ».'),
    R('g10-spo-103', 1, T, 'Dans « J\'aime beaucoup le vélo que mon grand-père m\'a offert », ' + ANT + ' [que] ?', 'vélo', ['grand-père', 'aime', 'offert'], 'Le nom juste avant « que » est « vélo » : mon grand-père m\'a offert le vélo. C\'est l\'antécédent.'),
    R('g10-spo-104', 1, T, 'Dans « La skieuse qui porte le dossard bleu gagne la descente », ' + ANT + ' [qui] ?', 'skieuse', ['dossard', 'descente', 'bleu'], 'C\'est la skieuse qui porte le dossard bleu : « qui » reprend le nom « skieuse », placé juste avant lui.'),
    R('g10-spo-105', 1, T, 'Dans « Les médailles que les athlètes reçoivent brillent au soleil », ' + ANT + ' [que] ?', 'médailles', ['athlètes', 'soleil', 'reçoivent'], 'Les athlètes reçoivent les médailles : « que » reprend le nom « médailles », juste avant lui. C\'est l\'antécédent.'),
    R('g10-spo-106', 1, T, 'Dans « Le gymnase où nous jouons au basket est tout neuf », ' + ANT + ' [où] ?', 'gymnase', ['basket', 'jouons', 'neuf'], 'Nous jouons au basket dans le gymnase : « où » reprend ce lieu, nommé juste avant. L\'antécédent est « gymnase ».'),
    R('g10-spo-107', 1, T, 'Dans « Mon amie, qui fait du judo, a gagné une ceinture jaune », ' + ANT + ' [qui] ?', 'amie', ['judo', 'ceinture', 'jaune'], 'C\'est mon amie qui fait du judo : « qui » reprend le nom « amie », placé juste avant la virgule.'),
    R('g10-spo-108', 1, T, 'Dans « Le ballon que tu lances tombe juste dans le panier », ' + ANT + ' [que] ?', 'ballon', ['panier', 'lances', 'juste'], 'Tu lances le ballon : « que » reprend le nom « ballon », placé juste avant lui. C\'est l\'antécédent.'),
    R('g10-spo-109', 1, T, 'Dans « L\'entraîneur qui dirige notre équipe connaît bien le football », ' + ANT + ' [qui] ?', 'entraîneur', ['équipe', 'football', 'dirige'], 'C\'est l\'entraîneur qui dirige notre équipe : « qui » reprend le nom « entraîneur », juste avant lui.'),
    R('g10-spo-110', 1, T, 'Dans « Les chaussures que je porte pour courir sont très légères », ' + ANT + ' [que] ?', 'chaussures', ['courir', 'porte', 'légères'], 'Je porte les chaussures : « que » reprend le nom « chaussures », placé juste avant lui. C\'est l\'antécédent.'),
    // Palier 2 : repérer la relative et le pronom relatif
    R('g10-spo-201', 2, T, 'Dans « Le cycliste qui mène la course porte le maillot jaune », quelle est la proposition [relative] ?', 'qui mène la course', ['le cycliste', 'porte le maillot jaune', 'le maillot jaune'], 'La relative commence par le pronom relatif « qui » et précise le nom « cycliste » : « qui mène la course ».'),
    R('g10-spo-202', 2, T, 'Quel est le pronom relatif dans la phrase [Le stade où joue notre équipe est immense.]', 'où', ['notre', 'est', 'le'], '« où » reprend le nom « stade » et introduit la relative « où joue notre équipe » : c\'est le pronom relatif.'),
    R('g10-spo-203', 2, T, 'Dans « La nageuse que nous encourageons arrive la première », quelle est la proposition [relative] ?', 'que nous encourageons', ['la nageuse', 'arrive la première', 'la première'], 'Elle commence par « que » et donne une précision sur « nageuse » : la relative est « que nous encourageons ».'),
    R('g10-spo-204', 2, T, 'Quel est le pronom relatif dans la phrase [Voici la piste noire que les meilleurs skieurs préfèrent.]', 'que', ['voici', 'les', 'meilleurs'], '« que » reprend « la piste noire » et introduit la relative « que les meilleurs skieurs préfèrent ».'),
    R('g10-spo-205', 2, T, 'Dans « Le match dont tout le monde parle aura lieu samedi », ' + ANT + ' [dont] ?', 'match', ['monde', 'samedi', 'lieu'], 'Tout le monde parle du match : « dont » reprend le nom « match », placé juste avant lui. C\'est l\'antécédent.'),
    R('g10-spo-206', 2, T, 'Dans « Les enfants qui apprennent à nager portent des brassards », quelle est la proposition [relative] ?', 'qui apprennent à nager', ['les enfants', 'portent des brassards', 'des brassards'], 'La relative commence par « qui » et précise le nom « enfants » : « qui apprennent à nager ».'),
    R('g10-spo-207', 2, T, 'Dans « La salle où nous faisons du judo sent bon le bois », quelle est la proposition [relative] ?', 'où nous faisons du judo', ['la salle', 'sent bon le bois', 'du judo'], 'Elle commence par le pronom relatif « où » et dit de quelle salle on parle : « où nous faisons du judo ».'),
    R('g10-spo-208', 2, T, 'Quel est le pronom relatif dans la phrase [Mon cousin, qui court très vite, gagne souvent les courses.]', 'qui', ['très', 'souvent', 'les'], '« qui » reprend le nom « cousin » et introduit la relative « qui court très vite » : c\'est le pronom relatif.'),
    R('g10-spo-209', 2, T, 'Dans « Il range les skis qu\'il a loués pour la semaine », ' + ANT + ' [qu\'] ?', 'skis', ['semaine', 'loués', 'range'], '« qu\' » est « que » devant une voyelle. Il a loué les skis : l\'antécédent est le nom « skis ».'),
    R('g10-spo-210', 2, T, 'Dans « Le panier que Léa vient de réussir fait gagner son équipe », quelle phrase obtient-on si on [supprime] la relative ?', 'Le panier fait gagner son équipe.', ['Léa vient de réussir.', 'Le panier que Léa fait gagner.', 'Que Léa vient de réussir son équipe.'], 'On enlève « que Léa vient de réussir » : « Le panier fait gagner son équipe ». La phrase reste correcte.'),
    // Palier 3 : relatif ou conjonction ? un nom entre l'antécédent et le relatif
    R('g10-spo-301', 3, T, 'Dans « Je sais que notre équipe va gagner », ' + NAT + ' [que] ?', 'conjonction de subordination', que('conjonction de subordination'), 'Il n\'y a pas de nom devant « que », il ne reprend rien : c\'est une conjonction de subordination, pas un relatif.'),
    R('g10-spo-302', 3, T, 'Dans « Le trophée que soulèvera notre capitaine est en argent », ' + NAT + ' [que] ?', 'pronom relatif', que('pronom relatif'), '« que » reprend le nom « trophée » : notre capitaine soulèvera le trophée. Le sujet est placé après le verbe, mais « que » reste un pronom relatif.'),
    R('g10-spo-303', 3, T, 'Dans « Le maillot rouge que porte le gardien est tout neuf », ' + ANT + ' [que] ?', 'maillot', ['rouge', 'gardien', 'neuf'], 'Le gardien porte le maillot : l\'antécédent est le nom « maillot ». « rouge » est un adjectif glissé entre les deux.'),
    R('g10-spo-304', 3, T, 'Dans « L\'entraîneur pense que les nageurs sont prêts », ' + NAT + ' [que] ?', 'conjonction de subordination', que('conjonction de subordination'), 'Devant « que », on trouve le verbe « pense » et non un nom : « que » ne reprend rien, c\'est une conjonction.'),
    R('g10-spo-305', 3, T, 'Dans « Le vélo de course qui brille dans la vitrine plaît à mon père », ' + ANT + ' [qui] ?', 'vélo', ['course', 'vitrine', 'père'], 'C\'est le vélo qui brille, pas la course : l\'antécédent est « vélo », même si « course » est plus près.'),
    R('g10-spo-306', 3, T, 'Dans « Les coureurs qui ont fini le marathon se reposent sous la tente », quelle est la proposition [relative] ?', 'qui ont fini le marathon', ['les coureurs', 'se reposent sous la tente', 'le marathon'], 'La relative va du pronom « qui » jusqu\'au verbe suivant : « qui ont fini le marathon » précise « coureurs ».'),
    R('g10-spo-307', 3, T, 'Dans « Lucas espère que la neige tombera bientôt », ' + NAT + ' [que] ?', 'conjonction de subordination', que('conjonction de subordination'), '« que » suit le verbe « espère » et ne remplace aucun nom : c\'est une conjonction de subordination.'),
    R('g10-spo-308', 3, T, 'Dans « Je me souviens du jour où j\'ai gagné ma première médaille », ' + ANT + ' [où] ?', 'jour', ['médaille', 'souviens', 'première'], '« où » peut reprendre un moment, pas seulement un lieu : j\'ai gagné ma médaille ce jour-là. L\'antécédent est « jour ».'),
    R('g10-spo-309', 3, T, 'Quelle phrase contient une proposition [relative] ?', 'Le club qui gagne reçoit la coupe.', ['Le club gagne et reçoit la coupe.', 'Je pense que le club gagnera.', 'Quand le club gagne, il reçoit la coupe.'], 'Dans « Le club qui gagne », « qui » reprend le nom « club » : c\'est une relative. Les autres n\'ont pas de relatif.'),
    R('g10-spo-310', 3, T, 'Dans « Les supporters entonnent une chanson joyeuse et entraînante que tout le stade connaît par cœur », ' + ANT + ' [que] ?', 'chanson', ['supporters', 'stade', 'cœur'], 'Tout le stade connaît la chanson : l\'antécédent est « chanson ». Les adjectifs « joyeuse et entraînante » se glissent entre le nom et « que ».'),
    // Palier 4 : pièges (accord, antécédent éloigné, interrogatif, choisir le relatif)
    R('g10-spo-401', 4, T, 'Dans « Les amies de mon frère, qui sont très sportives, font du ski », ' + ANT + ' [qui] ?', 'amies', ['frère', 'ski', 'sportives'], 'Piège : « frère » est plus près, mais « sportives » est au féminin pluriel. Ce sont les amies qui sont sportives.'),
    R('g10-spo-402', 4, T, 'Dans « Le terrain de football, où les enfants jouent chaque mercredi, est très grand », ' + ANT + ' [où] ?', 'terrain', ['football', 'enfants', 'mercredi'], 'Piège : les enfants jouent sur le terrain, pas « dans le football ». « où » reprend le lieu : « terrain ».'),
    R('g10-spo-403', 4, T, 'Dans « Voilà le chemin que les cyclistes prennent pour monter le col », quelle est la proposition [relative] ?', 'que les cyclistes prennent pour monter le col', ['le chemin que les cyclistes prennent', 'voilà le chemin', 'pour monter le col'], 'Piège : la relative va jusqu\'au bout. « pour monter le col » dit pourquoi les cyclistes prennent ce chemin.'),
    R('g10-spo-404', 4, T, 'Quel [pronom relatif] complète la phrase « Le club … je fais partie organise une fête » ?', 'dont', ['qui', 'que', 'où'], 'On dit « faire partie de quelque chose » : je fais partie du club. Avec « de », le relatif est « dont ».'),
    R('g10-spo-405', 4, T, 'Quel [pronom relatif] complète la phrase « Les baskets … tu m\'as prêtées sont confortables » ?', 'que', ['qui', 'dont', 'où'], 'Tu m\'as prêté les baskets, sans petit mot : elles sont COD du verbe « prêter », donc le relatif est « que ».'),
    R('g10-spo-406', 4, T, 'Dans « Les spectateurs applaudissent la gymnaste qui termine son saut », ' + ANT + ' [qui] ?', 'gymnaste', ['spectateurs', 'saut', 'termine'], 'Piège : le sujet de la phrase est « les spectateurs », mais c\'est la gymnaste qui termine son saut.'),
    R('g10-spo-407', 4, T, 'Dans « Le ballon que le gardien attrape est tout mouillé », quel est le [rôle] de la proposition relative ?', 'elle précise le nom « ballon »', ['elle précise le verbe « attrape »', 'elle dit où se passe l\'action', 'elle donne un ordre'], 'La relative joue le rôle d\'un adjectif : elle donne une précision sur « ballon », son antécédent.'),
    R('g10-spo-408', 4, T, 'Laquelle de ces phrases contient une proposition [relative] ?', 'Le skieur que tu vois là-bas est mon oncle.', ['Je vois que le skieur est très rapide.', 'Le skieur est content que tu sois là.', 'Quand le skieur arrive, il sourit.'], 'Dans la bonne phrase, « que » reprend le nom « skieur ». Dans les deux autres « que », rien n\'est repris : conjonction.'),
    R('g10-spo-409', 4, T, 'Dans « Les parents de mon ami, que j\'ai invités au match, encouragent toute l\'équipe », ' + ANT + ' [que] ?', 'parents', ['ami', 'match', 'équipe'], 'Piège : « ami » est plus près, mais « invités » est au pluriel. J\'ai invité les parents de mon ami : l\'antécédent est « parents ».'),
    R('g10-spo-410', 4, T, 'Dans « Qui a gagné la course de vélo ? », ' + NAT + ' [Qui] ?', 'pronom interrogatif', ['pronom relatif', 'conjonction de subordination', 'déterminant'], 'Piège : aucun nom n\'est repris avant « Qui », et la phrase pose une question. C\'est un pronom interrogatif.')
  ]);

  LettresBank.add('gram-11', [
    // Palier 1 : les cas les plus nets
    V('g11-spo-101', 1, T, 'Dans « Hans Brinker patine très vite sur le canal gelé », ' + NAT + ' [vite] ?', 'adverbe', inv('adverbe'), '« vite » ne change jamais et précise le verbe « patine » : il patine comment ? vite. C\'est un adverbe.'),
    V('g11-spo-102', 1, T, 'Dans « Robin des Bois tire à l\'arc avec ses compagnons », ' + NAT + ' [avec] ?', 'préposition', inv('préposition'), '« avec » introduit le groupe « ses compagnons » et ne change jamais : c\'est une préposition.'),
    V('g11-spo-103', 1, T, 'Dans « Je fais du judo et ma sœur fait de l\'escalade », ' + NAT + ' [et] ?', 'conjonction de coordination', inv('conjonction de coordination'), '« et » relie deux propositions de même valeur. Il fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination.'),
    V('g11-spo-104', 1, T, 'Dans « Le skieur sourit quand il arrive en bas », ' + NAT + ' [quand] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« quand » introduit la proposition « quand il arrive en bas », qui dépend de « Le skieur sourit » : c\'est une conjonction de subordination.'),
    V('g11-spo-105', 1, T, 'Dans « La nageuse glisse doucement dans l\'eau claire », ' + NAT + ' [doucement] ?', 'adverbe', inv('adverbe'), 'Ce mot en -ment ne change jamais et dit comment elle glisse : c\'est un adverbe.'),
    V('g11-spo-106', 1, T, 'Dans « Le ballon roule sous le banc du vestiaire », ' + NAT + ' [sous] ?', 'préposition', inv('préposition'), '« sous » introduit le groupe « le banc du vestiaire », qui dit où roule le ballon : c\'est une préposition.'),
    V('g11-spo-107', 1, T, 'Dans « Il est fatigué mais il continue de pédaler », ' + NAT + ' [mais] ?', 'conjonction de coordination', inv('conjonction de coordination'), '« mais » relie deux propositions qui pourraient rester seules : c\'est une conjonction de coordination.'),
    V('g11-spo-108', 1, T, 'Dans « Les joueuses applaudissent parce que leur capitaine a marqué », quelle est la nature de la locution [parce que] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« parce que » introduit une proposition qui donne la cause et ne peut pas rester seule : conjonction de subordination.'),
    V('g11-spo-109', 1, T, 'Dans « Mon père nage souvent le dimanche matin », ' + NAT + ' [souvent] ?', 'adverbe', inv('adverbe'), '« souvent » ne change jamais et précise le verbe « nage » : il dit à quelle fréquence. C\'est un adverbe.'),
    V('g11-spo-110', 1, T, 'Dans « Le cycliste roule sans bruit dans la forêt », ' + NAT + ' [sans] ?', 'préposition', inv('préposition'), '« sans » introduit le petit groupe « bruit » et ne change jamais : c\'est une préposition, comme « avec ».'),
    // Palier 2 : d'autres mots de chaque famille
    V('g11-spo-201', 2, T, 'Dans « Tu préfères le basket ou le football ? », ' + NAT + ' [ou] ?', 'conjonction de coordination', inv('conjonction de coordination'), 'Ce « ou » sans accent veut dire « ou bien » et relie deux sports : c\'est une conjonction de coordination.'),
    V('g11-spo-202', 2, T, 'Dans « Le judoka salue son adversaire avant le combat », ' + NAT + ' [avant] ?', 'préposition', inv('préposition'), '« avant » est suivi du groupe « le combat » qu\'il introduit : ici, c\'est une préposition.'),
    V('g11-spo-203', 2, T, 'Dans « Si tu t\'entraînes, tu nageras plus vite », ' + NAT + ' [Si] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« Si » introduit la proposition « tu t\'entraînes », qui pose une condition : c\'est une conjonction de subordination.'),
    V('g11-spo-204', 2, T, 'Dans « La piste de ski est très glissante ce matin », ' + NAT + ' [très] ?', 'adverbe', inv('adverbe'), '« très » ne change jamais et précise l\'adjectif « glissante » : c\'est un adverbe.'),
    V('g11-spo-205', 2, T, 'Dans « Elle s\'entraîne chaque soir pour la compétition », ' + NAT + ' [pour] ?', 'préposition', inv('préposition'), '« pour » introduit le groupe « la compétition » : c\'est une préposition, comme à, de, dans, avec.'),
    V('g11-spo-206', 2, T, 'Dans « Les nageurs sortent du bassin lorsque l\'entraîneur siffle », ' + NAT + ' [lorsque] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« lorsque » veut dire « quand » et introduit la proposition « l\'entraîneur siffle » : conjonction de subordination.'),
    V('g11-spo-207', 2, T, 'Dans « Notre équipe a gagné, donc nous faisons la fête », ' + NAT + ' [donc] ?', 'adverbe', inv('adverbe'), '« donc » peut changer de place dans la proposition (« nous faisons donc la fête », « donc nous faisons la fête ») : c\'est un adverbe, pas une conjonction de coordination.'),
    V('g11-spo-208', 2, T, 'Dans « Les cyclistes arrivent ensemble au sommet du col », ' + NAT + ' [ensemble] ?', 'adverbe', inv('adverbe'), '« ensemble » ne change jamais et précise le verbe « arrivent » : ils arrivent comment ? ensemble. C\'est un adverbe.'),
    V('g11-spo-209', 2, T, 'Dans « La gardienne sourit, car elle a arrêté le penalty », ' + NAT + ' [car] ?', 'conjonction de coordination', inv('conjonction de coordination'), '« car » relie deux propositions et donne la cause : c\'est une conjonction de coordination.'),
    V('g11-spo-210', 2, T, 'Dans « Le match de basket commence dans dix minutes », ' + NAT + ' [dans] ?', 'préposition', inv('préposition'), '« dans » introduit le groupe « dix minutes », qui dit quand : c\'est une préposition.'),
    // Palier 3 : mots moins connus
    V('g11-spo-301', 3, T, 'Dans « Comme il fait beau, nous courons au bord du lac », ' + NAT + ' [Comme] ?', 'conjonction de subordination', inv('conjonction de subordination'), 'Ici, « Comme » veut dire « puisque » et introduit la proposition « il fait beau » : conjonction de subordination.'),
    V('g11-spo-302', 3, T, 'Dans « Puisque la neige est tombée, nous allons skier », ' + NAT + ' [Puisque] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« Puisque » introduit la proposition « la neige est tombée », qui donne la cause : conjonction de subordination.'),
    V('g11-spo-303', 3, T, 'Dans « Le vélo de mon frère est trop grand pour moi », ' + NAT + ' [trop] ?', 'adverbe', inv('adverbe'), '« trop » ne change jamais et précise l\'adjectif « grand » : c\'est un adverbe, comme « très ».'),
    V('g11-spo-304', 3, T, 'Dans « Tout le monde pensait perdre, or notre équipe a gagné », ' + NAT + ' [or] ?', 'conjonction de coordination', inv('conjonction de coordination'), 'Ce « or » relie deux propositions et annonce une surprise. Il fait partie de la liste mais, ou, et, or, ni, car : c\'est une conjonction de coordination.'),
    V('g11-spo-305', 3, T, 'Dans « Les skieurs descendent prudemment la piste malgré un brouillard épais », ' + NAT + ' [malgré] ?', 'préposition', inv('préposition'), '« malgré » introduit le groupe « un brouillard épais » et ne change jamais : c\'est une préposition, comme « sans » ou « avec ».'),
    V('g11-spo-306', 3, T, 'Dans « La championne est vraiment heureuse de sa victoire », ' + NAT + ' [vraiment] ?', 'adverbe', inv('adverbe'), '« vraiment » ne change jamais et précise l\'adjectif « heureuse » : c\'est un adverbe.'),
    V('g11-spo-307', 3, T, 'Dans « Nous attendrons que tout le monde soit prêt », ' + NAT + ' [que] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« que » ne reprend aucun nom : il introduit la proposition « que tout le monde soit prêt ». C\'est une conjonction de subordination.'),
    V('g11-spo-308', 3, T, 'Dans « Le gymnase se trouve derrière l\'école », ' + NAT + ' [derrière] ?', 'préposition', inv('préposition'), '« derrière » introduit le groupe « l\'école » et dit où se trouve le gymnase : c\'est une préposition.'),
    V('g11-spo-309', 3, T, 'Dans « Nous nous échauffons, ensuite nous jouons le match », ' + NAT + ' [ensuite] ?', 'adverbe', inv('adverbe'), '« ensuite » ne fait pas partie de la liste mais, ou, et, or, ni, car : il dit quand et ne change jamais. C\'est un adverbe.'),
    V('g11-spo-310', 3, T, 'Dans « Elle grimpe le mur tandis que son frère tient la corde », quelle est la nature de la locution [tandis que] ?', 'conjonction de subordination', inv('conjonction de subordination'), '« tandis que » veut dire « pendant que » et introduit une proposition : c\'est une conjonction de subordination.'),
    // Palier 4 : pièges
    V('g11-spo-401', 4, T, 'Dans « Le match est difficile ; pourtant, notre équipe garde le sourire », ' + NAT + ' [pourtant] ?', 'adverbe', inv('adverbe'), 'Piège : « pourtant » a un sens proche de « mais », mais il ne fait pas partie de la liste mais, ou, et, or, ni, car. C\'est un adverbe.'),
    V('g11-spo-402', 4, T, 'Dans « Les supporters chantent fort pour encourager leur équipe », ' + NAT + ' [fort] ?', 'adverbe', inv('adverbe'), 'Piège : « fort » est souvent un adjectif, mais ici il précise le verbe « chantent » et ne s\'accorde pas : adverbe.'),
    V('g11-spo-403', 4, T, 'Dans « Le match commence à trois heures, mais nous arrivons avant », ' + NAT + ' [avant] ?', 'adverbe', inv('adverbe'), 'Piège : « avant » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « arrivons » : c\'est un adverbe.'),
    V('g11-spo-404', 4, T, 'Dans « Quand commence la course de vélo ? », ' + NAT + ' [Quand] ?', 'adverbe', inv('adverbe'), 'Piège : il n\'y a qu\'un verbe et la phrase pose une question. « Quand » n\'introduit pas de proposition : c\'est un adverbe.'),
    V('g11-spo-405', 4, T, 'Dans « Ce coureur est si rapide que personne ne le rattrape », ' + NAT + ' [si] ?', 'adverbe', inv('adverbe'), 'Piège : ici, « si » veut dire « tellement » et précise l\'adjectif « rapide ». C\'est un adverbe, pas « si » de condition.'),
    V('g11-spo-406', 4, T, 'Dans « Comme cette nageuse glisse bien dans l\'eau ! », ' + NAT + ' [Comme] ?', 'adverbe', inv('adverbe'), 'Piège : ici, « Comme » n\'introduit aucune proposition, il marque l\'exclamation (« à quel point »). C\'est un adverbe, pas une conjonction.'),
    V('g11-spo-407', 4, T, 'Dans « Lorsqu\'il gagne, le judoka reste modeste et calme », ' + NAT + ' [Lorsqu\'] ?', 'conjonction de subordination', inv('conjonction de subordination'), 'Piège : « lorsque » perd son « e » devant « il ». Il introduit la proposition « il gagne » : conjonction de subordination.'),
    V('g11-spo-408', 4, T, 'Dans « Nous jouons dehors car il fait beau », ' + NAT + ' [dehors] ?', 'adverbe', inv('adverbe'), 'Piège : « dehors » dit où, mais il n\'introduit aucun groupe. Il précise le verbe « jouons » : c\'est un adverbe.'),
    V('g11-spo-409', 4, T, 'Dans « Les nageurs plongent dès que le signal retentit », quelle est la nature de la locution [dès que] ?', 'conjonction de subordination', inv('conjonction de subordination'), 'Piège : « dès » seul est une préposition (dès midi), mais « dès que » introduit une proposition : conjonction de subordination.'),
    V('g11-spo-410', 4, T, 'Dans « Mon frère adore la natation et le judo », ' + NAT + ' [et] ?', 'conjonction de coordination', inv('conjonction de coordination'), 'Piège : « et » ne relie pas que des propositions. Ici, il relie deux noms : c\'est toujours une conjonction de coordination.')
  ]);

  // Terre 12 : toute la grammaire de la route mélangée
  const N = LettresBank.choice('gram-12', 'gram-nature');
  const S = LettresBank.choice('gram-12', 'gram-sujet');
  const P = LettresBank.choice('gram-12', 'gram-types-phrases');
  const D = LettresBank.choice('gram-12', 'gram-det-pronoms');
  const O = LettresBank.choice('gram-12', 'gram-cod');
  const I = LettresBank.choice('gram-12', 'gram-coi');
  const K = LettresBank.choice('gram-12', 'gram-cc');
  const A = LettresBank.choice('gram-12', 'gram-attribut');
  const Pr12 = LettresBank.choice('gram-12', 'gram-propositions');
  const R12 = LettresBank.choice('gram-12', 'gram-relatives');
  const V12 = LettresBank.choice('gram-12', 'gram-invariables');

  const NATS = ['nom', 'verbe', 'adjectif', 'adverbe'];
  const nats = n => NATS.filter(x => x !== n);
  const TY = ['déclarative', 'interrogative', 'impérative', 'exclamative'];
  const ty = n => TY.filter(x => x !== n);
  const DP = ['déterminant', 'pronom', 'nom', 'adverbe'];
  const dp = n => DP.filter(x => x !== n);
  const COD = 'complément d\'objet direct';
  const COI = 'complément d\'objet indirect';
  const SUJ = 'sujet';
  const CCL = 'complément circonstanciel de lieu';
  const CCT = 'complément circonstanciel de temps';
  const CCM = 'complément circonstanciel de manière';
  const CCC = 'complément circonstanciel de cause';
  const ATT = 'attribut du sujet';
  const FCT = 'quelle est la fonction du groupe entre crochets ?';
  const SANS = 'il n\'y a pas de COD';
  const TYP = 'Quel est le type de cette phrase : ';

  LettresBank.add('gram-12', [
    // Palier 1
    N('g12-spo-101', 1, T, 'Dans « Les cyclistes montent lentement la longue côte », ' + NAT + ' [longue] ?', 'adjectif', nats('adjectif'), '« longue » décrit le nom « côte » et s\'accorde avec lui : un long chemin, une longue côte. C\'est un adjectif.'),
    S('g12-spo-102', 1, T, 'Dans « Dans le vestiaire, les basketteuses enfilent leur maillot », quel est le sujet du verbe [enfilent] ?', 'les basketteuses', ['le vestiaire', 'leur maillot', 'le maillot'], 'On dit « Ce sont les basketteuses qui enfilent leur maillot » : c\'est le sujet. « Dans le vestiaire » dit où.'),
    P('g12-spo-103', 1, T, 'Cette phrase est à la forme exclamative. Quel est son type : [Comme Cyrano manie l\'épée avec adresse !]', 'déclarative', ty('déclarative'), 'L\'exclamation est une forme, pas un type : la phrase donne une information (déclarative) en criant l\'admiration (forme exclamative).'),
    D('g12-spo-104', 1, T, 'Dans « Mon vélo est sale, je le lave avec soin », ' + NAT + ' [le] ?', 'pronom', dp('pronom'), '« le » est collé au verbe « lave » et remplace « mon vélo » : je lave mon vélo. C\'est un pronom.'),
    O('g12-spo-105', 1, T, 'Dans « Le gardien attrape le ballon des deux mains », quel est le COD du verbe [attrape] ?', 'le ballon', ['le gardien', 'des deux mains', 'les mains'], 'Le gardien attrape quoi ? le ballon. On peut dire « il l\'attrape » : c\'est le complément d\'objet direct.'),
    K('g12-spo-106', 1, T, 'Dans « Le samedi matin, Inès court [au bord de la rivière] », ' + FCT, CCL, [CCT, CCM, CCC], 'Inès court où ? au bord de la rivière. Ce groupe se déplace et dit le lieu : complément circonstanciel de lieu.'),
    A('g12-spo-107', 1, T, 'Dans « Après la victoire, les joueurs semblent [ravis] », quelle est la fonction du mot entre crochets ?', ATT, [COD, SUJ, CCM], 'Après le verbe « sembler », « ravis » dit comment sont les joueurs (les joueurs = ravis) : c\'est un attribut du sujet.'),
    Pr12('g12-spo-108', 1, T, CB + '[La skieuse tombe, elle se relève et elle repart.]', 'trois', nb('trois'), 'Trois verbes conjugués : « tombe », « se relève » et « repart ». La phrase compte donc trois propositions.'),
    R12('g12-spo-109', 1, T, 'Dans « Le club qui organise le tournoi offre des médailles », ' + ANT + ' [qui] ?', 'club', ['tournoi', 'médailles', 'offre'], 'C\'est le club qui organise le tournoi : « qui » reprend le nom « club », placé juste avant lui.'),
    V12('g12-spo-110', 1, T, 'Dans « Le judoka s\'incline devant son professeur », ' + NAT + ' [devant] ?', 'préposition', inv('préposition'), '« devant » introduit le groupe « son professeur » et ne change jamais : c\'est une préposition.'),
    // Palier 2
    I('g12-spo-201', 2, T, 'Dans « Les jeunes skieurs obéissent [à leur moniteur] », ' + FCT, COI, [COD, CCL, SUJ], 'On obéit à quelqu\'un : on peut dire « ils lui obéissent ». Ce groupe est un complément d\'objet indirect.'),
    N('g12-spo-202', 2, T, 'Dans « Ces deux équipes de football jouent un match amical », ' + NAT + ' [amical] ?', 'adjectif', nats('adjectif'), '« amical » décrit le nom « match » et s\'accorde : une rencontre amicale. C\'est un adjectif.'),
    P('g12-spo-203', 2, T, 'Quelle est la forme de cette phrase : [Le gardien n\'a jamais encaissé de but cette saison.]', 'négative', ['affirmative', 'exclamative', 'impérative'], 'On repère les deux petits mots « ne… jamais » autour du verbe : la phrase est à la forme négative.'),
    S('g12-spo-204', 2, T, 'Dans « Chaque matin, le moniteur de ski attend les enfants au bas de la piste », quel est le sujet du verbe [attend] ?', 'le moniteur de ski', ['les enfants', 'la piste', 'chaque matin'], 'On dit « C\'est le moniteur de ski qui attend les enfants » : c\'est le sujet. « Chaque matin » dit quand, « les enfants » est le COD.'),
    O('g12-spo-205', 2, T, 'Dans « Ma grand-mère regarde le Tour de France à la télévision », quel est le COD du verbe [regarde] ?', 'le Tour de France', ['ma grand-mère', 'la télévision', 'à la télévision'], 'Ma grand-mère regarde quoi ? le Tour de France. On peut dire « elle le regarde » : c\'est le COD.'),
    K('g12-spo-206', 2, T, 'Dans « Les judokas s\'entraînent [avec énergie] chaque jeudi », ' + FCT, CCM, [CCL, CCT, CCC], 'Ils s\'entraînent comment ? avec énergie. Ce groupe dit la manière : c\'est un complément circonstanciel de manière.'),
    D('g12-spo-207', 2, T, 'Dans « Les grimpeuses vérifient leur corde avant de monter », ' + NAT + ' [leur] ?', 'déterminant', dp('déterminant'), '« leur » est placé devant le nom « corde » et l\'accompagne : c\'est un déterminant, comme dans « leur maison ».'),
    A('g12-spo-208', 2, T, 'Dans « Mon cousin est devenu [arbitre de basket] », ' + FCT, ATT, [COD, COI, CCL], 'Après « devenir », on peut mettre le signe = : mon cousin = arbitre de basket. C\'est un attribut du sujet.'),
    Pr12('g12-spo-209', 2, T, LI + '[Nous skions toute la journée car la neige est parfaite.]', 'par coordination', lien('par coordination'), '« car » est une conjonction de coordination : il relie « Nous skions toute la journée » et « la neige est parfaite ».'),
    R12('g12-spo-210', 2, T, 'Dans « Les vélos que le club prête aux enfants sont rouges et tout neufs », quelle est la proposition [relative] ?', 'que le club prête aux enfants', ['les vélos', 'sont rouges et tout neufs', 'aux enfants'], 'La relative commence par « que » et précise le nom « vélos » : « que le club prête aux enfants ».'),
    // Palier 3
    V12('g12-spo-301', 3, T, 'Dans « Ma voisine joue au football depuis trois ans », ' + NAT + ' [depuis] ?', 'préposition', inv('préposition'), '« depuis » introduit le groupe « trois ans », qui dit depuis quand : c\'est une préposition.'),
    A('g12-spo-302', 3, T, 'Dans « Le basketteur reste [très calme] pendant le match », ' + FCT, ATT, [COD, CCM, CCT], 'Après « rester », le groupe dit comment est le joueur : le basketteur = très calme. C\'est un attribut du sujet.'),
    D('g12-spo-303', 3, T, 'Dans « Ce sont mes baskets neuves : je les mets pour le match », ' + NAT + ' [les] ?', 'pronom', dp('pronom'), '« les » est collé au verbe « mets » et remplace « mes baskets neuves » : c\'est un pronom.'),
    I('g12-spo-304', 3, T, 'Dans « Les enfants se souviennent [de leur première course] », ' + FCT, COI, [COD, CCT, SUJ], 'On se souvient de quelque chose : « de » relie le verbe à son complément. C\'est un complément d\'objet indirect.'),
    K('g12-spo-305', 3, T, 'Dans « [Grâce à son entraînement], la nageuse bat son record », ' + FCT, CCC, [CCL, CCT, CCM], 'Pourquoi bat-elle son record ? grâce à son entraînement. Ce groupe dit la cause : complément circonstanciel de cause.'),
    Pr12('g12-spo-306', 3, T, 'Dans « Nous partirons à vélo [quand le soleil se lèvera] ' + NP, 'subordonnée', prop('subordonnée'), '« quand » introduit cette proposition, qui ne peut pas rester seule : elle est subordonnée à « Nous partirons à vélo ».'),
    R12('g12-spo-307', 3, T, 'Dans « Le moniteur voit que les enfants sont prêts », ' + NAT + ' [que] ?', 'conjonction de subordination', que('conjonction de subordination'), 'Devant « que », il y a le verbe « voit », pas un nom : « que » ne reprend rien. C\'est une conjonction de subordination.'),
    S('g12-spo-308', 3, T, 'Dans « Tous les élèves de la classe participent au grand cross du collège », quel est le sujet du verbe [participent] ?', 'tous les élèves de la classe', ['la classe', 'le grand cross du collège', 'le collège'], 'Ce ne sont pas la classe ni le collège qui participent : « Ce sont tous les élèves de la classe qui participent ».'),
    P('g12-spo-309', 3, T, TYP + '[Échauffons-nous bien avant de courir le cross.]', 'impérative', ty('impérative'), '« Échauffons-nous » est à l\'impératif (1re personne du pluriel), sans sujet exprimé : la phrase donne une consigne, elle est impérative.'),
    N('g12-spo-310', 3, T, 'Dans « Le goûter des joueuses est servi dans le vestiaire », ' + NAT + ' [goûter] ?', 'nom', nats('nom'), 'Piège : « goûter » peut être un verbe, mais ici on dit « le goûter », avec un déterminant. C\'est un nom.'),
    // Palier 4 : pièges
    O('g12-spo-401', 4, T, 'Dans « Les skieurs dorment bien après une longue journée », quel est le COD du verbe [dorment] ?', SANS, ['bien', 'une longue journée', 'après une longue journée'], 'Piège : on ne dort pas « quelque chose ». « bien » dit comment, « après une longue journée » dit quand : pas de COD.'),
    I('g12-spo-402', 4, T, 'Dans « Avant le match, la capitaine [lui] sourit », quelle est la fonction du mot entre crochets ?', COI, [COD, SUJ, CCM], 'Piège : on sourit à quelqu\'un. « lui » veut dire « à lui » ou « à elle » : c\'est un COI, pas un COD comme « le ».'),
    K('g12-spo-403', 4, T, 'Dans « Les cyclistes s\'arrêtent [à midi] pour pique-niquer », ' + FCT, CCT, [CCL, CCM, CCC], 'Piège : « à » n\'indique pas toujours un lieu. Ils s\'arrêtent quand ? à midi : complément circonstanciel de temps.'),
    A('g12-spo-404', 4, T, 'Dans « Le jeune champion rencontre [un ancien champion] », ' + FCT, COD, [ATT, COI, SUJ], 'Piège : « rencontrer » n\'est pas un verbe comme être ou devenir, et ce sont deux personnes différentes : c\'est un COD.'),
    Pr12('g12-spo-405', 4, T, CB + '[Le judoka veut apprendre à faire cette prise difficile.]', 'une', nb('une'), 'Piège : « apprendre » et « faire » sont des infinitifs. Seul « veut » est conjugué : il y a une seule proposition.'),
    R12('g12-spo-406', 4, T, 'Dans « Le frère de mes amies, qui est très grand, joue au basket », ' + ANT + ' [qui] ?', 'frère', ['amies', 'basket', 'grand'], 'Piège : « amies » est plus près, mais « est » au singulier et « grand » au masculin montrent qu\'il s\'agit du frère.'),
    V12('g12-spo-407', 4, T, 'Dans « Nous jouons d\'abord au basket, nous nagerons après », ' + NAT + ' [après] ?', 'adverbe', inv('adverbe'), 'Piège : « après » n\'est suivi d\'aucun groupe de mots. Il précise le verbe « nagerons » : ici, c\'est un adverbe.'),
    D('g12-spo-408', 4, T, 'Dans « Leurs grands vélos brillent au soleil », ' + NAT + ' [Leurs] ?', 'déterminant', dp('déterminant'), 'Piège : l\'adjectif « grands » se glisse entre les deux, mais « Leurs » accompagne le nom « vélos » : déterminant.'),
    P('g12-spo-409', 4, T, TYP + '[Ne cours pas sur le bord de la piscine.]', 'impérative', ty('impérative'), 'Piège : la phrase est négative, mais le verbe « cours » est à l\'impératif et donne un ordre : elle est impérative.'),
    S('g12-spo-410', 4, T, 'Dans « Dans les tribunes se lèvent tous les supporters du club », quel est le sujet du verbe [se lèvent] ?', 'tous les supporters du club', ['les tribunes', 'le club', 'les tribunes du club'], 'Piège : le sujet est après le verbe. « Ce sont tous les supporters du club qui se lèvent » : c\'est le sujet.')
  ]);
})();
