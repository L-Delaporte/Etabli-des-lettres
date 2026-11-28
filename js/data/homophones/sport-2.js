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
    CS('h5-spo-103', 1, T, 'Le cycliste gonfle les pneus de son vélo, puis vérifie', 'ses', 'propres freins.', '« Ses propres freins », ce sont les siens : au singulier, on dirait « son propre frein ». On écrit « ses ».'),
    CS('h5-spo-104', 1, T, 'Regarde', 'ces', 'nageurs-là : ils plongent en même temps !', 'On montre les nageurs du doigt, ceux-là. Au singulier, on dirait « ce nageur-là » : c\'est « ces ».'),
    CS('h5-spo-105', 1, T, '', 'Ces', 'médailles que tu vois là ont été gagnées par notre club.', 'On montre des médailles précises, celles que tu vois là. Au singulier : « cette médaille ». On écrit « ces ».'),
    CS('h5-spo-106', 1, T, 'Pour la course de demain, je choisis', 'ces', 'chaussures-ci.', 'On montre les chaussures, celles-ci. Au singulier, on dirait « cette chaussure-ci » : c\'est donc « ces ».'),
    CS('h5-spo-107', 1, T, 'Le sport préféré de ma cousine,', 'c\'est', 'l\'escalade en salle.', 'On peut dire « son sport préféré, cela est l\'escalade » : on présente le sport. On écrit « c\'est ».'),
    CS('h5-spo-108', 1, T, '', 'C\'est', 'l\'arbitre qui donne le coup d\'envoi du match.', 'On peut dire « cela est l\'arbitre qui donne le coup d\'envoi » : ça marche, c\'est donc « c\'est ».'),
    CS('h5-spo-109', 1, T, 'L\'équipe de basket', 's\'est', 'entraînée pendant l\'après-midi au gymnase.', 'C\'est le verbe « s\'entraîner » : avec « je », on dirait « je me suis entraîné ». On écrit « s\'est ».'),
    CS('h5-spo-110', 1, T, 'Le judoka', 's\'est', 'incliné devant son adversaire pour le saluer.', 'Avec « je », on dirait « je me suis incliné » : c\'est le verbe « s\'incliner », donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-spo-201', 2, T, 'Au judo,', 'c\'est', 'le salut qui ouvre et ferme chaque combat.', 'On peut dire « au judo, cela est le salut qui ouvre le combat » : on présente le salut, donc « c\'est ».'),
    CE('h5-spo-202', 2, T, '', 'C\'est', 'au bord de la piscine que la nageuse attend son tour.', 'On peut dire « cela est au bord de la piscine que… » : la phrase présente un lieu. On écrit « c\'est ».'),
    CE('h5-spo-203', 2, T, 'Le Tour de France,', 'c\'est', 'une course cycliste de trois semaines.', 'On peut dire « le Tour de France, cela est une course » : on présente la course. On écrit « c\'est ».'),
    CE('h5-spo-204', 2, T, 'Notre équipe de football', 's\'est', 'qualifiée pour la finale du tournoi.', 'C\'est le verbe « se qualifier » : avec « je », on dirait « je me suis qualifié ». On écrit « s\'est ».'),
    CE('h5-spo-205', 2, T, 'Le grimpeur', 's\'est', 'hissé jusqu\'en haut du mur d\'escalade.', 'Avec « je », on dirait « je me suis hissé » : c\'est le verbe « se hisser », donc « s\'est ».'),
    CE('h5-spo-206', 2, T, 'Ce matin, la classe', 's\'est', 'échauffée avant de courir autour du stade.', 'C\'est le verbe « s\'échauffer » : avec « je », on dirait « je me suis échauffé ». On écrit « s\'est ».'),
    CE('h5-spo-207', 2, T, 'Mon petit frère', 'sait', 'déjà nager sans brassards.', 'On peut dire « mon petit frère savait nager » : c\'est le verbe savoir. On écrit « sait ».'),
    CE('h5-spo-208', 2, T, 'Notre entraîneuse', 'sait', 'toujours trouver les mots pour nous encourager.', 'On peut dire « notre entraîneuse savait trouver les mots » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-spo-209', 2, T, 'Le skieur range', 'ses', 'bâtons et son bonnet dans le chalet.', 'Au singulier, on dirait « son bâton », comme « son bonnet » : les bâtons sont à lui. On écrit « ses ».'),
    CE('h5-spo-210', 2, T, 'La nageuse a rangé', 'ses', 'lunettes et son bonnet dans son sac.', 'Les lunettes sont à la nageuse, comme son bonnet : ce sont les siennes. Devant ce nom au pluriel, on écrit « ses ».'),

    // Palier 3 : saisie, 5 ces-ses puis 5 c'est-s'est
    CS('h5-spo-301', 3, T, 'Après l\'entraînement, la basketteuse étire', 'ses', 'jambes et son dos.', 'Au singulier, on dirait « sa jambe », comme « son dos » : les jambes sont à elle. On écrit « ses ».'),
    CS('h5-spo-302', 3, T, 'Tu vois', 'ces', 'skieurs là-haut ? Ils descendent la piste noire.', 'On montre des skieurs précis, ceux de là-haut. Au singulier, on dirait « ce skieur » : c\'est « ces ».'),
    CS('h5-spo-303', 3, T, 'Prends', 'ces', 'ballons-ci pour le match de cet après-midi.', 'On montre les ballons, ceux-ci. Au singulier, on dirait « ce ballon-ci » : on écrit donc « ces ».'),
    CS('h5-spo-304', 3, T, 'Le plus dur en natation,', 'c\'est', 'de bien respirer pendant le crawl.', 'On peut dire « le plus dur, cela est de bien respirer » : ça marche. On écrit « c\'est ».'),
    CS('h5-spo-305', 3, T, 'Le gymnase', 's\'est', 'rempli de supporters pour la finale.', 'C\'est le verbe « se remplir » : le gymnase se remplit. Au passé, on écrit « s\'est », pas « c\'est ».'),
    CE('h5-spo-306', 3, T, 'Regarde ce maillot à pois :', 'c\'est', 'celui du meilleur grimpeur du Tour.', 'On peut dire « cela est celui du meilleur grimpeur » : on présente le maillot. On écrit « c\'est ».'),
    CE('h5-spo-307', 3, T, 'La gardienne', 's\'est', 'lancée pour arrêter le penalty.', 'Avec « je », on dirait « je me suis lancé » : c\'est le verbe « se lancer ». On écrit « s\'est ».'),
    CE('h5-spo-308', 3, T, 'Qui', 'sait', 'combien de joueurs compte une équipe de basket ?', 'On peut dire « qui savait combien de joueurs… » : c\'est le verbe savoir. On écrit « sait ».'),
    CE('h5-spo-309', 3, T, '', 'C\'est', 'avec un casque qu\'on fait du vélo en toute sécurité.', 'On peut dire « cela est avec un casque qu\'on fait du vélo » : ça marche, c\'est donc « c\'est ».'),
    CE('h5-spo-310', 3, T, 'Le capitaine félicite', 'ses', 'coéquipiers et son entraîneur après la victoire.', 'Les coéquipiers sont les siens, comme son entraîneur : devant ce nom au pluriel, on écrit « ses ».'),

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
    PT('h6-spo-301', 3, T, 'Le cours d\'escalade finit une demi-heure', 'plus tôt', 'aujourd\'hui.', 'On peut dire « une demi-heure plus tard » : on parle de l\'heure. On écrit « plus tôt » en deux mots.'),
    PT('h6-spo-302', 3, T, 'Pour la grande course, nous partirons', 'plus tôt', 'que l\'an dernier.', 'On peut dire « nous partirons plus tard que l\'an dernier » : on parle du moment. C\'est « plus tôt ».'),
    PT('h6-spo-303', 3, T, 'Pour skier, je mets', 'plutôt', 'un bonnet qu\'une casquette.', 'On choisit le bonnet de préférence : « plus tard un bonnet » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-spo-304', 3, T, 'Après une longue course, bois de l\'eau', 'plutôt', 'qu\'une boisson très sucrée.', 'On conseille l\'eau de préférence : « plus tard qu\'une boisson » ne va pas. On écrit « plutôt », en un mot.'),
    PT('h6-spo-305', 3, T, 'Les deux équipes ont fait un match', 'plutôt', 'équilibré.', '« Plutôt équilibré » veut dire « assez équilibré » : on ne peut pas dire « plus tard équilibré ». C\'est « plutôt ».'),
    QQ('h6-spo-306', 3, T, 'Nous applaudissons', 'quand', 'notre équipe marque un panier.', 'On peut dire « lorsque notre équipe marque » : on parle du moment. On écrit « quand ».'),
    QQ('h6-spo-307', 3, T, '', 'Quant', 'à moi, je m\'entraîne au judo le mardi.', 'Le mot est suivi de « à » : « pour ce qui est de moi ». « Lorsque à moi » ne va pas : c\'est « quant ».'),
    QQ('h6-spo-308', 3, T, 'Le skieur ne s\'arrête', 'qu\'en', 'bas de la piste.', 'C\'est « ne… que » suivi de « en bas » : il s\'arrête seulement en bas. On écrit « qu\'en ».'),
    QQ('h6-spo-309', 3, T, 'Sais-tu', 'quand', 'auront lieu les prochains Jeux olympiques ?', 'On demande le moment : « à quel moment auront lieu les Jeux ? ». On écrit « quand », avec un d.'),
    QQ('h6-spo-310', 3, T, 'Je connais bien les règles du football, mais', 'quant', 'au rugby, je débute.', 'Le mot est suivi de « au » : « pour ce qui est du rugby ». On écrit « quant », avec un t.'),

    // Palier 4 : pièges, les deux cartes mélangées
    QQ('h6-spo-401', 4, T, 'Plutôt que de rester assis,', 'quand', 'il pleut, nous jouons au gymnase.', '« Plutôt » veut dire « de préférence ». Dans le trou, on peut dire « lorsqu\'il pleut » : on écrit « quand ».'),
    PT('h6-spo-402', 4, T, 'Quand la piscine ouvre', 'plus tôt', ', nous nageons avant l\'école.', '« Quand » donne le moment. Dans le trou, on peut dire « ouvre plus tard » : c\'est le temps, donc « plus tôt ».'),
    PT('h6-spo-403', 4, T, 'Quant à la course, Léo la trouve', 'plutôt', 'courte cette année.', '« Quant à » veut dire « pour ce qui est de ». Dans le trou, « plutôt courte » = « assez courte » : « plutôt ».'),
    QQ('h6-spo-404', 4, T, 'Mes cousines font du ski de fond ;', 'quant', 'à leurs parents, ils préfèrent la luge.', 'Le mot est suivi de « à » : « pour ce qui est de leurs parents ». On écrit « quant », avec un t.'),
    QQ('h6-spo-405', 4, T, 'Quand il neige, mon frère ne skie', 'qu\'en', 'forêt, à l\'abri du vent.', '« Quand » donne le moment. Dans le trou, c\'est « ne… que » + « en forêt » : seulement en forêt. On écrit « qu\'en ».'),
    PT('h6-spo-406', 4, T, 'Ma grand-mère, qui adore les balades à vélo, se lève toujours', 'plus tôt', 'que nous.', 'Le mot est loin du verbe, mais on peut dire « se lève plus tard que nous » : on parle du temps. « Plus tôt ».'),
    QQ('h6-spo-407', 4, T, 'Plus tôt dans la saison, nous nous demandions', 'quand', 'notre équipe gagnerait enfin.', 'On se demande à quel moment l\'équipe gagnera : on peut dire « lorsque ». On écrit « quand ».'),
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
    TT('h7-spo-106', 1, T, 'L\'entraîneur serre la main de', 'tous', 'ses joueurs après le match.', '« Ses joueurs » est masculin pluriel : on écrit « tous ses joueurs », avec un s.'),
    TT('h7-spo-107', 1, T, 'Il a neigé', 'toute', 'la nuit sur les pistes de ski.', '« La nuit » est un nom féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-spo-108', 1, T, 'Le judoka a gardé son calme pendant', 'toute', 'la durée du combat.', '« La durée » est un nom féminin singulier : on écrit « toute la durée », avec un e.'),
    TT('h7-spo-109', 1, T, 'La nageuse a gagné', 'toutes', 'ses courses cette saison.', '« Ses courses » est féminin pluriel : on écrit « toutes ses courses », avec -es.'),
    TT('h7-spo-110', 1, T, '', 'Toutes', 'les équipes défilent dans le stade avant la compétition.', '« Les équipes » est féminin pluriel : on écrit « toutes les équipes », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-spo-201', 2, T, '', 'Quel', 'beau but de la tête !', 'On s\'exclame sur « but », un nom masculin singulier. « Qu\'il beau but » ne va pas : on écrit « quel ».'),
    QE('h7-spo-202', 2, T, 'Sais-tu dans', 'quel', 'pays est né le judo ?', 'On interroge sur « pays », masculin singulier. « Qu\'il pays » ne veut rien dire : on écrit « quel ».'),
    QE('h7-spo-203', 2, T, 'Dans', 'quelle', 'piscine vas-tu nager samedi ?', 'On interroge sur « piscine », féminin singulier. « Qu\'il piscine » ne va pas : on écrit « quelle ».'),
    QE('h7-spo-204', 2, T, 'Je me demande', 'quelle', 'équipe va gagner la coupe.', 'On s\'interroge sur « équipe », féminin singulier. « Qu\'il équipe » ne va pas : c\'est « quelle ».'),
    QE('h7-spo-205', 2, T, '', 'Quelles', 'sont les couleurs du maillot de ton équipe ?', 'On interroge sur « les couleurs », un nom féminin pluriel : on écrit « quelles », avec -les.'),
    QE('h7-spo-206', 2, T, 'L\'arbitre explique', 'quelles', 'règles il faut respecter sur le terrain.', '« Règles » est un nom féminin pluriel. « Qu\'il règles » ne va pas : on écrit « quelles ».'),
    QE('h7-spo-207', 2, T, 'Ma sœur dit', 'qu\'elle', 'adore l\'escalade en falaise.', 'On peut dire « mon frère dit qu\'il adore l\'escalade » : ça marche, c\'est donc « qu\'elle » (que + elle).'),
    QE('h7-spo-208', 2, T, 'La nageuse est si rapide', 'qu\'elle', 'gagne presque toutes ses courses.', 'On peut dire « le nageur est si rapide qu\'il gagne » : ça marche. C\'est « qu\'elle », que + elle.'),
    QE('h7-spo-209', 2, T, 'Léa est contente : c\'est le premier match', 'qu\'elle', 'joue avec l\'équipe.', 'On peut dire « c\'est le premier match qu\'il joue » : ça marche. On écrit « qu\'elle », que + elle.'),
    QE('h7-spo-210', 2, T, 'Tu sais à', 'quel', 'âge on peut commencer le ski ?', 'On interroge sur « âge », un nom masculin singulier. « Qu\'il âge » ne va pas : on écrit « quel ».'),

    // Palier 3 : saisie, 5 tout-tous puis 5 quel-quelle
    TT('h7-spo-301', 3, T, 'L\'équipe a couru', 'tout', 'le parcours autour du stade.', '« Le parcours » est un nom masculin singulier : on écrit « tout le parcours », sans s ni e.'),
    TT('h7-spo-302', 3, T, 'Mon frère connaît', 'tous', 'les joueurs de son équipe de basket.', '« Les joueurs » est masculin pluriel : on écrit « tous les joueurs », avec un s.'),
    TT('h7-spo-303', 3, T, 'Nous avons skié', 'toute', 'la matinée sous le soleil.', '« La matinée » est un nom féminin singulier : on écrit « toute la matinée », avec un e.'),
    TT('h7-spo-304', 3, T, 'La grimpeuse connaît', 'toutes', 'les prises de ce mur d\'escalade.', '« Les prises » est féminin pluriel : on écrit « toutes les prises », avec -es.'),
    TT('h7-spo-305', 3, T, 'Avant le match, l\'arbitre vérifie', 'tous', 'les crampons.', '« Les crampons » est masculin pluriel : on écrit « tous les crampons », avec un s.'),
    QE('h7-spo-306', 3, T, '', 'Quel', 'sport préfères-tu pratiquer en hiver ?', 'On interroge sur « sport », masculin singulier. « Qu\'il sport » ne veut rien dire : on écrit « quel ».'),
    QE('h7-spo-307', 3, T, 'Avec', 'quelle', 'raquette joues-tu au badminton ?', 'On interroge sur « raquette », féminin singulier. « Qu\'il raquette » ne va pas : on écrit « quelle ».'),
    QE('h7-spo-308', 3, T, 'Notre capitaine est fière : elle sait', 'qu\'elle', 'a bien joué.', 'On peut dire « il sait qu\'il a bien joué » : ça marche. On écrit donc « qu\'elle », que + elle.'),
    QE('h7-spo-309', 3, T, 'Devine', 'quelles', 'nageuses ont gagné le relais !', '« Nageuses » est un nom féminin pluriel. « Qu\'il nageuses » ne va pas : on écrit « quelles ».'),
    QE('h7-spo-310', 3, T, 'Maëlle s\'entraîne tant', 'qu\'elle', 'court maintenant dix kilomètres sans s\'arrêter.', 'On peut dire « Malo s\'entraîne tant qu\'il court dix kilomètres » : ça marche. C\'est « qu\'elle ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    TT('h7-spo-401', 4, T, 'Tous les skieurs sont là, et', 'toute', 'la piste est à nous !', '« Tous les skieurs » est au masculin pluriel, mais le trou est devant « la piste », féminin singulier : « toute ».'),
    QE('h7-spo-402', 4, T, 'Quelle chance : ma sœur a dit', 'qu\'elle', 'viendrait voir mon match !', '« Quelle chance » s\'exclame sur un nom. Dans le trou : « mon frère a dit qu\'il viendrait ». C\'est « qu\'elle ».'),
    TT('h7-spo-403', 4, T, 'Quelle journée ! Nous avons fait', 'toutes', 'les pistes bleues de la station.', '« Les pistes » est féminin pluriel : on écrit « toutes les pistes », avec -es.'),
    QE('h7-spo-404', 4, T, 'Tout le public se demande', 'quel', 'coureur va franchir la ligne en premier.', '« Tout le public » est un piège. Le trou est devant « coureur », masculin singulier : on écrit « quel ».'),
    TT('h7-spo-405', 4, T, 'Toutes les joueuses sourient, car', 'tout', 'le gymnase chante pour elles.', '« Toutes les joueuses » est féminin pluriel, mais le trou est devant « le gymnase », masculin singulier : « tout ».'),
    QE('h7-spo-406', 4, T, 'Tous les élèves veulent savoir', 'quelles', 'épreuves auront lieu à la fête du sport.', '« Tous » va avec « élèves ». Le trou est devant « épreuves », féminin pluriel : on écrit « quelles ».'),
    TT('h7-spo-407', 4, T, 'Quelle énergie ! La coach encourage', 'tous', 'ses nageurs jusqu\'à l\'arrivée.', '« Quelle énergie » est une exclamation. Le trou est devant « ses nageurs », masculin pluriel : « tous ».'),
    QE('h7-spo-408', 4, T, 'Avec toutes ces descentes, devine à', 'quelle', 'vitesse roule la cycliste !', '« Toutes » va avec « descentes ». Le trou est devant « vitesse », féminin singulier : on écrit « quelle ».'),
    QE('h7-spo-409', 4, T, 'Ma tante adore tous les sports, mais c\'est le ski', 'qu\'elle', 'préfère.', 'On peut dire « mon oncle… c\'est le ski qu\'il préfère » : ça marche. On écrit « qu\'elle », que + elle.'),
    TT('h7-spo-410', 4, T, 'Quel bonheur de nager dans la mer pendant', 'toute', 'une semaine de vacances !', '« Quel bonheur » s\'exclame sur un nom. Le trou est devant « une semaine », féminin singulier : « toute ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-spo-101', 1, T, 'Il y a', 'peu', 'de neige sur les pistes cette semaine.', '« Peu de neige » veut dire « pas beaucoup de neige ». On ne peut pas dire « pouvait de neige » : c\'est « peu ».'),
    PP('h8-spo-102', 1, T, 'Le marathonien boit un', 'peu', 'd\'eau à chaque ravitaillement.', '« Un peu d\'eau » veut dire une petite quantité. « Un pouvait d\'eau » ne va pas : on écrit « peu ».'),
    PP('h8-spo-103', 1, T, 'Ce petit club compte', 'peu', 'de joueurs, mais ils sont très motivés.', '« Peu de joueurs » veut dire « pas beaucoup de joueurs ». « Pouvait de joueurs » ne va pas : c\'est « peu ».'),
    PP('h8-spo-104', 1, T, 'Attends un', 'peu', ', le match va bientôt reprendre !', '« Attends un peu » veut dire « attends un petit moment ». « Un pouvait » ne veut rien dire : c\'est « peu ».'),
    PP('h8-spo-105', 1, T, 'Au football, seul le gardien', 'peut', 'toucher le ballon avec les mains.', 'On peut dire « seul le gardien pouvait toucher le ballon » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-spo-106', 1, T, 'Ma grand-mère', 'peut', 'encore nager un kilomètre sans s\'arrêter.', 'On peut dire « ma grand-mère pouvait nager » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-spo-107', 1, T, '', 'Peut', '-être que nous irons skier ce week-end.', '« Peut-être » vient du verbe pouvoir : on pourrait dire « cela pouvait être ». Il prend donc un t.'),
    PP('h8-spo-108', 1, T, 'Tu', 'peux', 'prendre mon vélo pour aller au stade.', 'On peut dire « tu pouvais prendre mon vélo » : c\'est le verbe pouvoir, avec « tu ». On écrit « peux ».'),
    PP('h8-spo-109', 1, T, 'Je', 'peux', 'grimper jusqu\'en haut du mur sans aide.', 'On peut dire « je pouvais grimper » : c\'est le verbe pouvoir, avec « je ». On écrit « peux », avec un x.'),
    PP('h8-spo-110', 1, T, 'Est-ce que je', 'peux', 'jouer dans l\'équipe de football ?', 'On peut dire « est-ce que je pouvais jouer » : c\'est le verbe pouvoir avec « je ». On écrit « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-spo-201', 2, T, 'Le stade est fermé : nous', 'n\'y', 'jouerons pas aujourd\'hui.', 'On peut dire « nous ne jouerons pas là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-202', 2, T, 'Il', 'n\'y', 'a plus de place dans le car de l\'équipe.', '« Il n\'y a plus » vient de « il y a », avec « ne » devant. On écrit « n\'y ».'),
    NY('h8-spo-203', 2, T, 'Mon frère adore la piscine, mais ma sœur', 'n\'y', 'va jamais.', 'On peut dire « ma sœur ne va jamais là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-204', 2, T, 'Ce gymnase est loin : je', 'n\'y', 'vais qu\'à vélo.', 'On peut dire « je ne vais là qu\'à vélo » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-205', 2, T, 'L\'arbitre a vu la faute ? Non, il', 'n\'y', 'a pas fait attention.', 'On peut dire « il n\'a pas fait attention à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-206', 2, T, 'Le judoka ne mange', 'ni', 'bonbons ni gâteaux avant un combat.', 'Le mot relie deux choses qu\'on refuse : ni bonbons, ni gâteaux. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-spo-207', 2, T, 'Ce coureur ne craint', 'ni', 'la pluie ni le vent.', 'Le mot relie deux choses : ni la pluie, ni le vent. « À cela » ne marche pas ici : on écrit « ni ».'),
    NY('h8-spo-208', 2, T, 'Ma cousine ne fait', 'ni', 'judo ni basket : elle préfère la natation.', 'Le mot relie deux sports qu\'elle ne fait pas : ni judo, ni basket. On écrit « ni ».'),
    NY('h8-spo-209', 2, T, 'L\'arbitre ne siffle', 'ni', 'faute ni hors-jeu : le but compte !', 'Le mot relie deux choses : ni faute, ni hors-jeu. On ne peut pas dire « ne siffle là » : c\'est « ni ».'),
    NY('h8-spo-210', 2, T, 'Le nageur ne porte', 'ni', 'montre ni bijou dans le bassin.', 'Le mot relie deux objets refusés : ni montre, ni bijou. « À cela » ne marche pas : on écrit « ni ».'),

    // Palier 3 : saisie, 5 peu-peut puis 5 ni-n'y
    PP('h8-spo-301', 3, T, 'Le skieur est', 'peu', 'fatigué après sa première descente.', '« Peu fatigué » veut dire « pas très fatigué ». « Pouvait fatigué » ne va pas : on écrit « peu ».'),
    PP('h8-spo-302', 3, T, 'Sur cette piste cyclable, on', 'peut', 'rouler en toute sécurité.', 'On peut dire « on pouvait rouler en sécurité » : c\'est le verbe pouvoir avec « on ». On écrit « peut ».'),
    PP('h8-spo-303', 3, T, 'Si tu t\'entraînes, tu', 'peux', 'courir plus vite.', 'On peut dire « tu pouvais courir plus vite » : c\'est le verbe pouvoir avec « tu ». On écrit « peux ».'),
    PP('h8-spo-304', 3, T, 'Elle a eu', 'peu', 'de temps pour s\'échauffer.', '« Peu de temps » veut dire « pas beaucoup de temps ». « Pouvait de temps » ne va pas : c\'est « peu ».'),
    PP('h8-spo-305', 3, T, 'Le gardien', 'peut', 'plonger à droite comme à gauche.', 'On peut dire « le gardien pouvait plonger » : c\'est le verbe pouvoir. On écrit « peut », avec un t.'),
    NY('h8-spo-306', 3, T, 'Ce sport est nouveau pour moi : je', 'n\'y', 'ai jamais joué.', 'On peut dire « je n\'ai jamais joué à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-307', 3, T, 'Ce cycliste ne s\'arrête', 'ni', 'pour boire ni pour souffler.', 'Le mot relie deux choses qu\'il ne fait pas : ni pour boire, ni pour souffler. On écrit « ni ».'),
    NY('h8-spo-308', 3, T, 'Le ballon est sous le banc, mais Tom', 'n\'y', 'pense plus.', 'On peut dire « Tom ne pense plus à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-spo-309', 3, T, '', 'Ni', 'le vent ni la pluie n\'arrêtent les cyclistes du club.', 'Le mot relie deux choses : ni le vent, ni la pluie. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-spo-310', 3, T, 'Ce match est difficile, mais notre équipe', 'n\'y', 'renonce pas.', 'On peut dire « notre équipe ne renonce pas à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),

    // Palier 4 : pièges, les deux cartes mélangées
    NY('h8-spo-401', 4, T, 'Il n\'y a', 'ni', 'arbitre ni ballon sur le terrain pour l\'instant.', '« Il n\'y a » vient de « il y a ». Le trou relie deux choses absentes : ni arbitre, ni ballon. C\'est « ni ».'),
    PP('h8-spo-402', 4, T, 'Tu peux venir, mais il reste', 'peu', 'de places dans le gymnase.', '« Tu peux » vient de pouvoir. Dans le trou, « peu de places » = « pas beaucoup de places » : « peu ».'),
    NY('h8-spo-403', 4, T, 'Ni Paul ni Inès ne connaissent cette piscine : ils', 'n\'y', 'ont jamais nagé.', '« Ni » relie Paul et Inès. Dans le trou : « ils n\'ont jamais nagé là ». C\'est « ne » + « y » : « n\'y ».'),
    PP('h8-spo-404', 4, T, 'Peu de gens le savent, mais on', 'peut', 'skier au printemps sur certains glaciers.', '« Peu de gens » = pas beaucoup. Dans le trou, « on pouvait skier » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-spo-405', 4, T, 'Avec un peu d\'entraînement, tu', 'peux', 'réussir ce saut.', '« Un peu » veut dire une petite quantité. Dans le trou, « tu pouvais réussir » : avec « tu », on écrit « peux ».'),
    NY('h8-spo-406', 4, T, 'Notre gardienne, qui joue depuis peu, n\'a encaissé', 'ni', 'but ni penalty.', 'Le mot relie deux choses : ni but, ni penalty. « À cela » ne marche pas ici : on écrit « ni ».'),
    PP('h8-spo-407', 4, T, 'La cycliste', 'peut', ', si elle le veut, rouler cent kilomètres.', 'Le verbe est coupé, mais on peut dire « la cycliste pouvait rouler cent kilomètres » : on écrit « peut ».'),
    NY('h8-spo-408', 4, T, 'Le vestiaire est propre : personne', 'n\'y', 'a laissé de chaussettes.', 'On peut dire « personne n\'a laissé de chaussettes là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    PP('h8-spo-409', 4, T, 'Il peut neiger ce soir, mais', 'peu', 'importe : nous skierons quand même !', '« Il peut » vient de pouvoir. « Peu importe » veut dire « cela ne compte pas beaucoup » : on écrit « peu ».'),
    NY('h8-spo-410', 4, T, 'Même sans médaille', 'ni', 'trophée, notre équipe a passé une journée formidable.', '« Sans » est un piège. Le trou relie deux choses : sans médaille, ni trophée. « À cela » ne marche pas : c\'est « ni ».')
  ]);
})();
