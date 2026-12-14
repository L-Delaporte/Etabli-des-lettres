/** Thème aventure : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'aventure';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-ave-101', 1, T, 'L\'exploratrice range', 'ses', 'cartes et sa boussole dans un étui en cuir.', 'Au singulier, on dirait « sa carte », comme « sa boussole » : les cartes sont à l\'exploratrice. On écrit « ses ».'),
    CS('h5-ave-102', 1, T, 'Le guide lace', 'ses', 'chaussures de marche et ajuste son chapeau.', 'On peut dire « sa chaussure », comme « son chapeau » : ce sont les chaussures du guide, les siennes. C\'est « ses ».'),
    CS('h5-ave-103', 1, T, 'Avant l\'expédition, Malik embrasse', 'ses', 'parents et son petit frère.', 'Au singulier, on dirait « son père », comme « son petit frère » : ce sont les parents de Malik. On écrit « ses ».'),
    CS('h5-ave-104', 1, T, 'Regarde', 'ces', 'empreintes-là près du ruisseau : un cerf est passé par ici !', 'On montre les empreintes du doigt, celles-là. Au singulier, on dirait « cette empreinte-là » : c\'est « ces ».'),
    CS('h5-ave-105', 1, T, '', 'Ces', 'lianes-ci sont assez solides pour traverser la rivière.', 'On montre des lianes précises, celles-ci. Au singulier, on dirait « cette liane-ci » : on écrit « ces ».'),
    CS('h5-ave-106', 1, T, 'Tu vois', 'ces', 'trois rochers que je te montre ? Le trésor est caché derrière.', 'On montre les rochers du doigt. Au singulier, on dirait « ce rocher que je te montre » : c\'est donc « ces ».'),
    CS('h5-ave-107', 1, T, 'Cette petite lumière au fond de la vallée,', 'c\'est', 'notre campement.', 'On peut dire « cela est notre campement » : on présente ce qu\'on voit au loin, donc « c\'est ».'),
    CS('h5-ave-108', 1, T, '', 'C\'est', 'au sommet de cette montagne que nous planterons notre drapeau.', 'On peut dire « cela est au sommet de cette montagne que… » : ça marche, on écrit donc « c\'est ».'),
    CS('h5-ave-109', 1, T, 'Le radeau', 's\'est', 'arrêté doucement contre la rive.', 'C\'est le verbe « s\'arrêter » : avec « je », on dirait « je me suis arrêté ». On écrit donc « s\'est ».'),
    CS('h5-ave-110', 1, T, 'Dans Voyage au centre de la Terre, Lidenbrock', 's\'est', 'engagé dans un volcan.', 'C\'est le verbe « s\'engager » : on dirait « je me suis engagé ». On écrit donc « s\'est ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-ave-201', 2, T, 'Ce bout de papier jauni,', 'c\'est', 'la carte au trésor de mon arrière-grand-père !', 'On peut dire « cela est la carte au trésor » : on présente le papier, donc « c\'est ».'),
    CE('h5-ave-202', 2, T, '', 'C\'est', 'en suivant la rivière qu\'on retrouve le chemin du village.', 'On peut dire « cela est en suivant la rivière que… » : le test marche, on écrit « c\'est ».'),
    CE('h5-ave-203', 2, T, 'Dormir sous la tente,', 'c\'est', 'mon moment préféré du voyage.', 'On peut dire « dormir sous la tente, cela est mon moment préféré » : on présente une idée, donc « c\'est ».'),
    CE('h5-ave-204', 2, T, 'Effrayé par l\'orage, le petit singe', 's\'est', 'blotti sous une grande feuille de bananier.', 'Avec « je », on dirait « je me suis blotti » : c\'est le verbe « se blottir », donc « s\'est ».'),
    CE('h5-ave-205', 2, T, 'Le brouillard', 's\'est', 'dissipé et le sommet est apparu.', 'C\'est le verbe « se dissiper » : on dirait « je me suis dissipé ». On écrit donc « s\'est ».'),
    CE('h5-ave-206', 2, T, 'Notre groupe', 's\'est', 'réuni autour du feu pour écouter des histoires.', 'Avec « nous », on dirait « nous nous sommes réunis » : c\'est le verbe « se réunir », donc « s\'est ».'),
    CE('h5-ave-207', 2, T, 'Notre guide, Amadou,', 'sait', 'allumer un feu avec deux silex et un peu de mousse sèche.', 'Un prénom s\'intercale, mais on peut dire « notre guide savait allumer un feu » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ave-208', 2, T, 'Grâce à sa boussole, Hugo', 'sait', 'toujours où se trouve le nord.', 'On peut dire « Hugo savait toujours où se trouve le nord » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-ave-209', 2, T, 'Au bord du torrent glacé, le randonneur remplit', 'ses', 'deux gourdes et son vieux thermos.', 'On peut dire « sa gourde », comme « son thermos » : ce sont les gourdes du randonneur, les siennes. On écrit « ses ».'),
    CE('h5-ave-210', 2, T, 'Le soir, l\'explorateur raconte', 'ses', 'propres aventures à sa fille.', 'Ce sont les aventures de l\'explorateur, les siennes : on dirait « sa propre aventure ». Devant ce nom pluriel, c\'est « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-ave-301', 3, T, 'Entends-tu, tout là-haut dans la canopée, le chant de', 'ces', 'oiseaux-là ?', 'L\'incise éloigne le mot du verbe, mais on montre des oiseaux précis, ceux-là. Au singulier : « cet oiseau-là ». C\'est « ces ».'),
    CS('h5-ave-302', 3, T, 'Avant de s\'élancer dans les rapides, le capitaine du radeau vérifie une dernière fois', 'ses', 'rames et son gilet de sauvetage.', 'La phrase est longue, mais on peut dire « sa rame », comme « son gilet » : ce sont les rames du capitaine. On écrit « ses ».'),
    CS('h5-ave-303', 3, T, 'Ce que tu tiens dans la main, ce n\'est pas un vulgaire caillou :', 'c\'est', 'une pépite d\'or !', 'Malgré le « ce n\'est pas » du début, on peut dire « cela est une pépite d\'or » : on présente ce qu\'on a trouvé, donc « c\'est ».'),
    CS('h5-ave-304', 3, T, 'Après le pont de bois vermoulu, le sentier', 's\'est', 'brusquement élargi.', 'Un adverbe sépare le mot du participe, mais c\'est le verbe « s\'élargir » : on dirait « je me suis élargi ». On écrit « s\'est ».'),
    CS('h5-ave-305', 3, T, 'Grâce à', 'ces', 'jumelles-ci, prêtées par le garde, on distingue les chamois perchés sur la crête.', 'On montre des jumelles précises, celles-ci. Au singulier, on dirait « cette jumelle-ci » : c\'est « ces ».'),
    CE('h5-ave-306', 3, T, 'Une grotte tapissée de stalactites scintillantes,', 'c\'est', 'un spectacle féerique.', 'On peut dire « cela est un spectacle féerique » : on reprend la grotte pour la présenter, donc « c\'est ».'),
    CE('h5-ave-307', 3, T, 'À l\'ombre des palmiers de l\'oasis, la longue caravane de chameaux', 's\'est', 'installée pour la nuit.', 'Le sujet « la longue caravane » arrive tard : c\'est le verbe « s\'installer » (je me suis installé). On écrit donc « s\'est ».'),
    CE('h5-ave-308', 3, T, 'Avec quelques bambous et des cordes en fibre de coco, ma tante', 'sait', 'construire un radeau.', 'Le sujet arrive tard, mais on peut dire « ma tante savait construire un radeau » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ave-309', 3, T, 'Suspendue au-dessus du vide, la grimpeuse essuie', 'ses', 'mains poudrées de magnésie sur son pantalon.', 'On peut dire « sa main », comme « son pantalon » : ce sont les mains de la grimpeuse, les siennes. On écrit « ses ».'),
    CE('h5-ave-310', 3, T, '', 'C\'est', 'derrière la cascade que se cache l\'entrée de la grotte.', 'On peut dire « cela est derrière la cascade que… » : la phrase présente un lieu, donc « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-ave-401', 4, T, 'C\'est incroyable : la porte de la grotte', 's\'est', 'ouverte d\'un coup !', 'Le premier « c\'est » veut dire « cela est ». Ici, c\'est le verbe « s\'ouvrir » (je me suis ouvert) : « s\'est ».'),
    CS('h5-ave-402', 4, T, 'Ses bottes pleines de boue, Tom examine', 'ces', 'traces-là avec sa loupe.', '« Ses bottes » sont celles de Tom. Mais on montre les traces-là : au singulier, « cette trace-là ». C\'est « ces ».'),
    CE('h5-ave-403', 4, T, 'Le guide', 'sait', 'que c\'est le bon sentier grâce aux marques rouges.', 'On peut dire « le guide savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-ave-404', 4, T, 'Ces coquillages sont si jolis que Lina les offre à', 'ses', 'cousines et à son oncle.', 'Le premier « ces » montre les coquillages. Ici, on dirait « sa cousine », comme « son oncle » : ce sont celles de Lina. C\'est « ses ».'),
    CE('h5-ave-405', 4, T, 'Ses vieux carnets sous le bras, Noé annonce que', 'c\'est', 'le jour du grand départ.', '« Ses vieux carnets » sont à Noé. Ici, on peut dire « que cela est le jour du grand départ » : on écrit « c\'est ».'),
    CS('h5-ave-406', 4, T, 'Au bout du tunnel creusé dans la roche, la petite troupe', 's\'est', 'retrouvée face à un lac souterrain.', 'Le verbe est loin du début : c\'est « se retrouver » (je me suis retrouvé). On écrit donc « s\'est ».'),
    CS('h5-ave-407', 4, T, 'Je sais qui a gravé ce message sur l\'arbre :', 'c\'est', 'l\'explorateur qui vivait ici autrefois !', 'On peut dire « cela est l\'explorateur » : on présente quelqu\'un, donc « c\'est ». Au début, « je sais » vient de savoir.'),
    CE('h5-ave-408', 4, T, 'Avec ses yeux de lynx, Inès', 'sait', 'repérer le moindre sentier dans la forêt.', '« Ses yeux » sont ceux d\'Inès. Ici, on peut dire « Inès savait repérer » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ave-409', 4, T, 'Ces ruines au milieu de la jungle ? Personne ne', 'sait', 'qui les a construites.', '« Ces ruines » sont montrées du doigt. Ici, on peut dire « personne ne savait » : c\'est le verbe savoir, donc « sait ».'),
    CS('h5-ave-410', 4, T, 'Mon frère', 's\'est', 'trompé de chemin, mais c\'est lui qui a trouvé la cascade !', 'C\'est le verbe « se tromper » : je me suis trompé. Plus loin, « c\'est lui » veut dire « cela est lui ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-ave-101', 1, T, 'Au campement, le soleil nous a réveillés', 'plus tôt', 'que prévu.', 'On peut dire « plus tard que prévu » : la phrase parle du moment du réveil, donc « plus tôt » en deux mots.'),
    PT('h6-ave-102', 1, T, 'Nous avons atteint le refuge deux heures', 'plus tôt', 'grâce au raccourci.', 'On peut dire « deux heures plus tard » : on parle de l\'heure d\'arrivée, donc « plus tôt » en deux mots.'),
    PT('h6-ave-103', 1, T, 'Si nous partons', 'plus tôt', ', nous verrons le lever du soleil depuis le sommet.', 'On peut dire « si nous partons plus tard » : c\'est le moment du départ, donc « plus tôt » en deux mots.'),
    PT('h6-ave-104', 1, T, 'En montagne, il vaut mieux rentrer', 'plus tôt', 'quand le ciel se couvre.', 'On peut dire « rentrer plus tard » : la phrase parle de l\'heure du retour. On écrit « plus tôt » en deux mots.'),
    PT('h6-ave-105', 1, T, 'Le bateau du ravitaillement est arrivé un jour', 'plus tôt', 'sur l\'île.', 'On peut dire « un jour plus tard » : on parle de la date d\'arrivée, donc « plus tôt » en deux mots.'),
    PT('h6-ave-106', 1, T, 'Pour traverser la jungle, prends', 'plutôt', 'des vêtements légers.', 'Cela veut dire « de préférence » : « prends plus tard des vêtements » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-ave-107', 1, T, 'Le sentier des crêtes est', 'plutôt', 'facile par beau temps.', 'Cela veut dire « assez facile » : « le sentier est plus tard facile » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-ave-108', 1, T, 'Ce radeau en bambou est', 'plutôt', 'léger : deux enfants peuvent le porter.', 'Cela veut dire « assez léger » : « plus tard léger » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    PT('h6-ave-109', 1, T, 'Il pleut ? Restons', 'plutôt', 'au chaud dans la cabane.', 'Cela veut dire « de préférence » : « restons plus tard au chaud » ne va pas ici. On écrit « plutôt » en un mot.'),
    PT('h6-ave-110', 1, T, 'Les bananes sauvages de cette forêt sont', 'plutôt', 'petites.', 'Cela veut dire « assez petites » : « plus tard petites » ne veut rien dire. On écrit « plutôt » en un mot.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-ave-201', 2, T, '', 'Quand', 'le guide siffle deux fois, tout le groupe se rassemble près du feu.', 'On peut dire « lorsque le guide siffle » : on parle du moment, donc « quand ».'),
    QQ('h6-ave-202', 2, T, 'Nous allumons nos lampes', 'quand', 'nous entrons dans la grotte.', 'On peut dire « lorsque nous entrons dans la grotte » : ça marche, c\'est donc « quand ».'),
    QQ('h6-ave-203', 2, T, 'Le capitaine nous dira', 'quand', 'le radeau sera prêt à partir.', 'Le capitaine dira « à quel moment » le radeau partira : on parle du temps, donc « quand ».'),
    QQ('h6-ave-204', 2, T, '', 'Quand', 'arriverons-nous enfin au sommet de la montagne ?', 'La question demande « à quel moment ? » : c\'est une question sur le temps, donc « quand ».'),
    QQ('h6-ave-205', 2, T, 'Le guide porte la tente ;', 'quant', 'aux enfants, ils portent les gourdes.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des enfants ». On écrit « quant » avec un t.'),
    QQ('h6-ave-206', 2, T, '', 'Quant', 'au trésor, il est peut-être enterré sous ce vieux palmier.', 'Le mot est suivi de « au » : on veut dire « pour ce qui est du trésor ». On écrit « quant » avec un t.'),
    QQ('h6-ave-207', 2, T, 'Tu peux garder la boussole ;', 'quant', 'à la carte, je la range dans mon sac.', '« Lorsque à la carte » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de la carte ». C\'est « quant ».'),
    QQ('h6-ave-208', 2, T, 'Cette grotte est si sombre qu\'on n\'y entre', 'qu\'en', 'tenant une lampe.', 'On peut dire « on n\'y entre que en tenant une lampe » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ave-209', 2, T, 'Cette petite île n\'est accessible', 'qu\'en', 'bateau.', 'On peut dire « elle n\'est accessible que en bateau » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ave-210', 2, T, 'Tu as goûté les fruits de la jungle :', 'qu\'en', 'dis-tu ?', 'La question veut dire « que dis-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-ave-301', 3, T, 'Les jours de marché, le vieux marchand d\'épices ouvre sa boutique bien', 'plus tôt', 'que d\'habitude.', 'On peut dire « bien plus tard que d\'habitude » : on parle de l\'heure d\'ouverture, donc « plus tôt » en deux mots.'),
    PT('h6-ave-302', 3, T, 'Pour franchir le torrent sans te mouiller, emprunte', 'plutôt', 'la passerelle de lianes.', 'Cela veut dire « de préférence » : « emprunte plus tard la passerelle » ne va pas ici. On écrit « plutôt » en un mot.'),
    PT('h6-ave-303', 3, T, 'La boussole en laiton de mon grand-père, rapportée d\'Islande, est', 'plutôt', 'ancienne.', 'Cela veut dire « assez ancienne » : « plus tard ancienne » ne veut rien dire. On écrit « plutôt » en un mot.'),
    PT('h6-ave-304', 3, T, 'Cette année, les explorateurs sont revenus du pôle Nord une semaine', 'plus tôt', '.', 'On peut dire « une semaine plus tard » : la phrase parle de la date du retour, donc « plus tôt » en deux mots.'),
    PT('h6-ave-305', 3, T, 'Ce n\'est pas un ours qui a laissé ces traces, mais', 'plutôt', 'un gros blaireau.', 'Ici, « mais plutôt » veut dire « mais plus exactement » : « plus tard un blaireau » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-ave-306', 3, T, 'Le perroquet, perché sur sa branche, pousse des cris perçants', 'quand', 'quelqu\'un approche de son nid.', 'On peut dire « lorsque quelqu\'un approche de son nid » : on parle du moment, donc « quand ».'),
    QQ('h6-ave-307', 3, T, 'Les plus grands monteront les tentes ;', 'quant', 'aux plus jeunes, ils ramasseront du bois mort.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des plus jeunes ». On écrit « quant » avec un t.'),
    QQ('h6-ave-308', 3, T, 'Ce sentier ne se parcourt', 'qu\'en', 'été, à cause de la neige.', 'On peut dire « il ne se parcourt que en été » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ave-309', 3, T, 'Les lucioles, invisibles le jour, s\'allument une à une', 'quand', 'la nuit tombe sur le campement.', 'On peut dire « lorsque la nuit tombe » : c\'est le moment où les lucioles brillent. On écrit « quand ».'),
    QQ('h6-ave-310', 3, T, 'Demande au guide', 'quand', 'nous traverserons le col.', 'On demande le moment : « demande à quel moment nous traverserons ». On écrit « quand ».'),

    // Palier 4 : pièges
    QQ('h6-ave-401', 4, T, 'Quand le soleil se lève, je pars ;', 'quant', 'au retour, il se fera en pirogue.', 'Le premier « quand » veut dire « lorsque ». Ici, le mot est suivi de « au » : « pour ce qui est du retour ». C\'est « quant ».'),
    PT('h6-ave-402', 4, T, 'Mieux vaut monter la tente', 'plus tôt', ', avant que la nuit tombe.', 'Attention à « mieux vaut » ! On peut dire « monter la tente plus tard » : on parle du moment, donc « plus tôt ».'),
    PT('h6-ave-403', 4, T, 'Ce n\'est pas une simple grotte, c\'est', 'plutôt', 'un immense palais de pierre !', 'Cela veut dire « plus exactement » : « c\'est plus tard un palais » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    QQ('h6-ave-404', 4, T, 'Ces petits singes curieux ne descendent des arbres', 'qu\'en', 'bande, jamais seuls.', 'On peut dire « ils ne descendent que en bande » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ave-405', 4, T, 'Le guide, qui connaît la montagne par cœur, sait toujours', 'quand', 'l\'orage va éclater.', 'On peut dire « il sait à quel moment l\'orage va éclater » : le mot parle du moment, donc « quand ».'),
    PT('h6-ave-406', 4, T, 'Plutôt que de marcher sous la pluie, nous partirons demain une heure', 'plus tôt', '.', '« Plutôt que » veut dire « au lieu de ». Mais ici, on peut dire « une heure plus tard » : c\'est le moment, donc « plus tôt ».'),
    QQ('h6-ave-407', 4, T, 'Les explorateurs ont trouvé la statue ; la carte,', 'quant', 'à elle, reste introuvable.', 'Le mot est au milieu de la phrase, mais il est suivi de « à » : « pour ce qui est de la carte ». On écrit « quant ».'),
    PT('h6-ave-408', 4, T, 'La traversée du désert, que tout le monde croyait si dure, s\'est', 'plutôt', 'bien passée.', 'Cela veut dire « assez bien » : « plus tard bien passée » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    PT('h6-ave-409', 4, T, 'Le ferry ne part plus à midi : il part', 'plus tôt', ', à dix heures.', 'Dix heures, c\'est avant midi : on parle de l\'heure, et on pourrait dire « plus tard ». On écrit « plus tôt ».'),
    QQ('h6-ave-410', 4, T, 'Mon frère ne parle', 'qu\'en', 'chuchotant quand il observe les animaux.', 'On peut dire « il ne parle que en chuchotant » : c\'est « que » + « en ». Plus loin, « quand » veut dire « lorsque ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-ave-101', 1, T, 'Le guide vérifie les cordes', 'tous', 'les soirs au campement.', '« Les soirs » est un nom masculin pluriel, avec « les » devant : on écrit « tous les soirs ».'),
    TT('h7-ave-102', 1, T, '', 'Tous', 'les explorateurs du groupe portent un chapeau.', '« Les explorateurs » est un nom masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-ave-103', 1, T, 'Le capitaine connaît', 'tous', 'les rochers cachés de la rivière.', 'Devant « les rochers », un nom masculin pluriel, on écrit « tous » avec un s.'),
    TT('h7-ave-104', 1, T, 'Il a plu', 'tout', 'le matin sur la jungle.', '« Le matin » est un nom masculin singulier, avec « le » devant : on écrit « tout », sans s.'),
    TT('h7-ave-105', 1, T, 'Nous avons exploré', 'tout', 'le labyrinthe de la grotte.', '« Le labyrinthe » est masculin singulier : on écrit « tout le labyrinthe », sans s et sans e.'),
    TT('h7-ave-106', 1, T, 'Le singe a mangé', 'tout', 'le régime de bananes !', 'Devant « le régime », un nom masculin singulier, on écrit « tout », sans s.'),
    TT('h7-ave-107', 1, T, 'Les héros de Deux ans de vacances explorent', 'toute', 'l\'île.', '« L\'île » est un nom féminin singulier : on écrit « toute l\'île », avec un e.'),
    TT('h7-ave-108', 1, T, '', 'Toute', 'la colonie de marmottes siffle quand nous passons.', '« La colonie » est féminin singulier, avec « la » devant : on écrit « toute », avec un e.'),
    TT('h7-ave-109', 1, T, 'Nina a gardé', 'toutes', 'les plumes trouvées le long du sentier.', '« Les plumes » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-ave-110', 1, T, 'Sur la carte, Lucas a colorié', 'toutes', 'les montagnes en marron.', '« Les montagnes » est féminin pluriel : on écrit « toutes les montagnes », avec -es.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-ave-201', 2, T, 'L\'exploratrice écrit dans son journal', 'qu\'elle', 'a vu un jaguar.', 'On peut dire « elle écrit qu\'il a vu un jaguar » : ça marche, c\'est donc « que » + « elle », « qu\'elle ».'),
    QE('h7-ave-202', 2, T, 'Ma sœur grimpe si vite', 'qu\'elle', 'arrive toujours la première au sommet.', 'On peut dire « si vite qu\'il arrive » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ave-203', 2, T, 'Maman nous promet', 'qu\'elle', 'nous emmènera camper au bord du lac.', 'On peut remplacer par « qu\'il nous emmènera » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ave-204', 2, T, '', 'Quelle', 'vue magnifique depuis le sommet !', 'On s\'exclame sur « vue », un nom féminin singulier, et « qu\'il vue » n\'a pas de sens : on écrit « quelle ».'),
    QE('h7-ave-205', 2, T, 'Par', 'quelle', 'route arrive-t-on au village des pêcheurs ?', '« Route » est un nom féminin singulier, et « qu\'il route » ne veut rien dire : on écrit « quelle ».'),
    QE('h7-ave-206', 2, T, 'Je me demande', 'quelle', 'distance il nous reste à parcourir.', 'Le mot va avec « distance », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-ave-207', 2, T, '', 'Quel', 'étroit chemin mène à la cascade cachée ?', 'Un adjectif s\'intercale, mais le mot va avec « chemin », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-ave-208', 2, T, 'Tu sais', 'quel', 'animal a laissé ces empreintes ?', '« Animal » est un nom masculin singulier, et « qu\'il animal » n\'a pas de sens : on écrit « quel ».'),
    QE('h7-ave-209', 2, T, '', 'Quelles', 'provisions emportons-nous pour la randonnée ?', '« Provisions » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-ave-210', 2, T, 'Regarde', 'quelles', 'jolies fleurs poussent au bord du sentier !', 'On s\'exclame sur « fleurs », un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-ave-301', 3, T, 'Le vent a dispersé', 'toutes', 'ces graines légères que nous avions ramassées.', 'Ici, « ces » remplace « les », mais « graines » reste un nom féminin pluriel : on écrit « toutes », avec -es.'),
    TT('h7-ave-302', 3, T, 'Le radeau a dérivé', 'toute', 'cette nuit-là sur le fleuve endormi.', '« Cette nuit » est un nom féminin singulier : on écrit « toute », avec un e.'),
    TT('h7-ave-303', 3, T, 'À dos de dromadaire, mon oncle a traversé', 'tout', 'son désert natal.', '« Son désert » est masculin singulier : avec « son » au lieu de « le », c\'est toujours « tout », sans s.'),
    TT('h7-ave-304', 3, T, 'Pour le feu, les enfants ont rapporté', 'tous', 'leurs fagots de bois sec.', '« Leurs fagots » est un nom masculin pluriel : on écrit « tous », avec un s.'),
    TT('h7-ave-305', 3, T, 'Au coin du feu, grand-mère nous a raconté', 'toute', 'l\'histoire du trésor englouti.', 'L\'apostrophe cache le genre : on dit « une histoire », c\'est féminin singulier. On écrit « toute », avec un e.'),
    QE('h7-ave-306', 3, T, 'Elsa serre la sangle de sa lampe frontale de peur', 'qu\'elle', 'ne glisse dans le ravin.', 'On peut dire « de peur qu\'il ne glisse » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ave-307', 3, T, '', 'Quelle', 'aventure, cette nuit dans la cabane perchée !', 'On s\'exclame sur « aventure », un nom féminin singulier : on écrit « quelle », avec -le.'),
    QE('h7-ave-308', 3, T, 'Sais-tu dans', 'quel', 'massif lointain s\'élève la plus haute montagne du monde ?', '« Massif » est un nom masculin singulier, et « qu\'il massif » n\'a pas de sens : on écrit « quel ».'),
    QE('h7-ave-309', 3, T, 'Le guide nous montre', 'quelles', 'baies on peut manger dans la forêt.', '« Baies » est un nom féminin pluriel : on écrit « quelles », avec -les et un s.'),
    QE('h7-ave-310', 3, T, 'Dans sa dernière lettre, ma tante, partie depuis trois mois, raconte', 'qu\'elle', 'a traversé l\'Atlantique en voilier.', 'Le mot est loin de « ma tante », mais on peut dire « il raconte qu\'il a traversé » : c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-ave-401', 4, T, 'Julie, qui adore les grottes, est certaine', 'qu\'elle', 'trouvera la sortie la première.', 'Le mot est loin de « Julie », mais on peut dire « certaine qu\'il trouvera » : c\'est « que » + « elle ».'),
    TT('h7-ave-402', 4, T, 'Tous les soirs, nous admirons', 'toutes', 'les étoiles filantes au-dessus du camp.', '« Tous les soirs » est masculin pluriel. Mais « les étoiles » est féminin pluriel : on écrit « toutes ».'),
    TT('h7-ave-403', 4, T, 'Nos sacs sont prêts : le guide les a', 'tous', 'vérifiés avant le départ.', 'Piège : aucun nom ne suit. Le mot reprend « les », c\'est-à-dire « nos sacs », masculin pluriel : on écrit « tous ».'),
    TT('h7-ave-404', 4, T, 'Les marmottons, encore', 'tout', 'petits, jouent devant leur terrier.', 'Piège : ici, le mot veut dire « très » et va avec l\'adjectif « petits ». Devant un adjectif masculin, il ne s\'accorde pas : « tout ».'),
    TT('h7-ave-405', 4, T, 'Les explorateurs ont fouillé', 'toute', 'leur tente pour retrouver la boussole.', 'Attention : « les explorateurs » est pluriel, mais le mot va avec « leur tente », féminin singulier. C\'est « toute ».'),
    QE('h7-ave-406', 4, T, 'De', 'quelle', 'couleur est le drapeau planté au sommet ?', 'Attention : « le drapeau » est masculin, mais le mot va avec « couleur », un nom féminin. On écrit « quelle ».'),
    QE('h7-ave-407', 4, T, 'Elle sait', 'quel', 'sentier il faut prendre pour rejoindre le camp.', 'La phrase commence par « elle », mais le mot va avec « sentier », masculin singulier. C\'est « quel ».'),
    QE('h7-ave-408', 4, T, 'Je ne sais plus dans', 'quelles', 'grottes nous avons vu des chauves-souris.', '« Grottes » est un nom féminin pluriel, et « qu\'il grottes » n\'a pas de sens : on écrit « quelles ».'),
    QE('h7-ave-409', 4, T, 'Cette carte est si vieille', 'qu\'elle', 'se déchire quand on la plie.', 'On peut dire « si vieux qu\'il se déchire » : le test marche, c\'est « que » + « elle », donc « qu\'elle ».'),
    TT('h7-ave-410', 4, T, 'Le chef de l\'expédition a réuni', 'tous', 'ces jeunes aventuriers autour du feu.', '« Ces » remplace « les », mais « aventuriers » reste masculin pluriel : on écrit « tous ».')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-ave-101', 1, T, 'Dans le désert, il pleut très', 'peu', '.', 'Cela veut dire « pas beaucoup » : « il pleut très pouvait » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-ave-102', 1, T, 'Ajoute un', 'peu', 'de sel dans la soupe du campement.', '« Un peu de sel » veut dire « pas beaucoup de sel » : « un pouvait de sel » n\'a pas de sens. C\'est « peu ».'),
    PP('h8-ave-103', 1, T, 'Ce sentier est', 'peu', 'connu des touristes.', 'Cela veut dire « pas beaucoup connu » : « ce sentier est pouvait connu » ne veut rien dire. On écrit « peu ».'),
    PP('h8-ave-104', 1, T, 'Repose-toi un', 'peu', 'avant de grimper la dernière pente.', '« Repose-toi un peu » veut dire « un petit moment ». Ce n\'est pas le verbe pouvoir : c\'est « peu ».'),
    PP('h8-ave-105', 1, T, 'Avec cette corde, on', 'peut', 'descendre au fond du ravin.', 'On peut dire « on pouvait descendre » : c\'est le verbe pouvoir avec « on », donc « peut ».'),
    PP('h8-ave-106', 1, T, 'Un chameau', 'peut', 'marcher plusieurs jours sans boire.', 'On peut dire « un chameau pouvait marcher » : c\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-ave-107', 1, T, 'La famille du Robinson suisse', 'peut', 'dormir dans un arbre.', 'On peut dire « la famille pouvait dormir » : c\'est le verbe pouvoir avec « elle », donc « peut ».'),
    PP('h8-ave-108', 1, T, 'Tu', 'peux', 'tenir la lampe pendant que je lis la carte ?', 'On peut dire « tu pouvais tenir la lampe » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-ave-109', 1, T, 'Je', 'peux', 'reconnaître le chant de ce toucan entre mille.', 'On peut dire « je pouvais reconnaître » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ave-110', 1, T, 'Si tu veux, tu', 'peux', 'dormir dans le hamac ce soir.', 'On peut dire « tu pouvais dormir dans le hamac » : c\'est le verbe pouvoir. Avec « tu », c\'est « peux ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-ave-201', 2, T, 'Cette grotte est très étroite : on', 'n\'y', 'entre qu\'à quatre pattes.', 'On peut dire « on n\'entre là qu\'à quatre pattes » : « y » veut dire « dans la grotte ». C\'est « n\'y ».'),
    NY('h8-ave-202', 2, T, 'L\'île est très loin, et personne', 'n\'y', 'habite.', 'On peut dire « personne n\'habite là » : « y » veut dire « sur l\'île ». C\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ave-203', 2, T, 'Il', 'n\'y', 'a plus de pain dans le sac : il faut rentrer au camp.', 'C\'est l\'expression « il y a » avec « ne… plus » : « il n\'y a plus de pain ». On écrit « n\'y ».'),
    NY('h8-ave-204', 2, T, 'Ce sommet est si haut que les arbres', 'n\'y', 'poussent pas.', 'On peut dire « les arbres ne poussent pas là » : « y » veut dire « sur le sommet ». C\'est « n\'y ».'),
    NY('h8-ave-205', 2, T, 'La carte est floue, mais je', 'n\'y', 'renonce pas : je trouverai le trésor !', 'On peut dire « je ne renonce pas à cela » : « y » veut dire « à cela ». C\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ave-206', 2, T, 'Le désert n\'a', 'ni', 'rivières ni lacs.', 'Deux choses sont refusées : pas de rivières et pas de lacs. Le mot les relie, on écrit « ni ».'),
    NY('h8-ave-207', 2, T, 'Le petit lézard ne bouge', 'ni', 'la tête ni la queue.', 'On refuse deux choses à la suite : ni la tête, ni la queue. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-ave-208', 2, T, 'Nous n\'avons emporté', 'ni', 'parapluie ni bottes, mais il fait beau.', 'Deux choses manquent : le parapluie et les bottes. Le mot les relie, on écrit « ni ».'),
    NY('h8-ave-209', 2, T, 'Ce chemin n\'est', 'ni', 'long ni difficile.', 'On refuse deux idées : long et difficile. On ne peut pas ajouter « là » : on écrit « ni ».'),
    NY('h8-ave-210', 2, T, 'Lou ne veut', 'ni', 'rentrer ni dormir : elle veut voir les lucioles.', 'Lou refuse deux choses : rentrer et dormir. Le mot les relie, c\'est « ni ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-ave-301', 3, T, 'Grâce à sa toile renforcée, notre tente', 'peut', 'résister à des rafales violentes.', 'Le sujet arrive après un complément : on peut dire « notre tente pouvait résister ». C\'est le verbe pouvoir, donc « peut ».'),
    PP('h8-ave-302', 3, T, 'Les voyageurs qui s\'aventurent dans cette vallée reculée croisent', 'peu', 'de villages.', 'Cela veut dire « pas beaucoup de villages » : « croisent pouvait de villages » n\'a pas de sens. On écrit « peu ».'),
    PP('h8-ave-303', 3, T, 'Toi qui as le pied sûr, tu', 'peux', 'traverser la passerelle en premier.', '« Toi qui as… » s\'intercale, mais le sujet est « tu » : on peut dire « tu pouvais traverser ». Avec « tu », c\'est « peux ».'),
    PP('h8-ave-304', 3, T, 'Si tu prends les gamelles et la lampe, moi, je', 'peux', 'porter la tente.', 'Le « tu » du début ne compte pas : le sujet est « je ». On peut dire « je pouvais porter » : avec « je », on écrit « peux ».'),
    PP('h8-ave-305', 3, T, 'Menée par deux rameurs habiles, une pirogue', 'peut', 'remonter ce fleuve en trois jours.', 'On peut dire « une pirogue pouvait remonter ce fleuve » : c\'est le verbe pouvoir, donc « peut ».'),
    NY('h8-ave-306', 3, T, 'On nous a parlé d\'un yéti dans ces montagnes, mais nous', 'n\'y', 'croyons pas vraiment.', 'On peut dire « nous ne croyons pas à cela » : « y » veut dire « à cette histoire ». C\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ave-307', 3, T, 'Sur cette île, il n\'y a', 'ni', 'route, ni voiture, ni magasin.', 'Trois choses sont refusées : route, voiture et magasin. Le mot les relie, c\'est « ni ». Avant, « il n\'y a » contient « n\'y ».'),
    NY('h8-ave-308', 3, T, 'Ce passage est trop étroit : nous', 'n\'y', 'passerons pas avec nos gros sacs.', 'On peut dire « nous ne passerons pas là » : « y » veut dire « par ce passage ». C\'est « n\'y ».'),
    NY('h8-ave-309', 3, T, 'Habitué au désert, le dromadaire ne craint', 'ni', 'la chaleur écrasante ni les tempêtes de sable.', 'On refuse deux choses : la chaleur et les tempêtes. On ne peut pas ajouter « là » : on écrit « ni ».'),
    NY('h8-ave-310', 3, T, 'Les cerfs aiment la clairière, mais ils', 'n\'y', 'viennent qu\'à l\'aube.', 'On peut dire « ils ne viennent là qu\'à l\'aube » : « y » veut dire « dans la clairière ». C\'est « n\'y ».'),

    // Palier 4 : pièges
    PP('h8-ave-401', 4, T, 'Le trésor est', 'peut', '-être caché sous ce grand arbre.', '« Peut-être » s\'écrit avec un t : on pourrait dire « cela pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-ave-402', 4, T, 'Peu de randonneurs savent que ce lac', 'peut', 'geler entièrement en hiver.', '« Peu de randonneurs » veut dire « pas beaucoup ». Ici, on dit « ce lac pouvait geler » : c\'est « peut ».'),
    PP('h8-ave-403', 4, T, '', 'Peux', '-tu me passer la boussole, s\'il te plaît ?', 'On peut dire « pouvais-tu me passer la boussole ? » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-ave-404', 4, T, 'Je crois que mon frère', 'peut', 'nager jusqu\'à l\'île : il est très fort.', 'Attention : « je » est au début, mais le sujet est « mon frère ». On dit « il pouvait nager » : c\'est « peut ».'),
    PP('h8-ave-405', 4, T, 'Le guide parle', 'peu', ', mais il connaît chaque sentier.', 'Cela veut dire « il ne parle pas beaucoup » : « il parle pouvait » n\'a pas de sens. On écrit « peu ».'),
    NY('h8-ave-406', 4, T, 'Ni le vent ni la pluie ne nous arrêtent : nous', 'n\'y', 'faisons pas attention.', '« Ni… ni » refuse deux choses. Ici, on peut dire « nous ne faisons pas attention à cela » : c\'est « n\'y ».'),
    NY('h8-ave-407', 4, T, 'Notre cabane n\'a', 'ni', 'électricité ni téléphone, et il n\'y a pas de télévision.', 'Deux choses sont refusées : l\'électricité et le téléphone. Plus loin, « il n\'y a » contient « n\'y ».'),
    NY('h8-ave-408', 4, T, 'Ce sommet, couvert de neige toute l\'année, est si haut que personne', 'n\'y', 'est monté.', 'Le mot est loin de « sommet », mais on peut dire « personne n\'est monté là ». C\'est « ne » + « y ».'),
    NY('h8-ave-409', 4, T, 'Ce raccourci n\'est', 'ni', 'plus court ni plus facile que le sentier.', 'On refuse deux idées : plus court et plus facile. On ne peut pas ajouter « là » : on écrit « ni ».'),
    NY('h8-ave-410', 4, T, 'L\'île aux perroquets ? Mes parents', 'n\'y', 'sont jamais allés, mais ils en rêvent.', 'On peut dire « ils ne sont jamais allés là » : « y » veut dire « sur l\'île ». C\'est « ne » + « y », donc « n\'y ».')
  ]);
})();
