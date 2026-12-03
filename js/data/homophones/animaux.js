/** Thème animaux : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'animaux';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-ani-101', 1, T, 'La chouette', 'a', 'ouvert ses grands yeux ronds.'),
    A('h1-ani-102', 1, T, 'Renart', 'a', 'joué un bon tour à Ysengrin le loup.'),
    A('h1-ani-103', 1, T, 'Notre jument', 'a', 'donné naissance à un joli poulain.'),
    A('h1-ani-104', 1, T, 'Les cigognes reviennent', 'à', 'leur nid au printemps.'),
    A('h1-ani-105', 1, T, 'Le hérisson hiberne', 'à', 'l\'abri sous un tas de feuilles.'),
    A('h1-ani-106', 1, T, 'Le koala passe ses journées', 'à', 'dormir dans les eucalyptus.'),
    A('h1-ani-107', 1, T, 'Tu', 'as', 'nourri les poules ce matin ?'),
    A('h1-ani-108', 1, T, 'Bravo, tu', 'as', 'appris à ton chien à donner la patte !'),
    A('h1-ani-109', 1, T, '', 'Ah', '! Un écureuil vient de sauter sur la branche.'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-ani-201', 2, T, 'Le guépard, qui chasse en plein jour,', 'est', 'l\'animal terrestre le plus rapide.'),
    E('h1-ani-202', 2, T, 'Ce poussin aux plumes encore humides', 'est', 'né ce matin dans la paille.'),
    E('h1-ani-203', 2, T, 'La fourmi, malgré sa petite taille,', 'est', 'capable de porter bien plus que son poids.'),
    E('h1-ani-204', 2, T, 'Mon lapin grignote une carotte', 'et', 's\'endort au soleil.'),
    E('h1-ani-205', 2, T, 'Les abeilles butinent les fleurs', 'et', 'rapportent du pollen à la ruche.'),
    E('h1-ani-206', 2, T, 'Le pelage du tigre est orange', 'et', 'rayé de noir.'),
    E('h1-ani-207', 2, T, 'Toi qui aimes tant les bêtes, tu', 'es', 'très doux avec les animaux de la ferme.'),
    E('h1-ani-208', 2, T, 'Ce matin, avant de partir, j\'', 'ai', 'rempli la gamelle d\'eau fraîche de mon chien.'),
    E('h1-ani-209', 2, T, 'Le nid du rouge-gorge', 'est', 'caché dans le lierre.'),

    // Palier 3 : a / à et et / est mélangés, à écrire
    A('h1-ani-301', 3, T, 'Le paon, pour séduire la paonne,', 'a', 'déployé sa magnifique roue.'),
    E('h1-ani-302', 3, T, 'La libellule, avec ses quatre ailes transparentes,', 'est', 'une redoutable chasseuse d\'insectes.'),
    A('h1-ani-303', 3, T, 'Rassemblées sur les fils, les hirondelles s\'envolent', 'à', 'tire-d\'aile vers le sud.'),
    E('h1-ani-304', 3, T, 'Le dromadaire n\'a qu\'une bosse', 'et', 'supporte très bien la chaleur.'),
    A('h1-ani-305', 3, T, 'L\'écureuil, prévoyant,', 'a', 'enterré des dizaines de noisettes avant les premiers froids.'),
    E('h1-ani-306', 3, T, 'Le pelage du renard polaire', 'est', 'blanc en hiver.'),
    A('h1-ani-307', 3, T, 'Au centre équestre, ma sœur apprend', 'à', 'panser les chevaux avant chaque leçon.'),
    E('h1-ani-308', 3, T, 'Tu', 'es', 'toujours le premier à remplir la mangeoire des oiseaux.'),
    A('h1-ani-309', 3, T, 'Toi qui connais bien les oiseaux, tu', 'as', 'sûrement reconnu le chant du coucou !'),

    // Palier 4 : pièges
    A('h1-ani-401', 4, T, 'Le soigneur', 'a', 'à nourrir trente manchots chaque matin.'),
    A('h1-ani-402', 4, T, 'La cigogne a', 'à', 'parcourir des milliers de kilomètres pour rejoindre l\'Afrique.'),
    E('h1-ani-403', 4, T, 'C\'', 'est', 'au printemps que naissent beaucoup d\'agneaux.'),
    A('h1-ani-404', 4, T, '', 'À', 'la tombée de la nuit, les chauves-souris s\'envolent.'),
    A('h1-ani-405', 4, T, 'La loutre est', 'à', 'la fois joueuse et excellente nageuse.'),
    E('h1-ani-406', 4, T, 'Le lynx est très discret', 'et', 'il vit caché dans les forêts.'),
    E('h1-ani-407', 4, T, 'Où', 'est', 'le terrier du blaireau ?'),
    A('h1-ani-408', 4, T, 'Tu', 'as', 'à t\'occuper des lapins pendant les vacances.'),
    E('h1-ani-409', 4, T, 'Le chat de Léa', 'est', 'à la fenêtre et observe les oiseaux.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-ani-101', 1, T, 'Les flamants roses', 'sont', 'debout sur une seule patte.'),
    S('h2-ani-102', 1, T, 'Les chatons', 'sont', 'nés dans le grenier.'),
    S('h2-ani-103', 1, T, 'Le cochon prend', 'son', 'bain de boue.'),
    S('h2-ani-104', 1, T, 'Le chat lèche', 'son', 'pelage avec soin.'),
    O('h2-ani-105', 1, T, 'Les marmottes', 'ont', 'creusé un long tunnel.'),
    O('h2-ani-106', 1, T, 'Les loups', 'ont', 'adopté Mowgli, le petit d\'homme.'),
    O('h2-ani-107', 1, T, 'En forêt,', 'on', 'peut observer des traces de chevreuil.'),
    O('h2-ani-108', 1, T, '', 'On', 'dit que les éléphants ont une excellente mémoire.'),
    S('h2-ani-109', 1, T, 'Les fourmis', 'sont', 'très organisées dans leur fourmilière.'),

    // Palier 2 : son / sont, à écrire
    S('h2-ani-201', 2, T, 'Les manchots empereurs, malgré leurs ailes,', 'sont', 'incapables de voler.'),
    S('h2-ani-202', 2, T, 'La jument galope à côté de', 'son', 'poulain.'),
    S('h2-ani-203', 2, T, 'Au printemps, les papillons du jardin', 'sont', 'attirés par les fleurs de lilas.'),
    S('h2-ani-204', 2, T, 'Le chiot mordille sans arrêt', 'son', 'vieux jouet en caoutchouc.'),
    S('h2-ani-205', 2, T, 'Les ours bruns de la montagne', 'sont', 'gourmands de miel et de baies.'),
    S('h2-ani-206', 2, T, 'Le berger appelle', 'son', 'chien d\'un coup de sifflet.'),
    S('h2-ani-207', 2, T, 'Les grenouilles de la mare', 'sont', 'vertes comme les nénuphars.'),
    S('h2-ani-208', 2, T, 'Chaque soir, mon frère brosse', 'son', 'cheval.'),
    S('h2-ani-209', 2, T, 'Les paresseux', 'sont', 'si lents que des algues poussent sur leur pelage.'),

    // Palier 3 : on / ont, à écrire
    O('h2-ani-301', 3, T, 'Les castors, grâce au fer contenu dans leur émail,', 'ont', 'des dents orange très solides.'),
    O('h2-ani-302', 3, T, 'Quand les poules ont fini de picorer,', 'on', 'ramasse les œufs encore tièdes.'),
    O('h2-ani-303', 3, T, 'Les hirondelles, revenues d\'Afrique,', 'ont', 'refait leur nid sous le toit de la grange.'),
    O('h2-ani-304', 3, T, 'Le soir, près de l\'étang,', 'on', 'entend chanter les grenouilles.'),
    O('h2-ani-305', 3, T, 'Les élèves, aidés par le jardinier,', 'ont', 'installé des nichoirs dans la cour.'),
    O('h2-ani-306', 3, T, 'Avec des jumelles,', 'on', 'observe les oiseaux sans les déranger.'),
    O('h2-ani-307', 3, T, 'Les girafes, qui broutent les acacias épineux,', 'ont', 'une langue très longue, de couleur sombre.'),
    O('h2-ani-308', 3, T, 'Quand', 'on', 'caresse un lapin, il faut être très doux.'),
    O('h2-ani-309', 3, T, 'Les chiens de traîneau, infatigables,', 'ont', 'besoin de beaucoup d\'exercice.'),

    // Palier 4 : pièges
    S('h2-ani-401', 4, T, 'Les faons', 'sont', '-ils nés au printemps ?'),
    O('h2-ani-402', 4, T, '', 'Ont', '-ils vu le héron près de la rivière ?'),
    S('h2-ani-403', 4, T, 'Où', 'sont', 'passés les moutons qui broutaient dans le pré du haut ?'),
    S('h2-ani-404', 4, T, 'Le lapin dresse', 'son', 'oreille gauche.'),
    S('h2-ani-405', 4, T, 'La jument retrouve', 'son', 'écurie après la balade.'),
    O('h2-ani-406', 4, T, 'Mes amis et moi,', 'on', 'a nourri les chèvres de la ferme.'),
    O('h2-ani-407', 4, T, 'Mes cousins disent qu\'', 'on', 'voit des marmottes là-haut.'),
    O('h2-ani-408', 4, T, 'Grâce au vétérinaire,', 'on', 'a soigné la patte du chat.'),
    O('h2-ani-409', 4, T, 'Les poussins', 'ont', 'tous suivi leur mère jusqu\'à la mare.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-ani-101', 1, T, 'Préfères-tu les chats', 'ou', 'les chiens ?'),
    U('h3-ani-102', 1, T, 'Montre-moi', 'où', 'vit le blaireau.'),
    U('h3-ani-103', 1, T, 'Voici la grotte', 'où', 'dorment les chauves-souris.'),
    U('h3-ani-104', 1, T, 'La mésange mange des graines', 'ou', 'de petits insectes.'),
    C('h3-ani-105', 1, T, 'Le chat', 'se', 'lèche les pattes après le repas.'),
    C('h3-ani-106', 1, T, 'Winnie et Porcinet', 'se', 'promènent dans la Forêt des Cent Acres.'),
    C('h3-ani-107', 1, T, '', 'Ce', 'petit renard roux a l\'air très curieux.'),
    C('h3-ani-108', 1, T, 'Regarde', 'ce', 'papillon aux ailes bleues !'),
    U('h3-ani-109', 1, T, '', 'Où', 'se cache le hérisson pendant la journée ?'),
    C('h3-ani-110', 1, T, 'Les loutres de mer', 'se', 'tiennent par la patte en dormant.'),

    // Palier 2 : ou / où, à écrire
    U('h3-ani-201', 2, T, 'D\'', 'où', 'viennent les oies qui passent au-dessus de nous ?'),
    U('h3-ani-202', 2, T, 'Veux-tu donner du foin', 'ou', 'des carottes au poney ?'),
    U('h3-ani-203', 2, T, 'Le saumon retourne dans la rivière', 'où', 'il est né.'),
    U('h3-ani-204', 2, T, 'Le perroquet de mon oncle est-il vert', 'ou', 'bleu ?'),
    U('h3-ani-205', 2, T, 'Les oisillons restent au nid jusqu\'au jour', 'où', 'ils savent voler.'),
    U('h3-ani-206', 2, T, 'Les coccinelles ont deux, sept', 'ou', 'même vingt-deux points.'),
    U('h3-ani-207', 2, T, 'Sais-tu', 'où', 'les tortues de mer pondent leurs œufs ?'),
    U('h3-ani-208', 2, T, 'La chouette chasse au crépuscule', 'ou', 'en pleine nuit.'),
    U('h3-ani-209', 2, T, 'Les chèvres grimpent partout', 'où', 'elles trouvent de l\'herbe tendre.'),
    U('h3-ani-210', 2, T, 'Le chameau a-t-il deux bosses', 'ou', 'une seule ?'),

    // Palier 3 : ce / se, à écrire
    C('h3-ani-301', 3, T, 'Mon vieux matou, après sa promenade,', 'se', 'roule en boule près du radiateur.'),
    C('h3-ani-302', 3, T, 'J\'adore', 'ce', 'petit chiot aux grandes oreilles tombantes.'),
    C('h3-ani-303', 3, T, 'Les canards, au bord de l\'étang,', 'se', 'lissent soigneusement les plumes avec leur bec.'),
    C('h3-ani-304', 3, T, '', 'Ce', 'matin, les poules ont pondu six œufs.'),
    C('h3-ani-305', 3, T, 'Enfermée dans sa chrysalide, la chenille', 'se', 'transforme lentement en papillon.'),
    C('h3-ani-306', 3, T, 'Le guide nous montre', 'ce', 'martin-pêcheur au bord de l\'eau.'),
    C('h3-ani-307', 3, T, 'Les écureuils', 'se', 'poursuivent en jouant autour du tronc.'),
    C('h3-ani-308', 3, T, 'Nous suivons', 'ce', 'sentier pour observer les bouquetins.'),
    C('h3-ani-309', 3, T, 'Contrairement à nous, les chevaux', 'se', 'reposent souvent debout.'),
    C('h3-ani-310', 3, T, 'Dans', 'ce', 'terrier vit toute une famille de lapins.'),

    // Palier 4 : pièges
    U('h3-ani-401', 4, T, 'Je me souviens du jour', 'où', 'nous avons adopté notre chat.'),
    U('h3-ani-402', 4, T, '', 'Où', 'vit le panda roux dans la nature ?'),
    C('h3-ani-403', 4, T, 'Le renard creuse un terrier pour', 'se', 'reposer pendant la journée.'),
    C('h3-ani-404', 4, T, 'Le soigneur nous explique', 'ce', 'que mangent les pandas.'),
    C('h3-ani-405', 4, T, 'Le perroquet répète tout', 'ce', 'qu\'il entend.'),
    U('h3-ani-406', 4, T, 'Au moment', 'où', 'le soleil se lève, le coq chante.'),
    C('h3-ani-407', 4, T, 'Les chats aiment', 'se', 'cacher dans les cartons.'),
    U('h3-ani-408', 4, T, '', 'Où', 'as-tu vu ce joli pivert ?'),
    U('h3-ani-409', 4, T, 'Les ours dorment', 'ou', 'se reposent beaucoup pendant l\'hiver.'),
    C('h3-ani-410', 4, T, 'Les enfants observent', 'ce', 'qui bouge dans la mare.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-ani-101', 1, T, 'Le petit garçon caresse', 'la', 'chèvre de son voisin.'),
    L('h4-ani-102', 1, T, 'La mouette ? Je', 'la', 'vois voler au-dessus du port.'),
    L('h4-ani-103', 1, T, 'Les vaches rentrent à l\'étable quand', 'la', 'nuit tombe.'),
    L('h4-ani-104', 1, T, 'Ma voisine a un chien très sage : elle', 'l\'a', 'promené toute la matinée.'),
    L('h4-ani-105', 1, T, 'Ce nichoir, mon père', 'l\'a', 'fabriqué avec des planches.'),
    L('h4-ani-106', 1, T, 'Le hérisson se cache', 'là', ', sous le tas de bois.'),
    L('h4-ani-107', 1, T, 'Les canards se rassemblent', 'là', 'où l\'eau est calme.'),
    L('h4-ani-108', 1, T, 'Regarde', 'là', '-haut : un aigle tourne dans le ciel !'),
    L('h4-ani-109', 1, T, 'Après avoir galopé tout l\'après-midi, le poulain se sent', 'las', 'mais heureux.'),
    L('h4-ani-110', 1, T, 'Le pic tambourine sur', 'la', 'branche d\'un vieux chêne.'),

    // Palier 2 : la / l'a / là, à écrire
    L('h4-ani-201', 2, T, 'Ce chaton tout gris vient du refuge où ma tante', 'l\'a', 'adopté.'),
    L('h4-ani-202', 2, T, 'La tortue avance lentement vers', 'la', 'salade.'),
    L('h4-ani-203', 2, T, 'Où est l\'os ? Le chien', 'l\'a', 'enterré au fond du jardin.'),
    L('h4-ani-204', 2, T, 'Pose la gamelle', 'là', ', près de la porte.'),
    L('h4-ani-205', 2, T, 'Une coccinelle se pose sur ma main et je', 'la', 'laisse grimper sur mon doigt.'),
    L('h4-ani-206', 2, T, 'Les fourmis passent par', 'là', 'pour rejoindre leur fourmilière.'),
    L('h4-ani-207', 2, T, 'Le blaireau sort de son terrier à', 'la', 'tombée du jour.'),
    L('h4-ani-208', 2, T, 'Lucas a vu un papillon rare et il', 'l\'a', 'photographié.'),
    L('h4-ani-209', 2, T, 'Les biches broutent', 'là', ', au bord de la clairière.'),
    L('h4-ani-210', 2, T, 'Cette jolie plume, je', 'la', 'garde dans ma boîte à trésors.'),

    // Palier 3 : leur / leurs, à écrire
    R('h4-ani-301', 3, T, 'Les poules ont faim : je', 'leur', 'donne du grain.'),
    R('h4-ani-302', 3, T, 'Les élèves posent des questions à la vétérinaire, qui', 'leur', 'répond avec patience.'),
    R('h4-ani-303', 3, T, 'Mes lapins adorent le persil, alors je', 'leur', 'en apporte souvent.'),
    R('h4-ani-304', 3, T, 'Quand les moutons s\'éloignent, le chien de berger', 'leur', 'montre le chemin.'),
    R('h4-ani-305', 3, T, 'Avant l\'hiver, les écureuils enterrent', 'leurs', 'provisions un peu partout dans la forêt.'),
    R('h4-ani-306', 3, T, 'Les cygnes promènent', 'leurs', 'petits sur le lac.'),
    R('h4-ani-307', 3, T, 'Quand ils sautent d\'un mur, les chats retombent presque toujours sur', 'leurs', 'quatre pattes.'),
    R('h4-ani-308', 3, T, 'Les abeilles retournent toujours à', 'leur', 'ruche.', 'Devant un nom au singulier (une seule ruche), « leur » ne prend pas de s.'),
    R('h4-ani-309', 3, T, 'Les fourmis travaillent ensemble pour agrandir', 'leur', 'fourmilière.', 'Devant un nom au singulier (une seule fourmilière), « leur » ne prend pas de s.'),
    R('h4-ani-310', 3, T, 'Les loups hurlent pour retrouver', 'leur', 'meute.', 'Devant un nom au singulier (une seule meute), « leur » ne prend pas de s.'),

    // Palier 4 : pièges, tout mélangé
    L('h4-ani-401', 4, T, 'Notre chatte s\'était blessée à la patte : le vétérinaire', 'l\'a', 'soignée avec beaucoup de douceur.', 'On peut dire « le vétérinaire l\'avait soignée » : c\'est donc « l\'a », même si le participe s\'accorde au féminin avec « l\' » (la chatte).'),
    L('h4-ani-402', 4, T, 'Quand le poulain est né, la fermière', 'l\'a', 'aussitôt appelé Caramel.'),
    L('h4-ani-403', 4, T, 'Les flamants roses vivent', 'là', '-bas, dans les marais de Camargue.'),
    R('h4-ani-404', 4, T, 'Les chevaux avaient soif, alors je', 'leur', 'ai donné de l\'eau fraîche.'),
    L('h4-ani-405', 4, T, 'Mamie', 'l\'a', 'regardé longtemps, ce merle si confiant.'),
    L('h4-ani-406', 4, T, 'Une hirondelle chante sur le fil : Léo', 'la', 'regarde avec ses jumelles.'),
    R('h4-ani-407', 4, T, 'Les jeunes cigognes battent', 'leurs', 'ailes avant leur premier envol.'),
    R('h4-ani-408', 4, T, 'Les élèves ont nettoyé la cage des cochons d\'Inde et', 'leur', 'ont donné des pissenlits.'),
    R('h4-ani-409', 4, T, 'Les apiculteurs ouvrent', 'leurs', 'ruches avec douceur.'),
    L('h4-ani-410', 4, T, 'Le hibou ? Mon grand-père', 'l\'a', 'entendu hululer cette nuit.')
  ]);
})();
