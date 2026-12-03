/** Thème animaux : phrases des terres 5 à 8 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'animaux';
  const CS = LettresBank.maker('homo-5', 'ces-ses'), CE = LettresBank.maker('homo-5', 'cest-sest');
  const PT = LettresBank.maker('homo-6', 'plus-tot'), QQ = LettresBank.maker('homo-6', 'quand-quant');
  const TT = LettresBank.maker('homo-7', 'tout-tous'), QE = LettresBank.maker('homo-7', 'quel-quelle');
  const PP = LettresBank.maker('homo-8', 'peu-peut'), NY = LettresBank.maker('homo-8', 'ni-ny');

  LettresBank.add('homo-5', [
    // Palier 1 : QCM ces / ses / c'est / s'est
    CS('h5-ani-101', 1, T, 'La chatte lèche', 'ses', 'chatons et son pelage avec soin.', 'On peut dire « son chaton », comme « son pelage » : ce sont les chatons de la chatte, les siens. On écrit « ses ».'),
    CS('h5-ani-102', 1, T, 'Regarde', 'ces', 'oies-là qui volent en forme de V !', 'On montre les oies du doigt, celles-là. Au singulier, on dirait « cette oie-là » : c\'est donc « ces ».'),
    CS('h5-ani-103', 1, T, 'Le plus grand oiseau du monde,', 'c\'est', 'l\'autruche.', 'On peut dire « cela est l\'autruche » : on présente l\'oiseau, c\'est donc « c\'est ».'),
    CS('h5-ani-104', 1, T, 'Le hérisson', 's\'est', 'roulé en boule sous les feuilles.', 'Avec « je », on dirait « je me suis roulé en boule » : c\'est le verbe « se rouler », donc « s\'est ».'),
    CS('h5-ani-105', 1, T, 'Le cheval secoue', 'ses', 'oreilles et sa crinière au soleil.', 'On peut dire « son oreille », comme « sa crinière » : ce sont les oreilles du cheval. On écrit « ses ».'),
    CS('h5-ani-106', 1, T, '', 'Ces', 'abeilles-ci fabriquent le miel de la ferme.', 'On montre des abeilles précises, celles-ci. Au singulier, on dirait « cette abeille-ci » : c\'est « ces ».'),
    CS('h5-ani-107', 1, T, 'Ce beau cheval noir qui raconte sa vie,', 'c\'est', 'Black Beauty.', 'On peut dire « cela est Black Beauty » : on présente le cheval, on écrit donc « c\'est ».'),
    CS('h5-ani-108', 1, T, 'Ce matin, la grenouille', 's\'est', 'cachée sous une feuille de nénuphar.', 'C\'est le verbe « se cacher » : on dirait « je me suis caché ». On écrit donc « s\'est ».'),
    CS('h5-ani-109', 1, T, 'Tu entends', 'ces', 'grillons-là qui chantent dans l\'herbe ?', 'On montre les grillons, ceux-là. Au singulier, on dirait « ce grillon-là » : c\'est donc « ces ».'),
    CS('h5-ani-110', 1, T, 'Le vétérinaire range', 'ses', 'outils dans sa sacoche.', 'On peut dire « son outil », comme « sa sacoche » : les outils sont au vétérinaire, ce sont les siens. C\'est « ses ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-ani-201', 2, T, '', 'C\'est', 'au printemps que les hirondelles reviennent chez nous.', 'On peut dire « cela est au printemps que… » : la phrase présente un moment, donc « c\'est ».'),
    CE('h5-ani-202', 2, T, 'Le panda géant passe ses journées à mâcher du bambou :', 'c\'est', 'de loin son aliment préféré.', 'On peut dire « cela est de loin son aliment préféré » : on présente le bambou, c\'est donc « c\'est ».'),
    CE('h5-ani-203', 2, T, 'De tous les animaux du parc, mon préféré,', 'c\'est', 'le panda roux.', 'On peut dire « mon préféré, cela est le panda roux » : ça marche, on écrit « c\'est ».'),
    CE('h5-ani-204', 2, T, 'Fatigué par ses jeux, le chaton', 's\'est', 'endormi au creux de mes bras.', 'Avec « je », on dirait « je me suis endormi » : c\'est le verbe « s\'endormir », donc « s\'est ».'),
    CE('h5-ani-205', 2, T, 'La biche', 's\'est', 'arrêtée au bord du chemin pour nous regarder.', 'C\'est le verbe « s\'arrêter » : on dirait « je me suis arrêté ». On écrit donc « s\'est ».'),
    CE('h5-ani-206', 2, T, 'Le petit lézard gris', 's\'est', 'installé sur une pierre chauffée par le soleil.', 'Avec « je », on dirait « je me suis installé » : c\'est le verbe « s\'installer », donc « s\'est ».'),
    CE('h5-ani-207', 2, T, 'La soigneuse', 'sait', 'reconnaître chaque girafe à ses taches.', 'On peut dire « la soigneuse savait reconnaître » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ani-208', 2, T, 'Le chien de berger', 'sait', 'rassembler les moutons en quelques minutes.', 'On peut dire « le chien savait rassembler les moutons » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-ani-209', 2, T, 'Dès que l\'orage gronde, la poule rassemble', 'ses', 'poussins sous son aile.', 'On peut dire « son poussin », comme « son aile » : ce sont les poussins de la poule. Devant ce nom pluriel, c\'est « ses ».'),
    CE('h5-ani-210', 2, T, 'Pour traverser la rivière, l\'éléphante guide', 'ses', 'petits avec sa trompe.', 'On peut dire « son petit », comme « sa trompe » : ce sont les petits de l\'éléphante, les siens. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-ani-301', 3, T, 'Approche-toi doucement :', 'ces', 'vaches normandes, au pelage tacheté, se laissent caresser volontiers.', 'On désigne des vaches qu\'on a sous les yeux, « ces vaches-là » ; au singulier, « cette vache ». Personne dans la phrase ne les possède : c\'est « ces ».'),
    CS('h5-ani-302', 3, T, 'Avant les premiers froids, l\'écureuil enfouit', 'ses', 'provisions de noisettes dans plusieurs cachettes de la forêt.', 'Les provisions sont à l\'écureuil, ce sont les siennes : on dirait « sa provision ». On écrit « ses ».'),
    CS('h5-ani-303', 3, T, 'Le dauphin garde toujours une moitié de son cerveau éveillée :', 'c\'est', 'ainsi qu\'il pense à remonter respirer pendant son sommeil.', 'On peut dire « cela est ainsi qu\'il pense à respirer » : la phrase met en relief une façon de faire, donc « c\'est ».'),
    CS('h5-ani-304', 3, T, 'Après de longs mois passés au fond de sa tanière, l\'ours brun', 's\'est', 'enfin réveillé, affamé.', 'Le sujet « l\'ours brun » arrive après un long complément. C\'est le verbe « se réveiller » : on dirait « je me suis réveillé ». On écrit « s\'est ».'),
    CS('h5-ani-305', 3, T, 'Sous le sapin enneigé,', 'ces', 'minuscules empreintes alignées trahissent le passage d\'un mulot.', 'On désigne des empreintes qu\'on a sous les yeux, « celles-là » ; au singulier, « cette empreinte ». Rien ne les possède : c\'est « ces ».'),
    CE('h5-ani-306', 3, T, '', 'C\'est', 'la vétérinaire de la clinique voisine, et non le fermier, qui vaccine les chiots.', 'On peut dire « cela est la vétérinaire… qui vaccine les chiots » : la phrase met une personne en relief, donc « c\'est ».'),
    CE('h5-ani-307', 3, T, 'Attiré par le parfum sucré de la lavande, le papillon', 's\'est', 'posé sur une fleur.', 'Avec « je », on dirait « je me suis posé » : c\'est le verbe « se poser », donc « s\'est ».'),
    CE('h5-ani-308', 3, T, 'Le perroquet gris du Gabon, très doué pour l\'imitation,', 'sait', 'reproduire la sonnerie du téléphone.', 'Une précision sépare le sujet du verbe. On peut dire « le perroquet savait reproduire » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ani-309', 3, T, 'Infatigable, le castor abat les troncs grâce à', 'ses', 'incisives orange qui ne cessent jamais de pousser.', 'Les incisives sont au castor : on dirait « son incisive ». Devant ce nom pluriel, c\'est « ses ».'),
    CE('h5-ani-310', 3, T, 'Un groupe de loups qui chassent ensemble,', 'c\'est', 'ce qu\'on appelle une meute.', 'On peut dire « cela est ce qu\'on appelle une meute » : on présente un mot, donc « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-ani-401', 4, T, 'C\'est la fête à la mare : le canard', 's\'est', 'lancé dans l\'eau en premier.', 'Le premier « c\'est » veut dire « cela est ». Ici, c\'est le verbe « se lancer » (je me suis lancé) : « s\'est ».'),
    CS('h5-ani-402', 4, T, 'Le soigneur, qui connaît bien ses animaux, nous présente', 'ces', 'tortues-là.', '« Ses animaux » sont au soigneur. Mais on montre les tortues-là : au singulier, « cette tortue-là ». C\'est « ces ».'),
    CE('h5-ani-403', 4, T, 'Le chat', 'sait', 'que c\'est l\'heure de la gamelle.', 'On peut dire « le chat savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-ani-404', 4, T, 'Ces moutons-là sont à Léo, qui garde aussi', 'ses', 'chèvres et son âne.', 'Le premier « ces » montre les moutons. Ici, on dirait « sa chèvre », comme « son âne » : ce sont celles de Léo. C\'est « ses ».'),
    CE('h5-ani-405', 4, T, 'La chouette s\'est réveillée :', 'c\'est', 'à la nuit tombée qu\'elle sort de son arbre.', '« S\'est réveillée » vient de « se réveiller ». Ensuite, on peut dire « cela est à la nuit tombée » : c\'est « c\'est ».'),
    CS('h5-ani-406', 4, T, 'Au fond du terrier, la marmotte qui dormait depuis octobre', 's\'est', 'réveillée.', 'Le verbe est loin de « la marmotte » : c\'est « se réveiller » (je me suis réveillé). On écrit « s\'est ».'),
    CE('h5-ani-407', 4, T, 'C\'est l\'heure du bain : l\'éléphant arrose', 'ses', 'oreilles et son dos avec sa trompe.', 'On peut dire « son oreille », comme « son dos » : ce sont les oreilles de l\'éléphant. Devant ce nom pluriel, c\'est « ses ».'),
    CS('h5-ani-408', 4, T, 'Bien qu\'elle se soit envolée au crépuscule, la chauve-souris n\'est pas un oiseau :', 'c\'est', 'un mammifère.', '« Se soit envolée » vient du verbe « s\'envoler ». Ici, on peut dire « cela est un mammifère » : on présente l\'animal, donc « c\'est ».'),
    CE('h5-ani-409', 4, T, 'Ma cousine, qui passe ses vacances dans une ferme,', 'sait', 'traire les chèvres.', 'Le verbe est loin de « ma cousine » : on peut dire « ma cousine savait traire ». C\'est le verbe savoir : « sait ».'),
    CE('h5-ani-410', 4, T, 'Ses ailes grandes ouvertes, l\'aigle', 's\'est', 'élevé au-dessus de la montagne.', '« Ses ailes » sont celles de l\'aigle. Ici, c\'est le verbe « s\'élever » : on dirait « je me suis élevé ». C\'est « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-ani-101', 1, T, 'Le merle chante un peu', 'plus tôt', 'que la veille.', 'On peut dire « un peu plus tard que la veille » : la phrase parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-ani-102', 1, T, 'Le soigneur des otaries arrive une heure', 'plus tôt', 'aujourd\'hui.', 'On peut dire « une heure plus tard » : il s\'agit de l\'heure d\'arrivée, donc « plus tôt ».'),
    PT('h6-ani-103', 1, T, 'Les cigognes sont revenues deux semaines', 'plus tôt', 'cette année.', 'On peut dire « deux semaines plus tard » : on parle de la date du retour, donc « plus tôt ».'),
    PT('h6-ani-104', 1, T, 'Le coq a chanté dix minutes', 'plus tôt', 'que le réveil.', 'On peut dire « dix minutes plus tard que le réveil » : on parle du moment, donc « plus tôt ».'),
    PT('h6-ani-105', 1, T, 'Les poussins sont sortis de l\'œuf un jour', 'plus tôt', 'que prévu.', 'On peut dire « un jour plus tard que prévu » : la phrase parle du temps, donc « plus tôt » en deux mots.'),
    PT('h6-ani-106', 1, T, 'Le koala est', 'plutôt', 'calme : il bouge très peu.', 'Cela veut dire « assez calme » : « le koala est plus tard calme » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-ani-107', 1, T, 'Pour nourrir les canards, apporte', 'plutôt', 'des graines que du pain.', 'Cela veut dire « de préférence » : « apporte plus tard des graines que du pain » ne va pas. C\'est « plutôt ».'),
    PT('h6-ani-108', 1, T, 'Ce chiot est', 'plutôt', 'timide avec les inconnus.', 'Cela veut dire « assez timide » : on ne peut pas dire « plus tard timide ». On écrit « plutôt » en un mot.'),
    PT('h6-ani-109', 1, T, 'La chouette sort', 'plutôt', 'la nuit que le jour.', 'Cela veut dire « de préférence la nuit » : « plus tard la nuit que le jour » ne va pas. C\'est « plutôt ».'),
    PT('h6-ani-110', 1, T, 'Mon lapin aime les carottes, ou', 'plutôt', 'leurs fanes vertes.', '« Ou plutôt » veut dire « ou mieux » : on corrige ce qu\'on vient de dire. « Ou plus tard » n\'a pas de sens ici.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-ani-201', 2, T, '', 'Quand', 'le vent glacial souffle sur la colline, les moutons se serrent les uns contre les autres.', 'On peut dire « lorsque le vent glacial souffle » : on parle du moment, donc « quand ».'),
    QQ('h6-ani-202', 2, T, 'Le vieux chien remue joyeusement la queue', 'quand', 'il entend la voiture de son maître.', 'On peut dire « lorsqu\'il entend la voiture » : c\'est le moment où le chien est content. On écrit « quand ».'),
    QQ('h6-ani-203', 2, T, 'À ton avis,', 'quand', 'les grenouilles pondent-elles leurs œufs ?', 'La question demande « à quel moment ? » : dans une question sur le temps, on écrit « quand ».'),
    QQ('h6-ani-204', 2, T, 'Les marmottes sifflent', 'quand', 'un promeneur s\'approche de leur terrier.', 'On peut dire « lorsqu\'un promeneur s\'approche » : ça marche, c\'est donc « quand ».'),
    QQ('h6-ani-205', 2, T, '', 'Quant', 'aux lamas, ces cousins du chameau, ils vivent dans les montagnes d\'Amérique du Sud.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des lamas ». On écrit « quant » avec un t.'),
    QQ('h6-ani-206', 2, T, 'La soigneuse s\'occupe des lions ;', 'quant', 'à son collègue, il nourrit les ours.', '« Lorsque à son collègue » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de lui ». C\'est « quant ».'),
    QQ('h6-ani-207', 2, T, 'Les zèbres boivent à la rivière, et', 'quant', 'aux girafes, elles écartent leurs pattes pour boire.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des girafes ». On écrit « quant ».'),
    QQ('h6-ani-208', 2, T, 'Voici le nouveau nichoir du jardin :', 'qu\'en', 'dis-tu ?', '« Qu\'en dis-tu ? » veut dire « que dis-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-209', 2, T, 'Les manchots empereurs ne vivent', 'qu\'en', 'Antarctique.', 'On peut dire « ils ne vivent que en Antarctique » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-210', 2, T, 'Le loir ne se réveille', 'qu\'en', 'avril, après son long sommeil.', 'On peut dire « il ne se réveille que en avril » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-ani-301', 3, T, 'Dès que les jours raccourcissent, les poules regagnent le poulailler bien', 'plus tôt', 'qu\'en été.', 'On peut dire « bien plus tard qu\'en été » : la phrase compare deux heures de coucher, donc « plus tôt » en deux mots.'),
    PT('h6-ani-302', 3, T, 'Pour approcher les biches, ne cours surtout pas : avance', 'plutôt', 'à pas lents, contre le vent.', 'Cela veut dire « à la place, de préférence » : au lieu de courir, on avance lentement. « Avance plus tard » n\'a pas de sens ici : « plutôt ».'),
    PT('h6-ani-303', 3, T, 'Le hamster, animal', 'plutôt', 'nocturne, n\'aime pas être dérangé en pleine journée.', 'Cela veut dire « assez, à peu près » nocturne : « un animal plus tard nocturne » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-ani-304', 3, T, 'Prévenue qu\'une vache allait mettre bas, la vétérinaire est arrivée à la ferme bien', 'plus tôt', 'que prévu.', 'On peut dire « bien plus tard que prévu » : on parle de l\'heure de son arrivée, donc « plus tôt ».'),
    PT('h6-ani-305', 3, T, 'Entre un poisson rouge et un lapin nain, Inès choisirait', 'plutôt', 'le lapin, plus câlin.', 'Cela veut dire « de préférence » : Inès préfère le lapin au poisson. « Choisirait plus tard le lapin » ne va pas : « plutôt ».'),
    QQ('h6-ani-306', 3, T, 'Le hérisson, d\'ordinaire si tranquille, se met en boule', 'quand', 'un chien curieux approche son museau.', 'On peut dire « lorsqu\'un chien approche son museau » : c\'est le moment où il se met en boule. On écrit « quand ».'),
    QQ('h6-ani-307', 3, T, 'Le guide nous a longuement parlé des tigres ;', 'quant', 'aux panthères, il nous a seulement montré leurs taches.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des panthères ». On écrit « quant ».'),
    QQ('h6-ani-308', 3, T, 'Dans les forêts d\'Europe, le cerf brame surtout', 'quand', 'arrive l\'automne.', 'Le sujet « l\'automne » est placé après le verbe. On peut dire « lorsque arrive l\'automne » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-ani-309', 3, T, 'Les lucioles, ces petits insectes lumineux, ne s\'allument guère', 'qu\'en', 'été, à la tombée de la nuit.', '« Ne… guère que » veut dire « presque seulement » : on peut dire « que en été ». C\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-310', 3, T, 'Personne ne sait exactement', 'quand', 'les baleines à bosse passeront au large de la côte.', 'On se demande « à quel moment » elles passeront : c\'est une question sur le temps, cachée dans la phrase. On écrit « quand ».'),

    // Palier 4 : pièges
    QQ('h6-ani-401', 4, T, 'Le chien aboie quand le facteur passe ;', 'quant', 'au chat, il ne bouge même pas.', 'Le premier « quand » veut dire « lorsque ». Le second est suivi de « au » : « pour ce qui est du chat ». C\'est « quant ».'),
    PT('h6-ani-402', 4, T, 'Plutôt que de traire ses vaches en pleine chaleur, le fermier se lève une heure', 'plus tôt', 'pour profiter de la fraîcheur.', '« Plutôt que » veut dire « au lieu de ». Ensuite, on peut dire « une heure plus tard » : on parle de l\'heure du lever, donc « plus tôt ».'),
    PT('h6-ani-403', 4, T, 'Ce chaton, qui dort plutôt le jour, se réveille ce soir une heure', 'plus tôt', 'que ses frères.', '« Plutôt le jour » veut dire « de préférence ». Mais on peut dire « plus tard que ses frères » : ici, « plus tôt ».'),
    QQ('h6-ani-404', 4, T, 'En Méditerranée, les tortues caouannes ne pondent sur les plages', 'qu\'en', 'été, quand le sable est bien chaud.', 'On peut dire « elles ne pondent que en été » : c\'est « que » + « en ». Plus loin, « quand » veut dire « lorsque ».'),
    PT('h6-ani-405', 4, T, 'Le paresseux, qui ne se réveille jamais plus tôt que nécessaire, est un animal', 'plutôt', 'lent.', '« Plus tôt que nécessaire » parle du moment. Ici, cela veut dire « assez lent » : « un animal plus tard lent » n\'a pas de sens. C\'est « plutôt ».'),
    QQ('h6-ani-406', 4, T, 'Les rouges-gorges restent chez nous l\'hiver ; les cigognes,', 'quant', 'à elles, s\'envolent vers l\'Afrique.', 'Le mot est loin du début, mais il est suivi de « à » : « pour ce qui est des cigognes ». On écrit « quant ».'),
    PT('h6-ani-407', 4, T, 'Ne donne jamais de lait au hérisson, ni tôt le matin ni le soir : offre-lui', 'plutôt', 'une coupelle d\'eau.', '« Tôt le matin » parle du moment, mais ici le mot veut dire « à la place » : on choisit l\'eau au lieu du lait. C\'est « plutôt ».'),
    QQ('h6-ani-408', 4, T, 'Quant au lapin, il bondit dans l\'herbe', 'quand', 'il est content.', '« Quant au lapin » veut dire « pour ce qui est du lapin ». Ici, on peut dire « lorsqu\'il est content » : « quand ».'),
    PT('h6-ani-409', 4, T, 'Le coq chante tôt, mais ce matin, il a chanté encore', 'plus tôt', '!', 'On peut dire « encore plus tard » : on parle du moment où le coq chante, donc « plus tôt » en deux mots.'),
    QQ('h6-ani-410', 4, T, 'Plutôt que de rester au nid, les jeunes cigognes s\'envolent', 'quand', 'elles sont prêtes.', '« Plutôt que » veut dire « au lieu de ». Ici, on peut dire « lorsqu\'elles sont prêtes » : c\'est « quand ».')
  ]);

  LettresBank.add('homo-7', [
    // Palier 1 : QCM tout / tous / toute / toutes
    TT('h7-ani-101', 1, T, 'Le hamster court dans sa roue', 'toute', 'la nuit.', '« La nuit » est un nom féminin singulier : on écrit « toute la nuit », avec un e.'),
    TT('h7-ani-102', 1, T, 'Le soigneur pèse les bébés singes', 'tous', 'les lundis.', '« Les lundis » est un nom masculin pluriel, avec « les » devant : on écrit « tous » avec un s.'),
    TT('h7-ani-103', 1, T, 'Le soir, le berger compte', 'tous', 'ses moutons.', '« Ses moutons » est masculin pluriel : on écrit « tous ses moutons », avec un s.'),
    TT('h7-ani-104', 1, T, 'Le chat a mangé', 'tout', 'le contenu de sa gamelle.', '« Le contenu » est un nom masculin singulier, avec « le » devant : on écrit « tout », sans s et sans e.'),
    TT('h7-ani-105', 1, T, 'Dans Le Vent dans les saules, le Rat passe', 'toute', 'la journée en barque.', '« La journée » est un nom féminin singulier : on écrit « toute la journée », avec un e.'),
    TT('h7-ani-106', 1, T, 'Le chien a creusé des trous dans', 'tout', 'le jardin.', '« Le jardin » est masculin singulier, avec « le » devant : on écrit « tout le jardin ».'),
    TT('h7-ani-107', 1, T, 'J\'ai appris le nom de', 'toutes', 'les vaches de la ferme.', '« Les vaches » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-ani-108', 1, T, 'Au printemps,', 'toutes', 'les brebis ont eu leurs agneaux.', '« Les brebis » est féminin pluriel (une brebis) : on écrit « toutes les brebis », avec -es.'),
    TT('h7-ani-109', 1, T, '', 'Tous', 'les oiseaux du jardin viennent boire à la fontaine.', '« Les oiseaux » est masculin pluriel, avec « les » devant : on écrit « tous les oiseaux ».'),
    TT('h7-ani-110', 1, T, '', 'Tout', 'le troupeau suit la vache qui porte la cloche.', '« Le troupeau » est un nom masculin singulier : on écrit « tout le troupeau », sans s.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-ani-201', 2, T, '', 'Quel', 'animal construit des barrages sur les rivières ?', '« Qu\'il animal » ne veut rien dire. Le mot va avec « animal », masculin singulier : on écrit « quel ».'),
    QE('h7-ani-202', 2, T, '', 'Quelle', 'est la couleur des flamants roses à leur naissance ?', 'Le mot va avec « la couleur », féminin singulier : on écrit « quelle ». « Qu\'il est la couleur » ne veut rien dire.'),
    QE('h7-ani-203', 2, T, 'Regarde ce paon qui fait la roue :', 'quel', 'plumage éblouissant !', 'Le mot va avec « plumage », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-ani-204', 2, T, '', 'Quelles', 'jolies taches sur le dos de ce faon !', 'Le mot va avec « taches », un nom féminin pluriel : on écrit « quelles », avec -les.'),
    QE('h7-ani-205', 2, T, 'Sais-tu', 'quelle', 'abeille pond les œufs dans la ruche ? La reine !', 'Le mot va avec « abeille », féminin singulier : on écrit « quelle ». « Qu\'il abeille » ne veut rien dire.'),
    QE('h7-ani-206', 2, T, 'Je ne me rappelle plus', 'quel', 'petit oiseau chante si tôt dans la haie.', 'Le mot va avec « oiseau », un nom masculin singulier : on écrit « quel ».'),
    QE('h7-ani-207', 2, T, 'Dans', 'quelles', 'forêts vivent les orangs-outans ?', 'Le mot va avec « forêts », féminin pluriel : on écrit « quelles ». « Dans qu\'il forêts » ne veut rien dire.'),
    QE('h7-ani-208', 2, T, 'La chienne remue la queue chaque fois', 'qu\'elle', 'voit son maître.', 'On peut dire « chaque fois qu\'il voit son maître » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-209', 2, T, 'La soigneuse dit', 'qu\'elle', 'a déjà nourri les flamants.', 'On peut dire « le soigneur dit qu\'il a déjà nourri » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-210', 2, T, '', 'Quelle', 'chance d\'apercevoir une biche et son faon à l\'orée de la forêt !', 'Le mot va avec « chance », un nom féminin singulier : on écrit « quelle chance ! ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-ani-301', 3, T, 'Du matin au soir, les abeilles butinent presque', 'toutes', 'les fleurs écloses du verger.', '« Les fleurs » est un nom féminin pluriel, même si « presque » s\'intercale : on écrit « toutes les fleurs », avec -es.'),
    TT('h7-ani-302', 3, T, 'Ce matin, accompagnée de deux guides,', 'toute', 'la classe a visité la ferme pédagogique.', '« La classe » est un nom féminin singulier : même si elle compte beaucoup d\'élèves, on écrit « toute la classe », avec un e.'),
    TT('h7-ani-303', 3, T, 'Le vétérinaire a examiné un à un', 'tous', 'les chevaux du centre équestre.', '« Les chevaux » (un cheval) est masculin pluriel, avec « les » devant : on écrit « tous » avec un s.'),
    TT('h7-ani-304', 3, T, 'Armé d\'une longue brosse, le soigneur récure', 'tout', 'le fond du bassin des otaries.', 'Le mot va avec « le fond », un nom masculin singulier, et non avec « otaries » : on écrit « tout », sans s.'),
    TT('h7-ani-305', 3, T, 'Chaque automne, les grues cendrées traversent', 'toute', 'la France en grands vols bruyants pour hiverner en Espagne.', '« La France » est un nom féminin singulier, avec « la » devant : on écrit « toute », même si « les grues » est au pluriel.'),
    QE('h7-ani-306', 3, T, '', 'Quel', 'drôle de cri pousse le hibou grand-duc au cœur de la nuit ?', 'Le mot va avec « cri », masculin singulier, même si « drôle de » s\'intercale : on écrit « quel ».'),
    QE('h7-ani-307', 3, T, 'La jument hennit doucement dès', 'qu\'elle', 'aperçoit son poulain au fond du pré.', 'On peut dire « dès qu\'il aperçoit son poulain » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-308', 3, T, 'Devine', 'quelles', 'graines les mésanges préfèrent picorer en hiver.', 'Le mot va avec « graines », un nom féminin pluriel : on écrit « quelles ». « Devine qu\'elles graines » ne veut rien dire.'),
    QE('h7-ani-309', 3, T, 'À', 'quelle', 'heure les soigneurs du zoo servent-ils leur repas aux pandas ?', 'Le mot va avec « heure », féminin singulier : on écrit « quelle ». « À qu\'elle heure » ne veut rien dire.'),
    QE('h7-ani-310', 3, T, 'Étendue au soleil, la vieille chatte ronronne si fort parce', 'qu\'elle', 'est heureuse.', 'On peut dire « le chat ronronne parce qu\'il est heureux » : c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-ani-401', 4, T, 'Quelle surprise : la tortue sort la tête dès', 'qu\'elle', 'sent la salade !', '« Quelle surprise » va avec un nom. Ici, on peut dire « dès qu\'il sent la salade » : c\'est « qu\'elle ».'),
    TT('h7-ani-402', 4, T, 'Toute la journée, le perroquet répète', 'tous', 'les mots qu\'il entend.', '« Toute la journée » est au féminin. Mais « les mots » est masculin pluriel : on écrit « tous les mots ».'),
    QE('h7-ani-403', 4, T, 'Ma tante a une ferme, et je crois', 'qu\'elle', 'élève aussi des ânes.', 'On peut dire « mon oncle a une ferme, je crois qu\'il élève des ânes » : c\'est « que » + « elle », donc « qu\'elle ».'),
    TT('h7-ani-404', 4, T, 'Dans la ruche, les jeunes ouvrières nourrissent', 'toutes', 'les larves, même celles des futurs mâles.', 'Attention à « mâles » : le mot va avec « les larves », un nom féminin pluriel (une larve). On écrit « toutes les larves ».'),
    QE('h7-ani-405', 4, T, '', 'Quelle', 'longue et belle migration font les hirondelles chaque année !', 'Le nom est loin : « migration », féminin singulier. On écrit « quelle migration ! », avec -le.'),
    TT('h7-ani-406', 4, T, 'Mes amies et moi avons nourri', 'tous', 'les canards de la mare.', 'Attention : « mes amies » est féminin, mais le mot va avec « les canards », masculin pluriel. C\'est « tous ».'),
    QE('h7-ani-407', 4, T, 'Elle se demande', 'quelles', 'drôles de petites bêtes vivent sous les pierres.', 'Ce n\'est pas « qu\'elle » : le mot va avec « bêtes », un nom féminin pluriel loin derrière. On écrit « quelles ».'),
    TT('h7-ani-408', 4, T, 'Le berger et son chien rentrent', 'toutes', 'les brebis à la bergerie.', 'Le berger et le chien sont masculins, mais le mot va avec « les brebis », féminin pluriel : « toutes ».'),
    TT('h7-ani-409', 4, T, 'Tout est calme : le soigneur a rentré', 'tous', 'les lamas pour la nuit.', 'Le premier « tout » est seul. Ici, le mot va avec « les lamas », masculin pluriel : on écrit « tous ».'),
    QE('h7-ani-410', 4, T, 'Tous les élèves veulent savoir', 'quelle', 'est la taille d\'un éléphant d\'Afrique.', 'Le mot va avec « la taille », féminin singulier : on écrit « quelle ». « Savoir qu\'il est la taille » ne va pas.')
  ]);

  LettresBank.add('homo-8', [
    // Palier 1 : QCM peu / peut / peux
    PP('h8-ani-101', 1, T, 'Le paresseux bouge très', 'peu', 'dans son arbre.', 'On ne peut pas dire « très pouvait » : le mot veut dire « pas beaucoup ». On écrit « peu », sans t.'),
    PP('h8-ani-102', 1, T, 'Il reste un', 'peu', 'de foin dans la mangeoire des chevaux.', '« Un pouvait de foin » ne veut rien dire : il reste « pas beaucoup » de foin. On écrit « peu ».'),
    PP('h8-ani-103', 1, T, 'La chienne Kachtanka', 'peut', 'apprendre des tours.', 'On peut dire « Kachtanka pouvait apprendre des tours » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-ani-104', 1, T, 'Une girafe', 'peut', 'dormir debout pendant quelques minutes.', 'On peut dire « une girafe pouvait dormir » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-ani-105', 1, T, 'Avec ces jumelles, tu', 'peux', 'observer les écureuils.', 'On peut dire « tu pouvais observer » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-ani-106', 1, T, 'Je', 'peux', 'reconnaître le chant du coucou.', 'On peut dire « je pouvais reconnaître » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-107', 1, T, 'Le chiot est encore un', 'peu', 'maladroit sur ses pattes.', '« Un pouvait maladroit » ne veut rien dire : le chiot n\'est « pas très » maladroit. On écrit « peu ».'),
    PP('h8-ani-108', 1, T, 'Le caméléon', 'peut', 'changer de couleur.', 'On peut dire « le caméléon pouvait changer de couleur » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-ani-109', 1, T, 'Est-ce que je', 'peux', 'donner une carotte au poney ?', 'On peut dire « est-ce que je pouvais » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-110', 1, T, '', 'Peu', 'à peu, les têtards se transforment en grenouilles.', '« Peu à peu » veut dire « petit à petit ». « Pouvait à peu » ne veut rien dire : on écrit « peu ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-ani-201', 2, T, 'Contrairement au chat, le poisson rouge n\'a', 'ni', 'pattes ni moustaches.', 'On nie deux choses : ni pattes, ni moustaches. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-ani-202', 2, T, 'Ce chaton ne veut', 'ni', 'croquettes ni pâtée : il préfère jouer.', 'Le mot relie deux choses que le chaton refuse : les croquettes et la pâtée. On écrit « ni ».'),
    NY('h8-ani-203', 2, T, 'Sur sa branche, le hibou ne fait', 'ni', 'bruit ni mouvement.', 'On refuse deux choses : ni bruit, ni mouvement. « Ne… là » ne marche pas ici : c\'est « ni ».'),
    NY('h8-ani-204', 2, T, 'Les escargots n\'aiment', 'ni', 'le soleil brûlant ni le vent sec.', 'Le mot relie deux choses que les escargots n\'aiment pas. On ne peut pas dire « là » : c\'est « ni ».'),
    NY('h8-ani-205', 2, T, '', 'Ni', 'le vieux chat ni le jeune chien ne veulent sortir sous cette pluie battante.', 'Le mot relie deux animaux qui refusent de sortir : ni l\'un, ni l\'autre. On écrit « ni ».'),
    NY('h8-ani-206', 2, T, 'Le terrier du lapin est si étroit que le chien', 'n\'y', 'entre pas.', 'On peut dire « le chien n\'entre pas là » (dans le terrier) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-207', 2, T, 'Il fait froid dans la mare : les grenouilles', 'n\'y', 'chantent plus.', 'On peut dire « elles ne chantent plus là » (dans la mare) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-208', 2, T, 'Les hirondelles ont quitté le grenier : elles', 'n\'y', 'reviendront qu\'au printemps.', 'On peut dire « elles ne reviendront là qu\'au printemps » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-209', 2, T, 'Il', 'n\'y', 'a pas de pingouins au pôle Sud, seulement des manchots.', '« Il n\'y a pas » : c\'est « il y a » avec « ne… pas ». On écrit donc « ne » + « y », soit « n\'y ».'),
    NY('h8-ani-210', 2, T, 'La forêt est si calme qu\'on', 'n\'y', 'entend que les oiseaux.', 'On peut dire « on n\'entend là que les oiseaux » (dans la forêt) : c\'est « ne » + « y », donc « n\'y ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-ani-301', 3, T, 'Lancé à pleine vitesse, le guépard', 'peut', 'dépasser une voiture qui roule en ville.', 'On peut dire « le guépard pouvait dépasser » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-ani-302', 3, T, 'Si tu restes calme et que tu tends doucement la main, tu', 'peux', 'caresser la chèvre.', 'Le sujet « tu » revient après une longue condition. On peut dire « tu pouvais caresser » : avec « tu », on écrit « peux ».'),
    PP('h8-ani-303', 3, T, 'Grâce aux feuilles d\'eucalyptus qu\'il mâche, le koala boit', 'peu', 'd\'eau.', '« Le koala boit pouvait d\'eau » ne veut rien dire : il ne boit « pas beaucoup » d\'eau. On écrit « peu ».'),
    PP('h8-ani-304', 3, T, 'Le soigneur me demande si je', 'peux', 'l\'aider à nourrir les lamas.', 'Le sujet du verbe n\'est pas « le soigneur » mais « je ». On peut dire « si je pouvais l\'aider » : avec « je », on écrit « peux ».'),
    PP('h8-ani-305', 3, T, 'Sans bouger le reste de son corps, une chouette', 'peut', 'tourner la tête de trois quarts de tour.', 'On peut dire « une chouette pouvait tourner la tête » : c\'est le verbe pouvoir. On écrit « peut ».'),
    NY('h8-ani-306', 3, T, 'Pour échapper à ses ennemis, l\'escargot ne compte', 'ni', 'sur sa vitesse ni sur sa force, mais sur sa coquille.', 'Le mot relie deux choses niées : sa vitesse et sa force. « Là » ne marche pas ici : c\'est « ni ».'),
    NY('h8-ani-307', 3, T, 'Le blaireau a creusé un terrier tout neuf sous le chêne, mais il', 'n\'y', 'passe que ses journées.', 'On peut dire « il ne passe là que ses journées » (dans le terrier) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-308', 3, T, 'Recouverte d\'une épaisse couche de glace, la mare est déserte : les canards', 'n\'y', 'barbotent plus depuis une semaine.', 'On peut dire « ils ne barbotent plus là » (dans la mare) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-309', 3, T, 'Malgré ses cris insistants, le perroquet ne doit recevoir', 'ni', 'chocolat ni avocat, deux aliments toxiques pour lui.', 'Le mot relie deux aliments interdits au perroquet : le chocolat et l\'avocat. On écrit « ni ».'),
    NY('h8-ani-310', 3, T, 'Les chauves-souris ont choisi cette grotte parce que les promeneurs', 'n\'y', 'entrent jamais.', 'On peut dire « les promeneurs n\'entrent jamais là » (dans la grotte) : c\'est « ne » + « y », donc « n\'y ».'),

    // Palier 4 : pièges
    NY('h8-ani-401', 4, T, 'Il n\'y a dans ce pré', 'ni', 'vache ni cheval, seulement des moutons.', '« Il n\'y a » veut dire « il y a » avec « ne ». Ensuite, on refuse deux choses : ni vache, ni cheval. C\'est « ni ».'),
    PP('h8-ani-402', 4, T, '', 'Peut', '-être que la chouette dort dans ce vieux chêne.', '« Peut-être » s\'écrit avec un t : on pourrait dire « pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-ani-403', 4, T, 'Un peu plus loin, tu', 'peux', 'voir le nid des cigognes.', '« Un peu » veut dire « pas beaucoup ». Ici, on dit « tu pouvais voir » : avec « tu », c\'est « peux ».'),
    NY('h8-ani-404', 4, T, 'Ni le renard ni le blaireau ne vivent dans ce terrier : il', 'n\'y', 'a que des lapins.', 'Les deux « ni » relient le renard et le blaireau. Ici, « il n\'y a que » : c\'est « ne » + « y », donc « n\'y ».'),
    PP('h8-ani-405', 4, T, 'L\'abeille, qui pèse pourtant très peu,', 'peut', 'porter beaucoup de pollen.', 'Le verbe est loin de « l\'abeille » : on peut dire « l\'abeille pouvait porter ». C\'est « peut », avec un t.'),
    NY('h8-ani-406', 4, T, 'Le petit singe, qui n\'y voit rien dans le noir, ne lâche', 'ni', 'sa mère ni sa banane.', '« N\'y voit rien » vient de « ne… y ». Ici, le mot relie deux choses que le petit singe garde : sa mère et sa banane. C\'est « ni ».'),
    PP('h8-ani-407', 4, T, 'Peut-être reviendrai-je demain, mais ce soir je ne', 'peux', 'pas rester : mon poney m\'attend.', '« Peut-être » prend un t. Ici, le sujet est « je » : « je ne pouvais pas rester ». Avec « je », on écrit « peux », avec un x.'),
    PP('h8-ani-408', 4, T, 'Ce chaton mange peu, mais il', 'peut', 'dormir seize heures par jour.', '« Mange peu » veut dire « pas beaucoup ». Ici, on dit « il pouvait dormir » : c\'est « peut ».'),
    NY('h8-ani-409', 4, T, 'Le hérisson dort sous ce tas de bois, car personne', 'n\'y', 'vient le déranger.', 'On peut dire « personne ne vient là le déranger » (sous le tas de bois) : c\'est « n\'y ».'),
    NY('h8-ani-410', 4, T, 'Ce champ n\'a ni arbres ni haies, alors les oiseaux', 'n\'y', 'font pas leur nid.', 'Les deux « ni » relient les arbres et les haies. Ici, « ils ne font pas leur nid là » : c\'est « n\'y ».')
  ]);
})();
