/** Thème aventure : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'aventure';
  const SA = LettresBank.maker('homo-9', 'sans-sen'), DA = LettresBank.maker('homo-9', 'dans-den');
  const ME = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QO = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SA('h9-ave-101', 1, T, 'Les explorateurs avancent', 'sans', 'bruit pour observer les singes.', 'Le contraire serait « avec bruit » : « sans » s\'oppose à « avec ». Ce n\'est ni un verbe ni un nombre, donc « sans ».'),
    SA('h9-ave-102', 1, T, 'Le campement est bien caché : on ne le trouve pas', 'sans', 'la carte au trésor.', 'On pourrait dire le contraire, « avec la carte » : « sans » s\'oppose à « avec ». On écrit donc « sans ».'),
    SA('h9-ave-103', 1, T, 'Ne pars jamais en montagne', 'sans', 'ta boussole et ta gourde.', '« Sans ta boussole » est le contraire de « avec ta boussole » : c\'est le petit mot « sans ».'),
    SA('h9-ave-104', 1, T, 'Le campement est rangé : les explorateurs', 's\'en', 'vont vers la montagne.', 'Avec « je », on dirait « je m\'en vais » : « s\'en » devient « m\'en ». C\'est donc « s\'en ».'),
    SA('h9-ave-105', 1, T, 'La carte de L\'Île au trésor est si belle que Noé', 's\'en', 'souviendra toute sa vie.', 'Avec « je », on dirait « je m\'en souviendrai » : « s\'en » devient « m\'en ». On écrit « s\'en ».'),
    SA('h9-ave-106', 1, T, 'La guide a trouvé un bâton solide, et elle', 's\'en', 'sert pour marcher.', 'Avec « je », on dirait « je m\'en sers pour marcher » : le test marche, c\'est « s\'en ».'),
    SA('h9-ave-107', 1, T, 'Au cœur de la jungle, Inès', 'sent', 'le doux parfum des orchidées.', 'On peut dire « Inès sentait le parfum » : c\'est le verbe sentir. On écrit « sent », avec un t.'),
    SA('h9-ave-108', 1, T, 'Près du feu de camp, on', 'sent', 'une bonne odeur de châtaignes grillées.', 'On peut dire « on sentait une bonne odeur » : c\'est le verbe sentir avec « on », donc « sent ».'),
    SA('h9-ave-109', 1, T, 'Le pont de lianes mesure presque', 'cent', 'mètres de long.', 'C\'est un nombre : le pont mesure presque 100 mètres. Le nombre 100 s\'écrit « cent ».'),
    SA('h9-ave-110', 1, T, 'Pour atteindre la grotte, nous montons', 'cent', 'vingt marches taillées dans la roche.', 'On compte les marches : cent vingt, c\'est 120. Le nombre 100 s\'écrit « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DA('h9-ave-201', 2, T, 'Cette nuit-là, nous avons dormi', 'dans', 'une cabane en bambou perchée au bord du fleuve.', '« Dans » dit où l\'on a dormi : à l\'intérieur de la cabane. Aucun verbe ne suit, donc on écrit « dans ».'),
    DA('h9-ave-202', 2, T, 'Selon la légende, le trésor du pirate est caché', 'dans', 'un coffre au fond de la grotte.', 'Le coffre est l\'endroit où se trouve le trésor : on écrit « dans ». « De cela » ne marcherait pas ici.'),
    DA('h9-ave-203', 2, T, 'Le bateau de ravitaillement ne viendra nous chercher que', 'dans', 'deux jours.', '« Dans deux jours » dit dans combien de temps le bateau viendra. Le petit mot « que » s\'intercale, mais aucun verbe ne suit : c\'est « dans ».'),
    DA('h9-ave-204', 2, T, 'Toute la journée, les singes hurleurs se balancent joyeusement', 'dans', 'les arbres au-dessus de nos têtes.', 'Les arbres sont l\'endroit où jouent les singes : on écrit « dans ». Il n\'y a pas de verbe juste après.'),
    DA('h9-ave-205', 2, T, 'Ces mangues sont si mûres que nous avons hâte', 'd\'en', 'goûter une.', 'Un verbe suit, « goûter » : on a hâte de goûter une de ces mangues. C\'est « de » + « en », donc « d\'en ».'),
    DA('h9-ave-206', 2, T, 'Le guide connaît bien la montagne, et il est ravi', 'd\'en', 'parler.', 'On peut dire « ravi de parler de cela » : « d\'en » est suivi du verbe « parler ». On écrit « d\'en ».'),
    DA('h9-ave-207', 2, T, 'Il reste des fruits secs : tu as le droit', 'd\'en', 'prendre une poignée.', 'On peut dire « le droit de prendre une poignée de ces fruits » : un verbe suit, donc « d\'en ».'),
    DA('h9-ave-208', 2, T, 'Cette grotte est immense : nous essayons', 'd\'en', 'dessiner le plan.', 'Un verbe suit, « dessiner » : on dessine le plan « de cela », de la grotte. On écrit « d\'en ».'),
    DA('h9-ave-209', 2, T, 'Pendant le camp d\'été, le petit Tom a perdu sa première', 'dent', 'de lait.', 'On parle d\'une partie de la bouche : « sa première dent » est un nom, même si « première » s\'intercale. On écrit « dent », avec un t.'),
    DA('h9-ave-210', 2, T, 'Dans la falaise, le guide nous montre une longue', 'dent', 'pointue de dinosaure.', '« Une longue dent » est un nom, comme celles de notre bouche : on écrit « dent ». Le « dans » du début dit où l\'on est.'),

    // Palier 3 : saisie, 5 sans / s'en puis 5 dans / d'en
    SA('h9-ave-301', 3, T, 'Malgré le vent qui faisait tanguer les planches, Mia a franchi le pont suspendu', 'sans', 'la moindre appréhension.', 'Mia a franchi le pont « pas avec » de l\'appréhension : le contraire serait « avec appréhension ». Aucun verbe ne suit : c\'est « sans ».'),
    SA('h9-ave-302', 3, T, 'Attiré par l\'odeur des biscuits, le perroquet multicolore', 's\'en', 'approche à petits pas prudents.', 'Le sujet est « le perroquet ». Avec « je », on dirait « je m\'en approche » : « s\'en » devient « m\'en ». C\'est « s\'en ».'),
    SA('h9-ave-303', 3, T, 'Penché sur les traces fraîches, le chien que dresse la guide', 'sent', 'la piste du renard.', 'Le sujet est « le chien », loin du trou. On peut dire « le chien sentait la piste » : c\'est le verbe sentir, « sent », avec un t.'),
    SA('h9-ave-304', 3, T, 'Ce galion englouti, que les plongeurs explorent, repose par', 'cent', 'mètres de fond depuis trois siècles.', 'C\'est un nombre : le galion repose à 100 mètres de profondeur. Le nombre 100 s\'écrit « cent ».'),
    SA('h9-ave-305', 3, T, 'Hugo consigne chaque étape du périple dans son carnet afin de', 's\'en', 'souvenir plus tard.', 'Avec « je », on dirait « afin de m\'en souvenir » : le test marche. « S\'en souvenir », c\'est se souvenir de cela, de ces étapes.'),
    DA('h9-ave-306', 3, T, 'D\'après le guide, l\'épais brouillard qui couvre la vallée se dissipera', 'dans', 'moins d\'une heure.', '« Dans moins d\'une heure » dit dans combien de temps le brouillard partira. Aucun verbe ne suit le mot : c\'est « dans ».'),
    DA('h9-ave-307', 3, T, 'Ce sentier côtier bordé de falaises vertigineuses est si beau que nous rêvions', 'd\'en', 'parcourir chaque recoin.', 'Un verbe suit, « parcourir » : on rêvait de parcourir chaque recoin de cela, du sentier nommé au début. C\'est « d\'en ».'),
    DA('h9-ave-308', 3, T, 'Jade a déniché, parmi les galets polis par les vagues, une', 'dent', 'de requin fossilisée.', '« Une » est loin du verbe, mais il annonce un nom : c\'est la dent d\'un requin. On l\'écrit avec un t, comme « dentiste ».'),
    DA('h9-ave-309', 3, T, '', 'Dans', 'cette grotte immense, chacun rêve d\'en découvrir les galeries secrètes.', '« Dans cette grotte » dit où l\'on est : aucun verbe ne suit, c\'est « Dans ». Le « d\'en » de la suite, lui, est suivi du verbe « découvrir ».'),
    DA('h9-ave-310', 3, T, 'Les myrtilles sauvages qui tapissent le sous-bois sont si sucrées que nous ne nous lassons pas', 'd\'en', 'cueillir.', 'Un verbe suit : on ne se lasse pas de cueillir de ces myrtilles, nommées loin au début. C\'est « de » + « en », donc « d\'en ».'),

    // Palier 4 : pièges
    SA('h9-ave-401', 4, T, 'Le renard a vu nos tentes, et il', 's\'en', 'éloigne sans se presser.', '« Sans » est déjà écrit. Pour le trou, on dirait « je m\'en éloigne » : c\'est « s\'en ».'),
    SA('h9-ave-402', 4, T, 'Nos amis marchent des heures', 'sans', 's\'en plaindre une seule fois.', '« S\'en plaindre » est déjà écrit. Le trou veut dire « pas avec » : c\'est le petit mot « sans ».'),
    DA('h9-ave-403', 4, T, 'Il reste des noisettes', 'dans', 'le sac : tu as le droit d\'en prendre.', 'Le sac est l\'endroit où sont les noisettes : c\'est « dans ». Le « d\'en » de la fin est suivi du verbe « prendre ».'),
    DA('h9-ave-404', 4, T, 'La grotte aux cristaux est célèbre : les guides de la région ne cessent', 'd\'en', 'parler.', 'Un verbe suit : « ne cessent de parler de cela ». On écrit « d\'en », même si on entend « dans ».'),
    SA('h9-ave-405', 4, T, 'Dans la grotte, on', 'sent', 'une fraîcheur agréable, sans le moindre courant d\'air.', 'On peut dire « on sentait une fraîcheur » : c\'est le verbe sentir. Le « sans » de la fin veut dire « pas avec ».'),
    SA('h9-ave-406', 4, T, 'Les cent explorateurs du club partent', 'sans', 'leur chef, qui les rejoindra demain.', 'Ils partent « pas avec » leur chef : c\'est « sans ». Le nombre « cent » est déjà écrit au début.'),
    DA('h9-ave-407', 4, T, 'Le gros crocodile du parc, que nous observons depuis le bateau, a perdu une', 'dent', ': elle repoussera bientôt.', '« Une dent » est un nom : c\'est une dent du crocodile, loin au début de la phrase. Les crocodiles en changent toute leur vie !'),
    DA('h9-ave-408', 4, T, 'Ce trésor, Lina en rêvait depuis longtemps : elle est fière', 'd\'en', 'avoir trouvé la clé.', 'Le mot est loin de « trésor », mais un verbe suit : « fière d\'avoir trouvé la clé de cela ». C\'est « d\'en ».'),
    SA('h9-ave-409', 4, T, 'Ce vieux sentier de montagne, mon grand-père', 's\'en', 'souvient très bien.', 'Le sentier est au début de la phrase, loin du trou. Avec « je », on dirait « je m\'en souviens » : c\'est « s\'en ».'),
    DA('h9-ave-410', 4, T, '', 'Dans', 'cent pas, nous arriverons au campement, sans aucun effort.', '« Dans cent pas » dit quand on arrivera. Le nombre « cent » et le petit mot « sans » sont déjà écrits.')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    ME('h10-ave-101', 1, T, 'Avant de grimper, je vérifie', 'mes', 'cordes et mon casque.', 'Au singulier, on dirait « ma corde », comme « mon casque » : ce sont les miennes. On écrit « mes ».'),
    ME('h10-ave-102', 1, T, 'J\'ai collé', 'mes', 'plus belles photos de la jungle dans mon carnet.', 'On peut dire « ma plus belle photo » : les photos sont à moi, ce sont les miennes. C\'est « mes ».'),
    ME('h10-ave-103', 1, T, 'Pendant le voyage en radeau,', 'mes', 'amis et moi chantons sous le soleil.', '« Mes amis » veut dire « les miens » : au singulier, on dirait « mon ami ». On écrit « mes ».'),
    ME('h10-ave-104', 1, T, 'La montée est longue,', 'mais', 'la vue sur la vallée est magnifique.', 'On peut dire « la montée est longue, pourtant la vue est magnifique » : le test marche, c\'est « mais ».'),
    ME('h10-ave-105', 1, T, 'Robinson Crusoé est seul,', 'mais', 'il s\'organise.', 'Deux idées s\'opposent : seul, pourtant bien organisé. On peut dire « pourtant » : on écrit « mais ».'),
    ME('h10-ave-106', 1, T, 'Nous avons cherché le coffre partout,', 'mais', 'il était sous nos pieds !', 'On peut dire « pourtant il était sous nos pieds » : le test marche, c\'est « mais ».'),
    ME('h10-ave-107', 1, T, 'Le guide', 'met', 'une bûche dans le feu de camp.', 'On peut dire « le guide mettait une bûche » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    ME('h10-ave-108', 1, T, 'Avant la pluie, Clara', 'met', 'sa cape imperméable.', 'On peut dire « Clara mettait sa cape » : c\'est le verbe mettre. Avec « elle », on écrit « met ».'),
    ME('h10-ave-109', 1, T, 'Je', 'mets', 'la boussole à plat dans ma main.', 'On peut dire « je mettais la boussole » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    ME('h10-ave-110', 1, T, 'Tu', 'mets', 'ta lampe frontale avant d\'entrer dans la grotte ?', 'On peut dire « tu mettais ta lampe » : c\'est le verbe mettre. Avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-ave-201', 2, T, 'Pour la nuit, nous plantons la tente', 'près', 'd\'un petit lac aux eaux turquoise.', '« Près d\'un lac » veut dire « pas loin d\'un lac ». On ne peut pas dire « prête d\'un lac » : c\'est « près ».'),
    PR('h10-ave-202', 2, T, 'La grotte des chauves-souris se trouve tout', 'près', 'de la cascade rugissante.','La grotte n\'est pas loin de la cascade : « près de ». Ce n\'est pas « préparé », donc on écrit « près ».'),
    PR('h10-ave-203', 2, T, 'Viens t\'asseoir', 'près', 'du feu pour te réchauffer.', '« Près du feu » veut dire « pas loin du feu ». Au féminin, « prête du feu » n\'a pas de sens : c\'est « près ».'),
    PR('h10-ave-204', 2, T, 'Mon frère est', 'prêt', 'à traverser la rivière en radeau.', 'On peut dire « ma sœur est prête à traverser » : cela veut dire préparé. On écrit « prêt », au masculin.'),
    PR('h10-ave-205', 2, T, 'Après deux heures d\'efforts, le campement est enfin', 'prêt', 'pour la nuit.', 'Le campement est préparé. On dirait « la tente est prête » : c\'est « prêt », au masculin singulier.'),
    PR('h10-ave-206', 2, T, 'Le capitaine se dit', 'prêt', 'à hisser la voile.', 'Le capitaine est préparé : on dirait « la capitaine est prête ». Devant « à », c\'est « prêt ».'),
    PR('h10-ave-207', 2, T, 'Ma tante, l\'alpiniste de la famille, est', 'prête', 'à escalader la falaise.', '« Ma tante » est féminin, et elle est préparée : on écrit « prête », avec un e, même si « l\'alpiniste de la famille » s\'intercale.'),
    PR('h10-ave-208', 2, T, 'La carte au trésor est enfin', 'prête', ': Léa a dessiné la croix rouge.', 'La carte est préparée, terminée. « Carte » est un nom féminin : on écrit « prête », avec un e.'),
    PR('h10-ave-209', 2, T, 'Les explorateurs sont', 'prêts', 'à partir dès l\'aube.', 'Les explorateurs sont préparés. Ils sont plusieurs, au masculin : on écrit « prêts », avec un s.'),
    PR('h10-ave-210', 2, T, 'Bien remplis et bien fermés, les sacs à dos sont', 'prêts', 'pour la grande randonnée.', 'Les sacs sont préparés. « Sacs » est masculin pluriel : on écrit « prêts », avec un s.'),

    // Palier 3 : saisie, 5 mes / mais puis 5 près / prêt
    ME('h10-ave-301', 3, T, 'Ces cailloux blancs, je les', 'mets', 'un à un à chaque croisement du sentier.', '« Les » s\'intercale, mais le sujet est « je » : on dirait « je les mettais ». Avec « je », on écrit « mets », avec un s.'),
    ME('h10-ave-302', 3, T, 'La traversée du marécage s\'annonçait éprouvante,', 'mais', 'nos guides connaissaient chaque passage sûr.', 'On peut dire « pourtant nos guides connaissaient chaque passage » : les deux idées s\'opposent. On écrit « mais ».'),
    ME('h10-ave-303', 3, T, 'Avant l\'ascension, j\'ai vérifié une à une', 'mes', 'cordes d\'escalade.', 'Au singulier, on dirait « ma corde d\'escalade » : ce sont les miennes. Devant le nom pluriel « cordes », on écrit « mes ».'),
    ME('h10-ave-304', 3, T, 'Chaque matin, le cuisinier de l\'expédition, un ancien marin,', 'met', 'la marmite sur les braises.', 'Le sujet est « le cuisinier », loin du trou : on dirait « il mettait la marmite ». Avec « il », on écrit « met ».'),
    ME('h10-ave-305', 3, T, 'Ce parchemin jauni date de plusieurs siècles,', 'mais', 'ses indications restent d\'une précision étonnante.', 'On peut dire « pourtant ses indications restent précises » : vieux, pourtant précis. Le test marche, c\'est « mais ».'),
    PR('h10-ave-306', 3, T, 'Imperturbable, un toucan au bec orangé s\'est perché tout', 'près', 'de nos hamacs suspendus.', 'Le toucan n\'est pas loin des hamacs : « près de ». On ne pourrait pas dire « prête de » : c\'est « près ».'),
    PR('h10-ave-307', 3, T, 'Le repas que mijote notre cuisinier depuis l\'après-midi sera bientôt', 'prêt', ': à vos gamelles !', 'Le sujet est « le repas », loin du trou : on dirait « la soupe sera bientôt prête ». Le repas sera préparé : « prêt », au masculin singulier.'),
    PR('h10-ave-308', 3, T, 'Équipée de sa lampe frontale et de ses gants, Nina se sent', 'prête', 'à s\'aventurer dans le gouffre.', 'Nina se sent préparée. C\'est une fille, comme le montre « équipée » : on écrit « prête », au féminin, avec un e.'),
    PR('h10-ave-309', 3, T, 'Les chamois, d\'une agilité surprenante, vivent', 'près', 'des crêtes enneigées.', '« Près des crêtes » veut dire « pas loin des crêtes ». Les chamois ne sont pas « préparés » : « près » ne change jamais, même après un nom pluriel.'),
    PR('h10-ave-310', 3, T, 'Leurs gilets bouclés et leurs pagaies en main, Paul et son cousin sont', 'prêts', 'à descendre le fleuve en pirogue.', 'Il y a deux sujets, « Paul et son cousin » : ils sont préparés tous les deux. Masculin pluriel : on écrit « prêts », avec un s.'),

    // Palier 4 : pièges
    ME('h10-ave-401', 4, T, 'Tu', 'mets', 'mes jumelles dans ton sac, mais tu gardes la boussole.', 'On peut dire « tu mettais » : c\'est le verbe mettre avec « tu », donc « mets ». « Mes » et « mais » sont déjà écrits.'),
    ME('h10-ave-402', 4, T, 'Le guide met', 'mes', 'affaires près du feu pour les sécher.', '« Mes affaires » : ce sont les miennes. Le « met » du début est le verbe mettre, il ne change rien au trou.'),
    PR('h10-ave-403', 4, T, 'Le refuge est tout', 'près', ', mais nous ne sommes pas encore prêts à dormir.', 'Le refuge n\'est pas loin : c\'est « près », qui ne change jamais. « Prêts », à la fin, veut dire préparés.'),
    PR('h10-ave-404', 4, T, 'Ma cousine, qui a passé l\'été dans la montagne, est', 'prête', 'à guider le groupe.', 'Le mot est loin de « ma cousine », mais c\'est elle qui est préparée : on écrit « prête », au féminin.'),
    PR('h10-ave-405', 4, T, 'Les grimpeurs, assis près du feu, sont', 'prêts', 'pour l\'ascension de demain.', '« Près du feu » est déjà écrit. Le trou parle des grimpeurs préparés : c\'est « prêts », au pluriel.'),
    ME('h10-ave-406', 4, T, 'Mon équipe est petite,', 'mais', 'mes coéquipiers sont rapides.', 'On peut dire « pourtant mes coéquipiers sont rapides » : c\'est « mais ». « Mes », juste après, veut dire « les miens ».'),
    ME('h10-ave-407', 4, T, 'Mon père, qui adore les volcans,', 'met', 'toujours sa carte dans sa poche.', 'Le sujet est « mon père », loin du trou : on dirait « il mettait ». Avec « il », on écrit « met ».'),
    PR('h10-ave-408', 4, T, 'Le bateau est', 'prêt', 'à partir : le capitaine attend près du quai.', 'Le bateau est préparé : on dirait « la barque est prête ». C\'est « prêt ». Le « près » de la fin veut dire « pas loin ».'),
    ME('h10-ave-409', 4, T, 'J\'ai rangé', 'mes', 'cartes au trésor, mais tu peux les regarder.', '« Mes cartes » : ce sont les miennes, au singulier « ma carte ». Le « mais » de la suite veut dire « pourtant ».'),
    PR('h10-ave-410', 4, T, 'Épuisé après dix heures de marche, Sami était', 'près', 'de renoncer quand le refuge apparut enfin.', 'Piège : « près de renoncer » veut dire « sur le point de renoncer ». C\'est « près », qui ne change jamais : on dit « prêt à », mais « près de ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QO('h11-ave-101', 1, T, '', 'Quoique', 'le sentier soit raide, nous chantons en montant.', 'On peut dire « bien que le sentier soit raide » : le test marche. On écrit « quoique » en un seul mot.'),
    QO('h11-ave-102', 1, T, 'Le radeau avance bien,', 'quoique', 'le courant soit faible.', 'On peut dire « bien que le courant soit faible » : ça marche, donc « quoique », en un mot.'),
    QO('h11-ave-103', 1, T, 'Nous continuons la marche,', 'quoique', 'la nuit tombe déjà.', 'On peut dire « bien que la nuit tombe déjà » : le test marche, on écrit « quoique » en un mot.'),
    QO('h11-ave-104', 1, T, 'La grotte est magnifique,', 'quoique', 'très humide.', 'On peut dire « bien que très humide » : le mot veut dire « bien que ». On écrit « quoique », en un seul mot.'),
    QO('h11-ave-105', 1, T, '', 'Quoique', 'nos sacs soient lourds, nous atteignons le sommet.', 'On peut dire « bien que nos sacs soient lourds » : le test marche. C\'est « quoique », en un mot.'),
    QO('h11-ave-106', 1, T, '', 'Quoi que', 'tu trouves dans la grotte, montre-le-moi.', 'Cela veut dire « quelle que soit la chose que tu trouves ». « Bien que tu trouves » n\'a pas de sens : deux mots.'),
    QO('h11-ave-107', 1, T, '', 'Quoi que', 'dise la carte, suivons d\'abord la rivière.', 'Cela veut dire « quelle que soit la chose que dise la carte » : on écrit « quoi que », en deux mots.'),
    QO('h11-ave-108', 1, T, 'Le guide sourit,', 'quoi que', 'nous lui demandions.', 'Cela veut dire « quelle que soit la chose que nous lui demandions » : on écrit « quoi que » en deux mots.'),
    QO('h11-ave-109', 1, T, '', 'Quoi que', 'tu emportes dans ton sac, n\'oublie pas la gourde.', 'Cela veut dire « quelle que soit la chose que tu emportes ». « Bien que tu emportes » n\'a pas de sens : deux mots.'),
    QO('h11-ave-110', 1, T, 'Nous serons heureux,', 'quoi que', 'nous découvrions au bout du chemin.', 'Cela veut dire « quelle que soit la chose que nous découvrions » : on écrit « quoi que », en deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-ave-201', 2, T, 'Le chien a flairé', 'quelque', 'chose sous le sable.', 'Dans « quelque chose », « quelque » s\'écrit en un mot et sans s, car il n\'est pas suivi du verbe « soit ».'),
    QL('h11-ave-202', 2, T, 'Le trésor est caché', 'quelque', 'part dans la jungle.', '« Quelque part » veut dire « à un endroit ». Pas de verbe « soit » après : « quelque » s\'écrit en un seul mot, sans s.'),
    QL('h11-ave-203', 2, T, 'Nous resterons au campement', 'quelque', 'temps avant de repartir.', '« Quelque temps » veut dire « un certain temps ». Devant un nom au singulier, on écrit « quelque », sans s.'),
    QL('h11-ave-204', 2, T, 'Il reste', 'quelques', 'biscuits au fond du sac.', '« Biscuits » est au pluriel, et cela veut dire « un petit nombre » : on écrit « quelques », avec un s.'),
    QL('h11-ave-205', 2, T, 'Dans', 'quelques', 'minutes, le soleil se lèvera sur la montagne.', '« Minutes » est au pluriel : il y en a un petit nombre. Devant un nom pluriel, c\'est « quelques ».'),
    QL('h11-ave-206', 2, T, 'Nous avons ramassé', 'quelques', 'coquillages pour décorer le radeau.', '« Coquillages » est au pluriel : un petit nombre de coquillages. On écrit « quelques », avec un s.'),
    QL('h11-ave-207', 2, T, '', 'Quel que', 'soit le temps, nous partirons à l\'aube.', 'Devant « soit », on écrit en deux mots. « Le temps » est masculin singulier : c\'est « quel que ».'),
    QL('h11-ave-208', 2, T, 'Nous suivrons la boussole,', 'quel que', 'soit le chemin.', 'Le verbe « soit » suit, donc deux mots. « Le chemin » est masculin singulier : on écrit « quel que ».'),
    QL('h11-ave-209', 2, T, '', 'Quelle que', 'soit la météo, le guide garde le sourire.', 'Devant « soit », deux mots. « La météo » est féminin singulier : on accorde, « quelle que ».'),
    QL('h11-ave-210', 2, T, 'Nous atteindrons le sommet,', 'quelle que', 'soit la hauteur de la montagne.', '« Soit » suit, donc deux mots. « La hauteur » est un nom féminin : on écrit « quelle que ».'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QO('h11-ave-301', 3, T, 'Ce pont de lianes tressées supporte sans broncher le poids des mules,', 'quoique', 'vieux de plus d\'un siècle.', 'Aucun verbe conjugué ne suit, mais on peut dire « bien que vieux de plus d\'un siècle » : le test marche. On écrit « quoique » en un seul mot.'),
    QO('h11-ave-302', 3, T, '', 'Quoi que', 'renferme ce coffre scellé, nous le confierons au musée de la ville.', 'Le sujet « ce coffre » est placé après le verbe. Cela veut dire « quelle que soit la chose que ce coffre renferme » : « quoi que », en deux mots.'),
    QO('h11-ave-303', 3, T, 'Les porteurs gardent le moral,', 'quoique', 'les provisions, entamées dès le deuxième jour, s\'amenuisent dangereusement.', 'On peut dire « bien que les provisions s\'amenuisent » : le test marche, même si le verbe est loin. C\'est « quoique », en un mot.'),
    QO('h11-ave-304', 3, T, 'Ne quitte jamais le sentier balisé,', 'quoi que', 'puissent te raconter les autres voyageurs.', 'Le sujet « les autres voyageurs » est à la fin. Cela veut dire « quelle que soit la chose que les voyageurs puissent te raconter » : « quoi que », en deux mots.'),
    QO('h11-ave-305', 3, T, '', 'Quoique', 'cette boussole ait appartenu à mon arrière-grand-père, elle indique encore fidèlement le nord.', 'On peut dire « bien que cette boussole ait appartenu à mon arrière-grand-père » : le test marche. On écrit « quoique » en un mot.'),
    QL('h11-ave-306', 3, T, 'Autour du campement, le guide a suspendu', 'quelques', 'vieilles lanternes en cuivre.', 'L\'adjectif « vieilles » s\'intercale, mais le nom « lanternes » est au pluriel : un petit nombre de lanternes. On écrit « quelques ».'),
    QL('h11-ave-307', 3, T, '', 'Quel que', 'soit le dénouement de notre longue quête, nous en garderons un souvenir ému.', 'Devant « soit », deux mots. Le nom qui compte est « le dénouement », masculin singulier, et non « quête » : on écrit « quel que », sans e.'),
    QL('h11-ave-308', 3, T, 'Le campement de base se dresse à', 'quelque', 'distance du glacier.', '« À quelque distance » veut dire « à une certaine distance ». Le nom « distance » est au singulier et aucun « soit » ne suit : « quelque », sans s.'),
    QL('h11-ave-309', 3, T, 'Nous atteindrons cette cité perdue,', 'quelle que', 'soit l\'ampleur des dangers qui nous guettent.', 'Devant « soit », deux mots. Le nom est « l\'ampleur » (on dit « une ampleur »), féminin singulier ; « dangers » vient après : « quelle que ».'),
    QL('h11-ave-310', 3, T, 'Le vieux marin connaît', 'quelques', 'rares et précieux secrets de navigation.', 'Deux adjectifs s\'intercalent, mais le nom « secrets » est au pluriel : un petit nombre de secrets. On écrit « quelques ».'),

    // Palier 4 : pièges
    QO('h11-ave-401', 4, T, '', 'Quoique', 'quelques nuages cachent le soleil, la vue est superbe.', 'On peut dire « bien que quelques nuages cachent le soleil » : c\'est « quoique ». « Quelques » est déjà écrit.'),
    QO('h11-ave-402', 4, T, '', 'Quoi que', 'tu fasses, prends quelques photos de la cascade !', '« Quelle que soit la chose que tu fasses » : le verbe « fasses » n\'a pas de complément. C\'est « quoi que ».'),
    QO('h11-ave-403', 4, T, 'Ils resteront au refuge quelque temps,', 'quoique', 'le ciel soit déjà bleu.', 'On peut dire « bien que le ciel soit déjà bleu » : c\'est « quoique », en un mot. Ici, « soit » ne change rien.'),
    QL('h11-ave-404', 4, T, '', 'Quelle que', 'soit l\'heure de l\'arrivée, nous fêterons la fin du voyage.', 'Attention : « l\'heure » cache son genre, mais on dit « une heure ». Le nom est féminin : « quelle que ».'),
    QL('h11-ave-405', 4, T, '', 'Quel que', 'soit l\'itinéraire choisi, la boussole nous guidera.', 'On dit « un itinéraire » : le nom est masculin, même caché derrière « l\' ». Devant « soit », c\'est « quel que ».'),
    QL('h11-ave-406', 4, T, 'Cette grotte, quoique sombre, cache', 'quelques', 'cristaux qui brillent.', '« Cristaux » est au pluriel : un petit nombre de cristaux. Le « quoique » d\'avant n\'y change rien : « quelques ».'),
    QL('h11-ave-407', 4, T, 'Le capitaine, quoique fatigué, garde le cap,', 'quel que', 'soit le vent.', '« Soit » suit, donc deux mots, et « le vent » est masculin singulier : « quel que ». « Quoique » est déjà écrit.'),
    QO('h11-ave-408', 4, T, 'Les explorateurs avancent,', 'quoi que', 'leur réserve la forêt.', 'Cela veut dire « quelle que soit la chose que la forêt leur réserve » : on écrit « quoi que », en deux mots.'),
    QL('h11-ave-409', 4, T, 'Ce sommet, le plus haut de la chaîne, culmine à', 'quelque', 'cinq mille mètres d\'altitude.', 'Piège : devant un nombre, « quelque » veut dire « environ » et ne prend jamais de s, même si « mètres » est au pluriel. Le sommet culmine à environ cinq mille mètres.'),
    QO('h11-ave-410', 4, T, 'Le petit radeau, que nous avons construit nous-mêmes, flotte très bien,', 'quoique', 'les vagues soient hautes.', 'Le mot est loin du début. On peut dire « bien que les vagues soient hautes » : on écrit « quoique » en un mot.')
  ]);

  // Terre 12 : toutes les cartes des terres 1 à 11, en saisie libre
  const AA = LettresBank.maker('homo-12', 'a-a'), EE = LettresBank.maker('homo-12', 'et-est');
  const SS = LettresBank.maker('homo-12', 'son-sont'), OO = LettresBank.maker('homo-12', 'on-ont');
  const OU = LettresBank.maker('homo-12', 'ou-ou'), CE = LettresBank.maker('homo-12', 'ce-se');
  const LA = LettresBank.maker('homo-12', 'la-la'), LE = LettresBank.maker('homo-12', 'leur-leurs');
  const CS = LettresBank.maker('homo-12', 'ces-ses'), CT = LettresBank.maker('homo-12', 'cest-sest');
  const PT = LettresBank.maker('homo-12', 'plus-tot'), QQ = LettresBank.maker('homo-12', 'quand-quant');
  const TT = LettresBank.maker('homo-12', 'tout-tous'), QE = LettresBank.maker('homo-12', 'quel-quelle');
  const PP = LettresBank.maker('homo-12', 'peu-peut'), NY = LettresBank.maker('homo-12', 'ni-ny');
  const S2 = LettresBank.maker('homo-12', 'sans-sen'), D2 = LettresBank.maker('homo-12', 'dans-den');
  const M2 = LettresBank.maker('homo-12', 'mes-mais'), P2 = LettresBank.maker('homo-12', 'pres-pret');
  const Q2 = LettresBank.maker('homo-12', 'quoique'), L2 = LettresBank.maker('homo-12', 'quelque');

  LettresBank.add('homo-12', [
    // Palier 1 : les sosies les plus courants
    AA('h12-ave-101', 1, T, 'Nous arrivons', 'à', 'la cascade après une heure de marche.', 'On ne peut pas dire « nous arrivons avait la cascade » : ce n\'est pas le verbe avoir. C\'est « à », avec un accent.'),
    EE('h12-ave-102', 1, T, 'La forêt', 'est', 'pleine de lianes et de fleurs.', 'On peut dire « la forêt était pleine de lianes » : c\'est le verbe être. On écrit « est ».'),
    SS('h12-ave-103', 1, T, 'Les tentes', 'sont', 'montées au pied de la colline.', 'On peut dire « les tentes étaient montées » : c\'est le verbe être. On écrit « sont », avec un t.'),
    OO('h12-ave-104', 1, T, 'Dans L\'Île mystérieuse, les naufragés', 'ont', 'tout à reconstruire.', 'On peut dire « les naufragés avaient tout à reconstruire » : c\'est le verbe avoir. On écrit « ont », avec un t.'),
    OU('h12-ave-105', 1, T, 'Pour traverser le lac, préfères-tu le radeau', 'ou', 'la pirogue ?', 'On peut dire « le radeau ou bien la pirogue » : c\'est un choix. On écrit « ou », sans accent.'),
    PP('h12-ave-106', 1, T, 'Il reste un', 'peu', 'd\'eau dans ma gourde.', '« Un peu d\'eau » veut dire « pas beaucoup ». « Un pouvait d\'eau » n\'a pas de sens : on écrit « peu ».'),
    M2('h12-ave-107', 1, T, 'Le chemin est étroit,', 'mais', 'il est sûr.', 'On peut dire « pourtant il est sûr » : les deux idées s\'opposent. On écrit « mais ».'),
    P2('h12-ave-108', 1, T, 'Nous pique-niquons', 'près', 'de la rivière.', '« Près de la rivière » veut dire « pas loin ». On ne dirait pas « prête de la rivière » : c\'est « près ».'),
    LE('h12-ave-109', 1, T, 'Les explorateurs racontent', 'leurs', 'découvertes au village.', '« Découvertes » est au pluriel : ils ont fait plusieurs découvertes. Devant un nom pluriel, c\'est « leurs ».'),
    CE('h12-ave-110', 1, T, 'Le soir, les randonneurs', 'se', 'reposent autour du feu.', 'On peut dire « je me repose » : c\'est un verbe en « se ». On écrit donc « se ».'),

    // Palier 2 : les sosies des terres 5 à 9
    TT('h12-ave-201', 2, T, 'Nous avons marché', 'toute', 'la matinée dans la jungle.', '« La matinée » est un nom féminin singulier : on écrit « toute la matinée », avec un e.'),
    QE('h12-ave-202', 2, T, '', 'Quel', 'trésor vont-ils trouver au fond de la grotte ?', '« Trésor » est un nom masculin singulier, et « qu\'il trésor » n\'a pas de sens : on écrit « quel ».'),
    QQ('h12-ave-203', 2, T, '', 'Quand', 'le soleil se couche, nous allumons le feu de camp.', 'On peut dire « lorsque le soleil se couche » : le test marche. On écrit « quand », avec un d.'),
    PT('h12-ave-204', 2, T, 'Demain, nous partirons une heure', 'plus tôt', 'pour voir le lever du soleil.', 'On peut dire le contraire, « plus tard » : la phrase garde un sens. C\'est « plus tôt », en deux mots.'),
    CT('h12-ave-205', 2, T, '', 'C\'est', 'le plus beau campement de tout le voyage !', 'On peut dire « cela est le plus beau campement » : le test marche. On écrit « c\'est ».'),
    CS('h12-ave-206', 2, T, 'Le capitaine range', 'ses', 'cartes et sa longue-vue.', 'Au singulier, on dirait « sa carte », comme « sa longue-vue » : ce sont les siennes. C\'est « ses ».'),
    NY('h12-ave-207', 2, T, 'Ce sentier est fermé : nous', 'n\'y', 'passerons pas aujourd\'hui.', 'On peut dire « nous ne passerons pas là » : « y » veut dire « sur ce sentier ». C\'est « n\'y ».'),
    S2('h12-ave-208', 2, T, 'Le singe a pris une banane, et il', 's\'en', 'régale.', 'Avec « je », on dirait « je m\'en régale » : « s\'en » devient « m\'en ». On écrit « s\'en ».'),
    D2('h12-ave-209', 2, T, 'Le coffre est enterré', 'dans', 'le sable, au pied du palmier.', 'Le sable est l\'endroit où est enterré le coffre : c\'est « dans ». Aucun verbe ne suit le mot.'),
    LA('h12-ave-210', 2, T, 'Où est la boussole ? Malo', 'l\'a', 'dans sa poche.', 'On peut dire « Malo l\'avait dans sa poche » : c\'est le verbe avoir avec « l\' ». On écrit « l\'a ».'),

    // Palier 3 : les formes moins fréquentes et les terres 10 et 11
    Q2('h12-ave-301', 3, T, '', 'Quoique', 'la jungle soit dense, le guide trouve toujours le chemin.', 'On peut dire « bien que la jungle soit dense » : le test marche. C\'est « quoique », en un mot.'),
    L2('h12-ave-302', 3, T, '', 'Quelle que', 'soit la saison, cette grotte reste fraîche.', 'Devant « soit », deux mots. « La saison » est féminin singulier : on accorde, « quelle que ».'),
    EE('h12-ave-303', 3, T, 'Toi qui as gravi tant de sommets, tu', 'es', 'sans doute la grimpeuse la plus aguerrie de l\'équipe !', 'Avec « tu », le verbe être s\'écrit « es » : on dirait « tu étais sans doute la grimpeuse la plus aguerrie ». C\'est « es ».'),
    AA('h12-ave-304', 3, T, 'Est-ce que tu', 'as', 'pensé à prendre la lampe torche ?', 'Avec « tu », le verbe avoir s\'écrit « as » : on dirait « tu avais pensé ». C\'est « as ».'),
    OO('h12-ave-305', 3, T, 'Du haut de la colline, quand le brouillard se lève,', 'on', 'aperçoit enfin tout le campement.', 'On peut dire « il aperçoit enfin tout le campement » : le mot désigne quelqu\'un. On écrit « on », sans t.'),
    SS('h12-ave-306', 3, T, 'Léo, toujours distrait, a oublié', 'son', 'chapeau de paille au bord du lac.', 'On peut dire « mon chapeau » : le chapeau est à Léo. On écrit « son », sans t.'),
    M2('h12-ave-307', 3, T, 'Chaque soir, l\'exploratrice', 'met', 'son journal de bord à jour.', 'On peut dire « elle mettait son journal à jour » : c\'est le verbe mettre. Avec « elle », c\'est « met ».'),
    P2('h12-ave-308', 3, T, 'Harnachés depuis l\'aube, les chiens de traîneau sont', 'prêts', 'à s\'élancer sur la banquise.', 'Les chiens sont préparés. Ils sont plusieurs : on écrit « prêts », au masculin pluriel, avec un s.'),
    QQ('h12-ave-309', 3, T, 'Les autres dorment ;', 'quant', 'à moi, je regarde les étoiles.', '« Quant » est suivi de « à » : « quant à moi » veut dire « pour ce qui est de moi ». On écrit « quant ».'),
    CT('h12-ave-310', 3, T, 'Le brouillard', 's\'est', 'levé sur la vallée.', 'C\'est le verbe « se lever » : avec « je », on dirait « je me suis levé ». On écrit « s\'est ».'),

    // Palier 4 : pièges, sosies côte à côte ou loin de leur nom
    AA('h12-ave-401', 4, T, 'Elle', 'a', 'à peine posé son sac qu\'elle repart explorer.', 'On peut dire « elle avait à peine posé » : c\'est le verbe avoir, « a ». Le « à » qui suit ne passe pas le test.'),
    EE('h12-ave-402', 4, T, 'La cabane est petite', 'et', 'elle est perchée dans un arbre.', 'On peut dire « et puis elle est perchée » : le mot relie deux idées, c\'est « et ». Le « est » d\'après passe le test.'),
    SS('h12-ave-403', 4, T, 'Les guides de la vallée, qu\'on voit là-bas,', 'sont', 'très gentils.', 'Le sujet « les guides » est loin, mais on peut dire « ils étaient très gentils » : c\'est le verbe être, « sont ».'),
    OO('h12-ave-404', 4, T, 'Mes amis et moi, on adore les grottes, et nos parents', 'ont', 'promis de nous y emmener.', 'On peut dire « nos parents avaient promis » : c\'est le verbe avoir. Le « on » du début, lui, reste sans t.'),
    OU('h12-ave-405', 4, T, 'Le village', 'où', 'nous dormons ce soir est au bord du fleuve.', '« Ou bien » ne marche pas : le mot indique le lieu où l\'on dort. On écrit « où », avec un accent.'),
    LE('h12-ave-406', 4, T, 'Les randonneurs n\'ont pas de boussole, alors le guide', 'leur', 'prête la sienne.', 'On peut dire « il lui prête la sienne » : le pronom personnel « leur », devant un verbe, ne prend jamais de s.'),
    TT('h12-ave-407', 4, T, 'Toute la nuit, nous avons écouté', 'tous', 'les chants des grenouilles.', '« Toute la nuit » est féminin. Mais le trou va avec « les chants », masculin pluriel : on écrit « tous ».'),
    QE('h12-ave-408', 4, T, 'La carte que Lou a dessinée est si précise', 'qu\'elle', 'nous mène droit au trésor.', 'On peut dire « si précis qu\'il nous mène » : le test marche. C\'est « que » + « elle », donc « qu\'elle ».'),
    PT('h12-ave-409', 4, T, 'Ce sommet, qu\'on croyait difficile, est', 'plutôt', 'facile à atteindre.', '« Plutôt facile » veut dire « assez facile ». « Plus tard facile » ne veut rien dire : c\'est « plutôt », en un mot.'),
    D2('h12-ave-410', 4, T, 'Le guide a fait fondre du miel dans le chocolat chaud : nous mourons d\'envie', 'd\'en', 'boire une tasse.', '« Dans le chocolat » dit où, et « d\'envie » est déjà écrit. Le trou est suivi du verbe « boire » : boire une tasse de cela, c\'est « d\'en ».')
  ]);
})();
