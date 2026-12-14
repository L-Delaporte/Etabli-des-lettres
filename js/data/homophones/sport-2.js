/** Thème sport : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'sport';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-spo-101', 1, T, 'Le gardien de but enfile', 'ses', 'gants et son maillot jaune.', 'Au singulier, on dirait « son gant », comme « son maillot » : les gants sont à lui. On écrit « ses ».'),
    CS('h5-spo-102', 1, T, 'Le judoka plie', 'ses', 'affaires et range son kimono dans son sac.', 'On dirait « son affaire », comme « son kimono » : ce sont les affaires du judoka, les siennes. C\'est « ses ».'),
    CS('h5-spo-103', 1, T, 'Le cycliste vérifie', 'ses', 'freins et son casque avant la course.', 'Au singulier, on dirait « son frein », comme « son casque » : les freins sont au cycliste, ce sont les siens. On écrit « ses ».'),
    CS('h5-spo-104', 1, T, 'Regarde', 'ces', 'nageurs-là : ils plongent en même temps !', 'On montre les nageurs du doigt, ceux-là. Au singulier, on dirait « ce nageur-là » : c\'est « ces ».'),
    CS('h5-spo-105', 1, T, '', 'Ces', 'médailles que tu vois là ont été gagnées par notre club.', 'On montre des médailles précises, celles que tu vois là. Au singulier : « cette médaille ». On écrit « ces ».'),
    CS('h5-spo-106', 1, T, 'Pour la course de demain, je choisis', 'ces', 'chaussures-ci.', 'On montre les chaussures, celles-ci. Au singulier, on dirait « cette chaussure-ci » : c\'est donc « ces ».'),
    CS('h5-spo-107', 1, T, 'Le sport préféré de Hans Brinker,', 'c\'est', 'le patin sur les canaux gelés.', 'On peut dire « son sport préféré, cela est le patin » : on présente le sport. On écrit « c\'est ».'),
    CS('h5-spo-108', 1, T, '', 'C\'est', 'l\'arbitre qui donne le coup d\'envoi du match.', 'On peut dire « cela est l\'arbitre qui donne le coup d\'envoi » : ça marche, c\'est donc « c\'est ».'),
    CS('h5-spo-109', 1, T, 'L\'équipe de basket', 's\'est', 'entraînée pendant l\'après-midi au gymnase.', 'C\'est le verbe « s\'entraîner » : avec « je », on dirait « je me suis entraîné ». On écrit « s\'est ».'),
    CS('h5-spo-110', 1, T, 'Le judoka', 's\'est', 'incliné devant son adversaire pour le saluer.', 'Avec « je », on dirait « je me suis incliné » : c\'est le verbe « s\'incliner », donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-spo-201', 2, T, 'Au judo,', 'c\'est', 'le salut qui ouvre et ferme chaque combat.', 'On peut dire « au judo, cela est le salut qui ouvre le combat » : on présente le salut, donc « c\'est ».'),
    CE('h5-spo-202', 2, T, '', 'C\'est', 'au bord de la piscine que la nageuse attend son tour.', 'On peut dire « cela est au bord de la piscine que… » : la phrase présente un lieu. On écrit « c\'est ».'),
    CE('h5-spo-203', 2, T, 'Le Tour de France,', 'c\'est', 'une longue course cycliste qui dure environ trois semaines.', 'On peut dire « le Tour de France, cela est une longue course » : on présente la course. On écrit « c\'est ».'),
    CE('h5-spo-204', 2, T, 'Notre équipe de football', 's\'est', 'qualifiée pour la finale du tournoi.', 'C\'est le verbe « se qualifier » : avec « je », on dirait « je me suis qualifié ». On écrit « s\'est ».'),
    CE('h5-spo-205', 2, T, 'Le grimpeur', 's\'est', 'hissé jusqu\'en haut du mur d\'escalade.', 'Avec « je », on dirait « je me suis hissé » : c\'est le verbe « se hisser », donc « s\'est ».'),
    CE('h5-spo-206', 2, T, 'Ce matin, la classe', 's\'est', 'échauffée avant de courir autour du stade.', 'C\'est le verbe « s\'échauffer » : avec « je », on dirait « je me suis échauffé ». On écrit « s\'est ».'),
    CE('h5-spo-207', 2, T, 'Mon petit frère, qui n\'a que cinq ans,', 'sait', 'déjà nager sans brassards.', 'Le sujet est « mon petit frère » : on peut dire « mon petit frère savait nager ». C\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-spo-208', 2, T, 'Notre entraîneuse', 'sait', 'toujours trouver les mots pour nous encourager.', 'On peut dire « notre entraîneuse savait trouver les mots » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-spo-209', 2, T, 'Le skieur range', 'ses', 'bâtons et son bonnet dans le chalet.', 'Au singulier, on dirait « son bâton », comme « son bonnet » : les bâtons sont à lui. On écrit « ses ».'),
    CE('h5-spo-210', 2, T, 'La nageuse a rangé', 'ses', 'lunettes et son bonnet dans son sac.', 'Les lunettes sont à la nageuse, comme son bonnet : ce sont les siennes. Devant ce nom au pluriel, on écrit « ses ».'),

    // Palier 3 : saisie, 5 ces-ses puis 5 c'est-s'est
    CS('h5-spo-301', 3, T, 'Après une heure de match intense, la basketteuse épuisée étire longuement', 'ses', 'jambes endolories.', 'Les jambes sont à la basketteuse : au singulier, on dirait « sa jambe ». Personne ne les montre du doigt : on écrit « ses ».'),
    CS('h5-spo-302', 3, T, 'Tu aperçois, tout en haut de la piste noire,', 'ces', 'skieurs vêtus de rouge ? Ce sont les moniteurs.', 'On désigne des skieurs précis, ceux qu\'on aperçoit là-haut. Au singulier, on dirait « ce skieur » : c\'est « ces ».'),
    CS('h5-spo-303', 3, T, 'Au micro, le speaker invite le public à applaudir', 'ces', 'courageuses joueuses qui viennent de remporter la finale.', 'On désigne des joueuses précises, celles qui viennent de gagner ; elles ne sont pas « au » speaker. Au singulier : « cette joueuse ». On écrit « ces ».'),
    CS('h5-spo-304', 3, T, 'Ce qui demande le plus d\'efforts en natation,', 'c\'est', 'sans doute de bien respirer pendant le crawl.', 'Après « ce qui… », on peut dire « cela est sans doute de bien respirer » : on présente la difficulté. On écrit « c\'est ».'),
    CS('h5-spo-305', 3, T, 'Une heure avant le coup d\'envoi, le gymnase', 's\'est', 'peu à peu rempli de supporters enthousiastes.', 'Le verbe est « se remplir », coupé par « peu à peu » : le gymnase s\'est rempli. On écrit « s\'est », pas « c\'est ».'),
    CE('h5-spo-306', 3, T, 'Ce maillot blanc à pois rouges,', 'c\'est', 'celui que porte le meilleur grimpeur du Tour de France.', 'Le maillot est annoncé en tête de phrase, puis repris : « ce maillot, cela est celui du meilleur grimpeur ». On écrit « c\'est ».'),
    CE('h5-spo-307', 3, T, 'D\'un bond prodigieux vers sa droite, la gardienne', 's\'est', 'jetée sur le ballon et a arrêté le penalty.', 'Le sujet arrive tard, mais le verbe est « se jeter » : avec « je », on dirait « je me suis jeté ». On écrit « s\'est ».'),
    CE('h5-spo-308', 3, T, 'Parmi tous ces passionnés de basket, qui', 'sait', 'combien de joueurs une équipe aligne sur le terrain ?', 'On peut dire « qui savait combien de joueurs… » : c\'est le verbe savoir, avec « qui » pour sujet. On écrit « sait ».'),
    CE('h5-spo-309', 3, T, 'Si l\'on peut faire du vélo en toute sécurité,', 'c\'est', 'surtout grâce au casque et au respect du code de la route.', 'On peut dire « cela est surtout grâce au casque » : la phrase met en avant la raison. On écrit « c\'est ».'),
    CE('h5-spo-310', 3, T, 'Au coup de sifflet final, le capitaine, ému aux larmes, félicite un à un', 'ses', 'coéquipiers.', 'Les coéquipiers sont ceux du capitaine : au singulier, on dirait « son coéquipier ». Devant ce nom au pluriel, on écrit « ses ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    CS('h5-spo-401', 4, T, 'C\'est la championne qui lève', 'ses', 'deux bras au-dessus de sa tête.', '« C\'est » présente la championne ; le trou est devant un nom : ce sont ses bras à elle (son bras). On écrit « ses ».'),
    CE('h5-spo-402', 4, T, 'Elle range ses skis : elle', 's\'est', 'bien amusée sur les pistes.', '« Ses skis » sont à elle. Dans le trou, c\'est le verbe « s\'amuser » : je me suis amusé. On écrit « s\'est ».'),
    CE('h5-spo-403', 4, T, 'Le coureur', 's\'est', 'tellement bien entraîné qu\'il a fini la course en tête.', 'Le verbe est loin, mais c\'est « s\'entraîner » : je me suis bien entraîné. On écrit donc « s\'est ».'),
    CS('h5-spo-404', 4, T, 'Ces skis-ci sont au club, mais Léa préfère', 'ses', 'propres skis.', '« Ces skis-ci » sont montrés du doigt ; « ses propres skis » sont à Léa, les siens. On écrit « ses ».'),
    CS('h5-spo-405', 4, T, 'Elle s\'est arrêtée pour admirer', 'ces', 'montagnes-là, couvertes de neige.', '« S\'est » vient de « s\'arrêter ». Dans le trou, on montre les montagnes : « cette montagne-là ». C\'est « ces ».'),
    CE('h5-spo-406', 4, T, 'Il sait nager, mais', 'c\'est', 'sur un vélo qu\'il se sent le plus libre.', '« Sait » vient de savoir. Dans le trou, on peut dire « cela est sur un vélo que… » : on écrit « c\'est ».'),
    CE('h5-spo-407', 4, T, 'Ma sœur, qui fait du judo depuis cinq ans,', 'sait', 'tomber sans se faire mal.', 'Le sujet est loin : « ma sœur savait tomber ». C\'est le verbe savoir, on écrit donc « sait ».'),
    CS('h5-spo-408', 4, T, 'Ses chaussures à crampons sont boueuses :', 'c\'est', 'normal après un match sous la pluie.', '« Ses chaussures » sont à lui. Dans le trou, on peut dire « cela est normal » : on écrit « c\'est ».'),
    CE('h5-spo-409', 4, T, 'Toute l\'équipe, du gardien aux attaquants,', 's\'est', 'réunie autour de l\'arbitre.', 'Le sujet est loin, mais le verbe est « se réunir » : je me suis réuni. On écrit donc « s\'est ».'),
    CS('h5-spo-410', 4, T, 'Le skieur, qui s\'est bien entraîné, range', 'ses', 'skis et son casque.', '« S\'est » vient de « s\'entraîner ». Dans le trou, ce sont ses skis à lui, comme son casque : « ses ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-spo-101', 1, T, 'Demain, l\'entraînement de natation commence une heure', 'plus tôt', 'que d\'habitude.', 'On peut dire « une heure plus tard que d\'habitude » : on parle du temps. On écrit « plus tôt » en deux mots.'),
    PT('h6-spo-102', 1, T, 'Le coureur part dix minutes', 'plus tôt', 'pour éviter la chaleur de midi.', 'On peut dire « dix minutes plus tard » : c\'est le contraire, on parle de l\'heure. C\'est « plus tôt ».'),
    PT('h6-spo-103', 1, T, 'Les skieurs se lèvent', 'plus tôt', 'qu\'hier pour profiter de la neige fraîche.', 'On peut dire « ils se lèvent plus tard qu\'hier » : on parle de l\'heure du réveil. On écrit « plus tôt ».'),
    PT('h6-spo-104', 1, T, 'Arrive au gymnase un peu', 'plus tôt', 'pour t\'échauffer tranquillement.', 'On peut dire « arrive un peu plus tard » : la phrase garde un sens, elle parle du temps. C\'est « plus tôt ».'),
    PT('h6-spo-105', 1, T, 'Le combat de judo a fini', 'plus tôt', 'que prévu grâce à un ippon.', 'On peut dire « il a fini plus tard que prévu » : on parle du moment. On écrit donc « plus tôt ».'),
    PT('h6-spo-106', 1, T, 'Ce soir, je préfère faire du vélo', 'plutôt', 'que regarder la télévision.', 'Ici, on choisit le vélo de préférence : « plus tard que regarder » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-spo-107', 1, T, 'La piste de ski est', 'plutôt', 'facile pour les débutants.', 'Ici, « plutôt » veut dire « assez » : la piste est assez facile. « Plus tard facile » ne veut rien dire.'),
    PT('h6-spo-108', 1, T, 'Pour aller au stade, prends', 'plutôt', 'ton vélo que la voiture.', 'On choisit le vélo de préférence : « prends plus tard ton vélo » n\'a pas de sens ici. On écrit « plutôt ».'),
    PT('h6-spo-109', 1, T, 'Notre équipe joue', 'plutôt', 'bien depuis le début de la saison.', '« Plutôt bien » veut dire « assez bien » : on ne peut pas dire « plus tard bien ». On écrit « plutôt ».'),
    PT('h6-spo-110', 1, T, 'Choisis', 'plutôt', 'des chaussures légères pour la course.', 'On conseille de préférence des chaussures légères : « choisis plus tard » ne va pas. On écrit « plutôt ».'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-spo-201', 2, T, '', 'Quand', 'l\'arbitre siffle, les joueurs s\'arrêtent aussitôt.', 'On peut dire « lorsque l\'arbitre siffle » : on parle du moment. On écrit « quand », avec un d.'),
    QQ('h6-spo-202', 2, T, 'Je bois de l\'eau', 'quand', 'je fais une pause pendant l\'entraînement.', 'On peut dire « lorsque je fais une pause » : ça marche, on parle du moment. C\'est « quand ».'),
    QQ('h6-spo-203', 2, T, '', 'Quand', 'commence la saison de ski cette année ?', 'La question porte sur le moment : « à quel moment commence la saison ? ». On écrit « quand ».'),
    QQ('h6-spo-204', 2, T, 'Mon chien court à côté de moi', 'quand', 'je fais mon footing.', 'On peut dire « lorsque je fais mon footing » : on parle du moment. On écrit « quand ».'),
    QQ('h6-spo-205', 2, T, 'Lina adore l\'escalade ;', 'quant', 'à son frère, il préfère le judo.', 'Le mot est suivi de « à » et veut dire « pour ce qui est de son frère ». On écrit « quant », avec un t.'),
    QQ('h6-spo-206', 2, T, '', 'Quant', 'aux médailles, elles seront remises après la dernière course.', 'Le mot est suivi de « aux » : « pour ce qui est des médailles ». « Lorsque aux médailles » ne va pas : c\'est « quant ».'),
    QQ('h6-spo-207', 2, T, 'Je vais au cours de basket. Et', 'quant', 'à toi, que fais-tu mercredi ?', '« Quant à toi » veut dire « et toi, de ton côté ». Le mot est suivi de « à » : on écrit « quant ».'),
    QQ('h6-spo-208', 2, T, 'Je ne fais du ski', 'qu\'en', 'hiver, à la montagne.', 'C\'est « ne… que » suivi de « en hiver » : je fais du ski seulement en hiver. On écrit « qu\'en ».'),
    QQ('h6-spo-209', 2, T, 'Tu as vu le match d\'hier soir :', 'qu\'en', 'penses-tu ?', 'On peut dire « que penses-tu de cela ? » : c\'est « que » + « en ». On écrit « qu\'en ».'),
    QQ('h6-spo-210', 2, T, 'Cette piscine en plein air n\'ouvre', 'qu\'en', 'été, de juin à septembre.', 'C\'est « ne… que » suivi de « en été » : elle ouvre seulement en été. On écrit « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt-plutôt puis 5 quand-quant
    PT('h6-spo-301', 3, T, 'Si nous étions partis ne serait-ce qu\'un quart d\'heure', 'plus tôt', ', nous n\'aurions pas raté le départ de la course.', 'On peut dire « un quart d\'heure plus tard » : le contraire garde un sens, on parle du moment. On écrit « plus tôt » en deux mots.'),
    PT('h6-spo-302', 3, T, 'Pour éviter les fortes chaleurs, les organisateurs donneront le départ deux heures', 'plus tôt', 'que l\'an dernier.', 'On peut dire « deux heures plus tard que l\'an dernier » : on parle de l\'heure du départ. C\'est « plus tôt ».'),
    PT('h6-spo-303', 3, T, '', 'Plutôt', 'que de prendre l\'ascenseur, les joueurs montent au vestiaire par l\'escalier.', '« Plutôt que de » marque une préférence : on choisit l\'escalier. « Plus tard que de prendre » n\'a pas de sens : on écrit « plutôt ».'),
    PT('h6-spo-304', 3, T, 'Après une longue course sous le soleil, les médecins conseillent de boire de l\'eau', 'plutôt', 'qu\'un soda.', 'On conseille l\'eau de préférence au soda : « boire de l\'eau plus tard qu\'un soda » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-spo-305', 3, T, 'Malgré la pluie qui rendait le terrain glissant, les deux équipes ont livré un match', 'plutôt', 'équilibré.', '« Plutôt équilibré » veut dire « assez équilibré » : « plus tard équilibré » n\'a aucun sens. On écrit « plutôt ».'),
    QQ('h6-spo-306', 3, T, 'Tout le public se lève', 'quand', ', à la dernière seconde, notre équipe marque le panier de la victoire.', 'Le moment est coupé par « à la dernière seconde », mais on peut dire « lorsque notre équipe marque ». On écrit « quand ».'),
    QQ('h6-spo-307', 3, T, 'Le mardi, mes camarades vont à la piscine ;', 'quant', 'à moi, je rejoins le club de judo.', 'Le mot est suivi de « à » : « pour ce qui est de moi ». « Lorsque à moi » ne va pas : c\'est « quant ».'),
    QQ('h6-spo-308', 3, T, 'Emporté par sa vitesse, le skieur ne parvient à s\'arrêter', 'qu\'en', 'bas de la piste.', 'C\'est « ne… que » + « en bas », coupé par « parvient à s\'arrêter » : il s\'arrête seulement en bas. On écrit « qu\'en ».'),
    QQ('h6-spo-309', 3, T, 'Les athlètes se demandent', 'quand', 'auront lieu les prochaines épreuves de qualification.', 'Les athlètes se demandent à quel moment auront lieu les épreuves : la question porte sur le moment. On écrit « quand ».'),
    QQ('h6-spo-310', 3, T, 'Je maîtrise les règles du football, mais', 'quant', 'aux subtilités du rugby, je suis encore débutant.', 'Le mot est suivi de « aux » : « pour ce qui est des subtilités du rugby ». On écrit « quant », avec un t.'),

    // Palier 4 : pièges, les deux cartes mélangées
    QQ('h6-spo-401', 4, T, 'Plutôt que de rester assis,', 'quand', 'il pleut, nous jouons au gymnase.', '« Plutôt » veut dire « de préférence ». Dans le trou, on peut dire « lorsqu\'il pleut » : on écrit « quand ».'),
    PT('h6-spo-402', 4, T, 'Quand la piscine ouvre', 'plus tôt', ', nous nageons avant l\'école.', '« Quand » donne le moment. Dans le trou, on peut dire « ouvre plus tard » : c\'est le temps, donc « plus tôt ».'),
    PT('h6-spo-403', 4, T, 'Quant à la course, Léo la trouve', 'plutôt', 'courte cette année.', '« Quant à » veut dire « pour ce qui est de ». Dans le trou, « plutôt courte » = « assez courte » : « plutôt ».'),
    QQ('h6-spo-404', 4, T, 'Les joueurs ont quitté le terrain sous la pluie ; le public,', 'quant', 'à lui, a chanté jusqu\'au coup de sifflet final.', '« Quant à lui », glissé au milieu de la phrase, veut dire « pour ce qui le concerne ». « Lorsque à lui » ne va pas : on écrit « quant », avec un t.'),
    QQ('h6-spo-405', 4, T, 'Quand il neige, mon frère ne skie', 'qu\'en', 'forêt, à l\'abri du vent.', '« Quand » donne le moment. Dans le trou, c\'est « ne… que » + « en forêt » : seulement en forêt. On écrit « qu\'en ».'),
    PT('h6-spo-406', 4, T, 'Ma grand-mère, qui adore les balades à vélo, se lève toujours', 'plus tôt', 'que nous.', 'Le mot est loin du verbe, mais on peut dire « se lève plus tard que nous » : on parle du temps. « Plus tôt ».'),
    QQ('h6-spo-407', 4, T, 'Plus tôt dans la saison, nous nous demandions', 'quand', 'notre équipe gagnerait enfin.', 'On se demandait à quel moment l\'équipe gagnerait : la question porte sur le moment. On écrit « quand ».'),
    PT('h6-spo-408', 4, T, 'Quand il fait chaud, je cours', 'plutôt', 'le matin que le soir.', 'Je choisis le matin de préférence au soir : « plus tard le matin que le soir » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-spo-409', 4, T, 'Plutôt que le judo, Sami a choisi l\'escalade ;', 'quant', 'à sa sœur, elle fait du basket.', '« Plutôt » marque la préférence. Le trou est suivi de « à » : « pour ce qui est de sa sœur ». C\'est « quant ».'),
    PT('h6-spo-410', 4, T, 'Le départ du marathon a été avancé : il aura lieu une heure', 'plus tôt', '.', 'Un départ avancé a lieu avant l\'heure prévue, le contraire de « plus tard ». On écrit « plus tôt ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-spo-101', 1, T, 'Nos supporters ont agité leurs drapeaux pendant', 'tout', 'le tournoi de basket.', 'Le nom « tournoi » est masculin singulier, avec « le » devant : on écrit « tout le tournoi ».'),
    TT('h7-spo-102', 1, T, '', 'Tout', 'le club est venu encourager les nageurs.', '« Le club » est masculin singulier : on écrit « tout le club », sans s ni e.'),
    TT('h7-spo-103', 1, T, 'Le skieur a descendu', 'tout', 'le versant de la montagne.', '« Le versant » est un nom masculin singulier : on écrit « tout le versant ».'),
    TT('h7-spo-104', 1, T, 'Nous nous entraînons', 'tous', 'les mercredis au gymnase.', '« Les mercredis » est masculin pluriel : on écrit « tous les mercredis », avec un s.'),
    TT('h7-spo-105', 1, T, '', 'Tous', 'les coureurs portent un dossard numéroté.', '« Les coureurs » est masculin pluriel : on écrit « tous les coureurs », avec un s.'),
    TT('h7-spo-106', 1, T, 'Robin des Bois défie', 'tous', 'les archers du concours.', '« Les archers » est masculin pluriel : on écrit « tous les archers », avec un s.'),
    TT('h7-spo-107', 1, T, 'Il a neigé', 'toute', 'la nuit sur les pistes de ski.', '« La nuit » est un nom féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-spo-108', 1, T, 'Le judoka a gardé son calme pendant', 'toute', 'la durée du combat.', '« La durée » est un nom féminin singulier : on écrit « toute la durée », avec un e.'),
    TT('h7-spo-109', 1, T, 'La nageuse a gagné', 'toutes', 'ses courses cette saison.', '« Ses courses » est féminin pluriel : on écrit « toutes ses courses », avec -es.'),
    TT('h7-spo-110', 1, T, '', 'Toutes', 'les équipes défilent dans le stade avant la compétition.', '« Les équipes » est féminin pluriel : on écrit « toutes les équipes », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-spo-201', 2, T, '', 'Quel', 'magnifique but de la tête en pleine lucarne !', 'On s\'exclame sur « but », masculin singulier, même avec « magnifique » entre les deux. « Qu\'il magnifique but » ne va pas : « quel ».'),
    QE('h7-spo-202', 2, T, 'Sais-tu dans', 'quel', 'pays est né le judo ?', 'On interroge sur « pays », masculin singulier. « Qu\'il pays » ne veut rien dire : on écrit « quel ».'),
    QE('h7-spo-203', 2, T, 'Dans', 'quelle', 'piscine municipale vas-tu nager samedi matin ?', 'On interroge sur « piscine », féminin singulier. « Qu\'il piscine » ne va pas : on écrit « quelle ».'),
    QE('h7-spo-204', 2, T, 'Je me demande', 'quelle', 'équipe va gagner la coupe.', 'On s\'interroge sur « équipe », féminin singulier. « Qu\'il équipe » ne va pas : c\'est « quelle ».'),
    QE('h7-spo-205', 2, T, '', 'Quelles', 'sont les couleurs du maillot de ton équipe ?', 'On interroge sur « les couleurs », un nom féminin pluriel : on écrit « quelles », avec -les.'),
    QE('h7-spo-206', 2, T, 'L\'arbitre explique', 'quelles', 'règles il faut respecter sur le terrain.', '« Règles » est un nom féminin pluriel. « Qu\'il règles » ne va pas : on écrit « quelles ».'),
    QE('h7-spo-207', 2, T, 'Ma sœur dit', 'qu\'elle', 'adore l\'escalade en falaise.', 'On peut dire « mon frère dit qu\'il adore l\'escalade » : ça marche, c\'est donc « qu\'elle » (que + elle).'),
    QE('h7-spo-208', 2, T, 'La nageuse est si rapide', 'qu\'elle', 'gagne presque toutes ses courses.', 'On peut dire « le nageur est si rapide qu\'il gagne » : ça marche. C\'est « qu\'elle », que + elle.'),
    QE('h7-spo-209', 2, T, 'Léa est contente : c\'est le premier match', 'qu\'elle', 'joue avec l\'équipe.', 'On peut dire « c\'est le premier match qu\'il joue » : ça marche. On écrit « qu\'elle », que + elle.'),
    QE('h7-spo-210', 2, T, 'Tu sais à', 'quel', 'âge on peut commencer le ski ?', 'On interroge sur « âge », un nom masculin singulier. « Qu\'il âge » ne va pas : on écrit « quel ».'),

    // Palier 3 : saisie, 5 tout-tous puis 5 quel-quelle
    TT('h7-spo-301', 3, T, 'Sous une pluie battante, notre équipe a parcouru', 'tout', 'ce circuit de dix kilomètres sans ralentir.', 'Il n\'y a pas « le » ici, mais « ce » : « ce circuit » est masculin singulier. On écrit « tout ce circuit », sans s ni e.'),
    TT('h7-spo-302', 3, T, 'Mon frère connaît par cœur les scores de', 'tous', 'ces anciens matchs de basket.', '« Ces anciens matchs » est masculin pluriel, même avec l\'adjectif avant le nom : on écrit « tous ces matchs », avec un s.'),
    TT('h7-spo-303', 3, T, 'Nous avons dévalé les pistes', 'toute', 'cette belle matinée ensoleillée.', '« Cette matinée » est féminin singulier, même avec « belle » entre les deux : on écrit « toute cette matinée », avec un e.'),
    TT('h7-spo-304', 3, T, 'Grâce à des années d\'entraînement, la grimpeuse connaît', 'toutes', 'les minuscules prises de ce mur d\'escalade.', '« Les prises » est féminin pluriel, malgré « minuscules » qui s\'intercale : on écrit « toutes les prises », avec -es.'),
    TT('h7-spo-305', 3, T, 'Avant le coup d\'envoi, l\'arbitre examine les crampons des joueurs : ils doivent', 'tous', 'être en bon état.', 'Ici, le mot ne précède pas un nom : il remplace « les crampons », masculin pluriel (ils doivent tous être en bon état). On écrit « tous ».'),
    QE('h7-spo-306', 3, T, '', 'Quel', 'est, selon toi, le sport le plus exigeant en hiver ?', 'Le nom est loin, après le verbe « être » : on interroge sur « le sport », masculin singulier. « Qu\'il est le sport » ne va pas : « quel ».'),
    QE('h7-spo-307', 3, T, 'Sais-tu à', 'quelle', 'hauteur est fixé le filet d\'un terrain de badminton ?', '« Hauteur » est un nom féminin singulier (une hauteur). « À qu\'il hauteur » ne veut rien dire : on écrit « quelle ».'),
    QE('h7-spo-308', 3, T, 'Notre capitaine sourit, car elle sait au fond d\'elle-même', 'qu\'elle', 'a tout donné pendant ce match.', 'On peut dire « il sait au fond de lui-même qu\'il a tout donné » : ça marche. On écrit « qu\'elle », que + elle.'),
    QE('h7-spo-309', 3, T, 'Devine', 'quelles', 'nageuses du club ont battu, samedi, le record régional du relais !', '« Nageuses » est un nom féminin pluriel. « Qu\'il nageuses » ne va pas : on écrit « quelles », avec -les.'),
    QE('h7-spo-310', 3, T, 'Maëlle s\'est tellement entraînée cet été', 'qu\'elle', 'court désormais dix kilomètres sans s\'arrêter.', 'Après « tellement… », on peut dire « Malo s\'est tellement entraîné qu\'il court dix kilomètres » : ça marche. C\'est « qu\'elle ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    TT('h7-spo-401', 4, T, 'Tous les skieurs sont là, et', 'toute', 'la piste est à nous !', '« Tous les skieurs » est au masculin pluriel, mais le trou est devant « la piste », féminin singulier : « toute ».'),
    QE('h7-spo-402', 4, T, 'Quelle chance : ma sœur a dit', 'qu\'elle', 'viendrait voir mon match !', '« Quelle chance » s\'exclame sur un nom. Dans le trou : « mon frère a dit qu\'il viendrait ». C\'est « qu\'elle ».'),
    TT('h7-spo-403', 4, T, 'Après sa première victoire, la jeune gymnaste est', 'toute', 'fière de sa médaille.', 'Ici, le mot est devant un adjectif et veut dire « très » : il est invariable, sauf devant un adjectif féminin qui commence par une consonne. On écrit « toute fière ».'),
    QE('h7-spo-404', 4, T, 'Tout le public se demande', 'quel', 'coureur va franchir la ligne en premier.', '« Tout le public » est un piège. Le trou est devant « coureur », masculin singulier : on écrit « quel ».'),
    TT('h7-spo-405', 4, T, 'Toutes les joueuses sourient, car', 'tout', 'le gymnase chante pour elles.', '« Toutes les joueuses » est féminin pluriel, mais le trou est devant « le gymnase », masculin singulier : « tout ».'),
    QE('h7-spo-406', 4, T, 'Tous les élèves veulent savoir', 'quelles', 'épreuves auront lieu à la fête du sport.', '« Tous » va avec « élèves ». Le trou est devant « épreuves », féminin pluriel : on écrit « quelles ».'),
    TT('h7-spo-407', 4, T, 'Quelle énergie ! La coach encourage', 'tous', 'ses nageurs jusqu\'à l\'arrivée.', '« Quelle énergie » est une exclamation. Le trou est devant « ses nageurs », masculin pluriel : « tous ».'),
    QE('h7-spo-408', 4, T, 'Avec toutes ces descentes, devine à', 'quelle', 'vitesse roule la cycliste !', '« Toutes » va avec « descentes ». Le trou est devant « vitesse », féminin singulier : on écrit « quelle ».'),
    QE('h7-spo-409', 4, T, 'Notre gardienne reste toujours concentrée,', 'quelle', 'que soit la météo.', 'Piège : « qu\'il que soit » ne va pas. Dans « quelle que soit », le mot s\'accorde avec « la météo », féminin singulier : on écrit « quelle ».'),
    TT('h7-spo-410', 4, T, 'Quel bonheur de nager dans la mer pendant', 'toute', 'une semaine de vacances !', '« Quel bonheur » s\'exclame sur un nom. Le trou est devant « une semaine », féminin singulier : « toute ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-spo-101', 1, T, 'Il y a', 'peu', 'de neige sur les pistes cette semaine.', '« Peu de neige » veut dire « pas beaucoup de neige ». On ne peut pas dire « pouvait de neige » : c\'est « peu ».'),
    PP('h8-spo-102', 1, T, 'Le marathonien boit un', 'peu', 'd\'eau à chaque ravitaillement.', '« Un peu d\'eau » veut dire une petite quantité. « Un pouvait d\'eau » ne va pas : on écrit « peu ».'),
    PP('h8-spo-103', 1, T, 'Ce petit club compte', 'peu', 'de joueurs, mais ils sont très motivés.', '« Peu de joueurs » veut dire « pas beaucoup de joueurs ». « Pouvait de joueurs » ne va pas : c\'est « peu ».'),
    PP('h8-spo-104', 1, T, 'Attends un', 'peu', ', le match va bientôt reprendre !', '« Attends un peu » veut dire « attends un petit moment ». « Un pouvait » ne veut rien dire : c\'est « peu ».'),
    PP('h8-spo-105', 1, T, 'Au football, dans sa surface, le gardien', 'peut', 'prendre le ballon avec les mains.', 'On peut dire « le gardien pouvait prendre le ballon » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-spo-106', 1, T, 'Ma grand-mère', 'peut', 'encore nager un kilomètre sans s\'arrêter.', 'On peut dire « ma grand-mère pouvait nager » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-spo-107', 1, T, 'Cyrano', 'peut', 'manier l\'épée en récitant des vers.', 'On peut dire « Cyrano pouvait manier l\'épée » : c\'est le verbe pouvoir. On écrit « peut », avec un t.'),
    PP('h8-spo-108', 1, T, 'Tu', 'peux', 'prendre mon vélo pour aller au stade.', 'On peut dire « tu pouvais prendre mon vélo » : c\'est le verbe pouvoir, avec « tu ». On écrit « peux ».'),
    PP('h8-spo-109', 1, T, 'Je', 'peux', 'grimper jusqu\'en haut du mur sans aide.', 'On peut dire « je pouvais grimper » : c\'est le verbe pouvoir, avec « je ». On écrit « peux », avec un x.'),
    PP('h8-spo-110', 1, T, 'Est-ce que je', 'peux', 'jouer dans l\'équipe de football ?', 'On peut dire « est-ce que je pouvais jouer » : c\'est le verbe pouvoir avec « je ». On écrit « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-spo-201', 2, T, 'Le stade est fermé : nous', 'n\'y', 'jouerons pas aujourd\'hui.', 'On peut dire « nous ne jouerons pas là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-202', 2, T, 'Il', 'n\'y', 'a plus une seule place dans le car qui emmène l\'équipe.', '« Il n\'y a plus » vient de « il y a », avec « ne » devant. On écrit « n\'y ».'),
    NY('h8-spo-203', 2, T, 'Mon frère adore la piscine, mais ma sœur', 'n\'y', 'va jamais.', 'On peut dire « ma sœur ne va jamais là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-204', 2, T, 'Ce gymnase est loin : je', 'n\'y', 'vais qu\'à vélo.', 'On peut dire « je ne vais là qu\'à vélo » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-205', 2, T, 'L\'arbitre a vu la faute ? Non, il', 'n\'y', 'a pas fait attention.', 'On peut dire « il n\'a pas fait attention à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-206', 2, T, 'Le judoka ne mange', 'ni', 'bonbons ni gâteaux avant un combat.', 'Le mot relie deux choses qu\'on refuse : ni bonbons, ni gâteaux. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-spo-207', 2, T, 'Ce coureur ne craint', 'ni', 'la pluie ni le vent.', 'Le mot relie deux choses : ni la pluie, ni le vent. « À cela » ne marche pas ici : on écrit « ni ».'),
    NY('h8-spo-208', 2, T, 'Ma cousine ne fait', 'ni', 'judo ni basket : elle préfère la natation.', 'Le mot relie deux sports qu\'elle ne fait pas : ni judo, ni basket. On écrit « ni ».'),
    NY('h8-spo-209', 2, T, 'L\'arbitre ne siffle', 'ni', 'faute ni hors-jeu : le but compte !', 'Le mot relie deux choses : ni faute, ni hors-jeu. On ne peut pas dire « ne siffle là » : c\'est « ni ».'),
    NY('h8-spo-210', 2, T, 'Le nageur ne porte', 'ni', 'montre ni bijou dans le bassin.', 'Le mot relie deux objets refusés : ni montre, ni bijou. « À cela » ne marche pas : on écrit « ni ».'),

    // Palier 3 : saisie, 5 peu-peut puis 5 ni-n'y
    PP('h8-spo-301', 3, T, 'Le match est reporté : déçus, les supporters regagnent', 'peu', 'à peu la sortie du stade.', '« Peu à peu » veut dire « petit à petit ». « Pouvait à peu » ne veut rien dire : on écrit « peu », sans t.'),
    PP('h8-spo-302', 3, T, 'Sur cette piste cyclable séparée de la route, on', 'peut', 'enfin rouler sans craindre les voitures.', 'On peut dire « on pouvait enfin rouler » : c\'est le verbe pouvoir avec « on », qui se conjugue comme « il ». On écrit « peut ».'),
    PP('h8-spo-303', 3, T, 'Si tu t\'entraînes régulièrement tout l\'hiver, tu', 'peux', 'espérer courir bien plus vite au printemps.', 'Le sujet « tu » est loin du « si », mais on peut dire « tu pouvais espérer » : avec « tu », on écrit « peux ».'),
    PP('h8-spo-304', 3, T, 'Arrivée en retard, l\'équipe adverse a eu bien', 'peu', 'de temps pour s\'échauffer.', '« Bien peu de temps » veut dire « vraiment pas beaucoup de temps ». « Bien pouvait de temps » ne va pas : c\'est « peu ».'),
    PP('h8-spo-305', 3, T, 'Bien placé au centre de ses buts, le gardien', 'peut', 'plonger aussi bien à droite qu\'à gauche.', 'On peut dire « le gardien pouvait plonger » : c\'est le verbe pouvoir. On écrit « peut », avec un t.'),
    NY('h8-spo-306', 3, T, 'Le curling est un sport tout nouveau pour moi : je', 'n\'y', 'ai encore jamais joué.', 'On peut dire « je n\'ai encore jamais joué à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-307', 3, T, 'Déterminé à battre son record, ce cycliste ne s\'arrête', 'ni', 'pour boire ni pour reprendre son souffle.', 'Le mot relie deux choses qu\'il ne fait pas : ni pour boire, ni pour reprendre son souffle. On écrit « ni ».'),
    NY('h8-spo-308', 3, T, 'Le ballon a roulé sous le banc, mais Tom, concentré sur le jeu,', 'n\'y', 'prête aucune attention.', 'On peut dire « Tom ne prête aucune attention à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-309', 3, T, '', 'Ni', 'le vent glacial ni la pluie battante n\'empêchent les cyclistes du club de sortir.', 'Le mot relie deux choses : ni le vent, ni la pluie. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-spo-310', 3, T, 'Ce match s\'annonce difficile, mais notre équipe', 'n\'y', 'renoncera pour rien au monde.', 'On peut dire « notre équipe ne renoncera à cela pour rien au monde » : c\'est « ne » + « y ». On écrit « n\'y ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    NY('h8-spo-401', 4, T, 'Il n\'y a', 'ni', 'arbitre ni ballon sur le terrain pour l\'instant.', '« Il n\'y a » vient de « il y a ». Le trou relie deux choses absentes : ni arbitre, ni ballon. C\'est « ni ».'),
    PP('h8-spo-402', 4, T, 'Tu peux venir, mais il reste', 'peu', 'de places dans le gymnase.', '« Tu peux » vient de pouvoir. Dans le trou, « peu de places » = « pas beaucoup de places » : « peu ».'),
    NY('h8-spo-403', 4, T, 'Ni Paul ni Inès ne connaissent cette piscine : ils', 'n\'y', 'ont jamais nagé.', '« Ni » relie Paul et Inès. Dans le trou : « ils n\'ont jamais nagé là ». C\'est « ne » + « y » : « n\'y ».'),
    PP('h8-spo-404', 4, T, 'Peu de gens le savent, mais on', 'peut', 'skier au printemps sur certains glaciers.', '« Peu de gens » = pas beaucoup. Dans le trou, « on pouvait skier » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-spo-405', 4, T, 'Avec un peu d\'entraînement, tu', 'peux', 'réussir ce saut.', '« Un peu » veut dire une petite quantité. Dans le trou, « tu pouvais réussir » : avec « tu », on écrit « peux ».'),
    NY('h8-spo-406', 4, T, 'Notre gardienne, qui joue depuis peu, n\'a encaissé', 'ni', 'but ni penalty.', 'Le mot relie deux choses : ni but, ni penalty. « À cela » ne marche pas ici : on écrit « ni ».'),
    PP('h8-spo-407', 4, T, 'Si le vent est favorable, ce record', 'peut', 'être battu dès demain.', 'Piège : ce n\'est pas « peut-être » (sans doute). On peut dire « ce record pouvait être battu » : c\'est le verbe pouvoir, suivi de « être ». On écrit « peut ».'),
    NY('h8-spo-408', 4, T, 'Le vestiaire est propre : personne', 'n\'y', 'a laissé de chaussettes.', 'On peut dire « personne n\'a laissé de chaussettes là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    PP('h8-spo-409', 4, T, 'Il peut neiger ce soir, mais', 'peu', 'importe : nous skierons quand même !', '« Il peut » vient de pouvoir. « Peu importe » veut dire « cela ne compte pas beaucoup » : on écrit « peu ».'),
    NY('h8-spo-410', 4, T, 'Même sans médaille', 'ni', 'trophée, notre équipe a passé une journée formidable.', '« Sans » est un piège. Le trou relie deux choses : sans médaille, ni trophée. « À cela » ne marche pas : c\'est « ni ».')
  ]);
})();
