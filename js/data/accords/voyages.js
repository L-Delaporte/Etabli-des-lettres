/** Thème voyages : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'voyages';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM, pluriels réguliers, -eau, -eu, -al, et deux singuliers
    P('a1-voy-101', 1, T, 'Les', 'valise', 'valises', 'attendent sur le tapis roulant de l\'aéroport.', 'Après « les », il y a plusieurs valises : le nom est au pluriel et prend un s.', ['valise', 'valisent', 'valisex']),
    P('a1-voy-102', 1, T, 'Nous avons vu des', 'château', 'châteaux', 'magnifiques le long de la Loire.', 'Après « des », le nom est au pluriel ; les noms en -eau prennent un x : des châteaux.', ['châteaus', 'château', 'châteauxs']),
    P('a1-voy-103', 1, T, 'Au Japon, les', 'train', 'trains', 'à grande vitesse s\'appellent des shinkansens.', 'Après « les », le nom est au pluriel : on ajoute un s, les trains.', ['train', 'trainent', 'trainx']),
    P('a1-voy-104', 1, T, 'Au Canada, on peut observer des', 'orignal', 'orignaux', 'près des lacs.', 'Après « des », le nom est au pluriel ; les noms en -al font -aux : un orignal, des orignaux.', ['orignals', 'orignal', 'orignauxs']),
    P('a1-voy-105', 1, T, 'Mon frère a choisi un', 'hôtel', 'hôtel', 'avec vue sur la mer.', 'Après « un », il n\'y a qu\'un seul hôtel : le nom reste au singulier, sans s.', ['hôtels', 'hôtelx', 'hôtaux']),
    P('a1-voy-106', 1, T, 'Chaque', 'passager', 'passager', 'montre son billet au contrôleur.', 'Après « chaque », on parle des passagers un par un : le nom reste au singulier.', ['passagers', 'passagerent', 'passagerx']),
    P('a1-voy-107', 1, T, 'Mamie colle dans son album les', 'timbre', 'timbres', 'de ses cartes postales.', 'Après « les », il y a plusieurs timbres : le nom est au pluriel et prend un s.', ['timbre', 'timbrent', 'timbrex']),
    P('a1-voy-108', 1, T, 'Les', 'jeu', 'jeux', 'de cartes occupent la famille pendant le long trajet.', 'Après « les », le nom est au pluriel ; les noms en -eu prennent un x : des jeux.', ['jeus', 'jeu', 'jeuxs']),
    P('a1-voy-109', 1, T, 'À Venise, les gondoles glissent sur les', 'canal', 'canaux', '.', 'Après « les », le nom est au pluriel ; les noms en -al font -aux : un canal, des canaux.', ['canals', 'canal', 'canaus']),
    P('a1-voy-110', 1, T, 'Le guide nous montre deux', 'phare', 'phares', 'sur la côte bretonne.', 'Après « deux », il y a plusieurs phares : le nom est au pluriel et prend un s.', ['phare', 'pharent', 'pharex']),

    // Palier 2 : saisie, s régulier, -eau, -eu, -au → x, et les exceptions pneus, landaus
    P('a1-voy-201', 2, T, 'Devant le siège de l\'ONU, à New York, flottent les', 'drapeau', 'drapeaux', 'de nombreux pays.', 'Après « les », le nom est au pluriel ; les noms en -eau prennent un x : des drapeaux.'),
    P('a1-voy-202', 2, T, 'Avant la balade à vélo aux Pays-Bas, on gonfle les', 'pneu', 'pneus', '.', 'Après « les », le nom est au pluriel ; « pneu » fait exception aux noms en -eu et prend un s.'),
    P('a1-voy-203', 2, T, 'En Thaïlande, les toits dorés des anciens', 'temple', 'temples', 'bouddhistes brillent sous le soleil.', 'Après « des anciens », il y a plusieurs temples : le nom est au pluriel et prend un s.'),
    P('a1-voy-204', 2, T, 'À Amsterdam, des milliers de', 'vélo', 'vélos', 'roulent sur les pistes cyclables.', 'Après « des milliers de », il y a beaucoup de vélos : le nom est au pluriel et prend un s.'),
    P('a1-voy-205', 2, T, 'Les', 'joyau', 'joyaux', 'de la couronne britannique brillent à la tour de Londres.', 'Après « les », le nom est au pluriel ; les noms en -au prennent un x : des joyaux.'),
    P('a1-voy-206', 2, T, 'Dans les jardins de Vienne, des parents poussent des', 'landau', 'landaus', 'sous les arbres.', 'Après « des », le nom est au pluriel ; « landau » fait exception aux noms en -au et prend un s.'),
    P('a1-voy-207', 2, T, 'Sur sa route, Bashō visite de nombreux', 'lieu', 'lieux', 'sacrés du nord du Japon.', 'Après « de nombreux », le nom est au pluriel ; les noms en -eu prennent un x : des lieux.'),
    P('a1-voy-208', 2, T, 'Les', 'tableau', 'tableaux', 'du musée du Louvre attirent des visiteurs du monde entier.', 'Après « les », le nom est au pluriel ; les noms en -eau prennent un x : des tableaux.'),
    P('a1-voy-209', 2, T, 'Dans la baie d\'Halong, au Vietnam, de nombreuses', 'jonque', 'jonques', 'aux voiles rouges glissent entre les rochers.', 'Après « de nombreuses », il y a plusieurs jonques : le nom est au pluriel et prend un s.'),
    P('a1-voy-210', 2, T, 'Dans le désert de Gobi, en Mongolie, des', 'chameau', 'chameaux', 'portent les bagages des voyageurs.', 'Après « des », le nom est au pluriel ; les noms en -eau prennent un x : des chameaux.'),

    // Palier 3 : saisie, -al, -ail, -ou, noms invariables
    P('a1-voy-301', 3, T, 'Au Brésil, les', 'carnaval', 'carnavals', 'remplissent les rues de musique et de danse.', 'Après « les », le nom est au pluriel ; « carnaval » fait exception aux noms en -al et prend un s.'),
    P('a1-voy-302', 3, T, 'Au kiosque de la gare, on vend des', 'journal', 'journaux', 'en plusieurs langues.', 'Après « des », le nom est au pluriel ; les noms en -al font -aux : un journal, des journaux.'),
    P('a1-voy-303', 3, T, 'Les', 'prix', 'prix', 'des billets de train changent selon la saison.', 'Après « les », le nom est au pluriel, mais « prix » finit déjà par un x : il ne change pas.'),
    P('a1-voy-304', 3, T, 'Dans la cathédrale de Chartres, les', 'vitrail', 'vitraux', 'brillent de mille couleurs.', 'Après « les », le nom est au pluriel ; « vitrail » fait partie des noms en -ail qui font -aux.'),
    P('a1-voy-305', 3, T, 'Dans la mer Rouge, les plongeurs admirent des', 'corail', 'coraux', 'aux mille couleurs.', 'Après « des », le nom est au pluriel ; « corail » fait partie des noms en -ail qui font -aux.'),
    P('a1-voy-306', 3, T, 'Le guide nous explique les', 'détail', 'détails', 'de la façade de la Sagrada Família.', 'Après « les », le nom est au pluriel ; « détail » suit la règle des noms en -ail : il prend un s.'),
    P('a1-voy-307', 3, T, 'Le Transsibérien roule sur des', 'rail', 'rails', 'qui relient Moscou à Vladivostok.', 'Après « des », le nom est au pluriel ; « rail » suit la règle des noms en -ail : il prend un s.'),
    P('a1-voy-308', 3, T, 'Sur la plage d\'Étretat, les enfants ramassent des', 'caillou', 'cailloux', 'au bord de l\'eau.', 'Après « des », le nom est au pluriel ; « caillou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-voy-309', 3, T, 'Au marché de Jaipur, en Inde, on vend des', 'bijou', 'bijoux', 'en argent.', 'Après « des », le nom est au pluriel ; « bijou » est l\'un des sept noms en -ou qui prennent un x.'),
    P('a1-voy-310', 3, T, 'En Australie, on croise souvent des', 'kangourou', 'kangourous', 'au bord des routes.', 'Après « des », le nom est au pluriel ; « kangourou » n\'est pas l\'un des sept noms en -ou à x : il prend un s.'),

    // Palier 4 : saisie, pièges (nombres, petit mot éloigné, œil, chaque, aucun)
    P('a1-voy-401', 4, T, 'Notre voyage en Écosse dure un peu plus de deux', 'semaine', 'semaines', '.', 'Le « un » de « un peu plus de » ne compte pas : c\'est « deux » qui commande, le nom est au pluriel, semaines.'),
    P('a1-voy-402', 4, T, 'Chaque été, plus d\'un', 'alpiniste', 'alpiniste', 'rêve de gravir le mont Blanc.', 'Piège : « plus d\'un » parle de plusieurs personnes, mais le nom suit « un » et reste au singulier, plus d\'un alpiniste.'),
    P('a1-voy-403', 4, T, 'Dans le port, nous admirons les très vieux', 'voilier', 'voiliers', 'de bois.', 'Le petit mot « les » est un peu loin, mais il commande : le nom est au pluriel, des voiliers.'),
    P('a1-voy-404', 4, T, 'Devant les aurores boréales de Norvège, les enfants ouvrent grand les', 'œil', 'yeux', '.', 'Après « les », le nom est au pluriel ; « œil » a un pluriel très spécial, qui ne lui ressemble pas : des yeux.'),
    P('a1-voy-405', 4, T, 'Dans ce village du Portugal, chaque', 'maison', 'maison', 'a des carreaux bleus sur sa façade.', 'Après « chaque », on parle des maisons une par une : le nom reste au singulier, sans s.'),
    P('a1-voy-406', 4, T, 'Dans le parc de Yellowstone, aucun', 'geyser', 'geyser', 'ne ressemble à un autre.', 'Après « aucun », on ne parle d\'aucun geyser en particulier : le nom reste au singulier, sans s.'),
    P('a1-voy-407', 4, T, 'Nous rapportons de Grèce de très jolis', 'souvenir', 'souvenirs', '.', 'L\'adjectif « jolis » est au pluriel : il y a plusieurs souvenirs, le nom prend un s (« de » remplace « des » devant un adjectif).'),
    P('a1-voy-408', 4, T, 'Sous le pont Neuf, à Paris, passent une ou deux', 'péniche', 'péniches', 'à chaque heure.', 'Avec « une ou deux », on peut en compter deux : le nom se met au pluriel, une ou deux péniches.'),
    P('a1-voy-409', 4, T, 'À Avignon, les deux grands', 'festival', 'festivals', 'de théâtre de juillet attirent beaucoup de voyageurs.', 'Après « les deux grands », le nom est au pluriel ; « festival » fait exception aux noms en -al : un s.'),
    P('a1-voy-410', 4, T, 'Les plus hauts', 'sommet', 'sommets', 'de l\'Himalaya gardent de la neige en plein été.', 'Le petit mot « les », un peu loin devant « plus hauts », commande : le nom est au pluriel, des sommets.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-voy-101', 1, T, 'Nous dormons dans une', 'petit', 'petite', 'auberge au bord du lac.', 'L\'adjectif parle de « une auberge » (féminin singulier) : on ajoute un e, petite.', ['petit', 'petits', 'petites']),
    A('a2-voy-102', 1, T, 'Au Chili, le désert d\'Atacama est un lieu très', 'sec', 'sec', '.', 'L\'adjectif parle de « un lieu » (masculin singulier) : il reste tel quel, sec.', ['sèche', 'secs', 'sèches']),
    A('a2-voy-103', 1, T, 'En Irlande, nous traversons des collines', 'vert', 'vertes', '.', 'L\'adjectif parle de « des collines » (féminin pluriel) : on ajoute un e et un s, vertes.', ['vert', 'verts', 'verte']),
    A('a2-voy-104', 1, T, 'Mon père achète un', 'grand', 'grand', 'sac à dos pour la randonnée.', 'L\'adjectif parle de « un sac » (masculin singulier) : il reste tel quel, grand.', ['grande', 'grands', 'grandes']),
    A('a2-voy-105', 1, T, 'On trouve des épices très', 'fort', 'fortes', 'dans les souks de Marrakech.', 'L\'adjectif parle de « des épices » (féminin pluriel) : on ajoute un e et un s, fortes.', ['fort', 'forte', 'forts']),
    A('a2-voy-106', 1, T, 'Le Danube traverse de', 'grand', 'grandes', 'capitales comme Vienne et Budapest.', 'L\'adjectif parle de « capitales » (féminin pluriel) : on ajoute un e et un s, grandes.', ['grand', 'grands', 'grande']),
    A('a2-voy-107', 1, T, 'Les immeubles de New York sont très', 'haut', 'hauts', '.', 'L\'adjectif parle de « les immeubles » (masculin pluriel) : on ajoute un s, hauts.', ['haut', 'haute', 'hautes']),
    A('a2-voy-108', 1, T, 'Nous goûtons une soupe', 'chaud', 'chaude', 'dans un petit restaurant de Hanoï.', 'L\'adjectif parle de « une soupe » (féminin singulier) : on ajoute un e, chaude.', ['chaud', 'chauds', 'chaudes']),
    A('a2-voy-109', 1, T, 'Le métro de Moscou possède des stations très', 'joli', 'jolies', '.', 'L\'adjectif parle de « des stations » (féminin pluriel) : on ajoute un e et un s, jolies.', ['joli', 'jolie', 'jolis']),
    A('a2-voy-110', 1, T, 'Pendant le safari au Kenya, nous apercevons un éléphant', 'géant', 'géant', 'près du point d\'eau.', 'L\'adjectif parle de « un éléphant » (masculin singulier) : il reste tel quel, géant.', ['géante', 'géants', 'géantes']),

    // Palier 2 : saisie, féminin en +e, pluriel en +s
    A('a2-voy-201', 2, T, 'Ma valise est très', 'lourd', 'lourde', 'parce que j\'emporte trop de livres.', 'L\'adjectif parle de « ma valise » (féminin singulier) : on ajoute un e, lourde.'),
    A('a2-voy-202', 2, T, 'Mes cousins rêvent de visiter des pays', 'lointain', 'lointains', 'en Asie.', 'L\'adjectif parle de « des pays » (masculin pluriel) : on ajoute un s, lointains.'),
    A('a2-voy-203', 2, T, 'Dans la médina de Fès, nous nous promenons dans des ruelles', 'étroit', 'étroites', '.', 'L\'adjectif parle de « des ruelles » (féminin pluriel) : on ajoute un e et un s, étroites.'),
    A('a2-voy-204', 2, T, 'Le lac Baïkal, en Russie, est le lac le plus', 'profond', 'profond', 'du monde.', 'L\'adjectif parle de « le lac » (masculin singulier) : il reste tel quel, profond.'),
    A('a2-voy-205', 2, T, 'Après ce long vol, les enfants sont', 'content', 'contents', 'd\'arriver à Montréal.', 'L\'adjectif parle de « les enfants » (pluriel, au masculin) : on ajoute un s, contents.'),
    A('a2-voy-206', 2, T, 'En Chine, des trains', 'rapide', 'rapides', 'relient Pékin à Shanghai en quelques heures.', 'L\'adjectif parle de « des trains » (masculin pluriel) : il finit déjà par e, on ajoute juste un s.'),
    A('a2-voy-207', 2, T, 'Notre guide est une femme', 'amusant', 'amusante', 'qui connaît l\'histoire de Rome.', 'L\'adjectif parle de « une femme » (féminin singulier) : on ajoute un e, amusante.'),
    A('a2-voy-208', 2, T, 'Aux Pays-Bas, les paysages sont très', 'plat', 'plats', '.', 'L\'adjectif parle de « les paysages » (masculin pluriel) : on ajoute un s, plats.'),
    A('a2-voy-209', 2, T, 'Depuis Strasbourg, le tram nous emmène dans une ville', 'allemand', 'allemande', ', Kehl.', 'L\'adjectif parle de « une ville » (féminin singulier) : on ajoute un e, allemande.'),
    A('a2-voy-210', 2, T, 'À Londres, les bus à impériale sont', 'rouge', 'rouges', '.', 'L\'adjectif parle de « les bus » (masculin pluriel) : il finit déjà par e, on ajoute juste un s.'),

    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-voy-301', 3, T, 'Helena Campbell est', 'heureux', 'heureuse', 'de guetter le rayon vert en Écosse.', 'L\'adjectif parle de « Helena Campbell » (féminin singulier) : « heureux » devient « heureuse ».'),
    A('a2-voy-302', 3, T, 'Pour ce voyage, ma sœur étrenne une valise', 'neuf', 'neuve', '.', 'L\'adjectif parle de « une valise » (féminin singulier) : « neuf » devient « neuve » au féminin.'),
    A('a2-voy-303', 3, T, 'Pour marcher au Machu Picchu, je prends une veste', 'léger', 'légère', '.', 'L\'adjectif parle de « une veste » (féminin singulier) : « léger » devient « légère », avec un accent grave.'),
    A('a2-voy-304', 3, T, 'Rome, la capitale de l\'Italie, est une ville très', 'ancien', 'ancienne', '.', 'L\'adjectif parle de « une ville » (féminin singulier) : « ancien » double le n et prend un e.'),
    A('a2-voy-305', 3, T, 'En Belgique, nous goûtons de', 'bon', 'bonnes', 'gaufres au sucre.', 'L\'adjectif parle de « gaufres » (féminin pluriel) : « bon » double le n, puis prend e et s.'),
    A('a2-voy-306', 3, T, 'Sur l\'île grecque de Santorin, les maisons sont', 'blanc', 'blanches', '.', 'L\'adjectif parle de « les maisons » (féminin pluriel) : « blanc » devient « blanche », puis prend un s.'),
    A('a2-voy-307', 3, T, 'Au printemps, Séville profite d\'une chaleur', 'doux', 'douce', '.', 'L\'adjectif parle de « une chaleur » (féminin singulier) : « doux » devient « douce » au féminin.'),
    A('a2-voy-308', 3, T, 'La Grande Muraille de Chine est très', 'long', 'longue', '.', 'L\'adjectif parle de « la Grande Muraille » (féminin singulier) : « long » devient « longue ».'),
    A('a2-voy-309', 3, T, 'Lyon est une', 'beau', 'belle', 'ville où se rejoignent le Rhône et la Saône.', 'L\'adjectif parle de « une ville » (féminin singulier) : « beau » devient « belle » au féminin.'),
    A('a2-voy-310', 3, T, 'Au marché de Bangkok, nous goûtons des fruits', 'tropical', 'tropicaux', '.', 'L\'adjectif parle de « des fruits » (masculin pluriel) : les adjectifs en -al font -aux, tropicaux.'),

    // Palier 4 : saisie, pièges (après être, sembler, devenir ; loin du nom ; avant le nom ; masculin et féminin)
    A('a2-voy-401', 4, T, 'Depuis le hublot de l\'avion, les montagnes semblent', 'petit', 'petites', '.', 'Après « semblent », l\'adjectif parle de « les montagnes » (féminin pluriel) : petites.'),
    A('a2-voy-402', 4, T, 'Quand les nuages arrivent sur la Bretagne, la mer devient', 'gris', 'grise', '.', 'Après « devient », l\'adjectif parle de « la mer » (féminin singulier) : on ajoute un e, grise.'),
    A('a2-voy-403', 4, T, 'À San Francisco, beaucoup de rues sont très', 'pentu', 'pentues', '.', 'Après « sont », l\'adjectif parle de « rues » (féminin pluriel) : on ajoute un e et un s, pentues.'),
    A('a2-voy-404', 4, T, 'Les fontaines de la place Navona, à Rome, sont', 'célèbre', 'célèbres', 'dans le monde entier.', 'L\'adjectif est loin, mais il parle de « les fontaines » (féminin pluriel) : on ajoute un s.'),
    A('a2-voy-405', 4, T, 'La cathédrale Notre-Dame de Paris, au bord de la Seine, est', 'imposant', 'imposante', '.', 'L\'adjectif est loin, mais il parle de « la cathédrale » (féminin singulier) : on ajoute un e, imposante.'),
    A('a2-voy-406', 4, T, 'En Arménie, nous visitons de', 'vieux', 'vieilles', 'églises de pierre.', 'L\'adjectif est avant le nom « églises » (féminin pluriel) : « vieux » devient « vieilles ».'),
    A('a2-voy-407', 4, T, 'À Amsterdam, nous louons des vélos', 'orange', 'orange', 'pour la journée.', 'Piège : « orange » est d\'abord le nom d\'un fruit ; employé pour une couleur, il reste invariable, des vélos orange.'),
    A('a2-voy-408', 4, T, 'Mon frère et ma sœur sont', 'impatient', 'impatients', 'de monter dans l\'avion.', 'L\'adjectif parle de « mon frère et ma sœur » : un masculin et un féminin, donc masculin pluriel.'),
    A('a2-voy-409', 4, T, 'La traversée en bateau jusqu\'en Corse dure six heures et', 'demi', 'demie', '.', 'Placé après le nom, « demi » s\'accorde en genre seulement avec « heures » (féminin) : six heures et demie, sans s.'),
    A('a2-voy-410', 4, T, 'Le Brésil et l\'Argentine sont', 'voisin', 'voisins', '.', 'L\'adjectif parle de « le Brésil et l\'Argentine » : un masculin et un féminin, donc masculin pluriel.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-voy-101', 1, T, 'Les touristes', 'admirer', 'admirent', 'le coucher du soleil sur Santorin.', '« Les touristes » est au pluriel : le verbe prend -ent, ils admirent.', ['admire', 'admires', 'admirer']),
    V('a3-voy-102', 1, T, 'Tu', 'préparer', 'prépares', 'ta valise pour le voyage en Égypte.', 'Le sujet est « tu » : le verbe prend un s à la fin, tu prépares.', ['prépare', 'préparent', 'préparer']),
    V('a3-voy-103', 1, T, 'Le ferry', 'traverser', 'traverse', 'la Manche entre Calais et Douvres.', '« Le ferry » est au singulier, comme « il » : le verbe en -er finit par -e, il traverse.', ['traverses', 'traversent', 'traverser']),
    V('a3-voy-104', 1, T, 'Nous', 'visiter', 'visitons', 'les pyramides de Gizeh.', 'Le sujet est « nous » : le verbe se termine par -ons, nous visitons.', ['visitez', 'visitent', 'visiter']),
    V('a3-voy-105', 1, T, 'Vous', 'regarder', 'regardez', 'la carte pour trouver le chemin.', 'Le sujet est « vous » : le verbe se termine par -ez, vous regardez.', ['regardons', 'regardent', 'regarder']),
    V('a3-voy-106', 1, T, 'Je', 'photographier', 'photographie', 'la statue de la Liberté à New York.', 'Le sujet est « je » : le verbe en -er se termine par -e, je photographie.', ['photographies', 'photographient', 'photographier']),
    V('a3-voy-107', 1, T, 'Elles', 'chanter', 'chantent', 'des chansons dans le car pendant le trajet.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles chantent.', ['chante', 'chantes', 'chanter']),
    V('a3-voy-108', 1, T, 'On', 'acheter', 'achète', 'des cartes postales au kiosque.', 'Le sujet est « on », qui se conjugue comme « il » : le verbe finit par -e, on achète.', ['achètes', 'achètent', 'acheter']),
    V('a3-voy-109', 1, T, 'Ma cousine', 'habiter', 'habite', 'à Dakar, au Sénégal.', '« Ma cousine » est au singulier, comme « elle » : le verbe finit par -e, elle habite.', ['habites', 'habitent', 'habiter']),
    V('a3-voy-110', 1, T, 'Les passagers', 'monter', 'montent', 'dans le TGV à la gare de Bordeaux.', '« Les passagers » est au pluriel : le verbe prend -ent, ils montent.', ['monte', 'montes', 'monter']),

    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-voy-201', 2, T, 'J\'', 'emporter', 'emporte', 'un guide sur l\'Écosse dans mon sac.', 'Le sujet est « je » (j\') : le verbe en -er se termine par -e, j\'emporte.'),
    V('a3-voy-202', 2, T, 'Avec le serveur de Florence, tu ne', 'parler', 'parles', 'pas encore italien.', '« ne » s\'intercale entre le sujet et le verbe : le sujet reste « tu », le verbe prend un s, tu parles.'),
    V('a3-voy-203', 2, T, 'Les guides', 'expliquer', 'expliquent', 'l\'histoire du Colisée aux visiteurs.', '« Les guides » est au pluriel : le verbe prend -ent, ils expliquent.'),
    V('a3-voy-204', 2, T, 'Elle', 'dessiner', 'dessine', 'les toits de Paris dans son carnet de voyage.', 'Le sujet est « elle », au singulier : le verbe en -er finit par -e, elle dessine.'),
    V('a3-voy-205', 2, T, 'On', 'déguster', 'déguste', 'des pâtes fraîches à Bologne.', 'Le sujet est « on », qui se conjugue comme « il » : le verbe finit par -e, on déguste.'),
    V('a3-voy-206', 2, T, 'Nous', 'longer', 'longeons', 'la côte en voilier jusqu\'à Nice.', 'Le sujet est « nous » : le verbe finit par -ons, et on garde le e après le g, nous longeons.'),
    V('a3-voy-207', 2, T, 'Vous', 'écouter', 'écoutez', 'le guide dans un temple de Kyoto.', 'Le sujet est « vous » : le verbe se termine par -ez, vous écoutez.'),
    V('a3-voy-208', 2, T, 'Chaque été, mes cousins d\'Helsinki', 'camper', 'campent', 'au bord d\'un lac.', 'Le sujet est « mes cousins », que « d\'Helsinki » complète : il est au pluriel, ils campent.'),
    V('a3-voy-209', 2, T, 'Au carnaval de Rio, les écoles de samba', 'défiler', 'défilent', 'toute la nuit.', 'Le sujet est « les écoles » (de samba), au pluriel : le verbe prend -ent, elles défilent.'),
    V('a3-voy-210', 2, T, 'Le capitaine', 'saluer', 'salue', 'les passagers sur le pont du bateau.', '« Le capitaine » est au singulier, comme « il » : le verbe finit par -e, il salue.'),

    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-voy-301', 3, T, 'Phileas Fogg', 'partir', 'part', 'pour Douvres le soir.', '« Phileas Fogg » est au singulier, comme « il » : le verbe partir donne « il part », avec un t.'),
    V('a3-voy-302', 3, T, 'Nous', 'prendre', 'prenons', 'le bateau pour visiter les îles de Croatie.', 'Le sujet est « nous » : le verbe prendre donne « nous prenons », avec un seul n.'),
    V('a3-voy-303', 3, T, 'Tu', 'voir', 'vois', 'la tour de Pise depuis la fenêtre ?', 'Le sujet est « tu » : le verbe voir prend un s à la fin, tu vois.'),
    V('a3-voy-304', 3, T, 'Ils', 'aller', 'vont', 'en Laponie pour admirer les aurores boréales.', 'Le sujet est « ils », au pluriel : le verbe aller change beaucoup et donne « ils vont ».'),
    V('a3-voy-305', 3, T, 'Je', 'être', 'suis', 'à Berlin pour la première fois.', 'Le sujet est « je » : le verbe être donne « je suis » au présent.'),
    V('a3-voy-306', 3, T, 'Vous', 'faire', 'faites', 'le tour du lac Léman en bateau.', 'Le sujet est « vous » : le verbe faire donne « vous faites », et non « vous faisez ».'),
    V('a3-voy-307', 3, T, 'Mes parents', 'vouloir', 'veulent', 'découvrir les volcans d\'Islande.', '« Mes parents » est au pluriel, comme « ils » : le verbe vouloir donne « ils veulent ».'),
    V('a3-voy-308', 3, T, 'Cette nuit, on', 'dormir', 'dort', 'sous une yourte en Mongolie.', 'Le sujet est « on », qui se conjugue comme « il » : le verbe dormir donne « on dort », avec un t.'),
    V('a3-voy-309', 3, T, 'Les voyageurs', 'avoir', 'ont', 'besoin d\'un passeport pour aller au Japon.', '« Les voyageurs » est au pluriel, comme « ils » : le verbe avoir donne « ils ont ».'),
    V('a3-voy-310', 3, T, 'Mon oncle', 'venir', 'vient', 'du Cameroun pour passer les vacances avec nous.', '« Mon oncle » est au singulier, comme « il » : le verbe venir donne « il vient », avec un t.'),

    // Palier 4 : saisie, pièges (inversion, sujet éloigné, pronom devant le verbe, qui, deux sujets)
    V('a3-voy-401', 4, T, 'Sur la place Jemaa el-Fna, à Marrakech,', 'jouer', 'jouent', 'des musiciens et des conteurs.', 'Qui est-ce qui joue ? « des musiciens et des conteurs », placés après le verbe : pluriel, -ent.'),
    V('a3-voy-402', 4, T, 'Au-dessus de la Cappadoce, en Turquie,', 'flotter', 'flottent', 'des dizaines de montgolfières.', 'Qui est-ce qui flotte ? « des dizaines de montgolfières », après le verbe : pluriel, elles flottent.'),
    V('a3-voy-403', 4, T, 'Les wagons de ce train de nuit', 'traverser', 'traversent', 'l\'Autriche.', 'Le sujet est « les wagons », pas « train » : il est au pluriel, donc ils traversent.'),
    V('a3-voy-404', 4, T, 'La valise de mes cousins', 'rouler', 'roule', 'sur le quai de la gare.', 'Ce qui roule, c\'est « la valise », pas les cousins : le sujet est au singulier, elle roule.'),
    V('a3-voy-405', 4, T, 'Les hôtesses de l\'air nous', 'souhaiter', 'souhaitent', 'un bon voyage.', '« nous » n\'est pas le sujet ici : ce sont « les hôtesses » qui souhaitent, au pluriel, avec -ent.'),
    V('a3-voy-406', 4, T, 'Mes photos de Tokyo, je les', 'ranger', 'range', 'dans un album.', '« les » est devant le verbe, mais le sujet est « je » : pas de -ent, je range.'),
    V('a3-voy-407', 4, T, 'Nous saluons les marins qui', 'hisser', 'hissent', 'les voiles du navire.', '« qui » remplace « les marins », au pluriel : le verbe prend -ent, ils hissent.'),
    V('a3-voy-408', 4, T, 'C\'est toi qui', 'porter', 'portes', 'les billets ?', '« qui » remplace « toi », c\'est-à-dire « tu » : le verbe prend un s, tu portes.'),
    V('a3-voy-409', 4, T, 'Léa et son père', 'marcher', 'marchent', 'sur le chemin de Compostelle.', 'Il y a deux sujets, « Léa et son père », comme « ils » : le verbe prend -ent.'),
    V('a3-voy-410', 4, T, 'Ma sœur et moi', 'découvrir', 'découvrons', 'Barcelone à vélo.', '« Ma sœur et moi », c\'est comme « nous » : le verbe finit par -ons, nous découvrons.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, mélange nom, adjectif, verbe
    C('a4-voy-101', 1, T, 'Dans le Grand Canyon, les', 'randonneur', 'randonneurs', 'suivent de longs sentiers.', 'Après « les », le nom est au pluriel : on ajoute un s, et le verbe « suivent » le confirme.', ['randonneur', 'randonneurent', 'randonneurx']),
    C('a4-voy-102', 1, T, 'Sur la Côte d\'Azur, nous nageons dans une eau', 'clair', 'claire', '.', 'L\'adjectif parle de « une eau » (féminin singulier) : on ajoute un e, claire.', ['clair', 'clairs', 'claires']),
    C('a4-voy-103', 1, T, 'Les gondoliers de Venise', 'ramer', 'rament', 'debout à l\'arrière de la gondole.', '« Les gondoliers » est au pluriel, comme « ils » : le verbe prend -ent, ils rament.', ['rame', 'rames', 'ramer']),
    C('a4-voy-104', 1, T, 'Sur la Seine, plusieurs', 'bateau', 'bateaux', 'promènent les touristes au pied de la tour Eiffel.', 'Après « plusieurs », le nom est au pluriel ; les noms en -eau prennent un x : des bateaux.', ['bateaus', 'bateau', 'bateauxs']),
    C('a4-voy-105', 1, T, 'Les falaises d\'Étretat sont très', 'haut', 'hautes', '.', 'L\'adjectif parle de « les falaises » (féminin pluriel) : on ajoute un e et un s, hautes.', ['haut', 'hauts', 'haute']),
    C('a4-voy-106', 1, T, 'Chaque matin, le car', 'emmener', 'emmène', 'le groupe vers un nouveau village.', '« Le car » est au singulier, comme « il » : le verbe finit par -e, il emmène.', ['emmènes', 'emmènent', 'emmener']),
    C('a4-voy-107', 1, T, 'Ma mère glisse un', 'billet', 'billet', 'de train dans sa poche.', 'Après « un », il n\'y a qu\'un seul billet : le nom reste au singulier, sans s.', ['billets', 'billetent', 'billetx']),
    C('a4-voy-108', 1, T, 'Les volcans d\'Hawaï sont encore', 'actif', 'actifs', '.', 'L\'adjectif parle de « les volcans » (masculin pluriel) : on ajoute un s, actifs.', ['actif', 'active', 'actives']),
    C('a4-voy-109', 1, T, 'Nous', 'naviguer', 'naviguons', 'entre les îles grecques.', 'Le sujet est « nous » : le verbe se termine par -ons, nous naviguons.', ['naviguez', 'naviguent', 'naviguer']),
    C('a4-voy-110', 1, T, 'Les', 'animal', 'animaux', 'de la savane traversent la rivière Mara.', 'Après « les », le nom est au pluriel ; les noms en -al font -aux : un animal, des animaux.', ['animals', 'animal', 'animauxs']),

    // Palier 2 : saisie, groupes nominaux complets
    C('a4-voy-201', 2, T, 'Nous suivons les petites', 'route', 'routes', 'de la campagne irlandaise.', 'Après « les petites », le nom est au pluriel, comme son adjectif : on ajoute un s, routes.'),
    C('a4-voy-202', 2, T, 'Ces', 'paysage', 'paysages', 'immenses de Patagonie émerveillent les voyageurs.', 'Après « ces », le nom est au pluriel : on ajoute un s, comme à « immenses ».'),
    C('a4-voy-203', 2, T, 'Je glisse dans mon sac mes lunettes', 'noir', 'noires', '.', 'L\'adjectif parle de « mes lunettes » (féminin pluriel) : on ajoute un e et un s, noires.'),
    C('a4-voy-204', 2, T, 'À Venise, on fabrique des masques', 'élégant', 'élégants', 'pour le carnaval.', 'L\'adjectif parle de « des masques » (masculin pluriel) : on ajoute un s, élégants.'),
    C('a4-voy-205', 2, T, 'Au Maroc, la ville de Chefchaouen a des ruelles', 'bleu', 'bleues', '.', 'L\'adjectif parle de « des ruelles » (féminin pluriel) : on ajoute un e et un s, bleues.'),
    C('a4-voy-206', 2, T, 'Des', 'lanterne', 'lanternes', 'rouges décorent les rues de Pékin pour le Nouvel An chinois.', 'Après « des », le nom est au pluriel : on ajoute un s, comme à « rouges ».'),
    C('a4-voy-207', 2, T, 'Mon père photographie un', 'beau', 'beau', 'pont de pierre à Prague.', 'L\'adjectif parle de « un pont » (masculin singulier) : il reste tel quel, beau.'),
    C('a4-voy-208', 2, T, 'Les', 'petit', 'petits', 'villages des Alpes ont des chalets en bois.', 'L\'adjectif est avant « villages » (masculin pluriel), après « les » : on ajoute un s, petits.'),
    C('a4-voy-209', 2, T, 'Nous dormons dans des', 'cabane', 'cabanes', 'en bois au bord d\'un fjord norvégien.', 'Après « des », le nom est au pluriel : on ajoute un s, cabanes.'),
    C('a4-voy-210', 2, T, 'Au bord de la Tamise, à Londres, une', 'grand', 'grande', 'roue tourne lentement.', 'L\'adjectif est avant « une roue » (féminin singulier) : on ajoute un e, grande.'),

    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-voy-301', 3, T, 'Les fontaines de Rome', 'attirer', 'attirent', 'des milliers de visiteurs.', 'Le sujet est « les fontaines », pas « Rome » : il est au pluriel, donc le verbe prend -ent.'),
    C('a4-voy-302', 3, T, 'Le groupe des voyageurs', 'attendre', 'attend', 'le bus devant le musée.', 'Le sujet est « le groupe », au singulier : le verbe attendre donne « il attend », avec un d.'),
    C('a4-voy-303', 3, T, 'La famille de mes voisins', 'choisir', 'choisit', 'la Bretagne chaque été.', 'Le sujet est « la famille », au singulier, pas « voisins » : le verbe choisir donne « elle choisit ».'),
    C('a4-voy-304', 3, T, 'Les gares de Paris', 'accueillir', 'accueillent', 'des trains de nombreux pays d\'Europe.', 'Le sujet est « les gares », au pluriel : le verbe prend -ent, elles accueillent.'),
    C('a4-voy-305', 3, T, 'Le marché aux épices d\'Istanbul', 'sentir', 'sent', 'la cannelle et le safran.', 'Le sujet est « le marché », au singulier, pas « épices » : le verbe sentir donne « il sent ».'),
    C('a4-voy-306', 3, T, 'Les passagers du dernier wagon', 'descendre', 'descendent', 'à Lyon.', 'Le sujet est « les passagers », au pluriel, pas « wagon » : le verbe prend -ent.'),
    C('a4-voy-307', 3, T, 'L\'équipage du bateau', 'servir', 'sert', 'le petit déjeuner sur le pont.', 'Le sujet est « l\'équipage », au singulier : le verbe servir donne « il sert », avec un t.'),
    C('a4-voy-308', 3, T, 'Les cartes postales de ma tante', 'arriver', 'arrivent', 'du Sénégal.', 'Le sujet est « les cartes postales », au pluriel, pas « ma tante » : le verbe prend -ent.'),
    C('a4-voy-309', 3, T, 'Le carnet de voyage de Lucas', 'contenir', 'contient', 'des dessins de Bali.', 'Le sujet est « le carnet », au singulier : le verbe contenir donne « il contient », avec un t.'),
    C('a4-voy-310', 3, T, 'Les plages de sable de la Guadeloupe', 'plaire', 'plaisent', 'aux familles.', 'Le sujet est « les plages », au pluriel : le verbe plaire donne « elles plaisent ».'),

    // Palier 4 : saisie, pièges mélangés
    C('a4-voy-401', 4, T, 'Sur le quai de la gare', 'patienter', 'patientent', 'des familles en route pour la mer.', 'Qui est-ce qui patiente ? « des familles », placées après le verbe : pluriel, donc -ent.'),
    C('a4-voy-402', 4, T, 'Chaque', 'voyageur', 'voyageur', 'reçoit un plan de la ville.', 'Après « chaque », on parle des voyageurs un par un : le nom reste au singulier, sans s.'),
    C('a4-voy-403', 4, T, 'Chaque wagon du train', 'porter', 'porte', 'un numéro.', 'Avec « chaque wagon », le sujet est au singulier : le verbe finit par -e, il porte.'),
    C('a4-voy-404', 4, T, 'Le palais et la cathédrale de Séville sont très', 'ancien', 'anciens', '.', 'L\'adjectif parle de « le palais et la cathédrale » : un masculin et un féminin, donc masculin pluriel.'),
    C('a4-voy-405', 4, T, 'Au marché de Naples, nous achetons un cageot de tomates bien', 'mûr', 'mûres', '.', 'Le sens décide : ce qui est mûr, ce sont les tomates, pas le cageot. Féminin pluriel : mûres.'),
    C('a4-voy-406', 4, T, 'Les guides, malgré la pluie,', 'continuer', 'continuent', 'la visite.', 'Le sujet est « les guides », loin du verbe : il est au pluriel, donc le verbe prend -ent.'),
    C('a4-voy-407', 4, T, 'Voici le phare qui', 'guider', 'guide', 'les bateaux vers le port.', '« qui » remplace « le phare », au singulier : le verbe finit par -e, il guide.'),
    C('a4-voy-408', 4, T, 'Ces beaux paysages, nous les', 'photographier', 'photographions', 'du haut de la colline.', '« les » est devant le verbe, mais le sujet est « nous » : le verbe finit par -ons.'),
    C('a4-voy-409', 4, T, 'Dans les gares d\'Europe, la plupart des voyageurs', 'préférer', 'préfèrent', 'le train de jour.', '« La plupart des voyageurs » désigne plusieurs personnes : le verbe est au pluriel, ils préfèrent, avec un è.'),
    C('a4-voy-410', 4, T, 'Les très', 'beau', 'beaux', 'jardins de Kyoto invitent au calme.', 'L\'adjectif est avant « jardins » (masculin pluriel), après « les très » : « beau » prend un x.')
  ]);
})();
