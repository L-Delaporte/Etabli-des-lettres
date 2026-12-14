/** Thème oceans : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'oceans';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er (dont -cer et -ger avec nous)
    P('c1-oce-101', 1, T, 'En ce moment, les dauphins', 'sauter', 'sautent', 'au-dessus des vagues.', '« En ce moment » indique le présent. Avec « les dauphins » (ils), la terminaison est -ent : ils sautent.', ['saute', 'sautes', 'sautons']),
    P('c1-oce-102', 1, T, 'Aujourd\'hui, nous', 'plonger', 'plongeons', 'près du récif de corail.', 'Au présent avec « nous », on ajoute -ons et on garde le e après le g pour le son doux : nous plongeons.', ['plongons', 'plongeont', 'plonge']),
    P('c1-oce-103', 1, T, 'Maintenant, tu', 'nager', 'nages', 'avec un masque et un tuba.', '« Maintenant » indique le présent. Avec « tu », un verbe en -er se termine par -es : tu nages.', ['nage', 'nagent', 'nagez']),
    P('c1-oce-104', 1, T, 'Regarde : le capitaine Nemo', 'allumer', 'allume', 'le puissant fanal du Nautilus.', '« Regarde » montre une action qui se passe maintenant : présent. Avec « le capitaine Nemo » (il), la terminaison est -e.', ['allumes', 'allument', 'allumons']),
    P('c1-oce-105', 1, T, 'En ce moment, vous', 'observer', 'observez', 'les tortues marines depuis le bateau.', '« En ce moment » indique le présent. Avec « vous », la terminaison est -ez : vous observez.', ['observer', 'observé', 'observons']),
    P('c1-oce-106', 1, T, 'Aujourd\'hui, je', 'ramasser', 'ramasse', 'des coquillages sur la plage.', '« Aujourd\'hui » indique le présent. Avec « je », un verbe en -er se termine par -e, sans s : je ramasse.', ['ramasses', 'ramassent', 'ramassons']),
    P('c1-oce-107', 1, T, 'Maintenant, nous', 'commencer', 'commençons', 'la visite de l\'aquarium.', 'Avec « nous », le présent prend -ons ; la cédille garde le son [s] devant le o : nous commençons.', ['commencons', 'commençont', 'commence']),
    P('c1-oce-108', 1, T, 'Les baleines à bosse', 'chanter', 'chantent', 'pour communiquer entre elles sous l\'eau.', 'C\'est une vérité générale, donc le présent. Avec « les baleines » (elles), la terminaison est -ent.', ['chante', 'chantes', 'chantez']),
    P('c1-oce-109', 1, T, 'En ce moment, sur le pont, tu', 'hisser', 'hisses', 'la voile avec ton oncle.', '« En ce moment » indique le présent. Avec « tu », la terminaison est -es, avec un s : tu hisses.', ['hisse', 'hissent', 'hissez']),
    P('c1-oce-110', 1, T, 'Cette semaine, nous', 'voyager', 'voyageons', 'à bord d\'un grand voilier.', 'Avec « nous », le présent prend -ons ; on garde le e après le g pour qu\'il reste doux : nous voyageons.', ['voyagons', 'voyageont', 'voyage']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-oce-201', 2, T, 'Chaque année, le corail', 'grandir', 'grandit', 'de quelques centimètres seulement.', 'C\'est une vérité générale, au présent. « Grandir » se conjugue comme « finir » : avec « il », la terminaison est -it.'),
    P('c1-oce-202', 2, T, 'À la fin de la plongée, nous', 'remonter', 'remontons', 'lentement vers la surface, car le moniteur nous fait signe.', '« Le moniteur nous fait signe » est au présent. Avec « nous », un verbe en -er prend -ons : nous remontons.'),
    P('c1-oce-203', 2, T, 'Sous nos yeux, le dauphin', 'bondir', 'bondit', 'hors de l\'eau.', '« Sous nos yeux » : l\'action se passe maintenant, au présent. « Bondir » fait comme « finir » : il bondit, avec -it.'),
    P('c1-oce-204', 2, T, 'En ce moment, vous', 'choisir', 'choisissez', 'un masque à votre taille.', '« Choisir » se conjugue comme « finir » : avec « vous », on ajoute -issez au radical chois- : vous choisissez.'),
    P('c1-oce-205', 2, T, 'Regarde : aujourd\'hui, je', 'piloter', 'pilote', 'le petit bateau de mon grand-père !', '« Regarde » montre que c\'est maintenant : présent. Avec « je », un verbe en -er se termine par -e : je pilote.'),
    P('c1-oce-206', 2, T, 'Maintenant, tu', 'réfléchir', 'réfléchis', 'au nom de ton futur bateau.', '« Maintenant » indique le présent. « Réfléchir » fait comme « finir » : avec « tu », la terminaison est -is.'),
    P('c1-oce-207', 2, T, 'Regarde : à marée basse, les crabes', 'surgir', 'surgissent', 'du sable mouillé !', '« Regarde » montre que c\'est maintenant : présent. « Surgir » fait comme « finir » : avec « ils », -issent.'),
    P('c1-oce-208', 2, T, 'En ce moment, vous', 'explorer', 'explorez', 'une grotte sous-marine avec votre guide.', '« En ce moment » indique le présent. Avec « vous », un verbe en -er prend la terminaison -ez : vous explorez.'),
    P('c1-oce-209', 2, T, 'Les marins', 'réussir', 'réussissent', 'enfin à réparer la voile : le bateau peut repartir.', '« Le bateau peut repartir » est au présent. « Réussir » fait comme « finir » : avec « ils », -issent.'),
    P('c1-oce-210', 2, T, 'Regarde : la marée', 'monter', 'monte', 'et recouvre les rochers.', '« Regarde » et « recouvre » montrent le présent. Avec « la marée » (elle), la terminaison est -e : elle monte.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-oce-301', 3, T, 'Aujourd\'hui, la mer et le ciel', 'être', 'sont', 'si bleus qu\'on ne distingue plus l\'horizon.', '« On ne distingue plus » est au présent. Deux sujets, « la mer et le ciel », valent « ils » : « être » fait « ils sont ».'),
    P('c1-oce-302', 3, T, 'En ce moment, les plongeurs', 'prendre', 'prennent', 'des photos des poissons-clowns.', 'Au présent, « prendre » double le n avec « ils » : les plongeurs prennent, terminaison -ent.'),
    P('c1-oce-303', 3, T, 'Maintenant, je', 'mettre', 'mets', 'mes palmes pour descendre.', '« Maintenant » indique le présent. Avec « je », « mettre » fait « je mets », avec un s final.'),
    P('c1-oce-304', 3, T, 'Du haut de la falaise, est-ce que tu', 'voir', 'vois', 'le phare qui clignote au loin ?', '« Qui clignote » est au présent, donc ce verbe aussi. Avec « tu », « voir » fait « tu vois », avec un s.'),
    P('c1-oce-305', 3, T, 'Les baleines', 'pouvoir', 'peuvent', 'rester longtemps sous l\'eau sans respirer.', 'C\'est une vérité générale, au présent. « Pouvoir » change de radical : avec « les baleines » (elles), c\'est « peuvent ».'),
    P('c1-oce-306', 3, T, 'Vite, le bateau attend : nous', 'partir', 'partons', 'vers l\'île aux oiseaux !', '« Le bateau attend » est au présent. Avec « nous », « partir » garde le radical part- et prend -ons : nous partons.'),
    P('c1-oce-307', 3, T, 'Les tortues marines', 'savoir', 'savent', 'retrouver la plage où elles sont nées.', 'C\'est une vérité générale, au présent. Avec « les tortues » (elles), « savoir » fait « savent ».'),
    P('c1-oce-308', 3, T, 'En ce moment, vous', 'lire', 'lisez', 'la carte des courants marins.', '« En ce moment » indique le présent. « Lire » prend un s au radical avec « vous » : vous lisez.'),
    P('c1-oce-309', 3, T, 'Après chaque plongée, je', 'boire', 'bois', 'un grand verre de jus d\'orange, car j\'ai soif.', '« J\'ai soif » est au présent, donc ce verbe aussi. Avec « je », « boire » fait « je bois », avec un s.'),
    P('c1-oce-310', 3, T, 'Maintenant, le capitaine', 'dire', 'dit', 'aux enfants de regarder l\'horizon.', '« Maintenant » indique le présent. Avec « le capitaine » (il), « dire » fait « il dit », avec un t.'),

    // Palier 4 : saisie, pièges
    P('c1-oce-401', 4, T, 'En ce moment, depuis le quai, j\'', 'appeler', 'appelle', 'mon frère pour voir les dauphins.', '« Appeler » double le l devant un e muet : j\'appelle, avec deux l et la terminaison -e du présent.'),
    P('c1-oce-402', 4, T, 'Regarde : le marin', 'jeter', 'jette', 'l\'ancre près de la plage.', '« Regarde » indique le présent. « Jeter » double le t devant un e muet : il jette, avec deux t.'),
    P('c1-oce-403', 4, T, 'Au port, j\'', 'acheter', 'achète', 'des cartes postales de phares pendant que papa range le bateau.', '« Pendant que papa range » est au présent. « Acheter » prend un accent grave devant un e muet : j\'achète.'),
    P('c1-oce-404', 4, T, 'Le vent souffle fort : le capitaine', 'lever', 'lève', 'les yeux vers les voiles.', '« Souffle » montre le présent. « Lever » prend un accent grave devant un e muet : il lève.'),
    P('c1-oce-405', 4, T, 'En ce moment, sur le pont, Hugo', 'nettoyer', 'nettoie', 'le hublot avec un chiffon.', 'Les verbes en -oyer changent le y en i devant un e muet : Hugo nettoie, au présent.'),
    P('c1-oce-406', 4, T, 'Depuis le bateau, en ce moment, vous', 'faire', 'faites', 'des signes aux dauphins.', '« Faire » est irrégulier avec « vous » : on écrit « vous faites », jamais « vous faisez ».'),
    P('c1-oce-407', 4, T, 'En arrivant au phare, vous', 'dire', 'dites', 'bonjour au gardien, qui vous sourit.', '« Qui vous sourit » est au présent. « Dire » est irrégulier avec « vous » : on écrit « vous dites », jamais « vous disez ».'),
    P('c1-oce-408', 4, T, 'En ce moment, à bord d\'un sous-marin jaune, les explorateurs que tu vois sur l\'écran', 'aller', 'vont', 'vers le récif.', 'Qui va vers le récif ? « les explorateurs » (ils), et non « tu ». « Aller » est très irrégulier au présent : ils vont.'),
    P('c1-oce-409', 4, T, 'Derrière notre bateau, les dauphins', 'faire', 'font', 'des sauts magnifiques en ce moment.', '« En ce moment » indique le présent. Avec « les dauphins » (ils), « faire » donne « font », sans -ent.'),
    P('c1-oce-410', 4, T, 'Depuis que maman m\'a prêté son masque, je', 'pouvoir', 'peux', 'enfin observer les poissons du récif !', '« M\'a prêté » est au passé, mais l\'action se passe maintenant : présent. Avec « je », « pouvoir » fait « je peux », avec un x.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er à toutes les personnes
    I('c2-oce-101', 1, T, 'Autrefois, les phares', 'fonctionner', 'fonctionnaient', 'avec de grosses lampes à huile.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « les phares » (ils), la terminaison est -aient.', ['fonctionnait', 'fonctionnent', 'fonctionneront']),
    I('c2-oce-102', 1, T, 'Quand j\'étais petit, je', 'collectionner', 'collectionnais', 'les coquillages de la plage.', '« Quand j\'étais petit » décrit une habitude passée : imparfait. Avec « je », la terminaison est -ais.', ['collectionnait', 'collectionne', 'collectionnerai']),
    I('c2-oce-103', 1, T, 'À cette époque, tu', 'rêver', 'rêvais', 'de suivre Jim Hawkins sur l\'océan.', '« À cette époque » indique un passé qui durait : imparfait. Avec « tu », la terminaison est -ais, avec un s.', ['rêvait', 'rêves', 'rêveras']),
    I('c2-oce-104', 1, T, 'Autrefois, le gardien du phare', 'monter', 'montait', 'chaque soir tout en haut de la tour.', '« Autrefois » et « chaque soir » montrent une habitude passée : imparfait. Avec « il », la terminaison est -ait.', ['montais', 'monte', 'montera']),
    I('c2-oce-105', 1, T, 'Chaque été, quand nous étions petits, nous', 'nager', 'nagions', 'avec les tortues marines.', 'Habitude passée : imparfait. Avec « nous », la terminaison est -ions ; devant le i, pas besoin de e : nous nagions.', ['nageions', 'nageons', 'nagerons']),
    I('c2-oce-106', 1, T, 'À cette époque, vous', 'habiter', 'habitiez', 'une maison près du port.', '« À cette époque » indique un passé qui durait : imparfait. Avec « vous », la terminaison est -iez.', ['habitaient', 'habitez', 'habiterez']),
    I('c2-oce-107', 1, T, 'Il y a longtemps, les marins', 'utiliser', 'utilisaient', 'les étoiles pour trouver leur route.', '« Il y a longtemps » indique une habitude passée : imparfait. Avec « les marins » (ils), on écrit -aient.', ['utilisait', 'utilisent', 'utiliseront']),
    I('c2-oce-108', 1, T, 'Quand elle était petite, Léa', 'dessiner', 'dessinait', 'des bateaux sur tous ses cahiers.', '« Quand elle était petite » décrit une habitude passée : imparfait. Avec « Léa » (elle), la terminaison est -ait.', ['dessinais', 'dessine', 'dessinera']),
    I('c2-oce-109', 1, T, 'Chaque été, il y a longtemps, nous', 'camper', 'campions', 'au pied du vieux phare.', '« Chaque été, il y a longtemps » montre une habitude passée : imparfait. Avec « nous », la terminaison est -ions.', ['campons', 'campiez', 'camperons']),
    I('c2-oce-110', 1, T, 'Il y a cent ans, les scaphandriers', 'plonger', 'plongeaient', 'avec de lourds casques en cuivre.', '« Il y a cent ans » : imparfait. Avec -ger, on garde le e devant a pour le son doux : ils plongeaient.', ['plongaient', 'plongent', 'plongeront']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-oce-201', 2, T, 'Autrefois, les grands voiliers', 'partir', 'partaient', 'du port pour des mois entiers.', '« Autrefois » indique un passé qui durait : imparfait. Radical de « nous partons » : part-, puis -aient avec « ils ».'),
    I('c2-oce-202', 2, T, 'Quand j\'étais petite, je', 'faire', 'faisais', 'des châteaux de sable avec mon père.', 'Habitude passée : imparfait. Pars de « nous faisons » : radical fais-, puis -ais avec « je » : je faisais.'),
    I('c2-oce-203', 2, T, 'Chaque été, à cette époque, nous', 'prendre', 'prenions', 'le bateau pour aller sur l\'île.', 'Habitude passée : imparfait. Radical de « nous prenons » : pren-, puis -ions avec « nous » : nous prenions.'),
    I('c2-oce-204', 2, T, 'Autrefois, depuis la falaise, les habitants', 'voir', 'voyaient', 'passer les baleines chaque hiver.', '« Autrefois » : imparfait. Radical de « nous voyons » : voy-. Avec « les habitants » (ils) : ils voyaient.'),
    I('c2-oce-205', 2, T, 'À cette époque, le petit phoque', 'grandir', 'grandissait', 'dans une crique tranquille.', '« À cette époque » : imparfait. Radical de « nous grandissons » : grandiss-, puis -ait avec « il ».'),
    I('c2-oce-206', 2, T, 'Quand tu étais petit, tu', 'lire', 'lisais', 'des livres sur les fonds marins.', 'Habitude passée : imparfait. Radical de « nous lisons » : lis-, puis -ais avec « tu » : tu lisais.'),
    I('c2-oce-207', 2, T, 'Autrefois, vous', 'écrire', 'écriviez', 'de longues lettres aux marins partis en mer.', '« Autrefois » : imparfait. Radical de « nous écrivons » : écriv-. Avec « vous », la terminaison est -iez.'),
    I('c2-oce-208', 2, T, 'Il y a longtemps, le capitaine', 'dormir', 'dormait', 'dans un hamac au fond du bateau.', '« Il y a longtemps » : imparfait. Radical de « nous dormons » : dorm-, puis -ait avec « le capitaine » (il).'),
    I('c2-oce-209', 2, T, 'Quand nous étions enfants, nous', 'choisir', 'choisissions', 'toujours la cabine avec un hublot.', 'Habitude passée : imparfait. Radical de « nous choisissons » : choisiss-, puis -ions : nous choisissions.'),
    I('c2-oce-210', 2, T, 'À cette époque, les dauphins', 'venir', 'venaient', 'chaque matin jouer près de la plage.', '« À cette époque » et « chaque matin » : imparfait. Radical de « nous venons » : ven-, puis -aient.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer
    I('c2-oce-301', 3, T, 'Quand mon grand-père était jeune, ce phare', 'être', 'était', 'le plus haut de la région.', 'Passé qui durait : imparfait. « Être » change de radical (ét-) : avec « ce phare » (il), on écrit « était ».'),
    I('c2-oce-302', 3, T, 'À cette époque, nous', 'avoir', 'avions', 'un petit bateau à voile bleue.', '« À cette époque » : imparfait. Radical de « nous avons » : av-, puis -ions avec « nous » : nous avions.'),
    I('c2-oce-303', 3, T, 'Chaque été, il y a longtemps, vous', 'être', 'étiez', 'les premiers sur la plage.', 'Habitude passée : imparfait. « Être » a le radical ét- à l\'imparfait ; avec « vous », -iez : vous étiez.'),
    I('c2-oce-304', 3, T, 'Quand j\'étais petit, j\'', 'avoir', 'avais', 'toujours un seau rempli de coquillages.', '« Quand j\'étais petit » : imparfait. Radical av-, et avec « je » la terminaison -ais : j\'avais.'),
    I('c2-oce-305', 3, T, 'Autrefois, la marée', 'effacer', 'effaçait', 'chaque soir nos dessins sur le sable.', '« Autrefois » : imparfait. Avec -cer, on met une cédille devant le a pour garder le son [s] : elle effaçait.'),
    I('c2-oce-306', 3, T, 'À cette époque, nous', 'lancer', 'lancions', 'des cerfs-volants au bord de l\'eau.', '« À cette époque » : imparfait. Devant le i de -ions, le c garde le son [s] sans cédille : nous lancions.'),
    I('c2-oce-307', 3, T, 'Il y a longtemps, les mouettes', 'partager', 'partageaient', 'le port avec les bateaux de pêche.', '« Il y a longtemps » : imparfait. Avec -ger, on garde le e devant a pour le son doux : elles partageaient.'),
    I('c2-oce-308', 3, T, 'Chaque été, à cette époque, nous', 'étudier', 'étudiions', 'les étoiles de mer avec une biologiste.', 'Habitude passée : imparfait. Radical étudi- et terminaison -ions : deux i se suivent, nous étudiions.'),
    I('c2-oce-309', 3, T, 'Autrefois, sur le bateau, vous', 'crier', 'criiez', 'de joie à chaque saut de dauphin.', '« Autrefois » : imparfait. Radical cri- et terminaison -iez : deux i se suivent, vous criiez.'),
    I('c2-oce-310', 3, T, 'Quand nous étions petits, nous', 'nettoyer', 'nettoyions', 'la plage avec toute l\'école.', 'Habitude passée : imparfait. Radical de « nous nettoyons » : nettoy-, puis -ions : un y puis un i.'),

    // Palier 4 : saisie, pièges
    I('c2-oce-401', 4, T, 'Chaque été, autrefois, les baleines que nous observions depuis la côte', 'souffler', 'soufflaient', 'des jets d\'eau très hauts.', 'Qui soufflait ? « les baleines », et non « nous ». Habitude d\'autrefois, donc imparfait en -aient.'),
    I('c2-oce-402', 4, T, 'Autrefois, chaque soir, sur la jetée', 'attendre', 'attendaient', 'les familles des marins.', 'Le sujet est après le verbe : qui attendait ? « les familles » (elles). Habitude d\'autrefois : -aient.'),
    I('c2-oce-403', 4, T, 'Quand j\'étais petit, mon frère et moi', 'construire', 'construisions', 'des radeaux en bois flotté.', '« Mon frère et moi », c\'est « nous ». Habitude passée : imparfait, radical construis- et terminaison -ions.'),
    I('c2-oce-404', 4, T, 'Chaque été, à cette époque, ta sœur et toi', 'aller', 'alliez', 'voir les phoques sur les rochers.', '« Ta sœur et toi », c\'est « vous ». Habitude passée : imparfait, radical all- et terminaison -iez.'),
    I('c2-oce-405', 4, T, 'Autrefois, le vieux gardien qui vivait près des falaises', 'raconter', 'racontait', 'des histoires de sirènes aux enfants.', 'Qui racontait ? « le vieux gardien » (il), loin du verbe. « Autrefois » : imparfait, terminaison -ait.'),
    I('c2-oce-406', 4, T, 'Quand vous étiez petits, nous vous', 'emmener', 'emmenions', 'chaque dimanche voir les bateaux.', 'Le sujet est « nous » ; le second « vous » est un complément. Habitude passée : imparfait en -ions.'),
    I('c2-oce-407', 4, T, 'À cette époque, quand nous partions en mer, vous', 'surveiller', 'surveilliez', 'la météo depuis le port.', 'Le sujet du verbe est « vous », pas « nous ». « À cette époque » : imparfait, terminaison -iez.'),
    I('c2-oce-408', 4, T, 'Chaque hiver, il y a longtemps, sur cette plage', 'arriver', 'arrivaient', 'des milliers d\'oiseaux marins.', 'Le sujet est après le verbe : qui arrivait ? « des milliers d\'oiseaux » (ils). Habitude passée : -aient.'),
    I('c2-oce-409', 4, T, 'Autrefois, les enfants du village qui adoraient la mer', 'apprendre', 'apprenaient', 'à nager dans la baie.', 'Qui apprenait ? « les enfants » (ils). « Autrefois » : imparfait, radical appren- et terminaison -aient.'),
    I('c2-oce-410', 4, T, 'Quand j\'étais petite, chaque soir, toute ma famille', 'regarder', 'regardait', 'les lumières du phare depuis la fenêtre.', '« Toute ma famille » désigne plusieurs personnes, mais c\'est un nom singulier (elle). Habitude passée : imparfait en -ait.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-oce-101', 1, T, 'Demain, nous', 'visiter', 'visiterons', 'le phare de l\'île.', '« Demain » indique le futur. On garde l\'infinitif « visiter » et on ajoute -ons avec « nous ».', ['visiterions', 'visiterez', 'visiteront']),
    F('c3-oce-102', 1, T, 'L\'été prochain, je', 'plonger', 'plongerai', 'au-dessus d\'un récif de corail.', '« L\'été prochain » indique le futur. Avec « je », on ajoute -ai à l\'infinitif, sans s : je plongerai.', ['plongerais', 'plongera', 'plongeras']),
    F('c3-oce-103', 1, T, 'Bientôt, sur l\'île de Kensuké, les tortues', 'déposer', 'déposeront', 'leurs œufs.', '« Bientôt » indique le futur. Avec « les tortues » (elles), on ajoute -ont à l\'infinitif : déposeront.', ['déposeraient', 'déposera', 'déposerons']),
    F('c3-oce-104', 1, T, 'Demain matin, tu', 'gonfler', 'gonfleras', 'ton gilet avant de monter dans le bateau.', '« Demain matin » indique le futur. Avec « tu », on ajoute -as à l\'infinitif : tu gonfleras.', ['gonflerais', 'gonflera', 'gonflerez']),
    F('c3-oce-105', 1, T, 'Dans dix ans, ce petit dauphin', 'mesurer', 'mesurera', 'presque trois mètres.', '« Dans dix ans » indique le futur. Avec « ce dauphin » (il), on ajoute -a à l\'infinitif : il mesurera.', ['mesurerait', 'mesureras', 'mesureront']),
    F('c3-oce-106', 1, T, 'La semaine prochaine, vous', 'admirer', 'admirerez', 'les baleines depuis le pont du navire.', '« La semaine prochaine » indique le futur. Avec « vous », on ajoute -ez à l\'infinitif : vous admirerez.', ['admireriez', 'admirerons', 'admireront']),
    F('c3-oce-107', 1, T, 'Demain soir, le phare', 'briller', 'brillera', 'pour guider les bateaux.', '« Demain soir » indique le futur. Avec « le phare » (il), on ajoute -a à l\'infinitif : il brillera.', ['brillerait', 'brilleras', 'brilleront']),
    F('c3-oce-108', 1, T, 'Quand tu seras grand, tu', 'explorer', 'exploreras', 'les fonds marins en sous-marin.', '« Quand tu seras grand » annonce le futur. Avec « tu », on ajoute -as à l\'infinitif : tu exploreras.', ['explorerais', 'explores', 'explorera']),
    F('c3-oce-109', 1, T, 'Bientôt, nous', 'décorer', 'décorerons', 'la cabine avec des coquillages.', '« Bientôt » indique le futur. Avec « nous », on ajoute -ons à l\'infinitif : nous décorerons.', ['décorerions', 'décoreront', 'décorerez']),
    F('c3-oce-110', 1, T, 'L\'année prochaine, les élèves', 'rencontrer', 'rencontreront', 'des biologistes marins.', '« L\'année prochaine » indique le futur. Avec « les élèves » (ils), on ajoute -ont : ils rencontreront.', ['rencontreraient', 'rencontrera', 'rencontrerons']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, -ier et -ouer
    F('c3-oce-201', 2, T, 'Cette nuit, quand la mer montera, l\'eau', 'remplir', 'remplira', 'les petites piscines entre les rochers.', '« Quand la mer montera » annonce le futur. On garde l\'infinitif « remplir » et on ajoute -a avec « l\'eau » (elle).'),
    F('c3-oce-202', 2, T, 'L\'été prochain, nous', 'prendre', 'prendrons', 'le ferry, et nous arriverons sur l\'île en une heure.', '« L\'été prochain » et « nous arriverons » : futur. « Prendre » perd son e final : nous prendrons.'),
    F('c3-oce-203', 2, T, 'Quand nous serons en mer, tu', 'écrire', 'écriras', 'le journal de bord de notre voyage.', '« Quand nous serons en mer » annonce le futur. « Écrire » perd son e final : écrir- et -as : tu écriras.'),
    F('c3-oce-204', 2, T, 'Quand les grands voiliers arriveront demain, les enfants', 'applaudir', 'applaudiront', 'sur le quai.', '« Quand les grands voiliers arriveront » : futur. On garde l\'infinitif « applaudir » et on ajoute -ont.'),
    F('c3-oce-205', 2, T, 'Quand la baleine sautera, nous', 'crier', 'crierons', 'de joie.', '« Sautera » annonce le futur. On garde l\'infinitif entier, même son e muet : cri-e-rons, nous crierons.'),
    F('c3-oce-206', 2, T, 'Demain, dès que j\'arriverai à la plage, je', 'jouer', 'jouerai', 'avec les vagues.', '« Dès que j\'arriverai » annonce le futur. « Jouer » garde son e muet : on ajoute -ai à l\'infinitif, je jouerai.'),
    F('c3-oce-207', 2, T, 'Au prochain voyage, vous', 'lire', 'lirez', 'les cartes marines, et vous guiderez le bateau.', '« Au prochain voyage » et « vous guiderez » : futur. « Lire » perd son e final : lir- et -ez, vous lirez.'),
    F('c3-oce-208', 2, T, 'Demain, quand la mer sera calme, les plongeurs', 'descendre', 'descendront', 'jusqu\'au récif des poissons-perroquets.', '« Quand la mer sera calme » annonce le futur. « Descendre » perd son e final : ils descendront.'),
    F('c3-oce-209', 2, T, 'Quand le bateau rentrera au port, Tom', 'remercier', 'remerciera', 'le capitaine pour cette belle sortie.', '« Quand le bateau rentrera » annonce le futur. « Remercier » garde son e muet : il remerciera.'),
    F('c3-oce-210', 2, T, 'Quand vous aurez pris des leçons, vous', 'réussir', 'réussirez', 'à nager jusqu\'à la bouée.', '« Quand vous aurez pris des leçons » parle de l\'avenir : futur. « Réussir » plus -ez : vous réussirez.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-oce-301', 3, T, 'Quand nous sortirons en bateau demain, la mer', 'être', 'sera', 'calme.', '« Quand nous sortirons » annonce le futur. « Être » change de radical au futur : ser-, puis -a : elle sera.'),
    F('c3-oce-302', 3, T, 'L\'été prochain, nous', 'aller', 'irons', 'en Bretagne, où nous visiterons des phares.', '« L\'été prochain » et « nous visiterons » : futur. « Aller » change de radical : ir-, puis -ons : nous irons.'),
    F('c3-oce-303', 3, T, 'Dans dix ans, tu', 'avoir', 'auras', 'peut-être ton propre voilier.', '« Dans dix ans » : futur. « Avoir » change de radical : aur-, puis -as avec « tu » : tu auras.'),
    F('c3-oce-304', 3, T, 'Demain, dès que nous quitterons le port, vous', 'voir', 'verrez', 'des dauphins à l\'avant du bateau.', '« Dès que nous quitterons le port » : futur. « Voir » change de radical avec deux r : verr-, vous verrez.'),
    F('c3-oce-305', 3, T, 'Quand le nouveau sous-marin sera prêt, les explorateurs', 'pouvoir', 'pourront', 'descendre encore plus profond.', '« Quand le sous-marin sera prêt » annonce le futur. « Pouvoir » devient pourr-, avec deux r : ils pourront.'),
    F('c3-oce-306', 3, T, 'Demain, je', 'faire', 'ferai', 'ma première plongée, et un moniteur m\'accompagnera.', '« Demain » et « m\'accompagnera » annoncent le futur. « Faire » change de radical : fer-, je ferai.'),
    F('c3-oce-307', 3, T, 'L\'année prochaine, mes cousins', 'venir', 'viendront', 'avec nous au bord de la mer, et nous camperons ensemble.', '« L\'année prochaine » et « nous camperons » : futur. « Venir » change de radical : viendr-, ils viendront.'),
    F('c3-oce-308', 3, T, 'Quand tu seras grande, tu', 'savoir', 'sauras', 'reconnaître chaque coquillage de la plage.', '« Quand tu seras grande » : futur. « Savoir » change de radical : saur-, puis -as : tu sauras.'),
    F('c3-oce-309', 3, T, 'Demain, quand la mer descendra, les enfants', 'courir', 'courront', 'après les vagues sur le sable mouillé.', '« Quand la mer descendra » annonce le futur. « Courir » prend deux r au futur : ils courront.'),
    F('c3-oce-310', 3, T, 'Quand nous visiterons le phare, nous', 'envoyer', 'enverrons', 'une carte postale à mamie.', '« Quand nous visiterons » annonce le futur. « Envoyer » change de radical : enverr-, nous enverrons.'),

    // Palier 4 : saisie, pièges (-rai ou -rais, sujet éloigné, nous et vous)
    F('c3-oce-401', 4, T, 'Demain, quand l\'eau sera plus chaude, je', 'nager', 'nagerai', 'jusqu\'au rocher des phoques.', '« Quand l\'eau sera plus chaude » : futur certain. Avec « je », on écrit -rai, sans s (-rais serait le conditionnel).'),
    F('c3-oce-402', 4, T, 'Quand je serai grand, je', 'devenir', 'deviendrai', 'moniteur de plongée.', '« Quand je serai grand » : futur. Radical deviendr- et, avec « je », -rai sans s : je deviendrai.'),
    F('c3-oce-403', 4, T, 'Après-demain, j\'', 'emporter', 'emporterai', 'mon appareil photo étanche, et je photographierai les poissons.', '« Après-demain » et « je photographierai » : futur certain. Avec « je », -ai sans s : j\'emporterai.'),
    F('c3-oce-404', 4, T, 'Demain, les dauphins que nous suivrons depuis le bateau', 'sauter', 'sauteront', 'autour de nous.', 'Qui sautera ? « les dauphins », pas « nous ». « Demain » : futur, et avec « ils », -ont : ils sauteront.'),
    F('c3-oce-405', 4, T, 'L\'été prochain, quand nous serons en vacances, mon frère et moi', 'apprendre', 'apprendrons', 'à faire du kayak de mer.', '« Quand nous serons en vacances » : futur. « Mon frère et moi », c\'est « nous » : apprendr- et -ons.'),
    F('c3-oce-406', 4, T, 'Demain, sur le bateau, ton amie et toi', 'partager', 'partagerez', 'une cabine, et vous dormirez près du hublot.', '« Demain » et « vous dormirez » : futur. « Ton amie et toi », c\'est « vous » : infinitif et -ez, vous partagerez.'),
    F('c3-oce-407', 4, T, 'Quand le printemps arrivera, la vieille tortue qui vit dans cette baie', 'revenir', 'reviendra', 'pondre sur la plage.', 'Qui reviendra ? « la vieille tortue » (elle), loin du verbe. « Arrivera » annonce le futur : reviendr- et -a.'),
    F('c3-oce-408', 4, T, 'Quand vous plongerez avec nous demain, nous vous', 'montrer', 'montrerons', 'le plus beau coin du récif.', 'Le sujet est « nous » ; « vous » est un complément. « Quand vous plongerez » : futur, avec la terminaison -ons.'),
    F('c3-oce-409', 4, T, 'Demain matin, je vous', 'attendre', 'attendrai', 'au pied du phare, et nous monterons ensemble.', 'Le sujet est « je » (« vous » est un complément). « Nous monterons » : futur certain, attendr- et -ai sans s.'),
    F('c3-oce-410', 4, T, 'Dans quelques jours, au large des côtes que vous longerez,', 'passer', 'passeront', 'des baleines à bosse.', 'Le sujet est après le verbe : qui passera ? « des baleines » (elles). « Vous longerez » montre le futur : -ont.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-oce-101', 1, T, 'Demain, Léo va', 'visiter', 'visiter', 'un aquarium géant.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : on peut dire « va vendre », donc -er.', ['visité', 'visitait', 'visitez']),
    E('c4-oce-102', 1, T, 'Ce matin, le plongeur a', 'photographier', 'photographié', 'une raie manta.', 'Après « a » (verbe avoir), c\'est le participe passé : on peut dire « a vendu », donc -é.', ['photographier', 'photographiait', 'photographiez']),
    E('c4-oce-103', 1, T, 'Autrefois, le gardien', 'surveiller', 'surveillait', 'la mer toute la nuit.', '« Autrefois » indique l\'imparfait : on peut dire « vendait ». Avec « le gardien » (il), on écrit -ait.', ['surveiller', 'surveillé', 'surveillez']),
    E('c4-oce-104', 1, T, 'En ce moment, vous', 'longer', 'longez', 'la côte en kayak.', 'Avec « vous », le présent se termine par -ez : on peut dire « vous prenez », donc vous longez.', ['longer', 'longé', 'longeait']),
    E('c4-oce-105', 1, T, 'Les enfants adorent', 'explorer', 'explorer', 'les flaques à marée basse.', 'Après le verbe « adorer », le second verbe est à l\'infinitif : « adorent vendre », donc -er.', ['exploré', 'exploraient', 'explorez']),
    E('c4-oce-106', 1, T, 'Hier, Zoé a', 'trouver', 'trouvé', 'un coquillage en forme de spirale.', 'Après « a » (avoir), on met le participe passé : on peut dire « Zoé a vendu », donc -é.', ['trouver', 'trouvait', 'trouvez']),
    E('c4-oce-107', 1, T, 'Quand j\'étais petit, je', 'dessiner', 'dessinais', 'des baleines partout.', '« Quand j\'étais petit » : imparfait, on peut dire « je vendais ». Avec « je », on écrit -ais.', ['dessiner', 'dessiné', 'dessinez']),
    E('c4-oce-108', 1, T, 'Ce soir, vous', 'admirer', 'admirez', 'le coucher de soleil sur la mer.', 'Avec « vous », le présent prend -ez : on peut dire « vous prenez », donc vous admirez.', ['admirer', 'admiré', 'admirait']),
    E('c4-oce-109', 1, T, 'Nous avons', 'compter', 'compté', 'sept phares le long de la côte.', 'Après « avons » (verbe avoir), c\'est le participe passé : « nous avons vendu », donc -é.', ['compter', 'comptait', 'comptez']),
    E('c4-oce-110', 1, T, 'Il faut', 'protéger', 'protéger', 'les récifs de corail.', 'Après « il faut », le verbe reste à l\'infinitif : on peut dire « il faut vendre », donc -er.', ['protégé', 'protégeait', 'protégez']),

    // Palier 2 : -er ou -é
    E('c4-oce-201', 2, T, 'Ce matin, nous avons', 'nettoyer', 'nettoyé', 'la plage avec toute la classe.', 'Après « avons » (verbe avoir), c\'est le participe passé : « nous avons vendu », donc -é.'),
    E('c4-oce-202', 2, T, 'Le capitaine veut', 'quitter', 'quitter', 'le port avant la marée basse.', 'Après le verbe « vouloir », le second verbe reste à l\'infinitif : « il veut vendre », donc -er.'),
    E('c4-oce-203', 2, T, 'Les tortues ont', 'traverser', 'traversé', 'tout l\'océan pour revenir ici.', 'Après « ont » (verbe avoir), on met le participe passé : « elles ont vendu », donc -é.'),
    E('c4-oce-204', 2, T, 'Tu dois', 'vérifier', 'vérifier', 'ta bouteille d\'air avant de plonger.', 'Après le verbe « devoir », le verbe suivant est à l\'infinitif : « tu dois vendre », donc -er.'),
    E('c4-oce-205', 2, T, 'Hier, j\'ai', 'repérer', 'repéré', 'un poisson-clown dans une anémone.', 'Après « ai » (verbe avoir), c\'est le participe passé : « j\'ai vendu », donc -é.'),
    E('c4-oce-206', 2, T, 'Pour', 'respirer', 'respirer', ', la baleine remonte à la surface.', 'Après la préposition « pour », le verbe est à l\'infinitif : « pour vendre », donc -er.'),
    E('c4-oce-207', 2, T, 'Mes parents ont', 'louer', 'loué', 'un petit bateau pour la journée.', 'Après « ont » (verbe avoir), on écrit le participe passé : « ils ont vendu », donc -é.'),
    E('c4-oce-208', 2, T, 'Le soir, nous aimons', 'écouter', 'écouter', 'le bruit des vagues.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif : « nous aimons vendre », donc -er.'),
    E('c4-oce-209', 2, T, 'Ce matin, le gardien du phare a', 'réparer', 'réparé', 'la grande lampe.', 'Après « a » (verbe avoir), c\'est le participe passé : « il a vendu », donc -é.'),
    E('c4-oce-210', 2, T, 'Au club de plongée, vous pouvez', 'emprunter', 'emprunter', 'des palmes.', 'Après le verbe « pouvoir », le verbe suivant est à l\'infinitif : « vous pouvez vendre », donc -er.'),

    // Palier 3 : -er, -é ou -ez
    E('c4-oce-301', 3, T, 'En ce moment, sous un soleil brûlant, vous', 'ramer', 'ramez', 'vers la petite île.', 'Malgré les mots intercalés, « vous » est le sujet du verbe au présent : « vous prenez », donc -ez.'),
    E('c4-oce-302', 3, T, 'Le moniteur nous a', 'montrer', 'montré', 'une étoile de mer.', 'Après « a » (verbe avoir), c\'est le participe passé : « il nous a vendu », donc -é.'),
    E('c4-oce-303', 3, T, 'Ma petite sœur commence à', 'nager', 'nager', 'sans bouée.', 'Après la préposition « à », le verbe est à l\'infinitif : « commence à vendre », donc -er.'),
    E('c4-oce-304', 3, T, 'En ce moment, avec vos jumelles, vous', 'guetter', 'guettez', 'le souffle des baleines.', 'Avec le sujet « vous », le présent se termine par -ez : on peut dire « vous prenez », donc vous guettez.'),
    E('c4-oce-305', 3, T, 'Le soleil se couche : il est temps de', 'rentrer', 'rentrer', 'au port.', 'Après la préposition « de », le verbe reste à l\'infinitif : « il est temps de vendre », donc -er.'),
    E('c4-oce-306', 3, T, 'Sur la plage, nous avons', 'rencontrer', 'rencontré', 'un phoque très curieux.', 'Après « avons » (verbe avoir), on met le participe passé : « nous avons vendu », donc -é.'),
    E('c4-oce-307', 3, T, 'En ce moment, sur le bateau du retour, vous', 'partager', 'partagez', 'avec les autres plongeurs vos plus belles photos du récif.', '« En ce moment » indique le présent. Avec le sujet « vous », on écrit -ez : on peut dire « vous prenez », donc vous partagez.'),
    E('c4-oce-308', 3, T, 'Sans', 'déranger', 'déranger', 'les dauphins, le bateau avance doucement.', 'Après la préposition « sans », le verbe est à l\'infinitif : « sans vendre », donc -er.'),
    E('c4-oce-309', 3, T, 'Tu as', 'filmer', 'filmé', 'une tortue marine qui mangeait des algues.', 'Après « as » (verbe avoir), c\'est le participe passé : « tu as vendu », donc -é.'),
    E('c4-oce-310', 3, T, 'Est-ce que, depuis cet été, vous', 'habiter', 'habitez', 'juste à côté du phare ?', '« Vous » est le sujet du verbe au présent, même dans la question : « vous prenez », donc vous habitez, avec -ez.'),

    // Palier 4 : les quatre formes, avec des pièges
    E('c4-oce-401', 4, T, 'Autrefois, le soir, sur le pont des grands voiliers,', 'chanter', 'chantaient', 'les marins fatigués.', 'Le sujet est après le verbe : qui chantait ? « les marins » (ils). « Autrefois » : imparfait (« ils vendaient »), donc -aient.'),
    E('c4-oce-402', 4, T, 'Avant de monter à bord, nous avons dû', 'attacher', 'attacher', 'nos gilets.', '« Avons » est suivi de « dû » : le verbe suivant est à l\'infinitif, « nous avons dû vendre », donc -er.'),
    E('c4-oce-403', 4, T, 'Le guide nous a demandé de bien', 'regarder', 'regarder', 'les couleurs du récif.', 'Après « de », même séparé par « bien », c\'est l\'infinitif : « de bien vendre », donc -er.'),
    E('c4-oce-404', 4, T, 'Avec patience, le moniteur leur a longuement', 'expliquer', 'expliqué', 'comment respirer sous l\'eau.', 'Même séparé de « a » par « longuement », c\'est le participe passé : « il a longuement vendu », donc -é.'),
    E('c4-oce-405', 4, T, 'Quand nous étions au phare, le gardien nous', 'raconter', 'racontait', 'des légendes de la mer.', 'Le sujet est « le gardien », pas « nous ». « Quand nous étions » : imparfait (« il vendait »), donc -ait.'),
    E('c4-oce-406', 4, T, 'Maintenant, vous', 'aimer', 'aimez', 'plonger près des récifs.', 'Deux verbes se suivent : le premier a pour sujet « vous », au présent : « vous prenez », donc -ez.'),
    E('c4-oce-407', 4, T, 'Après avoir', 'plonger', 'plongé', ', nous nous séchons au soleil.', 'Après « avoir », même à l\'infinitif, on met le participe passé : « après avoir vendu », donc -é.'),
    E('c4-oce-408', 4, T, 'Autrefois, les dauphins qui suivaient notre bateau', 'sembler', 'semblaient', 'sourire.', 'Qui semblait ? « les dauphins » (ils). « Autrefois » : imparfait (« vendaient »), donc -aient.'),
    E('c4-oce-409', 4, T, 'Avant de', 'monter', 'monter', 'dans le canot, chacun enfile son gilet.', 'Après la préposition « de » (« avant de »), le verbe est à l\'infinitif : « avant de vendre », donc -er.'),
    E('c4-oce-410', 4, T, 'Vous avez', 'aider', 'aidé', 'les biologistes à compter les tortues.', 'Après « avez » (verbe avoir), c\'est le participe passé, et non -ez : « vous avez vendu », donc -é.')
  ]);
})();
