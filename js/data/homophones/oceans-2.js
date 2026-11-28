/** Thème oceans : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'oceans';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-oce-101', 1, T, 'La tortue marine agite', 'ses', 'nageoires et sa petite queue pour avancer.', 'On dirait « sa nageoire », comme « sa petite queue » : ce sont les nageoires de la tortue, les siennes. C\'est « ses ».'),
    CS('h5-oce-102', 1, T, 'Le plongeur vérifie', 'ses', 'bouteilles et son masque avant de sauter dans l\'eau.', 'Au singulier, on dirait « sa bouteille », comme « son masque » : elles sont au plongeur. On écrit « ses ».'),
    CS('h5-oce-103', 1, T, 'Le capitaine plie', 'ses', 'cartes marines et range sa boussole.', 'On peut dire « sa carte », comme « sa boussole » : ce sont les cartes du capitaine, les siennes. C\'est « ses ».'),
    CS('h5-oce-104', 1, T, 'Regarde', 'ces', 'coquillages-ci : ils ont la forme d\'un éventail.', 'On montre des coquillages précis, ceux-ci. Au singulier, on dirait « ce coquillage-ci » : c\'est « ces ».'),
    CS('h5-oce-105', 1, T, '', 'Ces', 'bateaux-là partent pêcher avant le lever du soleil.', 'On montre des bateaux précis, ceux-là. Au singulier, on dirait « ce bateau-là » : on écrit donc « ces ».'),
    CS('h5-oce-106', 1, T, 'Les marins montrent du doigt', 'ces', 'grands jets d\'eau au loin : des baleines !', 'On montre les jets d\'eau du doigt : au singulier, on dirait « ce grand jet d\'eau ». C\'est donc « ces ».'),
    CS('h5-oce-107', 1, T, 'Cette lumière qui tourne au loin dans la nuit,', 'c\'est', 'celle du phare.', 'On peut dire « cela est celle du phare » : on présente la lumière. On écrit donc « c\'est ».'),
    CS('h5-oce-108', 1, T, '', 'C\'est', 'surtout la Lune qui provoque les marées en attirant l\'eau des océans.', 'On peut dire « cela est surtout la Lune qui… » : la phrase présente la cause des marées, donc « c\'est ».'),
    CS('h5-oce-109', 1, T, 'Le bébé dauphin', 's\'est', 'collé contre sa mère pour nager.', 'C\'est le verbe « se coller » : avec « je », on dirait « je me suis collé ». On écrit donc « s\'est ».'),
    CS('h5-oce-110', 1, T, 'La petite pieuvre', 's\'est', 'cachée dans un coquillage vide.', 'C\'est le verbe « se cacher » : on dirait « je me suis cachée ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-oce-201', 2, T, 'Plonger au milieu des poissons colorés,', 'c\'est', 'le grand rêve de Lila.', 'On peut dire « cela est le grand rêve de Lila » : on présente son rêve, donc « c\'est ».'),
    CE('h5-oce-202', 2, T, '', 'C\'est', 'en Méditerranée que nous avons vu nos premiers dauphins.', 'On peut dire « cela est en Méditerranée que… » : la phrase présente un lieu, on écrit « c\'est ».'),
    CE('h5-oce-203', 2, T, 'La baleine bleue est immense :', 'c\'est', 'le plus grand animal de la planète.', 'On peut dire « cela est le plus grand animal » : on présente la baleine bleue, donc « c\'est ».'),
    CE('h5-oce-204', 2, T, 'Le bateau', 's\'est', 'arrêté près du récif pour la plongée.', 'C\'est le verbe « s\'arrêter » : avec « je », on dirait « je me suis arrêté ». On écrit « s\'est ».'),
    CE('h5-oce-205', 2, T, 'La marée', 's\'est', 'retirée et a laissé des flaques pleines de crabes.', 'C\'est le verbe « se retirer » : on dirait « je me suis retiré ». On écrit donc « s\'est ».'),
    CE('h5-oce-206', 2, T, 'Notre guide', 's\'est', 'équipé d\'une lampe pour explorer la grotte sous-marine.', 'C\'est le verbe « s\'équiper » : avec « je », on dirait « je me suis équipé ». C\'est donc « s\'est ».'),
    CE('h5-oce-207', 2, T, 'Le vieux marin', 'sait', 'à quelle heure la marée sera haute demain.', 'On peut dire « le vieux marin savait à quelle heure… » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-oce-208', 2, T, 'Mon oncle', 'sait', 'reconnaître chaque coquillage de la plage.', 'On peut dire « mon oncle savait reconnaître » : c\'est le verbe savoir. On écrit « sait ».'),
    CE('h5-oce-209', 2, T, 'Le jeune dauphin rejoint', 'ses', 'amis et sa mère pour chasser.', 'On peut dire « son ami », comme « sa mère » : ce sont les amis du dauphin, les siens. C\'est « ses ».'),
    CE('h5-oce-210', 2, T, 'La plongeuse photographie le récif et montre', 'ses', 'images à son équipe.', 'Au singulier, on dirait « son image » : les images sont à la plongeuse, ce sont les siennes. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-oce-301', 3, T, 'Le vieux phare garde', 'ses', 'rayures rouges et blanches et sa lanterne dorée.', 'On dirait « sa rayure », comme « sa lanterne » : ce sont les rayures du phare. On écrit donc « ses ».'),
    CS('h5-oce-302', 3, T, 'Le guide nous montre une photo :', 'ces', 'dauphins que tu vois là vivent dans la baie.', 'On montre les dauphins de la photo, ceux que tu vois là. Au singulier, on dirait « ce dauphin » : c\'est « ces ».'),
    CS('h5-oce-303', 3, T, 'Sur la plage où elle est née, la tortue marine creuse son nid et pond', 'ses', 'œufs.', 'On dirait « son œuf », comme « son nid » : ce sont les œufs de la tortue, les siens. On écrit « ses ».'),
    CS('h5-oce-304', 3, T, 'Le meilleur moment pour pêcher la crevette,', 'c\'est', 'à marée basse.', 'On peut dire « cela est à marée basse » : on présente le bon moment, donc « c\'est ».'),
    CS('h5-oce-305', 3, T, 'Le phoque', 's\'est', 'allongé sur un rocher au soleil.', 'C\'est le verbe « s\'allonger » : avec « je », on dirait « je me suis allongé ». On écrit « s\'est ».'),
    CE('h5-oce-306', 3, T, 'Voir des dauphins sauter près du bateau,', 'c\'est', 'un vrai bonheur.', 'On peut dire « cela est un vrai bonheur » : on présente ce qu\'on ressent, donc « c\'est ».'),
    CE('h5-oce-307', 3, T, 'Le corail ressemble à une plante, mais', 'c\'est', 'en fait un animal.', 'On peut dire « mais cela est en fait un animal » : on présente le corail, on écrit donc « c\'est ».'),
    CE('h5-oce-308', 3, T, 'Le petit crabe', 's\'est', 'glissé sous une pierre plate.', 'C\'est le verbe « se glisser » : on dirait « je me suis glissé ». On écrit donc « s\'est ».'),
    CE('h5-oce-309', 3, T, 'Le capitaine', 'sait', 'guider son bateau grâce à la lumière des phares.', 'On peut dire « le capitaine savait guider » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-oce-310', 3, T, 'L\'exploratrice des fonds ajuste', 'ses', 'gants et son casque avant de descendre.', 'On peut dire « son gant », comme « son casque » : ce sont les gants de l\'exploratrice. C\'est « ses ».'),

    // Palier 4 : pièges
    CS('h5-oce-401', 4, T, 'C\'est la plongeuse qui a trouvé', 'ces', 'coquillages-ci, posés sur le sable.', '« C\'est » veut dire « cela est ». Puis on montre des coquillages précis : « ce coquillage-ci », donc « ces ».'),
    CE('h5-oce-402', 4, T, 'La baleine a levé sa queue, puis elle', 's\'est', 'enfoncée sous les vagues.', 'Avec « je », on dirait « je me suis enfoncée » : c\'est le verbe « s\'enfoncer ». On écrit « s\'est ».'),
    CS('h5-oce-403', 4, T, 'Avant chaque plongée, Inès vérifie', 'ses', 'palmes, son masque et sa lampe.', 'On peut dire « sa palme », comme « son masque » et « sa lampe » : elles sont à Inès. On écrit « ses ».'),
    CE('h5-oce-404', 4, T, 'Ces deux dauphins nagent toujours ensemble :', 'c\'est', 'une mère et son petit.', '« Ces » montre les dauphins. Ensuite, on peut dire « cela est une mère et son petit » : c\'est « c\'est ».'),
    CE('h5-oce-405', 4, T, 'Le pêcheur regarde longtemps la mer et', 'sait', 'que la marée va bientôt monter.', 'Le verbe est loin du « pêcheur » : on peut dire « il savait que la marée… ». C\'est le verbe savoir, donc « sait ».'),
    CS('h5-oce-406', 4, T, 'Le marin, qui s\'est levé tôt, répare', 'ses', 'filets et sa barque.', '« S\'est levé » vient de « se lever ». Puis on dirait « son filet », comme « sa barque » : c\'est « ses ».'),
    CE('h5-oce-407', 4, T, 'La tortue marine, après un très long voyage dans l\'océan,', 's\'est', 'reposée sur le sable.', 'Le verbe est loin de « la tortue » : c\'est « se reposer » (je me suis reposée). On écrit donc « s\'est ».'),
    CS('h5-oce-408', 4, T, 'Regarde ces poissons argentés :', 'c\'est', 'un banc de sardines.', '« Ces » montre les poissons. Ensuite, on peut dire « cela est un banc de sardines » : on écrit « c\'est ».'),
    CE('h5-oce-409', 4, T, 'Avec ses jumelles, la chercheuse', 'sait', 'reconnaître chaque baleine aux taches de sa queue.', '« Ses jumelles » sont à elle. Mais ici, on peut dire « la chercheuse savait reconnaître » : c\'est « sait ».'),
    CS('h5-oce-410', 4, T, 'Le récif de corail', 's\'est', 'formé très lentement : c\'est l\'œuvre de minuscules animaux.', 'C\'est le verbe « se former » (je me suis formé) : « s\'est ». Plus loin, « c\'est » veut dire « cela est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-oce-101', 1, T, 'Le bateau de pêche est parti deux heures', 'plus tôt', 'que d\'habitude.', 'On peut dire « deux heures plus tard que d\'habitude » : on parle du temps, donc « plus tôt » en deux mots.'),
    PT('h6-oce-102', 1, T, 'En hiver, la nuit tombe vite : le phare s\'allume', 'plus tôt', 'qu\'en été.', 'On pourrait dire « le phare s\'allume plus tard » : on parle de l\'heure, donc « plus tôt » en deux mots.'),
    PT('h6-oce-103', 1, T, 'Lève-toi une heure', 'plus tôt', 'demain : les dauphins passent près de la côte à l\'aube.', 'On peut dire « lève-toi une heure plus tard » : on parle de l\'heure. On écrit donc « plus tôt » en deux mots.'),
    PT('h6-oce-104', 1, T, 'Les plongeurs sont remontés', 'plus tôt', 'que prévu, ravis d\'avoir vu une tortue.', 'On peut dire « remontés plus tard que prévu » : on parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-oce-105', 1, T, 'Pour avoir une place sur le bateau des baleines, il faut réserver', 'plus tôt', 'dans la saison.', 'On peut dire « réserver plus tard dans la saison » : on parle du temps, c\'est donc « plus tôt ».'),
    PT('h6-oce-106', 1, T, 'Sur la plage, je ramasse', 'plutôt', 'les coquillages roses que les blancs.', 'On ne peut pas dire « plus tard les coquillages roses » : ici, cela veut dire « de préférence ». C\'est « plutôt ».'),
    PT('h6-oce-107', 1, T, 'L\'eau du lagon est', 'plutôt', 'chaude en cette saison.', 'On ne peut pas dire « plus tard chaude » : ici, le mot veut dire « assez chaude ». On écrit « plutôt ».'),
    PT('h6-oce-108', 1, T, 'Les baleines à bosse sont', 'plutôt', 'curieuses et s\'approchent parfois des bateaux.', '« Plus tard curieuses » n\'a pas de sens : le mot veut dire « assez curieuses ». On écrit donc « plutôt ».'),
    PT('h6-oce-109', 1, T, 'Pour sa première plongée, Hugo choisit un récif', 'plutôt', 'qu\'une grotte sombre.', 'Hugo choisit le récif « de préférence » à la grotte : on ne peut pas dire « plus tard ». C\'est « plutôt ».'),
    PT('h6-oce-110', 1, T, '', 'Plutôt', 'que de rester sur la plage, allons visiter le phare !', 'On ne peut pas dire « plus tard que de rester » : cela veut dire « au lieu de ». On écrit « plutôt ».'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-oce-201', 2, T, '', 'Quand', 'la mer se retire, on voit les rochers couverts d\'algues.', 'On peut dire « lorsque la mer se retire » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-oce-202', 2, T, 'Les dauphins sautent souvent', 'quand', 'un bateau passe près d\'eux.', 'On peut dire « lorsqu\'un bateau passe » : la phrase dit à quel moment, donc « quand ».'),
    QQ('h6-oce-203', 2, T, '', 'Quand', 'pourrons-nous visiter le grand phare rouge et blanc ?', 'C\'est une question sur le moment : « à quel moment pourrons-nous… ? ». On écrit « quand ».'),
    QQ('h6-oce-204', 2, T, 'Le gardien allume la lanterne', 'quand', 'le soleil se couche.', 'On peut dire « lorsque le soleil se couche » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-oce-205', 2, T, 'Les plongeurs ont vu des raies ;', 'quant', 'aux tortues, elles dormaient sous un rocher.', 'Le mot est suivi de « aux » : il veut dire « pour ce qui est des tortues ». C\'est « quant », avec un t.'),
    QQ('h6-oce-206', 2, T, '', 'Quant', 'à moi, je préfère les coquillages en spirale.', '« Quant à moi » veut dire « pour ma part » : le mot est suivi de « à ». On écrit « quant », avec un t.'),
    QQ('h6-oce-207', 2, T, 'Mon frère adore les phares ;', 'quant', 'à ma sœur, elle dessine les bateaux du port.', 'Le mot est suivi de « à » et veut dire « pour ce qui est de ma sœur ». C\'est « quant », avec un t.'),
    QQ('h6-oce-208', 2, T, 'Ce coquillage est magnifique :', 'qu\'en', 'penses-tu ?', '« Qu\'en penses-tu ? » veut dire « que penses-tu de cela ? » : c\'est « que » suivi de « en ».'),
    QQ('h6-oce-209', 2, T, 'Ce petit voilier ne navigue', 'qu\'en', 'été, lorsque la mer est calme.', '« Ne… qu\'en été » veut dire « seulement en été » : c\'est « que » suivi de « en ». On écrit « qu\'en ».'),
    QQ('h6-oce-210', 2, T, 'Ces récifs sont fragiles : on ne les visite', 'qu\'en', 'petits groupes.', '« Ne… qu\'en petits groupes » veut dire « seulement en petits groupes » : c\'est « que » + « en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-oce-301', 3, T, 'Ce matin, la brume du port a disparu', 'plus tôt', 'que d\'habitude.', 'On peut dire « disparu plus tard que d\'habitude » : on parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-oce-302', 3, T, 'Les tortues marines nagent', 'plutôt', 'lentement, en battant doucement des nageoires.', '« Nagent plus tard lentement » n\'a pas de sens : ici, cela veut dire « assez lentement ». C\'est « plutôt ».'),
    PT('h6-oce-303', 3, T, 'Grâce au vent, le voilier est arrivé au port une heure', 'plus tôt', '.', 'On peut dire « arrivé une heure plus tard » : on parle de l\'heure, c\'est donc « plus tôt » en deux mots.'),
    PT('h6-oce-304', 3, T, 'Pour observer les baleines, choisis', 'plutôt', 'un bateau à voile, plus silencieux.', 'Cela veut dire « choisis de préférence » : on ne peut pas dire « plus tard un bateau ». C\'est « plutôt ».'),
    PT('h6-oce-305', 3, T, 'Ce dauphin est', 'plutôt', 'joueur : il pousse une algue avec son bec.', '« Plus tard joueur » n\'a pas de sens : le mot veut dire « assez joueur ». On écrit donc « plutôt ».'),
    QQ('h6-oce-306', 3, T, '', 'Quand', 'la baleine souffle, un nuage de vapeur s\'élève au-dessus de l\'eau.', 'On peut dire « lorsque la baleine souffle » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-oce-307', 3, T, 'Les marins sont heureux', 'quand', 'ils aperçoivent la lumière du phare.', 'On peut dire « lorsqu\'ils aperçoivent la lumière » : la phrase dit à quel moment, donc « quand ».'),
    QQ('h6-oce-308', 3, T, 'Les voiliers sortent l\'après-midi ;', 'quant', 'aux bateaux de pêche, ils partent avant l\'aube.', 'Le mot est suivi de « aux » et veut dire « pour ce qui est des bateaux de pêche ». C\'est « quant ».'),
    QQ('h6-oce-309', 3, T, 'Tu as vu les photos du récif :', 'qu\'en', 'dis-tu ?', '« Qu\'en dis-tu ? » veut dire « que dis-tu de cela ? » : c\'est « que » suivi de « en ».'),
    QQ('h6-oce-310', 3, T, 'Le phare ne se visite', 'qu\'en', 'juillet et en août.', '« Ne… qu\'en juillet » veut dire « seulement en juillet » : c\'est « que » suivi de « en ». On écrit « qu\'en ».'),

    // Palier 4 : pièges
    PT('h6-oce-401', 4, T, 'Quand la marée est basse, il vaut mieux partir', 'plus tôt', 'pour avoir le temps de pêcher.', '« Quand » veut dire « lorsque ». Ensuite, on peut dire « partir plus tard » : on parle du temps, donc « plus tôt ».'),
    QQ('h6-oce-402', 4, T, 'Nous attendions les dauphins plus tôt, mais ils sont arrivés', 'quand', 'le soleil se couchait.', '« Plus tôt » parle du temps. Ici, on peut dire « lorsque le soleil se couchait » : c\'est « quand ».'),
    PT('h6-oce-403', 4, T, 'Quand tu approches des tortues, nage', 'plutôt', 'doucement, sans faire de remous.', '« Quand » veut dire « lorsque ». Ici, « nage plus tard doucement » n\'a pas de sens : c\'est « de préférence », « plutôt ».'),
    QQ('h6-oce-404', 4, T, 'Les dauphins dorment avec un œil ouvert ;', 'quant', 'aux cachalots, ils dorment à la verticale.', 'Le mot est suivi de « aux » et veut dire « pour ce qui est des cachalots ». On écrit « quant », avec un t.'),
    QQ('h6-oce-405', 4, T, 'Ces petits crabes, on ne les voit', 'qu\'en', 'soulevant les pierres, quand la marée est basse.', '« Ne… qu\'en soulevant » veut dire « seulement en soulevant » : c\'est « que » + « en ». Plus loin, « quand » = « lorsque ».'),
    PT('h6-oce-406', 4, T, 'Au printemps, le jour se lève de bonne heure et le phare s\'éteint', 'plus tôt', '.', 'On peut dire « le phare s\'éteint plus tard » : on parle de l\'heure, c\'est donc « plus tôt » en deux mots.'),
    QQ('h6-oce-407', 4, T, '', 'Quand', 'pars-tu en mer : plutôt le matin ou plutôt le soir ?', 'C\'est une question sur le moment : « à quel moment pars-tu ? ». On écrit « quand », comme « lorsque ».'),
    PT('h6-oce-408', 4, T, 'Quant à moi, je préfère plonger près du bord', 'plutôt', 'qu\'au large.', '« Quant à moi » veut dire « pour ma part ». Ici, on plonge près du bord « de préférence » : c\'est « plutôt ».'),
    PT('h6-oce-409', 4, T, 'Les tortues pondent la nuit : inutile d\'arriver sur la plage deux heures', 'plus tôt', '.', 'On peut dire « arriver deux heures plus tard » : on parle de l\'heure, donc « plus tôt » en deux mots.'),
    QQ('h6-oce-410', 4, T, 'Je ne nage', 'qu\'en', 'eau calme ; quant à mon cousin, il adore les vagues.', '« Ne… qu\'en eau calme » veut dire « seulement en eau calme » : c\'est « que » + « en ». Plus loin, « quant à » a un t.')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-oce-101', 1, T, 'Le gardien a nettoyé', 'tout', 'le phare, de la porte à la lanterne.', 'Le nom « phare » est masculin singulier (« le phare ») : on écrit « tout », sans s.'),
    TT('h7-oce-102', 1, T, 'Notre bateau a navigué', 'tout', 'le week-end le long de la côte.', '« Le week-end » est masculin singulier : on écrit « tout le week-end », sans e ni s.'),
    TT('h7-oce-103', 1, T, '', 'Tous', 'les dauphins du groupe nagent ensemble.', '« Les dauphins » est masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-oce-104', 1, T, 'Le marin vérifie ses filets', 'tous', 'les matins.', '« Les matins » est masculin pluriel : on écrit « tous les matins », avec un s.'),
    TT('h7-oce-105', 1, T, 'Avec son masque, Léo observe', 'tous', 'les poissons du récif.', '« Les poissons » est masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-oce-106', 1, T, 'Les plongeurs ont exploré', 'toute', 'la grotte sous-marine.', '« La grotte » est féminin singulier : on écrit « toute », avec un e.'),
    TT('h7-oce-107', 1, T, 'La baleine a chanté', 'toute', 'la nuit au fond de la baie.', '« La nuit » est féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-oce-108', 1, T, 'Ce matin, Jade a ramassé', 'toutes', 'les bouteilles en plastique de la plage.', '« Les bouteilles » est féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-oce-109', 1, T, '', 'Toutes', 'les tortues marines remontent à la surface pour respirer.', '« Les tortues » est féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-oce-110', 1, T, 'Ma grand-mère connaît', 'toutes', 'les légendes du vieux phare.', '« Les légendes » est féminin pluriel : on écrit « toutes les légendes », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-oce-201', 2, T, '', 'Quel', 'beau coquillage tu as trouvé !', 'On ne peut pas dire « qu\'il beau coquillage » : le mot va avec « coquillage », masculin singulier. C\'est « quel ».'),
    QE('h7-oce-202', 2, T, 'Sais-tu', 'quel', 'animal est le plus grand de l\'océan ?', '« Qu\'il animal » ne marche pas : le mot va avec « animal », masculin singulier. On écrit « quel ».'),
    QE('h7-oce-203', 2, T, 'Devine', 'quel', 'bateau arrive au port : celui de mon oncle !', '« Qu\'il bateau » ne marche pas : le mot va avec « bateau », masculin singulier. C\'est « quel ».'),
    QE('h7-oce-204', 2, T, '', 'Quelle', 'chance de voir une baleine si près du bateau !', 'On ne peut pas dire « qu\'il chance » : le mot va avec « chance », féminin singulier. C\'est « quelle ».'),
    QE('h7-oce-205', 2, T, 'Dis-moi', 'quelle', 'heure il est : la marée monte déjà.', '« Qu\'il heure » ne marche pas : le mot va avec « heure », féminin singulier. On écrit « quelle ».'),
    QE('h7-oce-206', 2, T, '', 'Quelles', 'couleurs incroyables sur ce récif de corail !', '« Qu\'il couleurs » ne marche pas : le mot va avec « couleurs », féminin pluriel. On écrit « quelles ».'),
    QE('h7-oce-207', 2, T, 'Le guide explique', 'quelles', 'espèces de tortues viennent pondre sur cette plage.', 'Le mot va avec « espèces », féminin pluriel, et « qu\'il espèces » ne marche pas. C\'est « quelles ».'),
    QE('h7-oce-208', 2, T, 'On dit souvent de la baleine bleue', 'qu\'elle', 'pèse plus lourd que vingt éléphants.', 'On peut dire « on dit qu\'il pèse plus lourd » : ça marche, c\'est donc « qu\'elle » (que + elle).'),
    QE('h7-oce-209', 2, T, 'Ma sœur adore la plongée : je crois', 'qu\'elle', 'deviendra exploratrice des fonds.', 'On peut dire « je crois qu\'il deviendra » : ça marche, c\'est donc « qu\'elle », que + elle.'),
    QE('h7-oce-210', 2, T, 'La marée est si basse', 'qu\'elle', 'découvre des rochers couverts de moules.', 'On peut dire « si bas qu\'il découvre des rochers » : ça marche, c\'est « qu\'elle » (que + elle).'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-oce-301', 3, T, 'Les explorateurs ont filmé', 'toute', 'la vie du récif pendant un an.', '« La vie » est féminin singulier : on écrit « toute la vie », avec un e.'),
    TT('h7-oce-302', 3, T, '', 'Tout', 'le village est venu admirer le nouveau bateau.', '« Le village » est masculin singulier : on écrit « tout », sans s.'),
    TT('h7-oce-303', 3, T, 'Les baleines à bosse traversent', 'toutes', 'les mers du globe.', '« Les mers » est féminin pluriel : on écrit « toutes les mers », avec -es.'),
    TT('h7-oce-304', 3, T, 'Le phare guide', 'tous', 'les bateaux qui passent près des rochers.', '« Les bateaux » est masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-oce-305', 3, T, 'La tortue marine traverse', 'tout', 'l\'océan pour revenir sur sa plage.', '« L\'océan » est masculin singulier (un océan) : on écrit « tout », sans s.'),
    QE('h7-oce-306', 3, T, '', 'Quel', 'plongeur a vu la pieuvre en premier ?', '« Qu\'il plongeur » ne marche pas : le mot va avec « plongeur », masculin singulier. C\'est « quel ».'),
    QE('h7-oce-307', 3, T, 'Regarde cette baleine : on dirait', 'qu\'elle', 'nous fait signe avec sa nageoire.', 'On peut dire « on dirait qu\'il nous fait signe » : ça marche, c\'est donc « qu\'elle », que + elle.'),
    QE('h7-oce-308', 3, T, '', 'Quelle', 'est la différence entre un dauphin et un marsouin ?', 'On ne peut pas dire « qu\'il est la différence » : le mot va avec « la différence », féminin. C\'est « quelle ».'),
    QE('h7-oce-309', 3, T, 'Sur', 'quelles', 'plages les tortues viennent-elles pondre ?', 'Le mot va avec « plages », féminin pluriel, et « sur qu\'il plages » ne marche pas. On écrit « quelles ».'),
    QE('h7-oce-310', 3, T, 'Ma cousine aime tant les coquillages', 'qu\'elle', 'en remplit ses poches.', 'On peut dire « il aime tant les coquillages qu\'il en remplit ses poches » : c\'est « qu\'elle ».'),

    // Palier 4 : pièges
    TT('h7-oce-401', 4, T, 'Les marins sont tous partis en mer, sauf le gardien qui reste', 'toute', 'la journée au phare.', '« Tous » remplace les marins. Ici, « la journée » est féminin singulier : on écrit « toute ».'),
    QE('h7-oce-402', 4, T, 'Quelle belle plongée ! Je pense', 'qu\'elle', 'restera mon plus beau souvenir.', '« Quelle » va avec « plongée ». Ici, on peut dire « je pense qu\'il restera » : c\'est « qu\'elle ».'),
    TT('h7-oce-403', 4, T, 'Quel spectacle : ce sont', 'tous', 'les dauphins de la baie qui sautent !', '« Quel » va avec « spectacle ». Ici, « les dauphins » est masculin pluriel : on écrit « tous ».'),
    QE('h7-oce-404', 4, T, 'Toute la classe se demande', 'quelle', 'est la profondeur du récif.', '« Toute » va avec « la classe ». Ici, le mot va avec « la profondeur », féminin singulier : « quelle ».'),
    TT('h7-oce-405', 4, T, 'Les coquillages qu\'elle a trouvés, Nina les a', 'tous', 'rangés dans une boîte.', 'Le mot remplace « les coquillages », masculin pluriel, placé loin au début : on écrit « tous ».'),
    QE('h7-oce-406', 4, T, 'Tous les marins connaissent cette baleine :', 'quel', 'nom lui ont-ils donné ?', '« Qu\'il nom » ne marche pas : le mot va avec « nom », masculin singulier. On écrit « quel ».'),
    TT('h7-oce-407', 4, T, 'La mer est si calme qu\'elle reflète', 'tout', 'le ciel.', '« Qu\'elle » = que + elle. Ici, « le ciel » est masculin singulier : on écrit « tout », sans s.'),
    QE('h7-oce-408', 4, T, 'Cette tortue est si âgée', 'qu\'elle', 'a sûrement vu passer tous les bateaux du port.', 'On peut dire « il est si âgé qu\'il a vu passer » : ça marche, c\'est donc « qu\'elle » (que + elle).'),
    TT('h7-oce-409', 4, T, 'Quelles vagues ! Elles ont recouvert', 'toutes', 'les traces de pas sur la plage.', '« Quelles » va avec « vagues ». Ici, « les traces » est féminin pluriel : on écrit « toutes ».'),
    QE('h7-oce-410', 4, T, 'Tu as visité tous ces récifs : dis-moi', 'quelles', 'sont tes plongées préférées.', 'Le mot va avec « tes plongées », féminin pluriel, placé après le verbe : on écrit « quelles ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-oce-101', 1, T, 'Il y a', 'peu', 'de vagues aujourd\'hui : la mer est calme.', 'On ne peut pas dire « il y a pouvait de vagues » : le mot veut dire « pas beaucoup ». C\'est « peu ».'),
    PP('h8-oce-102', 1, T, 'Le vieux phare reçoit', 'peu', 'de visiteurs en hiver.', '« Reçoit pouvait de visiteurs » n\'a pas de sens : le mot veut dire « pas beaucoup ». On écrit « peu ».'),
    PP('h8-oce-103', 1, T, 'Près du bord, l\'eau est', 'peu', 'profonde : on voit le sable.', '« Est pouvait profonde » ne marche pas : le mot veut dire « pas très ». On écrit « peu ».'),
    PP('h8-oce-104', 1, T, 'Attends un', 'peu', ': le dauphin va bientôt remonter respirer.', '« Un pouvait » n\'a pas de sens : « un peu » veut dire « pas longtemps ». On écrit « peu ».'),
    PP('h8-oce-105', 1, T, 'Un dauphin', 'peut', 'rester plusieurs minutes sous l\'eau sans respirer.', 'On peut dire « un dauphin pouvait rester » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-oce-106', 1, T, 'Une baleine à bosse', 'peut', 'chanter pendant des heures.', 'On peut dire « une baleine pouvait chanter » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-oce-107', 1, T, 'Le bateau', 'peut', 'enfin partir : la marée est haute.', 'On peut dire « le bateau pouvait partir » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-oce-108', 1, T, 'Je', 'peux', 'retenir ma respiration pendant trente secondes.', 'On peut dire « je pouvais retenir » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-oce-109', 1, T, 'Est-ce que tu', 'peux', 'me prêter ton masque de plongée ?', 'On peut dire « est-ce que tu pouvais » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-oce-110', 1, T, 'Grâce à mes jumelles, je', 'peux', 'voir le phare de l\'autre côté de la baie.', 'On peut dire « je pouvais voir le phare » : c\'est le verbe pouvoir. Avec « je », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-oce-201', 2, T, 'Cette plage est très calme : les bateaux', 'n\'y', 'viennent jamais.', 'On peut dire « les bateaux ne viennent jamais là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-202', 2, T, 'Ce récif est protégé : on', 'n\'y', 'pêche pas.', 'On peut dire « on ne pêche pas là, sur ce récif » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-203', 2, T, 'La grotte est très sombre : le plongeur', 'n\'y', 'entre pas sans sa lampe.', 'On peut dire « il n\'entre pas là sans sa lampe » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-oce-204', 2, T, 'La plage est couverte d\'eau à marée haute : il', 'n\'y', 'a plus de place pour jouer.', '« Il n\'y a plus de place » est le contraire de « il y a de la place » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-205', 2, T, 'Le capitaine', 'n\'y', 'croyait pas, mais une baleine nageait près du bateau !', 'On peut dire « il ne croyait pas à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-206', 2, T, 'La méduse n\'a', 'ni', 'cerveau ni cœur.', 'Le mot relie deux choses que la méduse n\'a pas : le cerveau et le cœur. On écrit « ni ».'),
    NY('h8-oce-207', 2, T, 'Sous l\'eau, on n\'entend', 'ni', 'les voitures ni les mouettes.', 'Le mot relie deux bruits qu\'on n\'entend pas, et on ne peut pas ajouter « là ». C\'est « ni ».'),
    NY('h8-oce-208', 2, T, 'Le bateau ne partira', 'ni', 'ce soir ni demain : il reste au port.', 'Le mot relie deux moments où le bateau ne part pas : ce soir et demain. On écrit « ni ».'),
    NY('h8-oce-209', 2, T, 'Le phoque ne craint', 'ni', 'le froid ni les vagues.', 'Le mot relie deux choses que le phoque ne craint pas : le froid et les vagues. On écrit « ni ».'),
    NY('h8-oce-210', 2, T, '', 'Ni', 'le vent ni la pluie n\'empêchent le phare de briller.', 'Le mot relie deux choses, le vent et la pluie, qui n\'empêchent rien. On écrit « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-oce-301', 3, T, 'Ce coquillage est si joli qu\'il', 'peut', 'servir de pendentif.', 'On peut dire « il pouvait servir de pendentif » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-oce-302', 3, T, 'Il reste', 'peu', 'de temps avant que la marée monte.', '« Il reste pouvait de temps » n\'a pas de sens : le mot veut dire « pas beaucoup ». C\'est « peu ».'),
    PP('h8-oce-303', 3, T, 'Tu', 'peux', 'venir avec nous voir les phoques demain ?', 'On peut dire « tu pouvais venir » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-oce-304', 3, T, 'Une tortue marine', 'peut', 'vivre plus de cinquante ans.', 'On peut dire « une tortue pouvait vivre » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-oce-305', 3, T, 'Avec ce tuba, je', 'peux', 'observer les poissons sans lever la tête.', 'On peut dire « je pouvais observer » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    NY('h8-oce-306', 3, T, 'Le récif est trop loin : nous', 'n\'y', 'irons pas à la nage.', 'On peut dire « nous n\'irons pas là à la nage » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-307', 3, T, 'Le dauphin ne mange', 'ni', 'algues ni coquillages : il préfère les poissons.', 'Le mot relie deux choses que le dauphin ne mange pas : les algues et les coquillages. C\'est « ni ».'),
    NY('h8-oce-308', 3, T, 'Cette épave est très profonde : personne', 'n\'y', 'est descendu depuis des années.', 'On peut dire « personne n\'est descendu là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-309', 3, T, 'Le gardien ne quitte son phare', 'ni', 'le jour ni la nuit.', 'Le mot relie deux moments, le jour et la nuit, et on ne peut pas ajouter « là ». On écrit « ni ».'),
    NY('h8-oce-310', 3, T, 'Ce coquillage est vide : le bernard-l\'ermite', 'n\'y', 'habite plus.', 'On peut dire « il n\'habite plus là, dans ce coquillage » : c\'est « ne » + « y ». On écrit « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-oce-401', 4, T, 'Il y a peu de vent, mais le voilier', 'peut', 'quand même avancer doucement.', '« Peu de vent » veut dire « pas beaucoup ». Ici, on peut dire « le voilier pouvait avancer » : c\'est « peut ».'),
    NY('h8-oce-402', 4, T, 'Il', 'n\'y', 'a ni vagues ni courant : la plongée sera facile.', '« Il n\'y a » est le contraire de « il y a » : c\'est « ne » + « y ». Ensuite, les deux « ni » relient vagues et courant.'),
    PP('h8-oce-403', 4, T, 'Tu peux venir, mais il reste', 'peu', 'de places sur le bateau.', '« Tu peux » vient de pouvoir. Ici, « il reste pouvait de places » ne marche pas : c\'est « peu ».'),
    NY('h8-oce-404', 4, T, 'Nous n\'y sommes jamais allés : nous ne connaissons', 'ni', 'ce phare ni cette île.', '« N\'y » = « ne… là ». Ici, le mot relie deux choses qu\'on ne connaît pas, ce phare et cette île : « ni ».'),
    PP('h8-oce-405', 4, T, 'Peut-être que les dauphins viendront : je', 'peux', 'attendre encore un peu.', 'On peut dire « je pouvais attendre » : c\'est le verbe pouvoir. Avec « je », c\'est « peux ». « Un peu » = pas longtemps.'),
    NY('h8-oce-406', 4, T, 'Ni la pluie ni le froid ne gênent les phoques : ils', 'n\'y', 'font pas attention.', 'On peut dire « ils ne font pas attention à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    PP('h8-oce-407', 4, T, 'Ce jet d\'eau au loin, c\'est', 'peut', '-être une baleine qui souffle !', '« Peut-être » s\'écrit avec un t : on pourrait dire « cela pouvait être ». C\'est le verbe pouvoir.'),
    NY('h8-oce-408', 4, T, 'Cette crique est peu connue : les promeneurs', 'n\'y', 'viennent presque jamais, même en été.', '« Peu connue » veut dire « pas très connue ». Ici, on dit « ils ne viennent presque jamais là » : c\'est « n\'y ».'),
    PP('h8-oce-409', 4, T, 'La baleine, qui doit remonter à la surface pour souffler, ne', 'peut', 'pas respirer sous l\'eau.', 'Le verbe est loin de « la baleine » : on peut dire « elle ne pouvait pas respirer ». C\'est « peut ».'),
    NY('h8-oce-410', 4, T, 'Au fond de l\'océan, il n\'y a', 'ni', 'lumière du soleil ni vagues.', '« Il n\'y a » contient « ne » + « y ». Ensuite, le mot relie deux choses absentes : c\'est « ni ».')
  ]);
})();
