/** Thème inventions : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'inventions';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er, dont -cer et -ger avec nous
    P('c1-inv-101', 1, T, 'Chaque matin, l\'inventrice', 'dessiner', 'dessine', 'un nouveau prototype dans son carnet.', '« Chaque matin » montre une habitude : c\'est le présent. Avec « l\'inventrice » (elle), un verbe en -er prend -e.', ['dessines', 'dessinent', 'dessiné']),
    P('c1-inv-102', 1, T, 'Dans le laboratoire, nous', 'commencer', 'commençons', 'chaque expérience par un schéma.', 'Avec « nous », le présent prend -ons ; on ajoute une cédille pour garder le son [s] : nous commençons.', ['commencons', 'commençont', 'commence']),
    P('c1-inv-103', 1, T, 'Aujourd\'hui, à la fête de la science, tu', 'présenter', 'présentes', 'ton robot aux visiteurs.', '« Aujourd\'hui » indique le présent. Avec « tu », un verbe en -er prend toujours -es : tu présentes.', ['présente', 'présentent', 'présentez']),
    P('c1-inv-104', 1, T, 'Avec ce petit tournevis, je', 'réparer', 'répare', 'le bras du robot.', 'Au présent, avec « je », un verbe en -er se termine par -e, sans s : je répare.', ['répares', 'réparent', 'réparer']),
    P('c1-inv-105', 1, T, 'Chaque soir, vous', 'ranger', 'rangez', 'les outils de l\'atelier.', '« Chaque soir » montre une habitude : c\'est le présent. Avec « vous », la terminaison est -ez : vous rangez.', ['rangé', 'rangent', 'rangeons']),
    P('c1-inv-106', 1, T, 'Les élèves du club', 'programmer', 'programment', 'un robot qui suit une ligne noire.', 'Le sujet « les élèves » est au pluriel (ils) : au présent, le verbe en -er prend -ent, qu\'on n\'entend pas.', ['programme', 'programmes', 'programmons']),
    P('c1-inv-107', 1, T, 'Pendant les essais, nous', 'changer', 'changeons', 'souvent les piles du prototype.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour le son [ʒ] : nous changeons.', ['changons', 'changeont', 'change']),
    P('c1-inv-108', 1, T, 'Une ampoule à LED', 'consommer', 'consomme', 'beaucoup moins d\'électricité qu\'une ampoule à filament.', 'Le sujet « une ampoule » est au singulier (elle) : au présent, le verbe en -er prend -e.', ['consommes', 'consomment', 'consommons']),
    P('c1-inv-109', 1, T, 'Dans l\'imprimerie, les ouvriers', 'plier', 'plient', 'les grandes feuilles du journal.', 'Le sujet « les ouvriers » est au pluriel (ils) : au présent, on écrit -ent après le radical pli- : ils plient.', ['plie', 'plies', 'pliez']),
    P('c1-inv-110', 1, T, 'Ce matin, dans la cour, tu', 'tester', 'testes', 'ton prototype de fusée à eau.', 'Avec « tu », un verbe en -er au présent se termine par -es, même si on ne l\'entend pas : tu testes.', ['teste', 'testent', 'testez']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-inv-201', 2, T, 'Chaque vendredi, un admirateur du Gun-Club', 'finir', 'finit', 'une maquette de canon, et il la montre à ses amis.', '« Il la montre », au présent, montre le présent. Comme « finir », avec « il », on écrit -it : il finit.'),
    P('c1-inv-202', 2, T, 'Regarde : grâce à ce petit moteur, nous', 'réussir', 'réussissons', 'à faire rouler la voiture.', '« Regarde » montre que l\'action se passe maintenant. « Réussir » est comme « finir » : nous réussissons.'),
    P('c1-inv-203', 2, T, 'En ce moment, les lampes électriques du Nautilus', 'éclairer', 'éclairent', 'le grand salon.', '« En ce moment » indique le présent. Avec « les lampes » (elles), le verbe en -er prend -ent.'),
    P('c1-inv-204', 2, T, 'Avec beaucoup de soin, vous', 'assembler', 'assemblez', 'les pièces du robot pendant que je lis le plan.', '« Pendant que je lis » est au présent. Avec « vous », un verbe en -er prend -ez : vous assemblez.'),
    P('c1-inv-205', 2, T, 'Regarde : sous la loupe du chercheur, les grains de sable', 'grossir', 'grossissent', 'comme par magie.', '« Regarde » montre que ça se passe maintenant. « Grossir » est comme « finir » : avec un sujet pluriel, -issent.'),
    P('c1-inv-206', 2, T, 'Le soir, j\'', 'allumer', 'allume', 'une lampe solaire, et elle brille longtemps.', '« Elle brille », au présent, montre le présent. Avec « je » (j\'), un verbe en -er se termine par -e.'),
    P('c1-inv-207', 2, T, 'Pour ton robot, tu', 'choisir', 'choisis', 'les roues les plus légères pendant que je peins la carrosserie.', '« Pendant que je peins », au présent, montre le présent. « Choisir » est comme « finir » : avec « tu », c\'est -is.'),
    P('c1-inv-208', 2, T, 'Après chaque essai, les jeunes chercheurs', 'remplir', 'remplissent', 'un carnet d\'observations qu\'ils relisent ensuite.', '« Qu\'ils relisent », au présent, montre le présent. « Remplir » suit « finir » : ils remplissent.'),
    P('c1-inv-209', 2, T, 'En ce moment, au club des sciences, nous', 'imaginer', 'imaginons', 'une machine qui arrose les plantes.', '« En ce moment » indique le présent. Avec « nous », un verbe en -er prend la terminaison -ons : nous imaginons.'),
    P('c1-inv-210', 2, T, 'Aujourd\'hui, pour la fête de la science, ma sœur et moi', 'bâtir', 'bâtissons', 'une grue en carton.', '« Aujourd\'hui » indique le présent. « Ma sœur et moi », c\'est « nous » : comme « finir », nous bâtissons.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-inv-301', 3, T, 'Chaque matin, la scientifique', 'boire', 'boit', 'un jus d\'orange pendant que son robot prépare le café.', '« Pendant que son robot prépare », au présent, montre le présent. « Boire » fait « il boit », avec un t.'),
    P('c1-inv-302', 3, T, 'Pendant chaque essai du prototype, nous', 'prendre', 'prenons', 'des notes que nous comparons ensuite.', '« Nous comparons », au présent, montre le présent. « Prendre » perd son d avec « nous » : nous prenons.'),
    P('c1-inv-303', 3, T, 'Les visiteurs de la fête de la science', 'voir', 'voient', 'un robot qui danse.', 'Le sujet « les visiteurs » est au pluriel (ils) : « voir » fait « ils voient » au présent, avec -ent.'),
    P('c1-inv-304', 3, T, 'Regarde : avec ce microscope, tu', 'pouvoir', 'peux', 'observer une goutte d\'eau.', '« Regarde » montre le présent. « Pouvoir » change de radical : avec « tu », on écrit « tu peux », avec un x.'),
    P('c1-inv-305', 3, T, 'Aujourd\'hui, je', 'vouloir', 'veux', 'construire un robot qui range ma chambre.', '« Aujourd\'hui » indique le présent. « Vouloir » change de radical : avec « je », on écrit « je veux », avec un x.'),
    P('c1-inv-306', 3, T, 'En ce moment, dans l\'usine, les ingénieurs', 'mettre', 'mettent', 'des capteurs sur les bras du robot.', '« En ce moment » indique le présent. « Mettre » garde ses deux t : avec « les ingénieurs » (ils), ils mettent.'),
    P('c1-inv-307', 3, T, 'Maintenant, vous', 'savoir', 'savez', 'déjà brancher un petit circuit électrique.', '« Maintenant » indique le présent. Avec « vous », « savoir » prend -ez comme presque tous les verbes : vous savez.'),
    P('c1-inv-308', 3, T, 'Chaque semaine, mon grand-père', 'lire', 'lit', 'un magazine sur les inventions, puis il me le prête.', '« Il me le prête », au présent, montre le présent. Avec « il », « lire » se termine par un t : il lit.'),
    P('c1-inv-309', 3, T, 'En ce moment, tu', 'écrire', 'écris', 'le mode d\'emploi de ta machine.', '« En ce moment » indique le présent. Avec « tu », « écrire » se termine par -s : tu écris, sans e à la fin.'),
    P('c1-inv-310', 3, T, 'Ce petit robot aspirateur', 'aller', 'va', 'sous le canapé pendant que nous jouons.', '« Pendant que nous jouons », au présent, montre le présent. Avec « ce robot » (il), « aller » fait « il va ».'),

    // Palier 4 : saisie, pièges
    P('c1-inv-401', 4, T, 'Pour réveiller mon robot, j\'', 'appeler', 'appelle', 'son nom à voix haute, et ses yeux s\'allument.', '« Ses yeux s\'allument », au présent, montre le présent. « Appeler » double le l devant un e muet : j\'appelle.'),
    P('c1-inv-402', 4, T, 'Après chaque essai, la technicienne', 'jeter', 'jette', 'les fils usés dans un bac, puis elle trie le reste.', '« Elle trie », au présent, montre le présent. « Jeter » double le t devant un e muet : elle jette.'),
    P('c1-inv-403', 4, T, 'Aujourd\'hui, à la boutique du musée, j\'', 'acheter', 'achète', 'une maquette de locomotive.', '« Aujourd\'hui » indique le présent. « Acheter » ne double pas le t : il prend un accent grave, j\'achète.'),
    P('c1-inv-404', 4, T, 'Le bras du robot', 'lever', 'lève', 'une caisse de dix kilos, et les visiteurs applaudissent.', '« Les visiteurs applaudissent », au présent, montre le présent. « Lever » prend un accent grave devant un e muet : il lève.'),
    P('c1-inv-405', 4, T, 'Chaque soir, le robot', 'nettoyer', 'nettoie', 'le sol de l\'atelier pendant que nous dînons.', '« Pendant que nous dînons » est au présent. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-inv-406', 4, T, 'En ce moment, à la fête de la science, vous', 'faire', 'faites', 'des bulles géantes avec du savon.', '« En ce moment » indique le présent. Piège : avec « vous », « faire » ne prend pas -ez. On écrit « vous faites ».'),
    P('c1-inv-407', 4, T, 'Pendant la démonstration, vous', 'dire', 'dites', 'à voix haute chaque étape, et nous vous écoutons.', '« Nous vous écoutons », au présent, montre le présent. Piège : avec « vous », on écrit « vous dites ».'),
    P('c1-inv-408', 4, T, 'En ce moment, au club, les enfants', 'faire', 'font', 'voler des avions en papier.', '« En ce moment » indique le présent. Avec « les enfants » (ils), « faire » devient « ils font ».'),
    P('c1-inv-409', 4, T, 'Le samedi, mes cousins, qui adorent les vieilles machines,', 'aller', 'vont', 'au musée des Arts et Métiers.', 'Le sujet « mes cousins » (ils) est séparé du verbe par « qui adorent… ». Au présent, « aller » fait « ils vont ».'),
    P('c1-inv-410', 4, T, 'Ces engrenages minuscules, je', 'pouvoir', 'peux', 'enfin les compter grâce à la loupe de l\'horloger.', 'Piège : « ces engrenages » n\'est pas le sujet. Le sujet est « je » : au présent, « pouvoir » fait « je peux », avec un x.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-inv-101', 1, T, 'Autrefois, les imprimeurs', 'composer', 'composaient', 'les pages lettre par lettre.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.', ['composait', 'composent', 'composeront']),
    I('c2-inv-102', 1, T, 'Au Moyen Âge, les moines', 'copier', 'copiaient', 'les livres à la main.', '« Au Moyen Âge » décrit une habitude passée : imparfait. Avec « ils », on ajoute -aient au radical copi-.', ['copiait', 'copient', 'copieront']),
    I('c2-inv-103', 1, T, 'Avant l\'invention de l\'ampoule, on', 'éclairer', 'éclairait', 'les maisons avec des bougies.', '« Avant l\'invention de l\'ampoule » décrit un passé qui durait : imparfait. Avec « on », on écrit -ait.', ['éclairaient', 'éclaire', 'éclairera']),
    I('c2-inv-104', 1, T, 'Quand j\'étais petit, je', 'démonter', 'démontais', 'tous les vieux réveils de la maison.', '« Quand j\'étais petit » annonce une habitude passée : imparfait. Avec « je », la terminaison est -ais.', ['démontait', 'démonte', 'démonterai']),
    I('c2-inv-105', 1, T, 'À cette époque, tu', 'fabriquer', 'fabriquais', 'des robots en boîtes de conserve.', '« À cette époque » indique un passé qui durait : imparfait. Avec « tu », la terminaison est -ais.', ['fabriquait', 'fabriques', 'fabriqueras']),
    I('c2-inv-106', 1, T, 'À cette époque, chaque mercredi, nous', 'inventer', 'inventions', 'un nouveau jeu électrique.', 'Une habitude passée (« à cette époque, chaque mercredi ») demande l\'imparfait. Avec « nous » : -ions.', ['inventons', 'inventaient', 'inventerons']),
    I('c2-inv-107', 1, T, 'Quand vous étiez enfants, vous', 'écouter', 'écoutiez', 'la radio en famille le soir.', '« Quand vous étiez enfants » annonce une habitude passée : imparfait. Avec « vous », c\'est -iez.', ['écoutez', 'écoutaient', 'écouterez']),
    I('c2-inv-108', 1, T, 'Au XIXe siècle, les locomotives', 'fonctionner', 'fonctionnaient', 'grâce à la vapeur.', '« Au XIXe siècle » décrit un état qui durait dans le passé : imparfait. Avec « elles » : -aient.', ['fonctionnait', 'fonctionnent', 'fonctionneront']),
    I('c2-inv-109', 1, T, 'Autrefois, le savant', 'noter', 'notait', 'chaque résultat avec une plume.', '« Autrefois » indique une habitude passée : imparfait. Avec « le savant » (il), la terminaison est -ait.', ['notaient', 'note', 'notera']),
    I('c2-inv-110', 1, T, 'Quand Léa était petite, elle', 'regarder', 'regardait', 'les étoiles dans la lunette de son père.', '« Quand Léa était petite » annonce une habitude passée : imparfait. Avec « elle », c\'est -ait.', ['regardais', 'regarde', 'regardera']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-inv-201', 2, T, 'Autrefois, l\'horloger', 'finir', 'finissait', 'chaque montre à la main.', '« Autrefois » demande l\'imparfait. On part de « nous finissons » : radical finiss-, puis -ait avec « il ».'),
    I('c2-inv-202', 2, T, 'À cette époque, nous', 'prendre', 'prenions', 'des photos avec un appareil à pellicule.', '« À cette époque » demande l\'imparfait. On part de « nous prenons » : radical pren-, puis -ions.'),
    I('c2-inv-203', 2, T, 'Autrefois, les marins', 'voir', 'voyaient', 'la lumière du phare de très loin.', '« Autrefois » demande l\'imparfait. On part de « nous voyons » : radical voy-, puis -aient avec « ils ».'),
    I('c2-inv-204', 2, T, 'Quand j\'étais petit, je', 'faire', 'faisais', 'des expériences avec du vinaigre et du bicarbonate.', '« Quand j\'étais petit » demande l\'imparfait. De « nous faisons », on garde fais- et on ajoute -ais.'),
    I('c2-inv-205', 2, T, 'Autrefois, les ordinateurs', 'remplir', 'remplissaient', 'une pièce entière.', '« Autrefois » demande l\'imparfait. De « nous remplissons », on garde rempliss- et on ajoute -aient.'),
    I('c2-inv-206', 2, T, 'À cette époque, tu', 'écrire', 'écrivais', 'tes lettres sur une machine à écrire.', '« À cette époque » demande l\'imparfait. De « nous écrivons », on garde écriv- et on ajoute -ais.'),
    I('c2-inv-207', 2, T, 'Autrefois, chaque soir, l\'allumeur de réverbères', 'venir', 'venait', 'allumer les lampes de la rue.', 'Une habitude passée demande l\'imparfait. De « nous venons », on garde ven- et on ajoute -ait avec « il ».'),
    I('c2-inv-208', 2, T, 'Quand vous étiez au collège, vous', 'lire', 'lisiez', 'des revues de science.', '« Quand vous étiez au collège » demande l\'imparfait. De « nous lisons », on garde lis- et on ajoute -iez.'),
    I('c2-inv-209', 2, T, 'À cette époque, les inventeurs', 'pouvoir', 'pouvaient', 'travailler des années sur un seul prototype.', '« À cette époque » demande l\'imparfait. De « nous pouvons », on garde pouv- et on ajoute -aient.'),
    I('c2-inv-210', 2, T, 'Quand il était jeune, Thomas Edison', 'vendre', 'vendait', 'des journaux dans les trains.', '« Quand il était jeune » annonce une habitude passée : imparfait. De « nous vendons » : vend- et -ait.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer avec nous et vous
    I('c2-inv-301', 3, T, 'Au XVIIIe siècle, les savants', 'partager', 'partageaient', 'des découvertes par courrier.', 'À l\'imparfait, les verbes en -ger gardent le e devant -aient pour le son [ʒ] : ils partageaient.'),
    I('c2-inv-302', 3, T, 'À cette époque, l\'atelier de mon grand-père', 'être', 'était', 'plein de machines bruyantes.', '« À cette époque » demande l\'imparfait. « Être » change de radical : il ét-ait, avec -ait.'),
    I('c2-inv-303', 3, T, 'Quand nous étions petits, nous', 'étudier', 'étudiions', 'les aimants avec passion.', 'À l\'imparfait, « étudier » garde le i du radical étudi- avant -ions : nous étudiions, avec deux i.'),
    I('c2-inv-304', 3, T, 'Autrefois, à l\'atelier, vous', 'essayer', 'essayiez', 'chaque outil avant de l\'acheter.', '« Autrefois » demande l\'imparfait. Avec « vous », « essayer » garde le y et ajoute -iez : vous essayiez.'),
    I('c2-inv-305', 3, T, 'Chaque matin, à cette époque, l\'imprimeur', 'commencer', 'commençait', 'par nettoyer sa presse.', 'Une habitude passée demande l\'imparfait. Devant -ait, on met une cédille pour le son [s] : il commençait.'),
    I('c2-inv-306', 3, T, 'Autrefois, au club des sciences, nous', 'manger', 'mangions', 'le goûter à côté des robots.', 'Avec « nous », l\'imparfait prend -ions ; devant le i, le g garde le son [ʒ] sans e : nous mangions.'),
    I('c2-inv-307', 3, T, 'Après chaque séance, à cette époque, nous', 'nettoyer', 'nettoyions', 'les tubes du laboratoire.', 'Habitude passée, donc imparfait. Avec « nous », on garde le y du radical et on ajoute -ions.'),
    I('c2-inv-308', 3, T, 'Quand vous étiez petits, vous', 'crier', 'criiez', 'de joie devant chaque fusée à eau.', 'À l\'imparfait, « crier » garde le i du radical cri- avant -iez : vous criiez, avec deux i.'),
    I('c2-inv-309', 3, T, 'Au XIXe siècle, les trains à vapeur', 'être', 'étaient', 'beaucoup plus lents que nos TGV.', '« Au XIXe siècle » décrit un état passé : imparfait. « Être » fait « ils étaient », avec -aient.'),
    I('c2-inv-310', 3, T, 'Autrefois, tu', 'avoir', 'avais', 'un baladeur à cassettes dans ta poche.', '« Autrefois » demande l\'imparfait. De « nous avons », on garde av- et on ajoute -ais avec « tu ».'),

    // Palier 4 : saisie, pièges
    I('c2-inv-401', 4, T, 'Chaque été, quand j\'étais petit, mon oncle et moi', 'construire', 'construisions', 'un cerf-volant.', '« Mon oncle et moi », c\'est « nous ». Habitude passée : imparfait, radical construis- et -ions.'),
    I('c2-inv-402', 4, T, 'Autrefois, dans les ateliers de tissage, les métiers Jacquard', 'utiliser', 'utilisaient', 'des cartes perforées.', 'Le sujet est « les métiers », au pluriel (ils), loin du début. « Autrefois » : imparfait en -aient.'),
    I('c2-inv-403', 4, T, 'Autrefois, dans ce laboratoire parisien,', 'travailler', 'travaillaient', 'Pierre et Marie Curie.', 'Le sujet est placé après le verbe : « Pierre et Marie Curie » (ils). Imparfait en -aient.'),
    I('c2-inv-404', 4, T, 'À cette époque, ton frère et toi', 'réparer', 'répariez', 'les vélos du quartier.', '« Ton frère et toi », c\'est « vous ». « À cette époque » demande l\'imparfait : vous répariez.'),
    I('c2-inv-405', 4, T, 'Autrefois, les grosses machines de l\'imprimerie du village', 'faire', 'faisaient', 'un bruit de tonnerre.', 'Le sujet est « les machines » (elles), pas « du village ». Imparfait : radical fais- et -aient.'),
    I('c2-inv-406', 4, T, 'Quand nous étions petits, Sami et moi', 'rêver', 'rêvions', 'de construire une machine à voyager dans le temps.', '« Sami et moi », c\'est « nous ». « Quand nous étions petits » demande l\'imparfait : -ions.'),
    I('c2-inv-407', 4, T, 'Il y a longtemps, chaque nuit, les gardiens du phare', 'allumer', 'allumaient', 'une grande lampe à huile.', 'Le sujet est « les gardiens » (ils). Une habitude d\'il y a longtemps demande l\'imparfait : -aient.'),
    I('c2-inv-408', 4, T, 'Autrefois, le soir, vos parents et vous', 'jouer', 'jouiez', 'à des jeux de société près de la radio.', '« Vos parents et vous », c\'est « vous ». « Autrefois » demande l\'imparfait : vous jouiez, avec -iez.'),
    I('c2-inv-409', 4, T, 'Chaque jour, à son école parisienne, le jeune Louis Braille', 'perfectionner', 'perfectionnait', 'son alphabet de points en relief.', 'Le sujet est « Louis Braille » (il), placé loin. Une habitude passée demande l\'imparfait : -ait.'),
    I('c2-inv-410', 4, T, 'À cette époque, les élèves qui aimaient les sciences', 'venir', 'venaient', 'au club chaque mardi.', 'Le sujet est « les élèves » (ils), éloigné du verbe. Habitude passée : imparfait, ven- et -aient.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-inv-101', 1, T, 'Demain, à la fête de la science, je', 'montrer', 'montrerai', 'mon robot au public.', '« Demain » annonce le futur. On garde l\'infinitif « montrer » et on ajoute -ai avec « je ».', ['montrerais', 'montrais', 'montrera']),
    F('c3-inv-102', 1, T, 'L\'année prochaine, nous', 'visiter', 'visiterons', 'la Cité des sciences, à Paris.', '« L\'année prochaine » annonce le futur : infinitif « visiter » plus -ons avec « nous ».', ['visiterions', 'visitions', 'visiteront']),
    F('c3-inv-103', 1, T, 'Bientôt, ce robot', 'livrer', 'livrera', 'les colis du quartier.', '« Bientôt » annonce le futur : on garde l\'infinitif « livrer » et on ajoute -a avec « il ».', ['livrerait', 'livrait', 'livreront']),
    F('c3-inv-104', 1, T, 'Dans dix ans, tu', 'travailler', 'travailleras', 'peut-être dans un laboratoire.', '« Dans dix ans » annonce le futur : infinitif « travailler » plus -as avec « tu ».', ['travaillerais', 'travailles', 'travaillera']),
    F('c3-inv-105', 1, T, 'Demain matin, vous', 'brancher', 'brancherez', 'la nouvelle imprimante 3D.', '« Demain matin » annonce le futur : infinitif « brancher » plus -ez avec « vous ».', ['brancheriez', 'branchiez', 'brancheront']),
    F('c3-inv-106', 1, T, 'L\'été prochain, les élèves', 'lancer', 'lanceront', 'une fusée à eau dans le stade.', '« L\'été prochain » annonce le futur. Avec « les élèves » (ils), on ajoute -ont à l\'infinitif.', ['lanceraient', 'lançaient', 'lancera']),
    F('c3-inv-107', 1, T, 'Quand tu seras grand, tu', 'piloter', 'piloteras', 'peut-être un drone de secours.', '« Quand tu seras grand » annonce le futur : infinitif « piloter » plus -as avec « tu ».', ['piloterais', 'pilotes', 'pilotera']),
    F('c3-inv-108', 1, T, 'Bientôt, la chercheuse', 'présenter', 'présentera', 'sa découverte aux journalistes.', '« Bientôt » annonce le futur : infinitif « présenter » plus -a avec « elle ».', ['présenterait', 'présentait', 'présenteras']),
    F('c3-inv-109', 1, T, 'La semaine prochaine, nous', 'décorer', 'décorerons', 'la salle pour la fête de la science.', '« La semaine prochaine » annonce le futur : infinitif « décorer » plus -ons avec « nous ».', ['décorerions', 'décorions', 'décoreront']),
    F('c3-inv-110', 1, T, 'Demain, les ingénieurs', 'tester', 'testeront', 'le prototype d\'avion solaire.', '« Demain » annonce le futur. Avec « les ingénieurs » (ils), on ajoute -ont à l\'infinitif « tester ».', ['testeraient', 'testaient', 'testera']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, verbes en -ier et -ouer
    F('c3-inv-201', 2, T, 'Demain, quand il sera rechargé, le robot', 'finir', 'finira', 'de trier les pièces.', '« Quand il sera rechargé » est au futur. On garde l\'infinitif « finir » et on ajoute -a : il finira.'),
    F('c3-inv-202', 2, T, 'L\'an prochain, quand ils seront en CM2, les élèves', 'construire', 'construiront', 'un robot capable de dessiner.', '« Quand ils seront en CM2 » est au futur. Le e final de « construire » tombe, puis -ont : ils construiront.'),
    F('c3-inv-203', 2, T, 'Bientôt, quand tu connaîtras ce logiciel, tu', 'écrire', 'écriras', 'ton premier programme informatique.', '« Quand tu connaîtras » est au futur. Le e de « écrire » tombe, puis on ajoute -as : tu écriras.'),
    F('c3-inv-204', 2, T, 'Demain, quand le jury aura voté, le présentateur', 'crier', 'criera', 'le nom du gagnant.', '« Quand le jury aura voté » est au futur. « Crier » garde son e muet : l\'infinitif en entier, puis -a.'),
    F('c3-inv-205', 2, T, 'Demain, dès que j\'aurai fini mes devoirs, je', 'jouer', 'jouerai', 'avec mon nouveau kit d\'électronique.', '« Dès que j\'aurai fini » est au futur. « Jouer » garde son e muet : je jouerai, avec -ai.'),
    F('c3-inv-206', 2, T, 'L\'été prochain, quand le club rouvrira, nous', 'choisir', 'choisirons', 'un nouveau projet.', '« Quand le club rouvrira » est au futur. On ajoute -ons à l\'infinitif « choisir » : nous choisirons.'),
    F('c3-inv-207', 2, T, 'Dans quelques jours, quand la maquette sera sèche, vous', 'prendre', 'prendrez', 'ses mesures avec une règle.', '« Quand la maquette sera sèche » est au futur. « Prendre » perd son e, puis -ez : vous prendrez.'),
    F('c3-inv-208', 2, T, 'Quand ils seront installés sur le toit, les panneaux solaires', 'fournir', 'fourniront', 'l\'électricité de l\'école.', '« Quand ils seront installés » est au futur. Avec « les panneaux » (ils), on ajoute -ont : ils fourniront.'),
    F('c3-inv-209', 2, T, 'Demain, quand les nouvelles photos du télescope arriveront, les savants', 'étudier', 'étudieront', 'chaque détail.', '« Arriveront », au futur, montre que l\'autre verbe l\'est aussi. « Étudier » garde son e muet, puis -ont.'),
    F('c3-inv-210', 2, T, 'L\'année prochaine, quand il aura un ordinateur, mon frère', 'apprendre', 'apprendra', 'à programmer des jeux vidéo.', '« Quand il aura un ordinateur » est au futur. Le e de « apprendre » tombe, puis -a : il apprendra.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-inv-301', 3, T, 'Demain, quand le robot sera prêt, je', 'être', 'serai', 'le premier à le tester.', '« Quand le robot sera prêt » est au futur. « Être » change de radical : je serai, avec -ai.'),
    F('c3-inv-302', 3, T, 'L\'an prochain, quand les travaux seront finis, notre école', 'avoir', 'aura', 'sa propre imprimante 3D.', '« Quand les travaux seront finis » est au futur. « Avoir » change de radical : elle aura.'),
    F('c3-inv-303', 3, T, 'Samedi prochain, quand papa sera libre, nous', 'aller', 'irons', 'au musée de l\'Air et de l\'Espace.', '« Quand papa sera libre » est au futur. « Aller » change complètement de radical : nous irons.'),
    F('c3-inv-304', 3, T, 'Bientôt, quand tu auras ton kit, tu', 'faire', 'feras', 'tes premiers circuits électriques.', '« Quand tu auras ton kit » est au futur. « Faire » change de radical : tu feras.'),
    F('c3-inv-305', 3, T, 'Demain, quand la cloche sonnera, des inventeurs', 'venir', 'viendront', 'dans notre classe avec des machines étonnantes.', '« Quand la cloche sonnera » est au futur. « Venir » change de radical : ils viendront.'),
    F('c3-inv-306', 3, T, 'Quand vous irez à la fête de la science, vous', 'voir', 'verrez', 'des robots jouer au football.', '« Quand vous irez » est au futur. « Voir » change de radical, avec deux r : vous verrez.'),
    F('c3-inv-307', 3, T, 'Dans quelques années, ce robot', 'pouvoir', 'pourra', 'aider les personnes âgées à la maison.', '« Dans quelques années » annonce le futur. « Pouvoir » change de radical, avec deux r : il pourr-a.'),
    F('c3-inv-308', 3, T, 'Quand tu seras grande, tu', 'savoir', 'sauras', 'construire un vrai moteur.', '« Quand tu seras grande » annonce le futur. « Savoir » change de radical : tu saur-as.'),
    F('c3-inv-309', 3, T, 'Demain, quand nous lancerons la course, le petit robot', 'courir', 'courra', 'sur la piste du gymnase.', '« Quand nous lancerons la course » est au futur. « Courir » prend deux r : il courra.'),
    F('c3-inv-310', 3, T, 'La semaine prochaine, dès que nos plans seront prêts, nous les', 'envoyer', 'enverrons', 'au concours des jeunes inventeurs.', '« Dès que nos plans seront prêts » est au futur. « Envoyer » change de radical : nous enverrons.'),

    // Palier 4 : saisie, pièges (-rai ou -rais, sujet éloigné, nous et vous)
    F('c3-inv-401', 4, T, 'Demain, quand mon père aura l\'escabeau, je', 'remplacer', 'remplacerai', 'l\'ampoule du couloir.', '« Quand mon père aura l\'escabeau » annonce un futur certain : -rai sans s ; -rais serait le conditionnel.'),
    F('c3-inv-402', 4, T, 'Si mon robot est prêt à temps, l\'an prochain, je', 'participer', 'participerai', 'au concours de robotique.', 'Piège : après « si » suivi du présent (« est »), on met le futur, pas le conditionnel : je participerai, en -rai sans s.'),
    F('c3-inv-403', 4, T, 'Quand je serai grand, je', 'devenir', 'deviendrai', 'ingénieur comme ma tante.', '« Quand je serai grand » : futur. « Devenir » fait « je deviendrai », en -rai sans s.'),
    F('c3-inv-404', 4, T, 'Bientôt, quand j\'aurai lu le manuel, je', 'savoir', 'saurai', 'programmer ce robot sans aide.', '« Quand j\'aurai lu » annonce le futur. « Savoir » fait « je saurai », en -rai sans s ; « saurais » serait le conditionnel.'),
    F('c3-inv-405', 4, T, 'Quand les parents viendront, les élèves de Mme Martin', 'exposer', 'exposeront', 'des inventions dans le hall.', 'Le sujet est « les élèves », pas « Mme Martin ». « Quand les parents viendront » annonce le futur : -ont.'),
    F('c3-inv-406', 4, T, 'Quand nous serons en vacances, ma cousine et moi', 'imaginer', 'imaginerons', 'un robot qui arrose le jardin.', '« Ma cousine et moi », c\'est « nous ». « Quand nous serons en vacances » annonce le futur : -ons.'),
    F('c3-inv-407', 4, T, 'Demain, quand la colle aura séché, Hugo et toi', 'monter', 'monterez', 'les roues du chariot.', '« Hugo et toi », c\'est « vous ». « Quand la colle aura séché » annonce le futur : vous monterez.'),
    F('c3-inv-408', 4, T, 'Dans dix ans, les robots de cette usine', 'fabriquer', 'fabriqueront', 'des vélos électriques.', 'Le sujet est « les robots » (ils), pas « cette usine ». « Dans dix ans » : futur en -ont.'),
    F('c3-inv-409', 4, T, 'Le mois prochain, quand l\'école fêtera la science, nous', 'recevoir', 'recevrons', 'la visite d\'une astronaute.', '« Quand l\'école fêtera la science » est au futur. « Recevoir » change de radical : nous recevrons.'),
    F('c3-inv-410', 4, T, 'Demain, au laboratoire, c\'est moi qui', 'mélanger', 'mélangerai', 'les deux liquides colorés, sous l\'œil de la professeure.', 'Piège : « qui » est mis pour « moi », donc le verbe se conjugue avec « je ». « Demain » : futur, je mélangerai.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-inv-101', 1, T, 'Demain, Léa va', 'programmer', 'programmer', 'son robot pour qu\'il danse.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['programmé', 'programmait', 'programmez']),
    E('c4-inv-102', 1, T, 'Hier soir, Cyrus Smith a', 'terminer', 'terminé', 'son four à briques.', 'Après « a » (verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.', ['terminer', 'terminait', 'terminez']),
    E('c4-inv-103', 1, T, 'Autrefois, mon grand-père', 'réparer', 'réparait', 'les radios du village.', '« Autrefois » indique une habitude passée : imparfait. Remplace par « vendait » : c\'est -ait.', ['réparer', 'réparé', 'réparez']),
    E('c4-inv-104', 1, T, 'Vous', 'visser', 'vissez', 'les roues sur le châssis du robot.', 'Le sujet est « vous » : au présent, le verbe prend -ez. Remplace par « vous prenez » pour vérifier.', ['visser', 'vissé', 'vissait']),
    E('c4-inv-105', 1, T, 'Il faut appuyer ici pour', 'allumer', 'allumer', 'la machine.', 'Après la préposition « pour », le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['allumé', 'allumait', 'allumez']),
    E('c4-inv-106', 1, T, 'En 1879, Thomas Edison a', 'présenter', 'présenté', 'une ampoule à filament de carbone.', 'Après « a » (verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.', ['présenter', 'présentait', 'présentez']),
    E('c4-inv-107', 1, T, 'Quand j\'étais petit, je', 'bricoler', 'bricolais', 'avec mon père le dimanche.', '« Quand j\'étais petit » : habitude passée, imparfait. Avec « je », on écrit -ais (remplace par « vendais »).', ['bricoler', 'bricolé', 'bricolez']),
    E('c4-inv-108', 1, T, 'Avant de partir, vous', 'ranger', 'rangez', 'les tournevis dans la boîte.', 'Le sujet est « vous » : au présent, le verbe prend -ez. Remplace par « vous prenez » pour vérifier.', ['ranger', 'rangé', 'rangeait']),
    E('c4-inv-109', 1, T, 'Les élèves aiment', 'inventer', 'inventer', 'des machines rigolotes.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['inventé', 'inventaient', 'inventez']),
    E('c4-inv-110', 1, T, 'Autrefois, les imprimeurs', 'travailler', 'travaillaient', 'debout toute la journée.', '« Autrefois » : habitude passée, imparfait. Avec « ils », on écrit -aient (remplace par « vendaient »).', ['travailler', 'travaillé', 'travaillez']),

    // Palier 2 : saisie, -er ou -é
    E('c4-inv-201', 2, T, 'Au bout de la ligne noire, le petit robot doit vite', 'tourner', 'tourner', 'à gauche pour éviter le mur.', 'Après « doit » (verbe devoir), même avec « vite » au milieu, le verbe reste à l\'infinitif : remplace par « vendre ».'),
    E('c4-inv-202', 2, T, 'Ce matin, la chercheuse a longuement', 'observer', 'observé', 'des cellules au microscope.', '« Longuement » s\'intercale, mais « a » (verbe avoir) commande le verbe : participe passé, remplace par « vendu ».'),
    E('c4-inv-203', 2, T, 'Avec notre robot trieur de déchets, nous avons enfin', 'gagner', 'gagné', 'le prix du meilleur prototype.', '« Enfin » s\'intercale, mais après « avons » (verbe avoir), on met le participe passé : remplace par « vendu ».'),
    E('c4-inv-204', 2, T, 'Le soir, mon grand frère adore', 'dessiner', 'dessiner', 'des plans de fusées dans son carnet.', 'Après le verbe « adorer », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-inv-205', 2, T, 'Vers 1455, Gutenberg a', 'imprimer', 'imprimé', 'une grande Bible avec des caractères mobiles.', 'Après « a » (verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-inv-206', 2, T, 'Avant d\'allumer l\'écran, il faut toujours', 'brancher', 'brancher', 'le câble de l\'ordinateur.', '« Toujours » s\'intercale, mais après « il faut », le verbe reste à l\'infinitif : remplace par « vendre ».'),
    E('c4-inv-207', 2, T, 'Hier, tu as soigneusement', 'nettoyer', 'nettoyé', 'toutes les éprouvettes du laboratoire.', '« Soigneusement » s\'intercale, mais après « as » (verbe avoir), c\'est le participe passé : remplace par « vendu ».'),
    E('c4-inv-208', 2, T, 'Les ingénieurs vont', 'améliorer', 'améliorer', 'le moteur de la voiture électrique.', 'Après le verbe « aller » (ils vont), le second verbe reste à l\'infinitif : remplace par « vendre ».'),
    E('c4-inv-209', 2, T, 'En 1903, les frères Wright ont', 'piloter', 'piloté', 'le premier avion à moteur.', 'Après « ont » (verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-inv-210', 2, T, 'Depuis la leçon de sciences, je sais', 'fabriquer', 'fabriquer', 'une lampe avec une pile et un fil.', 'Après le verbe « savoir », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-inv-301', 3, T, 'En ce moment, dans le laboratoire, Inès et vous', 'coller', 'collez', 'une étiquette sur chaque tube à essai.', '« En ce moment » indique le présent. « Inès et vous », c\'est « vous » : au présent, le verbe prend -ez. Remplace par « vous prenez » pour vérifier.'),
    E('c4-inv-302', 3, T, 'En 1911, Marie Curie a de nouveau', 'remporter', 'remporté', 'un prix Nobel, cette fois en chimie.', '« De nouveau » sépare « a » du verbe, mais avoir le commande : participe passé, remplace par « vendu », c\'est -é.'),
    E('c4-inv-303', 3, T, 'Afin d\'', 'économiser', 'économiser', 'l\'énergie de l\'école, nous éteignons toutes les lampes inutiles.', 'Après « afin de » (ici « afin d\' »), le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-inv-304', 3, T, 'Dans l\'atelier, vous', 'mesurer', 'mesurez', 'chaque planche pendant que je prépare la scie.', '« Pendant que je prépare » est au présent. Avec « vous », le verbe prend -ez : on dirait « vous prenez ».'),
    E('c4-inv-305', 3, T, 'Jeudi, nous allons, avec toute la classe et nos correspondants,', 'visiter', 'visiter', 'un laboratoire de robotique.', 'Malgré le groupe intercalé, « allons » (verbe aller) commande le verbe : infinitif, remplace par « vendre ».'),
    E('c4-inv-306', 3, T, 'Hier, les élèves du club ont, pour la première fois,', 'lancer', 'lancé', 'une fusée à eau au-dessus du préau.', '« Pour la première fois » sépare « ont » du verbe, mais après avoir, c\'est le participe passé : remplace par « vendu ».'),
    E('c4-inv-307', 3, T, 'Pour démarrer, vous pouvez', 'appuyer', 'appuyer', 'sur le bouton vert.', 'Piège : « vous » est le sujet de « pouvez ». Le second verbe reste à l\'infinitif : remplace par « vendre ».'),
    E('c4-inv-308', 3, T, 'Au club, vous', 'programmer', 'programmez', 'de petits robots avec des blocs, et ils bougent déjà.', '« Ils bougent déjà », au présent, montre le présent. Avec « vous », le verbe prend -ez : vous programmez.'),
    E('c4-inv-309', 3, T, 'Le moteur de mon robot était en panne ; ce matin, je l\'ai', 'réparer', 'réparé', 'avec l\'aide de mon grand-père.', 'Dans « je l\'ai », « ai » est le verbe avoir : après lui, c\'est le participe passé. Remplace par « vendu », c\'est -é.'),
    E('c4-inv-310', 3, T, 'Cette machine, inventée par des élèves ingénieurs, sert à', 'trier', 'trier', 'les bouchons par couleur.', '« Inventée » est un participe, mais le verbe à compléter suit la préposition « à » : infinitif, remplace par « vendre ».'),

    // Palier 4 : saisie, les quatre formes avec des pièges
    E('c4-inv-401', 4, T, 'Avant chaque essai, l\'animatrice vous a fait', 'vérifier', 'vérifier', 'les piles du robot.', 'Piège : « vous » et « a » sont là, mais le verbe suit « fait » : il reste à l\'infinitif. On dirait « fait vendre ».'),
    E('c4-inv-402', 4, T, 'Grâce aux capteurs que vous avez installés, le robot avance sans', 'heurter', 'heurter', 'les meubles.', 'Piège : « vous » est le sujet de « avez installés ». Après la préposition « sans », infinitif : remplace par « vendre ».'),
    E('c4-inv-403', 4, T, 'Le dimanche, votre sœur et vous aimez', 'démonter', 'démonter', 'les vieux réveils pour comprendre leurs engrenages.', 'Piège : « votre sœur et vous » est le sujet de « aimez ». Le second verbe reste à l\'infinitif : remplace par « vendre ».'),
    E('c4-inv-404', 4, T, 'Autrefois, à la NASA, les trajectoires des fusées, c\'est une grande équipe qui les', 'calculer', 'calculait', 'à la main.', 'Piège : « les » n\'est pas le sujet. « Qui » est mis pour « une grande équipe » (elle) : imparfait en -ait, comme « vendait ».'),
    E('c4-inv-405', 4, T, 'Les inventeurs que vous', 'admirer', 'admirez', 'aujourd\'hui ont beaucoup travaillé.', '« Aujourd\'hui » montre le présent. Le sujet de ce verbe est « vous » : il prend -ez. Remplace par « vous prenez ».'),
    E('c4-inv-406', 4, T, 'En 1876, le brevet du téléphone, c\'est Alexander Graham Bell qui l\'a', 'déposer', 'déposé', 'aux États-Unis.', 'Piège : dans « qui l\'a », « a » est le verbe avoir (pas « à ») : après lui, participe passé. Remplace par « vendu ».'),
    E('c4-inv-407', 4, T, 'Elle prend son carnet pour, dès le début de l\'expérience,', 'noter', 'noter', 'chaque résultat.', 'La préposition « pour » est éloignée, mais elle commande le verbe : infinitif, remplace par « vendre ».'),
    E('c4-inv-408', 4, T, 'Autrefois, la machine à vapeur que les ouvriers', 'surveiller', 'surveillaient', 'jour et nuit faisait tourner toute l\'usine.', 'Piège : le sujet de ce verbe n\'est pas « la machine » mais « les ouvriers » (ils) : imparfait en -aient.'),
    E('c4-inv-409', 4, T, 'Hier, au laboratoire, le professeur nous a, avec une simple roue de vélo,', 'montrer', 'montré', 'comment marche une dynamo.', 'Piège : « nous » est complément et « a » est loin du verbe. Après avoir, participe passé : remplace par « vendu ».'),
    E('c4-inv-410', 4, T, 'Pendant l\'expérience, c\'est vous qui', 'porter', 'portez', 'les lunettes de protection, et nous qui notons les résultats.', 'Piège : « qui » est mis pour « vous » : au présent, le verbe prend -ez. Remplace par « vous prenez » pour vérifier.')
  ]);
})();
