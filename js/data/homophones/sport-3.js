/** Thème sport : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'sport';
  const SN = LettresBank.maker('homo-9', 'sans-sen'), DN = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SN('h9-spo-101', 1, T, 'Le skieur descend la piste', 'sans', 'ses bâtons pour travailler son équilibre.', 'On peut dire le contraire : « avec ses bâtons ». « sans » veut dire « pas avec » : on écrit « sans ».'),
    SN('h9-spo-102', 1, T, 'Ma sœur grimpe le mur d\'escalade', 'sans', 'aucune aide, à la force de ses bras.', 'Le contraire serait « avec de l\'aide » : « sans » veut dire « pas avec ». Ce n\'est pas un verbe, on écrit « sans ».'),
    SN('h9-spo-103', 1, T, 'Le coureur boit une gorgée d\'eau', 'sans', 'ralentir sa foulée.', 'Il boit et il ne ralentit pas : « sans » veut dire « en ne… pas ». Avec « je », on ne dirait pas « m\'en » : c\'est « sans ».'),
    SN('h9-spo-104', 1, T, 'Le ballon roule vers le but, mais le gardien', 's\'en', 'empare d\'un bond.', 'Avec « je », on dirait « je m\'en empare » : « s\'en » devient « m\'en ». C\'est le verbe « s\'emparer », donc « s\'en ».'),
    SN('h9-spo-105', 1, T, 'Après la course, Léa est fatiguée, mais elle', 's\'en', 'remet vite.', 'Avec « je », on dirait « je m\'en remets vite » : « s\'en » devient « m\'en ». On écrit donc « s\'en ».'),
    SN('h9-spo-106', 1, T, 'Le judoka a perdu son premier combat, mais il', 's\'en', 'souvient comme d\'une bonne leçon.', 'Avec « je », on dirait « je m\'en souviens » : « s\'en » devient « m\'en ». C\'est le verbe « se souvenir », donc « s\'en ».'),
    SN('h9-spo-107', 1, T, 'Le cycliste', 'sent', 'le vent souffler dans son dos.', 'On peut dire « le cycliste sentait le vent » : c\'est le verbe sentir. On écrit « sent ».'),
    SN('h9-spo-108', 1, T, 'Au bord de la piscine, on', 'sent', 'l\'odeur du chlore.', 'On peut dire « on sentait l\'odeur du chlore » : c\'est le verbe sentir, avec le nez. On écrit « sent ».'),
    SN('h9-spo-109', 1, T, 'Le marathon de notre ville rassemble plus de', 'cent', 'coureurs chaque année.', 'Ici, on compte les coureurs : plus de 100. C\'est le nombre « cent ».'),
    SN('h9-spo-110', 1, T, 'Le sprinteur s\'entraîne pour l\'épreuve du', 'cent', 'mètres.', 'L\'épreuve se court sur 100 mètres : c\'est un nombre, on écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DN('h9-spo-201', 2, T, 'Le basketteur lance le ballon', 'dans', 'le panier depuis la ligne des lancers francs.', 'On dit où va le ballon : à l\'intérieur du panier. On ne peut pas dire « de cela » ici : c\'est « dans ».'),
    DN('h9-spo-202', 2, T, 'La finale du tournoi de judo aura lieu', 'dans', 'deux semaines.', 'Le mot indique dans combien de temps aura lieu la finale. Il n\'est pas suivi d\'un verbe : c\'est « dans ».'),
    DN('h9-spo-203', 2, T, '', 'Dans', 'le vestiaire, chaque joueuse range son maillot.', 'On dit où les joueuses rangent leur maillot : à l\'intérieur du vestiaire. On écrit « dans ».'),
    DN('h9-spo-204', 2, T, 'Au coup de sifflet, le nageur plonge', 'dans', 'le grand bassin.', 'On dit où plonge le nageur : à l\'intérieur du bassin. Aucun verbe ne suit le mot : c\'est « dans ».'),
    DN('h9-spo-205', 2, T, 'Les médailles brillent si fort que les gymnastes rêvent', 'd\'en', 'gagner une.', 'On peut dire « rêvent de gagner une de ces médailles » : « d\'en » est suivi du verbe « gagner ». On écrit « d\'en ».'),
    DN('h9-spo-206', 2, T, 'Tom adore le ski : il ne se lasse jamais', 'd\'en', 'faire.', 'On peut dire « il ne se lasse jamais de faire du ski » : « d\'en » est suivi du verbe « faire ». C\'est « d\'en ».'),
    DN('h9-spo-207', 2, T, 'Le club a reçu de nouveaux ballons, et l\'entraîneur vient', 'd\'en', 'gonfler trois.', 'On peut dire « vient de gonfler trois de ces ballons » : « d\'en » est suivi du verbe « gonfler ». On écrit « d\'en ».'),
    DN('h9-spo-208', 2, T, 'Les pommes du goûter sont pour l\'équipe : chacun a le droit', 'd\'en', 'prendre une.', 'On peut dire « le droit de prendre une de ces pommes » : « d\'en » est suivi du verbe « prendre ». C\'est « d\'en ».'),
    DN('h9-spo-209', 2, T, 'Au rugby, une protection en plastique garde chaque', 'dent', 'à l\'abri.', 'On peut dire « une dent » : c\'est un nom, une partie de la bouche. On écrit « dent ».'),
    DN('h9-spo-210', 2, T, 'Avant le match, le jeune joueur a perdu sa première', 'dent', 'de lait !', 'On parle d\'une dent de lait, dans la bouche du joueur : c\'est un nom. On écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en, 5 dans / d'en
    SN('h9-spo-301', 3, T, 'Ravie de son ascension, la grimpeuse', 's\'en', 'va vers une voie plus difficile.', 'Avec « je », on dirait « je m\'en vais vers une autre voie » : « s\'en » devient « m\'en ». On écrit « s\'en ».'),
    SN('h9-spo-302', 3, T, 'La patineuse glisse sur la glace', 'sans', 'tomber une seule fois.', 'Elle glisse et ne tombe pas : « sans » veut dire « en ne… pas ». Ce n\'est ni un verbe ni un nombre : c\'est « sans ».'),
    SN('h9-spo-303', 3, T, 'Le judoka', 'sent', 'que son partenaire va bouger.', 'On peut dire « le judoka sentait que son partenaire allait bouger » : c\'est le verbe sentir. On écrit « sent ».'),
    SN('h9-spo-304', 3, T, 'Cette année, le parcours de la course fait', 'cent', 'mètres de plus.', 'On mesure la distance : 100 mètres de plus. C\'est le nombre « cent ».'),
    SN('h9-spo-305', 3, T, 'Ce footballeur a marqué un beau but et il', 's\'en', 'réjouit avec ses coéquipiers.', 'Avec « je », on dirait « je m\'en réjouis » : « s\'en » devient « m\'en ». C\'est le verbe « se réjouir », donc « s\'en ».'),
    DN('h9-spo-306', 3, T, 'Les cyclistes entrent', 'dans', 'le dernier virage de l\'étape.', 'On dit où entrent les cyclistes : dans le virage. Aucun verbe ne suit le mot : on écrit « dans ».'),
    DN('h9-spo-307', 3, T, 'Il reste des dossards : l\'organisatrice propose aux retardataires', 'd\'en', 'prendre un.', 'On peut dire « de prendre un de ces dossards » : « d\'en » est suivi du verbe « prendre ». On écrit « d\'en ».'),
    DN('h9-spo-308', 3, T, 'Après son sprint, le petit coureur sourit : il lui manque une', 'dent', 'de devant.', 'On parle d\'une dent, dans la bouche du coureur : c\'est un nom, on peut dire « une dent ». On écrit « dent ».'),
    DN('h9-spo-309', 3, T, 'Le ballon de basket tourne sur le cercle, puis tombe', 'dans', 'le filet.', 'On dit où tombe le ballon : à l\'intérieur du filet. Aucun verbe ne suit : on écrit « dans ».'),
    DN('h9-spo-310', 3, T, 'Ce sentier de course est si beau que Julie a décidé', 'd\'en', 'faire le tour chaque dimanche.', 'On peut dire « de faire le tour de ce sentier » : « d\'en » est suivi du verbe « faire ». On écrit « d\'en ».'),

    // Palier 4 : saisie, pièges
    SN('h9-spo-401', 4, T, 'La skieuse s\'en va', 'sans', 'bruit sur la neige fraîche.', 'Le contraire serait « avec du bruit » : le second mot veut dire « pas avec ». Le premier est « s\'en », le second « sans ».'),
    SN('h9-spo-402', 4, T, 'Sans dire un mot, le gardien', 's\'en', 'va chercher le ballon.', 'Avec « je », on dirait « je m\'en vais chercher le ballon » : « m\'en » marche, donc « s\'en ». Le premier mot est « sans ».'),
    DN('h9-spo-403', 4, T, 'Il reste des places dans le bus : l\'équipe est contente', 'd\'en', 'avoir trouvé autant.', 'On peut dire « contente d\'avoir trouvé autant de places » : « d\'en » est suivi du verbe « avoir ». On écrit « d\'en ».'),
    DN('h9-spo-404', 4, T, 'Le nageur a de l\'eau', 'dans', 'les oreilles, mais il s\'en moque.', 'On dit où est l\'eau : à l\'intérieur des oreilles. Aucun verbe ne suit le mot : c\'est « dans ».'),
    SN('h9-spo-405', 4, T, 'Le cycliste', 'sent', 'qu\'il s\'en sortira sans difficulté.', 'On peut dire « le cycliste sentait qu\'il s\'en sortirait » : c\'est le verbe sentir. Trois sosies ici : on écrit « sent ».'),
    SN('h9-spo-406', 4, T, 'Le basketteur a déjà marqué plus de', 'cent', 'paniers sans jamais s\'en lasser.', 'On compte les paniers : plus de 100. C\'est le nombre « cent », même si « sans » et « s\'en » suivent.'),
    DN('h9-spo-407', 4, T, 'Dans son sac, la nageuse a trois bonnets ; elle vient', 'd\'en', 'prêter un à son amie.', 'On peut dire « elle vient de prêter un de ces bonnets » : « d\'en » est suivi du verbe « prêter ». On écrit « d\'en ».'),
    SN('h9-spo-408', 4, T, 'La grimpeuse serre une prise', 'sans', 'trembler, puis s\'en sert pour monter.', 'Elle serre la prise et ne tremble pas : « sans » veut dire « en ne… pas ». Plus loin, « s\'en sert » est le verbe.'),
    SN('h9-spo-409', 4, T, 'Le ballon file vers les tribunes, et un supporter', 's\'en', 'saisit sans hésiter.', 'Avec « je », on dirait « je m\'en saisis » : « s\'en » devient « m\'en ». Le « sans » qui suit veut dire « en ne… pas ».'),
    DN('h9-spo-410', 4, T, 'Le petit skieur sent bouger une', 'dent', 'de lait dans sa bouche.', 'On peut dire « une dent de lait » : c\'est un nom. Le « dans » qui suit dit où elle est. Le mot à trouver est donc « dent ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-spo-101', 1, T, 'Je range', 'mes', 'chaussures de foot à côté de mon ballon.', 'Ce sont les chaussures à moi, les miennes : au singulier, on dirait « ma chaussure », comme « mon ballon ». On écrit « mes ».'),
    MM('h10-spo-102', 1, T, 'Pour la piscine, je prends', 'mes', 'lunettes et mon bonnet.', 'Les lunettes sont à moi, comme « mon bonnet » : ce sont les miennes. On écrit « mes ».'),
    MM('h10-spo-103', 1, T, 'Voici', 'mes', 'médailles de natation : je les garde précieusement.', 'Ce sont les médailles à moi, les miennes : au singulier, on dirait « ma médaille ». On écrit « mes ».'),
    MM('h10-spo-104', 1, T, 'Le terrain est mouillé,', 'mais', 'le match commence quand même.', 'On peut dire « le terrain est mouillé, pourtant le match commence » : deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-spo-105', 1, T, 'Notre gardien est petit,', 'mais', 'il saute très haut.', 'On peut dire « il est petit, pourtant il saute très haut » : « pourtant » marche, c\'est donc « mais ».'),
    MM('h10-spo-106', 1, T, 'La montée est longue,', 'mais', 'la descente à vélo est un vrai plaisir.', 'On peut dire « la montée est longue, pourtant la descente est un plaisir » : ça marche, on écrit « mais ».'),
    MM('h10-spo-107', 1, T, 'Le basketteur', 'met', 'son ballon sous le bras.', 'On peut dire « le basketteur mettait son ballon sous le bras » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-spo-108', 1, T, 'Chaque matin, Inès', 'met', 'son casque avant de monter sur son vélo.', 'On peut dire « Inès mettait son casque » : c\'est le verbe mettre, avec « elle ». On écrit « met ».'),
    MM('h10-spo-109', 1, T, 'Tu', 'mets', 'ton kimono pour le cours de judo.', 'On peut dire « tu mettais ton kimono » : c\'est le verbe mettre avec « tu ». On écrit « mets ».'),
    MM('h10-spo-110', 1, T, 'Je', 'mets', 'de la crème solaire avant d\'aller skier.', 'On peut dire « je mettais de la crème » : c\'est le verbe mettre avec « je ». On écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-spo-201', 2, T, 'Le gardien se place tout', 'près', 'du poteau.', 'On ne peut pas dire « prête » ici : le gardien est proche du poteau, pas loin. C\'est « près de », sans accord.'),
    PR('h10-spo-202', 2, T, 'Les supporters sont assis', 'près', 'du terrain pour mieux voir.', 'Les supporters sont assis pas loin du terrain : c\'est « près de ». Ce mot ne s\'accorde jamais, même au pluriel.'),
    PR('h10-spo-203', 2, T, 'Notre club de natation se trouve', 'près', 'de la gare.', 'Le club est proche de la gare, pas loin : on ne peut pas dire « prête ». C\'est « près de ».'),
    PR('h10-spo-204', 2, T, 'Le coureur est', 'prêt', 'à prendre le départ.', 'Au féminin, on dirait « la coureuse est prête à partir » : il est préparé. C\'est « prêt à », au masculin singulier.'),
    PR('h10-spo-205', 2, T, 'Mon vélo est', 'prêt', 'pour la balade de dimanche.', 'On peut dire « ma bicyclette est prête » : le vélo est préparé. Au masculin singulier, on écrit « prêt ».'),
    PR('h10-spo-206', 2, T, 'Le repas de l\'équipe est', 'prêt', ', tout le monde à table !', 'Le repas est préparé : on dirait « la soupe est prête ». Repas est masculin singulier : on écrit « prêt ».'),
    PR('h10-spo-207', 2, T, 'La gymnaste est', 'prête', 'pour son passage à la poutre.', 'La gymnaste est préparée pour son passage : c\'est « prêt », accordé au féminin avec « la gymnaste ». On écrit « prête ».'),
    PR('h10-spo-208', 2, T, 'Ma raquette est', 'prête', ': je peux commencer le match.', 'La raquette est préparée pour jouer : c\'est « prêt », au féminin avec « ma raquette ». On écrit « prête ».'),
    PR('h10-spo-209', 2, T, 'Les cyclistes sont', 'prêts', 'pour la dernière étape.', 'Les cyclistes sont préparés : au singulier, on dirait « le cycliste est prêt ». Au masculin pluriel, on écrit « prêts ».'),
    PR('h10-spo-210', 2, T, 'Nos sacs de sport sont', 'prêts', 'pour le tournoi de demain.', 'Les sacs sont préparés pour le tournoi : « prêt » s\'accorde avec « sacs », masculin pluriel. On écrit « prêts ».'),

    // Palier 3 : saisie, 5 mes / mais, 5 près / prêt
    MM('h10-spo-301', 3, T, 'J\'aime beaucoup le ski,', 'mais', 'je préfère l\'escalade.', 'On peut dire « j\'aime le ski, pourtant je préfère l\'escalade » : deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-spo-302', 3, T, 'Après le match, je lave', 'mes', 'protège-tibias et mon maillot.', 'Les protège-tibias sont à moi, comme « mon maillot » : ce sont les miens. On écrit « mes ».'),
    MM('h10-spo-303', 3, T, 'Le judoka', 'met', 'sa ceinture noire avec fierté.', 'On peut dire « le judoka mettait sa ceinture » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-spo-304', 3, T, 'Je', 'mets', 'toujours mon bonnet de bain avant de plonger.', 'On peut dire « je mettais mon bonnet » : c\'est le verbe mettre avec « je ». On écrit « mets ».'),
    MM('h10-spo-305', 3, T, 'Il pleut fort,', 'mais', 'les coureurs gardent le sourire.', 'On peut dire « il pleut fort, pourtant les coureurs sourient » : « pourtant » marche, c\'est « mais ».'),
    PR('h10-spo-306', 3, T, 'Les vestiaires sont tout', 'près', 'de la piscine.', 'Les vestiaires ne sont pas loin de la piscine : c\'est « près de ». Ce mot ne s\'accorde pas, même avec « les vestiaires ».'),
    PR('h10-spo-307', 3, T, 'Ma sœur est', 'prête', 'à grimper le mur d\'escalade.', 'Ma sœur est préparée à grimper : c\'est « prêt à », accordé au féminin avec « ma sœur ». On écrit « prête ».'),
    PR('h10-spo-308', 3, T, 'L\'arbitre est', 'prêt', 'à siffler le début du match.', 'Pour une arbitre, on dirait « elle est prête à siffler » : il est préparé. Ici, au masculin, on écrit « prêt ».'),
    PR('h10-spo-309', 3, T, 'Les judokas sont', 'prêts', 'pour la remise des ceintures.', 'Les judokas sont préparés : au singulier, « le judoka est prêt ». Au masculin pluriel, on écrit « prêts ».'),
    PR('h10-spo-310', 3, T, 'Le panier de basket est accroché', 'près', 'de la fenêtre du gymnase.', 'Le panier est accroché pas loin de la fenêtre : on ne peut pas dire « prête ». C\'est « près de ».'),

    // Palier 4 : saisie, pièges
    MM('h10-spo-401', 4, T, 'Je mets', 'mes', 'gants de ski, mais il fait déjà doux.', 'Les gants sont à moi, les miens : on dirait « mon gant ». Trois sosies ici : le verbe « mets », puis « mes », puis « mais ».'),
    MM('h10-spo-402', 4, T, 'Je', 'mets', 'mes crampons, mais je garde mes baskets dans le sac.', 'On peut dire « je mettais mes crampons » : c\'est le verbe mettre avec « je ». On écrit « mets ».'),
    MM('h10-spo-403', 4, T, 'Le gardien met ses gants,', 'mais', 'il reste près de son but.', 'On peut dire « il met ses gants, pourtant il reste près du but » : ça marche, c\'est « mais ».'),
    PR('h10-spo-404', 4, T, 'Prête à plonger, la nageuse se tient tout', 'près', 'du bord.', 'La nageuse n\'est pas loin du bord : c\'est « près de ». Le premier mot, « prête à », veut dire « préparée ».'),
    PR('h10-spo-405', 4, T, 'Ce coureur habite près du stade et il est toujours', 'prêt', 'le premier.', 'Au féminin, on dirait « elle est toujours prête la première » : il est préparé. On écrit « prêt », et plus haut « près du stade ».'),
    PR('h10-spo-406', 4, T, 'Mes coéquipiers sont', 'prêts', 'à jouer, mais ils attendent l\'arbitre.', 'Mes coéquipiers sont préparés à jouer : « prêt à » s\'accorde avec « coéquipiers », masculin pluriel. On écrit « prêts ».'),
    PR('h10-spo-407', 4, T, 'Ma cousine habite près de la piste : elle est', 'prête', 'à skier dès le matin.', 'Ma cousine est préparée à skier : « prêt à » s\'accorde au féminin. On écrit « prête », et plus haut « près de ».'),
    MM('h10-spo-408', 4, T, 'Mon frère', 'met', 'ses lunettes de natation, mais il reste près du bord.', 'On peut dire « mon frère mettait ses lunettes » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-spo-409', 4, T, 'Si tu', 'mets', 'tes chaussures maintenant, tu seras prêt à temps.', 'On peut dire « si tu mettais tes chaussures » : c\'est le verbe mettre avec « tu ». On écrit « mets ».'),
    MM('h10-spo-410', 4, T, 'Je suis près de la ligne d\'arrivée,', 'mais', 'je garde mes forces pour le sprint.', 'On peut dire « je suis près de l\'arrivée, pourtant je garde mes forces » : ça marche, c\'est « mais ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-spo-101', 1, T, '', 'Quoique', 'la piste soit glacée, les skieurs descendent avec prudence.', 'On peut dire « bien que la piste soit glacée » : le sens reste le même. On écrit « quoique » en un seul mot.'),
    QO('h11-spo-102', 1, T, 'Le club s\'entraîne dehors,', 'quoique', 'le vent souffle fort.', 'On peut dire « bien que le vent souffle fort » : ça marche, on écrit « quoique » en un seul mot.'),
    QO('h11-spo-103', 1, T, 'Hugo adore le judo,', 'quoique', 'le cours soit difficile.', 'On peut dire « bien que le cours soit difficile » : « bien que » marche, on écrit « quoique » en un seul mot.'),
    QO('h11-spo-104', 1, T, 'Notre équipe joue bien,', 'quoique', 'deux joueurs soient absents.', 'On peut dire « bien que deux joueurs soient absents » : le sens reste le même. On écrit « quoique » en un mot.'),
    QO('h11-spo-105', 1, T, 'La nageuse sourit,', 'quoique', 'l\'eau du bassin soit un peu froide.', 'On peut dire « bien que l\'eau soit un peu froide » : « bien que » marche, c\'est « quoique » en un seul mot.'),
    QO('h11-spo-106', 1, T, '', 'Quoi que', 'tu choisisses, le basket ou le vélo, tu vas t\'amuser.', 'Le sens est « quelle que soit la chose que tu choisis » : « bien que tu choisisses » ne veut rien dire ici. En deux mots !'),
    QO('h11-spo-107', 1, T, '', 'Quoi que', 'l\'entraîneur propose, l\'équipe est partante.', 'Le sens est « quelle que soit la chose qu\'il propose » : on ne peut pas dire « bien que l\'entraîneur propose ». En deux mots.'),
    QO('h11-spo-108', 1, T, 'Je serai fière de toi,', 'quoi que', 'tu fasses pendant la course.', 'Le sens est « quelle que soit la chose que tu fais » : « bien que tu fasses » ne marche pas. On écrit « quoi que ».'),
    QO('h11-spo-109', 1, T, 'Le gardien est prêt,', 'quoi que', 'tentent les attaquants.', 'Le sens est « quelle que soit la chose que tentent les attaquants » : « bien que » ne marche pas. En deux mots.'),
    QO('h11-spo-110', 1, T, '', 'Quoi que', 'tu entreprennes au judo, salue toujours ton partenaire.', 'Le sens est « quelle que soit la chose que tu fais au judo » : « bien que » ne marche pas. On écrit « quoi que ».'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-spo-201', 2, T, 'Le nageur se repose', 'quelque', 'temps au bord du bassin.', 'Le mot est devant le nom « temps », sans le verbe « être » : en un seul mot. « Quelque temps » veut dire « un moment ».'),
    QL('h11-spo-202', 2, T, 'J\'ai rangé mon ballon', 'quelque', 'part dans le garage.', 'On dit « quelque part » : le mot est devant un nom, sans « soit ». Il s\'écrit en un seul mot, sans s.'),
    QL('h11-spo-203', 2, T, 'L\'entraîneuse a', 'quelque', 'chose à nous dire avant le match.', 'On dit « quelque chose » : le mot est devant un nom, sans « soit ». Il s\'écrit en un seul mot, au singulier.'),
    QL('h11-spo-204', 2, T, 'Le judoka a gagné', 'quelques', 'combats ce matin.', 'Le mot est devant « combats », un nom au pluriel : il veut dire « un petit nombre ». On écrit « quelques », avec un s.'),
    QL('h11-spo-205', 2, T, 'Il reste', 'quelques', 'minutes avant la fin du match.', 'Le mot est devant « minutes », au pluriel : un petit nombre de minutes. On écrit « quelques », avec un s.'),
    QL('h11-spo-206', 2, T, 'Nous faisons', 'quelques', 'longueurs de bassin pour nous échauffer.', 'Le mot est devant « longueurs », au pluriel : un petit nombre. On écrit « quelques », en un mot avec un s.'),
    QL('h11-spo-207', 2, T, 'Le club s\'entraîne,', 'quel que', 'soit le temps.', 'Le mot est devant « soit » : en deux mots. « Quel » s\'accorde avec « le temps », masculin singulier.'),
    QL('h11-spo-208', 2, T, '', 'Quel que', 'soit ton sport préféré, bouger te fait du bien.', 'Devant « soit », on écrit en deux mots. « Quel » s\'accorde avec « ton sport », masculin singulier.'),
    QL('h11-spo-209', 2, T, 'Les cyclistes roulent,', 'quelle que', 'soit la météo.', 'Devant « soit », on écrit en deux mots et on accorde : « la météo » est féminin, donc « quelle que ».'),
    QL('h11-spo-210', 2, T, '', 'Quelle que', 'soit la note des juges, la gymnaste a fait de son mieux.', 'Devant « soit », en deux mots. « Quelle » s\'accorde avec « la note », féminin singulier.'),

    // Palier 3 : saisie, 5 quoique / quoi que, 5 quelque / quel que
    QO('h11-spo-301', 3, T, 'La grimpeuse continue,', 'quoique', 'ses bras soient fatigués.', 'On peut dire « bien que ses bras soient fatigués » : le sens reste le même. On écrit « quoique » en un mot.'),
    QO('h11-spo-302', 3, T, '', 'Quoi que', 'fasse l\'autre équipe, nous gardons notre calme.', 'Le sens est « quelle que soit la chose que fait l\'autre équipe » : « bien que » ne marche pas. En deux mots.'),
    QO('h11-spo-303', 3, T, 'Le match continue,', 'quoique', 'la pluie tombe à verse.', 'On peut dire « bien que la pluie tombe à verse » : « bien que » marche. On écrit « quoique » en un seul mot.'),
    QO('h11-spo-304', 3, T, 'Je finirai la course,', 'quoi que', 'pense mon grand frère.', 'Le sens est « quelle que soit la chose que pense mon frère » : « bien que » ne marche pas. On écrit « quoi que ».'),
    QO('h11-spo-305', 3, T, '', 'Quoique', 'le parcours soit long, les marcheurs avancent en chantant.', 'On peut dire « bien que le parcours soit long » : ça marche, on écrit « quoique » en un seul mot.'),
    QL('h11-spo-306', 3, T, 'Le basketteur a marqué', 'quelques', 'paniers dès le début.', 'Le mot est devant « paniers », au pluriel : un petit nombre de paniers. On écrit « quelques », avec un s.'),
    QL('h11-spo-307', 3, T, 'Depuis', 'quelque', 'temps, ma sœur fait du vélo chaque matin.', '« Depuis quelque temps » veut dire « depuis un moment » : devant le nom « temps », en un mot, sans s.'),
    QL('h11-spo-308', 3, T, '', 'Quel que', 'soit le score, on se serre la main à la fin.', 'Devant « soit », on écrit en deux mots. « Quel » s\'accorde avec « le score », masculin singulier.'),
    QL('h11-spo-309', 3, T, 'Le ski est un plaisir,', 'quelle que', 'soit la piste choisie.', 'Devant « soit », en deux mots, accordé avec « la piste », féminin singulier : on écrit « quelle que ».'),
    QL('h11-spo-310', 3, T, 'Les nageurs ont gagné', 'quelques', 'médailles au championnat.', 'Le mot est devant « médailles », au pluriel : un petit nombre de médailles. On écrit « quelques ».'),

    // Palier 4 : saisie, pièges
    QO('h11-spo-401', 4, T, '', 'Quoique', 'quelques joueurs soient fatigués, l\'équipe continue.', 'On peut dire « bien que quelques joueurs soient fatigués » : ça marche, on écrit « quoique » en un mot.'),
    QL('h11-spo-402', 4, T, 'Quoique le terrain soit petit, nous marquons', 'quelques', 'buts.', 'Le mot est devant « buts », au pluriel : un petit nombre de buts. On écrit « quelques », avec un s.'),
    QO('h11-spo-403', 4, T, '', 'Quoi que', 'tu entendes, cours jusqu\'à la ligne d\'arrivée.', 'Le sens est « quelle que soit la chose que tu entends » : « bien que tu entendes » ne marche pas. En deux mots.'),
    QL('h11-spo-404', 4, T, 'Quoi que tu fasses, garde', 'quelques', 'forces pour le sprint final.', 'Le mot est devant « forces », au pluriel : un petit nombre. On écrit « quelques », même après « quoi que ».'),
    QL('h11-spo-405', 4, T, 'Nous jouerons dehors,', 'quel que', 'soit le terrain, quoique le vent nous gêne un peu.', 'Devant « soit », en deux mots, accordé avec « le terrain », masculin singulier. Plus loin, « quoique » = « bien que ».'),
    QL('h11-spo-406', 4, T, '', 'Quelle que', 'soit l\'équipe gagnante, quelques médailles attendent les joueurs.', 'Devant « soit », en deux mots. « Quelle » s\'accorde avec « l\'équipe », un nom féminin singulier.'),
    QO('h11-spo-407', 4, T, 'Le skieur sourit,', 'quoique', 'quelque chose le gêne dans sa chaussure.', 'On peut dire « bien que quelque chose le gêne » : « bien que » marche. On écrit « quoique » en un seul mot.'),
    QO('h11-spo-408', 4, T, 'Quelques nageurs plongent,', 'quoique', 'l\'eau soit fraîche.', 'On peut dire « bien que l\'eau soit fraîche » : le sens reste le même. On écrit « quoique » en un mot.'),
    QL('h11-spo-409', 4, T, 'La grimpeuse a besoin de', 'quelques', 'prises de plus, quoi que tu en penses.', 'Le mot est devant « prises », au pluriel : un petit nombre. On écrit « quelques ». Plus loin, « quoi que » est en deux mots.'),
    QL('h11-spo-410', 4, T, 'Nous resterons amis,', 'quel que', 'soit le vainqueur du tournoi.', 'Devant « soit », en deux mots, accordé avec « le vainqueur », masculin singulier : on écrit « quel que ».')
  ]);

  // Tour du Grand Piège : tous les sosies, en saisie
  const AA = LettresBank.maker('homo-12', 'a-a'), EE = LettresBank.maker('homo-12', 'et-est');
  const SO = LettresBank.maker('homo-12', 'son-sont'), ON = LettresBank.maker('homo-12', 'on-ont');
  const OU = LettresBank.maker('homo-12', 'ou-ou'), CSE = LettresBank.maker('homo-12', 'ce-se');
  const LA = LettresBank.maker('homo-12', 'la-la'), LE = LettresBank.maker('homo-12', 'leur-leurs');
  const ZCS = LettresBank.maker('homo-12', 'ces-ses'), ZCE = LettresBank.maker('homo-12', 'cest-sest');
  const ZPT = LettresBank.maker('homo-12', 'plus-tot'), ZQQ = LettresBank.maker('homo-12', 'quand-quant');
  const ZTT = LettresBank.maker('homo-12', 'tout-tous'), ZQE = LettresBank.maker('homo-12', 'quel-quelle');
  const ZPP = LettresBank.maker('homo-12', 'peu-peut'), ZNY = LettresBank.maker('homo-12', 'ni-ny');
  const ZSN = LettresBank.maker('homo-12', 'sans-sen'), ZDN = LettresBank.maker('homo-12', 'dans-den');
  const ZMM = LettresBank.maker('homo-12', 'mes-mais'), ZPR = LettresBank.maker('homo-12', 'pres-pret');
  const ZQO = LettresBank.maker('homo-12', 'quoique'), ZQL = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1
    AA('h12-spo-101', 1, T, 'Le gardien', 'a', 'arrêté le penalty du bout des doigts.', 'On peut dire « le gardien avait arrêté le penalty » : c\'est le verbe avoir. On écrit « a », sans accent.'),
    EE('h12-spo-102', 1, T, 'La piscine', 'est', 'ouverte le samedi matin.', 'On peut dire « la piscine était ouverte » : c\'est le verbe être. On écrit « est ».'),
    SO('h12-spo-103', 1, T, 'Les skieurs', 'sont', 'en haut de la piste.', 'On peut dire « les skieurs étaient en haut de la piste » : c\'est le verbe être. On écrit « sont ».'),
    ON('h12-spo-104', 1, T, 'Les joueuses', 'ont', 'soulevé la coupe sous les applaudissements.', 'On peut dire « les joueuses avaient soulevé la coupe » : c\'est le verbe avoir. On écrit « ont ».'),
    OU('h12-spo-105', 1, T, 'Tu préfères le judo', 'ou', 'la natation ?', 'On peut dire « le judo ou bien la natation » : on propose un choix. On écrit « ou », sans accent.'),
    LE('h12-spo-106', 1, T, 'Avant le match, l\'entraîneur', 'leur', 'donne des conseils.', 'Le mot est devant le verbe « donne » : on peut dire « il lui donne des conseils ». Alors « leur » ne prend pas de s.'),
    ZTT('h12-spo-107', 1, T, 'À la fin du tournoi, nous saluons', 'tous', 'les arbitres.', 'Le mot est devant « les arbitres », un nom masculin pluriel : on écrit « tous ».'),
    ZPP('h12-spo-108', 1, T, 'Cette nageuse', 'peut', 'nager pendant une heure sans s\'arrêter.', 'On peut dire « cette nageuse pouvait nager une heure » : c\'est le verbe pouvoir. On écrit « peut ».'),
    ZDN('h12-spo-109', 1, T, 'D\'un tir puissant, l\'attaquante envoie le ballon', 'dans', 'le filet.', 'On dit où va le ballon : à l\'intérieur du filet. Aucun verbe ne suit le mot : on écrit « dans ».'),
    ZPR('h12-spo-110', 1, T, 'Notre équipe est', 'prête', 'pour la finale.', 'L\'équipe est préparée pour la finale : « prêt » s\'accorde au féminin avec « notre équipe ». On écrit « prête ».'),

    // Palier 2
    CSE('h12-spo-201', 2, T, 'Le cycliste', 'se', 'lève tôt pour s\'entraîner.', 'Avec « je », on dirait « je me lève tôt » : « me » marche, donc c\'est « se ».'),
    LA('h12-spo-202', 2, T, 'Le ballon ? Le gardien', 'l\'a', 'attrapé d\'une seule main.', 'On peut dire « le gardien l\'avait attrapé » : c\'est « l\' » + le verbe avoir. On écrit « l\'a ».'),
    ZCE('h12-spo-203', 2, T, 'Le ski,', 'c\'est', 'mon sport préféré en hiver.', 'On peut dire « le ski, cela est mon sport préféré » : ça marche, on écrit « c\'est ».'),
    ZQQ('h12-spo-204', 2, T, 'Je saute de joie', 'quand', 'je marque un panier.', 'On peut dire « lorsque je marque un panier » : « lorsque » marche, on écrit « quand », avec un d.'),
    ZQE('h12-spo-205', 2, T, 'Dis-moi', 'quel', 'sport tu pratiques le mercredi.', 'Le mot accompagne « sport », un nom masculin singulier. « Qu\'il » ne marche pas : on écrit « quel ».'),
    ZNY('h12-spo-206', 2, T, 'Le stade est en travaux : nous', 'n\'y', 'jouons pas aujourd\'hui.', 'On peut dire « nous ne jouons pas là » : le mot remplace « au stade ». On écrit « n\'y ».'),
    ZSN('h12-spo-207', 2, T, 'La grimpeuse monte', 'sans', 'jamais regarder en bas.', 'Elle grimpe et ne regarde pas en bas : « sans » veut dire « en ne… pas ». Ce n\'est pas un verbe : c\'est « sans ».'),
    ZPT('h12-spo-208', 2, T, 'Demain, le match de basket commence', 'plus tôt', 'que d\'habitude.', 'On peut dire « commence plus tard que d\'habitude » : la phrase garde un sens. On écrit « plus tôt » en deux mots.'),
    ZQL('h12-spo-209', 2, T, 'J\'ai invité', 'quelques', 'amis à regarder la course de vélo.', 'Le mot est devant « amis », au pluriel : un petit nombre. On écrit « quelques », en un mot avec un s.'),
    ZCS('h12-spo-210', 2, T, 'La nageuse prend', 'ses', 'lunettes et son bonnet de bain.', 'Les lunettes sont à la nageuse : ce sont les siennes, comme « son bonnet » est le sien. On écrit « ses ».'),

    // Palier 3
    AA('h12-spo-301', 3, T, 'Il est temps de passer', 'à', 'l\'entraînement de saut.', 'On ne peut pas dire « passer avait l\'entraînement » : ce n\'est pas le verbe avoir. On écrit « à », avec un accent.'),
    EE('h12-spo-302', 3, T, 'Tu', 'es', 'la plus rapide de toute l\'équipe.', 'On peut dire « tu étais la plus rapide » : c\'est le verbe être avec « tu ». On écrit « es ».'),
    ZMM('h12-spo-303', 3, T, 'Ce vélo est vieux,', 'mais', 'il roule encore très bien.', 'On peut dire « ce vélo est vieux, pourtant il roule bien » : deux idées s\'opposent. On écrit « mais ».'),
    OU('h12-spo-304', 3, T, '', 'Où', 'se trouve le vestiaire des filles ?', 'On demande un lieu, l\'endroit du vestiaire. « Ou bien » ne marche pas : on écrit « où », avec un accent.'),
    LA('h12-spo-305', 3, T, 'Le ballon est', 'là', ', derrière le banc des remplaçants.', 'Le mot désigne un endroit : on peut dire « ici ». On écrit « là », avec un accent.'),
    ZQQ('h12-spo-306', 3, T, '', 'Quant', 'à moi, je préfère le vélo au football.', '« Lorsque à moi » ne veut rien dire : le mot veut dire « pour ce qui est de ». Devant « à », on écrit « quant ».'),
    ZTT('h12-spo-307', 3, T, 'L\'entraîneuse félicite', 'toute', 'l\'équipe après la course.', 'Le mot est devant « l\'équipe », un nom féminin singulier : on écrit « toute ».'),
    ZPP('h12-spo-308', 3, T, 'Pendant la course, les coureurs ont', 'peu', 'de temps pour boire.', 'On ne peut pas dire « ont pouvait de temps » : le mot veut dire « pas beaucoup ». On écrit « peu ».'),
    ZQE('h12-spo-309', 3, T, 'Mon amie m\'a dit', 'qu\'elle', 'adore le judo.', 'On peut dire « mon ami m\'a dit qu\'il adore le judo » : « qu\'il » marche, donc c\'est « qu\'elle ».'),
    ZCE('h12-spo-310', 3, T, 'D\'un bond, le gardien', 's\'est', 'jeté sur le ballon.', 'Avec « je », on dirait « je me suis jeté sur le ballon » : c\'est le verbe « se jeter ». On écrit « s\'est ».'),

    // Palier 4
    AA('h12-spo-401', 4, T, 'Ce matin, il a', 'à', 'nager quarante longueurs de bassin.', 'On ne peut pas dire « il a avait nager » : le second mot n\'est pas le verbe avoir. On écrit « à », avec un accent.'),
    EE('h12-spo-402', 4, T, 'Le vélo de Lina est rouge', 'et', 'son casque est bleu.', 'On ne peut pas dire « rouge était son casque » : le mot relie deux idées, comme « et puis ». On écrit « et ».'),
    SO('h12-spo-403', 4, T, 'Son équipe et la mienne', 'sont', 'en finale cette année.', 'On peut dire « son équipe et la mienne étaient en finale » : c\'est le verbe être. On écrit « sont ».'),
    ON('h12-spo-404', 4, T, 'Mes amis ont dit qu\'', 'on', 'irait courir demain matin.', 'On ne peut pas dire « qu\'avaient irait courir » : le mot remplace « nous ». On écrit « on », sans t.'),
    LE('h12-spo-405', 4, T, 'Les joueurs saluent', 'leurs', 'supporters et leur offrent un grand sourire.', 'Le mot est devant le nom « supporters », au pluriel : il prend un s. Plus loin, « leur offrent » = « lui offrent ».'),
    LA('h12-spo-406', 4, T, 'La raquette ? Ma sœur', 'l\'a', 'laissée là, près du filet.', 'On peut dire « ma sœur l\'avait laissée » : c\'est « l\' » + avoir. On écrit « l\'a », et plus loin « là » est un lieu.'),
    ZPT('h12-spo-407', 4, T, 'Pour son âge, ce coureur est', 'plutôt', 'rapide.', 'On ne peut pas dire « plus tard rapide » : le mot veut dire « assez ». On écrit « plutôt » en un seul mot.'),
    ZQQ('h12-spo-408', 4, T, 'En été, le cycliste ne roule', 'qu\'en', 'montagne.', 'C\'est « ne… que » + « en » : il roule seulement en montagne. « Lorsque » ne marche pas : on écrit « qu\'en ».'),
    ZNY('h12-spo-409', 4, T, 'Le jour de la course, il n\'y a', 'ni', 'vent ni pluie.', 'Il n\'y a pas de vent et pas de pluie : « ni… ni » relie deux choses absentes. « Là » ne marche pas ici : on écrit « ni ».'),
    ZQO('h12-spo-410', 4, T, '', 'Quoi que', 'disent les autres, je crois en notre équipe.', 'Le sens est « quelle que soit la chose que disent les autres » : « bien que » ne marche pas. En deux mots !')
  ]);
})();
