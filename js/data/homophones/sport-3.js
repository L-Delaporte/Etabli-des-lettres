/** Thème sport : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'sport';
  const SN = LettresBank.maker('homo-9', 'sans-sen'), DN = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SN('h9-spo-101', 1, T, 'Le skieur descend la piste', 'sans', 'ses bâtons pour travailler son équilibre.', 'On peut dire le contraire : « avec ses bâtons ». « sans » veut dire « pas avec » : on écrit « sans ».'),
    SN('h9-spo-102', 1, T, 'Ma sœur grimpe au mur d\'escalade', 'sans', 'aucune aide.', 'Le contraire serait « avec de l\'aide » : « sans » veut dire « pas avec ». Ce n\'est pas un verbe, on écrit « sans ».'),
    SN('h9-spo-103', 1, T, 'Le coureur boit une gorgée d\'eau', 'sans', 'ralentir sa foulée.', 'Il boit et il ne ralentit pas : « sans » veut dire « en ne… pas ». Avec « je », on ne dirait pas « m\'en » : c\'est « sans ».'),
    SN('h9-spo-104', 1, T, 'Le ballon arrive et le gardien', 's\'en', 'empare.', 'Avec « je », on dirait « je m\'en empare » : « s\'en » devient « m\'en ». C\'est le verbe « s\'emparer », donc « s\'en ».'),
    SN('h9-spo-105', 1, T, 'Après la course, Léa est fatiguée, mais elle', 's\'en', 'remet vite.', 'Avec « je », on dirait « je m\'en remets vite » : « s\'en » devient « m\'en ». On écrit donc « s\'en ».'),
    SN('h9-spo-106', 1, T, 'Le judoka a perdu, mais il', 's\'en', 'souvient bien.', 'Avec « je », on dirait « je m\'en souviens » : « s\'en » devient « m\'en ». C\'est le verbe « se souvenir », donc « s\'en ».'),
    SN('h9-spo-107', 1, T, 'Le cycliste', 'sent', 'le vent souffler dans son dos.', 'On peut dire « le cycliste sentait le vent » : c\'est le verbe sentir. On écrit « sent ».'),
    SN('h9-spo-108', 1, T, 'Au bord de la piscine, on', 'sent', 'l\'odeur du chlore.', 'On peut dire « on sentait l\'odeur du chlore » : c\'est le verbe sentir, avec le nez. On écrit « sent ».'),
    SN('h9-spo-109', 1, T, 'Le marathon de notre ville rassemble plus de', 'cent', 'coureurs chaque année.', 'Ici, on compte les coureurs : plus de 100. C\'est le nombre « cent ».'),
    SN('h9-spo-110', 1, T, 'Le sprinteur s\'entraîne pour l\'épreuve du', 'cent', 'mètres.', 'L\'épreuve se court sur 100 mètres : c\'est un nombre, on écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DN('h9-spo-201', 2, T, 'Le basketteur lance le ballon', 'dans', 'le panier depuis la ligne des lancers francs.', 'On dit où va le ballon : à l\'intérieur du panier. On ne peut pas dire « de cela » ici : c\'est « dans ».'),
    DN('h9-spo-202', 2, T, 'La finale du tournoi de judo aura lieu', 'dans', 'deux semaines.', 'Le mot indique dans combien de temps aura lieu la finale. Il n\'est pas suivi d\'un verbe : c\'est « dans ».'),
    DN('h9-spo-203', 2, T, 'Après l\'entraînement, chaque joueuse range soigneusement son maillot mouillé', 'dans', 'son casier.', 'On dit où elle range son maillot : à l\'intérieur du casier. Aucun verbe ne suit le mot : on écrit « dans ».'),
    DN('h9-spo-204', 2, T, 'Au coup de sifflet, le nageur de l\'équipe plonge d\'un bond', 'dans', 'l\'eau fraîche du grand bassin.', 'On dit où plonge le nageur : à l\'intérieur du bassin. Aucun verbe ne suit le mot : c\'est « dans ».'),
    DN('h9-spo-205', 2, T, 'Les médailles brillent si fort que les gymnastes rêvent', 'd\'en', 'gagner une.', 'On peut dire « rêvent de gagner une de ces médailles » : « d\'en » est suivi du verbe « gagner ». On écrit « d\'en ».'),
    DN('h9-spo-206', 2, T, 'Tom adore le ski : il ne se lasse jamais', 'd\'en', 'faire.', 'On peut dire « il ne se lasse jamais de faire du ski » : « d\'en » est suivi du verbe « faire ». C\'est « d\'en ».'),
    DN('h9-spo-207', 2, T, 'Le club a reçu de nouveaux ballons, et l\'entraîneur vient', 'd\'en', 'gonfler trois.', 'On peut dire « vient de gonfler trois de ces ballons » : « d\'en » est suivi du verbe « gonfler ». On écrit « d\'en ».'),
    DN('h9-spo-208', 2, T, 'Les pommes du goûter sont pour l\'équipe : chacun a le droit', 'd\'en', 'prendre une.', 'On peut dire « le droit de prendre une de ces pommes » : « d\'en » est suivi du verbe « prendre ». C\'est « d\'en ».'),
    DN('h9-spo-209', 2, T, 'Au rugby, une protection en plastique garde chaque', 'dent', 'à l\'abri.', 'On peut dire « une dent » : c\'est un nom, une partie de la bouche. On écrit « dent ».'),
    DN('h9-spo-210', 2, T, 'Avant le match, le jeune joueur a perdu sa première', 'dent', 'de lait !', 'On parle d\'une dent de lait, dans la bouche du joueur : c\'est un nom. On écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en, 5 dans / d'en
    SN('h9-spo-301', 3, T, 'Le saut à la perche demande beaucoup de patience, et les débutants', 's\'en', 'rendent vite compte.', 'Avec « je », on dirait « je m\'en rends compte » : « s\'en » devient « m\'en ». C\'est « se rendre compte », même au pluriel : on écrit « s\'en ».'),
    SN('h9-spo-302', 3, T, 'Portée par la musique, la patineuse enchaîne ses figures les plus audacieuses', 'sans', 'la moindre hésitation.', 'Le contraire serait « avec un peu d\'hésitation » : « sans » veut dire « pas avec ». Ce n\'est ni un verbe ni un nombre : on écrit « sans ».'),
    SN('h9-spo-303', 3, T, 'Au moment de saisir le kimono de son adversaire, le judoka', 'sent', 'venir l\'attaque.', 'On peut dire « le judoka sentait venir l\'attaque » : c\'est le verbe sentir, loin du début de la phrase. On écrit « sent ».'),
    SN('h9-spo-304', 3, T, 'Avec ses trois', 'cent', 'vingt marches, l\'escalier du stade est un entraînement redoutable.', 'On compte les marches : 320. C\'est le nombre « cent », sans s, car il est suivi d\'un autre nombre (« vingt »).'),
    SN('h9-spo-305', 3, T, 'Ce penalty manqué, le jeune attaquant ne', 's\'en', 'veut pas : il tirera mieux la prochaine fois.', 'Avec « je », on dirait « je ne m\'en veux pas » : « s\'en » devient « m\'en ». C\'est le verbe « s\'en vouloir », même avec « ne » devant.'),
    DN('h9-spo-306', 3, T, 'Grâce à cette victoire, la jeune nageuse entre', 'dans', 'l\'histoire de son club.', 'Ici, ce n\'est pas un vrai lieu, mais le mot est suivi d\'un nom (« l\'histoire ») et non d\'un verbe : on écrit « dans ».'),
    DN('h9-spo-307', 3, T, 'Des matchs de tennis, mon grand-père se souvient', 'd\'en', 'avoir vu de magnifiques.', '« en » reprend « des matchs », et le verbe « avoir vu » suit : on peut dire « se souvient d\'avoir vu de magnifiques matchs ». On écrit « d\'en ».'),
    DN('h9-spo-308', 3, T, 'Le grimpeur s\'accroche à une petite', 'dent', 'de roche, juste sous le sommet.', 'Ici, une « dent » est une pointe de rocher : c\'est un nom, on peut dire « une petite dent ». On écrit « dent ».'),
    DN('h9-spo-309', 3, T, 'C\'est', 'dans', 'les toutes dernières secondes que la meneuse a marqué le panier de la victoire.', 'Le mot dit quand le panier a été marqué : il est suivi d\'un nom (« les secondes »), pas d\'un verbe. On écrit « dans ».'),
    DN('h9-spo-310', 3, T, 'Ce sentier de course est si beau que Julie a décidé', 'd\'en', 'faire le tour chaque dimanche.', 'On peut dire « de faire le tour de ce sentier » : « d\'en » est suivi du verbe « faire ». On écrit « d\'en ».'),

    // Palier 4 : saisie, pièges
    SN('h9-spo-401', 4, T, 'La skieuse s\'en va', 'sans', 'bruit sur la neige fraîche.', 'Le contraire serait « avec du bruit » : le second mot veut dire « pas avec ». Le premier est « s\'en », le second « sans ».'),
    SN('h9-spo-402', 4, T, 'Sans dire un mot, le gardien', 's\'en', 'va chercher le ballon.', 'Avec « je », on dirait « je m\'en vais chercher le ballon » : « m\'en » marche, donc « s\'en ». Le premier mot est « sans ».'),
    DN('h9-spo-403', 4, T, 'Vue', 'd\'en', 'haut, la piste de ski ressemble à un long ruban blanc.', 'Ici, « d\'en » n\'est pas suivi d\'un verbe : c\'est l\'expression « d\'en haut », comme « d\'en bas » ou « d\'en face ». On écrit « d\'en », pas « dans ».'),
    DN('h9-spo-404', 4, T, 'Des médailles, la championne en a gagné beaucoup, mais elle les range', 'dans', 'un simple tiroir.', 'Le « en » de la phrase est déjà plus haut (« en a gagné ») : ici, on dit où elle range ses médailles, devant un nom. On écrit « dans ».'),
    SN('h9-spo-405', 4, T, 'Le cycliste', 'sent', 'qu\'il s\'en sortira sans difficulté.', 'On peut dire « le cycliste sentait qu\'il s\'en sortirait » : c\'est le verbe sentir. Trois sosies ici : on écrit « sent ».'),
    SN('h9-spo-406', 4, T, 'Avant la finale, l\'entraîneur fait les', 'cent', 'pas au bord du terrain.', '« Faire les cent pas », c\'est marcher de long en large : on ne compte pas vraiment, mais l\'expression garde le nombre « cent ».'),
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
    MM('h10-spo-105', 1, T, 'Hans Brinker a des patins en bois,', 'mais', 'il rêve de gagner.', 'On peut dire « il a des patins en bois, pourtant il rêve de gagner » : « pourtant » marche, c\'est donc « mais ».'),
    MM('h10-spo-106', 1, T, 'La montée est longue,', 'mais', 'la descente est amusante.', 'On peut dire « la montée est longue, pourtant la descente est amusante » : ça marche, on écrit « mais ».'),
    MM('h10-spo-107', 1, T, 'Le basketteur', 'met', 'son ballon sous le bras.', 'On peut dire « le basketteur mettait son ballon sous le bras » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-spo-108', 1, T, 'Chaque matin, Inès', 'met', 'son casque avant de monter sur son vélo.', 'On peut dire « Inès mettait son casque » : c\'est le verbe mettre, avec « elle ». On écrit « met ».'),
    MM('h10-spo-109', 1, T, 'Tu', 'mets', 'ton kimono pour le cours de judo.', 'On peut dire « tu mettais ton kimono » : c\'est le verbe mettre avec « tu ». On écrit « mets ».'),
    MM('h10-spo-110', 1, T, 'Je', 'mets', 'de la crème solaire avant d\'aller skier.', 'On peut dire « je mettais de la crème » : c\'est le verbe mettre avec « je ». On écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-spo-201', 2, T, 'Pour arrêter le corner, notre gardien se place tout', 'près', 'du premier poteau.', 'On ne peut pas dire « prête » ici : le gardien est proche du poteau, pas loin. C\'est « près de », sans accord.'),
    PR('h10-spo-202', 2, T, 'Les supporters sont assis', 'près', 'du terrain pour mieux voir.', 'Les supporters sont assis pas loin du terrain : c\'est « près de ». Ce mot ne s\'accorde jamais, même au pluriel.'),
    PR('h10-spo-203', 2, T, 'Le club de natation où je m\'entraîne le mercredi se trouve', 'près', 'de la gare.', 'Le club est proche de la gare, pas loin : on ne peut pas dire « prête ». C\'est « près de ».'),
    PR('h10-spo-204', 2, T, 'Les pieds bien calés dans les starting-blocks, le coureur est', 'prêt', 'à s\'élancer.', 'Au féminin, on dirait « la coureuse est prête à s\'élancer » : il est préparé. C\'est « prêt à », au masculin singulier.'),
    PR('h10-spo-205', 2, T, 'Avec ses pneus tout neufs, mon vélo est', 'prêt', 'pour la balade de dimanche.', 'Le vélo est préparé : le mot s\'accorde avec « mon vélo », pas avec « pneus ». Au masculin singulier, on écrit « prêt ».'),
    PR('h10-spo-206', 2, T, 'Le repas de l\'équipe est', 'prêt', ', tout le monde à table !', 'Le repas est préparé : on dirait « la soupe est prête ». Repas est masculin singulier : on écrit « prêt ».'),
    PR('h10-spo-207', 2, T, 'Concentrée et souriante, la jeune gymnaste est', 'prête', 'pour son passage à la poutre.', 'La gymnaste est préparée pour son passage : c\'est « prêt », accordé au féminin avec « la gymnaste ». On écrit « prête ».'),
    PR('h10-spo-208', 2, T, 'Ma raquette est', 'prête', ': je peux commencer le match.', 'La raquette est préparée pour jouer : c\'est « prêt », au féminin avec « ma raquette ». On écrit « prête ».'),
    PR('h10-spo-209', 2, T, 'Malgré la fatigue, les cyclistes du peloton sont', 'prêts', 'pour la dernière étape.', 'Les cyclistes sont préparés : au singulier, on dirait « le cycliste est prêt ». Au masculin pluriel, on écrit « prêts ».'),
    PR('h10-spo-210', 2, T, 'Nos sacs de sport sont', 'prêts', 'pour le tournoi de demain.', 'Les sacs sont préparés pour le tournoi : « prêt » s\'accorde avec « sacs », masculin pluriel. On écrit « prêts ».'),

    // Palier 3 : saisie, 5 mes / mais, 5 près / prêt
    MM('h10-spo-301', 3, T, 'Le match semblait perdu ;', 'mais', ', à la dernière minute, notre capitaine a égalisé.', 'On peut dire « pourtant, à la dernière minute… » : le mot oppose deux idées, même séparé de la suite par une virgule. On écrit « mais ».'),
    MM('h10-spo-302', 3, T, 'Je prête à ma cousine', 'mes', 'deux plus anciennes raquettes de badminton.', 'Les raquettes sont à moi, ce sont les miennes : au singulier, on dirait « ma raquette ». Plusieurs mots séparent le mot du nom : on écrit « mes ».'),
    MM('h10-spo-303', 3, T, 'Le matin de la course, la skieuse la plus rapide du club', 'met', 'deux heures à préparer ses skis.', 'On peut dire « la skieuse mettait deux heures » : c\'est le verbe mettre (ici, « prendre du temps »), avec « elle ». On écrit « met ».'),
    MM('h10-spo-304', 3, T, 'Mon maillot de bain, je le', 'mets', 'toujours dans mon sac la veille.', 'On peut dire « je le mettais dans mon sac » : c\'est le verbe mettre avec « je », même si « le » s\'intercale. On écrit « mets ».'),
    MM('h10-spo-305', 3, T, 'Le gardien a déchiré un gant,', 'mais', 'ses coéquipiers lui en prêtent un autre.', 'On peut dire « pourtant ses coéquipiers lui en prêtent un » : deux idées s\'opposent. On écrit « mais », même si « ses » suit.'),
    PR('h10-spo-306', 3, T, 'Vue de', 'près', ', la balle de tennis est couverte d\'un feutre jaune tout doux.', '« De près » est le contraire de « de loin » : on ne peut pas dire « de prête ». On écrit « près », sans accord, même avec « la balle ».'),
    PR('h10-spo-307', 3, T, 'Après des semaines d\'entraînement, ma sœur se sent enfin', 'prête', 'à grimper la voie la plus difficile.', 'Ma sœur se sent préparée : « prêt à » s\'accorde avec « ma sœur », au féminin, même après « se sent ». On écrit « prête ».'),
    PR('h10-spo-308', 3, T, 'L\'arbitre, un ancien joueur du club, semble', 'prêt', 'à donner le coup d\'envoi.', '« Un ancien joueur » montre que l\'arbitre est un homme : « prêt à » s\'accorde au masculin singulier, même après « semble ». On écrit « prêt ».'),
    PR('h10-spo-309', 3, T, 'Mes deux frères, qui ont révisé toutes leurs prises, sont', 'prêts', 'pour l\'examen de ceinture.', 'Mes deux frères sont préparés : « prêt » s\'accorde avec « frères », masculin pluriel, et non avec « prises ». On écrit « prêts ».'),
    PR('h10-spo-310', 3, T, 'Ne cherche pas plus loin la piscine : elle est tout', 'près', ', derrière le gymnase.', 'La piscine n\'est pas loin : on pourrait dire « elle est proche ». Elle n\'est pas « préparée » : on écrit « près », qui ne s\'accorde jamais.'),

    // Palier 4 : saisie, pièges
    MM('h10-spo-401', 4, T, 'Je mets', 'mes', 'gants de ski, mais il fait déjà doux.', 'Les gants sont à moi, les miens : on dirait « mon gant ». Trois sosies ici : le verbe « mets », puis « mes », puis « mais ».'),
    MM('h10-spo-402', 4, T, 'Je', 'mets', 'mes crampons, mais je garde mes baskets dans le sac.', 'On peut dire « je mettais mes crampons » : c\'est le verbe mettre avec « je ». On écrit « mets ».'),
    MM('h10-spo-403', 4, T, 'Non seulement notre capitaine marque des buts,', 'mais', 'elle encourage aussi toute l\'équipe.', 'Ici, « pourtant » ne marche pas : « non seulement… mais aussi » ajoute une idée sans l\'opposer. C\'est quand même la conjonction « mais », jamais « mes ».'),
    PR('h10-spo-404', 4, T, 'Prête à plonger, la nageuse se tient tout', 'près', 'du bord.', 'La nageuse n\'est pas loin du bord : c\'est « près de ». Le premier mot, « prête à », veut dire « préparée ».'),
    PR('h10-spo-405', 4, T, 'Toujours', 'prêt', 'à rendre service, Malik range les ballons de l\'équipe féminine après chaque match.', 'Le mot s\'accorde avec « Malik », qui arrive plus loin, et non avec « l\'équipe féminine » : masculin singulier, on écrit « prêt ».'),
    PR('h10-spo-406', 4, T, 'La raquette et le volant sont', 'prêts', ': à toi de servir !', 'Deux noms, l\'un féminin (« la raquette »), l\'autre masculin (« le volant ») : l\'accord se fait au masculin pluriel. On écrit « prêts ».'),
    PR('h10-spo-407', 4, T, 'Épuisée, la cycliste était', 'près', 'd\'abandonner, mais le public l\'a encouragée jusqu\'au bout.', '« Être près de » + verbe veut dire « être sur le point de » : elle allait presque abandonner. « Prête » se construit avec « à » ; devant « de », on écrit « près », sans accord.'),
    MM('h10-spo-408', 4, T, 'Le gardien, que ses coéquipiers surnomment « la Pieuvre »,', 'met', 'toujours ses gants à la dernière minute.', 'On peut dire « le gardien mettait ses gants » : le sujet « le gardien » est loin du verbe. Avec « il », on écrit « met », sans s.'),
    MM('h10-spo-409', 4, T, '', 'Mets', 'ton casque et tes genouillères avant de partir en roller !', 'C\'est un ordre donné à « tu », sans sujet écrit : on dirait « tu mets ton casque ». Le verbe mettre garde son s : « Mets ».'),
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
    QO('h11-spo-109', 1, T, '', 'Quoi que', 'tu tentes, notre gardien reste calme.', 'Le sens est « quelle que soit la chose que tu tentes » : « bien que tu tentes » ne marche pas. En deux mots.'),
    QO('h11-spo-110', 1, T, '', 'Quoi que', 'tu entreprennes au judo, salue toujours ton partenaire.', 'Le sens est « quelle que soit la chose que tu fais au judo » : « bien que » ne marche pas. On écrit « quoi que ».'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-spo-201', 2, T, 'Après sa longue course, la marathonienne s\'assoit', 'quelque', 'temps à l\'ombre pour récupérer.', 'Le mot est devant le nom « temps », sans le verbe « être » : en un seul mot. « Quelque temps » veut dire « un moment ».'),
    QL('h11-spo-202', 2, T, 'J\'ai rangé mon ballon', 'quelque', 'part dans le garage.', 'On dit « quelque part » : le mot est devant un nom, sans « soit ». Il s\'écrit en un seul mot, sans s.'),
    QL('h11-spo-203', 2, T, 'L\'entraîneuse a', 'quelque', 'chose à nous dire avant le match.', 'On dit « quelque chose » : le mot est devant un nom, sans « soit ». Il s\'écrit en un seul mot, au singulier.'),
    QL('h11-spo-204', 2, T, 'Le jeune judoka a déjà remporté', 'quelques', 'beaux combats ce matin.', 'Le mot est devant « beaux combats », au pluriel : un petit nombre de combats. On écrit « quelques », avec un s.'),
    QL('h11-spo-205', 2, T, 'Les supporters doivent encore patienter', 'quelques', 'longues minutes avant le coup de sifflet final.', 'Le mot est devant « longues minutes », au pluriel : un petit nombre de minutes. On écrit « quelques », avec un s.'),
    QL('h11-spo-206', 2, T, 'Nous faisons', 'quelques', 'longueurs de bassin pour nous échauffer.', 'Le mot est devant « longueurs », au pluriel : un petit nombre. On écrit « quelques », en un mot avec un s.'),
    QL('h11-spo-207', 2, T, 'Notre club de randonnée part chaque dimanche,', 'quel que', 'soit le temps annoncé.', 'Le mot est devant « soit » : en deux mots. « Quel » s\'accorde avec « le temps », masculin singulier.'),
    QL('h11-spo-208', 2, T, '', 'Quel que', 'soit ton sport préféré, bouger te fait du bien.', 'Devant « soit », on écrit en deux mots. « Quel » s\'accorde avec « ton sport », masculin singulier.'),
    QL('h11-spo-209', 2, T, 'Les cyclistes du club roulent tous les week-ends,', 'quelle que', 'soit la météo.', 'Devant « soit », on écrit en deux mots et on accorde : « la météo » est féminin, donc « quelle que ».'),
    QL('h11-spo-210', 2, T, '', 'Quelle que', 'soit la note des juges, la gymnaste a fait de son mieux.', 'Devant « soit », en deux mots. « Quelle » s\'accorde avec « la note », féminin singulier.'),

    // Palier 3 : saisie, 5 quoique / quoi que, 5 quelque / quel que
    QO('h11-spo-301', 3, T, '', 'Quoique', 'épuisée, la grimpeuse atteint le sommet sous les applaudissements.', 'On peut dire « bien qu\'épuisée » : ici, « quoique » est suivi d\'un adjectif, sans verbe conjugué. Il s\'écrit quand même en un seul mot.'),
    QO('h11-spo-302', 3, T, '', 'Quoi que', 'fasse l\'autre équipe, nous gardons notre calme.', 'Le sens est « quelle que soit la chose que fait l\'autre équipe » : « bien que » ne marche pas. En deux mots.'),
    QO('h11-spo-303', 3, T, 'Notre équipe a remporté le tournoi,', 'quoique', 'deux de nos meilleures joueuses aient été blessées.', 'On peut dire « bien que deux de nos joueuses aient été blessées » : le sens reste le même. On écrit « quoique » en un mot.'),
    QO('h11-spo-304', 3, T, 'Je finirai la course,', 'quoi que', 'pense mon grand frère.', 'Le sens est « quelle que soit la chose que pense mon frère » : « bien que » ne marche pas. On écrit « quoi que ».'),
    QO('h11-spo-305', 3, T, 'Le vieux stade,', 'quoique', 'construit il y a cent ans, accueille encore de grands matchs.', 'On peut dire « bien que construit il y a cent ans » : « quoique » est suivi d\'un participe, sans verbe conjugué. En un seul mot.'),
    QL('h11-spo-306', 3, T, 'Pendant les vacances, nous avons parcouru', 'quelques', 'dizaines de kilomètres à vélo.', '« Dizaines » est un nom au pluriel : « quelques » veut dire « un petit nombre de » et prend un s. On écrit « quelques ».'),
    QL('h11-spo-307', 3, T, 'Après sa chute, la skieuse est repartie,', 'quelque', 'peu secouée.', '« Quelque peu » veut dire « un peu » : devant le mot « peu », « quelque » ne change pas. On écrit « quelque », sans s.'),
    QL('h11-spo-308', 3, T, 'Nous jouerons avec fair-play,', 'quel que', 'puisse être le résultat final.', '« Puisse être » joue ici le rôle de « soit » : en deux mots. « Quel » s\'accorde avec « le résultat », masculin singulier.'),
    QL('h11-spo-309', 3, T, '', 'Quelle que', 'soit l\'épreuve choisie, chaque athlète reçoit un diplôme.', 'Devant « soit », en deux mots. « L\' » cache le genre : on dit « une épreuve », au féminin. On écrit « quelle que ».'),
    QL('h11-spo-310', 3, T, 'Les', 'quelques', 'spectateurs présents ont applaudi la championne pendant de longues minutes.', '« Les quelques spectateurs » : « quelques » vient après « les », mais se rapporte au nom pluriel « spectateurs ». On écrit « quelques ».'),

    // Palier 4 : saisie, pièges
    QO('h11-spo-401', 4, T, '', 'Quoique', 'quelques joueurs soient fatigués, l\'équipe continue.', 'On peut dire « bien que quelques joueurs soient fatigués » : ça marche, on écrit « quoique » en un mot.'),
    QL('h11-spo-402', 4, T, 'Le petit stade du village accueille', 'quelque', 'deux cents supporters chaque dimanche.', 'Ici, « quelque » veut dire « environ » : devant un nombre, il reste invariable, sans s, même si « supporters » est au pluriel.'),
    QO('h11-spo-403', 4, T, 'Le tennis n\'est pas réservé aux plus grands,', 'quoi que', 'puissent en penser certains.', 'Le sens est « quelle que soit la chose qu\'en pensent certains » : le sujet « certains » est placé après le verbe. « Bien que » ne marche pas : en deux mots.'),
    QL('h11-spo-404', 4, T, 'Cette saison, notre gardienne n\'a été battue que', 'quelques', 'fois : quel record !', 'On compte : « un petit nombre de fois ». C\'est « quelques » + le nom « fois », au pluriel. À ne pas confondre avec « quelquefois », en un mot, qui veut dire « parfois ».'),
    QL('h11-spo-405', 4, T, 'Nous applaudirons les deux équipes,', 'quel que', 'soit, à la fin du match, le score affiché au tableau.', 'Devant « soit », en deux mots. Le nom qui commande l\'accord est loin : c\'est « le score », masculin singulier, pas « la fin » ni « les équipes ».'),
    QL('h11-spo-406', 4, T, '', 'Quelle que', 'soit la force de ses adversaires, la judoka garde son calme.', 'Devant « soit », en deux mots. Le nom qui commande l\'accord est « la force », pas « ses adversaires » : féminin singulier, donc « quelle que ».'),
    QO('h11-spo-407', 4, T, 'Le skieur sourit,', 'quoique', 'quelque chose le gêne dans sa chaussure.', 'On peut dire « bien que quelque chose le gêne » : « bien que » marche. On écrit « quoique » en un seul mot.'),
    QO('h11-spo-408', 4, T, 'Le rugby me plaît beaucoup,', 'quoique', 'ce soit un sport exigeant.', 'On peut dire « bien que ce soit un sport exigeant » : on écrit « quoique » en un mot. Attention : « quoi que ce soit », en deux mots, veut dire « n\'importe quoi ».'),
    QL('h11-spo-409', 4, T, 'La grimpeuse a besoin de', 'quelques', 'prises de plus, quoi que tu en penses.', 'Le mot est devant « prises », au pluriel : un petit nombre. On écrit « quelques ». Plus loin, « quoi que » est en deux mots.'),
    QL('h11-spo-410', 4, T, 'Nous resterons fidèles au club,', 'quel que', 'soit l\'horaire des entraînements.', 'Devant « soit », en deux mots. « L\' » cache le genre, et « entraînements » est au pluriel : on dit « un horaire », masculin singulier. On écrit « quel que ».')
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
    ON('h12-spo-104', 1, T, 'Phileas Fogg et Passepartout', 'ont', 'quatre-vingts jours devant eux.', 'On peut dire « Phileas Fogg et Passepartout avaient quatre-vingts jours » : c\'est le verbe avoir. On écrit « ont ».'),
    OU('h12-spo-105', 1, T, 'Tu préfères le judo', 'ou', 'la natation ?', 'On peut dire « le judo ou bien la natation » : on propose un choix. On écrit « ou », sans accent.'),
    LE('h12-spo-106', 1, T, 'Avant le match, l\'entraîneur', 'leur', 'donne des conseils.', 'Le mot est devant le verbe « donne » : on peut dire « il lui donne des conseils ». Alors « leur » ne prend pas de s.'),
    ZTT('h12-spo-107', 1, T, 'À la fin du tournoi, nous saluons', 'tous', 'les arbitres.', 'Le mot est devant « les arbitres », un nom masculin pluriel : on écrit « tous ».'),
    ZPP('h12-spo-108', 1, T, 'Avec ses patins en bois, Hans Brinker', 'peut', 'filer sur les canaux gelés.', 'On peut dire « Hans Brinker pouvait filer » : c\'est le verbe pouvoir. On écrit « peut ».'),
    ZDN('h12-spo-109', 1, T, 'D\'un tir puissant, l\'attaquante envoie le ballon', 'dans', 'le filet.', 'On dit où va le ballon : à l\'intérieur du filet. Aucun verbe ne suit le mot : on écrit « dans ».'),
    ZPR('h12-spo-110', 1, T, 'Notre équipe est', 'prête', 'pour la finale.', 'L\'équipe est préparée pour la finale : « prêt » s\'accorde au féminin avec « notre équipe ». On écrit « prête ».'),

    // Palier 2
    CSE('h12-spo-201', 2, T, 'Pendant les vacances, le cycliste du village', 'se', 'lève très tôt pour s\'entraîner.', 'Avec « je », on dirait « je me lève tôt » : « me » marche, donc c\'est « se ».'),
    LA('h12-spo-202', 2, T, 'Le ballon ? Le gardien', 'l\'a', 'attrapé d\'une seule main.', 'On peut dire « le gardien l\'avait attrapé » : c\'est « l\' » + le verbe avoir. On écrit « l\'a ».'),
    ZCE('h12-spo-203', 2, T, 'Le ski,', 'c\'est', 'mon sport préféré en hiver.', 'On peut dire « le ski, cela est mon sport préféré » : ça marche, on écrit « c\'est ».'),
    ZQQ('h12-spo-204', 2, T, 'Tout le gymnase applaudit', 'quand', 'la petite meneuse marque un panier à trois points.', 'On peut dire « lorsque la meneuse marque un panier » : « lorsque » marche, on écrit « quand », avec un d.'),
    ZQE('h12-spo-205', 2, T, 'Dis-moi', 'quel', 'sport tu pratiques le mercredi.', 'Le mot accompagne « sport », un nom masculin singulier. « Qu\'il » ne marche pas : on écrit « quel ».'),
    ZNY('h12-spo-206', 2, T, 'Le stade est en travaux : nous', 'n\'y', 'jouons pas aujourd\'hui.', 'On peut dire « nous ne jouons pas là » : le mot remplace « au stade ». On écrit « n\'y ».'),
    ZSN('h12-spo-207', 2, T, 'La grimpeuse monte', 'sans', 'jamais regarder en bas.', 'Elle grimpe et ne regarde pas en bas : « sans » veut dire « en ne… pas ». Ce n\'est pas un verbe : c\'est « sans ».'),
    ZPT('h12-spo-208', 2, T, 'Demain, le match de basket commence', 'plus tôt', 'que d\'habitude.', 'On peut dire « commence plus tard que d\'habitude » : la phrase garde un sens. On écrit « plus tôt » en deux mots.'),
    ZQL('h12-spo-209', 2, T, 'J\'ai invité', 'quelques', 'amis à regarder la course de vélo.', 'Le mot est devant « amis », au pluriel : un petit nombre. On écrit « quelques », en un mot avec un s.'),
    ZCS('h12-spo-210', 2, T, 'La nageuse prend', 'ses', 'lunettes et son bonnet de bain.', 'Les lunettes sont à la nageuse : ce sont les siennes, comme « son bonnet » est le sien. On écrit « ses ».'),

    // Palier 3
    AA('h12-spo-301', 3, T, 'Il est temps de passer', 'à', 'l\'entraînement de saut.', 'On ne peut pas dire « passer avait l\'entraînement » : ce n\'est pas le verbe avoir. On écrit « à », avec un accent.'),
    EE('h12-spo-302', 3, T, 'Depuis le début de la saison, tu', 'es', 'la plus rapide de toute l\'équipe.', 'On peut dire « tu étais la plus rapide » : c\'est le verbe être avec « tu ». On écrit « es ».'),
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
