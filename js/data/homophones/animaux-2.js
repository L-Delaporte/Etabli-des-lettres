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
    CS('h5-ani-107', 1, T, 'Ce petit oiseau à la gorge orange,', 'c\'est', 'un rouge-gorge.', 'On peut dire « cela est un rouge-gorge » : on présente l\'oiseau, on écrit donc « c\'est ».'),
    CS('h5-ani-108', 1, T, 'Ce matin, la grenouille', 's\'est', 'cachée sous une feuille de nénuphar.', 'C\'est le verbe « se cacher » : on dirait « je me suis caché ». On écrit donc « s\'est ».'),
    CS('h5-ani-109', 1, T, 'Tu entends', 'ces', 'grillons-là qui chantent dans l\'herbe ?', 'On montre les grillons, ceux-là. Au singulier, on dirait « ce grillon-là » : c\'est donc « ces ».'),
    CS('h5-ani-110', 1, T, 'Le vétérinaire range', 'ses', 'outils dans sa sacoche.', 'On peut dire « son outil », comme « sa sacoche » : les outils sont au vétérinaire, ce sont les siens. C\'est « ses ».'),

    // Palier 2 : saisie c'est / s'est / sait / ses
    CE('h5-ani-201', 2, T, '', 'C\'est', 'au printemps que les hirondelles reviennent chez nous.', 'On peut dire « cela est au printemps que… » : la phrase présente un moment, donc « c\'est ».'),
    CE('h5-ani-202', 2, T, 'Le panda mange surtout du bambou :', 'c\'est', 'son aliment préféré.', 'On peut dire « cela est son aliment préféré » : on présente le bambou, c\'est donc « c\'est ».'),
    CE('h5-ani-203', 2, T, 'Mon animal préféré,', 'c\'est', 'le panda roux.', 'On peut dire « mon animal préféré, cela est le panda roux » : ça marche, on écrit « c\'est ».'),
    CE('h5-ani-204', 2, T, 'Le chaton', 's\'est', 'endormi au creux de mes bras.', 'Avec « je », on dirait « je me suis endormi » : c\'est le verbe « s\'endormir », donc « s\'est ».'),
    CE('h5-ani-205', 2, T, 'La biche', 's\'est', 'arrêtée au bord du chemin pour nous regarder.', 'C\'est le verbe « s\'arrêter » : on dirait « je me suis arrêté ». On écrit donc « s\'est ».'),
    CE('h5-ani-206', 2, T, 'Le lézard', 's\'est', 'installé sur une pierre chaude.', 'Avec « je », on dirait « je me suis installé » : c\'est le verbe « s\'installer », donc « s\'est ».'),
    CE('h5-ani-207', 2, T, 'La soigneuse', 'sait', 'reconnaître chaque girafe à ses taches.', 'On peut dire « la soigneuse savait reconnaître » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ani-208', 2, T, 'Le chien de berger', 'sait', 'rassembler les moutons en quelques minutes.', 'On peut dire « le chien savait rassembler les moutons » : c\'est le verbe savoir, on écrit « sait ».'),
    CE('h5-ani-209', 2, T, 'La poule rassemble', 'ses', 'poussins sous son aile.', 'On peut dire « son poussin », comme « son aile » : ce sont les poussins de la poule. Devant ce nom pluriel, c\'est « ses ».'),
    CE('h5-ani-210', 2, T, 'L\'éléphante protège', 'ses', 'petits avec sa trompe.', 'On peut dire « son petit », comme « sa trompe » : ce sont les petits de l\'éléphante, les siens. On écrit « ses ».'),

    // Palier 3 : saisie, 5 ces / ses puis 5 c'est / s'est
    CS('h5-ani-301', 3, T, 'Le fermier m\'a dit que', 'ces', 'vaches-là donnent beaucoup de lait.', 'On montre des vaches précises, celles-là. Au singulier, on dirait « cette vache-là » : c\'est « ces ».'),
    CS('h5-ani-302', 3, T, 'L\'écureuil cache', 'ses', 'noisettes dans son arbre préféré.', 'On peut dire « sa noisette », comme « son arbre » : ce sont les noisettes de l\'écureuil. On écrit « ses ».'),
    CS('h5-ani-303', 3, T, 'Le dauphin dort avec un œil ouvert :', 'c\'est', 'sa façon de rester attentif.', 'On peut dire « cela est sa façon de rester attentif » : on présente une habitude, c\'est donc « c\'est ».'),
    CS('h5-ani-304', 3, T, 'L\'ours brun', 's\'est', 'réveillé au début du printemps.', 'C\'est le verbe « se réveiller » : on dirait « je me suis réveillé ». On écrit donc « s\'est ».'),
    CS('h5-ani-305', 3, T, 'Dans la neige,', 'ces', 'petites traces-là sont celles d\'un lapin.', 'On montre les traces du doigt, celles-là. Au singulier, on dirait « cette trace-là » : c\'est « ces ».'),
    CE('h5-ani-306', 3, T, '', 'C\'est', 'la vétérinaire qui vaccine les chiots de la ferme.', 'On peut dire « cela est la vétérinaire qui vaccine… » : on présente quelqu\'un, donc « c\'est ».'),
    CE('h5-ani-307', 3, T, 'Le papillon', 's\'est', 'posé sur la fleur de lavande.', 'Avec « je », on dirait « je me suis posé » : c\'est le verbe « se poser », donc « s\'est ».'),
    CE('h5-ani-308', 3, T, 'Le perroquet', 'sait', 'imiter le bruit de la sonnette.', 'On peut dire « le perroquet savait imiter » : c\'est le verbe savoir, donc « sait ».'),
    CE('h5-ani-309', 3, T, 'Le castor ronge le bois avec', 'ses', 'grandes dents orange et sa mâchoire puissante.', 'On peut dire « sa dent », comme « sa mâchoire » : ce sont les dents du castor, les siennes. C\'est « ses ».'),
    CE('h5-ani-310', 3, T, 'Un groupe de loups,', 'c\'est', 'une meute.', 'On peut dire « un groupe de loups, cela est une meute » : on présente un mot, donc « c\'est ».'),

    // Palier 4 : pièges
    CE('h5-ani-401', 4, T, 'C\'est la fête à la mare : le canard', 's\'est', 'lancé dans l\'eau en premier.', 'Le premier « c\'est » veut dire « cela est ». Ici, c\'est le verbe « se lancer » (je me suis lancé) : « s\'est ».'),
    CS('h5-ani-402', 4, T, 'Le soigneur, qui connaît bien ses animaux, nous présente', 'ces', 'tortues-là.', '« Ses animaux » sont au soigneur. Mais on montre les tortues-là : au singulier, « cette tortue-là ». C\'est « ces ».'),
    CE('h5-ani-403', 4, T, 'Le chat', 'sait', 'que c\'est l\'heure de la gamelle.', 'On peut dire « le chat savait que… » : c\'est le verbe savoir, donc « sait ». Plus loin, « c\'est » veut dire « cela est ».'),
    CS('h5-ani-404', 4, T, 'Ces moutons-là sont à Léo, qui garde aussi', 'ses', 'chèvres et son âne.', 'Le premier « ces » montre les moutons. Ici, on dirait « sa chèvre », comme « son âne » : ce sont celles de Léo. C\'est « ses ».'),
    CE('h5-ani-405', 4, T, 'La chouette s\'est réveillée :', 'c\'est', 'à la nuit tombée qu\'elle sort de son arbre.', '« S\'est réveillée » vient de « se réveiller ». Ensuite, on peut dire « cela est à la nuit tombée » : c\'est « c\'est ».'),
    CS('h5-ani-406', 4, T, 'Au fond du terrier, la marmotte qui dormait depuis octobre', 's\'est', 'réveillée.', 'Le verbe est loin de « la marmotte » : c\'est « se réveiller » (je me suis réveillé). On écrit « s\'est ».'),
    CE('h5-ani-407', 4, T, 'C\'est l\'heure du bain : l\'éléphant arrose', 'ses', 'oreilles et son dos avec sa trompe.', 'On peut dire « son oreille », comme « son dos » : ce sont les oreilles de l\'éléphant. Devant ce nom pluriel, c\'est « ses ».'),
    CS('h5-ani-408', 4, T, 'La chauve-souris vole la nuit, pourtant', 'c\'est', 'un mammifère et non un oiseau.', 'On peut dire « pourtant cela est un mammifère » : on présente la chauve-souris, donc « c\'est ».'),
    CE('h5-ani-409', 4, T, 'Ma cousine, qui passe ses vacances dans une ferme,', 'sait', 'traire les chèvres.', 'Le verbe est loin de « ma cousine » : on peut dire « ma cousine savait traire ». C\'est le verbe savoir : « sait ».'),
    CE('h5-ani-410', 4, T, 'Ses ailes grandes ouvertes, l\'aigle', 's\'est', 'élevé au-dessus de la montagne.', '« Ses ailes » sont celles de l\'aigle. Ici, c\'est le verbe « s\'élever » : on dirait « je me suis élevé ». C\'est « s\'est ».')
  ]);

  LettresBank.add('homo-6', [
    // Palier 1 : QCM plus tôt / plutôt
    PT('h6-ani-101', 1, T, 'Au printemps, le merle chante chaque matin un peu', 'plus tôt', 'que la veille.', 'On peut dire « un peu plus tard que la veille » : la phrase parle du moment, donc « plus tôt » en deux mots.'),
    PT('h6-ani-102', 1, T, 'Aujourd\'hui, le soigneur arrive une heure', 'plus tôt', 'pour préparer le repas des otaries.', 'On peut dire « une heure plus tard » : il s\'agit de l\'heure d\'arrivée, donc « plus tôt ».'),
    PT('h6-ani-103', 1, T, 'Cette année, les cigognes sont revenues deux semaines', 'plus tôt', 'que l\'an dernier.', 'On peut dire « deux semaines plus tard » : on parle de la date du retour, donc « plus tôt ».'),
    PT('h6-ani-104', 1, T, 'Ce matin, le coq a chanté dix minutes', 'plus tôt', 'que le réveil de la fermière.', 'On peut dire « dix minutes plus tard que le réveil » : on parle du moment, donc « plus tôt ».'),
    PT('h6-ani-105', 1, T, 'Les poussins sont sortis de l\'œuf un jour', 'plus tôt', 'que prévu.', 'On peut dire « un jour plus tard que prévu » : la phrase parle du temps, donc « plus tôt » en deux mots.'),
    PT('h6-ani-106', 1, T, 'Le koala est', 'plutôt', 'calme : il bouge très peu.', 'Cela veut dire « assez calme » : « le koala est plus tard calme » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-ani-107', 1, T, 'Pour nourrir les canards, apporte', 'plutôt', 'des graines que du pain.', 'Cela veut dire « de préférence » : « apporte plus tard des graines que du pain » ne va pas. C\'est « plutôt ».'),
    PT('h6-ani-108', 1, T, 'Ce chiot est', 'plutôt', 'timide avec les inconnus.', 'Cela veut dire « assez timide » : on ne peut pas dire « plus tard timide ». On écrit « plutôt » en un mot.'),
    PT('h6-ani-109', 1, T, 'La chouette sort', 'plutôt', 'la nuit que le jour.', 'Cela veut dire « de préférence la nuit » : « plus tard la nuit que le jour » ne va pas. C\'est « plutôt ».'),
    PT('h6-ani-110', 1, T, 'Mon lapin aime les carottes, ou', 'plutôt', 'leurs fanes vertes.', '« Ou plutôt » veut dire « ou mieux » : on corrige ce qu\'on vient de dire. « Ou plus tard » n\'a pas de sens ici.'),

    // Palier 2 : saisie quand / quant / qu'en
    QQ('h6-ani-201', 2, T, '', 'Quand', 'il fait froid, les moutons se serrent les uns contre les autres.', 'On peut dire « lorsqu\'il fait froid » : on parle du moment, donc « quand ».'),
    QQ('h6-ani-202', 2, T, 'Le chien remue la queue', 'quand', 'son maître rentre à la maison.', 'On peut dire « lorsque son maître rentre » : c\'est le moment où le chien est content. On écrit « quand ».'),
    QQ('h6-ani-203', 2, T, 'À ton avis,', 'quand', 'les grenouilles pondent-elles leurs œufs ?', 'La question demande « à quel moment ? » : dans une question sur le temps, on écrit « quand ».'),
    QQ('h6-ani-204', 2, T, 'Les marmottes sifflent', 'quand', 'un promeneur s\'approche de leur terrier.', 'On peut dire « lorsqu\'un promeneur s\'approche » : ça marche, c\'est donc « quand ».'),
    QQ('h6-ani-205', 2, T, '', 'Quant', 'aux lamas, ils vivent dans les montagnes d\'Amérique du Sud.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des lamas ». On écrit « quant » avec un t.'),
    QQ('h6-ani-206', 2, T, 'La soigneuse s\'occupe des lions ;', 'quant', 'à son collègue, il nourrit les ours.', '« Lorsque à son collègue » ne veut rien dire. Le mot est suivi de « à » : « pour ce qui est de lui ». C\'est « quant ».'),
    QQ('h6-ani-207', 2, T, 'Les zèbres boivent à la rivière, et', 'quant', 'aux girafes, elles écartent leurs pattes pour boire.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des girafes ». On écrit « quant ».'),
    QQ('h6-ani-208', 2, T, 'Voici le nouveau nichoir du jardin :', 'qu\'en', 'dis-tu ?', '« Qu\'en dis-tu ? » veut dire « que dis-tu de cela ? » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-209', 2, T, 'Les manchots empereurs ne vivent', 'qu\'en', 'Antarctique.', 'On peut dire « ils ne vivent que en Antarctique » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-210', 2, T, 'Le loir ne se réveille', 'qu\'en', 'avril, après son long sommeil.', 'On peut dire « il ne se réveille que en avril » : c\'est « que » + « en », donc « qu\'en ».'),

    // Palier 3 : saisie, 5 plus tôt / plutôt puis 5 quand / quant / qu'en
    PT('h6-ani-301', 3, T, 'En hiver, les poules se couchent', 'plus tôt', ', dès que le soleil disparaît.', 'On peut dire « les poules se couchent plus tard » : on parle de l\'heure, donc « plus tôt » en deux mots.'),
    PT('h6-ani-302', 3, T, 'Pour approcher les biches, marche', 'plutôt', 'sans bruit.', 'Cela veut dire « de préférence » : « marche plus tard sans bruit » n\'a pas de sens. On écrit « plutôt ».'),
    PT('h6-ani-303', 3, T, 'Le hamster est un animal', 'plutôt', 'actif la nuit.', 'Cela veut dire « assez actif » : « un animal plus tard actif » ne veut rien dire. On écrit « plutôt ».'),
    PT('h6-ani-304', 3, T, 'Ce matin, la vétérinaire est passée à la ferme', 'plus tôt', 'que d\'habitude.', 'On peut dire « plus tard que d\'habitude » : on parle de l\'heure de sa visite, donc « plus tôt ».'),
    PT('h6-ani-305', 3, T, 'Au lieu d\'un poisson rouge, Inès voudrait', 'plutôt', 'un lapin nain.', 'Cela veut dire « de préférence » : Inès choisit le lapin. « Voudrait plus tard un lapin » ne va pas : « plutôt ».'),
    QQ('h6-ani-306', 3, T, 'Le hérisson se roule en boule', 'quand', 'on le touche.', 'On peut dire « lorsqu\'on le touche » : c\'est le moment où il se roule en boule. On écrit « quand ».'),
    QQ('h6-ani-307', 3, T, 'Le guide nous a parlé des tigres et,', 'quant', 'aux panthères, il nous a montré leurs taches.', 'Le mot est suivi de « aux » : on veut dire « pour ce qui est des panthères ». On écrit « quant ».'),
    QQ('h6-ani-308', 3, T, 'Le cerf brame', 'quand', 'l\'automne arrive.', 'On peut dire « lorsque l\'automne arrive » : on parle du moment, c\'est donc « quand ».'),
    QQ('h6-ani-309', 3, T, 'On ne voit les lucioles briller', 'qu\'en', 'été, à la tombée de la nuit.', 'On peut dire « on ne les voit que en été » : c\'est « que » + « en », donc « qu\'en ».'),
    QQ('h6-ani-310', 3, T, 'Le guide nous dira', 'quand', 'les baleines passeront près du bateau.', 'Le guide dira « à quel moment » elles passeront : on parle du temps, on écrit donc « quand ».'),

    // Palier 4 : pièges
    QQ('h6-ani-401', 4, T, 'Le chien aboie quand le facteur passe ;', 'quant', 'au chat, il ne bouge même pas.', 'Le premier « quand » veut dire « lorsque ». Le second est suivi de « au » : « pour ce qui est du chat ». C\'est « quant ».'),
    PT('h6-ani-402', 4, T, 'Le fermier préfère traire les vaches une heure', 'plus tôt', ', avant le lever du soleil.', 'Attention à « préfère » ! On peut dire « une heure plus tard » : on parle de l\'heure, donc « plus tôt ».'),
    PT('h6-ani-403', 4, T, 'Ce chaton, qui dort plutôt le jour, se réveille ce soir une heure', 'plus tôt', 'que ses frères.', '« Plutôt le jour » veut dire « de préférence ». Mais on peut dire « plus tard que ses frères » : ici, « plus tôt ».'),
    QQ('h6-ani-404', 4, T, 'Les tortues marines ne pondent sur la plage', 'qu\'en', 'été, quand le sable est chaud.', 'On peut dire « elles ne pondent que en été » : c\'est « que » + « en ». Plus loin, « quand » veut dire « lorsque ».'),
    PT('h6-ani-405', 4, T, 'Le paresseux porte bien son nom : il est', 'plutôt', 'lent.', 'Cela veut dire « assez lent » : « il est plus tard lent » n\'a pas de sens. On écrit « plutôt » en un mot.'),
    QQ('h6-ani-406', 4, T, 'Les rouges-gorges restent chez nous l\'hiver ; les cigognes,', 'quant', 'à elles, s\'envolent vers l\'Afrique.', 'Le mot est loin du début, mais il est suivi de « à » : « pour ce qui est des cigognes ». On écrit « quant ».'),
    PT('h6-ani-407', 4, T, 'Ne donne pas de lait au hérisson : offre-lui', 'plutôt', 'de l\'eau.', 'Cela veut dire « de préférence » : on choisit l\'eau à la place du lait. « Offre-lui plus tard » ne va pas : « plutôt ».'),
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
    TT('h7-ani-105', 1, T, 'Le panda passe presque', 'toute', 'la journée à manger du bambou.', '« La journée » est un nom féminin singulier : on écrit « toute la journée », avec un e.'),
    TT('h7-ani-106', 1, T, 'Le chien a creusé des trous dans', 'tout', 'le jardin.', '« Le jardin » est masculin singulier, avec « le » devant : on écrit « tout le jardin ».'),
    TT('h7-ani-107', 1, T, 'J\'ai appris le nom de', 'toutes', 'les vaches de la ferme.', '« Les vaches » est un nom féminin pluriel : on écrit « toutes », avec un e et un s.'),
    TT('h7-ani-108', 1, T, 'Au printemps,', 'toutes', 'les brebis ont eu leurs agneaux.', '« Les brebis » est féminin pluriel (une brebis) : on écrit « toutes les brebis », avec -es.'),
    TT('h7-ani-109', 1, T, '', 'Tous', 'les oiseaux du jardin viennent boire à la fontaine.', '« Les oiseaux » est masculin pluriel, avec « les » devant : on écrit « tous les oiseaux ».'),
    TT('h7-ani-110', 1, T, '', 'Tout', 'le troupeau suit la vache qui porte la cloche.', '« Le troupeau » est un nom masculin singulier : on écrit « tout le troupeau », sans s.'),

    // Palier 2 : saisie quel / quelle / quelles / qu'elle
    QE('h7-ani-201', 2, T, '', 'Quel', 'animal construit des barrages sur les rivières ?', '« Qu\'il animal » ne veut rien dire. Le mot va avec « animal », masculin singulier : on écrit « quel ».'),
    QE('h7-ani-202', 2, T, '', 'Quelle', 'est la couleur des flamants roses à leur naissance ?', 'Le mot va avec « la couleur », féminin singulier : on écrit « quelle ». « Qu\'il est la couleur » ne veut rien dire.'),
    QE('h7-ani-203', 2, T, 'Regarde ce paon :', 'quel', 'magnifique plumage !', 'Le mot va avec « plumage », un nom masculin singulier : on écrit « quel », sans e.'),
    QE('h7-ani-204', 2, T, '', 'Quelles', 'jolies taches sur le dos de ce faon !', 'Le mot va avec « taches », un nom féminin pluriel : on écrit « quelles », avec -les.'),
    QE('h7-ani-205', 2, T, 'Sais-tu', 'quelle', 'abeille pond les œufs dans la ruche ? La reine !', 'Le mot va avec « abeille », féminin singulier : on écrit « quelle ». « Qu\'il abeille » ne veut rien dire.'),
    QE('h7-ani-206', 2, T, 'Je ne sais plus', 'quel', 'oiseau chante si tôt le matin.', 'Le mot va avec « oiseau », un nom masculin singulier : on écrit « quel ».'),
    QE('h7-ani-207', 2, T, 'Dans', 'quelles', 'forêts vivent les orangs-outans ?', 'Le mot va avec « forêts », féminin pluriel : on écrit « quelles ». « Dans qu\'il forêts » ne veut rien dire.'),
    QE('h7-ani-208', 2, T, 'La chienne remue la queue chaque fois', 'qu\'elle', 'voit son maître.', 'On peut dire « chaque fois qu\'il voit son maître » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-209', 2, T, 'La soigneuse dit', 'qu\'elle', 'a déjà nourri les flamants.', 'On peut dire « le soigneur dit qu\'il a déjà nourri » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-210', 2, T, '', 'Quelle', 'chance de voir une biche dans la forêt !', 'Le mot va avec « chance », un nom féminin singulier : on écrit « quelle chance ! ».'),

    // Palier 3 : saisie, 5 tout / tous puis 5 quel / qu'elle
    TT('h7-ani-301', 3, T, 'Les abeilles visitent', 'toutes', 'les fleurs du verger.', '« Les fleurs » est un nom féminin pluriel : on écrit « toutes les fleurs », avec -es.'),
    TT('h7-ani-302', 3, T, 'Ce matin,', 'toute', 'la classe a visité la ferme pédagogique.', '« La classe » est un nom féminin singulier : on écrit « toute la classe », avec un e.'),
    TT('h7-ani-303', 3, T, 'Le vétérinaire a examiné', 'tous', 'les chevaux du centre équestre.', '« Les chevaux » est masculin pluriel, avec « les » devant : on écrit « tous » avec un s.'),
    TT('h7-ani-304', 3, T, 'Le soigneur nettoie', 'tout', 'le bassin des otaries.', '« Le bassin » est un nom masculin singulier : on écrit « tout le bassin », sans s.'),
    TT('h7-ani-305', 3, T, 'Les oies cendrées traversent', 'toute', 'la France pour passer l\'hiver au sud.', '« La France » est un nom féminin singulier, avec « la » devant : on écrit « toute ».'),
    QE('h7-ani-306', 3, T, '', 'Quel', 'cri pousse le hibou la nuit ?', 'Le mot va avec « cri », masculin singulier : on écrit « quel ». « Qu\'il cri » ne veut rien dire.'),
    QE('h7-ani-307', 3, T, 'La jument hennit dès', 'qu\'elle', 'entend son poulain.', 'On peut dire « dès qu\'il entend son poulain » : c\'est « que » + « elle », donc « qu\'elle ».'),
    QE('h7-ani-308', 3, T, 'Devine', 'quelles', 'graines préfèrent les mésanges.', 'Le mot va avec « graines », un nom féminin pluriel : on écrit « quelles ».'),
    QE('h7-ani-309', 3, T, 'À', 'quelle', 'heure les pandas prennent-ils leur repas ?', 'Le mot va avec « heure », féminin singulier : on écrit « quelle ». « À qu\'il heure » ne veut rien dire.'),
    QE('h7-ani-310', 3, T, 'La chatte ronronne parce', 'qu\'elle', 'est contente.', 'On peut dire « le chat ronronne parce qu\'il est content » : c\'est « que » + « elle », donc « qu\'elle ».'),

    // Palier 4 : pièges
    QE('h7-ani-401', 4, T, 'Quelle surprise : la tortue sort la tête dès', 'qu\'elle', 'sent la salade !', '« Quelle surprise » va avec un nom. Ici, on peut dire « dès qu\'il sent la salade » : c\'est « qu\'elle ».'),
    TT('h7-ani-402', 4, T, 'Toute la journée, le perroquet répète', 'tous', 'les mots qu\'il entend.', '« Toute la journée » est au féminin. Mais « les mots » est masculin pluriel : on écrit « tous les mots ».'),
    QE('h7-ani-403', 4, T, 'Ma tante a une ferme, et je crois', 'qu\'elle', 'élève aussi des ânes.', 'On peut dire « mon oncle a une ferme, je crois qu\'il élève des ânes » : c\'est « que » + « elle », donc « qu\'elle ».'),
    TT('h7-ani-404', 4, T, 'Dans la ruche, les abeilles ouvrières nourrissent', 'toutes', 'les larves.', '« Les larves » est un nom féminin pluriel (une larve) : on écrit « toutes les larves », avec -es.'),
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
    PP('h8-ani-103', 1, T, 'Le colibri', 'peut', 'voler en marche arrière.', 'On peut dire « le colibri pouvait voler » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-ani-104', 1, T, 'Une girafe', 'peut', 'dormir debout pendant quelques minutes.', 'On peut dire « une girafe pouvait dormir » : c\'est le verbe pouvoir, avec « elle ». On écrit « peut ».'),
    PP('h8-ani-105', 1, T, 'Avec ces jumelles, tu', 'peux', 'observer les écureuils.', 'On peut dire « tu pouvais observer » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-ani-106', 1, T, 'Je', 'peux', 'reconnaître le chant du coucou.', 'On peut dire « je pouvais reconnaître » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-107', 1, T, 'Le chiot est encore un', 'peu', 'maladroit sur ses pattes.', '« Un pouvait maladroit » ne veut rien dire : le chiot n\'est « pas très » maladroit. On écrit « peu ».'),
    PP('h8-ani-108', 1, T, 'Le caméléon', 'peut', 'changer de couleur.', 'On peut dire « le caméléon pouvait changer de couleur » : c\'est le verbe pouvoir. On écrit « peut ».'),
    PP('h8-ani-109', 1, T, 'Est-ce que je', 'peux', 'donner une carotte au poney ?', 'On peut dire « est-ce que je pouvais » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-110', 1, T, '', 'Peu', 'à peu, les têtards se transforment en grenouilles.', '« Peu à peu » veut dire « petit à petit ». « Pouvait à peu » ne veut rien dire : on écrit « peu ».'),

    // Palier 2 : saisie ni / n'y
    NY('h8-ani-201', 2, T, 'Le poisson rouge n\'a', 'ni', 'pattes ni ailes.', 'On refuse deux choses : ni pattes, ni ailes. On ne peut pas ajouter « là » : c\'est « ni ».'),
    NY('h8-ani-202', 2, T, 'Ce chaton ne veut', 'ni', 'croquettes ni pâtée : il préfère jouer.', 'Le mot relie deux choses que le chaton refuse : les croquettes et la pâtée. On écrit « ni ».'),
    NY('h8-ani-203', 2, T, 'Sur sa branche, le hibou ne fait', 'ni', 'bruit ni mouvement.', 'On refuse deux choses : ni bruit, ni mouvement. « Ne… là » ne marche pas ici : c\'est « ni ».'),
    NY('h8-ani-204', 2, T, 'Les escargots n\'aiment', 'ni', 'le soleil brûlant ni le vent sec.', 'Le mot relie deux choses que les escargots n\'aiment pas. On ne peut pas dire « là » : c\'est « ni ».'),
    NY('h8-ani-205', 2, T, '', 'Ni', 'le chat ni le chien ne veulent sortir sous la pluie.', 'Le mot relie deux animaux qui refusent de sortir : ni l\'un, ni l\'autre. On écrit « ni ».'),
    NY('h8-ani-206', 2, T, 'Le terrier du lapin est si étroit que le chien', 'n\'y', 'entre pas.', 'On peut dire « le chien n\'entre pas là » (dans le terrier) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-207', 2, T, 'Il fait froid dans la mare : les grenouilles', 'n\'y', 'chantent plus.', 'On peut dire « elles ne chantent plus là » (dans la mare) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-208', 2, T, 'Les hirondelles ont quitté le grenier : elles', 'n\'y', 'reviendront qu\'au printemps.', 'On peut dire « elles ne reviendront là qu\'au printemps » : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-209', 2, T, 'Il', 'n\'y', 'a pas de pingouins au pôle Sud, seulement des manchots.', '« Il n\'y a pas » : c\'est « il y a » avec « ne… pas ». On écrit donc « ne » + « y », soit « n\'y ».'),
    NY('h8-ani-210', 2, T, 'La forêt est si calme qu\'on', 'n\'y', 'entend que les oiseaux.', 'On peut dire « on n\'entend là que les oiseaux » (dans la forêt) : c\'est « ne » + « y », donc « n\'y ».'),

    // Palier 3 : saisie, 5 peu / peut / peux puis 5 ni / n'y
    PP('h8-ani-301', 3, T, 'Le guépard', 'peut', 'courir plus vite qu\'une voiture en ville.', 'On peut dire « le guépard pouvait courir » : c\'est le verbe pouvoir, avec « il ». On écrit « peut ».'),
    PP('h8-ani-302', 3, T, 'Tu', 'peux', 'caresser la chèvre, elle est très douce.', 'On peut dire « tu pouvais caresser » : c\'est le verbe pouvoir. Avec « tu », on écrit « peux ».'),
    PP('h8-ani-303', 3, T, 'Les koalas boivent très', 'peu', 'd\'eau.', '« Très pouvait d\'eau » ne veut rien dire : ils ne boivent « pas beaucoup » d\'eau. On écrit « peu ».'),
    PP('h8-ani-304', 3, T, 'Le soigneur dit que je', 'peux', 'l\'aider à nourrir les lamas.', 'On peut dire « que je pouvais l\'aider » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-305', 3, T, 'Une chouette', 'peut', 'tourner la tête presque complètement.', 'On peut dire « une chouette pouvait tourner la tête » : c\'est le verbe pouvoir. On écrit « peut ».'),
    NY('h8-ani-306', 3, T, 'L\'escargot n\'est', 'ni', 'rapide ni bruyant.', 'Le mot relie deux choses que l\'escargot n\'est pas : rapide et bruyant. On écrit « ni ».'),
    NY('h8-ani-307', 3, T, 'Le blaireau a creusé un nouveau terrier : il', 'n\'y', 'dort que depuis hier.', 'On peut dire « il ne dort là que depuis hier » (dans le terrier) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-308', 3, T, 'La mare a gelé, alors les canards', 'n\'y', 'nagent pas aujourd\'hui.', 'On peut dire « ils ne nagent pas là » (dans la mare) : c\'est « ne » + « y », donc « n\'y ».'),
    NY('h8-ani-309', 3, T, 'Le perroquet ne doit manger', 'ni', 'chocolat ni avocat : c\'est mauvais pour lui.', 'Le mot relie deux aliments interdits au perroquet : le chocolat et l\'avocat. On écrit « ni ».'),
    NY('h8-ani-310', 3, T, 'Les chauves-souris aiment cette grotte et elles', 'n\'y', 'sont jamais dérangées.', 'On peut dire « elles ne sont jamais dérangées là » (dans la grotte) : c\'est « n\'y ».'),

    // Palier 4 : pièges
    NY('h8-ani-401', 4, T, 'Il n\'y a dans ce pré', 'ni', 'vache ni cheval, seulement des moutons.', '« Il n\'y a » veut dire « il y a » avec « ne ». Ensuite, on refuse deux choses : ni vache, ni cheval. C\'est « ni ».'),
    PP('h8-ani-402', 4, T, '', 'Peut', '-être que la chouette dort dans ce vieux chêne.', '« Peut-être » s\'écrit avec un t : on pourrait dire « pouvait être ». C\'est le verbe pouvoir.'),
    PP('h8-ani-403', 4, T, 'Un peu plus loin, tu', 'peux', 'voir le nid des cigognes.', '« Un peu » veut dire « pas beaucoup ». Ici, on dit « tu pouvais voir » : avec « tu », c\'est « peux ».'),
    NY('h8-ani-404', 4, T, 'Ni le renard ni le blaireau ne vivent dans ce terrier : il', 'n\'y', 'a que des lapins.', 'Les deux « ni » relient le renard et le blaireau. Ici, « il n\'y a que » : c\'est « ne » + « y », donc « n\'y ».'),
    PP('h8-ani-405', 4, T, 'L\'abeille, qui pèse pourtant très peu,', 'peut', 'porter beaucoup de pollen.', 'Le verbe est loin de « l\'abeille » : on peut dire « l\'abeille pouvait porter ». C\'est « peut », avec un t.'),
    NY('h8-ani-406', 4, T, 'Le petit singe ne lâche', 'ni', 'sa mère ni sa banane.', 'Le mot relie deux choses que le petit singe garde : sa mère et sa banane. On écrit « ni ».'),
    PP('h8-ani-407', 4, T, 'Je ne', 'peux', 'pas rester : mon poney m\'attend.', 'On peut dire « je ne pouvais pas rester » : c\'est le verbe pouvoir. Avec « je », on écrit « peux ».'),
    PP('h8-ani-408', 4, T, 'Ce chaton mange peu, mais il', 'peut', 'dormir seize heures par jour.', '« Mange peu » veut dire « pas beaucoup ». Ici, on dit « il pouvait dormir » : c\'est « peut ».'),
    NY('h8-ani-409', 4, T, 'Le hérisson dort sous ce tas de bois, car personne', 'n\'y', 'vient le déranger.', 'On peut dire « personne ne vient là le déranger » (sous le tas de bois) : c\'est « n\'y ».'),
    NY('h8-ani-410', 4, T, 'Ce champ n\'a ni arbres ni haies, alors les oiseaux', 'n\'y', 'font pas leur nid.', 'Les deux « ni » relient les arbres et les haies. Ici, « ils ne font pas leur nid là » : c\'est « n\'y ».')
  ]);
})();
