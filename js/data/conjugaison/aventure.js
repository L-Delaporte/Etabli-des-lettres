/** Thème aventure : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'aventure';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er
    P('c1-ave-101', 1, T, 'En ce moment, nous', 'marcher', 'marchons', 'vers la montagne.', '« En ce moment » indique le présent. Avec « nous », un verbe en -er prend la terminaison -ons : nous marchons.', ['marchez', 'marchent', 'marche']),
    P('c1-ave-102', 1, T, 'Maintenant, nous', 'chanter', 'chantons', 'autour du feu de camp.', '« Maintenant » indique le présent. Avec « nous », un verbe en -er prend la terminaison -ons : nous chantons.', ['chantez', 'chantent', 'chante']),
    P('c1-ave-103', 1, T, 'Maintenant, je', 'traverser', 'traverse', 'le pont de lianes avec prudence.', '« Maintenant » indique le présent. Avec « je », un verbe en -er prend la terminaison -e : je traverse.', ['traverses', 'traversent', 'traversais']),
    P('c1-ave-104', 1, T, 'À présent, tu', 'grimper', 'grimpes', 'sur le gros rocher pour voir la vallée.', '« À présent » indique le présent. Avec « tu », un verbe en -er prend la terminaison -es : tu grimpes.', ['grimpe', 'grimpent', 'grimpez']),
    P('c1-ave-105', 1, T, 'En ce moment, le guide', 'montrer', 'montre', 'le sentier qui mène à la cascade.', '« En ce moment » indique le présent. Avec « il » (le guide), un verbe en -er prend la terminaison -e.', ['montres', 'montrent', 'montrer']),
    P('c1-ave-106', 1, T, 'Maintenant, vous', 'ramer', 'ramez', 'de toutes vos forces sur le radeau.', '« Maintenant » indique le présent. Avec « vous », un verbe en -er prend la terminaison -ez : vous ramez.', ['rames', 'rament', 'ramer']),
    P('c1-ave-107', 1, T, 'En ce moment, les explorateurs', 'dessiner', 'dessinent', 'une carte de l\'île.', '« En ce moment » indique le présent. Avec « ils » (les explorateurs), un verbe en -er prend la terminaison -ent.', ['dessine', 'dessines', 'dessinons']),
    P('c1-ave-108', 1, T, 'Avec nos lampes, nous', 'explorer', 'explorons', 'maintenant la grotte.', '« Maintenant » indique le présent. Avec « nous », un verbe en -er prend la terminaison -ons : nous explorons.', ['explorez', 'explorent', 'explore']),
    P('c1-ave-109', 1, T, 'Depuis ce matin, les aventuriers', 'chercher', 'cherchent', 'le coffre caché sur l\'île.', '« Depuis ce matin » : l\'action a commencé et dure encore, c\'est le présent. Avec « ils », la terminaison est -ent.', ['cherche', 'cherches', 'cherchons']),
    P('c1-ave-110', 1, T, 'Le soir tombe : Léa', 'allumer', 'allume', 'la lanterne du campement.', '« Tombe » est au présent : les deux actions ont lieu en même temps. Avec « elle » (Léa), -e : elle allume.', ['allumes', 'allument', 'allumé']),
    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-ave-201', 2, T, 'En ce moment, tu', 'remplir', 'remplis', 'ta gourde à la source.', '« En ce moment » indique le présent. « Remplir » se conjugue comme « finir » : avec « tu », -is.'),
    P('c1-ave-202', 2, T, 'Pendant que la nuit tombe, les explorateurs', 'bâtir', 'bâtissent', 'une cabane en bois.', '« Tombe » est au présent : même moment. « Bâtir » se conjugue comme « finir » : avec « ils », -issent.'),
    P('c1-ave-203', 2, T, 'Maintenant, nous', 'choisir', 'choisissons', 'le sentier le plus court.', '« Maintenant » indique le présent. « Choisir » se conjugue comme « finir » : avec « nous », -issons.'),
    P('c1-ave-204', 2, T, 'À présent, le radeau de Tom Sawyer', 'glisser', 'glisse', 'sur le Mississippi.', '« À présent » indique le présent. Avec « il » (le radeau), un verbe en -er prend la terminaison -e.'),
    P('c1-ave-205', 2, T, 'Vous', 'franchir', 'franchissez', 'en ce moment le col de la montagne.', '« En ce moment » indique le présent. « Franchir » se conjugue comme « finir » : avec « vous », -issez.'),
    P('c1-ave-206', 2, T, 'Maintenant, j\'', 'attacher', 'attache', 'la corde au tronc d\'un arbre.', '« Maintenant » indique le présent. Avec « je », un verbe en -er prend la terminaison -e : j\'attache.'),
    P('c1-ave-207', 2, T, 'Les perroquets crient pendant que nous', 'installer', 'installons', 'le campement.', '« Crient » est au présent et l\'action se passe en même temps : présent. Avec « nous », -ons.'),
    P('c1-ave-208', 2, T, 'Regarde ! Malik', 'réussir', 'réussit', 'à allumer le feu avec deux silex.', '« Regarde ! » montre que l\'action a lieu maintenant : présent. « Réussir » fait comme « finir » : avec « il », -it.'),
    P('c1-ave-209', 2, T, 'Maintenant, vous', 'observer', 'observez', 'les traces d\'un tapir dans la boue.', '« Maintenant » indique le présent. Avec « vous », un verbe en -er prend la terminaison -ez.'),
    P('c1-ave-210', 2, T, 'Sur ton carnet, tu', 'tracer', 'traces', 'en ce moment le chemin de l\'expédition.', '« En ce moment » indique le présent. Avec « tu », un verbe en -er prend la terminaison -es : tu traces.'),
    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-ave-301', 3, T, 'En ce moment, nous', 'être', 'sommes', 'au pied de la grande montagne.', '« En ce moment » indique le présent. « Être » est irrégulier : avec « nous », on écrit « sommes ».'),
    P('c1-ave-302', 3, T, 'Maintenant, les explorateurs', 'avoir', 'ont', 'une carte et deux boussoles.', '« Maintenant » indique le présent. « Avoir » est irrégulier : avec « ils », on écrit « ont ».'),
    P('c1-ave-303', 3, T, 'Quand le soleil se lève, je', 'boire', 'bois', 'un grand bol de lait chaud.', '« Se lève » est au présent, donc « boire » aussi. Avec « je », la terminaison est -s : je bois.'),
    P('c1-ave-304', 3, T, 'En ce moment, tu', 'lire', 'lis', 'la vieille carte au trésor à voix haute.', '« En ce moment » indique le présent. Avec « tu », « lire » prend la terminaison -s : tu lis.'),
    P('c1-ave-305', 3, T, 'Regardez ! Le guide', 'prendre', 'prend', 'le sentier de gauche.', '« Regardez ! » montre que l\'action se passe maintenant : présent. « Prendre » garde son d avec « il » : il prend.'),
    P('c1-ave-306', 3, T, 'Maintenant, vous', 'pouvoir', 'pouvez', 'traverser la rivière sur le radeau.', '« Maintenant » indique le présent. Avec « vous », « pouvoir » donne « pouvez », avec la terminaison -ez.'),
    P('c1-ave-307', 3, T, 'Depuis une heure, Inès', 'écrire', 'écrit', 'le journal de l\'expédition.', '« Depuis une heure » : l\'action dure encore, c\'est le présent. Avec « elle », « écrire » se termine par -t.'),
    P('c1-ave-308', 3, T, 'Les enfants', 'dormir', 'dorment', 'sous la tente pendant que le feu crépite.', '« Crépite » est au présent : c\'est le même moment. Avec « ils » (les enfants), « dormir » donne « dorment ».'),
    P('c1-ave-309', 3, T, 'Le brouillard disparaît : depuis le sommet, nous', 'voir', 'voyons', 'toute la vallée.', '« Disparaît » est au présent : même moment. Avec « nous », « voir » change son i en y : nous voyons.'),
    P('c1-ave-310', 3, T, 'Maintenant, je', 'vouloir', 'veux', 'explorer la grotte aux cristaux.', '« Maintenant » indique le présent. Avec « je », « vouloir » devient « veux », avec un x à la fin.'),
    // Palier 4 : saisie, pièges
    P('c1-ave-401', 4, T, 'En ce moment, j\'', 'appeler', 'appelle', 'mes amis restés au campement.', '« En ce moment » indique le présent. « Appeler » double son l devant un e muet : j\'appelle.'),
    P('c1-ave-402', 4, T, 'Maintenant, l\'explorateur', 'jeter', 'jette', 'une corde par-dessus le ruisseau.', '« Maintenant » indique le présent. « Jeter » double son t devant un e muet : il jette.'),
    P('c1-ave-403', 4, T, 'Au marché du village, j\'', 'acheter', 'achète', 'en ce moment des fruits pour l\'expédition.', '« En ce moment » indique le présent. « Acheter » prend un accent grave devant un e muet : j\'achète.'),
    P('c1-ave-404', 4, T, 'Pendant que je range la tente, Hugo', 'nettoyer', 'nettoie', 'les gamelles à la rivière.', '« Range » est au présent : même moment. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-ave-405', 4, T, 'Avec le talkie-walkie, tu', 'envoyer', 'envoies', 'en ce moment un message au guide.', '« En ce moment » indique le présent. « Envoyer » change le y en i devant un e muet : tu envoies.'),
    P('c1-ave-406', 4, T, 'Avec ces bambous et ces lianes, vous', 'faire', 'faites', 'en ce moment un radeau solide.', '« En ce moment » indique le présent. « Faire » est irrégulier : on écrit « vous faites », jamais « vous faisez ».'),
    P('c1-ave-407', 4, T, 'Quand le guide montre la carte, vous', 'dire', 'dites', 'ensemble : « En route ! »', '« Montre » est au présent : même moment. Avec « vous », « dire » donne « vous dites », pas « vous disez ».'),
    P('c1-ave-408', 4, T, 'En ce moment, au-dessus du campement,', 'briller', 'brillent', 'des milliers d\'étoiles.', '« En ce moment » indique le présent. Le sujet est après le verbe : qui brille ? des milliers d\'étoiles, donc « elles » : -ent.'),
    P('c1-ave-409', 4, T, 'En ce moment, les grillons cachés près de la tente nous', 'empêcher', 'empêchent', 'de dormir.', '« En ce moment » : présent. « Nous » est le complément ; qui empêche de dormir ? les grillons, donc « ils » : -ent.'),
    P('c1-ave-410', 4, T, 'Avec du fil et une aiguille, tu', 'coudre', 'couds', 'en ce moment la toile déchirée de la tente.', '« En ce moment » indique le présent. « Coudre » garde son d avec « tu » et prend un s : tu couds.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er
    I('c2-ave-101', 1, T, 'Autrefois, les explorateurs', 'utiliser', 'utilisaient', 'les étoiles pour trouver leur chemin.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.', ['utilisait', 'utilisent', 'utiliseront']),
    I('c2-ave-102', 1, T, 'Quand j\'étais petit, je', 'rêver', 'rêvais', 'de grandes expéditions dans la jungle.', '« Quand j\'étais petit » parle d\'un passé qui durait : imparfait. Avec « je », la terminaison est -ais.', ['rêvait', 'rêve', 'rêverai']),
    I('c2-ave-103', 1, T, 'À cette époque, tu', 'collectionner', 'collectionnais', 'les cartes de pays lointains.', '« À cette époque » indique un passé qui durait : imparfait. Avec « tu », la terminaison est -ais.', ['collectionnait', 'collectionnes', 'collectionneras']),
    I('c2-ave-104', 1, T, 'Chaque été, il y a longtemps, mon grand-père', 'camper', 'campait', 'au bord d\'un lac de montagne.', '« Chaque été, il y a longtemps » : une habitude du passé, c\'est l\'imparfait. Avec « il », -ait.', ['campais', 'campe', 'campera']),
    I('c2-ave-105', 1, T, 'Autrefois, nous', 'naviguer', 'naviguions', 'sur des radeaux en bois.', '« Autrefois » indique un passé qui durait : imparfait. Avec « nous », la terminaison est -ions.', ['naviguiez', 'naviguons', 'naviguerons']),
    I('c2-ave-106', 1, T, 'À cette époque, vous', 'explorer', 'exploriez', 'les grottes avec de simples bougies.', '« À cette époque » indique un passé qui durait : imparfait. Avec « vous », la terminaison est -iez.', ['explorions', 'explorez', 'explorerez']),
    I('c2-ave-107', 1, T, 'Quand ma tante était jeune, elle', 'escalader', 'escaladait', 'les falaises de la côte.', '« Quand ma tante était jeune » : un passé qui durait, c\'est l\'imparfait. Avec « elle », -ait.', ['escaladais', 'escalade', 'escaladera']),
    I('c2-ave-108', 1, T, 'Autrefois, les caravanes', 'traverser', 'traversaient', 'le désert pendant des semaines.', '« Autrefois » indique un passé qui durait : imparfait. Avec « elles » (les caravanes), -aient.', ['traversait', 'traversent', 'traverseront']),
    I('c2-ave-109', 1, T, 'Quand nous étions petits, nous', 'fabriquer', 'fabriquions', 'des boussoles avec une aiguille et un bouchon.', '« Quand nous étions petits » : un passé qui durait, c\'est l\'imparfait. Avec « nous », -ions.', ['fabriquiez', 'fabriquons', 'fabriquerons']),
    I('c2-ave-110', 1, T, 'Il y a longtemps, chaque soir, la cheffe d\'expédition', 'raconter', 'racontait', 'des histoires autour du feu.', '« Chaque soir », il y a longtemps : une habitude du passé, imparfait. Avec « elle », la terminaison est -ait.', ['racontais', 'raconte', 'racontera']),
    // Palier 2 : saisie, 2e et 3e groupes
    I('c2-ave-201', 2, T, 'Autrefois, les chercheurs d\'or', 'remplir', 'remplissaient', 'leurs sacs de pépites.', '« Autrefois » : imparfait. Pars de « nous remplissons » : on garde rempliss- et on ajoute -aient avec « ils ».'),
    I('c2-ave-202', 2, T, 'Quand il était petit, Noé', 'construire', 'construisait', 'des cabanes dans les arbres.', '« Quand il était petit » : imparfait. Pars de « nous construisons » : radical construis- et -ait avec « il ».'),
    I('c2-ave-203', 2, T, 'À cette époque, nous', 'prendre', 'prenions', 'le train pour rejoindre les montagnes.', '« À cette époque » : imparfait. Pars de « nous prenons » : radical pren- et terminaison -ions.'),
    I('c2-ave-204', 2, T, 'Autrefois, depuis ce sommet, les bergers', 'voir', 'voyaient', 'trois vallées à la fois.', '« Autrefois » : imparfait. Pars de « nous voyons » : radical voy- et terminaison -aient avec « ils ».'),
    I('c2-ave-205', 2, T, 'Quand j\'étais petite, je', 'faire', 'faisais', 'des chasses au trésor dans le jardin.', '« Quand j\'étais petite » : imparfait. Pars de « nous faisons » : radical fais- et terminaison -ais avec « je ».'),
    I('c2-ave-206', 2, T, 'Chaque été, il y a longtemps, vous', 'partir', 'partiez', 'camper au bord de la rivière.', '« Chaque été, il y a longtemps » : habitude passée, imparfait. Pars de « nous partons » : part- et -iez.'),
    I('c2-ave-207', 2, T, 'À cette époque, tu', 'lire', 'lisais', 'des récits d\'explorateurs chaque soir.', '« À cette époque » : imparfait. Pars de « nous lisons » : radical lis- et terminaison -ais avec « tu ».'),
    I('c2-ave-208', 2, T, 'Autrefois, pendant leurs longues expéditions, les voyageurs', 'dormir', 'dormaient', 'dans des refuges de pierre.', '« Autrefois » : imparfait. Pars de « nous dormons » : radical dorm- et terminaison -aient avec « ils ».'),
    I('c2-ave-209', 2, T, 'Quand nous étions enfants, nous', 'choisir', 'choisissions', 'toujours le sentier le plus raide.', '« Quand nous étions enfants » : imparfait. Pars de « nous choisissons » : choisiss- et -ions.'),
    I('c2-ave-210', 2, T, 'À cette époque, l\'exploratrice', 'écrire', 'écrivait', 'chaque soir dans son carnet de voyage.', '« À cette époque » : imparfait. Pars de « nous écrivons » : radical écriv- et terminaison -ait avec « elle ».'),
    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer
    I('c2-ave-301', 3, T, 'Autrefois, ce vieux sentier', 'être', 'était', 'le seul chemin vers le village.', '« Autrefois » : imparfait. « Être » change de radical (ét-) : avec « il », on écrit « était ».'),
    I('c2-ave-302', 3, T, 'Quand nous étions jeunes, nous', 'avoir', 'avions', 'une cabane secrète dans la forêt.', '« Quand nous étions jeunes » : imparfait. Pars de « nous avons » : radical av- et terminaison -ions.'),
    I('c2-ave-303', 3, T, 'À cette époque, le guide', 'commencer', 'commençait', 'chaque journée en regardant le ciel.', '« À cette époque » : imparfait. Avec « il », -ait ; devant le a, une cédille garde le son [s] : commençait.'),
    I('c2-ave-304', 3, T, 'Autrefois, nous', 'manger', 'mangions', 'des fruits sauvages de la jungle.', '« Autrefois » : imparfait. Avec « nous », -ions ; devant le i, pas besoin de e : nous mangions.'),
    I('c2-ave-305', 3, T, 'Quand nous étions petits, nous', 'crier', 'criions', 'de joie devant chaque cascade.', '« Quand nous étions petits » : imparfait. Radical cri- et terminaison -ions : il faut deux i, nous criions.'),
    I('c2-ave-306', 3, T, 'À cette époque, vous', 'étudier', 'étudiiez', 'les cartes avant chaque expédition.', '« À cette époque » : imparfait. Radical étudi- et terminaison -iez : il faut deux i, vous étudiiez.'),
    I('c2-ave-307', 3, T, 'Autrefois, vous', 'nettoyer', 'nettoyiez', 'vos bottes à la rivière chaque soir.', '« Autrefois » : imparfait. Radical nettoy- et terminaison -iez : on écrit un y puis un i, vous nettoyiez.'),
    I('c2-ave-308', 3, T, 'Chaque été, il y a longtemps, les enfants', 'plonger', 'plongeaient', 'dans le lac de montagne.', '« Chaque été, il y a longtemps » : imparfait. Avec « ils », -aient ; devant le a, on garde le e : plongeaient.'),
    I('c2-ave-309', 3, T, 'Autrefois, les voyageurs', 'payer', 'payaient', 'le passeur avec des coquillages.', '« Autrefois » : imparfait. Pars de « nous payons » : on garde le y du radical pay- et on ajoute -aient.'),
    I('c2-ave-310', 3, T, 'À cette époque, nous', 'envoyer', 'envoyions', 'des cartes postales depuis chaque campement.', '« À cette époque » : imparfait. Radical envoy- et terminaison -ions : un y puis un i, nous envoyions.'),
    // Palier 4 : saisie, pièges
    I('c2-ave-401', 4, T, 'Chaque été, quand j\'étais petit, ma cousine et moi', 'explorer', 'explorions', 'les grottes de la falaise.', '« Chaque été » : habitude passée, imparfait. « Ma cousine et moi », c\'est « nous » : la terminaison est -ions.'),
    I('c2-ave-402', 4, T, 'Autrefois, au fond de cette vallée,', 'vivre', 'vivaient', 'des chercheurs d\'or joyeux.', '« Autrefois » : imparfait. Le sujet est après le verbe : qui vivait ? des chercheurs d\'or, donc « ils » : -aient.'),
    I('c2-ave-403', 4, T, 'Toi et ton frère, quand vous étiez petits, vous', 'grimper', 'grimpiez', 'aux arbres du campement.', '« Quand vous étiez petits » : imparfait. « Toi et ton frère », c\'est « vous » : la terminaison est -iez.'),
    I('c2-ave-404', 4, T, 'Les guides de la montagne, à cette époque,', 'connaître', 'connaissaient', 'chaque sentier par cœur.', '« À cette époque » : imparfait. Qui connaissait ? les guides, donc « ils ». Pars de « nous connaissons » : -aient.'),
    I('c2-ave-405', 4, T, 'Autrefois, vous nous', 'guider', 'guidiez', 'jusqu\'au sommet chaque été.', '« Autrefois » : imparfait. Le sujet est « vous » ; « nous » est le complément. Avec « vous », la terminaison est -iez.'),
    I('c2-ave-406', 4, T, 'Chaque été, il y a longtemps, nous vous', 'attendre', 'attendions', 'au pied de la cascade.', '« Chaque été, il y a longtemps » : imparfait. Le sujet est « nous » ; « vous » est le complément : -ions.'),
    I('c2-ave-407', 4, T, 'Quand j\'étais petit, sur ce sentier', 'passer', 'passaient', 'chaque jour des marchands et leurs ânes.', '« Quand j\'étais petit » : imparfait. Le sujet est après le verbe : qui passait ? des marchands, donc -aient.'),
    I('c2-ave-408', 4, T, 'Autrefois, la vieille boussole de mon grand-père', 'indiquer', 'indiquait', 'toujours le nord sans erreur.', '« Autrefois » : imparfait. Qui indiquait le nord ? la boussole, pas le grand-père : « elle », -ait.'),
    I('c2-ave-409', 4, T, 'À cette époque, le sac des explorateurs', 'peser', 'pesait', 'plus de vingt kilos.', '« À cette époque » : imparfait. Qui pesait ? le sac, pas les explorateurs : « il », donc la terminaison -ait.'),
    I('c2-ave-410', 4, T, 'Quand nous campions dans la forêt, nous', 'surveiller', 'surveillions', 'le feu à tour de rôle.', '« Campions » est à l\'imparfait. Radical surveill- et terminaison -ions : on entend mal le i, mais il faut l\'écrire.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-ave-101', 1, T, 'Demain, nous', 'explorer', 'explorerons', 'la grotte aux stalactites.', '« Demain » indique le futur. On garde l\'infinitif « explorer » et, avec « nous », on ajoute -ons.', ['explorerions', 'exploreront', 'explorerez']),
    F('c3-ave-102', 1, T, 'L\'été prochain, je', 'camper', 'camperai', 'au bord d\'un lac de montagne.', '« L\'été prochain » indique le futur. Infinitif « camper » et, avec « je », -ai, sans s.', ['camperais', 'campera', 'camperas']),
    F('c3-ave-103', 1, T, 'Bientôt, comme Jim Hawkins, tu', 'trouver', 'trouveras', 'la carte d\'une île au trésor.', '« Bientôt » indique le futur. On garde l\'infinitif « trouver » et, avec « tu », on ajoute -as.', ['trouverais', 'trouvera', 'trouverez']),
    F('c3-ave-104', 1, T, 'Demain matin, le guide', 'préparer', 'préparera', 'les sacs de l\'expédition.', '« Demain matin » indique le futur. On garde l\'infinitif « préparer » et, avec « il », on ajoute -a.', ['préparerait', 'prépareras', 'prépareront']),
    F('c3-ave-105', 1, T, 'Dans dix ans, vous', 'guider', 'guiderez', 'vos propres expéditions.', '« Dans dix ans » indique le futur. On garde l\'infinitif « guider » et, avec « vous », on ajoute -ez.', ['guideriez', 'guiderons', 'guideront']),
    F('c3-ave-106', 1, T, 'La semaine prochaine, les explorateurs', 'escalader', 'escaladeront', 'le volcan endormi.', '« La semaine prochaine » indique le futur. Infinitif « escalader » et, avec « ils », on ajoute -ont.', ['escaladeraient', 'escaladera', 'escaladerons']),
    F('c3-ave-107', 1, T, 'Demain soir, nous', 'allumer', 'allumerons', 'un feu de camp sur la plage.', '« Demain soir » indique le futur. On garde l\'infinitif « allumer » et, avec « nous », on ajoute -ons.', ['allumerions', 'allumerez', 'allumeront']),
    F('c3-ave-108', 1, T, 'Bientôt, les randonneurs', 'arriver', 'arriveront', 'au refuge du col.', '« Bientôt » indique le futur. On garde l\'infinitif « arriver » et, avec « ils », on ajoute -ont.', ['arriveraient', 'arrivera', 'arriverons']),
    F('c3-ave-109', 1, T, 'Quand tu seras grand, tu', 'dessiner', 'dessineras', 'des cartes de pays lointains.', '« Quand tu seras grand » parle de l\'avenir : futur. Infinitif « dessiner » et, avec « tu », -as.', ['dessinerais', 'dessines', 'dessinera']),
    F('c3-ave-110', 1, T, 'L\'an prochain, je', 'visiter', 'visiterai', 'une grotte remplie de cristaux.', '« L\'an prochain » indique le futur. Infinitif « visiter » et, avec « je », -ai, sans s.', ['visiterais', 'visitera', 'visiteras']),
    // Palier 2 : saisie, 2e groupe, verbes en -re, en -ier et en -ouer
    F('c3-ave-201', 2, T, 'Demain, la caravane', 'franchir', 'franchira', 'le col enneigé, puis elle descendra vers la vallée.', '« Demain » et « elle descendra » annoncent le futur. On garde l\'infinitif « franchir » et on ajoute -a avec « elle ».'),
    F('c3-ave-202', 2, T, 'Quand nous aurons coupé les bambous, nous', 'bâtir', 'bâtirons', 'un radeau solide.', '« Quand nous aurons coupé » parle de l\'avenir : futur. On garde l\'infinitif « bâtir » et on ajoute -ons.'),
    F('c3-ave-203', 2, T, 'L\'été prochain, les cousins', 'prendre', 'prendront', 'le sentier des crêtes, et ils dormiront au refuge.', '« L\'été prochain » et « ils dormiront » : futur. Le e final de « prendre » tombe : prendr-, puis -ont.'),
    F('c3-ave-204', 2, T, 'Après-demain, quand nous serons au campement, tu', 'écrire', 'écriras', 'le récit de la journée.', '« Quand nous serons au campement » : futur. Le e final de « écrire » tombe : écrir-, puis -as avec « tu ».'),
    F('c3-ave-205', 2, T, 'Quand nous arriverons au sommet demain, nous', 'crier', 'crierons', 'de joie devant le paysage.', '« Quand nous arriverons » annonce le futur. « Crier » garde son e muet, qu\'on n\'entend pas : nous crierons.'),
    F('c3-ave-206', 2, T, 'Demain soir, quand le feu sera allumé, je', 'jouer', 'jouerai', 'de la guitare pour l\'équipe.', '« Quand le feu sera allumé » : futur. « Jouer » garde son e muet : je jouerai, avec -ai sans s.'),
    F('c3-ave-207', 2, T, 'Quand vous aurez suivi ce stage, vous', 'réussir', 'réussirez', 'à lire une carte sans aide.', '« Quand vous aurez suivi ce stage » parle de l\'avenir : futur. « Réussir » plus -ez : vous réussirez.'),
    F('c3-ave-208', 2, T, 'Dans une semaine, les explorateurs', 'atteindre', 'atteindront', 'la source du fleuve, et ils feront une grande fête.', '« Dans une semaine » et « ils feront » : futur. Le e final de « atteindre » tombe : atteindr-, puis -ont.'),
    F('c3-ave-209', 2, T, 'Quand elle sera au collège, l\'an prochain, Lina', 'étudier', 'étudiera', 'la géographie des montagnes.', '« Quand elle sera au collège » : futur. « Étudier » garde son e muet : elle étudiera, avec -a.'),
    F('c3-ave-210', 2, T, 'Demain, vous', 'continuer', 'continuerez', 'la descente de la rivière en radeau, et vous arriverez au lac.', '« Demain » et « vous arriverez » : futur. « Continuer » garde son e muet : vous continuerez, avec -ez.'),
    // Palier 3 : saisie, futurs irréguliers
    F('c3-ave-301', 3, T, 'Quand nous partirons demain à l\'aube, nous', 'être', 'serons', 'au sommet avant midi.', '« Quand nous partirons » annonce le futur. « Être » change de radical au futur (ser-) : nous serons.'),
    F('c3-ave-302', 3, T, 'Bientôt, tu', 'avoir', 'auras', 'ta propre boussole, et tu ne te perdras plus.', '« Bientôt » et « tu ne te perdras plus » : futur. « Avoir » change de radical au futur (aur-) : tu auras.'),
    F('c3-ave-303', 3, T, 'L\'été prochain, les explorateurs', 'aller', 'iront', 'jusqu\'au cœur de la jungle, où ils filmeront des singes.', '« L\'été prochain » et « ils filmeront » : futur. « Aller » change de radical au futur (ir-) : ils iront.'),
    F('c3-ave-304', 3, T, 'Demain, quand nous passerons près de la source, je', 'faire', 'ferai', 'le plein d\'eau.', '« Quand nous passerons » annonce le futur. « Faire » change de radical (fer-) et, avec « je », -ai : je ferai.'),
    F('c3-ave-305', 3, T, 'Dans deux jours, vous', 'venir', 'viendrez', 'nous rejoindre au campement, et nous partirons ensemble.', '« Dans deux jours » et « nous partirons » : futur. « Venir » change de radical (viendr-) : vous viendrez.'),
    F('c3-ave-306', 3, T, 'Bientôt, depuis le sommet, tu', 'voir', 'verras', 'la mer briller au loin, et tu prendras une photo.', '« Bientôt » et « tu prendras » : futur. « Voir » change de radical au futur (verr-) : tu verras.'),
    F('c3-ave-307', 3, T, 'Demain, quand le pont de lianes sera fini, nous', 'pouvoir', 'pourrons', 'traverser le ravin.', '« Quand le pont sera fini » annonce le futur. « Pouvoir » change de radical (pourr-), avec deux r : nous pourrons.'),
    F('c3-ave-308', 3, T, 'Quand vous serez grands, vous', 'savoir', 'saurez', 'construire un abri tout seuls.', '« Quand vous serez grands » parle de l\'avenir : futur. « Savoir » devient saur- : vous saurez.'),
    F('c3-ave-309', 3, T, 'Demain matin, quand la marée sera basse, les enfants', 'courir', 'courront', 'sur la plage jusqu\'au phare.', '« Quand la marée sera basse » : futur. « Courir » prend deux r au futur : ils courront.'),
    F('c3-ave-310', 3, T, 'La semaine prochaine, l\'exploratrice', 'envoyer', 'enverra', 'une carte postale, et nous la recevrons vite.', '« La semaine prochaine » et « nous la recevrons » : futur. « Envoyer » change de radical (enverr-) : elle enverra.'),
    // Palier 4 : saisie, pièges
    F('c3-ave-401', 4, T, 'Demain, quand nous entrerons dans la grotte, j\'', 'emporter', 'emporterai', 'ma lampe frontale.', '« Quand nous entrerons » annonce un futur certain. Avec « je », -rai, sans s (-rais, c\'est le conditionnel).'),
    F('c3-ave-402', 4, T, 'L\'an prochain, quand j\'aurai quinze ans, je', 'partir', 'partirai', 'en expédition dans les Andes.', '« Quand j\'aurai quinze ans » : futur certain. Avec « je », la terminaison est -ai, sans s : je partirai.'),
    F('c3-ave-403', 4, T, 'Quand je serai grande, je', 'devenir', 'deviendrai', 'cheffe d\'expédition.', '« Quand je serai grande » : futur. « Devenir » devient deviendr- et, avec « je », -ai sans s.'),
    F('c3-ave-404', 4, T, 'Les explorateurs de notre équipe, quand ils se réveilleront demain,', 'suivre', 'suivront', 'la rivière vers le nord.', '« Quand ils se réveilleront » : futur. Qui suivra la rivière ? les explorateurs, donc « ils » : -ont.'),
    F('c3-ave-405', 4, T, 'Bientôt, la guide de nos amis randonneurs', 'ouvrir', 'ouvrira', 'le chemin, et nous la suivrons dans la forêt.', '« Bientôt » et « nous la suivrons » : futur. Qui ouvrira le chemin ? la guide, pas les amis : « elle », -a.'),
    F('c3-ave-406', 4, T, 'Demain, à notre arrivée, vous nous', 'montrer', 'montrerez', 'le chemin de la cascade, puis nous pique-niquerons.', '« Demain » et « nous pique-niquerons » : futur. Le sujet est « vous » ; « nous » est le complément : -ez.'),
    F('c3-ave-407', 4, T, 'L\'été prochain, quand vous viendrez, nous vous', 'emmener', 'emmènerons', 'jusqu\'au campement des bergers.', '« Quand vous viendrez » : futur. Le sujet est « nous » : -ons. « Emmener » prend un accent grave : emmènerons.'),
    F('c3-ave-408', 4, T, 'Dès demain, je', 'tenir', 'tiendrai', 'le carnet de bord de l\'expédition, et tu le liras le soir.', '« Dès demain » et « tu le liras » : futur certain. « Tenir » devient tiendr- et, avec « je », -ai sans s.'),
    F('c3-ave-409', 4, T, 'Quand nous serons au sommet, nous', 'cueillir', 'cueillerons', 'des myrtilles sauvages.', '« Quand nous serons au sommet » : futur. « Cueillir » fait son futur comme un verbe en -er : cueillerons, pas « cueillirons ».'),
    F('c3-ave-410', 4, T, 'Demain, quand nous atteindrons le bout du sentier, mes amis et moi', 'installer', 'installerons', 'le campement.', '« Quand nous atteindrons » : futur. « Mes amis et moi », c\'est « nous » : la terminaison est -ons.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-ave-101', 1, T, 'Demain, le guide va', 'explorer', 'explorer', 'la grotte du lac.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['exploré', 'explorait', 'explorez']),
    E('c4-ave-102', 1, T, 'Hier, l\'exploratrice a', 'trouver', 'trouvé', 'une vieille carte au trésor.', 'Après « a » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.', ['trouver', 'trouvait', 'trouvez']),
    E('c4-ave-103', 1, T, 'Autrefois, mon grand-père', 'camper', 'campait', 'chaque été dans les Alpes.', '« Autrefois » indique l\'imparfait : remplace par « vendait ». Avec « il », la terminaison est -ait.', ['camper', 'campé', 'campez']),
    E('c4-ave-104', 1, T, 'Avec cette corde, vous', 'grimper', 'grimpez', 'jusqu\'au sommet du rocher.', 'Avec « vous », le verbe au présent finit par -ez : remplace par « vous prenez » pour vérifier.', ['grimper', 'grimpé', 'grimpait']),
    E('c4-ave-105', 1, T, 'Pour traverser la rivière, Tom doit', 'fabriquer', 'fabriquer', 'un radeau solide.', 'Après le verbe « devoir », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['fabriqué', 'fabriquait', 'fabriquez']),
    E('c4-ave-106', 1, T, 'Ce matin, les enfants ont', 'ramasser', 'ramassé', 'du bois pour le feu de camp.', 'Après « ont » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.', ['ramasser', 'ramassaient', 'ramassez']),
    E('c4-ave-107', 1, T, 'À cette époque, la caravane', 'traverser', 'traversait', 'le désert chaque printemps.', '« À cette époque » indique l\'imparfait : remplace par « vendait ». Avec « elle », -ait.', ['traverser', 'traversé', 'traversez']),
    E('c4-ave-108', 1, T, 'Le chef d\'expédition aime', 'observer', 'observer', 'les étoiles au-dessus du campement.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['observé', 'observait', 'observez']),
    E('c4-ave-109', 1, T, 'Avant de dormir, vous', 'allumer', 'allumez', 'la lanterne de la tente.', 'Avec « vous », le verbe au présent finit par -ez : remplace par « vous prenez » pour vérifier.', ['allumer', 'allumé', 'allumait']),
    E('c4-ave-110', 1, T, 'Ce matin, Lucas a', 'dessiner', 'dessiné', 'le plan de la jungle.', 'Après « a » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.', ['dessiner', 'dessinait', 'dessinez']),
    // Palier 2 : saisie, -er ou -é
    E('c4-ave-201', 2, T, 'Au réveil, Zoé a', 'plier', 'plié', 'la tente en quelques minutes.', 'Après « a » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-202', 2, T, 'Nous allons', 'longer', 'longer', 'la falaise jusqu\'à la crique.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-203', 2, T, 'Dans Deux ans de vacances, les écoliers ont', 'repérer', 'repéré', 'une grotte pour s\'abriter.', 'Après « ont » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-204', 2, T, 'Il faut', 'emporter', 'emporter', 'assez d\'eau pour la randonnée.', 'Après « il faut », le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-205', 2, T, 'Avant de', 'quitter', 'quitter', 'le campement, nous éteignons le feu.', 'Après la préposition « de », le verbe est à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-206', 2, T, 'Hier soir, tu as', 'raconter', 'raconté', 'ton aventure dans la grotte.', 'Après « as » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-207', 2, T, 'Maya voudrait', 'escalader', 'escalader', 'le pic le plus haut de la région.', 'Après le verbe « vouloir », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-208', 2, T, 'Ce matin, le guide a', 'tracer', 'tracé', 'un nouveau sentier dans la forêt.', 'Après « a » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-209', 2, T, 'Nous partons à l\'aube pour', 'admirer', 'admirer', 'le lever du soleil sur les montagnes.', 'Après la préposition « pour », le verbe est à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-210', 2, T, 'Grâce à sa boussole, j\'ai', 'retrouver', 'retrouvé', 'le chemin du campement.', 'Après « ai » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-ave-301', 3, T, 'Attention, maintenant, vous', 'traverser', 'traversez', 'le pont suspendu un par un.', '« Maintenant » et le sujet « vous » : présent. Remplace par « vous prenez » pour vérifier : -ez.'),
    E('c4-ave-302', 3, T, 'Pour', 'passer', 'passer', 'la nuit en montagne, nous emportons une tente.', 'Après la préposition « pour », le verbe est à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-303', 3, T, 'Le radeau a', 'dériver', 'dérivé', 'jusqu\'à une petite île.', 'Après « a » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-304', 3, T, 'Si vous', 'regarder', 'regardez', 'bien, vous verrez une cascade.', 'Avec « vous », le verbe au présent finit par -ez : remplace par « vous prenez » pour vérifier.'),
    E('c4-ave-305', 3, T, 'Vous pouvez', 'déposer', 'déposer', 'vos sacs sous l\'auvent.', '« Vous » est déjà suivi de « pouvez » : le second verbe reste à l\'infinitif. Remplace par « vendre » : -er.'),
    E('c4-ave-306', 3, T, 'Cette semaine, les aventuriers ont', 'explorer', 'exploré', 'trois grottes.', 'Après « ont » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-307', 3, T, 'Vous', 'préparer', 'préparez', 'le repas pendant que nous montons la tente.', 'Avec « vous », le verbe au présent finit par -ez : remplace par « vous prenez » pour vérifier.'),
    E('c4-ave-308', 3, T, 'Dans la jungle, j\'ai', 'photographier', 'photographié', 'un toucan aux couleurs vives.', 'Après « ai » (verbe avoir), c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-309', 3, T, 'Vous aimez', 'camper', 'camper', 'sous les étoiles.', '« Vous » est déjà suivi de « aimez » : le second verbe reste à l\'infinitif. Remplace par « vendre » : -er.'),
    E('c4-ave-310', 3, T, 'En ce moment, vous', 'chercher', 'cherchez', 'ensemble le trésor caché dans la jungle.', '« En ce moment » et le sujet « vous » : présent. Remplace par « vous prenez » pour vérifier : -ez.'),
    // Palier 4 : saisie, les quatre formes et des pièges
    E('c4-ave-401', 4, T, 'Il a traversé le gué sans', 'mouiller', 'mouiller', 'ses chaussures.', 'Après la préposition « sans », le verbe est à l\'infinitif : remplace par « vendre », c\'est -er.'),
    E('c4-ave-402', 4, T, 'Chaque matin, vous, les randonneurs du refuge,', 'saluer', 'saluez', 'les bergers croisés en chemin.', 'Le sujet « vous » est séparé du verbe par « les randonneurs du refuge » : remplace par « vous prenez », c\'est -ez.'),
    E('c4-ave-403', 4, T, 'Autrefois, le vieux marin qui vivait près du port', 'guider', 'guidait', 'les voyageurs jusqu\'à l\'île.', 'Le sujet « le vieux marin » est loin du verbe. « Autrefois » : imparfait, remplace par « vendait » : -ait.'),
    E('c4-ave-404', 4, T, 'Le guide a soigneusement', 'enrouler', 'enroulé', 'la longue corde d\'escalade.', 'Le mot « soigneusement » sépare « a » du verbe, mais c\'est le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-405', 4, T, 'Vous allez', 'adorer', 'adorer', 'cette grotte remplie de cristaux.', 'Après « vous allez », le second verbe reste à l\'infinitif, pas -ez : remplace par « vendre », c\'est -er.'),
    E('c4-ave-406', 4, T, 'Chaque soir, depuis la tente où vous dormez, vous', 'écouter', 'écoutez', 'les bruits de la jungle.', '« Où vous dormez » est au présent, avec le sujet « vous » : remplace par « vous prenez », c\'est -ez.'),
    E('c4-ave-407', 4, T, 'Avant la randonnée, le guide nous a', 'conseiller', 'conseillé', 'de partir tôt.', 'Le mot « nous » sépare « a » du verbe, mais c\'est bien le participe passé : remplace par « vendu », c\'est -é.'),
    E('c4-ave-408', 4, T, 'Au loin, nous entendons les loups', 'hurler', 'hurler', 'dans la nuit.', 'Après « nous entendons les loups », le verbe est à l\'infinitif : remplace par « mordre », c\'est -er.'),
    E('c4-ave-409', 4, T, 'Léa veut aller', 'pêcher', 'pêcher', 'des truites dans le torrent.', 'Deux verbes se suivent après « veut » : « aller » puis « pêcher », qui reste à l\'infinitif. Remplace par « vendre ».'),
    E('c4-ave-410', 4, T, 'Pendant l\'expédition de l\'an dernier, chaque matin, elle', 'noter', 'notait', 'la météo dans son carnet.', '« L\'an dernier, chaque matin » : une habitude passée, c\'est l\'imparfait. Remplace par « vendait » : -ait.')
  ]);
})();
