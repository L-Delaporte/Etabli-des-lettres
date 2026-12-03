/** Thème inventions : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'inventions';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau, -eu, -al, et deux singuliers
    P('a1-inv-101', 1, T, 'Les', 'robot', 'robots', 'de l\'usine assemblent des voitures.', 'Après « les », le nom est au pluriel : on ajoute simplement un s à « robot ».', ['robot', 'robotent', 'robotx']),
    P('a1-inv-102', 1, T, 'Thomas Edison améliore les', 'ampoule', 'ampoules', 'électriques à filament.', 'Le petit mot « les » annonce plusieurs objets : « ampoule » prend un s.', ['ampoule', 'ampoulent', 'ampoulex']),
    P('a1-inv-103', 1, T, 'Dans l\'atelier, les', 'marteau', 'marteaux', 'pendent au mur.', 'Après « les », le nom est au pluriel : les mots en -eau prennent un x, « marteaux ».', ['marteaus', 'marteau', 'marteauxs']),
    P('a1-inv-104', 1, T, 'Les', 'journal', 'journaux', 'du matin sortent de l\'imprimerie.', 'Après « les », le nom est au pluriel : « journal » devient « journaux » (-al donne -aux).', ['journals', 'journal', 'journauxs']),
    P('a1-inv-105', 1, T, 'Mes cousins inventent des', 'jeu', 'jeux', 'de société en carton.', 'Le petit mot « des » annonce le pluriel : les mots en -eu prennent un x, « jeux ».', ['jeus', 'jeu', 'jeuxs']),
    P('a1-inv-106', 1, T, 'La nuit, les', 'signal', 'signaux', 'du phare guident les marins.', 'Après « les », le nom est au pluriel : « signal » devient « signaux » (-al donne -aux).', ['signals', 'signal', 'signauxs']),
    P('a1-inv-107', 1, T, 'Chaque', 'machine', 'machine', 'de l\'atelier porte un numéro.', 'Le petit mot « chaque » désigne une seule machine à la fois : le nom reste au singulier.', ['machines', 'machinent', 'machinex']),
    P('a1-inv-108', 1, T, 'Un', 'tuyau', 'tuyau', 'relie la pompe au réservoir.', 'Le petit mot « un » annonce un seul objet : « tuyau » reste au singulier, sans x.', ['tuyaux', 'tuyaus', 'tuyauxs']),
    P('a1-inv-109', 1, T, 'Vers 1450, Gutenberg imprime des', 'livre', 'livres', 'avec sa presse.', 'Le petit mot « des » annonce plusieurs livres : le nom prend un s, « livres ».', ['livre', 'livrent', 'livrex']),
    P('a1-inv-110', 1, T, 'Les', 'ordinateur', 'ordinateurs', 'de notre classe fonctionnent sans bruit.', 'Après « les », le nom est au pluriel : on ajoute un s à « ordinateur ».', ['ordinateur', 'ordinateurx', 'ordinateurent']),

    // Palier 2 : saisie, s régulier, -eau, -eu, -au, et les exceptions pneus, landaus
    P('a1-inv-201', 2, T, 'John Boyd Dunlop met au point des', 'pneu', 'pneus', 'remplis d\'air pour les vélos.', 'Après « des », le nom est au pluriel : « pneu » prend un s, c\'est une exception des mots en -eu.'),
    P('a1-inv-202', 2, T, 'Un capteur surveille les', 'niveau', 'niveaux', 'd\'eau du bassin.', 'Après « les », le nom est au pluriel : les mots en -eau prennent un x, « niveaux ».'),
    P('a1-inv-203', 2, T, 'Le chimiste range soigneusement ses petits', 'tube', 'tubes', 'à essai sur une étagère.', 'Le petit mot « ses » est séparé du nom par « petits », mais il annonce toujours plusieurs tubes : le nom prend un s.'),
    P('a1-inv-204', 2, T, 'Au XIXe siècle, les', 'bateau', 'bateaux', 'à vapeur traversent l\'océan.', 'Après « les », le nom est au pluriel : « bateau » finit par -eau, il prend un x.'),
    P('a1-inv-205', 2, T, 'Les', 'feu', 'feux', 'tricolores règlent la circulation des voitures.', 'Après « les », le nom est au pluriel : « feu » finit par -eu, il prend un x, « feux ».'),
    P('a1-inv-206', 2, T, 'L\'inventrice dessine tous ses premiers', 'plan', 'plans', 'dans un grand cahier quadrillé.', 'Le petit mot « ses » annonce le pluriel, même avec « premiers » entre les deux : on ajoute un s à « plan ».'),
    P('a1-inv-207', 2, T, 'Autrefois, les', 'landau', 'landaus', 'des bébés avaient de très grandes roues.', 'Après « les », le nom est au pluriel : « landau » prend un s, c\'est une exception des mots en -au.'),
    P('a1-inv-208', 2, T, 'Les physiciens étudient les', 'noyau', 'noyaux', 'des atomes.', 'Après « les », le nom est au pluriel : « noyau » finit par -au, il prend un x, « noyaux ».'),
    P('a1-inv-209', 2, T, 'Le grand-père de Léa répare patiemment les anciennes', 'horloge', 'horloges', 'du village.', 'Le petit mot « les » est séparé du nom par « anciennes », mais il annonce plusieurs horloges : le nom prend un s.'),
    P('a1-inv-210', 2, T, 'Les grands', 'écran', 'écrans', 'tactiles des téléphones réagissent au toucher du doigt.', 'Après « les grands », le nom est au pluriel : on ajoute un s à « écran ».'),

    // Palier 3 : saisie, -al, -ail, -ou, et les noms en s, x ou z
    P('a1-inv-301', 3, T, 'Les', 'travail', 'travaux', 'de Marie Curie portent sur la radioactivité.', 'Après « les », le nom est au pluriel : « travail » fait partie des mots en -ail qui deviennent -aux.'),
    P('a1-inv-302', 3, T, 'Le maître verrier assemble des', 'vitrail', 'vitraux', 'pour la chapelle.', 'Après « des », le nom est au pluriel : « vitrail » devient « vitraux », comme « travail » devient « travaux ».'),
    P('a1-inv-303', 3, T, 'Les', 'rail', 'rails', 'guident les roues du train.', 'Après « les », le nom est au pluriel : « rail » n\'est pas une exception, il prend un simple s.'),
    P('a1-inv-304', 3, T, 'Ce petit robot de jardin ramasse les', 'caillou', 'cailloux', 'de l\'allée.', 'Après « les », le nom est au pluriel : « caillou » est l\'un des 7 mots en -ou qui prennent un x.'),
    P('a1-inv-305', 3, T, 'La machine trie les', 'écrou', 'écrous', 'et les vis.', 'Après « les », le nom est au pluriel : « écrou » n\'est pas parmi les 7 mots en -ou avec x, il prend un s.'),
    P('a1-inv-306', 3, T, 'L\'horloger décore les cadrans de ses montres avec des', 'émail', 'émaux', 'colorés.', 'Après « des », le nom est au pluriel : « émail » fait partie des sept mots en -ail qui deviennent -aux, comme « travail » et « vitrail ».'),
    P('a1-inv-307', 3, T, 'Les', 'prix', 'prix', 'Nobel récompensent de grandes découvertes.', 'Après « les », le nom est au pluriel, mais « prix » finit déjà par un x : il ne change pas.'),
    P('a1-inv-308', 3, T, 'Les robots de la classe ont des', 'nez', 'nez', 'qui clignotent.', 'Après « des », le nom est au pluriel, mais « nez » finit par un z : il reste le même.'),
    P('a1-inv-309', 3, T, 'Plusieurs', 'festival', 'festivals', 'présentent les robots des collèges.', 'Après « plusieurs », le nom est au pluriel : « festival » est une exception des mots en -al, il prend un s.'),
    P('a1-inv-310', 3, T, 'La joaillière fabrique des', 'bijou', 'bijoux', 'avec une imprimante 3D.', 'Après « des », le nom est au pluriel : « bijou » est l\'un des 7 mots en -ou qui prennent un x.'),

    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-inv-401', 4, T, 'Depuis l\'Antiquité, plus d\'un', 'inventeur', 'inventeur', 'a rêvé de voler comme un oiseau.', 'Piège : « plus d\'un » fait penser à plusieurs personnes, mais le nom suit « un » : plus d\'un inventeur, au singulier, comme le verbe « a ».'),
    P('a1-inv-402', 4, T, 'Les très anciens', 'moulin', 'moulins', 'à vent tournent encore aux Pays-Bas.', 'Le petit mot « les » est loin, mais il commande toujours : « moulin » prend un s.'),
    P('a1-inv-403', 4, T, 'Le robot ouvre ses deux', 'œil', 'yeux', 'lumineux.', 'Après « ses deux », le nom est au pluriel : « œil » change complètement et devient « yeux ».'),
    P('a1-inv-404', 4, T, 'Aucun', 'fil', 'fil', 'ne dépasse du boîtier.', 'Le petit mot « aucun » veut dire « pas un seul » : le nom reste au singulier, « fil ».'),
    P('a1-inv-405', 4, T, 'Chacun des', 'inventeur', 'inventeurs', 'note ses idées dans un carnet.', '« Chacun » est au singulier, mais le nom suit « des » : chacun des inventeurs, donc « inventeurs » au pluriel.'),
    P('a1-inv-406', 4, T, 'Une dizaine de', 'chercheur', 'chercheurs', 'travaillent sur ce nouveau satellite.', 'Le mot « une » ne compte pas ici : une dizaine, c\'est environ dix chercheurs, donc le nom est au pluriel.'),
    P('a1-inv-407', 4, T, 'Le robot humanoïde plie ses deux', 'genou', 'genoux', 'pour s\'asseoir.', 'Deux indices à combiner : « ses deux » annonce le pluriel, et « genou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-inv-408', 4, T, 'Les nouvelles et puissantes', 'batterie', 'batteries', 'durent plus longtemps.', 'Le petit mot « les » est loin devant, après deux adjectifs, mais il commande : « batterie » prend un s.'),
    P('a1-inv-409', 4, T, 'Ce petit moteur électrique fait trois mille', 'tour', 'tours', 'par minute.', '« Mille » ne prend jamais de s, mais il annonce trois mille tours : c\'est le nom « tour » qui se met au pluriel.'),
    P('a1-inv-410', 4, T, 'L\'ouvrière remplit un petit sac de', 'clou', 'clous', 'pour la machine.', '« Un » parle du sac, pas des clous : un sac contient beaucoup de clous, donc le pluriel. Et « clou » n\'est pas parmi les sept mots en -ou avec x.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-inv-101', 1, T, 'Ada Lovelace écrit des notes', 'savant', 'savantes', 'sur la machine de Charles Babbage.', 'L\'adjectif parle de « des notes » (féminin pluriel) : on ajoute un e et un s.', ['savant', 'savante', 'savants']),
    A('a2-inv-102', 1, T, 'Mon frère construit un', 'petit', 'petit', 'robot en carton.', 'L\'adjectif parle de « un robot » (masculin singulier) : il garde sa forme de départ.', ['petite', 'petits', 'petites']),
    A('a2-inv-103', 1, T, 'L\'inventrice pose ses lunettes', 'rond', 'rondes', 'sur l\'établi.', 'L\'adjectif parle de « ses lunettes » (féminin pluriel) : on ajoute un e et un s.', ['rond', 'ronde', 'ronds']),
    A('a2-inv-104', 1, T, 'Les grues', 'puissant', 'puissantes', 'soulèvent des blocs de béton.', 'L\'adjectif parle de « les grues » (féminin pluriel) : on ajoute un e et un s.', ['puissant', 'puissante', 'puissants']),
    A('a2-inv-105', 1, T, 'Ce téléphone', 'récent', 'récent', 'possède un grand écran.', 'L\'adjectif parle de « ce téléphone » (masculin singulier) : il ne change pas.', ['récente', 'récents', 'récentes']),
    A('a2-inv-106', 1, T, 'Les', 'grand', 'grands', 'télescopes observent les galaxies lointaines.', 'L\'adjectif parle de « télescopes » (masculin pluriel) : on ajoute un s.', ['grand', 'grande', 'grandes']),
    A('a2-inv-107', 1, T, 'Une lampe', 'vert', 'verte', 's\'allume sur le tableau de bord.', 'L\'adjectif parle de « une lampe » (féminin singulier) : on ajoute un e.', ['vert', 'verts', 'vertes']),
    A('a2-inv-108', 1, T, 'Les robots', 'bleu', 'bleus', 'servent les clients du restaurant.', 'L\'adjectif parle de « les robots » (masculin pluriel) : on ajoute un s.', ['bleu', 'bleue', 'bleues']),
    A('a2-inv-109', 1, T, 'En 1928, Alexander Fleming fait une découverte', 'important', 'importante', ': la pénicilline.', 'L\'adjectif parle de « une découverte » (féminin singulier) : on ajoute un e.', ['important', 'importants', 'importantes']),
    A('a2-inv-110', 1, T, 'Les écrans', 'plat', 'plats', 'remplacent les vieux téléviseurs.', 'L\'adjectif parle de « les écrans » (masculin pluriel) : on ajoute un s.', ['plat', 'plate', 'plates']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-inv-201', 2, T, 'L\'imprimante 3D fabrique une pièce', 'précis', 'précise', 'couche par couche.', 'L\'adjectif parle de « une pièce » (féminin singulier) : on ajoute un e, « précise ».'),
    A('a2-inv-202', 2, T, 'Les frères Wright sont deux inventeurs', 'américain', 'américains', 'qui font voler un avion en 1903.', 'L\'adjectif parle de « deux inventeurs » (masculin pluriel) : on ajoute un s.'),
    A('a2-inv-203', 2, T, 'Une', 'grand', 'grande', 'éolienne tourne au sommet de la colline.', 'L\'adjectif parle de « une éolienne » (féminin singulier) : on ajoute un e, « grande ».'),
    A('a2-inv-204', 2, T, 'Les inventeurs adorent les idées', 'original', 'originales', '.', 'L\'adjectif parle de « les idées » (féminin pluriel) : on ajoute un e et un s.'),
    A('a2-inv-205', 2, T, 'Ma tante répare une horloge', 'lourd', 'lourde', 'dans son atelier.', 'L\'adjectif parle de « une horloge » (féminin singulier) : on ajoute un e, « lourde ».'),
    A('a2-inv-206', 2, T, 'Les savants observent des cellules', 'vivant', 'vivantes', 'au microscope.', 'L\'adjectif parle de « des cellules » (féminin pluriel) : on ajoute un e et un s.'),
    A('a2-inv-207', 2, T, 'Le robot trie les morceaux', 'métallique', 'métalliques', 'dans un bac.', 'L\'adjectif parle de « les morceaux » (masculin pluriel) : on ajoute un s.'),
    A('a2-inv-208', 2, T, 'Le télégraphe de Samuel Morse envoie des messages', 'court', 'courts', 'très vite.', 'L\'adjectif parle de « des messages » (masculin pluriel) : on ajoute un s, « courts ».'),
    A('a2-inv-209', 2, T, 'Ces lunettes protègent les yeux d\'une lumière trop', 'fort', 'forte', '.', 'L\'adjectif parle de « une lumière » (féminin singulier) : on ajoute un e, « forte ».'),
    A('a2-inv-210', 2, T, 'Des éoliennes', 'géant', 'géantes', 'produisent de l\'électricité grâce au vent.', 'L\'adjectif parle de « des éoliennes » (féminin pluriel) : on ajoute un e et un s.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-inv-301', 3, T, 'Mon grand-père offre une machine à coudre', 'neuf', 'neuve', 'à ma mère.', 'L\'adjectif parle de « une machine » (féminin singulier) : « neuf » devient « neuve » au féminin.'),
    A('a2-inv-302', 3, T, 'Une chercheuse', 'heureux', 'heureuse', 'présente sa découverte au public.', 'L\'adjectif parle de « une chercheuse » (féminin singulier) : « heureux » devient « heureuse ».'),
    A('a2-inv-303', 3, T, 'Les ingénieurs conçoivent une batterie', 'léger', 'légère', 'pour les vélos.', 'L\'adjectif parle de « une batterie » (féminin singulier) : « léger » devient « légère », avec un accent grave.'),
    A('a2-inv-304', 3, T, 'Cette', 'beau', 'belle', 'invention aide les personnes aveugles à lire.', 'L\'adjectif parle de « cette invention » (féminin singulier) : « beau » devient « belle ».'),
    A('a2-inv-305', 3, T, 'Mon oncle collectionne les', 'vieux', 'vieilles', 'machines à écrire.', 'L\'adjectif parle de « les machines » (féminin pluriel) : « vieux » devient « vieilles ».'),
    A('a2-inv-306', 3, T, 'La chimiste enfile une blouse', 'blanc', 'blanche', 'avant l\'expérience.', 'L\'adjectif parle de « une blouse » (féminin singulier) : « blanc » devient « blanche ».'),
    A('a2-inv-307', 3, T, 'Les inventeurs ont souvent de', 'bon', 'bonnes', 'idées en se promenant.', 'L\'adjectif parle de « idées » (féminin pluriel) : « bon » double son n, « bonnes ».'),
    A('a2-inv-308', 3, T, 'L\'électricien déroule une', 'long', 'longue', 'rallonge jusqu\'au garage.', 'L\'adjectif parle de « une rallonge » (féminin singulier) : « long » devient « longue ».'),
    A('a2-inv-309', 3, T, 'Le robot d\'accueil parle d\'une voix', 'gentil', 'gentille', '.', 'L\'adjectif parle de « une voix » (féminin singulier) : « gentil » double son l, « gentille ».'),
    A('a2-inv-310', 3, T, 'Les élèves présentent des projets', 'génial', 'géniaux', 'au concours de sciences.', 'L\'adjectif parle de « des projets » (masculin pluriel) : « génial » finit par -al, il devient « géniaux ».'),

    // Palier 4 : saisie, pièges (attribut, adjectif loin, adjectif avant le nom, masculin et féminin)
    A('a2-inv-401', 4, T, 'Le robot recharge sa batterie en une heure et', 'demi', 'demie', '.', 'Placé après le nom, « demi » s\'accorde en genre avec « heure » (féminin) : une heure et demie, mais jamais de s.'),
    A('a2-inv-402', 4, T, 'Le soir, les rues deviennent', 'lumineux', 'lumineuses', 'grâce aux lampadaires.', 'Après « deviennent », l\'adjectif parle de « les rues » (féminin pluriel) : « lumineux » devient « lumineuses ».'),
    A('a2-inv-403', 4, T, 'Les inventrices sont', 'fier', 'fières', 'de ce prototype.', 'Après « sont », l\'adjectif parle de « les inventrices » (féminin pluriel) : « fier » devient « fières ».'),
    A('a2-inv-404', 4, T, 'Les lunettes de soudure de mon oncle sont', 'épais', 'épaisses', '.', 'L\'adjectif est loin, mais il parle de « les lunettes » (féminin pluriel), pas de l\'oncle : « épaisses ».'),
    A('a2-inv-405', 4, T, 'Les voyants', 'orange', 'orange', 'du robot s\'allument quand il parle.', 'Piège : « orange » est d\'abord le nom d\'un fruit. Les adjectifs de couleur tirés d\'un nom restent invariables : des voyants orange (sauf rose et mauve, par exemple).'),
    A('a2-inv-406', 4, T, 'Ce laboratoire possède de', 'grand', 'grandes', 'cuves en verre.', 'L\'adjectif est placé avant le nom « cuves » (féminin pluriel) : on ajoute un e et un s.'),
    A('a2-inv-407', 4, T, 'Le marteau et la pince sont', 'lourd', 'lourds', '.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, « lourds ».'),
    A('a2-inv-408', 4, T, 'Dans sa boîte à outils, la clé et le tournevis sont', 'neuf', 'neufs', '.', '« La clé » (féminin) et « le tournevis » (masculin) sont les chefs : l\'attribut se met au masculin pluriel, « neufs ».'),
    A('a2-inv-409', 4, T, 'Le téléphone et la tablette de papa semblent', 'récent', 'récents', '.', 'Après « semblent », l\'adjectif parle d\'un nom masculin et d\'un nom féminin : masculin pluriel, « récents ».'),
    A('a2-inv-410', 4, T, 'La machine de Pascal, qui calcule des additions, est', 'ingénieux', 'ingénieuse', '.', 'L\'adjectif est loin, mais il parle de « la machine » (féminin singulier) : « ingénieux » devient « ingénieuse ».')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-inv-101', 1, T, 'Les robots', 'trier', 'trient', 'les colis dans l\'entrepôt.', '« Les robots » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils trient.', ['trie', 'tries', 'trier']),
    V('a3-inv-102', 1, T, 'L\'ingénieure', 'dessiner', 'dessine', 'les plans du pont.', 'Le sujet « l\'ingénieure » est au singulier, on peut dire « elle » : elle dessine, avec un e.', ['dessines', 'dessinent', 'dessiner']),
    V('a3-inv-103', 1, T, 'Nous', 'monter', 'montons', 'une éolienne en carton.', 'Avec le sujet « nous », le verbe se termine par -ons au présent : nous montons.', ['monte', 'montent', 'monter']),
    V('a3-inv-104', 1, T, 'Tu', 'brancher', 'branches', 'la lampe sur la prise.', 'Avec le sujet « tu », le verbe prend un s au présent : tu branches.', ['branche', 'branchent', 'brancher']),
    V('a3-inv-105', 1, T, 'Les panneaux solaires', 'capter', 'captent', 'la lumière du soleil.', '« Les panneaux solaires » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils captent.', ['capte', 'captes', 'capter']),
    V('a3-inv-106', 1, T, 'Je', 'coller', 'colle', 'deux pièces de bois.', 'Avec le sujet « je », un verbe en -er se termine par un e au présent : je colle.', ['colles', 'collent', 'coller']),
    V('a3-inv-107', 1, T, 'Vous', 'programmer', 'programmez', 'un petit robot.', 'Avec le sujet « vous », le verbe se termine par -ez au présent : vous programmez.', ['programmes', 'programment', 'programmer']),
    V('a3-inv-108', 1, T, 'Elles', 'inventer', 'inventent', 'une machine à trier les billes.', 'Le sujet « elles » est au pluriel : le verbe prend -ent, même si on ne l\'entend pas.', ['invente', 'inventes', 'inventer']),
    V('a3-inv-109', 1, T, 'Le moteur', 'tourner', 'tourne', 'très vite.', 'Le sujet « le moteur » est au singulier, on peut dire « il » : il tourne, avec un e.', ['tournes', 'tournent', 'tourner']),
    V('a3-inv-110', 1, T, 'Les élèves', 'mesurer', 'mesurent', 'la tension de la pile.', '« Les élèves » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils mesurent.', ['mesure', 'mesures', 'mesurer']),

    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-inv-201', 2, T, 'Je ne', 'gaspiller', 'gaspille', 'jamais les piles de ma lampe de poche.', 'Le petit mot « ne » se glisse entre le sujet et le verbe, mais le sujet reste « je » : je gaspille, avec un e.'),
    V('a3-inv-202', 2, T, 'Tu', 'imprimer', 'imprimes', 'ton exposé sur Marie Curie.', 'Avec le sujet « tu », le verbe prend un s au présent : tu imprimes.'),
    V('a3-inv-203', 2, T, 'Grâce au stéthoscope inventé par Laennec, le médecin', 'écouter', 'écoute', 'les battements du cœur.', 'Le sujet « le médecin » est au singulier, on peut dire « il » : il écoute, avec un e.'),
    V('a3-inv-204', 2, T, 'Elle', 'allumer', 'allume', 'sa lampe à dynamo en tournant la manivelle.', 'Avec le sujet « elle », un verbe en -er se termine par un e au présent : elle allume.'),
    V('a3-inv-205', 2, T, 'Pour le docteur Fergusson, on', 'gonfler', 'gonfle', 'le ballon.', 'Le sujet « on » se conjugue comme « il » : le verbe se termine par un e, on gonfle.'),
    V('a3-inv-206', 2, T, 'Nous', 'calculer', 'calculons', 'la vitesse du petit train.', 'Avec le sujet « nous », le verbe se termine par -ons au présent : nous calculons.'),
    V('a3-inv-207', 2, T, 'Vous', 'utiliser', 'utilisez', 'une boussole pour trouver le nord.', 'Avec le sujet « vous », le verbe se termine par -ez au présent : vous utilisez.'),
    V('a3-inv-208', 2, T, 'Dans ce laboratoire, ils', 'tester', 'testent', 'un nouveau vaccin.', 'Le sujet « ils » est au pluriel : le verbe prend -ent, ils testent.'),
    V('a3-inv-209', 2, T, 'Elles', 'fabriquer', 'fabriquent', 'du papier avec de vieux journaux.', 'Le sujet « elles » est au pluriel : le verbe prend -ent, elles fabriquent.'),
    V('a3-inv-210', 2, T, 'Les disques durs de nos ordinateurs', 'stocker', 'stockent', 'des milliers de photos.', '« Les disques durs » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils stockent.'),

    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-inv-301', 3, T, 'Les inventeurs', 'réfléchir', 'réfléchissent', 'longtemps avant de construire.', '« Les inventeurs » est au pluriel, on peut dire « ils » : comme finir, ils réfléchissent.'),
    V('a3-inv-302', 3, T, 'Le robot', 'saisir', 'saisit', 'la balle avec sa pince.', 'Le sujet « le robot » est au singulier : comme « il finit », il saisit, avec un t.'),
    V('a3-inv-303', 3, T, 'Nous', 'faire', 'faisons', 'une expérience avec des aimants.', 'Avec le sujet « nous », le verbe faire se conjugue ainsi au présent : nous faisons.'),
    V('a3-inv-304', 3, T, 'Vous', 'prendre', 'prenez', 'des notes pendant l\'expérience.', 'Avec le sujet « vous », le verbe se termine par -ez : vous prenez, avec un seul n.'),
    V('a3-inv-305', 3, T, 'Je', 'lire', 'lis', 'la vie de Louis Pasteur.', 'Avec le sujet « je », le verbe lire prend un s au présent : je lis.'),
    V('a3-inv-306', 3, T, 'Tu', 'écrire', 'écris', 'ton premier programme informatique.', 'Avec le sujet « tu », le verbe prend un s au présent : tu écris.'),
    V('a3-inv-307', 3, T, 'Grâce au microscope, les chercheuses', 'pouvoir', 'peuvent', 'observer les microbes.', '« Les chercheuses » est au pluriel, on peut dire « elles » : elles peuvent, avec -ent.'),
    V('a3-inv-308', 3, T, 'Mes parents', 'aller', 'vont', 'au musée des Arts et Métiers.', '« Mes parents » est au pluriel, on peut dire « ils » : le verbe aller donne « ils vont ».'),
    V('a3-inv-309', 3, T, 'Les ampoules LED', 'être', 'sont', 'très économes en énergie.', '« Les ampoules LED » est au pluriel, on peut dire « elles » : le verbe être donne « elles sont ».'),
    V('a3-inv-310', 3, T, 'Tu', 'vouloir', 'veux', 'construire un robot qui danse.', 'Avec le sujet « tu », le verbe vouloir se termine par un x au présent : tu veux.'),

    // Palier 4 : saisie, pièges (inversion, sujet éloigné, pronom complément, qui, deux sujets)
    V('a3-inv-401', 4, T, 'Dans l\'atelier', 'travailler', 'travaillent', 'trois jeunes inventrices.', 'Le sujet est placé après le verbe : qui travaille ? « trois jeunes inventrices », donc -ent.'),
    V('a3-inv-402', 4, T, 'Sur la tête du robot', 'clignoter', 'clignotent', 'deux voyants rouges.', 'Le sujet est après le verbe : qui clignote ? « deux voyants rouges », au pluriel, donc -ent.'),
    V('a3-inv-403', 4, T, 'Les engrenages de cette vieille horloge', 'grincer', 'grincent', 'un peu.', 'Ce n\'est pas l\'horloge qui grince, ce sont « les engrenages » : sujet au pluriel, donc -ent.'),
    V('a3-inv-404', 4, T, 'Le bruit des machines', 'résonner', 'résonne', 'dans l\'usine.', 'Qui résonne ? « le bruit », au singulier, et non les machines : le verbe se termine par un e.'),
    V('a3-inv-405', 4, T, 'Les chercheurs nous', 'montrer', 'montrent', 'des cristaux au microscope.', '« nous » n\'est pas le sujet : ce sont « les chercheurs » qui montrent, donc -ent.'),
    V('a3-inv-406', 4, T, 'Ces ampoules, l\'inventrice les', 'tester', 'teste', 'une par une.', '« les » n\'est pas le sujet : c\'est « l\'inventrice » qui teste, au singulier, donc pas de -ent.'),
    V('a3-inv-407', 4, T, 'Les ingénieurs qui', 'construire', 'construisent', 'les fusées travaillent en équipe.', '« qui » remplace « les ingénieurs », au pluriel : le verbe prend -ent, ils construisent.'),
    V('a3-inv-408', 4, T, 'J\'admire les robots qui', 'danser', 'dansent', 'sur la scène.', '« qui » remplace « les robots », au pluriel : ce sont eux qui dansent, pas « je », donc -ent.'),
    V('a3-inv-409', 4, T, 'Ton amie et toi', 'programmer', 'programmez', 'le robot pour qu\'il danse.', 'Piège : « ton amie et toi », c\'est « vous ». Le verbe se termine donc par -ez, et non -ent : vous programmez.'),
    V('a3-inv-410', 4, T, 'Mon frère et moi', 'souder', 'soudons', 'les fils du circuit électrique.', 'Piège : « mon frère et moi », c\'est « nous ». Le verbe se termine donc par -ons, et non -ent : nous soudons.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, nom, adjectif ou verbe
    C('a4-inv-101', 1, T, 'Les', 'satellite', 'satellites', 'de télévision envoient des images dans nos maisons.', 'Le petit mot « les » commande la chaîne : « satellite » prend un s, et le verbe prend -ent.', ['satellite', 'satellitent', 'satellitex']),
    C('a4-inv-102', 1, T, 'Ces vélos', 'pliant', 'pliants', 'tiennent dans un placard.', 'L\'adjectif parle de « ces vélos » (masculin pluriel) : on ajoute un s, « pliants ».', ['pliant', 'pliante', 'pliantes']),
    C('a4-inv-103', 1, T, 'Les imprimantes 3D', 'chauffer', 'chauffent', 'le plastique avant de le déposer.', 'Le sujet « les imprimantes » est au pluriel, on peut dire « elles » : le verbe prend -ent.', ['chauffe', 'chauffes', 'chauffer']),
    C('a4-inv-104', 1, T, 'L\'infirmière', 'prendre', 'prend', 'la température avec un thermomètre.', 'Le sujet « l\'infirmière » est au singulier, on peut dire « elle » : elle prend, avec un d.', ['prends', 'prennent', 'prendre']),
    C('a4-inv-105', 1, T, 'Mes', 'pile', 'piles', 'rechargeables sont vides.', 'Le petit mot « mes » annonce plusieurs piles : le nom et l\'adjectif prennent un s.', ['pile', 'pilent', 'pilles']),
    C('a4-inv-106', 1, T, 'La chimiste mélange deux liquides', 'transparent', 'transparents', 'dans un bocal.', 'L\'adjectif parle de « deux liquides » (masculin pluriel) : on ajoute un s.', ['transparent', 'transparente', 'transparentes']),
    C('a4-inv-107', 1, T, 'Tu', 'finir', 'finis', 'ta maquette de moulin.', 'Avec le sujet « tu », le verbe finir prend un s au présent : tu finis.', ['finit', 'finissent', 'finir']),
    C('a4-inv-108', 1, T, 'Les', 'tableau', 'tableaux', 'interactifs aident les élèves.', 'Après « les », le nom est au pluriel : « tableau » finit par -eau, il prend un x.', ['tableaus', 'tableau', 'tableauxs']),
    C('a4-inv-109', 1, T, 'Une', 'nouveau', 'nouvelle', 'fusée décolle de Kourou, en Guyane.', 'L\'adjectif parle de « une fusée » (féminin singulier) : « nouveau » devient « nouvelle ».', ['nouveau', 'nouveaux', 'nouvelles']),
    C('a4-inv-110', 1, T, 'Les éoliennes', 'transformer', 'transforment', 'la force du vent en électricité.', 'Le sujet « les éoliennes » est au pluriel, on peut dire « elles » : le verbe prend -ent.', ['transforme', 'transformes', 'transformer']),

    // Palier 2 : saisie, groupes nominaux complets
    C('a4-inv-201', 2, T, 'Le laboratoire possède des microscopes', 'puissant', 'puissants', '.', 'Dans « des microscopes puissants », tout est au masculin pluriel : l\'adjectif prend un s.'),
    C('a4-inv-202', 2, T, 'Dans ce laboratoire, des', 'chercheuse', 'chercheuses', 'attentives étudient les virus.', 'Le petit mot « des » commande : « chercheuse » prend un s, comme l\'adjectif « attentives ».'),
    C('a4-inv-203', 2, T, 'Ce musée expose de très', 'ancien', 'anciennes', 'machines à vapeur.', 'L\'adjectif parle de « machines » (féminin pluriel) : « ancien » double son n, « anciennes ».'),
    C('a4-inv-204', 2, T, 'Elle porte des gants', 'épais', 'épais', 'pour souder.', 'L\'adjectif parle de « des gants » (masculin pluriel), mais « épais » finit déjà par un s : il ne change pas.'),
    C('a4-inv-205', 2, T, 'Les', 'appareil', 'appareils', 'électriques consomment de l\'énergie.', 'Le petit mot « les » commande la chaîne : « appareil » prend un s, comme « électriques ».'),
    C('a4-inv-206', 2, T, 'Mon grand-père garde des', 'scie', 'scies', 'anciennes dans son atelier.', 'Le petit mot « des » annonce le pluriel : « scie » prend un s, comme l\'adjectif « anciennes ».'),
    C('a4-inv-207', 2, T, 'Ce stylo à bille écrit avec une encre', 'bleu', 'bleue', '.', 'L\'adjectif parle de « une encre » (féminin singulier) : on ajoute un e, « bleue ».'),
    C('a4-inv-208', 2, T, 'Les petites', 'voiture', 'voitures', 'électriques roulent sans bruit.', 'Le petit mot « les » commande toute la chaîne : « voiture » prend un s, comme « petites ».'),
    C('a4-inv-209', 2, T, 'Les', 'vaccin', 'vaccins', 'modernes protègent contre de nombreuses maladies.', 'Le petit mot « les » annonce le pluriel : « vaccin » prend un s, comme l\'adjectif « modernes ».'),
    C('a4-inv-210', 2, T, 'La pharmacienne range des boîtes', 'blanc', 'blanches', 'sur l\'étagère.', 'L\'adjectif parle de « des boîtes » (féminin pluriel) : « blanc » devient « blanches ».'),

    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-inv-301', 3, T, 'Les membres du Gun-Club', 'construire', 'construisent', 'un canon géant.', 'Qui construit ? « les membres », au pluriel : le verbe prend -ent, ils construisent.'),
    C('a4-inv-302', 3, T, 'Le groupe des jeunes inventeurs', 'présenter', 'présente', 'son robot au jury.', 'Le chef du sujet est « le groupe », au singulier : le verbe se termine par un e, il présente.'),
    C('a4-inv-303', 3, T, 'Les lampes du Nautilus', 'éclairer', 'éclairent', 'la mer pendant la nuit.', 'Qui éclaire ? « les lampes », et non le Nautilus : sujet au pluriel, donc -ent.'),
    C('a4-inv-304', 3, T, 'La batterie de ces téléphones', 'durer', 'dure', 'plus d\'une journée.', 'Qui dure ? « la batterie », au singulier, et non les téléphones : le verbe se termine par un e.'),
    C('a4-inv-305', 3, T, 'Les dessins de Léonard de Vinci', 'étonner', 'étonnent', 'encore les ingénieurs.', 'Qui étonne ? « les dessins », au pluriel : le verbe prend -ent, ils étonnent.'),
    C('a4-inv-306', 3, T, 'Le moteur de ces vieilles voitures', 'faire', 'fait', 'beaucoup de bruit.', 'Qui fait du bruit ? « le moteur », au singulier : il fait, sans -ent.'),
    C('a4-inv-307', 3, T, 'L\'équipe des chercheuses', 'étudier', 'étudie', 'une nouvelle source d\'énergie.', 'Le chef du sujet est « l\'équipe », au singulier : le verbe se termine par un e, elle étudie.'),
    C('a4-inv-308', 3, T, 'Les aiguilles de l\'horloge', 'avancer', 'avancent', 'sans bruit.', 'Qui avance ? « les aiguilles », au pluriel, et non l\'horloge : le verbe prend -ent.'),
    C('a4-inv-309', 3, T, 'Les ordinateurs de la bibliothèque', 'démarrer', 'démarrent', 'en quelques secondes.', 'Qui démarre ? « les ordinateurs », au pluriel : le verbe prend -ent, ils démarrent.'),
    C('a4-inv-310', 3, T, 'La force des aimants', 'attirer', 'attire', 'les trombones.', 'Qui attire ? « la force », au singulier, et non les aimants : le verbe se termine par un e.'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-inv-401', 4, T, 'Au fond du laboratoire', 'ronronner', 'ronronnent', 'deux grosses machines.', 'Le sujet est après le verbe : qui ronronne ? « deux grosses machines », au pluriel, donc -ent.'),
    C('a4-inv-402', 4, T, 'Chaque ampoule de la guirlande', 'briller', 'brille', 'd\'une couleur différente.', 'Le sujet commence par « chaque » : il est au singulier, donc le verbe se termine par un e.'),
    C('a4-inv-403', 4, T, 'Sur la maquette, l\'ampoule et le fil sont', 'vert', 'verts', '.', '« L\'ampoule » (féminin) et « le fil » (masculin) sont les chefs : l\'attribut se met au masculin pluriel, « verts ».'),
    C('a4-inv-404', 4, T, 'Les ingénieurs testent des fusées', 'léger', 'légères', 'et rapides.', 'Les deux adjectifs parlent de « des fusées » (féminin pluriel) : « léger » devient « légères ».'),
    C('a4-inv-405', 4, T, 'Les robots que fabrique mon frère', 'marcher', 'marchent', 'sans fil.', 'Ce n\'est pas « mon frère » qui marche, ce sont « les robots » : sujet au pluriel, donc -ent.'),
    C('a4-inv-406', 4, T, 'Sur l\'établi', 'attendre', 'attendent', 'des boulons et des vis.', 'Le sujet est après le verbe : qui attend ? « des boulons et des vis », au pluriel, donc -ent.'),
    C('a4-inv-407', 4, T, 'Aucune', 'erreur', 'erreur', 'ne bloque le programme.', 'Le petit mot « aucune » veut dire « pas une seule » : le nom reste au singulier, comme le verbe.'),
    C('a4-inv-408', 4, T, 'Ma tante répare un', 'vieux', 'vieil', 'appareil photo.', 'Piège : « appareil » est masculin, mais il commence par une voyelle. Devant lui, « vieux » devient « vieil » : un vieil appareil.'),
    C('a4-inv-409', 4, T, 'Les panneaux qui couvrent le toit de l\'école', 'produire', 'produisent', 'de l\'électricité.', 'Qui produit ? « les panneaux », au pluriel, et non le toit ou l\'école : le verbe prend -ent.'),
    C('a4-inv-410', 4, T, 'Ces piles, nous les', 'recharger', 'rechargeons', 'chaque soir.', '« les » n\'est pas le sujet : le sujet est « nous », donc la terminaison -ons : nous rechargeons.')
  ]);
})();
