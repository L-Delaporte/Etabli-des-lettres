/** Thème inventions : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'inventions';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const P = LettresBank.form('conj-12', 'conj-present');
  const I = LettresBank.form('conj-12', 'conj-imparfait');
  const F = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const R = LettresBank.form('conj-12', 'plus-que-parfait');
  const U = LettresBank.form('conj-12', 'subjonctif');
  const N = LettresBank.form('conj-12', 'participes');
  const B = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait
    Q('c9-inv-101', 1, T, 'Quand le directeur est entré dans l\'atelier, l\'inventrice', B, 'avait', 'déjà terminé son prototype.', '« Quand le directeur est entré » : le prototype était fini avant, c\'est le plus-que-parfait. « Terminer » prend avoir : elle avait.', ['était', 'étais', 'avais']),
    Q('c9-inv-102', 1, T, 'Lorsque nous sommes arrivés au musée, les visiteurs', B, 'étaient', 'déjà montés voir la machine à vapeur.', 'Les visiteurs sont montés avant notre arrivée : plus-que-parfait. « Monter » sans complément prend être, comme aller ou partir : ils étaient.', ['avaient', 'avais', 'était']),
    Q('c9-inv-103', 1, T, 'Le robot a démarré du premier coup, car la veille, tu', B, 'avais', 'rechargé sa batterie.', '« La veille » : tu as rechargé la batterie avant le démarrage, c\'est le plus-que-parfait. « Recharger » prend avoir : tu avais.', ['étais', 'était', 'avait']),
    Q('c9-inv-104', 1, T, 'Quand la cloche a sonné midi, les ouvriers de l\'imprimerie', B, 'avaient', 'déjà imprimé mille pages.', 'Les pages ont été imprimées avant que la cloche sonne : plus-que-parfait. « Imprimer » prend avoir, avec « ils » : avaient.', ['étaient', 'étais', 'avait']),
    Q('c9-inv-105', 1, T, 'Quand je suis revenu au laboratoire, mes deux collègues', B, 'étaient', 'déjà sortis chercher du matériel.', 'Ils sont sortis avant mon retour : plus-que-parfait. « Sortir » sans complément prend être, comme entrer ou partir : ils étaient.', ['avaient', 'avais', 'étions']),
    Q('c9-inv-106', 1, T, 'Nous avons reçu une coupe, car la semaine précédente, nous', B, 'avions', 'gagné le concours de robotique.', '« La semaine précédente » : la victoire vient avant la coupe, c\'est le plus-que-parfait. « Gagner » prend avoir : nous avions.', ['étions', 'étais', 'aviez']),
    Q('c9-inv-107', 1, T, 'Quand la démonstration a commencé, vous', B, 'aviez', 'déjà branché tous les câbles.', 'Les câbles sont branchés avant la démonstration : plus-que-parfait. « Brancher » prend avoir, avec « vous » : vous aviez.', ['étiez', 'étais', 'avions']),
    Q('c9-inv-108', 1, T, 'Quand les journalistes sont arrivés, la fusée à eau', B, 'était', 'déjà partie vers le ciel.', 'La fusée est partie avant les journalistes : plus-que-parfait. « Partir » prend être, et « partie » s\'accorde avec la fusée.', ['avait', 'avais', 'étaient']),
    Q('c9-inv-109', 1, T, 'Quand mon frère s\'est réveillé, j\'', B, 'avais', 'déjà démonté le vieux réveil.', '« Quand mon frère s\'est réveillé » : j\'ai démonté le réveil avant, c\'est le plus-que-parfait. « Démonter » prend avoir : j\'avais.', ['étais', 'était', 'avait']),
    Q('c9-inv-110', 1, T, 'Quand l\'imprimeur a ouvert sa boutique, ses apprentis', B, 'étaient', 'déjà venus préparer l\'encre.', 'Les apprentis sont venus avant l\'ouverture : plus-que-parfait. « Venir » fait partie de la quinzaine de verbes qui prennent être (aller, partir, arriver…) : ils étaient.', ['avaient', 'avais', 'était']),

    // Palier 2 : saisie
    Q('c9-inv-201', 2, T, 'Quand les frères Wright ont volé en 1903, ils', B, 'avaient', 'déjà testé des planeurs.', 'Les essais de planeurs ont eu lieu avant le vol de 1903 : plus-que-parfait. « Tester » prend avoir : ils avaient.'),
    Q('c9-inv-202', 2, T, 'Le chercheur a souri : pendant la nuit précédente, son ordinateur', B, 'avait', 'résolu le calcul.', '« La nuit précédente » montre une action passée faite avant le sourire : plus-que-parfait. « Résoudre » prend avoir : il avait.'),
    Q('c9-inv-203', 2, T, 'Lorsque la maîtresse est arrivée, les élèves', B, 'étaient', 'déjà allés chercher les kits de robotique.', 'Les élèves sont allés chercher les kits avant elle : plus-que-parfait. « Aller » fait partie de la quinzaine de verbes qui prennent être (venir, partir, arriver…) : ils étaient.'),
    Q('c9-inv-204', 2, T, 'Quand nos parents sont rentrés, ma sœur', B, 'avait', 'déjà écrit trois pages de calculs.', 'Les calculs sont écrits avant le retour des parents : plus-que-parfait. « Écrire » prend avoir, avec « elle » : elle avait.'),
    Q('c9-inv-205', 2, T, 'Quand le gardien a ouvert le musée, vous', B, 'étiez', 'déjà arrivées devant la porte.', 'Vous êtes arrivées avant l\'ouverture : plus-que-parfait. « Arriver » fait partie de la quinzaine de verbes qui prennent être (aller, venir, partir…) ; avec « vous » : vous étiez.'),
    Q('c9-inv-206', 2, T, 'Quand l\'imprimante s\'est mise en marche, nous', B, 'avions', 'déjà chargé le papier.', 'Le papier est chargé avant la mise en marche : plus-que-parfait. « Charger » prend avoir, avec « nous » : nous avions.'),
    Q('c9-inv-207', 2, T, 'Quand Thomas Edison a présenté son phonographe en 1877, il', B, 'avait', 'déjà déposé de nombreux brevets.', 'Les brevets sont déposés avant 1877 : plus-que-parfait. « Déposer » prend avoir, à l\'imparfait avec « il » : il avait.'),
    Q('c9-inv-208', 2, T, 'Quand tu as rejoint le club, nous', B, 'étions', 'déjà partis au concours de robots.', 'Nous sommes partis avant que tu arrives : plus-que-parfait. « Partir » fait partie de la quinzaine de verbes qui prennent être (aller, venir, arriver…) : nous étions.'),
    Q('c9-inv-209', 2, T, 'Quand les visiteurs ont applaudi, la petite voiture solaire', B, 'avait', 'déjà parcouru toute la piste.', 'La voiture a roulé avant les applaudissements : plus-que-parfait. « Parcourir » prend avoir, avec « elle » : elle avait.'),
    Q('c9-inv-210', 2, T, 'Quand mes cousines sont arrivées au salon, elles', B, 'avaient', 'déjà lu un livre sur les robots.', 'La lecture a eu lieu avant l\'arrivée au salon : plus-que-parfait. « Lire » prend avoir, à l\'imparfait avec « elles » : avaient.'),

    // Palier 3 : saisie, faits historiques et verbes en « se »
    Q('c9-inv-301', 3, T, 'Quand Gutenberg a imprimé sa Bible, vers 1455, il', B, 'avait', 'mis au point des caractères mobiles en métal.', 'Les caractères mobiles existent avant la Bible : c\'est le plus-que-parfait. « Mettre » prend avoir : il avait mis.'),
    Q('c9-inv-302', 3, T, 'Lorsque la conférence a commencé, les deux inventrices s\'', B, 'étaient', 'déjà installées au premier rang.', '« S\'installer » est un verbe en « se » : il prend être. Elles se sont installées avant la conférence : elles s\'étaient.'),
    Q('c9-inv-303', 3, T, 'Quand le jury est passé devant notre stand, nous nous', B, 'étions', 'déjà préparés à expliquer notre machine.', '« Se préparer » est un verbe en « se » : il prend être. Avec « nous », l\'imparfait fait « nous nous étions ».'),
    Q('c9-inv-304', 3, T, 'Le robot brillait à l\'exposition, car la veille, Léa et toi', B, 'aviez', 'peint sa carrosserie.', '« La veille » montre une action faite avant : plus-que-parfait. « Léa et toi », c\'est « vous », et « peindre » prend avoir : aviez.'),
    Q('c9-inv-305', 3, T, 'Quand Louis Braille a publié sa méthode en 1829, il', B, 'avait', 'commencé à l\'inventer dès l\'âge de douze ans.', 'L\'invention a commencé avant la publication de 1829 : plus-que-parfait. « Commencer » prend avoir : il avait.'),
    Q('c9-inv-306', 3, T, 'Quand la sonnerie a retenti, les petits robots que nous avions programmés', B, 'étaient', 'tous revenus à leur base.', 'Le sujet est « les petits robots », pas « nous ». « Revenir » prend être, comme venir : ils étaient revenus.'),
    Q('c9-inv-307', 3, T, 'Quand le soleil s\'est levé sur le désert, les ingénieurs de l\'équipe, impatients,', B, 'étaient', 'déjà repartis tester le prototype.', 'Le sujet « les ingénieurs » est séparé du verbe par « impatients ». « Repartir » prend être, comme « partir » : ils étaient.'),
    Q('c9-inv-308', 3, T, 'Quand les frères Lumière ont montré leur cinématographe au public, en 1895, Louis, le plus jeune des deux,', B, 'avait', 'déjà tourné plusieurs films.', 'Le sujet est « Louis » seul, séparé du verbe par « le plus jeune des deux » : il avait. Les films précèdent la séance publique.'),
    Q('c9-inv-309', 3, T, 'Lorsque ma tante est devenue ingénieure, elle', B, 'avait', 'auparavant étudié pendant cinq ans.', '« Auparavant » : les études précèdent le métier, c\'est le plus-que-parfait. « Étudier » prend avoir : elle avait étudié.'),
    Q('c9-inv-310', 3, T, 'Quand le facteur a sonné, mon frère et moi', B, 'avions', 'déjà monté la petite éolienne.', '« Monter » a ici un complément (l\'éolienne) : il prend avoir. « Mon frère et moi », c\'est « nous » : nous avions.'),

    // Palier 4 : saisie, pièges
    Q('c9-inv-401', 4, T, 'Quand Marie Curie a reçu son second prix Nobel, en 1911, elle et son mari Pierre', B, 'avaient', 'découvert le radium treize ans plus tôt.', 'Piège : deux sujets, « elle et son mari Pierre », valent « ils » : avaient. Le radium, découvert en 1898, précède le prix de 1911.'),
    Q('c9-inv-402', 4, T, 'Quand deux hommes ont volé en montgolfière, en 1783, trois animaux', B, 'étaient', 'déjà montés dans le ciel.', 'Un mouton, un canard et un coq ont volé avant les hommes : plus-que-parfait. Sujet pluriel et « monter » sans complément : étaient.'),
    Q('c9-inv-403', 4, T, 'Quand l\'ascenseur est enfin arrivé, les techniciens', B, 'avaient', 'déjà monté les caisses au grenier.', 'Piège : « monter les caisses » a un complément, donc avoir, et pas être. Action faite avant l\'ascenseur : ils avaient.'),
    Q('c9-inv-404', 4, T, 'Quand le public est entré, les deux robots danseurs s\'', B, 'étaient', 'déjà allumés tout seuls.', '« S\'allumer » est un verbe en « se » : il prend être. Ils se sont allumés avant l\'entrée du public : ils s\'étaient.'),
    Q('c9-inv-405', 4, T, 'Quand le libraire est arrivé, les apprentis de l\'imprimeur, pleins d\'énergie,', B, 'avaient', 'déjà relié vingt livres.', 'Le sujet est « les apprentis », loin du verbe. Les livres sont reliés avant l\'arrivée du libraire : ils avaient.'),
    Q('c9-inv-406', 4, T, 'Quand je t\'ai appelée, Zoé, tu', B, 'étais', 'déjà sortie acheter des piles.', '« Sortir » sans complément prend être, comme entrer ou partir. Zoé est sortie avant l\'appel : tu étais sortie.'),
    Q('c9-inv-407', 4, T, 'Quand le jury a annoncé les gagnants, vous vous', B, 'étiez', 'déjà levés pour applaudir.', '« Se lever » est un verbe en « se » : il prend être. Vous vous êtes levés avant l\'annonce : vous vous étiez.'),
    Q('c9-inv-408', 4, T, 'Quand Graham Bell a breveté le téléphone en 1876, il', B, 'avait', 'passé des années à enseigner à des enfants sourds.', 'Piège : « passer » seul prend être (il était passé), mais avec un complément (des années), il prend avoir : il avait passé.'),
    Q('c9-inv-409', 4, T, 'Quand la pluie a commencé, nous', B, 'avions', 'déjà rentré les panneaux solaires dans le garage.', 'Piège : « rentrer les panneaux » a un complément, donc avoir. Action faite avant la pluie : nous avions.'),
    Q('c9-inv-410', 4, T, 'Quand la fusée à eau a atterri, les filles du club qui l\'avaient lancée', B, 'étaient', 'déjà reparties chercher une autre bouteille.', 'Ne te fie pas à « l\'avaient lancée » : le verbe à compléter est « reparties » : « repartir » sans complément prend être, comme partir : étaient.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes courants
    J('c10-inv-101', 1, T, 'Il faut que tu', 'finir', 'finisses', 'ton schéma avant de visser les pièces.', 'Après « il faut que », on emploie le subjonctif. « Finir » garde -iss- : que tu finisses, avec -es.', ['finis', 'finiras', 'finisse']),
    J('c10-inv-102', 1, T, 'Comme Cyrus Smith, l\'ingénieure veut que nous', 'tester', 'testions', 'le four à briques.', 'Après « veut que », c\'est le subjonctif. Avec « nous », la terminaison est -ions : que nous testions.', ['testons', 'testerons', 'testiez']),
    J('c10-inv-103', 1, T, 'Pour que l\'hélice du Nautilus', 'tourner', 'tourne', 'plus vite, il faut plus d\'électricité.', 'Après « pour que », on met le subjonctif. Avec « l\'hélice » (elle), un verbe en -er se termine par -e : qu\'elle tourne.', ['tournera', 'tournes', 'tournent']),
    J('c10-inv-104', 1, T, 'Il faut que je', 'prendre', 'prenne', 'mon carnet pour noter les mesures.', 'Après « il faut que », c\'est le subjonctif. « Prendre » fait « prenn- » : que je prenne, avec -e.', ['prends', 'prendrai', 'prennes']),
    J('c10-inv-105', 1, T, 'Mon grand-père souhaite que tu', 'savoir', 'saches', 'utiliser l\'imprimante 3D.', 'Après « souhaite que », on emploie le subjonctif. « Savoir » devient « sach- » : que tu saches, avec -es.', ['sais', 'sauras', 'sache']),
    J('c10-inv-106', 1, T, 'Il faut que les robots', 'être', 'soient', 'chargés avant la démonstration.', 'Après « il faut que », c\'est le subjonctif. « Être » est irrégulier : qu\'ils soient, avec -ent.', ['sont', 'seront', 'soit']),
    J('c10-inv-107', 1, T, 'La maîtresse veut que vous', 'faire', 'fassiez', 'une maquette de moulin.', 'Après « veut que », on emploie le subjonctif. « Faire » devient « fass- », et avec « vous », -iez : que vous fassiez.', ['faites', 'ferez', 'fassions']),
    J('c10-inv-108', 1, T, 'Il faut que l\'inventeur', 'avoir', 'ait', 'un brevet pour protéger son idée.', 'Après « il faut que », c\'est le subjonctif. « Avoir » fait « qu\'il ait », avec un t (« que j\'aie » prend un e).', ['a', 'aura', 'aie']),
    J('c10-inv-109', 1, T, 'Pour que nous', 'aller', 'allions', 'au musée des Arts et Métiers, papa a acheté les billets.', 'Après « pour que », on met le subjonctif. Avec « nous », « aller » garde le radical « all- » : que nous allions.', ['allons', 'irons', 'alliez']),
    J('c10-inv-110', 1, T, 'Je veux que la machine', 'imprimer', 'imprime', 'cent affiches avant ce soir.', 'Après « je veux que », c\'est le subjonctif. Avec « la machine » (elle), un verbe en -er prend -e : qu\'elle imprime.', ['imprimera', 'imprimes', 'impriment']),

    // Palier 2 : saisie
    J('c10-inv-201', 2, T, 'Il faut que tu', 'brancher', 'branches', 'le câble rouge sur la borne plus.', 'Après « il faut que », on emploie le subjonctif. Avec « tu », un verbe en -er prend -es : que tu branches.'),
    J('c10-inv-202', 2, T, 'Le professeur veut que les élèves', 'finir', 'finissent', 'leur pont en spaghettis avant midi.', 'Après « veut que », c\'est le subjonctif. « Finir » garde -iss-, et avec « ils », -ent : qu\'ils finissent.'),
    J('c10-inv-203', 2, T, 'Pour que le robot', 'avancer', 'avance', ', il faut appuyer sur le bouton vert.', 'Après « pour que », on met le subjonctif. Avec « le robot » (il), un verbe en -er prend -e : qu\'il avance.'),
    J('c10-inv-204', 2, T, 'Il faut que j\'', 'aller', 'aille', 'chercher des vis à la quincaillerie.', 'Après « il faut que », c\'est le subjonctif. « Aller » est irrégulier : que j\'aille, avec -lle et un e final.'),
    J('c10-inv-205', 2, T, 'Maman aimerait que tu', 'être', 'sois', 'patient avec ton prototype.', 'Après « aimerait que », on emploie le subjonctif. « Être » est irrégulier : que tu sois, avec un s.'),
    J('c10-inv-206', 2, T, 'Il faut que le chercheur', 'faire', 'fasse', 'une pause entre deux expériences.', 'Après « il faut que », c\'est le subjonctif. « Faire » devient « fass- » : qu\'il fasse, avec -e.'),
    J('c10-inv-207', 2, T, 'Je veux que mes amis', 'venir', 'viennent', 'admirer ma machine à bulles.', 'Après « je veux que », on emploie le subjonctif. « Venir » fait « vienn- » : qu\'ils viennent, avec -ent.'),
    J('c10-inv-208', 2, T, 'Pour que l\'imprimeur', 'pouvoir', 'puisse', 'travailler, il faut de l\'encre et du papier.', 'Après « pour que », on met le subjonctif. « Pouvoir » devient « puiss- » : qu\'il puisse, avec -e.'),
    J('c10-inv-209', 2, T, 'Il faut que les apprenties', 'prendre', 'prennent', 'des mesures très précises.', 'Après « il faut que », c\'est le subjonctif. « Prendre » fait « prenn- », et avec « elles », -ent : qu\'elles prennent.'),
    J('c10-inv-210', 2, T, 'Le jury souhaite que l\'inventrice', 'expliquer', 'explique', 'le fonctionnement de son robot.', 'Après « souhaite que », on emploie le subjonctif. Avec « l\'inventrice » (elle), -e : qu\'elle explique.'),

    // Palier 3 : saisie, verbes irréguliers
    J('c10-inv-301', 3, T, 'Il faut que les ingénieurs', 'savoir', 'sachent', 'programmer ce bras articulé.', 'Après « il faut que », c\'est le subjonctif. « Savoir » devient « sach- », et avec « ils », -ent : qu\'ils sachent.'),
    J('c10-inv-302', 3, T, 'Pour que tu', 'avoir', 'aies', 'assez de lumière, j\'allume la lampe de l\'atelier.', 'Après « pour que », on met le subjonctif. « Avoir » avec « tu » : que tu aies, avec -ies (et non « ais »).'),
    J('c10-inv-303', 3, T, 'Mon oncle veut que je', 'réussir', 'réussisse', 'mon premier circuit électrique.', 'Après « veut que », c\'est le subjonctif. « Réussir » suit « finir » : que je réussisse, avec -iss- et -e.'),
    J('c10-inv-304', 3, T, 'Il faut que la fusée à eau, gonflée avec soin par les élèves,', 'monter', 'monte', 'très haut.', 'Après « il faut que », c\'est le subjonctif. Le sujet est « la fusée », pas « les élèves » : qu\'elle monte, avec -e.'),
    J('c10-inv-305', 3, T, 'Il faut que le drone', 'revenir', 'revienne', 'avant la fin de la récréation.', 'Après « il faut que », c\'est le subjonctif. « Revenir » se conjugue comme « venir » : qu\'il revienne.'),
    J('c10-inv-306', 3, T, 'Pour que les visiteurs', 'comprendre', 'comprennent', 'l\'imprimerie, l\'animateur montre une vieille presse.', 'Après « pour que », on met le subjonctif. « Comprendre » suit « prendre » : qu\'ils comprennent, avec deux n.'),
    J('c10-inv-307', 3, T, 'Il faut que tu', 'croire', 'croies', 'en ton idée, même si les premiers essais ratent.', 'Après « il faut que », c\'est le subjonctif. « Croire » fait « croi- », puis -es avec « tu » : que tu croies.'),
    J('c10-inv-308', 3, T, 'La directrice du musée veut que les enfants', 'pouvoir', 'puissent', 'toucher les machines anciennes.', 'Après « veut que », c\'est le subjonctif. « Pouvoir » devient « puiss- », et avec « ils », -ent : qu\'ils puissent.'),
    J('c10-inv-309', 3, T, 'Mon professeur attend que je', 'résoudre', 'résolve', 'seul ce problème de circuit.', 'Après « attend que », c\'est le subjonctif. « Résoudre » fait « résolv- » : que je résolve, avec -e.'),
    J('c10-inv-310', 3, T, 'Pour que le prototype', 'être', 'soit', 'prêt lundi, nous travaillerons tout le week-end.', 'Après « pour que », on met le subjonctif. « Être » avec « il » : qu\'il soit, avec un t.'),

    // Palier 4 : saisie, « nous » et « vous », « bien que », « avant que »
    J('c10-inv-401', 4, T, 'Bien que nous', 'être', 'soyons', 'encore jeunes, nous construisons de vrais robots.', 'Après « bien que », c\'est le subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i.'),
    J('c10-inv-402', 4, T, 'Il faut que vous', 'aller', 'alliez', 'voir la machine à calculer de Pascal au musée.', 'Après « il faut que », on emploie le subjonctif. Avec « vous », radical « all- » puis -iez : que vous alliez.'),
    J('c10-inv-403', 4, T, 'Avant que vous', 'finir', 'finissiez', 'la maquette, montrez-moi le plan.', 'Après « avant que », on met le subjonctif. « Finir » garde -iss-, et avec « vous », -iez : que vous finissiez.'),
    J('c10-inv-404', 4, T, 'Bien que la vieille presse de l\'imprimeur, réparée par mes oncles,', 'paraître', 'paraisse', 'fragile, elle imprime encore très bien.', 'Après « bien que », c\'est le subjonctif. Le sujet « la presse » est loin du verbe : qu\'elle paraisse, avec -aisse.'),
    J('c10-inv-405', 4, T, 'Il faut que nous', 'avoir', 'ayons', 'tous des lunettes de protection au laboratoire.', 'Après « il faut que », c\'est le subjonctif. « Avoir » avec « nous » : que nous ayons, avec un y et sans i.'),
    J('c10-inv-406', 4, T, 'Avant que nous', 'commencer', 'commencions', 'l\'expérience, la chimiste vérifie les flacons.', 'Après « avant que », on met le subjonctif. Avec « nous », -ions ; pas de cédille devant le i : commencions.'),
    J('c10-inv-407', 4, T, 'Je veux que vous', 'être', 'soyez', 'fiers de votre invention.', 'Après « je veux que », on emploie le subjonctif. « Être » avec « vous » : que vous soyez, avec un y.'),
    J('c10-inv-408', 4, T, 'Bien que vous', 'savoir', 'sachiez', 'déjà coder, ce stage vous apprendra beaucoup.', 'Après « bien que », c\'est le subjonctif. « Savoir » devient « sach- », et avec « vous », -iez : que vous sachiez.'),
    J('c10-inv-409', 4, T, 'Avant que nous', 'prendre', 'prenions', 'des photos, rangeons l\'atelier.', 'Après « avant que », on met le subjonctif. Avec « nous », « prendre » fait « pren- » puis -ions : prenions.'),
    J('c10-inv-410', 4, T, 'Le jury veut que nous', 'venir', 'venions', 'présenter notre robot demain.', 'Après « veut que », c\'est le subjonctif. Avec « nous », le radical est « ven- », puis -ions : que nous venions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent ou adjectif
    A('c11-inv-101', 1, T, 'L\'inventeur réfléchit en', 'dessiner', 'dessinant', 'des croquis dans son carnet.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et ne change jamais : en dessinant.', ['dessinants', 'dessine', 'dessiné']),
    A('c11-inv-102', 1, T, 'Nous avons visité une exposition', 'surprendre', 'surprenante', 'sur les robots.', '« Surprenante » décrit une qualité de l\'exposition : c\'est un adjectif, accordé au féminin singulier : -ante.', ['surprenant', 'surprenants', 'surprenait']),
    A('c11-inv-103', 1, T, 'Les apprentis rangent l\'imprimerie en', 'siffler', 'sifflant', 'joyeusement.', 'Après « en », c\'est un gérondif : le participe présent reste invariable, même avec « les apprentis » : en sifflant.', ['sifflants', 'sifflent', 'sifflé']),
    A('c11-inv-104', 1, T, 'Ce petit robot a deux yeux', 'clignoter', 'clignotants', 'qui changent de couleur.', '« Clignotants » décrit une qualité des yeux : c\'est un adjectif, accordé au masculin pluriel avec un s.', ['clignotant', 'clignotantes', 'clignotent']),
    A('c11-inv-105', 1, T, 'La chercheuse note ses résultats en', 'observer', 'observant', 'l\'écran.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et reste invariable : en observant.', ['observants', 'observe', 'observé']),
    A('c11-inv-106', 1, T, 'L\'imprimante 3D fabrique des objets', 'étonner', 'étonnants', 'en plastique.', '« Étonnants » décrit une qualité des objets : c\'est un adjectif, accordé avec « des objets », masculin pluriel.', ['étonnant', 'étonnantes', 'étonnent']),
    A('c11-inv-107', 1, T, 'En', 'tourner', 'tournant', 'la manivelle, tu fais avancer la petite grue.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et reste invariable : en tournant.', ['tournants', 'tourné', 'tournes']),
    A('c11-inv-108', 1, T, 'Ce robot a une voix', 'charmer', 'charmante', 'et douce.', '« Charmante » décrit une qualité de la voix, comme « douce » : c\'est un adjectif, accordé au féminin singulier.', ['charmant', 'charmantes', 'charmait']),
    A('c11-inv-109', 1, T, 'Cette nouvelle lampe produit une lumière', 'éblouir', 'éblouissante', '.', '« Éblouissante » décrit une qualité de la lumière : c\'est un adjectif, accordé au féminin singulier : -ante.', ['éblouissant', 'éblouissantes', 'éblouissait']),
    A('c11-inv-110', 1, T, 'Mon frère a trouvé une solution', 'amuser', 'amusante', 'pour ranger ses câbles.', '« Amusante » dit comment est la solution : c\'est un adjectif, accordé avec « une solution », féminin singulier.', ['amusant', 'amusantes', 'amusait']),

    // Palier 2 : saisie
    A('c11-inv-201', 2, T, 'La chercheuse travaille en', 'écouter', 'écoutant', 'de la musique douce.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en écoutant.'),
    A('c11-inv-202', 2, T, 'Ce jeu de construction est vraiment', 'captiver', 'captivant', 'pour toute la famille.', '« Captivant » dit comment est le jeu : c\'est un adjectif, accordé avec « ce jeu », masculin singulier.'),
    A('c11-inv-203', 2, T, 'Les élèves,', 'suivre', 'suivant', 'les consignes du plan, montent leur éolienne.', '« Suivant » est suivi d\'un complément (les consignes) : c\'est un participe présent, il ne s\'accorde pas.'),
    A('c11-inv-204', 2, T, 'Le savant a présenté des expériences', 'intéresser', 'intéressantes', 'sur l\'électricité.', '« Intéressantes » décrit les expériences : c\'est un adjectif, accordé au féminin pluriel : -antes.'),
    A('c11-inv-205', 2, T, 'En', 'appuyer', 'appuyant', 'sur ce bouton, on allume tout l\'atelier.', 'Après « en », c\'est un gérondif : le participe présent est invariable. « Appuyer » garde son y : en appuyant.'),
    A('c11-inv-206', 2, T, 'Les voitures', 'rouler', 'roulant', 'à l\'énergie solaire font très peu de bruit.', '« Roulant » est suivi d\'un complément (à l\'énergie solaire) : c\'est un participe présent, invariable.'),
    A('c11-inv-207', 2, T, 'Le robot a une carrosserie', 'étinceler', 'étincelante', 'toute neuve.', '« Étincelante » décrit la carrosserie : c\'est un adjectif, accordé au féminin singulier : -ante.'),
    A('c11-inv-208', 2, T, 'Ma cousine a appris l\'histoire de la radio en', 'lire', 'lisant', 'un livre sur Marconi.', 'Après « en », c\'est un gérondif : le participe présent est invariable. « Lire » fait « lis- » : en lisant.'),
    A('c11-inv-209', 2, T, 'Les inventrices,', 'saluer', 'saluant', 'le public, quittent la scène.', '« Saluant » est suivi d\'un complément (le public) : c\'est un participe présent, il ne s\'accorde pas.'),
    A('c11-inv-210', 2, T, 'Les drones ont fait des figures', 'impressionner', 'impressionnantes', 'au-dessus du stade.', '« Impressionnantes » décrit les figures : c\'est un adjectif, accordé au féminin pluriel : -antes.'),

    // Palier 3 : saisie
    A('c11-inv-301', 3, T, 'C\'est en', 'échouer', 'échouant', 'plusieurs fois que les inventrices ont trouvé la bonne idée.', '« C\'est en… que » encadre un gérondif : le participe présent reste invariable, même avec « les inventrices » : en échouant.'),
    A('c11-inv-302', 3, T, 'Ces deux presses,', 'fonctionner', 'fonctionnant', 'à l\'électricité, impriment des milliers de livres.', '« Fonctionnant » est suivi d\'un complément (à l\'électricité) : c\'est un participe présent, invariable.'),
    A('c11-inv-303', 3, T, 'Les explications de l\'animatrice étaient', 'passionner', 'passionnantes', 'et très claires.', '« Passionnantes » décrit les explications, comme « claires » : c\'est un adjectif, au féminin pluriel.'),
    A('c11-inv-304', 3, T, 'Les techniciens,', 'connaître', 'connaissant', 'bien la machine, la réparent en dix minutes.', '« Connaissant » est suivi d\'un complément (la machine) : participe présent invariable. « Connaître » fait « connaiss- ».'),
    A('c11-inv-305', 3, T, 'Le prototype a donné des résultats', 'satisfaire', 'satisfaisants', 'dès le premier essai.', '« Satisfaisants » décrit les résultats : c\'est un adjectif, accordé au masculin pluriel. « Satisfaire » fait « satisfais- ».'),
    A('c11-inv-306', 3, T, 'Les pages,', 'sortir', 'sortant', 'de la presse, sont encore tièdes.', '« Sortant » est suivi d\'un complément (de la presse) : c\'est un participe présent, il ne s\'accorde pas.'),
    A('c11-inv-307', 3, T, 'Ma tante est une inventrice', 'pétiller', 'pétillante', 'qui a mille idées.', '« Pétillante » décrit une qualité de l\'inventrice : c\'est un adjectif, accordé au féminin singulier.'),
    A('c11-inv-308', 3, T, 'En', 'mélanger', 'mélangeant', 'les deux liquides, la chimiste obtient une mousse bleue.', 'Après « en », c\'est un gérondif, invariable. On garde le e après le g pour le son [ʒ] : en mélangeant.'),
    A('c11-inv-309', 3, T, 'Ces robots sont', 'obéir', 'obéissants', ': ils rangent tout quand on le demande.', '« Obéissants » décrit une qualité des robots, après « sont » : c\'est un adjectif, accordé au masculin pluriel.'),
    A('c11-inv-310', 3, T, 'Mes amies,', 'espérer', 'espérant', 'gagner le concours, perfectionnent leur robot.', '« Espérant » est suivi d\'un complément (gagner le concours) : c\'est un participe présent, invariable.'),

    // Palier 4 : saisie, paires qui changent d'orthographe
    A('c11-inv-401', 4, T, 'Ce long travail d\'assemblage est vraiment', 'fatiguer', 'fatigant', '.', '« Fatigant » décrit le travail : c\'est un adjectif, et il s\'écrit sans u, contrairement au participe « fatiguant ».'),
    A('c11-inv-402', 4, T, 'En', 'fatiguer', 'fatiguant', 'trop le moteur, on l\'use plus vite.', 'Après « en », c\'est un gérondif : le participe présent garde le u du verbe « fatiguer » : en fatiguant.'),
    A('c11-inv-403', 4, T, 'Le modèle', 'précéder', 'précédent', 'de ce robot était deux fois plus lourd.', '« Précédent » décrit le modèle (celui d\'avant) : c\'est un adjectif, écrit -ent et non -ant comme le participe.'),
    A('c11-inv-404', 4, T, 'Les jours', 'précéder', 'précédant', 'le concours, nous avons tout vérifié.', '« Précédant » est suivi d\'un complément (le concours) : c\'est un participe présent, écrit -ant et invariable.'),
    A('c11-inv-405', 4, T, 'L\'inventrice a fait une démonstration', 'convaincre', 'convaincante', 'devant le jury.', '« Convaincante » décrit la démonstration : c\'est un adjectif, écrit avec c (et non qu), au féminin singulier.'),
    A('c11-inv-406', 4, T, 'Les deux chercheurs,', 'convaincre', 'convainquant', 'peu à peu le public, ont gagné le prix.', '« Convainquant » a un complément (le public) : c\'est un participe présent, invariable, écrit avec qu.'),
    A('c11-inv-407', 4, T, 'Les robots', 'communiquer', 'communiquant', 'entre eux par radio travaillent en équipe.', '« Communiquant » montre une action, avec un complément : c\'est un participe présent, écrit avec qu et invariable.'),
    A('c11-inv-408', 4, T, 'Nous avons fabriqué des vases', 'communiquer', 'communicants', 'pour une expérience sur l\'eau.', '« Communicants » décrit les vases : c\'est un adjectif, écrit avec c (et non qu), accordé au masculin pluriel.'),
    A('c11-inv-409', 4, T, 'Les élèves', 'exceller', 'excellant', 'en programmation aident leurs camarades.', '« Excellant » est suivi d\'un complément (en programmation) : c\'est un participe présent, écrit -ant et invariable.'),
    A('c11-inv-410', 4, T, 'Cette imprimante 3D donne des résultats', 'exceller', 'excellents', '.', '« Excellents » décrit les résultats : c\'est un adjectif, écrit -ent (et non -ant), accordé au masculin pluriel.')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, tous les temps
    P('c12-inv-101', 1, T, 'En ce moment, au club de robotique, vous', 'programmer', 'programmez', 'un robot danseur.', '« En ce moment » indique le présent. Avec « vous », un verbe en -er prend la terminaison -ez : vous programmez.', ['programmiez', 'programmerez', 'programment']),
    I('c12-inv-102', 1, T, 'Autrefois, les imprimeurs', 'placer', 'plaçaient', 'chaque lettre à la main.', '« Autrefois » indique une habitude passée : imparfait. Avec « ils », -aient, et une cédille devant le a : plaçaient.', ['plaçait', 'placeront', 'placent']),
    F('c12-inv-103', 1, T, 'L\'an prochain, quand elle aura douze ans, ma sœur', 'construire', 'construira', 'une éolienne pour le jardin.', '« Quand elle aura douze ans » indique le futur. On garde « construir- » et on ajoute -a avec « elle » : construira.', ['construirait', 'construit', 'construiront']),
    E('c12-inv-104', 1, T, 'Mon grand-père m\'apprend à', 'réparer', 'réparer', 'les vieilles radios.', 'Après la préposition « à », le verbe reste à l\'infinitif. Remplace par « vendre » : à vendre, donc -er.', ['réparé', 'réparait', 'réparez']),
    C('c12-inv-105', 1, T, 'Hier, l\'inventrice a', 'ouvrir', 'ouvert', 'son atelier aux enfants du quartier.', '« Hier » et l\'auxiliaire « a » : passé composé. « Ouvrir » a un participe en -ert, sans accord après avoir : ouvert.', ['ouverte', 'ouvri', 'ouvrit']),
    D('c12-inv-106', 1, T, 'Si j\'avais une imprimante 3D, je', 'fabriquer', 'fabriquerais', 'des jouets pour mes amis.', '« Si j\'avais » appelle le conditionnel. Avec « je », la terminaison est -rais : je fabriquerais.', ['fabriquerai', 'fabrique', 'fabriquerait']),
    O('c12-inv-107', 1, T, '', 'brancher', 'Branche', 'le câble, puis appuie sur le bouton !', '« Appuie » montre qu\'on parle à une personne : impératif avec « tu ». Un verbe en -er n\'y prend pas de s : branche.', ['Branches', 'Branchez', 'Brancher']),
    S('c12-inv-108', 1, T, 'Soudain, le robot', 'lever', 'leva', 'le bras et salua le public.', '« Soudain » et « salua » racontent des actions brèves : passé simple. Avec « il », un verbe en -er prend -a : il leva.', ['levait', 'levat', 'lève']),
    R('c12-inv-109', 1, T, 'Quand nous sommes entrés dans la salle, le vieux projecteur', B, 'avait', 'déjà diffusé trois films.', 'Les films sont diffusés avant notre entrée : plus-que-parfait. « Diffuser » prend avoir, avec « il » : il avait.', ['était', 'étais', 'avaient']),
    U('c12-inv-110', 1, T, 'Il faut que vous', 'lire', 'lisiez', 'la notice avant d\'utiliser la machine.', 'Après « il faut que », on emploie le subjonctif. « Lire » fait « lis- », et avec « vous », -iez : que vous lisiez.', ['lisez', 'lirez', 'lisions']),

    // Palier 2 : saisie
    N('c12-inv-201', 2, T, 'La scientifique explique son expérience en', 'montrer', 'montrant', 'des photos.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en montrant.'),
    P('c12-inv-202', 2, T, 'En ce moment, au laboratoire, nous', 'mesurer', 'mesurons', 'la vitesse d\'un petit chariot.', '« En ce moment » indique le présent. Avec « nous », un verbe en -er prend la terminaison -ons : nous mesurons.'),
    I('c12-inv-203', 2, T, 'Quand il était enfant, Louis Braille', 'apprendre', 'apprenait', 'peu à peu à lire avec de grosses lettres en relief.', '« Quand il était enfant » et « peu à peu » montrent une action qui dure dans le passé : imparfait. « Apprendre » fait « appren- » puis -ait.'),
    F('c12-inv-204', 2, T, 'Demain, quand tu viendras à l\'atelier, nous', 'peindre', 'peindrons', 'la chocolaterie de Willy Wonka.', '« Demain » et « quand tu viendras » indiquent le futur. « Peindre » perd son e, puis -ons : nous peindrons.'),
    C('c12-inv-205', 2, T, 'Ce matin, nous avons', 'finir', 'fini', 'le montage du télescope.', 'Après « nous avons », c\'est le participe passé. Au féminin on dit « finie » : on n\'entend rien, donc fini, avec un i.'),
    D('c12-inv-206', 2, T, 'Si tu me prêtais ton tournevis, je', 'serrer', 'serrerais', 'cette petite vis.', '« Si tu me prêtais » appelle le conditionnel. On garde l\'infinitif et on ajoute -ais avec « je » : je serrerais.'),
    O('c12-inv-207', 2, T, '', 'regarder', 'Regardez', 'bien votre robot, les enfants : il va danser !', 'On parle à plusieurs enfants (« votre robot ») : impératif avec « vous », sans sujet. Un verbe en -er prend -ez : regardez.'),
    S('c12-inv-208', 2, T, 'Ce jour-là, les frères Lumière', 'projeter', 'projetèrent', 'leurs films, et les spectateurs émerveillés applaudirent.', '« Ce jour-là » et « applaudirent » racontent des actions terminées : passé simple. Avec « ils », -èrent, et un seul t : projetèrent.'),
    E('c12-inv-209', 2, T, 'Depuis ce matin, vous', 'tester', 'testez', 'votre robot sur la piste.', 'Avec « vous », au présent, c\'est -ez. Remplace par « vous prenez » : ça marche, donc testez.'),
    U('c12-inv-210', 2, T, 'Pour que la montgolfière', 'monter', 'monte', ', il faut chauffer l\'air qu\'elle contient.', 'Après « pour que », on met le subjonctif. Avec « la montgolfière » (elle), un verbe en -er prend -e : qu\'elle monte.'),

    // Palier 3 : saisie, phrases plus riches
    R('c12-inv-301', 3, T, 'Quand Louis Blériot a traversé la Manche en avion, en 1909, il', B, 'avait', 'déjà construit plusieurs appareils.', 'Les avions sont construits avant la traversée de 1909 : plus-que-parfait. « Construire » prend avoir : il avait.'),
    S('c12-inv-302', 3, T, 'Tout à coup, les deux robots', 'partir', 'partirent', 'en même temps et franchirent la ligne.', '« Tout à coup » et « franchirent » : récit au passé simple. « Partir » fait -irent avec « ils » : ils partirent.'),
    D('c12-inv-303', 3, T, 'À ta place, je', 'recharger', 'rechargerais', 'la batterie avant la démonstration.', '« À ta place » donne un conseil : c\'est le conditionnel. Avec « je », la terminaison est -rais : je rechargerais.'),
    F('c12-inv-304', 3, T, 'Quand vous serez ingénieurs, vous', 'concevoir', 'concevrez', 'peut-être des robots pour explorer Mars.', '« Quand vous serez ingénieurs » indique le futur. « Concevoir » fait « concevr- », puis -ez : vous concevrez.'),
    I('c12-inv-305', 3, T, 'À cette époque, nous', 'ranger', 'rangions', 'les outils de grand-père chaque dimanche.', '« À cette époque » indique une habitude passée : imparfait. Avec « nous », -ions, sans e après le g : rangions.'),
    P('c12-inv-306', 3, T, 'En ce moment, sur la scène, les chercheuses', 'recevoir', 'reçoivent', 'un prix pour leur robot sous-marin.', '« En ce moment » indique le présent. « Recevoir » fait « reçoiv- » avec une cédille, et -ent avec « elles ».'),
    C('c12-inv-307', 3, T, 'Hier soir, les inventrices sont', 'venir', 'venues', 'présenter leur machine à l\'école.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : « les inventrices », féminin pluriel, donc -ues.'),
    N('c12-inv-308', 3, T, 'Au musée, le guide a raconté des anecdotes', 'amuser', 'amusantes', 'sur Léonard de Vinci.', '« Amusantes » décrit une qualité des anecdotes : c\'est un adjectif, accordé au féminin pluriel : -antes.'),
    E('c12-inv-309', 3, T, 'Mon frère a longtemps hésité avant de', 'dessiner', 'dessiner', 'les plans de sa cabane à oiseaux.', 'Après « avant de », le verbe reste à l\'infinitif, malgré « a hésité » plus tôt. Remplace par « vendre » : avant de vendre, donc -er.'),
    O('c12-inv-310', 3, T, '', 'avoir', 'Ayez', 'toujours un carnet pour noter vos idées, jeunes inventeurs !', 'On parle aux jeunes inventeurs : impératif avec « vous ». « Avoir » est irrégulier : aie, ayons, ayez.'),

    // Palier 4 : saisie, pièges
    U('c12-inv-401', 4, T, 'Bien que vous', 'croire', 'croyiez', 'déjà tout savoir, écoutez encore les conseils de l\'ingénieure.', 'Après « bien que », c\'est le subjonctif. Avec « vous », « croire » fait « croy- » puis -iez : croyiez, avec y et i (et non « croyez »).'),
    R('c12-inv-402', 4, T, 'Quand le gardien a ouvert la salle, les élèves s\'', B, 'étaient', 'déjà rassemblés autour de la machine à vapeur.', '« Se rassembler » est un verbe en « se » : il prend être. Ils se sont rassemblés avant l\'ouverture : ils s\'étaient.'),
    S('c12-inv-403', 4, T, 'Ce jour-là, l\'inventeur', 'tenir', 'tint', 'sa promesse : il présenta enfin son robot.', '« Ce jour-là » et « présenta » : récit au passé simple. « Tenir » fait -int avec « il » : il tint.'),
    D('c12-inv-404', 4, T, 'Si nous avions plus de temps, nous', 'améliorer', 'améliorerions', 'notre prototype.', '« Si nous avions » appelle le conditionnel. On garde l\'infinitif et on ajoute -ions : nous améliorerions.'),
    F('c12-inv-405', 4, T, 'Demain matin, c\'est promis, j\'', 'envoyer', 'enverrai', 'les plans de la machine au concours, et le jury les recevra le soir même.', '« Demain matin, c\'est promis » et « recevra » : futur certain. « Envoyer » fait « enverr- », et avec « je », -rai sans s.'),
    O('c12-inv-406', 4, T, '', 'aller', 'Vas', '-y, Hugo : l\'atelier de l\'inventeur est ouvert !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    N('c12-inv-407', 4, T, 'Les éoliennes,', 'produire', 'produisant', 'de l\'électricité, tournent au moindre souffle.', '« Produisant » est suivi d\'un complément (de l\'électricité) : participe présent invariable. « Produire » fait « produis- ».'),
    I('c12-inv-408', 4, T, 'Quand nous étions petits, nous', 'étudier', 'étudiions', 'les étoiles avec la lunette de papi.', '« Quand nous étions petits » : habitude passée, imparfait. Radical « étudi- » + -ions : deux i dans étudiions.'),
    C('c12-inv-409', 4, T, 'Ce week-end, ma cousine a', 'peindre', 'peint', 'son robot en vert.', '« Ce week-end » et l\'auxiliaire « a » : passé composé. Au féminin on dit « peinte » : on entend le t, donc peint.'),
    P('c12-inv-410', 4, T, 'En ce moment, l\'ingénieure', 'appeler', 'appelle', 'son équipe pour le dernier test.', '« En ce moment » indique le présent. « Appeler » double le l devant un e muet : elle appelle.')
  ]);
})();
