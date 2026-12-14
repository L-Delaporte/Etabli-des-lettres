/** Thème inventions : phrases des terres 9 à 12 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'inventions';
  const SS = LettresBank.maker('homo-9', 'sans-sen'), DD = LettresBank.maker('homo-9', 'dans-den');
  const MM = LettresBank.maker('homo-10', 'mes-mais'), PR = LettresBank.maker('homo-10', 'pres-pret');
  const QU = LettresBank.maker('homo-11', 'quoique'), QL = LettresBank.maker('homo-11', 'quelque');

  LettresBank.add('homo-9', [
    // Palier 1 : QCM sans / s'en / sent / cent
    SS('h9-inv-101', 1, T, 'Le premier téléphone de Bell fonctionnait', 'sans', 'écran ni clavier.', 'On peut dire le contraire : « avec un écran ». Ce n\'est ni un verbe ni un nombre : on écrit « sans ».'),
    SS('h9-inv-102', 1, T, 'Ce robot aspirateur nettoie tout le salon', 'sans', 'aucune aide.', '« Sans aucune aide » est le contraire de « avec de l\'aide ». Il n\'y a pas de verbe juste après : c\'est « sans ».'),
    SS('h9-inv-103', 1, T, 'Avec la machine à laver, on lave', 'sans', 'frotter.', 'On peut dire le contraire : laver « en frottant ». Le mot veut dire « pas de » : c\'est « sans ».'),
    SS('h9-inv-104', 1, T, 'L\'inventrice n\'a plus de crayon, mais elle', 's\'en', 'passe et dessine au stylo.', 'Avec « je », on dirait « je m\'en passe » : c\'est le verbe « s\'en passer ». On écrit donc « s\'en ».'),
    SS('h9-inv-105', 1, T, 'Quand l\'atelier ferme, le vieil horloger', 's\'en', 'va en sifflotant.', 'Avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit donc « s\'en ».'),
    SS('h9-inv-106', 1, T, 'Les pièces du moteur sont sales : le mécanicien', 's\'en', 'occupe tout de suite.', 'Avec « je », on dirait « je m\'en occupe » : c\'est le verbe « s\'occuper de ». On écrit « s\'en ».'),
    SS('h9-inv-107', 1, T, 'Grâce à son capteur, le robot', 'sent', 'quand on lui touche la tête.', 'On peut dire « le robot sentait quand on lui touchait la tête » : c\'est le verbe sentir. On écrit « sent ».'),
    SS('h9-inv-108', 1, T, 'En entrant dans la vieille imprimerie, le visiteur', 'sent', 'l\'odeur de l\'encre.', 'On peut dire « le visiteur sentait l\'odeur de l\'encre » : c\'est le verbe sentir, donc « sent ».'),
    SS('h9-inv-109', 1, T, 'Ce robot de cuisine connaît plus de', 'cent', 'recettes.', 'On compte les recettes : plus de 100 recettes. C\'est un nombre, on écrit donc « cent ».'),
    SS('h9-inv-110', 1, T, 'Notre imprimante 3D a fabriqué', 'cent', 'petites roues pour les maquettes.', 'On compte les roues : 100 petites roues. C\'est le nombre, on écrit donc « cent ».'),

    // Palier 2 : saisie dans / d'en / dent
    DD('h9-inv-201', 2, T, 'Thomas Edison travaillait', 'dans', 'un grand laboratoire à Menlo Park.', '« dans » dit où Edison travaillait : à l\'intérieur du laboratoire. Aucun verbe ne suit, ce n\'est pas « d\'en ».'),
    DD('h9-inv-202', 2, T, 'Le nouveau robot sera livré', 'dans', 'trois jours.', '« dans » dit dans combien de temps le robot arrive. On ne peut pas dire « de cela trois jours » : c\'est « dans ».'),
    DD('h9-inv-203', 2, T, 'Gutenberg rangeait ses lettres en métal', 'dans', 'de petits casiers.', '« dans » dit où sont rangées les lettres : à l\'intérieur des casiers. Un nom suit, pas un verbe : c\'est « dans ».'),
    DD('h9-inv-204', 2, T, 'Mets les vis', 'dans', 'la petite boîte rouge, s\'il te plaît.', '« dans » indique le lieu où l\'on met les vis : la boîte. Il n\'y a pas de verbe après, donc pas « d\'en ».'),
    DD('h9-inv-205', 2, T, 'Ces engrenages sont si jolis que Malo a envie', 'd\'en', 'garder un.', 'On peut dire « envie de garder un de ces engrenages » : « d\'en » = « de » + « en », devant le verbe « garder ».'),
    DD('h9-inv-206', 2, T, 'Les inventeurs adorent les idées nouvelles et ne se lassent jamais', 'd\'en', 'trouver.', 'On peut dire « ne se lassent jamais de trouver de ces idées » : c\'est « de » + « en », devant le verbe « trouver ».'),
    DD('h9-inv-207', 2, T, 'Notre imprimante 3D fabrique des jouets et elle vient', 'd\'en', 'imprimer un nouveau.', 'On peut dire « vient d\'imprimer un nouveau de ces jouets » : « d\'en » = « de » + « en », devant « imprimer ».'),
    DD('h9-inv-208', 2, T, 'Le club de robotique a déjà deux robots et il a besoin', 'd\'en', 'construire un troisième.', 'On peut dire « besoin de construire un troisième de ces robots » : c\'est « de » + « en », devant un verbe.'),
    DD('h9-inv-209', 2, T, 'Le peigne de grand-mère a perdu une', 'dent', ', mais il démêle encore bien.', '« une dent » est un nom : le peigne a perdu une de ses pointes. Ce n\'est ni un lieu ni « de » + « en ».'),
    DD('h9-inv-210', 2, T, 'Chaque', 'dent', 'de cette roue en bois fait avancer l\'aiguille de l\'horloge.', 'On parle d\'une pointe de la roue : « une dent » est un nom. Ce n\'est pas un lieu : on écrit « dent ».'),

    // Palier 3 : saisie, 5 sans / s'en / sent / cent puis 5 dans / d'en / dent
    SS('h9-inv-301', 3, T, 'Inventé par un ingénieur suisse après une promenade, le Velcro permet de fermer un vêtement', 'sans', 'le moindre bouton.', 'On peut dire le contraire : « avec un bouton ». Ce n\'est ni un verbe ni un nombre : on écrit « sans ».'),
    SS('h9-inv-302', 3, T, 'Louis Braille a inventé une écriture en relief, et beaucoup de personnes aveugles', 's\'en', 'servent.', 'Avec « je », on dirait « je m\'en sers » : c\'est le verbe « se servir de ». On écrit donc « s\'en ».'),
    SS('h9-inv-303', 3, T, 'Penché au-dessus du four solaire qu\'il vient d\'ouvrir, le cuisinier', 'sent', 'monter l\'odeur du gâteau.', 'Le sujet « le cuisinier » est loin du début. On peut dire « le cuisinier sentait monter l\'odeur » : verbe sentir, « sent ».'),
    SS('h9-inv-304', 3, T, 'Il y a plus de', 'cent', 'cinquante ans, Graham Bell déposait le brevet du téléphone.', 'On compte les années : plus de 150 ans. Dans ce nombre, on écrit « cent », sans s.'),
    SS('h9-inv-305', 3, T, 'Avant d\'embarquer des humains, les frères Montgolfier, prudents, ont fait voler leur ballon', 'sans', 'passager, puis avec un mouton, un canard et un coq.', 'Le contraire est écrit juste après : « avec un mouton ». Le mot veut dire « pas de » : on écrit « sans ».'),
    DD('h9-inv-306', 3, T, 'C\'est', 'dans', 'le sous-sol d\'un grand café parisien que les frères Lumière ont présenté leurs premiers films, en 1895.', '« dans » dit où les films ont été montrés : à l\'intérieur du sous-sol. Un nom suit, pas un verbe : c\'est « dans ».'),
    DD('h9-inv-307', 3, T, 'Cette pâte à modeler est géniale : j\'ai hâte', 'd\'en', 'faire un robot.', 'On peut dire « hâte de faire un robot avec cette pâte » : « d\'en » = « de » + « en », devant le verbe « faire ».'),
    DD('h9-inv-308', 3, T, 'Avec une lime minuscule, l\'horloger polit patiemment chaque', 'dent', 'du petit engrenage.', '« chaque dent » : c\'est un nom, une pointe de l\'engrenage. Ce n\'est ni un lieu ni « de » + « en ».'),
    DD('h9-inv-309', 3, T, 'Depuis 2012, le robot Curiosity explore patiemment,', 'dans', 'le cratère Gale, le sol de la planète Mars.', '« dans » dit où le robot explore : à l\'intérieur du cratère Gale. Aucun verbe ne suit : c\'est « dans ».'),
    DD('h9-inv-310', 3, T, 'Le laboratoire a reçu des microscopes neufs et vient', 'd\'en', 'installer deux.', 'On peut dire « vient d\'installer deux de ces microscopes » : c\'est « de » + « en », devant le verbe « installer ».'),

    // Palier 4 : pièges
    SS('h9-inv-401', 4, T, 'Le robot', 's\'en', 'va sans bruit vers sa station de recharge.', 'Deux sosies ! Ici, avec « je », on dirait « je m\'en vais » : c\'est le verbe « s\'en aller ». On écrit « s\'en ».'),
    SS('h9-inv-402', 4, T, 'L\'apprenti s\'en sert', 'sans', 'difficulté : la nouvelle perceuse est légère.', '« s\'en sert » est déjà écrit. Ici, on peut dire le contraire : « avec difficulté ». On écrit donc « sans ».'),
    DD('h9-inv-403', 4, T, 'Dans cette boîte, il y a des aimants : prends le temps', 'd\'en', 'choisir un bon.', '« Dans cette boîte » dit le lieu. Ici, on peut dire « choisir un bon de ces aimants » : « de » + « en », c\'est « d\'en ».'),
    DD('h9-inv-404', 4, T, 'Avant d\'en fabriquer un autre, l\'inventeur range son prototype', 'dans', 'une armoire.', '« d\'en fabriquer » est devant un verbe. Ici, on dit où il range le prototype : à l\'intérieur. C\'est « dans ».'),
    SS('h9-inv-405', 4, T, 'Le chef pâtissier, debout devant son nouveau four à vapeur,', 'sent', 'déjà l\'odeur des croissants.', 'Le verbe est loin du chef. On peut dire « le chef sentait déjà l\'odeur » : c\'est le verbe sentir, donc « sent ».'),
    DD('h9-inv-406', 4, T, 'Sans cette petite', 'dent', ', la roue de la montre ne tournerait pas.', '« Sans » est déjà écrit. Ici, « cette petite dent » est un nom : une pointe de la roue. On écrit « dent ».'),
    SS('h9-inv-407', 4, T, 'Cent copies du même livre ? Grâce à l\'imprimerie, on les fabrique', 'sans', 'tout recopier à la main.', '« Cent » est le nombre 100. Ici, on peut dire le contraire : « en recopiant tout ». Le mot veut dire « pas de » : « sans ».'),
    DD('h9-inv-408', 4, T, 'Cette brosse à dents électrique te plaît ? Tu as envie', 'd\'en', 'acheter une ?', '« dents » est un nom. Ici, on peut dire « envie d\'acheter une de ces brosses » : « de » + « en », c\'est « d\'en ».'),
    SS('h9-inv-409', 4, T, 'Les enfants, qui ont adoré le petit robot dans la vitrine du musée,', 's\'en', 'souviennent encore.', 'Le verbe est loin des enfants. Avec « je », on dirait « je m\'en souviens » : c\'est « se souvenir », donc « s\'en ».'),
    DD('h9-inv-410', 4, T, 'Il y a cent ans, des familles écoutaient déjà la radio', 'dans', 'leur salon.', '« cent » est un nombre. Ici, on dit où l\'on écoutait la radio : à l\'intérieur du salon. On écrit « dans ».')
  ]);

  LettresBank.add('homo-10', [
    // Palier 1 : QCM mes / mais / met / mets
    MM('h10-inv-101', 1, T, 'Je range', 'mes', 'tournevis dans la boîte à outils.', 'Au singulier, on dirait « mon tournevis » : ce sont les miens. Devant ce nom au pluriel, on écrit « mes ».'),
    MM('h10-inv-102', 1, T, '', 'Mes', 'cousins ont construit un pont en bâtonnets.', 'Au singulier, on dirait « mon cousin » : ce sont les miens. Devant un nom au pluriel, on écrit « mes ».'),
    MM('h10-inv-103', 1, T, 'Pour la fête de la science, je montre', 'mes', 'dessins de machines volantes.', 'Au singulier, on dirait « mon dessin » : ce sont les miens. Devant ce nom au pluriel, c\'est « mes ».'),
    MM('h10-inv-104', 1, T, 'Le premier ordinateur était énorme,', 'mais', 'peu puissant.', 'On peut dire « énorme, pourtant peu puissant » : les deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-inv-105', 1, T, 'Les naufragés n\'ont rien,', 'mais', 'Cyrus Smith est ingénieur.', 'On peut dire « ils n\'ont rien, pourtant Cyrus Smith est ingénieur » : les deux idées s\'opposent. C\'est « mais ».'),
    MM('h10-inv-106', 1, T, 'L\'avion de Clément Ader a décollé,', 'mais', 'il a volé très bas.', 'On peut dire « pourtant il a volé très bas » : les deux idées s\'opposent. On écrit « mais ».'),
    MM('h10-inv-107', 1, T, 'Dans sa chocolaterie, Willy Wonka', 'met', 'au point des bonbons jamais vus.', 'On peut dire « Willy Wonka mettait au point des bonbons » : c\'est le verbe mettre avec « il ». On écrit « met ».'),
    MM('h10-inv-108', 1, T, 'La chimiste', 'met', 'ses lunettes de protection avant l\'expérience.', 'On peut dire « la chimiste mettait ses lunettes » : c\'est le verbe mettre avec « elle », donc « met ».'),
    MM('h10-inv-109', 1, T, 'Je', 'mets', 'des piles neuves dans la télécommande.', 'On peut dire « je mettais des piles neuves » : c\'est le verbe mettre. Avec « je », on écrit « mets ».'),
    MM('h10-inv-110', 1, T, 'Est-ce que tu', 'mets', 'le robot en marche, ou je le fais ?', 'On peut dire « tu mettais le robot en marche » : c\'est le verbe mettre. Avec « tu », on écrit « mets ».'),

    // Palier 2 : saisie près / prêt / prête / prêts
    PR('h10-inv-201', 2, T, 'L\'atelier de mon grand-père se trouve', 'près', 'de la gare.', 'L\'atelier n\'est pas préparé, il est proche de la gare : c\'est « près de », qui ne change jamais.'),
    PR('h10-inv-202', 2, T, 'Pose la loupe', 'près', 'de toi pour regarder le circuit.', 'La loupe doit être proche, pas préparée : on ne dirait pas « prête de toi ». C\'est « près de ».'),
    PR('h10-inv-203', 2, T, 'Gutenberg a installé son imprimerie à Mayence, tout', 'près', 'du Rhin.', 'L\'imprimerie est proche du fleuve, pas préparée : c\'est « près de ». Ce mot ne change jamais.'),
    PR('h10-inv-204', 2, T, 'Le petit robot roule', 'près', 'du mur pour ne pas se perdre.', 'Le robot reste à côté du mur, pas loin : c\'est « près de ». On ne pourrait pas dire « prête du mur ».'),
    PR('h10-inv-205', 2, T, 'Le prototype est enfin', 'prêt', 'pour son premier essai.', 'Le prototype est préparé : on dirait « la machine est prête ». Un seul prototype, au masculin : « prêt ».'),
    PR('h10-inv-206', 2, T, 'Mon frère est', 'prêt', 'à présenter son invention au jury.', 'Au féminin, on dirait « ma sœur est prête » : il est préparé. C\'est « prêt à », au masculin singulier.'),
    PR('h10-inv-207', 2, T, 'Grâce au minuteur, la soupe est', 'prête', 'à sept heures pile.', 'La soupe est préparée : c\'est « prêt », qui s\'accorde. « La soupe » est féminin : on écrit « prête ».'),
    PR('h10-inv-208', 2, T, 'Mia, la plus jeune du club, est', 'prête', 'à piloter le drone.', 'Mia est préparée : c\'est « prêt à », accordé avec une fille. On écrit donc « prête », avec un e.'),
    PR('h10-inv-209', 2, T, 'Les robots du concours sont', 'prêts', 'pour la première manche.', 'Les robots sont préparés : c\'est « prêt ». Ils sont plusieurs, au masculin : on écrit « prêts ».'),
    PR('h10-inv-210', 2, T, 'Les deux inventeurs sont', 'prêts', 'à montrer leur machine au public.', 'Les inventeurs sont préparés : « prêt à ». Ils sont deux, on écrit donc « prêts », avec un s.'),

    // Palier 3 : saisie, 5 mes / mais / met / mets puis 5 près / prêt
    MM('h10-inv-301', 3, T, 'Le stylo à bille est petit,', 'mais', 'il peut tracer des kilomètres de lignes.', 'On peut dire « pourtant il peut tracer des kilomètres » : petit et kilomètres s\'opposent. On écrit « mais ».'),
    MM('h10-inv-302', 3, T, 'Avec', 'mes', 'amis du club, je construis un robot qui arrose les plantes.', 'Au singulier, on dirait « mon ami » : ce sont les miens. Devant ce nom au pluriel, on écrit « mes ».'),
    MM('h10-inv-303', 3, T, 'Avant chaque prise de vue, le photographe, très soigneux,', 'met', 'son appareil sur un trépied.', 'Le sujet est séparé du verbe. On peut dire « le photographe mettait son appareil » : verbe mettre avec « il », « met ».'),
    MM('h10-inv-304', 3, T, 'Mes gants de bricolage, je les', 'mets', 'toujours avant de scier.', '« les » s\'intercale entre « je » et le verbe. On peut dire « je les mettais » : verbe mettre avec « je », « mets ».'),
    MM('h10-inv-305', 3, T, 'La première photo de Niépce est floue,', 'mais', 'elle est très précieuse.', 'On peut dire « pourtant elle est très précieuse » : floue et précieuse s\'opposent ici. On écrit « mais ».'),
    PR('h10-inv-306', 3, T, 'Au musée des Arts et Métiers, à Paris, on peut s\'approcher tout', 'près', 'du célèbre pendule de Foucault.', 'On s\'approche, on devient proche : on ne pourrait pas dire « prête du pendule ». C\'est « près de », qui ne change jamais.'),
    PR('h10-inv-307', 3, T, 'La montgolfière en papier est', 'prête', 'à s\'envoler.', 'La montgolfière est préparée : c\'est « prêt à », accordé au féminin. On écrit donc « prête ».'),
    PR('h10-inv-308', 3, T, 'Les garçons de la classe sont', 'prêts', 'à imprimer leur journal.', 'Les garçons sont préparés : c\'est « prêt à ». Ils sont plusieurs, au masculin : on écrit donc « prêts ».'),
    PR('h10-inv-309', 3, T, 'Pour bien observer le menuisier, les élèves s\'assoient', 'près', 'de l\'établi.', 'Les élèves sont plusieurs, mais on parle du lieu : ils sont proches de l\'établi. « près de » ne s\'accorde jamais.'),
    PR('h10-inv-310', 3, T, 'Le four a sonné : le gâteau que papa a préparé pour les invités est', 'prêt', '.', 'C\'est le gâteau qui est préparé, pas les invités. On dirait « la tarte est prête » : au masculin singulier, « prêt ».'),

    // Palier 4 : pièges
    MM('h10-inv-401', 4, T, 'Mais oui, je', 'mets', 'mes vieilles pièces de moteur dans ce carton.', 'Trois sosies ! Ici, on peut dire « je mettais mes pièces » : c\'est le verbe mettre, avec « je » : « mets ».'),
    MM('h10-inv-402', 4, T, 'Papa met la cafetière en marche,', 'mais', 'elle fait un drôle de bruit.', '« met » est le verbe mettre. Ici, on peut dire « pourtant elle fait un drôle de bruit » : c\'est « mais ».'),
    MM('h10-inv-403', 4, T, 'Ma sœur, qui adore réparer les vieux réveils,', 'met', 'une pile neuve dans chacun.', 'Le verbe est loin de « ma sœur ». On peut dire « ma sœur mettait une pile » : verbe mettre avec « elle », « met ».'),
    MM('h10-inv-404', 4, T, 'Le robot met la table, mais il oublie toujours', 'mes', 'couverts et ceux de papa.', '« met » et « mais » sont déjà là. Ici, on dirait « mon couvert » : ce sont les miens. On écrit « mes ».'),
    PR('h10-inv-405', 4, T, 'Tout', 'près', 'de la machine, l\'ingénieur attend, prêt à noter les résultats.', '« prêt à noter » veut dire préparé. Mais ici, on dit où il attend : à côté de la machine. C\'est « près de ».'),
    PR('h10-inv-406', 4, T, 'L\'inventrice, qui travaille depuis des mois sur son vélo pliant, est enfin', 'prête', 'à le montrer.', 'Le mot est loin de « l\'inventrice », mais c\'est elle qui est préparée. Au féminin, on écrit « prête ».'),
    PR('h10-inv-407', 4, T, 'Près de l\'atelier, les apprentis sont', 'prêts', 'à commencer.', '« Près de » dit où ils sont. Mais ici, les apprentis sont préparés : « prêt à », au pluriel. On écrit « prêts ».'),
    PR('h10-inv-408', 4, T, 'Ma cousine habite tout près du laboratoire, mais elle n\'est pas encore', 'prête', '.', '« tout près » dit qu\'elle habite proche. Ici, elle n\'est pas encore préparée : au féminin, c\'est « prête ».'),
    PR('h10-inv-409', 4, T, 'Prêts à partir, les deux robots attendent', 'près', 'de la ligne de départ.', '« Prêts » veut dire préparés. Ici, on dit où ils attendent : à côté de la ligne. C\'est « près de », sans accord.'),
    MM('h10-inv-410', 4, T, 'Mes grands-parents ont une vieille machine à écrire,', 'mais', 'ils écrivent aussi sur ordinateur.', '« Mes grands-parents » sont les miens. Ici, on peut dire « pourtant ils écrivent aussi » : c\'est « mais ».')
  ]);

  LettresBank.add('homo-11', [
    // Palier 1 : QCM quoique / quoi que
    QU('h11-inv-101', 1, T, 'Le robot avance bien,', 'quoique', 'ses roues soient un peu usées.', 'On peut dire « bien que ses roues soient un peu usées » : ça marche, on écrit donc « quoique » en un mot.'),
    QU('h11-inv-102', 1, T, 'Ce vieux téléphone fonctionne encore,', 'quoique', 'son cadran soit un peu rayé.', 'On peut dire « bien que son cadran soit rayé » : ça marche, c\'est « quoique » en un seul mot.'),
    QU('h11-inv-103', 1, T, '', 'Quoique', 'la Pascaline date de 1642, on peut encore la voir au musée.', 'On peut dire « bien que la Pascaline date de 1642 » : ça marche, on écrit « quoique » en un seul mot.'),
    QU('h11-inv-104', 1, T, 'Mon frère adore l\'atelier,', 'quoique', 'le bruit des machines soit fort.', 'On peut dire « bien que le bruit des machines soit fort » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-inv-105', 1, T, 'Notre imprimante 3D travaille vite,', 'quoique', 'ses pièces soient très précises.', 'On peut dire « bien que ses pièces soient très précises » : ça marche, on écrit « quoique » en un mot.'),
    QU('h11-inv-106', 1, T, '', 'Quoi que', 'tu construises, garde tes plans dans un cahier.', 'Cela veut dire « n\'importe quelle chose que tu construises ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-inv-107', 1, T, 'L\'inventeur reste calme,', 'quoi que', 'son prototype fasse.', 'Il reste calme, peu importe la chose que fait le prototype. « Bien que » n\'a pas de sens ici : en deux mots.'),
    QU('h11-inv-108', 1, T, '', 'Quoi que', 'les élèves inventent, le jury les félicite.', 'Cela veut dire « n\'importe quelle chose que les élèves inventent ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-inv-109', 1, T, 'Ce robot cuisinier fait toujours un bon plat,', 'quoi que', 'tu lui demandes.', 'Cela veut dire « n\'importe quelle chose que tu lui demandes ». « Bien que » ne marche pas ici : en deux mots.'),
    QU('h11-inv-110', 1, T, '', 'Quoi que', 'tu lui montres, le petit robot sait le dessiner.', 'Cela veut dire « n\'importe quelle chose que tu lui montres ». « Bien que » n\'a pas de sens : en deux mots.'),

    // Palier 2 : saisie quelque / quelques / quel que / quelle que
    QL('h11-inv-201', 2, T, 'Il ne reste aujourd\'hui que', 'quelques', 'dizaines de Bibles imprimées par Gutenberg.', 'Devant le nom « dizaines », au pluriel, on écrit « quelques » en un mot, avec un s : un petit nombre.'),
    QL('h11-inv-202', 2, T, 'L\'inventrice a ajouté', 'quelques', 'vis pour rendre la maquette plus solide.', 'Devant le nom « vis », au pluriel ici, on écrit « quelques » en un mot : un petit nombre de vis.'),
    QL('h11-inv-203', 2, T, 'Le robot a besoin de', 'quelques', 'secondes pour démarrer.', 'Devant le nom « secondes », au pluriel, on écrit « quelques » en un mot, avec un s.'),
    QL('h11-inv-204', 2, T, 'Le prototype restera au laboratoire encore', 'quelque', 'temps.', 'Devant le nom « temps », sans « soit », on écrit en un seul mot : « quelque temps », sans s.'),
    QL('h11-inv-205', 2, T, 'J\'ai posé le tournevis', 'quelque', 'part dans l\'atelier.', 'Devant le nom « part », on écrit en un mot. « Quelque part » veut dire « dans un endroit » : pas de s.'),
    QL('h11-inv-206', 2, T, '', 'Quel que', 'soit son modèle, chaque robot doit finir le parcours.', 'Devant « soit », on écrit en deux mots et on accorde avec « son modèle », masculin singulier : « quel que ».'),
    QL('h11-inv-207', 2, T, 'Nous présenterons notre invention,', 'quel que', 'soit le résultat du concours.', 'Devant « soit », en deux mots, accordé avec « le résultat », masculin singulier : on écrit « quel que ».'),
    QL('h11-inv-208', 2, T, '', 'Quelle que', 'soit la machine, l\'ingénieur lit d\'abord le mode d\'emploi.', 'Devant « soit », en deux mots, accordé avec « la machine », féminin singulier : on écrit « quelle que ».'),
    QL('h11-inv-209', 2, T, 'Le vélo électrique avance bien,', 'quelle que', 'soit la pente.', 'Devant « soit », on écrit en deux mots, accordé avec « la pente », féminin singulier : « quelle que ».'),
    QL('h11-inv-210', 2, T, 'Le grenier cache', 'quelque', 'chose de précieux : une machine à coudre de 1900.', 'Devant le nom « chose », sans « soit », on écrit en un mot : « quelque chose », sans s.'),

    // Palier 3 : saisie, 5 quoique / quoi que puis 5 quelque / quel que
    QU('h11-inv-301', 3, T, 'Le planeur de bois que mon oncle a fabriqué vole longtemps,', 'quoique', 'l\'air de ce matin soit presque immobile.', 'On peut dire « bien que l\'air soit presque immobile » : ça marche, on écrit donc « quoique » en un seul mot.'),
    QU('h11-inv-302', 3, T, '', 'Quoi que', 'tu fabriques avec ce carton, fais-le avec soin.', 'Cela veut dire « n\'importe quelle chose que tu fabriques ». « Bien que » ne marche pas : en deux mots.'),
    QU('h11-inv-303', 3, T, 'Ce robot déchiffre sans peine les étiquettes,', 'quoique', 'les caractères en soient minuscules.', 'On peut dire « bien que les caractères en soient minuscules » : ça marche, c\'est « quoique » en un mot.'),
    QU('h11-inv-304', 3, T, 'Le jury écoute avec attention,', 'quoi que', 'les jeunes inventeurs racontent.', 'Le jury écoute n\'importe quelle chose que racontent les inventeurs. « Bien que » ne marche pas : en deux mots.'),
    QU('h11-inv-305', 3, T, '', 'Quoique', 'centenaires, les presses de l\'imprimerie du village fonctionnent encore.', 'On peut dire « bien que centenaires, les presses fonctionnent » : ça marche, même sans verbe. On écrit « quoique » en un mot.'),
    QL('h11-inv-306', 3, T, 'Pour trouver le bon filament de son ampoule, Edison a essayé, paraît-il,', 'quelques', 'milliers de matériaux.', 'Le mot est loin du verbe, mais il est devant le nom « milliers », au pluriel : on écrit « quelques », avec un s.'),
    QL('h11-inv-307', 3, T, '', 'Quelle que', 'soit ton idée, dessine-la d\'abord dans un carnet.', 'Devant « soit », en deux mots, accordé avec « ton idée », un nom féminin singulier : « quelle que ».'),
    QL('h11-inv-308', 3, T, 'Le robot ramasse les colis,', 'quel que', 'soit leur poids.', 'Devant « soit », on écrit en deux mots, accordé avec « leur poids », masculin singulier : « quel que ».'),
    QL('h11-inv-309', 3, T, 'Mon oncle, qui a inventé un porte-clés qui siffle, cherche depuis', 'quelque', 'temps un nom pour sa trouvaille.', 'Devant le nom « temps », sans « soit », on écrit en un seul mot : « quelque temps » est une durée, sans s.'),
    QL('h11-inv-310', 3, T, 'C\'est en combinant', 'quelques', 'points en relief, six au plus, que Louis Braille a créé son alphabet.', 'Devant le nom « points », au pluriel, on écrit « quelques » en un mot, avec un s : un petit nombre de points.'),

    // Palier 4 : pièges
    QL('h11-inv-401', 4, T, 'Quoique l\'atelier soit petit, on y range', 'quelques', 'grosses machines.', '« soit » est loin, après « quoique ». Le mot est devant le nom « machines », au pluriel : on écrit « quelques ».'),
    QU('h11-inv-402', 4, T, 'Quelle que soit l\'heure, Lina bricole,', 'quoique', 'son établi soit encombré.', '« Quelle que soit » est déjà écrit. Ici, on peut dire « bien que son établi soit encombré » : « quoique ».'),
    QL('h11-inv-403', 4, T, '', 'Quelle que', 'soit l\'humeur du jury, Zoé présentera son robot avec le sourire.', '« l\' » cache le genre du nom. On dit « une humeur » : féminin singulier. Devant « soit », en deux mots : « quelle que ».'),
    QU('h11-inv-404', 4, T, '', 'Quoi que', 'disent les quelques curieux, la machine de Zoé fonctionne.', '« quelques » est devant un nom. Ici, cela veut dire « n\'importe quelle chose que disent les curieux » : en deux mots.'),
    QL('h11-inv-405', 4, T, 'Les ingénieurs, qui travaillent depuis des mois dans ce laboratoire, testent', 'quelques', 'nouveaux moteurs.', 'Le mot est loin du début, mais il est devant le nom « moteurs », au pluriel : on écrit « quelques ».'),
    QU('h11-inv-406', 4, T, 'Ce vieux phonographe joue encore,', 'quoique', 'quelques sillons du disque soient abîmés.', 'On peut dire « bien que quelques sillons soient abîmés » : ça marche. On écrit « quoique » en un seul mot.'),
    QL('h11-inv-407', 4, T, 'Le jury applaudira chaque équipe,', 'quel que', 'soit l\'ordre d\'arrivée des robots.', 'On accorde avec « l\'ordre » (un ordre), masculin singulier, et non avec « des robots ». Devant « soit » : « quel que ».'),
    QU('h11-inv-408', 4, T, 'Ce métier à tisser, inspiré de celui de Jacquard, crée de jolis motifs,', 'quoique', 'son mécanisme fasse un bruit assourdissant.', '« fasse » a déjà son complément, « un bruit ». On peut dire « bien que son mécanisme fasse un bruit » : « quoique ».'),
    QL('h11-inv-409', 4, T, 'Ma tante, passionnée de vieilles machines à écrire, cherche', 'quelque', 'chose de rare.', 'Le mot est loin du début. Devant le nom « chose », sans « soit », on écrit « quelque chose », sans s.'),
    QU('h11-inv-410', 4, T, 'Quelle que soit la panne, Léo répare son robot,', 'quoique', 'cela lui prenne du temps.', '« Quelle que soit » est déjà écrit. Ici, on peut dire « bien que cela lui prenne du temps » : « quoique ».')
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
    ZA('h12-inv-101', 1, T, 'Thomas Edison', 'a', 'amélioré l\'ampoule électrique.', 'On peut dire « Edison avait amélioré l\'ampoule » : c\'est le verbe avoir. On écrit donc « a », sans accent.'),
    ZE('h12-inv-102', 1, T, 'La boussole', 'est', 'une invention venue de Chine.', 'On peut dire « la boussole était une invention venue de Chine » : c\'est le verbe être. On écrit « est ».'),
    ZS('h12-inv-103', 1, T, 'Les robots de cette usine', 'sont', 'peints en orange.', 'On peut dire « les robots étaient peints en orange » : c\'est le verbe être. On écrit donc « sont ».'),
    ZO('h12-inv-104', 1, T, 'Dans Cinq semaines en ballon, trois voyageurs', 'ont', 'survolé l\'Afrique.', 'On peut dire « trois voyageurs avaient survolé l\'Afrique » : c\'est le verbe avoir. On écrit « ont ».'),
    ZU('h12-inv-105', 1, T, 'Tu veux visiter le musée des sciences', 'ou', 'l\'atelier du menuisier ?', 'On peut dire « le musée ou bien l\'atelier » : c\'est un choix. On écrit « ou », sans accent.'),
    ZC('h12-inv-106', 1, T, 'La chercheuse', 'se', 'lave les mains avant l\'expérience.', 'Avec « je », on dirait « je me lave les mains » : c\'est le verbe « se laver ». On écrit donc « se ».'),
    ZL('h12-inv-107', 1, T, 'Ma tante répare', 'la', 'vieille radio de la cuisine.', '« la » accompagne le nom « radio ». On ne peut pas dire « répare l\'avait vieille radio » : c\'est « la ».'),
    ZR('h12-inv-108', 1, T, 'Les deux inventeurs montrent', 'leurs', 'plans au public.', '« leurs » est devant le nom « plans », au pluriel : ils ont plusieurs plans. On écrit donc « leurs », avec un s.'),
    ZK('h12-inv-109', 1, T, 'Regarde', 'ces', 'robots-là : ils jouent au football !', 'On montre les robots du doigt : « ces robots-là ». Au singulier, on dirait « ce robot-là ». C\'est « ces ».'),
    ZP('h12-inv-110', 1, T, 'Le boulanger allume son four électrique', 'plus tôt', 'que d\'habitude.', 'On peut dire le contraire, « plus tard que d\'habitude » : on parle du temps. On écrit « plus tôt » en deux mots.'),

    // Palier 2
    ZT('h12-inv-201', 2, T, '', 'C\'est', 'grâce à l\'imprimerie que les livres sont devenus moins chers.', 'On peut dire « cela est grâce à l\'imprimerie » : ça marche. Il n\'y a pas de verbe en « se » : c\'est « c\'est ».'),
    ZQ('h12-inv-202', 2, T, '', 'Quand', 'on tourne la manivelle, la boîte à musique joue un air.', 'On peut dire « lorsqu\'on tourne la manivelle » : cela parle du moment. On écrit « quand », avec un d.'),
    ZX('h12-inv-203', 2, T, 'Le robot bibliothécaire a rangé', 'tous', 'les livres de l\'école.', 'Le mot est devant « les livres », un nom masculin pluriel : on écrit « tous », avec un s.'),
    ZY('h12-inv-204', 2, T, '', 'Quelle', 'belle invention, cette machine à laver !', 'On s\'exclame sur « invention », un nom féminin singulier. On ne peut pas dire « qu\'il belle invention » : « quelle ».'),
    ZV('h12-inv-205', 2, T, 'Ce drone', 'peut', 'voler pendant vingt minutes.', 'On peut dire « ce drone pouvait voler » : c\'est le verbe pouvoir avec « il ». On écrit donc « peut ».'),
    ZN('h12-inv-206', 2, T, 'Ce robot n\'a', 'ni', 'bras ni jambes, mais il roule partout.', '« ni » relie deux choses que le robot n\'a pas : bras et jambes. On ne peut pas ajouter « là » : c\'est « ni ».'),
    ZM('h12-inv-207', 2, T, 'Avec une tablette, on peut dessiner', 'sans', 'crayon ni papier.', 'On peut dire le contraire : « avec un crayon ». Le mot veut dire « pas de » : on écrit « sans ».'),
    ZD('h12-inv-208', 2, T, 'Les ingénieurs testent le nouveau moteur', 'dans', 'un grand hangar.', '« dans » dit où le moteur est testé : à l\'intérieur du hangar. Un nom suit, pas un verbe : c\'est « dans ».'),
    ZB('h12-inv-209', 2, T, 'Le premier avion des frères Wright était fragile,', 'mais', 'il a volé.', 'On peut dire « pourtant il a volé » : fragile et réussir à voler s\'opposent. On écrit « mais ».'),
    ZG('h12-inv-210', 2, T, 'Les apprentis sont', 'prêts', 'pour le concours de menuiserie.', 'Les apprentis sont préparés : c\'est « prêt ». Ils sont plusieurs, on écrit donc « prêts », avec un s.'),

    // Palier 3
    ZW('h12-inv-301', 3, T, '', 'Quoique', 'ce robot soit petit, il porte de lourdes caisses.', 'On peut dire « bien que ce robot soit petit » : ça marche, on écrit donc « quoique » en un seul mot.'),
    ZH('h12-inv-302', 3, T, 'Nous terminerons la machine,', 'quelle que', 'soit la difficulté.', 'Devant « soit », en deux mots, accordé avec « la difficulté », un nom féminin singulier : « quelle que ».'),
    ZA('h12-inv-303', 3, T, 'Quelle belle maison en carton', 'as', '-tu construite pour ton robot ?', 'Le sujet « tu » est après le verbe. On peut dire « avais-tu construite » : verbe avoir avec « tu », on écrit « as ».'),
    ZE('h12-inv-304', 3, T, 'Toi qui', 'es', 'le plus jeune inventeur du concours, tu peux être fier !', '« qui » remplace « toi » : le verbe être s\'accorde avec « tu ». On peut dire « toi qui étais » : on écrit « es ».'),
    ZL('h12-inv-305', 3, T, 'Ce prototype ? L\'ingénieure', 'l\'a', 'présenté hier au salon.', 'On peut dire « l\'ingénieure l\'avait présenté » : c\'est le verbe avoir, avec « l\' » devant. On écrit « l\'a ».'),
    ZO('h12-inv-306', 3, T, 'Les ingénieurs du club nous ont aidés, et avec eux,', 'on', 'a construit un robot qui arrose les fleurs.', 'Ce ne sont pas « les ingénieurs » le sujet ici. On peut dire « il a construit » : « on » est le sujet du verbe « a ».'),
    ZR('h12-inv-307', 3, T, 'Les élèves ont demandé à l\'inventrice de', 'leur', 'expliquer sa machine.', 'Devant le verbe « expliquer », on peut dire « de lui expliquer » : c\'est « leur », sans s.'),
    ZT('h12-inv-308', 3, T, 'Le petit robot, à court de batterie,', 's\'est', 'arrêté net devant la porte.', 'Le sujet est séparé du verbe. Avec « je », on dirait « je me suis arrêté » : verbe « s\'arrêter », donc « s\'est ».'),
    ZQ('h12-inv-309', 3, T, '', 'Quant', 'à Marie Curie, elle a reçu deux prix Nobel.', 'Le mot est suivi de « à » : « quant à Marie Curie ». On ne peut pas dire « lorsque à » : c\'est « quant ».'),
    ZK('h12-inv-310', 3, T, 'Le savant verse de l\'eau colorée dans', 'ces', 'éprouvettes-ci, puis dans celles-là.', 'On montre les éprouvettes du doigt : « ces éprouvettes-ci ». Au singulier, on dirait « cette éprouvette ». C\'est « ces ».'),

    // Palier 4
    ZU('h12-inv-401', 4, T, 'La maison', 'où', 'Louis Pasteur est né, à Dole, est aujourd\'hui un musée.', 'On ne peut pas dire « ou bien Louis Pasteur est né » : le mot indique le lieu. On écrit « où », avec un accent.'),
    ZC('h12-inv-402', 4, T, '', 'Ce', 'que Gutenberg a inventé a changé la façon de fabriquer les livres.', 'On ne peut pas dire « me que Gutenberg » : il n\'y a pas de verbe en « se ». « Ce que » montre une chose : « ce ».'),
    ZS('h12-inv-403', 4, T, 'Ma cousine améliore', 'son', 'robot, puis le montre à ses amis, qui sont ravis.', '« sont » est le verbe être, plus loin. Ici, on peut dire « mon robot » : le robot est à elle. On écrit « son ».'),
    ZY('h12-inv-404', 4, T, 'Lina dit', 'qu\'elle', 'construira un robot qui plie le linge.', 'On peut dire « Léo dit qu\'il construira un robot » : ça marche. C\'est « que » + « elle » : « qu\'elle ».'),
    ZV('h12-inv-405', 4, T, 'Moi qui', 'peux', 'réparer presque tout, je bute sur ce vieux réveil.', '« qui » remplace « moi » : le verbe pouvoir s\'accorde avec « je ». On peut dire « moi qui pouvais » : on écrit « peux ».'),
    ZN('h12-inv-406', 4, T, 'Le chercheur', 'n\'y', 'croyait pas, mais l\'expérience a réussi !', 'On peut dire « il ne croyait pas à cela » : « n\'y » = « ne » + « y ». Rien n\'est relié comme avec « ni » : « n\'y ».'),
    ZX('h12-inv-407', 4, T, 'Ces montres anciennes sont', 'toutes', 'petites, et pourtant elles donnent l\'heure exacte.', 'Devant un adjectif féminin qui commence par une consonne, « tout » s\'accorde : « toutes petites ». On écrit « toutes ».'),
    ZP('h12-inv-408', 4, T, 'Pour fabriquer ta maquette, prends', 'plutôt', 'du carton léger que du bois.', '« prends du carton plus tard » n\'a pas de sens : cela veut dire « de préférence ». On écrit « plutôt » en un mot.'),
    ZG('h12-inv-409', 4, T, 'L\'imprimeur, prêt à travailler, s\'installe', 'près', 'de sa presse.', '« prêt à travailler » veut dire préparé. Ici, on dit où il s\'installe : à côté de la presse. C\'est « près de ».'),
    ZD('h12-inv-410', 4, T, 'Des crêpes ? Le robot cuisinier, très fier', 'd\'en', 'avoir fait trente, les dépose dans une grande assiette.', '« dans une assiette » dit le lieu. Ici, « fier d\'avoir fait trente de ces crêpes » : « de » + « en » devant un verbe.')
  ]);
})();
