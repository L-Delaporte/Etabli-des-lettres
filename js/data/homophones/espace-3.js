/** Thème espace : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'espace';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QU = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-esp-101', 1, T, 'Les astronautes ne sortent jamais', 'sans', 'leur combinaison spatiale.', '« sans » est le contraire de « avec » : on pourrait dire « avec leur combinaison ». On écrit donc « sans ».'),
    SS('h9-esp-102', 1, T, 'Par une nuit', 'sans', 'nuages, on voit très bien la Voie lactée.', 'Une nuit sans nuages, c\'est le contraire d\'une nuit avec des nuages. Ce n\'est pas un verbe : c\'est « sans ».'),
    SS('h9-esp-103', 1, T, 'Le satellite tourne autour de la Terre', 'sans', 'faire le moindre bruit.', 'On peut dire le contraire : « avec du bruit ». Le mot n\'est ni un verbe ni un nombre : on écrit « sans ».'),
    SS('h9-esp-104', 1, T, 'Quand la comète', 's\'en', 'va, elle laisse une traînée de poussière.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit donc « s\'en ».'),
    SS('h9-esp-105', 1, T, 'La sonde a trouvé de la glace et les savants', 's\'en', 'réjouissent.', 'Avec « je », on dirait « je m\'en réjouis » : c\'est le verbe « s\'en réjouir ». On écrit « s\'en ».'),
    SS('h9-esp-106', 1, T, 'Ma sœur a vu une aurore boréale et elle', 's\'en', 'souvient encore.', 'Avec « je », on dirait « je m\'en souviens » : c\'est le verbe « se souvenir ». On écrit donc « s\'en ».'),
    SS('h9-esp-107', 1, T, 'Au décollage, l\'astronaute', 'sent', 'la fusée vibrer sous son siège.', 'On peut dire « l\'astronaute sentait la fusée vibrer » : c\'est le verbe sentir. On écrit donc « sent ».'),
    SS('h9-esp-108', 1, T, 'Dans la capsule, le pilote', 'sent', 'son corps devenir léger.','On peut dire « le pilote sentait son corps devenir léger » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-esp-109', 1, T, 'Notre galaxie compte plus de', 'cent', 'milliards d\'étoiles.', 'C\'est un nombre : plus de 100 milliards d\'étoiles. On écrit le nombre « cent ».'),
    SS('h9-esp-110', 1, T, 'Mon livre sur les planètes a plus de', 'cent', 'pages.', 'On compte les pages : plus de 100 pages. C\'est le nombre, on écrit donc « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-esp-201', 2, T, 'Les astronautes dorment', 'dans', 'des sacs de couchage attachés au mur.', '« dans » dit où ils dorment : à l\'intérieur des sacs. Il n\'y a pas de verbe juste après, donc pas « d\'en ».'),
    DD('h9-esp-202', 2, T, 'Si la météo le permet, la fusée décollera', 'dans', 'dix minutes exactement.', '« dans » dit dans combien de temps la fusée part. Un nom suit, pas un verbe : ce n\'est pas « d\'en », c\'est « dans ».'),
    DD('h9-esp-203', 2, T, 'Loin des lumières de la ville, on voit des milliers d\'étoiles', 'dans', 'le ciel de la montagne.', '« dans » dit où sont les étoiles : dans le ciel. Le mot suivant est un nom, pas un verbe : on écrit « dans ».'),
    DD('h9-esp-204', 2, T, 'Lancé il y a des années, le télescope spatial flotte', 'dans', 'le vide, loin de la Terre.', '« dans » indique le lieu où flotte le télescope : dans le vide. Aucun verbe ne suit : ce n\'est pas « d\'en », c\'est « dans ».'),
    DD('h9-esp-205', 2, T, 'Léo adore les photos de nébuleuses et rêve', 'd\'en', 'prendre une lui-même.', 'On peut dire « rêve de prendre une de ces photos » : « d\'en » = « de » + « en », devant le verbe « prendre ».'),
    DD('h9-esp-206', 2, T, 'Les météorites sont rares : il est difficile', 'd\'en', 'trouver une.', 'On peut dire « difficile de trouver une de ces pierres » : c\'est « de » + « en », suivi du verbe « trouver ».'),
    DD('h9-esp-207', 2, T, 'Mars a deux petites lunes, mais il est impossible', 'd\'en', 'voir une à l\'œil nu.', 'On peut dire « impossible de voir une de ces lunes » : « d\'en » = « de » + « en », devant le verbe « voir ».'),
    DD('h9-esp-208', 2, T, 'Ces cartes du ciel sont si belles que j\'ai envie', 'd\'en', 'accrocher une dans ma chambre.', 'On peut dire « envie d\'accrocher une de ces cartes » : c\'est « de » + « en », devant le verbe « accrocher ».'),
    DD('h9-esp-209', 2, T, 'Le sommet de cette montagne lunaire a la forme d\'une', 'dent', 'pointue.', '« une dent » est un nom : le sommet ressemble à une dent. Ce n\'est ni un lieu ni « de » + « en ».'),
    DD('h9-esp-210', 2, T, 'Dans la station, l\'astronaute brosse chaque', 'dent', 'avec un dentifrice qu\'elle avale.', 'On parle des dents de l\'astronaute : « chaque dent » est un nom. On écrit donc « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-esp-301', 3, T, 'Sur Mars, le petit robot explore les dunes rouges', 'sans', 'jamais recevoir d\'ordre en direct.', 'Un verbe suit, mais avec « je » on ne dirait pas « je m\'en jamais recevoir ». Le robot explore et ne reçoit pas d\'ordre : c\'est « sans ».'),
    SS('h9-esp-302', 3, T, 'Cette comète est si belle que personne ne', 's\'en', 'lasse.', 'Avec « je », on dirait « je ne m\'en lasse pas » : c\'est le verbe « se lasser » de quelque chose. On écrit « s\'en ».'),
    SS('h9-esp-303', 3, T, 'Bien attaché dans son siège, le pilote', 'sent', 'monter en lui une joie immense.', 'Un verbe suit, mais on peut dire « le pilote sentait monter une joie » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-esp-304', 3, T, 'La lumière du Soleil parcourt près de trois', 'cent', 'mille kilomètres chaque seconde.', 'C\'est un nombre : 300 000 kilomètres. Ici, « cent » ne prend pas de s, car « mille » le suit.'),
    SS('h9-esp-305', 3, T, '', 'Sans', 'atmosphère pour la protéger, la Lune est criblée de cratères.', 'Le contraire serait « avec une atmosphère » : ce n\'est ni un verbe ni un nombre. On écrit « sans », ici en début de phrase.'),
    DD('h9-esp-306', 3, T, 'C\'est', 'dans', 'cette vieille caisse en bois que dort le télescope de mon grand-père.', '« dans » dit où dort le télescope : à l\'intérieur de la caisse. Un nom suit, pas un verbe : c\'est « dans ».'),
    DD('h9-esp-307', 3, T, 'Partie il y a des années, la sonde atteindra les confins du système solaire', 'dans', 'plusieurs décennies.', '« dans » dit dans combien de temps la sonde arrivera : dans plusieurs dizaines d\'années. Aucun verbe ne suit : c\'est « dans ».'),
    DD('h9-esp-308', 3, T, 'Des comètes, les astronomes amateurs sont fiers', 'd\'en', 'avoir découvert plusieurs.', 'On peut dire « fiers d\'avoir découvert plusieurs comètes » : « d\'en » = « de » + « en », devant le verbe « avoir ».'),
    DD('h9-esp-309', 3, T, 'Vu de profil, le sommet de ce volcan martien se dresse comme une', 'dent', 'au-dessus de la plaine.', '« une dent » est un nom : le sommet a la forme d\'une dent. Ce n\'est ni un lieu (« dans ») ni « de » + « en ».'),
    DD('h9-esp-310', 3, T, 'Au fond des cratères polaires de la Lune, plongés', 'dans', 'une ombre éternelle, la glace ne fond jamais.', '« dans » dit où sont plongés les cratères : dans l\'ombre. Un nom suit, pas un verbe : c\'est « dans ».'),

    // Palier 4 : pièges
    SS('h9-esp-401', 4, T, 'L\'étoile filante', 's\'en', 'va sans bruit dans la nuit.', 'Avec « je », on dirait « je m\'en vais » : c\'est « s\'en ». Plus loin, « sans bruit » est le contraire de « avec ».'),
    SS('h9-esp-402', 4, T, 'Le petit robot sent le sol, puis avance', 'sans', 'se tromper de chemin.', '« sent » est déjà écrit plus tôt. Ici, on dirait le contraire : « avec une erreur ». Ce n\'est pas un verbe : « sans ».'),
    DD('h9-esp-403', 4, T, 'Ils ont vu des aurores boréales et sont contents', 'd\'en', 'avoir vu autant.', 'On peut dire « contents d\'avoir vu autant d\'aurores » : c\'est « de » + « en », devant le verbe « avoir ».'),
    DD('h9-esp-404', 4, T, 'La sonde plongera', 'dans', 'l\'atmosphère de Vénus avant d\'en mesurer la chaleur.', 'Deux sosies ! Ici, un nom suit (« l\'atmosphère ») et on dit où la sonde plonge : « dans ». Plus loin, « d\'en » est suivi du verbe « mesurer ».'),
    SS('h9-esp-405', 4, T, 'Sans ouvrir les yeux, le pilote', 'sent', 'la fusée quitter le sol.', 'La phrase commence par « sans », mais ici on peut dire « le pilote sentait la fusée » : verbe sentir, « sent ».'),
    SS('h9-esp-406', 4, T, 'Le satellite a fait', 'cent', 'tours de la Terre sans le moindre problème.', 'On compte les tours : 100 tours. C\'est le nombre « cent ». Plus loin, « sans problème » est le contraire de « avec ».'),
    DD('h9-esp-407', 4, T, 'Ce pic lunaire est si pointu que les astronomes, qui rêvent d\'en voir le sommet, le comparent à une', 'dent', 'de requin.', 'Deux sosies ! « d\'en voir » est suivi d\'un verbe. Mais ici, « une dent de requin » est un nom : on écrit « dent ».'),
    SS('h9-esp-408', 4, T, 'L\'astronaute a reçu une lampe toute neuve et, pendant la sortie, il', 's\'en', 'sert souvent.', 'Le verbe est loin du nom, mais avec « je », on dirait « je m\'en sers » : verbe « se servir », donc « s\'en ».'),
    DD('h9-esp-409', 4, T, 'Les météorites sont rares : les savants rêvent d\'en trouver', 'dans', 'les déserts glacés, où les pierres noires se voient bien.', 'Deux sosies ! « d\'en trouver » est suivi d\'un verbe. Ici, un nom suit et on dit où l\'on cherche : « dans les déserts ».'),
    DD('h9-esp-410', 4, T, 'Une fusée, c\'est compliqué : avant', 'd\'en', 'piloter une, l\'astronaute s\'entraîne des mois.', 'On peut dire « avant de piloter une fusée » : « d\'en » = « de » + « en », devant le verbe « piloter ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-esp-101', 1, T, 'J\'ai rangé', 'mes', 'cartes du ciel et mon télescope.', 'Au singulier, on dirait « ma carte » : ce sont les miennes. Devant ce nom au pluriel, on écrit « mes ».'),
    MM('h10-esp-102', 1, T, '', 'Mes', 'parents m\'emmènent à l\'observatoire samedi.', 'Au singulier, on dirait « mon père » : ce sont les miens. Devant un nom au pluriel, on écrit « mes ».'),
    MM('h10-esp-103', 1, T, 'Avec', 'mes', 'jumelles, je vois les cratères de la Lune.', 'Les jumelles sont à moi, ce sont les miennes, comme « ma lunette ». Devant ce nom au pluriel, c\'est « mes ».'),
    MM('h10-esp-104', 1, T, 'La fusée est prête,', 'mais', 'le vent est trop fort pour décoller.', 'On peut dire « la fusée est prête, pourtant le vent est trop fort » : deux idées s\'opposent, c\'est « mais ».'),
    MM('h10-esp-105', 1, T, 'Vénus est très brillante,', 'mais', 'on ne la voit jamais en pleine nuit.', 'On peut dire « pourtant on ne la voit jamais » : les deux idées s\'opposent. On écrit donc « mais ».'),
    MM('h10-esp-106', 1, T, 'Le projet du Gun-Club paraît fou,', 'mais', 'toute l\'Amérique s\'enthousiasme.', 'On peut dire « pourtant toute l\'Amérique s\'enthousiasme » : les idées s\'opposent. On écrit « mais ».'),
    MM('h10-esp-107', 1, T, 'L\'astronaute', 'met', 'ses gants avant de sortir de la station.', 'On peut dire « l\'astronaute mettait ses gants » : c\'est le verbe mettre avec « il », donc « met ».'),
    MM('h10-esp-108', 1, T, 'Papa', 'met', 'le télescope sur le balcon pour observer Saturne.', 'On peut dire « Papa mettait le télescope » : c\'est le verbe mettre. Avec « il », on écrit « met ».'),
    MM('h10-esp-109', 1, T, 'Je', 'mets', 'mon bonnet avant d\'aller voir les étoiles.', 'On peut dire « je mettais mon bonnet » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-esp-110', 1, T, 'Tu', 'mets', 'la maquette de la fusée sur ton bureau ?', 'On peut dire « tu mettais la maquette » : c\'est le verbe mettre. Avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-esp-201', 2, T, 'La Lune est bien plus', 'près', 'de nous que le Soleil.', 'La Lune est proche, pas préparée : on ne peut pas dire « prête de nous ». C\'est « près de », qui ne change pas.'),
    PR('h10-esp-202', 2, T, 'Mercure, la plus petite planète, tourne très', 'près', 'du Soleil.', 'Mercure n\'est pas préparée, elle n\'est pas loin du Soleil : c\'est « près de ». On ne pourrait pas dire « prête du Soleil ».'),
    PR('h10-esp-203', 2, T, 'Pour mieux voir, nous avons installé notre télescope tout', 'près', 'de la fenêtre ouverte.', 'Le télescope est à côté de la fenêtre, pas loin : c\'est « près de ». Le mot ne change jamais.'),
    PR('h10-esp-204', 2, T, 'Après une dernière vérification des moteurs, le pilote est', 'prêt', 'à décoller.', 'Au féminin, on dirait « la pilote est prête » : il est préparé. C\'est « prêt à », au masculin singulier.'),
    PR('h10-esp-205', 2, T, 'Après des mois d\'entraînement, l\'astronaute Sarah est', 'prête', 'pour sa mission.', 'Sarah est préparée : c\'est « prêt », qui s\'accorde. Sarah est une fille, on écrit donc « prête ».'),
    PR('h10-esp-206', 2, T, 'Dans la salle de contrôle, les ingénieurs sont', 'prêts', 'à lancer la fusée.', 'Ce sont les ingénieurs qui sont préparés, pas la salle : « prêt à ». Ils sont plusieurs, on écrit donc « prêts ».'),
    PR('h10-esp-207', 2, T, 'Ma sœur est', 'prête', 'à passer la nuit à compter les étoiles.', 'Ma sœur est préparée : c\'est « prêt à », accordé au féminin. On écrit donc « prête ».'),
    PR('h10-esp-208', 2, T, 'Vérifié pièce par pièce, le satellite est', 'prêt', 'à partir : il sera lancé demain.', 'Le satellite est préparé : c\'est « prêt à ». Un seul satellite, au masculin : on écrit « prêt ».'),
    PR('h10-esp-209', 2, T, 'Tous les élèves sont', 'prêts', 'pour la visite du planétarium.', 'Les élèves sont préparés : c\'est « prêt ». Ils sont plusieurs, on écrit donc « prêts ».'),
    PR('h10-esp-210', 2, T, 'Ce soir, Jupiter brille tout', 'près', 'de la Lune.', 'Jupiter n\'est pas préparée, elle semble proche de la Lune : c\'est « près de », qui ne change jamais.'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-esp-301', 3, T, 'J\'ai prêté à Lina', 'mes', 'deux vieilles cartes du ciel.', 'Deux mots se glissent avant le nom « cartes ». Au singulier, on dirait « ma vieille carte » : ce sont les miennes, donc « mes ».'),
    MM('h10-esp-302', 3, T, 'Les anneaux de Saturne paraissent solides,', 'mais', 'ils sont faits de milliards de blocs de glace.', 'On peut dire « pourtant ils sont faits de blocs de glace » : solide et morceaux séparés s\'opposent. On écrit « mais ».'),
    MM('h10-esp-303', 3, T, 'Le soir, avant de dormir, la commandante de la station', 'met', 'à jour le journal de bord.', 'Le verbe est loin du début, mais on peut dire « la commandante mettait à jour le journal » : verbe mettre, donc « met ».'),
    MM('h10-esp-304', 3, T, 'Ta carte du ciel, je la', 'mets', 'sur l\'étagère, à côté du globe.', '« la » se glisse entre « je » et le verbe. On peut dire « je la mettais sur l\'étagère » : verbe mettre avec « je », « mets ».'),
    MM('h10-esp-305', 3, T, 'Les astronautes flottent dans la station,', 'mais', 'leurs plateaux-repas, eux, restent bien attachés.', 'On peut dire « pourtant leurs plateaux restent attachés » : flotter et rester attaché s\'opposent. On écrit « mais ».'),
    PR('h10-esp-306', 3, T, 'Après deux ans d\'entraînement, les trois spationautes sont enfin', 'prêts', 'pour leur mission.', 'Les spationautes sont préparés : c\'est « prêt ». Ils sont trois, on écrit donc « prêts », avec un s.'),
    PR('h10-esp-307', 3, T, 'La lumière du Soleil met à peu', 'près', 'huit minutes pour arriver jusqu\'à nous.', '« à peu près » veut dire « environ » : rien n\'est préparé. « à peu prête » ne marche pas : on écrit « près », qui ne change jamais.'),
    PR('h10-esp-308', 3, T, 'Elle est enfin', 'prête', 'pour le grand départ, la fusée qui emporte le nouveau télescope.', 'Le nom arrive après : c\'est la fusée qui est préparée. « prêt » s\'accorde avec ce nom féminin : « prête ».'),
    PR('h10-esp-309', 3, T, 'Chargé de tous ses instruments, le robot martien semble', 'prêt', 'à explorer un nouveau cratère.', 'Avec « semble », le robot est préparé : « prêt à ». Au féminin, on dirait « prête » ; un seul robot, au masculin : « prêt ».'),
    PR('h10-esp-310', 3, T, 'Vue de', 'près', ', la surface de la Lune ressemble à un désert gris et poussiéreux.', '« de près » veut dire « en étant proche » : rien n\'est préparé. On ne dirait pas « vue de prête » : c\'est « près ».'),

    // Palier 4 : pièges
    MM('h10-esp-401', 4, T, 'Je', 'mets', 'mes lunettes, mais je ne vois pas encore Saturne.', 'Trois sosies ! Ici, on peut dire « je mettais mes lunettes » : c\'est le verbe mettre, avec « je » : « mets ».'),
    MM('h10-esp-402', 4, T, 'Je mets', 'mes', 'gants, mais il fait encore froid sous les étoiles.', 'Trois sosies ! Ici, on dirait « mon gant » : ce sont les miens. Devant ce nom au pluriel, c\'est « mes ».'),
    MM('h10-esp-403', 4, T, 'Il est tard,', 'mais', 'je mets mes bottes pour aller voir les étoiles filantes.', 'Trois sosies ! Ici, on peut dire « il est tard, pourtant je mets mes bottes » : deux idées s\'opposent, « mais ».'),
    MM('h10-esp-404', 4, T, 'Pour fêter la fin de leur mission, les astronautes ont savouré un', 'mets', 'préparé par un grand chef.', 'Piège ! « un mets » est un nom : un plat. « mettais » ne marche pas ici. Ce nom s\'écrit avec un s, même au singulier.'),
    PR('h10-esp-405', 4, T, 'Les enfants sont assis tout près du télescope : ils sont', 'prêts', 'à observer.', '« tout près » veut dire proche. Mais ici, ils sont préparés : « prêt à », au pluriel. On écrit « prêts ».'),
    PR('h10-esp-406', 4, T, 'Prête à décoller, la fusée attend tout', 'près', 'de la tour de lancement.', 'La fusée est « prête », préparée. Mais ici, elle est proche de la tour : c\'est « près de », sans accord.'),
    PR('h10-esp-407', 4, T, 'L\'équipe, composée de dix ingénieurs, est', 'prête', 'pour le lancement.', 'Piège ! Ce qui est préparé, c\'est « l\'équipe », nom féminin singulier, pas les ingénieurs. On écrit « prête », sans s.'),
    PR('h10-esp-408', 4, T, 'Vues de la Terre, ces deux étoiles brillent tout', 'près', 'l\'une de l\'autre.', 'Les étoiles ne sont pas préparées : elles sont proches l\'une de l\'autre. C\'est « près », qui ne change pas.'),
    MM('h10-esp-409', 4, T, 'Non seulement Vénus est brûlante,', 'mais', 'elle est aussi couverte de nuages acides.', 'Ici, « pourtant » marche mal : « non seulement… mais aussi » ajoute une idée. Pas de nom après, pas de verbe mettre : c\'est « mais ».'),
    PR('h10-esp-410', 4, T, 'Après vingt ans de service, le vieux satellite est', 'près', 'de retomber dans l\'atmosphère.', 'Piège ! « près de » + verbe veut dire « sur le point de ». « Prêt », lui, se construit avec « à » (prêt à partir) : ici, c\'est « près ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QU('h11-esp-101', 1, T, 'Nous voyons la Lune,', 'quoique', 'le ciel soit un peu nuageux.', 'On peut dire « bien que le ciel soit nuageux » : ça marche, on écrit donc « quoique » en un seul mot.'),
    QU('h11-esp-102', 1, T, 'La Lune brille,', 'quoique', 'sa lumière soit un reflet du Soleil.', 'On peut dire « bien que sa lumière soit un reflet » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-esp-103', 1, T, '', 'Quoique', 'la station spatiale soit loin, on la voit à l\'œil nu.', 'On peut dire « bien que la station soit loin » : ça marche, on écrit « quoique » en un seul mot.'),
    QU('h11-esp-104', 1, T, 'Le télescope est lourd,', 'quoique', 'mon père le porte facilement.', 'On peut dire « bien que mon père le porte facilement » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-esp-105', 1, T, 'Mon frère reste dehors,', 'quoique', 'la nuit soit fraîche.', 'On peut dire « bien que la nuit soit fraîche » : ça marche, on écrit donc « quoique » en un mot.'),
    QU('h11-esp-106', 1, T, '', 'Quoi que', 'tu regardes dans le télescope, note-le dans ton carnet.', 'Cela veut dire « n\'importe quelle chose que tu regardes ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-esp-107', 1, T, '', 'Quoi que', 'tu demandes à l\'astronome, elle te répond avec patience.', 'Cela veut dire « n\'importe quelle chose que tu demandes ». On ne peut pas dire « bien que » : en deux mots.'),
    QU('h11-esp-108', 1, T, 'Le robot martien obéit,', 'quoi que', 'les ingénieurs lui demandent.', 'Le robot fait n\'importe quelle chose qu\'on lui demande. « Bien que » n\'a pas de sens ici : en deux mots.'),
    QU('h11-esp-109', 1, T, 'Le guide du planétarium répond à tout,', 'quoi que', 'tu lui demandes.', 'Cela veut dire « n\'importe quelle chose que tu lui demandes ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-esp-110', 1, T, '', 'Quoi que', 'nous découvrions ce soir, nous le noterons dans le carnet.', 'Cela veut dire « n\'importe quelle chose que nous découvrions ». « Bien que » ne marche pas : en deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-esp-201', 2, T, 'Il ne reste plus que', 'quelques', 'courtes minutes avant le décollage.', 'Un adjectif se glisse, mais le nom « minutes » est au pluriel : on écrit « quelques » en un mot, avec un s.'),
    QL('h11-esp-202', 2, T, 'Cette nuit, au-dessus du lac, j\'ai aperçu', 'quelques', 'belles étoiles filantes.', 'Devant « belles étoiles », au pluriel, on écrit « quelques » en un mot : cela veut dire « un petit nombre ».'),
    QL('h11-esp-203', 2, T, 'La sonde a envoyé', 'quelques', 'nouvelles photos de la surface de Mars.', 'Devant « nouvelles photos », au pluriel, on écrit « quelques » en un mot, avec un s : un petit nombre de photos.'),
    QL('h11-esp-204', 2, T, 'La comète reviendra dans', 'quelque', 'temps.', 'Devant le nom « temps », sans « soit », on écrit en un mot. « Dans quelque temps » reste au singulier.'),
    QL('h11-esp-205', 2, T, 'Il y a peut-être de la vie', 'quelque', 'part dans l\'univers.', 'Devant le nom « part », on écrit en un mot. « Quelque part » veut dire « dans un endroit » : pas de s.'),
    QL('h11-esp-206', 2, T, '', 'Quel que', 'soit le temps, nous irons au planétarium.', 'Devant « soit », on écrit en deux mots et on accorde avec « le temps », masculin singulier : « quel que ».'),
    QL('h11-esp-207', 2, T, 'Nous observerons la Lune,', 'quel que', 'soit le nombre de nuages.', 'Devant « soit », on écrit en deux mots, accordé avec « le nombre », masculin singulier : « quel que ».'),
    QL('h11-esp-208', 2, T, '', 'Quelle que', 'soit la planète choisie, ton exposé sera passionnant.', 'Devant « soit », on écrit en deux mots, accordé avec « la planète », féminin singulier : « quelle que ».'),
    QL('h11-esp-209', 2, T, 'L\'astronaute garde le sourire,', 'quelle que', 'soit la durée de la mission.', 'Devant « soit », on écrit en deux mots, accordé avec « la durée », féminin singulier : « quelle que ».'),
    QL('h11-esp-210', 2, T, 'Mon oncle a', 'quelque', 'chose d\'étonnant à nous montrer : une météorite !', '« Quelque chose » s\'écrit en un mot devant le nom « chose », sans « soit » et sans s.'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QU('h11-esp-301', 3, T, 'Ce télescope,', 'quoique', 'très vieux, donne encore des images nettes.', 'Aucun verbe ne suit, mais on peut dire « bien que très vieux » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-esp-302', 3, T, 'Si tu remarques', 'quoi que', 'ce soit d\'étrange dans le ciel, appelle-moi.', '« quoi que ce soit » veut dire « n\'importe quelle chose ». « bien que ce soit » n\'a pas de sens ici : en deux mots.'),
    QU('h11-esp-303', 3, T, 'Les étoiles semblent immobiles,', 'quoique', 'toutes se déplacent à grande vitesse dans la galaxie.', 'On peut dire « bien que toutes se déplacent » : ça marche, même si le sujet « toutes » surprend. On écrit « quoique » en un mot.'),
    QU('h11-esp-304', 3, T, 'L\'équipage reste prêt,', 'quoi que', 'la mission lui réserve.', 'Cela veut dire « n\'importe quelle chose que la mission lui réserve ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-esp-305', 3, T, 'La sonde a poursuivi sa route,', 'quoique', 'l\'un de ses panneaux solaires ne se soit jamais déplié.', 'On peut dire « bien que l\'un de ses panneaux ne se soit jamais déplié » : ça marche, c\'est « quoique » en un mot.'),
    QL('h11-esp-306', 3, T, 'Seules', 'quelques', 'très rares comètes deviennent visibles en plein jour.', 'Deux mots se glissent avant le nom « comètes », au pluriel. Il n\'y a pas de « soit » : on écrit « quelques » en un mot.'),
    QL('h11-esp-307', 3, T, '', 'Quel que', 'soit l\'astre observé, il faut noter l\'heure et la date.', 'Devant « soit », en deux mots. « l\' » cache le genre : on dit « un astre », masculin singulier, donc « quel que ».'),
    QL('h11-esp-308', 3, T, 'Nous irons voir l\'éclipse,', 'quelle que', 'puisse être la météo ce jour-là.', 'Ici, « puisse être » remplace « soit » : c\'est encore le verbe être. En deux mots, accordé avec « la météo » : « quelle que ».'),
    QL('h11-esp-309', 3, T, 'Une étoile filante est, en', 'quelque', 'sorte, une poussière qui brûle dans l\'air.', '« en quelque sorte » veut dire « d\'une certaine façon ». Devant le nom « sorte », sans « soit » : en un mot, sans s.'),
    QL('h11-esp-310', 3, T, 'Pendant ces', 'quelques', 'secondes de silence, toute la salle de contrôle retient son souffle.', 'Après « ces », le mot est devant le nom « secondes », au pluriel : on écrit « quelques » en un mot, avec un s.'),

    // Palier 4 : pièges
    QL('h11-esp-401', 4, T, 'Quoique la nuit soit froide, nous resterons dehors', 'quel que', 'soit le vent.', 'Devant « soit », on écrit en deux mots, accordé avec « le vent », masculin singulier : « quel que ».'),
    QL('h11-esp-402', 4, T, '', 'Quelques', 'étoiles brillent, quoique le ciel soit voilé.', 'Devant le nom « étoiles », au pluriel, on écrit « quelques » en un mot. « Soit » arrive plus loin, après « quoique ».'),
    QU('h11-esp-403', 4, T, 'Quelle que soit la saison, on voit des étoiles,', 'quoique', 'les nuits d\'été soient plus courtes.', 'On peut dire « bien que les nuits d\'été soient plus courtes » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-esp-404', 4, T, '', 'Quoi que', 'te racontent les astronomes du club, note-le dans ton carnet.', 'Cela veut dire « n\'importe quelle chose que te racontent les astronomes ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-esp-405', 4, T, '', 'Quoique', 'le vent fasse rage, la fusée décolle à l\'heure prévue.', 'Piège : « fasse » rappelle « quoi que tu fasses ». Mais « bien que le vent fasse rage » marche : c\'est « quoique » en un mot.'),
    QL('h11-esp-406', 4, T, 'Mon cousin observe le ciel chaque nuit,', 'quelle que', 'soit l\'heure.', 'Devant « soit », on écrit en deux mots, accordé avec « l\'heure », un nom féminin singulier : « quelle que ».'),
    QL('h11-esp-407', 4, T, 'Les astronautes ont dû patienter', 'quelque', 'temps, puis quelques jours encore, avant de sortir.', 'Deux formes ! « temps » est ici au singulier (une durée) : « quelque temps », sans s. Plus loin, « jours » au pluriel donne « quelques ».'),
    QU('h11-esp-408', 4, T, 'La face cachée de la Lune reçoit autant de soleil que l\'autre,', 'quoi que', 'puisse laisser croire son nom.', 'Cela veut dire « peu importe ce que son nom laisse croire ». « bien que puisse laisser croire » n\'a pas de sens : en deux mots.'),
    QL('h11-esp-409', 4, T, '', 'Quelle que', 'soit son orbite, un satellite doit être suivi depuis le sol.', 'Piège ! « son » fait croire à un nom masculin, mais on dit « une orbite » : féminin singulier, donc « quelle que ».'),
    QL('h11-esp-410', 4, T, '', 'Quelle que', 'soit l\'étoile que tu choisis, elle est très loin de nous.', 'Devant « soit », en deux mots, accordé avec « l\'étoile », un nom féminin singulier : « quelle que ».')
  ]);

  // Terre 12 : toutes les cartes, en saisie dès le palier 1
  const ZA = LettresBank.maker('homo-12', 'a-a'), ZE = LettresBank.maker('homo-12', 'et-est');
  const ZS = LettresBank.maker('homo-12', 'son-sont'), ZO = LettresBank.maker('homo-12', 'on-ont');
  const ZU = LettresBank.maker('homo-12', 'ou-ou'), ZC = LettresBank.maker('homo-12', 'ce-se');
  const ZL = LettresBank.maker('homo-12', 'la-la'), ZR = LettresBank.maker('homo-12', 'leur-leurs');
  const ZK = LettresBank.maker('homo-12', 'ces-ses'), ZT = LettresBank.maker('homo-12', 'cest-sest');
  const ZP = LettresBank.maker('homo-12', 'plus-tot'), ZQ = LettresBank.maker('homo-12', 'quand-quant');
  const ZX = LettresBank.maker('homo-12', 'tout-tous'), ZY = LettresBank.maker('homo-12', 'quel-quelle');
  const ZV = LettresBank.maker('homo-12', 'peu-peut'), ZN = LettresBank.maker('homo-12', 'ni-ny');
  const ZM = LettresBank.maker('homo-12', 'sans-sen'), ZD = LettresBank.maker('homo-12', 'dans-den');
  const ZB = LettresBank.maker('homo-12', 'mes-mais'), ZG = LettresBank.maker('homo-12', 'pres-pret');
  const ZW = LettresBank.maker('homo-12', 'quoique'), ZH = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1
    ZA('h12-esp-101', 1, T, 'La navette', 'a', 'atterri sur une longue piste.', 'On peut dire « la navette avait atterri » : c\'est le verbe avoir. On écrit donc « a », sans accent.'),
    ZE('h12-esp-102', 1, T, 'La planète du Petit Prince', 'est', 'minuscule.', 'On peut dire « sa planète était minuscule » : c\'est le verbe être. On écrit donc « est ».'),
    ZS('h12-esp-103', 1, T, 'Les étoiles', 'sont', 'plus nombreuses loin des villes.', 'On peut dire « les étoiles étaient plus nombreuses » : c\'est le verbe être. On écrit donc « sont ».'),
    ZO('h12-esp-104', 1, T, 'Micromégas et son ami de Saturne', 'ont', 'découvert la Terre.', 'On peut dire « Micromégas et son ami avaient découvert la Terre » : c\'est le verbe avoir. On écrit « ont ».'),
    ZU('h12-esp-105', 1, T, 'Tu préfères observer la Lune', 'ou', 'les étoiles ?', 'On peut dire « la Lune ou bien les étoiles » : c\'est un choix. On écrit « ou », sans accent.'),
    ZC('h12-esp-106', 1, T, 'Le chat de l\'observatoire', 'se', 'cache sous le télescope.', 'Avec « je », on dirait « je me cache » : c\'est le verbe « se cacher ». On écrit donc « se ».'),
    ZX('h12-esp-107', 1, T, 'Nous avons observé', 'toutes', 'les planètes visibles ce mois-ci.', 'Le mot est devant « les planètes », un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    ZG('h12-esp-108', 1, T, 'L\'observatoire est', 'près', 'du sommet de la montagne.', 'L\'observatoire n\'est pas préparé, il est proche du sommet : c\'est « près de », qui ne change jamais.'),
    ZP('h12-esp-109', 1, T, 'Demain, nous nous lèverons une heure', 'plus tôt', 'pour voir la comète.', 'On peut dire le contraire, « une heure plus tard » : on parle du temps. On écrit « plus tôt » en deux mots.'),
    ZV('h12-esp-110', 1, T, 'Ce soir, nous voyons', 'peu', 'de nuages : parfait pour observer !', 'Cela veut dire « pas beaucoup de nuages » : « nous voyons pouvait » n\'a pas de sens. On écrit « peu ».'),

    // Palier 2
    ZK('h12-esp-201', 2, T, 'L\'astronaute montre', 'ses', 'propres photos de la Terre à la classe.', 'Au singulier, on dirait « sa propre photo » : ce sont les siennes, à lui. On écrit donc « ses ».'),
    ZT('h12-esp-202', 2, T, 'La sonde', 's\'est', 'approchée de la comète.', 'Avec « je », on dirait « je me suis approché » : c\'est le verbe « s\'approcher ». On écrit « s\'est ».'),
    ZQ('h12-esp-203', 2, T, '', 'Quand', 'la nuit tombe, les étoiles apparaissent une à une.', 'On peut dire « lorsque la nuit tombe » : ça marche, cela parle du moment. On écrit « quand », avec un d.'),
    ZY('h12-esp-204', 2, T, '', 'Quelle', 'magnifique comète dans le ciel de ce soir !', 'On s\'exclame sur « comète », un nom féminin singulier. On ne peut pas dire « qu\'il comète » : c\'est « quelle ».'),
    ZN('h12-esp-205', 2, T, 'Les nuages cachent la Lune : nous', 'n\'y', 'pouvons rien.', 'On peut dire « nous ne pouvons rien à cela » : c\'est « ne » + « y ». On écrit donc « n\'y ».'),
    ZM('h12-esp-206', 2, T, 'Le satellite tourne', 'sans', 'jamais s\'arrêter.', 'On pourrait dire le contraire : « avec des arrêts ». Ce n\'est pas un verbe en « se » : on écrit « sans ».'),
    ZD('h12-esp-207', 2, T, 'Nous regarderons la pluie d\'étoiles filantes', 'dans', 'deux jours.', '« dans » dit dans combien de temps on regardera. Aucun verbe ne suit : ce n\'est pas « d\'en », c\'est « dans ».'),
    ZB('h12-esp-208', 2, T, 'Saturne est loin,', 'mais', 'ses anneaux se voient au télescope.', 'On peut dire « pourtant ses anneaux se voient » : les deux idées s\'opposent. On écrit donc « mais ».'),
    ZR('h12-esp-209', 2, T, 'Les astronautes appellent', 'leurs', 'enfants depuis la station spatiale.', 'Le mot est devant le nom « enfants », au pluriel : chacun peut en avoir plusieurs. On écrit « leurs ».'),
    ZL('h12-esp-210', 2, T, 'Regarde', 'là', '-haut : c\'est la Grande Ourse !', 'On montre un endroit du ciel : « là-haut » indique un lieu. On écrit « là », avec un accent.'),

    // Palier 3
    ZA('h12-esp-301', 3, T, 'Le club d\'astronomie de mon quartier part camper', 'à', 'deux mille mètres d\'altitude ce week-end.', 'On ne peut pas dire « part camper avait deux mille mètres » : ce n\'est pas le verbe avoir. C\'est « à », avec un accent.'),
    ZE('h12-esp-302', 3, T, 'Je pointe la lunette vers Mars', 'et', ', patiemment, je dessine ses taches sombres.', 'On peut dire « et puis, patiemment, je dessine » : le mot relie deux actions. « était » ne marche pas : on écrit « et ».'),
    ZS('h12-esp-303', 3, T, 'Chaque planète suit', 'son', 'propre chemin autour du Soleil.', 'On peut dire « mon propre chemin » : le chemin est à la planète, c\'est le sien. On écrit donc « son ».'),
    ZO('h12-esp-304', 3, T, 'Au planétarium,', 'on', 'voyage parmi les étoiles sans bouger.', 'On peut dire « il voyage parmi les étoiles » : le mot désigne quelqu\'un. On écrit « on », sans t.'),
    ZU('h12-esp-305', 3, T, 'La nuit', 'où', 'j\'ai vu ma première comète reste mon plus beau souvenir.', '« ou bien » ne marche pas : le mot parle d\'un moment, la nuit. On écrit « où », avec un accent.'),
    ZC('h12-esp-306', 3, T, 'Privés de douche, les astronautes de la station ne', 'se', 'lavent qu\'avec une serviette humide.', '« ne » se glisse devant. Avec « je », on dirait « je ne me lave qu\'avec une serviette » : verbe « se laver », donc « se ».'),
    ZK('h12-esp-307', 3, T, 'Regarde', 'ces', 'nébuleuses-ci : elles sont roses et bleues.', 'On montre des nébuleuses précises, celles-ci. Au singulier, on dirait « cette nébuleuse-ci » : c\'est « ces ».'),
    ZT('h12-esp-308', 3, T, '', 'C\'est', 'la planète Saturne qui a les plus beaux anneaux.', 'On peut dire « cela est la planète Saturne qui… » : on présente une planète. On écrit « c\'est ».'),
    ZX('h12-esp-309', 3, T, '', 'Tous', 'les astronautes de la station mangent ensemble le soir.', 'Le mot est devant « les astronautes », un nom masculin pluriel : on écrit « tous », avec un s.'),
    ZY('h12-esp-310', 3, T, 'Ma sœur adore les fusées : je pense', 'qu\'elle', 'deviendra astronaute.', 'On peut dire « je pense qu\'il deviendra astronaute » : ça marche, c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4
    ZL('h12-esp-401', 4, T, 'Cette comète, l\'astronome', 'l\'a', 'repérée la première.', 'On peut dire « l\'astronome l\'avait repérée » : c\'est le verbe avoir, avec « l\' » devant. On écrit « l\'a ».'),
    ZR('h12-esp-402', 4, T, 'Les astronautes adorent les messages des enfants : ils', 'leur', 'répondent toujours.', 'Devant le verbe « répondent », on peut dire « ils lui répondent » : le pronom personnel « leur », devant un verbe, ne prend jamais de s.'),
    ZG('h12-esp-403', 4, T, 'Ma tante, qui travaille à l\'observatoire, est toujours', 'prête', 'à répondre à nos questions.', 'Le mot est loin de « ma tante », mais elle est préparée : « prêt à », au féminin. On écrit « prête ».'),
    ZQ('h12-esp-404', 4, T, '', 'Quant', 'aux comètes, certaines reviennent régulièrement près du Soleil.', '« lorsque aux comètes » ne marche pas. Le mot est suivi de « aux » : c\'est « quant », avec un t.'),
    ZP('h12-esp-405', 4, T, 'Le ciel est', 'plutôt', 'clair ce soir : sortons le télescope !', 'Cela veut dire « assez clair ». On ne peut pas dire « plus tard clair » : on écrit « plutôt » en un mot.'),
    ZW('h12-esp-406', 4, T, 'La sonde a tenu bon,', 'quoique', 'secouée par les vents furieux de Jupiter.', 'Aucun verbe conjugué ne suit, mais on peut dire « bien que secouée par les vents » : ça marche, c\'est « quoique ».'),
    ZH('h12-esp-407', 4, T, 'La station spatiale vole à', 'quelque', '400 kilomètres au-dessus de nos têtes.', 'Piège ! Devant un nombre, « quelque » veut dire « environ » : il ne change pas et ne prend pas de s, même devant 400.'),
    ZM('h12-esp-408', 4, T, 'Le vaisseau fait le tour de la Lune, puis', 's\'en', 'éloigne pour rentrer.', 'Avec « je », on dirait « je m\'en éloigne » : c\'est le verbe « s\'éloigner ». On écrit donc « s\'en ».'),
    ZD('h12-esp-409', 4, T, 'Il est facile de voir la Lune, mais il est plus difficile', 'd\'en', 'photographier les cratères.', 'On peut dire « difficile de photographier les cratères de la Lune » : « de » + « en », devant un verbe.'),
    ZB('h12-esp-410', 4, T, 'Tu', 'mets', 'mes jumelles dans ton sac, mais tu me les rendras après l\'éclipse.', 'Trois sosies ! Ici, on peut dire « tu mettais mes jumelles » : c\'est le verbe mettre, avec « tu » : « mets ».')
  ]);
})();
