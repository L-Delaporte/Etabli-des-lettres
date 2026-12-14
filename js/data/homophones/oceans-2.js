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
    CS('h5-oce-102', 1, T, 'Le plongeur vérifie', 'ses', 'bouteilles et son masque.', 'Au singulier, on dirait « sa bouteille », comme « son masque » : elles sont au plongeur. On écrit « ses ».'),
    CS('h5-oce-103', 1, T, 'Le capitaine Nemo plie', 'ses', 'cartes marines et range sa boussole.', 'On peut dire « sa carte », comme « sa boussole » : ce sont les cartes du capitaine, les siennes. C\'est « ses ».'),
    CS('h5-oce-104', 1, T, 'Regarde', 'ces', 'coquillages-ci : ils ont la forme d\'un éventail.', 'On montre des coquillages précis, ceux-ci. Au singulier, on dirait « ce coquillage-ci » : c\'est « ces ».'),
    CS('h5-oce-105', 1, T, '', 'Ces', 'bateaux-là partent pêcher avant le lever du soleil.', 'On montre des bateaux précis, ceux-là. Au singulier, on dirait « ce bateau-là » : on écrit donc « ces ».'),
    CS('h5-oce-106', 1, T, 'Regarde', 'ces', 'grands jets d\'eau : des baleines !', 'On montre les jets d\'eau du doigt : au singulier, on dirait « ce grand jet d\'eau ». C\'est donc « ces ».'),
    CS('h5-oce-107', 1, T, 'Cette lumière au loin,', 'c\'est', 'celle du phare.', 'On peut dire « cela est celle du phare » : on présente la lumière. On écrit donc « c\'est ».'),
    CS('h5-oce-108', 1, T, '', 'C\'est', 'surtout la Lune qui provoque les marées.', 'On peut dire « cela est surtout la Lune qui… » : la phrase présente la cause des marées, donc « c\'est ».'),
    CS('h5-oce-109', 1, T, 'Le bébé dauphin', 's\'est', 'collé contre sa mère pour nager.', 'C\'est le verbe « se coller » : avec « je », on dirait « je me suis collé ». On écrit donc « s\'est ».'),
    CS('h5-oce-110', 1, T, 'La petite pieuvre', 's\'est', 'cachée dans un coquillage vide.', 'C\'est le verbe « se cacher » : on dirait « je me suis cachée ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-oce-201', 2, T, 'Plonger au milieu des poissons colorés,', 'c\'est', 'le grand rêve de Lila.', 'On peut dire « cela est le grand rêve de Lila » : on présente son rêve, donc « c\'est ».'),
    CE('h5-oce-202', 2, T, '', 'C\'est', 'en Méditerranée que nous avons vu nos premiers dauphins.', 'On peut dire « cela est en Méditerranée que… » : la phrase présente un lieu, on écrit « c\'est ».'),
    CE('h5-oce-203', 2, T, 'La baleine bleue est immense :', 'c\'est', 'le plus grand animal de la planète.', 'On peut dire « cela est le plus grand animal » : on présente la baleine bleue, donc « c\'est ».'),
    CE('h5-oce-204', 2, T, 'Après une heure de navigation, le bateau', 's\'est', 'arrêté près du récif pour la plongée.', 'C\'est le verbe « s\'arrêter » : avec « je », on dirait « je me suis arrêté ». On écrit « s\'est ».'),
    CE('h5-oce-205', 2, T, 'La marée', 's\'est', 'retirée et a laissé des flaques pleines de crabes.', 'C\'est le verbe « se retirer » : on dirait « je me suis retiré ». On écrit donc « s\'est ».'),
    CE('h5-oce-206', 2, T, 'Notre guide', 's\'est', 'équipé d\'une lampe pour explorer la grotte sous-marine.', 'C\'est le verbe « s\'équiper » : avec « je », on dirait « je me suis équipé ». C\'est donc « s\'est ».'),
    CE('h5-oce-207', 2, T, 'Le vieux marin', 'sait', 'à quelle heure la marée sera haute demain.', 'On peut dire « le vieux marin savait à quelle heure… » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-oce-208', 2, T, 'Mon oncle, pêcheur depuis trente ans,', 'sait', 'reconnaître chaque coquillage de la plage.', 'Des mots séparent « mon oncle » du verbe, mais on peut dire « mon oncle savait reconnaître » : c\'est le verbe savoir. On écrit « sait ».'),
    CE('h5-oce-209', 2, T, 'Le jeune dauphin rejoint', 'ses', 'compagnons de jeu pour chasser les sardines.', 'Au singulier, on dirait « son compagnon » : ce sont les compagnons du dauphin, les siens. C\'est « ses ».'),
    CE('h5-oce-210', 2, T, 'La plongeuse photographie le récif et montre', 'ses', 'images à son équipe.', 'Au singulier, on dirait « son image » : les images sont à la plongeuse, ce sont les siennes. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-oce-301', 3, T, 'Battu par les tempêtes depuis deux siècles, le vieux phare a conservé', 'ses', 'rayures rouges et blanches d\'origine.', 'Le phare, nommé plus tôt dans la phrase, possède les rayures : au singulier, on dirait « sa rayure ». Ce sont les siennes : « ses ».'),
    CS('h5-oce-302', 3, T, 'Sur cette photo prise au large,', 'ces', 'dauphins au museau court nagent en formant un cercle.', 'Personne ne possède les dauphins : on les montre sur la photo. Au singulier, on dirait « ce dauphin » : c\'est « ces ».'),
    CS('h5-oce-303', 3, T, 'Après un long voyage à travers l\'océan, la tortue marine remonte sur la plage et y enfouit', 'ses', 'œufs dans le sable.', 'La tortue, nommée loin avant, pond les œufs : on dirait « son œuf ». Ce sont les siens, on écrit « ses ».'),
    CS('h5-oce-304', 3, T, 'Pour ramasser des crevettes entre les rochers, le moment idéal,', 'c\'est', 'sans aucun doute la marée basse.', 'Le moment idéal est annoncé avant : on peut dire « cela est sans aucun doute la marée basse ». On écrit « c\'est ».'),
    CS('h5-oce-305', 3, T, 'Épuisé par sa longue chasse, le phoque gris', 's\'est', 'hissé sur un rocher pour se sécher au soleil.', 'C\'est le verbe « se hisser » : avec « je », on dirait « je me suis hissé ». On écrit « s\'est ».'),
    CE('h5-oce-306', 3, T, 'Apercevoir, au lever du jour, des dauphins qui bondissent dans le sillage du bateau,', 'c\'est', 'un bonheur rare.', 'Tout le début de la phrase est ce qu\'on présente : on peut dire « cela est un bonheur rare ». C\'est « c\'est ».'),
    CE('h5-oce-307', 3, T, 'Le corail ressemble à une plante ou à un caillou, mais', 'c\'est', 'en réalité une colonie de minuscules animaux.', 'On peut dire « mais cela est en réalité une colonie… » : on présente ce qu\'est le corail. On écrit « c\'est ».'),
    CE('h5-oce-308', 3, T, 'Effrayé par nos ombres sur l\'eau, le petit crabe vert', 's\'est', 'faufilé sous une pierre plate.', 'C\'est le verbe « se faufiler » : avec « je », on dirait « je me suis faufilé ». On écrit donc « s\'est ».'),
    CE('h5-oce-309', 3, T, 'Même sans instruments, le capitaine expérimenté', 'sait', 'se repérer grâce aux étoiles et aux phares de la côte.', 'On peut dire « le capitaine savait se repérer » : c\'est le verbe savoir. Le « se » qui suit appartient à « se repérer ». On écrit « sait ».'),
    CE('h5-oce-310', 3, T, 'Avant de descendre à quarante mètres, l\'exploratrice des grands fonds vérifie une dernière fois', 'ses', 'instruments de mesure.', 'Au singulier, on dirait « son instrument » : ce sont les instruments de l\'exploratrice, les siens. C\'est « ses ».'),

    // Palier 4 : pièges
    CS('h5-oce-401', 4, T, 'Lina, qui s\'est baignée toute la matinée, montre du doigt', 'ces', 'coquillages-ci, échoués sur le sable.', 'Lina est tout près, mais les coquillages ne sont pas à elle : on les montre, « ce coquillage-ci ». C\'est « ces ».'),
    CE('h5-oce-402', 4, T, 'La baleine a levé sa queue, puis elle', 's\'est', 'enfoncée sous les vagues.', 'Avec « je », on dirait « je me suis enfoncée » : c\'est le verbe « s\'enfoncer ». On écrit « s\'est ».'),
    CS('h5-oce-403', 4, T, 'Ces palmes jaunes appartiennent à Inès : ce sont', 'ses', 'préférées, elle ne les prête jamais.', '« Ces » montre les palmes au début. Mais ici, ce sont les palmes d\'Inès, les siennes : on dirait « sa préférée ». C\'est « ses ».'),
    CE('h5-oce-404', 4, T, 'Ces deux dauphins nagent toujours ensemble :', 'c\'est', 'une mère et son petit.', '« Ces » montre les dauphins. Ensuite, on peut dire « cela est une mère et son petit » : c\'est « c\'est ».'),
    CE('h5-oce-405', 4, T, 'Sans boussole ni carte, comment le navigateur', 'sait', '-il où se trouve le nord ?', 'La question place « il » après le verbe : on peut dire « comment le navigateur savait-il… ? ». C\'est le verbe savoir, donc « sait ».'),
    CS('h5-oce-406', 4, T, 'Le marin, qui s\'est levé tôt, raccommode', 'ses', 'filets abîmés par la tempête de la nuit.', '« S\'est levé » vient de « se lever ». Puis on dirait « son filet » : ce sont les filets du marin, les siens. C\'est « ses ».'),
    CE('h5-oce-407', 4, T, 'La tortue marine, après un très long voyage dans l\'océan,', 's\'est', 'reposée sur le sable.', 'Le verbe est loin de « la tortue » : c\'est « se reposer » (je me suis reposée). On écrit donc « s\'est ».'),
    CS('h5-oce-408', 4, T, 'Regarde ces poissons argentés :', 'c\'est', 'un banc de sardines.', '« Ces » montre les poissons. Ensuite, on peut dire « cela est un banc de sardines » : on écrit « c\'est ».'),
    CE('h5-oce-409', 4, T, 'Avec ses jumelles, la chercheuse', 'sait', 'reconnaître chaque baleine aux taches de sa queue.', '« Ses jumelles » sont à elle. Mais ici, on peut dire « la chercheuse savait reconnaître » : c\'est « sait ».'),
    CS('h5-oce-410', 4, T, 'Le récif de corail', 's\'est', 'formé très lentement : c\'est l\'œuvre de minuscules animaux.', 'C\'est le verbe « se former » (je me suis formé) : « s\'est ». Plus loin, « c\'est » veut dire « cela est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-oce-101', 1, T, 'Le bateau de pêche est parti', 'plus tôt', 'que d\'habitude.', 'On peut dire « parti plus tard que d\'habitude » : on parle du temps, donc « plus tôt » en deux mots.'),
    PT('h6-oce-102', 1, T, 'En hiver, le phare s\'allume', 'plus tôt', 'qu\'en été.', 'On pourrait dire « le phare s\'allume plus tard » : on parle de l\'heure, donc « plus tôt » en deux mots.'),
    PT('h6-oce-103', 1, T, 'Lève-toi', 'plus tôt', 'demain pour voir les dauphins.', 'On peut dire « lève-toi plus tard » : on parle de l\'heure. On écrit donc « plus tôt » en deux mots.'),
    PT('h6-oce-104', 1, T, 'Les plongeurs sont remontés', 'plus tôt', 'que prévu.', 'On peut dire « remontés plus tard que prévu » : on parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-oce-105', 1, T, 'Pour voir les baleines, réserve ta place', 'plus tôt', '.', 'On peut dire « réserve ta place plus tard » : on parle du temps, c\'est donc « plus tôt ».'),
    PT('h6-oce-106', 1, T, 'Sur la plage, je ramasse', 'plutôt', 'les coquillages roses que les blancs.', 'On ne peut pas dire « plus tard les coquillages roses » : ici, cela veut dire « de préférence ». C\'est « plutôt ».'),
    PT('h6-oce-107', 1, T, 'L\'eau du lagon est', 'plutôt', 'chaude en cette saison.', 'On ne peut pas dire « plus tard chaude » : ici, le mot veut dire « assez chaude ». On écrit « plutôt ».'),
    PT('h6-oce-108', 1, T, 'Les baleines à bosse sont', 'plutôt', 'curieuses.', '« Plus tard curieuses » n\'a pas de sens : le mot veut dire « assez curieuses ». On écrit donc « plutôt ».'),
    PT('h6-oce-109', 1, T, 'Pour plonger, Hugo choisit un récif', 'plutôt', 'qu\'une grotte.', 'Hugo choisit le récif « de préférence » à la grotte : on ne peut pas dire « plus tard ». C\'est « plutôt ».'),
    PT('h6-oce-110', 1, T, '', 'Plutôt', 'que de rester sur la plage, allons visiter le phare !', 'On ne peut pas dire « plus tard que de rester » : cela veut dire « au lieu de ». On écrit « plutôt ».'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-oce-201', 2, T, '', 'Quand', 'la mer se retire, les rochers couverts d\'algues brunes apparaissent peu à peu.', 'On peut dire « lorsque la mer se retire » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-oce-202', 2, T, 'Les dauphins sautent souvent', 'quand', 'un bateau passe près d\'eux.', 'On peut dire « lorsqu\'un bateau passe » : la phrase dit à quel moment, donc « quand ».'),
    QQ('h6-oce-203', 2, T, '', 'Quand', 'pourrons-nous visiter le grand phare rouge et blanc ?', 'C\'est une question sur le moment : « à quel moment pourrons-nous… ? ». On écrit « quand ».'),
    QQ('h6-oce-204', 2, T, 'Chaque soir, le gardien allume la grande lanterne', 'quand', 'le soleil disparaît derrière l\'horizon.', 'On peut dire « lorsque le soleil disparaît » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-oce-205', 2, T, 'Les plongeurs ont vu des raies ;', 'quant', 'aux tortues, elles dormaient sous un rocher.', 'Le mot est suivi de « aux » : il veut dire « pour ce qui est des tortues ». C\'est « quant », avec un t.'),
    QQ('h6-oce-206', 2, T, '', 'Quant', 'à moi, je préfère les coquillages en spirale.', '« Quant à moi » veut dire « pour ma part » : le mot est suivi de « à ». On écrit « quant », avec un t.'),
    QQ('h6-oce-207', 2, T, 'Mon frère adore les phares ;', 'quant', 'à ma sœur, elle dessine les bateaux du port.', 'Le mot est suivi de « à » et veut dire « pour ce qui est de ma sœur ». C\'est « quant », avec un t.'),
    QQ('h6-oce-208', 2, T, 'Ce coquillage est magnifique :', 'qu\'en', 'penses-tu ?', '« Qu\'en penses-tu ? » veut dire « que penses-tu de cela ? » : c\'est « que » suivi de « en ».'),
    QQ('h6-oce-209', 2, T, 'Ce petit voilier ne navigue', 'qu\'en', 'été, lorsque la mer est calme.', '« Ne… qu\'en été » veut dire « seulement en été » : c\'est « que » suivi de « en ». On écrit « qu\'en ».'),
    QQ('h6-oce-210', 2, T, 'Ces récifs sont fragiles : on ne les visite', 'qu\'en', 'petits groupes.', '« Ne… qu\'en petits groupes » veut dire « seulement en petits groupes » : c\'est « que » + « en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-oce-301', 3, T, 'Chassée par un vent de terre inattendu, la brume qui couvrait le port s\'est dissipée bien', 'plus tôt', 'que prévu.', '« Bien » s\'intercale, mais on peut dire « bien plus tard que prévu » : on parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-oce-302', 3, T, 'Si maladroite sur le sable, la tortue marine se montre', 'plutôt', 'agile une fois dans l\'eau.', '« Se montre plus tard agile » n\'a pas de sens : ici, le mot veut dire « assez agile ». On écrit « plutôt » en un mot.'),
    PT('h6-oce-303', 3, T, 'Poussé par un vent arrière soutenu, le voilier a rejoint le port une bonne heure', 'plus tôt', 'qu\'annoncé.', 'On peut dire « une bonne heure plus tard qu\'annoncé » : on parle de l\'heure d\'arrivée, donc « plus tôt » en deux mots.'),
    PT('h6-oce-304', 3, T, 'Pour approcher les baleines sans les effrayer, les guides conseillent un voilier silencieux', 'plutôt', 'qu\'un bateau à moteur.', 'On choisit le voilier « de préférence » au bateau à moteur : « plus tard qu\'un bateau » n\'a pas de sens. C\'est « plutôt ».'),
    PT('h6-oce-305', 3, T, 'D\'un caractère', 'plutôt', 'joueur, ce jeune dauphin pousse une algue du bout de son rostre.', '« Un caractère plus tard joueur » n\'a pas de sens : le mot veut dire « assez joueur ». On écrit « plutôt ».'),
    QQ('h6-oce-306', 3, T, 'C\'est seulement', 'quand', 'la baleine remonte à la surface que l\'on aperçoit son souffle.', '« C\'est seulement… que » encadre le mot, mais on peut dire « lorsque la baleine remonte » : c\'est « quand ».'),
    QQ('h6-oce-307', 3, T, 'Les marins égarés dans la brume reprennent espoir', 'quand', ', enfin, la lumière du phare perce l\'obscurité.', '« Enfin » s\'intercale, mais on peut dire « lorsque, enfin, la lumière perce l\'obscurité » : c\'est « quand ».'),
    QQ('h6-oce-308', 3, T, 'Les voiliers ne sortent que l\'après-midi ;', 'quant', 'aux chalutiers, ils quittent le port bien avant l\'aube.', 'Le mot est suivi de « aux » et veut dire « pour ce qui est des chalutiers » : c\'est « quant », avec un t.'),
    QQ('h6-oce-309', 3, T, 'Le capitaine propose de contourner l\'île par le nord :', 'qu\'en', 'pensent les autres membres de l\'équipage ?', 'Le sujet est placé après le verbe : « que pensent-ils de cela ? ». C\'est « que » suivi de « en », donc « qu\'en ».'),
    QQ('h6-oce-310', 3, T, 'Isolé sur son îlot, le vieux phare n\'est accessible à pied', 'qu\'en', 'période de grandes marées.', '« Ne… qu\'en période » veut dire « seulement en période de grandes marées » : c\'est « que » suivi de « en ».'),

    // Palier 4 : pièges
    PT('h6-oce-401', 4, T, 'Quand la marée est basse, il vaut mieux partir', 'plus tôt', 'pour avoir le temps de pêcher.', '« Quand » veut dire « lorsque ». Ensuite, on peut dire « partir plus tard » : on parle du temps, donc « plus tôt ».'),
    QQ('h6-oce-402', 4, T, 'Nous attendions les dauphins plus tôt, mais ils sont arrivés', 'quand', 'le soleil se couchait.', '« Plus tôt » parle du temps. Ici, on peut dire « lorsque le soleil se couchait » : c\'est « quand ».'),
    PT('h6-oce-403', 4, T, 'Quand tu approches des tortues, nage', 'plutôt', 'doucement, sans faire de remous.', '« Quand » veut dire « lorsque ». Ici, « nage plus tard doucement » n\'a pas de sens : c\'est « de préférence », « plutôt ».'),
    QQ('h6-oce-404', 4, T, 'Quand les dauphins dorment, ils gardent un œil ouvert ;', 'quant', 'aux cachalots, ils somnolent à la verticale.', '« Quand », au début, veut dire « lorsque ». Ici, le mot est suivi de « aux » : « pour ce qui est des cachalots ». C\'est « quant ».'),
    QQ('h6-oce-405', 4, T, 'Ces petits crabes, on ne les voit', 'qu\'en', 'soulevant les pierres, quand la marée est basse.', '« Ne… qu\'en soulevant » veut dire « seulement en soulevant » : c\'est « que » + « en ». Plus loin, « quand » = « lorsque ».'),
    PT('h6-oce-406', 4, T, 'Pour garder le poisson bien frais, les pêcheurs préfèrent lever leurs filets une heure', 'plus tôt', 'que d\'habitude.', '« Préfèrent » dit déjà la préférence : le mot qui suit parle du moment. On peut dire « une heure plus tard » : c\'est « plus tôt ».'),
    QQ('h6-oce-407', 4, T, '', 'Quand', 'pars-tu en mer : plutôt le matin ou plutôt le soir ?', 'C\'est une question sur le moment : « à quel moment pars-tu ? ». On écrit « quand », comme « lorsque ».'),
    PT('h6-oce-408', 4, T, 'Quant à moi, je préfère plonger près du bord', 'plutôt', 'qu\'au large.', '« Quant à moi » veut dire « pour ma part ». Ici, on plonge près du bord « de préférence » : c\'est « plutôt ».'),
    PT('h6-oce-409', 4, T, 'Les tortues pondent plutôt la nuit : ce soir, nous irons sur la plage deux heures', 'plus tôt', 'que d\'habitude.', '« Plutôt la nuit » veut dire « de préférence ». Mais ici, on peut dire « deux heures plus tard » : on parle de l\'heure, c\'est « plus tôt ».'),
    QQ('h6-oce-410', 4, T, 'Je ne nage', 'qu\'en', 'eau calme ; quant à mon cousin, il adore les vagues.', '« Ne… qu\'en eau calme » veut dire « seulement en eau calme » : c\'est « que » + « en ». Plus loin, « quant à » a un t.')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-oce-101', 1, T, 'Le gardien a nettoyé', 'tout', 'le phare.', 'Le nom « phare » est masculin singulier (« le phare ») : on écrit « tout », sans s.'),
    TT('h7-oce-102', 1, T, 'Au bord de la mer, j\'ai lu L\'Île au trésor', 'tout', 'le week-end.', '« Le week-end » est masculin singulier : on écrit « tout le week-end », sans e ni s.'),
    TT('h7-oce-103', 1, T, '', 'Tous', 'les dauphins du groupe nagent ensemble.', '« Les dauphins » est masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-oce-104', 1, T, 'Le marin vérifie ses filets', 'tous', 'les matins.', '« Les matins » est masculin pluriel : on écrit « tous les matins », avec un s.'),
    TT('h7-oce-105', 1, T, 'Avec son masque, Léo observe', 'tous', 'les poissons du récif.', '« Les poissons » est masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-oce-106', 1, T, 'Les plongeurs ont exploré', 'toute', 'la grotte sous-marine.', '« La grotte » est féminin singulier : on écrit « toute », avec un e.'),
    TT('h7-oce-107', 1, T, 'La baleine a chanté', 'toute', 'la nuit au fond de la baie.', '« La nuit » est féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-oce-108', 1, T, 'Jade a ramassé', 'toutes', 'les bouteilles de la plage.', '« Les bouteilles » est féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-oce-109', 1, T, '', 'Toutes', 'les tortues marines remontent à la surface pour respirer.', '« Les tortues » est féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-oce-110', 1, T, 'Ma grand-mère connaît', 'toutes', 'les légendes du vieux phare.', '« Les légendes » est féminin pluriel : on écrit « toutes les légendes », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-oce-201', 2, T, '', 'Quel', 'étrange coquillage, couvert de petites pointes, tu as rapporté de la plage !', '« Qu\'il étrange coquillage » ne marche pas : le mot va avec « coquillage », masculin singulier. C\'est « quel ».'),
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
    TT('h7-oce-301', 3, T, 'Pendant une année entière, les explorateurs ont filmé', 'toute', 'l\'activité nocturne du récif.', '« L\'activité » cache son genre : on dit « une activité », féminin singulier. On écrit « toute », avec un e.'),
    TT('h7-oce-302', 3, T, '', 'Tout', 'l\'équipage, du mousse au capitaine, s\'est rassemblé sur le pont pour admirer les baleines.', '« L\'équipage » cache son genre : on dit « un équipage », masculin singulier. On écrit « tout », sans s, même s\'il compte beaucoup de marins.'),
    TT('h7-oce-303', 3, T, 'Infatigables voyageuses, les baleines à bosse fréquentent presque', 'toutes', 'les mers du globe.', '« Presque » s\'intercale. « Les mers » est féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-oce-304', 3, T, 'Depuis plus d\'un siècle, le phare signale aux navigateurs', 'tous', 'les écueils dangereux de la côte.', '« Les écueils » (des rochers à fleur d\'eau) est masculin pluriel : on dit « un écueil ». On écrit « tous ».'),
    TT('h7-oce-305', 3, T, 'Guidée par un sens de l\'orientation étonnant, la tortue caouanne peut traverser', 'tout', 'l\'Atlantique avant de regagner sa plage.', '« L\'Atlantique » cache son genre : on dit « l\'océan Atlantique », masculin singulier. On écrit « tout », sans s.'),
    QE('h7-oce-306', 3, T, '', 'Quel', 'membre de l\'équipe de plongée a repéré la pieuvre en premier, d\'après toi ?', '« Qu\'il membre » ne marche pas : le mot va avec « membre », masculin singulier, même si « équipe » est féminin. C\'est « quel ».'),
    QE('h7-oce-307', 3, T, 'La baleine frappe l\'eau de sa nageoire ; les scientifiques pensent', 'qu\'elle', 'communique ainsi avec ses congénères.', 'On peut dire « ils pensent qu\'il communique ainsi » : ça marche, c\'est donc « qu\'elle », que + elle.'),
    QE('h7-oce-308', 3, T, '', 'Quelle', 'est la différence entre un dauphin et un marsouin ?', 'On ne peut pas dire « qu\'il est la différence » : le mot va avec « la différence », féminin. C\'est « quelle ».'),
    QE('h7-oce-309', 3, T, 'Sur', 'quelles', 'plages les tortues viennent-elles pondre ?', 'Le mot va avec « plages », féminin pluriel, et « sur qu\'il plages » ne marche pas. On écrit « quelles ».'),
    QE('h7-oce-310', 3, T, 'Ma cousine aime tant les coquillages', 'qu\'elle', 'en remplit ses poches.', 'On peut dire « il aime tant les coquillages qu\'il en remplit ses poches » : c\'est « qu\'elle ».'),

    // Palier 4 : pièges
    TT('h7-oce-401', 4, T, 'Les marins sont tous partis en mer, sauf le gardien qui reste', 'toute', 'la journée au phare.', '« Tous » remplace les marins. Ici, « la journée » est féminin singulier : on écrit « toute ».'),
    QE('h7-oce-402', 4, T, 'Quelle belle plongée ! Je pense', 'qu\'elle', 'restera mon plus beau souvenir.', '« Quelle » va avec « plongée ». Ici, on peut dire « je pense qu\'il restera » : c\'est « qu\'elle ».'),
    TT('h7-oce-403', 4, T, 'Quel spectacle : ce sont', 'tous', 'les dauphins de la baie qui sautent !', '« Quel » va avec « spectacle ». Ici, « les dauphins » est masculin pluriel : on écrit « tous ».'),
    QE('h7-oce-404', 4, T, 'Toute la classe se demande', 'quelle', 'est la profondeur du récif.', '« Toute » va avec « la classe ». Ici, le mot va avec « la profondeur », féminin singulier : « quelle ».'),
    TT('h7-oce-405', 4, T, 'Les coquillages qu\'elle a trouvés, Nina les a', 'tous', 'rangés dans une boîte.', 'Le mot remplace « les coquillages », masculin pluriel, placés loin au début : on écrit « tous ».'),
    QE('h7-oce-406', 4, T, 'Cette tortue est si ancienne :', 'quel', 'âge peut-elle bien avoir ?', 'Tout parle de la tortue au féminin, mais le mot va avec « âge », masculin (un âge). « Qu\'il âge » ne marche pas : c\'est « quel ».'),
    TT('h7-oce-407', 4, T, 'La mer est si calme qu\'elle reflète', 'tout', 'le ciel.', '« Qu\'elle » = que + elle. Ici, « le ciel » est masculin singulier : on écrit « tout », sans s.'),
    QE('h7-oce-408', 4, T, 'Cette tortue est si âgée', 'qu\'elle', 'a sûrement vu passer tous les bateaux du port.', 'On peut dire « il est si âgé qu\'il a vu passer » : ça marche, c\'est donc « qu\'elle » (que + elle).'),
    TT('h7-oce-409', 4, T, 'Quelles vagues ! Elles ont recouvert', 'toutes', 'les traces de pas sur la plage.', '« Quelles » va avec « vagues ». Ici, « les traces » est féminin pluriel : on écrit « toutes ».'),
    QE('h7-oce-410', 4, T, 'Tu as visité tous ces récifs : dis-moi', 'quelles', 'sont tes plongées préférées.', 'Le mot va avec « tes plongées », féminin pluriel, placées après le verbe : on écrit « quelles ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-oce-101', 1, T, 'Il y a', 'peu', 'de vagues aujourd\'hui : la mer est calme.', 'On ne peut pas dire « il y a pouvait de vagues » : le mot veut dire « pas beaucoup ». C\'est « peu ».'),
    PP('h8-oce-102', 1, T, 'Le vieux phare reçoit', 'peu', 'de visiteurs en hiver.', '« Reçoit pouvait de visiteurs » n\'a pas de sens : le mot veut dire « pas beaucoup ». On écrit « peu ».'),
    PP('h8-oce-103', 1, T, 'Près du bord, l\'eau est', 'peu', 'profonde : on voit le sable.', '« Est pouvait profonde » ne marche pas : le mot veut dire « pas très ». On écrit « peu ».'),
    PP('h8-oce-104', 1, T, 'Attends un', 'peu', ': le dauphin va bientôt remonter respirer.', '« Un pouvait » n\'a pas de sens : « un peu » veut dire « pas longtemps ». On écrit « peu ».'),
    PP('h8-oce-105', 1, T, 'La Petite Fille de la mer', 'peut', 'nager avec un poulpe, un crabe et un poisson.', 'On peut dire « la petite fille pouvait nager » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-oce-106', 1, T, 'Une baleine à bosse', 'peut', 'chanter pendant des heures.', 'On peut dire « une baleine pouvait chanter » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-oce-107', 1, T, 'Le bateau', 'peut', 'enfin partir : la marée est haute.', 'On peut dire « le bateau pouvait partir » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-oce-108', 1, T, 'Je', 'peux', 'retenir ma respiration pendant trente secondes.', 'On peut dire « je pouvais retenir » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-oce-109', 1, T, 'Est-ce que tu', 'peux', 'me prêter ton masque de plongée ?', 'On peut dire « est-ce que tu pouvais » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-oce-110', 1, T, 'Avec mes jumelles, je', 'peux', 'voir le phare.', 'On peut dire « je pouvais voir le phare » : c\'est le verbe pouvoir. Avec « je », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-oce-201', 2, T, 'Cette plage est très calme : les bateaux', 'n\'y', 'viennent jamais.', 'On peut dire « les bateaux ne viennent jamais là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-202', 2, T, 'Ce récif fragile est une réserve protégée : les pêcheurs', 'n\'y', 'jettent jamais leurs filets.', 'On peut dire « les pêcheurs ne jettent jamais leurs filets là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-203', 2, T, 'La grotte est très sombre : le plongeur', 'n\'y', 'entre pas sans sa lampe.', 'On peut dire « il n\'entre pas là sans sa lampe » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-oce-204', 2, T, 'La plage est couverte d\'eau à marée haute : il', 'n\'y', 'a plus de place pour jouer.', '« Il n\'y a plus de place » est le contraire de « il y a de la place » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-205', 2, T, 'Le capitaine', 'n\'y', 'croyait pas, mais une baleine nageait près du bateau !', 'On peut dire « il ne croyait pas à cela » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-206', 2, T, 'La méduse n\'a', 'ni', 'cerveau ni cœur.', 'Le mot relie deux choses que la méduse n\'a pas : le cerveau et le cœur. On écrit « ni ».'),
    NY('h8-oce-207', 2, T, 'Sous l\'eau, on n\'entend', 'ni', 'les voitures ni les mouettes.', 'Le mot relie deux bruits qu\'on n\'entend pas, et on ne peut pas ajouter « là ». C\'est « ni ».'),
    NY('h8-oce-208', 2, T, 'Le bateau ne partira', 'ni', 'ce soir ni demain : il reste au port.', 'Le mot relie deux moments où le bateau ne part pas : ce soir et demain. On écrit « ni ».'),
    NY('h8-oce-209', 2, T, 'Le phoque ne craint', 'ni', 'le froid ni les vagues.', 'Le mot relie deux choses que le phoque ne craint pas : le froid et les vagues. On écrit « ni ».'),
    NY('h8-oce-210', 2, T, '', 'Ni', 'le vent ni la pluie n\'empêchent le phare de briller.', 'Le mot relie deux choses, le vent et la pluie, qui n\'empêchent rien. On écrit « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-oce-301', 3, T, 'Avec sa nacre irisée, ce coquillage, une fois percé,', 'peut', 'servir de pendentif.', 'Des mots séparent « ce coquillage » du verbe : on peut dire « il pouvait servir de pendentif ». C\'est « peut ».'),
    PP('h8-oce-302', 3, T, 'Il reste bien', 'peu', 'de temps avant que la marée ne recouvre le chemin du phare.', '« Bien » s\'intercale, mais « il reste bien pouvait de temps » n\'a pas de sens : le mot veut dire « pas beaucoup ». C\'est « peu ».'),
    PP('h8-oce-303', 3, T, 'Toi qui nages si bien,', 'peux', '-tu nous accompagner jusqu\'à la colonie de phoques ?', 'Le sujet « tu » est placé après le verbe : on peut dire « pouvais-tu nous accompagner ? ». Avec « tu », on écrit « peux ».'),
    PP('h8-oce-304', 3, T, 'Selon les biologistes, une tortue marine qui échappe aux dangers de ses premières années', 'peut', 'vivre plus de cinquante ans.', 'Le verbe est loin de « une tortue » : on peut dire « elle pouvait vivre ». C\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-oce-305', 3, T, 'Moi qui avais peur de l\'eau, je', 'peux', 'maintenant observer les poissons sans lever la tête, grâce à ce tuba.', 'Le verbe va avec « je » : on peut dire « je pouvais observer ». Avec « je », pouvoir s\'écrit « peux ».'),
    NY('h8-oce-306', 3, T, 'Le récif se trouve à plusieurs kilomètres de la côte : même les meilleurs nageurs', 'n\'y', 'vont qu\'en bateau.', 'On peut dire « ils ne vont là qu\'en bateau » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-307', 3, T, 'Le dauphin ne se nourrit', 'ni', 'd\'algues ni de coquillages : il chasse surtout des poissons et des calmars.', 'Le mot relie deux choses que le dauphin ne mange pas, les algues et les coquillages, et on ne peut pas ajouter « là ». C\'est « ni ».'),
    NY('h8-oce-308', 3, T, 'Cette épave est très profonde : personne', 'n\'y', 'est descendu depuis des années.', 'On peut dire « personne n\'est descendu là » : c\'est « ne » + « y ». On écrit « n\'y ».'),
    NY('h8-oce-309', 3, T, 'Durant les longues semaines d\'hiver, le gardien ne quitte son phare', 'ni', 'de jour ni de nuit.', 'Le mot relie deux moments, le jour et la nuit, et on ne peut pas ajouter « là ». On écrit « ni ».'),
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
