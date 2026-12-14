/** Thème espace : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'espace';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels en s, -eau, -eu, -al, et deux singuliers
    P('a1-esp-101', 1, T, 'Des milliers de', 'satellite', 'satellites', 'tournent en ce moment autour de la Terre.', 'Les mots « des milliers de » annoncent le pluriel : on ajoute un s à « satellite ».', ['satellite', 'satellitent', 'satellitex']),
    P('a1-esp-102', 1, T, 'Mon oncle installe deux', 'télescope', 'télescopes', 'dans le jardin pour la nuit des étoiles.', 'Le petit mot « deux » annonce plusieurs télescopes : le nom prend un s.', ['télescope', 'télescopex', 'télescopent']),
    P('a1-esp-103', 1, T, 'Sur l\'écran, on voit deux', 'vaisseau', 'vaisseaux', 's\'approcher de la station.', '« Deux » annonce le pluriel, et les noms en -eau prennent un x : un vaisseau, des vaisseaux.', ['vaisseau', 'vaisseaus', 'vaisseaues']),
    P('a1-esp-104', 1, T, 'Pendant la classe découverte, nous inventons des', 'jeu', 'jeux', 'sur le thème des planètes.', 'Après « des », le nom est au pluriel, et les noms en -eu prennent un x : un jeu, des jeux.', ['jeu', 'jeus', 'jeues']),
    P('a1-esp-105', 1, T, 'Au centre spatial, les ingénieurs envoient des', 'signal', 'signaux', 'vers la sonde lointaine.', 'Après « des », le nom est au pluriel, et les noms en -al deviennent -aux : un signal, des signaux.', ['signal', 'signals', 'signales']),
    P('a1-esp-106', 1, T, 'Les', 'journal', 'journaux', 'du matin parlent du lancement de la fusée.', 'Après « les », le nom est au pluriel : « journal » finit par -al, il devient « journaux ».', ['journal', 'journals', 'journales']),
    P('a1-esp-107', 1, T, 'Ce soir, on aperçoit une', 'comète', 'comète', 'au-dessus de l\'horizon.', 'Le petit mot « une » annonce une seule comète : le nom reste au singulier, sans s.', ['comètes', 'comètex', 'comètent']),
    P('a1-esp-108', 1, T, 'Chaque', 'planète', 'planète', 'du système solaire tourne autour du Soleil.', 'Après « chaque », on parle des planètes une par une : le nom reste au singulier, sans s.', ['planètes', 'planètex', 'planètent']),
    P('a1-esp-109', 1, T, 'Avec mes jumelles, je compte les', 'cratère', 'cratères', 'de la Lune.', 'Le petit mot « les » montre qu\'il y a plusieurs cratères : on ajoute un s au nom.', ['cratère', 'cratèrex', 'cratèrent']),
    P('a1-esp-110', 1, T, 'Ces', 'fusée', 'fusées', 'sont plus hautes qu\'un immeuble.', 'Le petit mot « ces » annonce plusieurs fusées : le nom prend un s, des fusées.', ['fusée', 'fuséex', 'fuséent']),

    // Palier 2 : saisie, s régulier et x des noms en -eau, -eu, -au
    P('a1-esp-201', 2, T, 'Les astronautes portent des', 'casque', 'casques', 'très solides pendant les sorties.', 'Après « des », le nom est au pluriel : on ajoute un s à « casque ».'),
    P('a1-esp-202', 2, T, 'Ma maquette du robot lunaire roule sur quatre', 'pneu', 'pneus', 'en caoutchouc.', '« Quatre » annonce le pluriel. « Pneu » est une exception des noms en -eu : il prend un s.'),
    P('a1-esp-203', 2, T, 'La station spatiale reçoit son énergie de grands', 'panneau', 'panneaux', 'solaires.', 'Les mots « de grands » annoncent le pluriel, et les noms en -eau prennent un x : des panneaux.'),
    P('a1-esp-204', 2, T, 'En apesanteur, les', 'cheveu', 'cheveux', 'longs de la spationaute flottent autour de sa tête.', 'Après « les », le nom est au pluriel, et les noms en -eu prennent un x : des cheveux.'),
    P('a1-esp-205', 2, T, 'Dans la fusée, de gros', 'tuyau', 'tuyaux', 'amènent le carburant jusqu\'aux moteurs.', 'Les mots « de gros » annoncent le pluriel, et les noms en -au prennent un x : des tuyaux.'),
    P('a1-esp-206', 2, T, 'Le soir, nous ouvrons les', 'rideau', 'rideaux', 'pour regarder la pleine Lune.', 'Après « les », le nom est au pluriel, et les noms en -eau prennent un x : des rideaux.'),
    P('a1-esp-207', 2, T, 'Ma sœur colle des', 'étoile', 'étoiles', 'phosphorescentes au plafond de sa chambre.', 'Après « des », le nom est au pluriel : on ajoute un s à « étoile ».'),
    P('a1-esp-208', 2, T, 'Au décollage, les', 'feu', 'feux', 'des moteurs illuminent la base de lancement.', 'Après « les », le nom est au pluriel, et les noms en -eu prennent un x : un feu, des feux.'),
    P('a1-esp-209', 2, T, 'Nous dessinons des', 'anneau', 'anneaux', 'autour de la planète Saturne.', 'Après « des », le nom est au pluriel, et les noms en -eau prennent un x : des anneaux.'),
    P('a1-esp-210', 2, T, 'Mes', 'carnet', 'carnets', 'd\'observation contiennent des dessins de la Lune.', 'Le petit mot « mes » annonce plusieurs carnets : on ajoute un s au nom.'),

    // Palier 3 : saisie, -al, -ail, -ou, noms terminés par s, x ou z
    P('a1-esp-301', 3, T, 'Les premiers', 'animal', 'animaux', 'envoyés dans l\'espace étaient des mouches.', 'Les mots « les premiers » annoncent le pluriel : « animal » finit par -al, il devient « animaux ».'),
    P('a1-esp-302', 3, T, 'Chaque été, plusieurs', 'festival', 'festivals', 'd\'astronomie accueillent le public la nuit.', '« Plusieurs » annonce le pluriel. « Festival » est une exception des noms en -al : il prend un s.'),
    P('a1-esp-303', 3, T, 'Sur la base de lancement, d\'importants', 'travail', 'travaux', 'préparent l\'arrivée de la nouvelle fusée.', 'Les mots « d\'importants » annoncent le pluriel, et « travail » fait partie des noms en -ail qui font -aux.'),
    P('a1-esp-304', 3, T, 'Dans cette église, les', 'vitrail', 'vitraux', 'montrent le Soleil, la Lune et les étoiles.', 'Après « les », le nom est au pluriel, et « vitrail » fait partie des noms en -ail qui font -aux.'),
    P('a1-esp-305', 3, T, 'L\'astronaute vérifie les', 'détail', 'détails', 'de sa combinaison avant de sortir.', 'Après « les », le nom est au pluriel. « Détail » fait comme la plupart des noms en -ail : il prend un s.'),
    P('a1-esp-306', 3, T, 'La fusée avance lentement sur des', 'rail', 'rails', 'jusqu\'à son pas de tir.', 'Après « des », le nom est au pluriel. « Rail » fait comme la plupart des noms en -ail : il prend un s.'),
    P('a1-esp-307', 3, T, 'L\'astronaute ramasse des', 'caillou', 'cailloux', 'lunaires et les range dans une boîte.', '« Des » annonce le pluriel, et « caillou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-esp-308', 3, T, 'Les', 'trou', 'trous', 'noirs attirent la lumière qui passe trop près d\'eux.', 'Après « les », le nom est au pluriel. « Trou » n\'est pas l\'un des sept noms en -ou avec x : il prend un s.'),
    P('a1-esp-309', 3, T, 'En apesanteur, l\'astronaute ramène ses', 'genou', 'genoux', 'contre sa poitrine pour faire une roulade.', '« Ses » annonce le pluriel, et « genou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-esp-310', 3, T, 'Notre club d\'astronomie remporte deux', 'prix', 'prix', 'au concours de fusées à eau.', '« Deux » annonce le pluriel, mais « prix » finit déjà par un x : il ne change pas.'),

    // Palier 4 : saisie, pièges
    P('a1-esp-401', 4, T, 'Mercure est l\'une des', 'planète', 'planètes', 'les plus chaudes du système solaire.', '« Une » fait penser au singulier, mais « l\'une des » veut dire « une parmi plusieurs planètes » : le nom prend un s.'),
    P('a1-esp-402', 4, T, 'Après l\'averse, au-dessus de la base de lancement, deux', 'arc-en-ciel', 'arcs-en-ciel', 'se dessinent.', '« Deux » annonce le pluriel, mais dans « arc-en-ciel », seul « arc » prend un s : il y a plusieurs arcs et un seul ciel.'),
    P('a1-esp-403', 4, T, 'Les très vieux', 'télescope', 'télescopes', 'du musée fonctionnent encore.', 'Le petit mot « les » est un peu loin, mais il commande toujours : le nom prend un s, des télescopes.'),
    P('a1-esp-404', 4, T, 'Pendant une éclipse, il faut protéger ses', 'œil', 'yeux', 'avec des lunettes spéciales.', '« Ses » annonce le pluriel, et « œil » change complètement : un œil, des yeux.'),
    P('a1-esp-405', 4, T, 'Avant le départ, chaque', 'astronaute', 'astronaute', 'reçoit une combinaison à sa taille.', 'Après « chaque », on parle des astronautes un par un : le nom reste au singulier, sans s.'),
    P('a1-esp-406', 4, T, 'Aucun', 'nuage', 'nuage', 'ne cache les étoiles cette nuit.', 'Après « aucun », on ne parle pas de plusieurs nuages : le nom reste au singulier, sans s.'),
    P('a1-esp-407', 4, T, 'Vues de l\'espace, les villes illuminées ressemblent à de scintillants', 'bijou', 'bijoux', 'posés sur la Terre.', '« De » remplace « des » devant un adjectif, mais annonce bien un pluriel, et « bijou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-esp-408', 4, T, 'Les plus grands', 'observatoire', 'observatoires', 'du monde se trouvent souvent en haut des montagnes.', 'Le petit mot « les », placé avant « plus grands », commande le nom : on ajoute un s.'),
    P('a1-esp-409', 4, T, 'Des milliards de minuscules', 'morceau', 'morceaux', 'de glace forment les anneaux de Saturne.', '« Des milliards de » annonce le pluriel, et les noms en -eau prennent un x : des morceaux.'),
    P('a1-esp-410', 4, T, 'Combien de', 'planète', 'planètes', 'vois-tu ce soir dans le ciel ?', 'Les mots « combien de » annoncent qu\'on compte plusieurs planètes : le nom prend un s.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les quatre formes de l'adjectif
    A('a2-esp-101', 1, T, 'Mercure est une', 'petit', 'petite', 'planète proche du Soleil.', 'L\'adjectif parle de « une planète » (féminin singulier) : on ajoute un e, petite.', ['petit', 'petits', 'petites']),
    A('a2-esp-102', 1, T, 'Jupiter possède une tache', 'géant', 'géante', 'où souffle une tempête.', 'L\'adjectif parle de « une tache » (féminin singulier) : on ajoute un e, géante.', ['géant', 'géants', 'géantes']),
    A('a2-esp-103', 1, T, 'Sur la Lune, on voit des cratères', 'profond', 'profonds', 'creusés par des météorites.', 'L\'adjectif parle de « des cratères » (masculin pluriel) : on ajoute un s, profonds.', ['profond', 'profonde', 'profondes']),
    A('a2-esp-104', 1, T, 'Ce soir, des étoiles', 'brillant', 'brillantes', 'parsèment le ciel.', 'L\'adjectif parle de « des étoiles » (féminin pluriel) : on ajoute e et s, brillantes.', ['brillant', 'brillante', 'brillants']),
    A('a2-esp-105', 1, T, 'Pluton est un monde', 'froid', 'froid', 'situé très loin du Soleil.', 'L\'adjectif parle de « un monde » (masculin singulier) : il ne prend ni e ni s.', ['froide', 'froids', 'froides']),
    A('a2-esp-106', 1, T, 'La sonde Voyager file vers une région', 'lointain', 'lointaine', 'de l\'espace.', 'L\'adjectif parle de « une région » (féminin singulier) : on ajoute un e, lointaine.', ['lointain', 'lointains', 'lointaines']),
    A('a2-esp-107', 1, T, 'Les télescopes', 'puissant', 'puissants', 'montrent des galaxies très éloignées.', 'L\'adjectif parle de « les télescopes » (masculin pluriel) : on ajoute un s, puissants.', ['puissant', 'puissante', 'puissantes']),
    A('a2-esp-108', 1, T, 'Loin du Soleil, Uranus et Neptune sont des planètes', 'glacé', 'glacées', '.', 'L\'adjectif parle de « des planètes » (féminin pluriel) : on ajoute e et s, glacées.', ['glacé', 'glacée', 'glacés']),
    A('a2-esp-109', 1, T, 'Les hublots', 'rond', 'ronds', 'de la station donnent sur la Terre.', 'L\'adjectif parle de « les hublots » (masculin pluriel) : on ajoute un s, ronds.', ['rond', 'ronde', 'rondes']),
    A('a2-esp-110', 1, T, 'Au planétarium, un', 'grand', 'grand', 'dôme montre le ciel étoilé.', 'L\'adjectif parle de « un dôme » (masculin singulier) : il ne prend ni e ni s.', ['grande', 'grands', 'grandes']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-esp-201', 2, T, 'La comète laisse derrière elle une traînée', 'clair', 'claire', 'de poussière.', 'L\'adjectif parle de « une traînée » (féminin singulier) : on ajoute un e, claire.'),
    A('a2-esp-202', 2, T, 'Dans le désert, les nuits', 'noir', 'noires', 'permettent de voir la Voie lactée.', 'L\'adjectif parle de « les nuits » (féminin pluriel) : on ajoute e et s, noires.'),
    A('a2-esp-203', 2, T, 'L\'astronaute mange une purée', 'chaud', 'chaude', 'dans un sachet.', 'L\'adjectif parle de « une purée » (féminin singulier) : on ajoute un e, chaude.'),
    A('a2-esp-204', 2, T, 'Mars possède des volcans', 'immense', 'immenses', 'bien plus hauts que nos montagnes.', 'L\'adjectif parle de « des volcans » (masculin pluriel) : on ajoute un s, immenses.'),
    A('a2-esp-205', 2, T, 'Vue de l\'espace, la Terre ressemble à une bille', 'bleu', 'bleue', '.', 'L\'adjectif parle de « une bille » (féminin singulier) : on ajoute un e, bleue.'),
    A('a2-esp-206', 2, T, 'Les astronautes s\'entraînent dans une piscine', 'profond', 'profonde', 'pour imiter l\'apesanteur.', 'L\'adjectif parle de « une piscine » (féminin singulier) : on ajoute un e, profonde.'),
    A('a2-esp-207', 2, T, 'Ma tante m\'offre une', 'joli', 'jolie', 'édition du Petit Prince pour mon anniversaire.', 'L\'adjectif, placé devant, parle de « une édition » (féminin singulier) : on ajoute un e, jolie.'),
    A('a2-esp-208', 2, T, 'Chaque été, des étoiles', 'filant', 'filantes', 'traversent le ciel du mois d\'août.', 'L\'adjectif parle de « des étoiles » (féminin pluriel) : on ajoute e et s, filantes.'),
    A('a2-esp-209', 2, T, 'Des rochers', 'pointu', 'pointus', 'entourent le robot sur le sol martien.', 'L\'adjectif parle de « des rochers » (masculin pluriel) : on ajoute un s, pointus.'),
    A('a2-esp-210', 2, T, 'La fusée emporte un satellite', 'lourd', 'lourd', 'vers son orbite.', 'L\'adjectif parle de « un satellite » (masculin singulier) : il ne prend ni e ni s.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-esp-301', 3, T, 'Une spationaute', 'heureux', 'heureuse', 'salue les élèves depuis la station.', 'L\'adjectif parle de « une spationaute » (féminin singulier) : heureux devient heureuse.'),
    A('a2-esp-302', 3, T, 'L\'agence spatiale prépare une fusée', 'neuf', 'neuve', 'pour la prochaine mission.', 'L\'adjectif parle de « une fusée » (féminin singulier) : neuf devient neuve, le f se change en v.'),
    A('a2-esp-303', 3, T, 'Les ingénieurs fabriquent des pièces', 'léger', 'légères', 'pour que la fusée pèse moins lourd.', 'L\'adjectif parle de « des pièces » (féminin pluriel) : léger devient légère, puis prend un s.'),
    A('a2-esp-304', 3, T, 'Les voyages', 'spatial', 'spatiaux', 'demandent des années de préparation.', 'L\'adjectif parle de « les voyages » (masculin pluriel) : spatial finit par -al, il devient spatiaux.'),
    A('a2-esp-305', 3, T, 'Les', 'ancien', 'anciennes', 'cartes du ciel montrent des constellations tracées à la main.', 'L\'adjectif parle de « les cartes » (féminin pluriel) : on double le n, ancienne, puis on ajoute un s.'),
    A('a2-esp-306', 3, T, 'L\'équipage forme une', 'bon', 'bonne', 'équipe, toujours prête à s\'entraider.', 'L\'adjectif parle de « une équipe » (féminin singulier) : on double le n et on ajoute un e, bonne.'),
    A('a2-esp-307', 3, T, 'La sonde envoie une carte', 'complet', 'complète', 'de la surface de Mars.', 'L\'adjectif parle de « une carte » (féminin singulier) : complet devient complète, avec un accent.'),
    A('a2-esp-308', 3, T, 'Les astronautes portent des combinaisons', 'blanc', 'blanches', 'pour renvoyer la lumière du Soleil.', 'L\'adjectif parle de « des combinaisons » (féminin pluriel) : blanc devient blanche, puis prend un s.'),
    A('a2-esp-309', 3, T, 'Au planétarium, une musique', 'doux', 'douce', 'accompagne le voyage vers les étoiles.', 'L\'adjectif parle de « une musique » (féminin singulier) : doux devient douce.'),
    A('a2-esp-310', 3, T, 'Les comètes traînent de', 'long', 'longues', 'queues de gaz et de poussière.', 'L\'adjectif parle de « queues » (féminin pluriel) : long devient longue, puis prend un s.'),

    // Palier 4 : saisie, pièges
    A('a2-esp-401', 4, T, 'Depuis la Lune, la Terre semble', 'petit', 'petite', 'comme une bille.', 'Après « semble », l\'adjectif parle de « la Terre » (féminin singulier) : on ajoute un e, petite.'),
    A('a2-esp-402', 4, T, 'Prises de trop loin, les photos de la planète restent', 'flou', 'floues', '.', 'Ce sont « les photos » qui restent floues, pas « la planète » : l\'adjectif va au féminin pluriel, floues.'),
    A('a2-esp-403', 4, T, 'La nuit, la surface de Mars devient très', 'froid', 'froide', '.', 'Après « devient », l\'adjectif parle de « la surface » (féminin singulier) : on ajoute un e, froide.'),
    A('a2-esp-404', 4, T, 'Ces planètes, que l\'on voit à l\'œil nu, sont', 'lumineux', 'lumineuses', '.', 'L\'adjectif est loin, mais il parle de « ces planètes » (féminin pluriel) : lumineux devient lumineuses.'),
    A('a2-esp-405', 4, T, 'En Norvège, nous admirons de', 'beau', 'belles', 'aurores dans le ciel.', 'L\'adjectif, placé devant, parle de « aurores » (féminin pluriel) : beau devient belle, puis prend un s.'),
    A('a2-esp-406', 4, T, 'Mon grand-père garde une', 'vieux', 'vieille', 'lunette pour observer la Lune.', 'L\'adjectif, placé devant, parle de « une lunette » (féminin singulier) : vieux devient vieille.'),
    A('a2-esp-407', 4, T, 'La Lune et le Soleil paraissent', 'rond', 'ronds', 'dans le ciel.', 'L\'adjectif parle d\'un nom féminin et d\'un nom masculin ensemble : il se met au masculin pluriel, ronds.'),
    A('a2-esp-408', 4, T, 'La montre et le carnet de l\'astronaute sont', 'neuf', 'neufs', 'pour la mission.', 'Les chefs sont « la montre » (féminin) et « le carnet » (masculin) : l\'attribut après « sont » va au masculin pluriel.'),
    A('a2-esp-409', 4, T, 'Les nuits d\'été sont', 'doux', 'douces', 'pour observer les étoiles.', 'Après « sont », l\'adjectif parle de « les nuits » (féminin pluriel) : doux devient douce, puis prend un s.'),
    A('a2-esp-410', 4, T, 'Dans le ciel d\'hiver, Bételgeuse et Aldébaran brillent comme deux points', 'orange', 'orange', '.', '« Orange » est d\'abord le nom d\'un fruit : cet adjectif de couleur reste invariable, deux points orange.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-esp-101', 1, T, 'Les astronautes', 'flotter', 'flottent', 'dans la station.', '« Les astronautes » est au pluriel : le verbe prend -ent, ils flottent.', ['flotte', 'flottes', 'flotter']),
    V('a3-esp-102', 1, T, 'La fusée', 'décoller', 'décolle', 'dans un nuage de fumée.', '« La fusée » est au singulier, on peut dire « elle » : le verbe finit par -e, elle décolle.', ['décolles', 'décollent', 'décoller']),
    V('a3-esp-103', 1, T, 'Tu', 'regarder', 'regardes', 'la Lune avec tes jumelles.', 'Le sujet est « tu » : le verbe prend un s à la fin, qu\'on n\'entend pas : tu regardes.', ['regarde', 'regardent', 'regarder']),
    V('a3-esp-104', 1, T, 'Nous', 'observer', 'observons', 'Jupiter depuis le balcon.', 'Le sujet est « nous » : le verbe se termine par -ons, nous observons.', ['observe', 'observent', 'observer']),
    V('a3-esp-105', 1, T, 'Je', 'dessiner', 'dessine', 'les phases de la Lune dans mon cahier.', 'Le sujet est « je » : le verbe en -er se termine par -e, je dessine.', ['dessines', 'dessinent', 'dessiner']),
    V('a3-esp-106', 1, T, 'Les comètes', 'briller', 'brillent', 'près du Soleil.', '« Les comètes » est au pluriel, on peut dire « elles » : le verbe prend -ent, elles brillent.', ['brille', 'brilles', 'briller']),
    V('a3-esp-107', 1, T, 'Vous', 'préparer', 'préparez', 'une fusée à eau pour la fête de l\'école.', 'Le sujet est « vous » : le verbe se termine par -ez, vous préparez.', ['prépare', 'préparent', 'préparer']),
    V('a3-esp-108', 1, T, 'Depuis l\'école primaire, elle', 'rêver', 'rêve', 'de devenir astronaute.', 'Le sujet est « elle », une seule personne : le verbe finit par -e, elle rêve.', ['rêves', 'rêvent', 'rêver']),
    V('a3-esp-109', 1, T, 'Les satellites', 'photographier', 'photographient', 'les nuages au-dessus des océans.', '« Les satellites » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils photographient.', ['photographie', 'photographies', 'photographier']),
    V('a3-esp-110', 1, T, 'On', 'compter', 'compte', 'les secondes avant le décollage.', 'Le sujet « on » se conjugue comme « il » : le verbe finit par -e, on compte.', ['comptes', 'comptent', 'compter']),

    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-esp-201', 2, T, 'Je', 'chercher', 'cherche', 'l\'étoile Polaire au-dessus de l\'horizon.', 'Le sujet est « je » : le verbe en -er se termine par -e, je cherche.'),
    V('a3-esp-202', 2, T, 'Tu', 'pointer', 'pointes', 'ta lunette vers la planète Saturne.', 'Le sujet est « tu » : le verbe en -er prend un s à la fin, tu pointes ta lunette.'),
    V('a3-esp-203', 2, T, 'Il', 'enfiler', 'enfile', 'sa combinaison avant la sortie.', 'Le sujet est « il », une seule personne : le verbe en -er finit par -e, il enfile.'),
    V('a3-esp-204', 2, T, 'Nous', 'visiter', 'visitons', 'la Cité de l\'espace, à Toulouse.', 'Le sujet est « nous » : le verbe se termine par -ons, nous visitons.'),
    V('a3-esp-205', 2, T, 'Vous', 'lancer', 'lancez', 'vos fusées à eau dans la cour.', 'Le sujet est « vous » : le verbe se termine par -ez, vous lancez.'),
    V('a3-esp-206', 2, T, 'Vénus et la Terre sont voisines ; elles', 'tourner', 'tournent', 'autour du Soleil.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles tournent.'),
    V('a3-esp-207', 2, T, 'L\'astronaute', 'manger', 'mange', 'des fraises séchées pendant le repas.', '« L\'astronaute » est au singulier, on peut dire « il » ou « elle » : le verbe finit par -e.'),
    V('a3-esp-208', 2, T, 'Les ingénieurs', 'contrôler', 'contrôlent', 'chaque étape du vol.', '« Les ingénieurs » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils contrôlent.'),
    V('a3-esp-209', 2, T, 'L\'été, on', 'aimer', 'aime', 'dormir sous la tente pour voir les étoiles.', 'Le sujet « on » se conjugue comme « il » : le verbe en -er finit par -e, on aime.'),
    V('a3-esp-210', 2, T, 'Mes parents adorent le ciel : ils', 'installer', 'installent', 'le télescope dans le jardin.', 'Le sujet est « ils », au pluriel : le verbe prend -ent, ils installent.'),

    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-esp-301', 3, T, 'Les fusées Ariane', 'partir', 'partent', 'de Guyane.', '« Les fusées Ariane » est au pluriel, on peut dire « elles » : elles partent, avec -ent.'),
    V('a3-esp-302', 3, T, 'Par temps clair, nous', 'voir', 'voyons', 'la Voie lactée.', 'Le sujet est « nous » : le verbe voir devient « voyons », avec un y et la fin -ons.'),
    V('a3-esp-303', 3, T, 'Tu', 'pouvoir', 'peux', 'suivre la station spatiale à l\'œil nu.', 'Le sujet est « tu » : le verbe pouvoir s\'écrit « peux », avec un x à la fin.'),
    V('a3-esp-304', 3, T, 'Les astronautes', 'dormir', 'dorment', 'dans des sacs accrochés au mur.', '« Les astronautes » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils dorment.'),
    V('a3-esp-305', 3, T, 'Je', 'lire', 'lis', 'Micromégas, un conte sur un géant de Sirius.', 'Le sujet est « je » : le verbe lire se termine par un s, je lis.'),
    V('a3-esp-306', 3, T, 'Vous', 'faire', 'faites', 'une maquette du système solaire.', 'Le sujet est « vous » : le verbe faire est spécial, on écrit « vous faites », sans -ez.'),
    V('a3-esp-307', 3, T, 'Elle', 'écrire', 'écrit', 'le journal de bord de la mission.', 'Le sujet est « elle », une seule personne : le verbe écrire se termine par un t, elle écrit.'),
    V('a3-esp-308', 3, T, 'Chaque été, mes cousins', 'aller', 'vont', 'à l\'observatoire du pic du Midi.', '« Mes cousins » est au pluriel, on peut dire « ils » : le verbe aller devient « vont », ils vont.'),
    V('a3-esp-309', 3, T, 'Dans la station, les jeunes plantes', 'grandir', 'grandissent', 'sous une lumière rose.', '« Les jeunes plantes » est au pluriel : le verbe grandir devient « grandissent », elles grandissent.'),
    V('a3-esp-310', 3, T, 'Ce soir, je', 'mettre', 'mets', 'mon bonnet pour observer les étoiles.', 'Le sujet est « je » : le verbe mettre se termine par un s, je mets.'),

    // Palier 4 : saisie, pièges
    V('a3-esp-401', 4, T, 'Au-dessus de la Norvège', 'danser', 'dansent', 'des aurores magnifiques.', 'Le sujet est placé après le verbe : ce sont « des aurores » qui dansent, au pluriel, donc -ent.'),
    V('a3-esp-402', 4, T, 'Sur la base de Kourou', 'attendre', 'attendent', 'deux fusées prêtes à partir.', 'Qui est-ce qui attend ? « Deux fusées », placées après le verbe : pluriel, donc elles attendent.'),
    V('a3-esp-403', 4, T, 'Les anneaux de la planète Saturne', 'refléter', 'reflètent', 'la lumière du Soleil.', 'Ce sont « les anneaux » qui reflètent, pas « la planète » : pluriel, donc -ent, et l\'accent devient grave.'),
    V('a3-esp-404', 4, T, 'La sonde, après des années de voyage,', 'arriver', 'arrive', 'enfin près de Jupiter.', 'Le sujet « la sonde » est loin du verbe, mais c\'est lui qui commande : singulier, elle arrive.'),
    V('a3-esp-405', 4, T, 'Depuis la station, les astronautes nous', 'envoyer', 'envoient', 'des photos de la Terre.', '« Nous » n\'est pas le sujet : ce sont « les astronautes » qui envoient, au pluriel, donc -ent.'),
    V('a3-esp-406', 4, T, 'J\'adore les étoiles filantes : je les', 'guetter', 'guette', 'chaque nuit d\'août.', '« Les » est devant le verbe, mais le sujet est « je » : pas de -ent, je guette.'),
    V('a3-esp-407', 4, T, 'J\'aime les sondes qui', 'voyager', 'voyagent', 'vers les planètes lointaines.', '« Qui » remplace « les sondes », au pluriel : ce sont elles qui voyagent, donc -ent.'),
    V('a3-esp-408', 4, T, 'Dans ce jeu, c\'est toi qui', 'piloter', 'pilotes', 'la fusée jusqu\'à la Lune.', '« Qui » remplace « toi » : c\'est comme si on disait « tu pilotes », avec un s.'),
    V('a3-esp-409', 4, T, 'Ma sœur et mon frère', 'construire', 'construisent', 'une fusée en carton.', 'Deux personnes font l\'action, on peut dire « ils » : le verbe prend -ent, ils construisent.'),
    V('a3-esp-410', 4, T, 'Le chef de mission et son équipe', 'préparer', 'préparent', 'le prochain lancement.', '« Le chef de mission et son équipe » : deux sujets, on peut dire « ils », donc le verbe prend -ent.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, nom, adjectif ou verbe
    C('a4-esp-101', 1, T, 'De nombreux', 'astéroïde', 'astéroïdes', 'tournent entre Mars et Jupiter.', 'Les mots « de nombreux » annoncent le pluriel : le nom prend un s, des astéroïdes.', ['astéroïde', 'astéroïdent', 'astéroïdex']),
    C('a4-esp-102', 1, T, 'Mars a deux', 'petit', 'petites', 'lunes : Phobos et Deimos.', 'L\'adjectif parle de « deux lunes » (féminin pluriel) : on ajoute e et s, petites.', ['petit', 'petite', 'petits']),
    C('a4-esp-103', 1, T, 'Les étoiles', 'scintiller', 'scintillent', 'dans la nuit noire.', '« Les étoiles » est au pluriel, on peut dire « elles » : le verbe prend -ent, elles scintillent.', ['scintille', 'scintilles', 'scintiller']),
    C('a4-esp-104', 1, T, 'Au planétarium, des', 'tableau', 'tableaux', 'lumineux expliquent les saisons.', 'Après « des », le nom est au pluriel, et les noms en -eau prennent un x : des tableaux.', ['tableau', 'tableaus', 'tableauent']),
    C('a4-esp-105', 1, T, 'Les deux sondes Voyager', 'voyager', 'voyagent', 'encore très loin du Soleil.', '« Les deux sondes » est au pluriel, on peut dire « elles » : le verbe prend -ent, elles voyagent.', ['voyage', 'voyages', 'voyager']),
    C('a4-esp-106', 1, T, 'La Lune éclaire la plage d\'une lumière', 'argenté', 'argentée', '.', 'L\'adjectif parle de « une lumière » (féminin singulier) : on ajoute un e, argentée.', ['argenté', 'argentés', 'argentées']),
    C('a4-esp-107', 1, T, 'Ce soir, la pleine Lune', 'éclairer', 'éclaire', 'le jardin.', '« La pleine Lune » est au singulier, on peut dire « elle » : le verbe finit par -e, elle éclaire.', ['éclaires', 'éclairent', 'éclairer']),
    C('a4-esp-108', 1, T, 'Les roches de la Lune contiennent des', 'métal', 'métaux', 'comme le fer et le titane.', 'Après « des », le nom est au pluriel, et les noms en -al deviennent -aux : un métal, des métaux.', ['métal', 'métals', 'métales']),
    C('a4-esp-109', 1, T, 'Les robots', 'martien', 'martiens', 'roulent lentement sur le sable rouge.', 'L\'adjectif parle de « les robots » (masculin pluriel) : on ajoute un s, martiens.', ['martien', 'martienne', 'martiennes']),
    C('a4-esp-110', 1, T, 'Tu', 'trouver', 'trouves', 'facilement la Grande Ourse dans le ciel.', 'Le sujet est « tu » : le verbe prend un s à la fin, qu\'on n\'entend pas : tu trouves.', ['trouve', 'trouvent', 'trouver']),

    // Palier 2 : saisie, groupes du nom complets
    C('a4-esp-201', 2, T, 'Des', 'étoile', 'étoiles', 'bleues brillent dans la constellation d\'Orion.', 'Le petit mot « des » annonce le pluriel : le nom prend un s, comme l\'adjectif « bleues ».'),
    C('a4-esp-202', 2, T, 'Les grandes', 'antenne', 'antennes', 'blanches écoutent les signaux de l\'espace.', '« Les grandes » montre le pluriel : le nom prend un s, comme les adjectifs qui l\'entourent.'),
    C('a4-esp-203', 2, T, 'Des robots', 'américain', 'américains', 'explorent le sol de Mars.', 'L\'adjectif parle de « des robots » (masculin pluriel) : on ajoute un s, américains.'),
    C('a4-esp-204', 2, T, 'Les longues', 'nuit', 'nuits', 'd\'hiver sont parfaites pour observer le ciel.', '« Les longues » annonce le pluriel : le nom prend un s, des nuits.'),
    C('a4-esp-205', 2, T, 'Les sondes envoient des images', 'précis', 'précises', 'de la surface de Mars.', 'L\'adjectif parle de « des images » (féminin pluriel) : on ajoute e et s, précises.'),
    C('a4-esp-206', 2, T, 'Mes', 'premier', 'premières', 'observations de la Lune sont dans ce carnet.', 'L\'adjectif parle de « mes observations » (féminin pluriel) : premier devient première, puis prend un s.'),
    C('a4-esp-207', 2, T, 'Ces', 'planète', 'planètes', 'lointaines tournent autour d\'une autre étoile.', 'Le petit mot « ces » annonce le pluriel : le nom prend un s, comme l\'adjectif « lointaines ».'),
    C('a4-esp-208', 2, T, 'Les petits', 'robot', 'robots', 'volants de la station aident les astronautes.', '« Les petits » annonce le pluriel : le nom prend un s, comme les adjectifs qui l\'entourent.'),
    C('a4-esp-209', 2, T, 'Dans la station, on mange des', 'fruit', 'fruits', 'secs et des biscuits.', 'Le petit mot « des » annonce plusieurs fruits : le nom prend un s, comme l\'adjectif « secs ».'),
    C('a4-esp-210', 2, T, 'Les', 'comète', 'comètes', 'glacées viennent des confins du système solaire.', 'Le petit mot « les » annonce le pluriel : le nom prend un s, comme l\'adjectif « glacées ».'),

    // Palier 3 : saisie, verbe avec un sujet développé
    C('a4-esp-301', 3, T, 'Les cratères de la Lune', 'porter', 'portent', 'souvent le nom de savants célèbres.', 'Ce sont « les cratères » qui portent, pas « la Lune » : pluriel, donc le verbe prend -ent.'),
    C('a4-esp-302', 3, T, 'Le groupe des astronomes', 'observer', 'observe', 'une éclipse de Soleil.', 'C\'est « le groupe » qui observe, au singulier : on peut dire « il », donc il observe.'),
    C('a4-esp-303', 3, T, 'L\'équipage de la station', 'faire', 'fait', 'du sport deux heures par jour.', 'C\'est « l\'équipage » qui fait l\'action, au singulier : on dit « il fait », avec un t.'),
    C('a4-esp-304', 3, T, 'Les élèves de ma classe', 'construire', 'construisent', 'une maquette de la station.', 'Ce sont « les élèves » qui construisent, pas « ma classe » : pluriel, donc ils construisent.'),
    C('a4-esp-305', 3, T, 'Le Gun-Club de Baltimore', 'organiser', 'organise', 'l\'envoi d\'un boulet vers la Lune.', 'C\'est « le Gun-Club » qui organise, au singulier : on peut dire « il », donc il organise.'),
    C('a4-esp-306', 3, T, 'Les lumières de la ville', 'cacher', 'cachent', 'les étoiles les plus faibles.', 'Ce sont « les lumières » qui cachent, pas « la ville » : pluriel, donc le verbe prend -ent.'),
    C('a4-esp-307', 3, T, 'La queue des comètes', 'pointer', 'pointe', 'toujours à l\'opposé du Soleil.', 'C\'est « la queue » qui pointe, pas « les comètes » : singulier, donc elle pointe.'),
    C('a4-esp-308', 3, T, 'Chacun des astronautes', 'avoir', 'a', 'une tâche précise.', 'Le sujet est « chacun », qui veut dire un seul à la fois : on dit « il a », au singulier.'),
    C('a4-esp-309', 3, T, 'Les images du télescope James Webb', 'montrer', 'montrent', 'des galaxies très anciennes.', 'Ce sont « les images » qui montrent, pas « le télescope » : pluriel, donc le verbe prend -ent.'),
    C('a4-esp-310', 3, T, 'Le bruit des moteurs', 'résonner', 'résonne', 'jusqu\'au village voisin.', 'C\'est « le bruit » qui résonne, pas « les moteurs » : singulier, donc il résonne, sans -ent.'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-esp-401', 4, T, 'Autour de Jupiter', 'tourner', 'tournent', 'des dizaines de lunes.', 'Le sujet est après le verbe : ce sont « des dizaines de lunes » qui tournent, donc -ent.'),
    C('a4-esp-402', 4, T, 'Chaque membre de l\'équipage', 'vérifier', 'vérifie', 'son matériel avant la sortie.', 'Avec « chaque membre », on parle d\'une seule personne à la fois : le verbe reste au singulier.'),
    C('a4-esp-403', 4, T, 'La fusée et le satellite sont', 'prêt', 'prêts', 'pour le départ.', '« La fusée » et « le satellite » : un féminin et un masculin ensemble, l\'adjectif va au masculin pluriel.'),
    C('a4-esp-404', 4, T, 'Ce soir, je repère deux petites étoiles', 'brillant', 'brillantes', 'près de la Lune.', 'Les deux adjectifs parlent de « deux étoiles » (féminin pluriel) : comme « petites », on écrit brillantes.'),
    C('a4-esp-405', 4, T, 'Les comètes, quand elles s\'approchent du Soleil,', 'développer', 'développent', 'une longue queue.', 'Le sujet « les comètes » est loin du verbe, mais il commande : pluriel, donc elles développent.'),
    C('a4-esp-406', 4, T, 'En août, dans le ciel, apparaissent de nombreux', 'météore', 'météores', '.', 'Les mots « de nombreux » annoncent le pluriel : le nom prend un s, des météores.'),
    C('a4-esp-407', 4, T, 'Au musée, la combinaison et le casque du premier astronaute, très', 'ancien', 'anciens', ', attirent les visiteurs.', 'Les chefs sont « la combinaison » (féminin) et « le casque » (masculin), pas « astronaute » : masculin pluriel, anciens.'),
    C('a4-esp-408', 4, T, 'Ces photos de galaxies, les astronomes les', 'étudier', 'étudient', 'avec attention.', '« Les » devant le verbe n\'est pas le sujet : ce sont « les astronomes » qui étudient, donc -ent.'),
    C('a4-esp-409', 4, T, 'Les astronautes qui', 'vivre', 'vivent', 'dans la station voient seize levers de Soleil par jour.', '« Qui » remplace « les astronautes », au pluriel : ce sont eux qui vivent là, donc -ent.'),
    C('a4-esp-410', 4, T, 'Sur les photos, les jolies', 'galaxie', 'galaxies', 'spirales ressemblent à des tourbillons.', '« Les jolies » annonce le pluriel : le nom prend un s, comme les adjectifs « jolies » et « spirales ».')
  ]);
})();
