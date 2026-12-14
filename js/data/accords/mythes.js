/** Thème mythes : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mythes';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 (QCM) : pluriels en s, -eau et -eu en x, -al en -aux, et deux singuliers
    P('a1-myt-101', 1, T, 'Les', 'dieu', 'dieux', 'grecs habitent sur le mont Olympe.', 'Après « les », le nom est au pluriel : « dieu » finit par -eu, il prend un x, des dieux.', ['dieus', 'dieu', 'dieuxs']),
    P('a1-myt-102', 1, T, 'Pégase est un', 'cheval', 'cheval', 'ailé qui s\'envole jusqu\'à l\'Olympe.', 'Le petit mot devant le nom est « un » : il n\'y a qu\'un seul cheval, le nom reste au singulier.', ['chevaux', 'chevals', 'chevaus']),
    P('a1-myt-103', 1, T, 'Dans les légendes celtes, les', 'druide', 'druides', 'cueillent le gui sur les chênes.', 'Le petit mot « les » annonce plusieurs druides : le nom prend un s, comme la plupart des noms.', ['druide', 'druidex', 'druident']),
    P('a1-myt-104', 1, T, 'Odin possède deux', 'corbeau', 'corbeaux', 'qui lui rapportent les nouvelles du monde.', 'Après « deux », le nom est au pluriel : les noms en -eau prennent un x, des corbeaux.', ['corbeaus', 'corbeau', 'corbeauxs']),
    P('a1-myt-105', 1, T, 'Au bord du Nil, des', 'temple', 'temples', 'géants honorent le dieu Amon.', 'Le petit mot « des » montre qu\'il y en a plusieurs : « temple » prend un s au pluriel.', ['temple', 'templex', 'templent']),
    P('a1-myt-106', 1, T, 'Chaque matin, le', 'char', 'char', 'doré d\'Hélios traverse le ciel.', 'Le petit mot devant le nom est « le » : il s\'agit d\'un seul char, donc pas de s.', ['chars', 'charx', 'charent']),
    P('a1-myt-107', 1, T, 'Les', 'nymphe', 'nymphes', 'des forêts dansent autour des arbres.', 'Après « les », le nom « nymphe » est au pluriel : il prend un s, on écrit des nymphes.', ['nymphe', 'nymphex', 'nymphent']),
    P('a1-myt-108', 1, T, 'Les Grecs organisent des', 'jeu', 'jeux', 'en l\'honneur de Zeus à Olympie.', 'Le petit mot « des » annonce le pluriel : « jeu » finit par -eu, il prend donc un x, des jeux.', ['jeus', 'jeu', 'jeuxs']),
    P('a1-myt-109', 1, T, 'Le dieu forgeron travaille les', 'métal', 'métaux', 'précieux.', 'Après « les », le nom est au pluriel : les noms en -al font -aux, un métal, des métaux.', ['métals', 'métal', 'métauxs']),
    P('a1-myt-110', 1, T, 'Les', 'cadeau', 'cadeaux', 'des dieux aident Persée dans sa quête.', 'Le petit mot « les » annonce plusieurs cadeaux : les noms en -eau prennent un x au pluriel.', ['cadeaus', 'cadeau', 'cadeauxs']),
    // Palier 2 (saisie) : s régulier, -eau, -eu, -au en x
    P('a1-myt-201', 2, T, 'Dans la légende du roi Arthur, les', 'chevalier', 'chevaliers', 'se réunissent autour de la Table ronde.', 'Après « les », le nom « chevalier » est au pluriel : on ajoute simplement un s, des chevaliers.'),
    P('a1-myt-202', 2, T, 'Les Vikings racontent que des', 'géant', 'géants', 'vivent dans le pays de Jötunheim.', 'Le petit mot « des » annonce plusieurs géants : le nom prend un s au pluriel.'),
    P('a1-myt-203', 2, T, 'La couronne d\'Ariane porte des', 'joyau', 'joyaux', 'qui brillent comme des étoiles.', 'Après « des », le nom est au pluriel : les noms en -au prennent un x, un joyau, des joyaux.'),
    P('a1-myt-204', 2, T, 'Jason navigue avec ses', 'compagnon', 'compagnons', 'à bord du navire Argo.', 'Le petit mot « ses » montre qu\'il y a plusieurs compagnons : le nom prend un s.'),
    P('a1-myt-205', 2, T, 'Les Celtes allument de grands', 'feu', 'feux', 'pour la fête de Beltaine.', 'Après « de grands », le nom est au pluriel : « feu » finit par -eu, il prend un x, des feux.'),
    P('a1-myt-206', 2, T, 'Les', 'bateau', 'bateaux', 'des Vikings portent une tête de dragon à l\'avant.', 'Le petit mot « les » annonce le pluriel : les noms en -eau prennent un x, des bateaux.'),
    P('a1-myt-207', 2, T, 'Héraclès fait fuir les', 'oiseau', 'oiseaux', 'du lac Stymphale avec des cymbales de bronze.', 'Après « les », le nom « oiseau » est au pluriel : il finit par -eau, il prend un x, des oiseaux.'),
    P('a1-myt-208', 2, T, 'Thor traverse le ciel sur un char tiré par deux', 'bouc', 'boucs', 'magiques.', 'Le mot « deux » annonce plusieurs boucs : le nom prend un s au pluriel.'),
    P('a1-myt-209', 2, T, 'Le dieu égyptien Thot écrit sur des', 'rouleau', 'rouleaux', 'de papyrus.', 'Après « des », le nom est au pluriel : « rouleau » finit par -eau, il prend un x, des rouleaux.'),
    P('a1-myt-210', 2, T, 'Les', 'cyclope', 'cyclopes', 'fabriquent les éclairs de Zeus dans une forge.', 'Le petit mot « les » annonce plusieurs cyclopes : le nom prend un s, des cyclopes.'),
    // Palier 3 (saisie) : -al, -ail, -ou, noms invariables
    P('a1-myt-301', 3, T, 'Chaque année, des', 'festival', 'festivals', 'celtes racontent les légendes de Merlin.', 'Après « des », le nom est au pluriel : « festival » fait partie des exceptions en -al, il prend un s.'),
    P('a1-myt-302', 3, T, 'Héraclès accomplit douze', 'travail', 'travaux', 'pour le roi Eurysthée.', 'Après « douze », le nom est au pluriel : « travail » fait partie des mots en -ail qui font -aux, des travaux.'),
    P('a1-myt-303', 3, T, 'Le bouclier d\'Achille est décoré de mille', 'détail', 'détails', 'gravés par Héphaïstos.', 'Après « mille », le nom est au pluriel : « détail » prend simplement un s, comme la plupart des mots en -ail.'),
    P('a1-myt-304', 3, T, 'Le dragon Fafnir garde un trésor plein de', 'bijou', 'bijoux', 'en or.', 'Il y a plusieurs bijoux dans le trésor : « bijou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-myt-305', 3, T, 'La nuit, les', 'hibou', 'hiboux', 'chassent en silence dans la jungle de Mowgli.', 'Après « les », le nom est au pluriel : « hibou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-myt-306', 3, T, 'Deucalion et Pyrrha lancent des', 'caillou', 'cailloux', 'derrière eux pour faire naître un nouveau peuple.', 'Le petit mot « des » annonce le pluriel : « caillou » est l\'un des sept mots en -ou qui prennent un x.'),
    P('a1-myt-307', 3, T, 'Dans les légendes aborigènes, un grand serpent creuse des', 'trou', 'trous', 'où naissent les rivières.', 'Après « des », le nom est au pluriel : « trou » ne fait pas partie des sept mots en -ou avec x, il prend un s.'),
    P('a1-myt-308', 3, T, 'Devant les temples égyptiens, des allées de', 'sphinx', 'sphinx', 'accueillent les visiteurs.', 'Il y a plusieurs sphinx, mais le nom finit déjà par x : il ne change pas au pluriel.'),
    P('a1-myt-309', 3, T, 'Dans le désert égyptien, les', 'chacal', 'chacals', 'sont les animaux du dieu Anubis.', 'Après « les », le nom est au pluriel : « chacal » fait partie des exceptions en -al, il prend un s.'),
    P('a1-myt-310', 3, T, 'Athéna et Poséidon sont deux', 'rival', 'rivaux', 'qui veulent protéger la ville d\'Athènes.', 'Après « deux », le nom est au pluriel : « rival » suit la règle des noms en -al, qui font -aux.'),
    // Palier 4 (saisie) : nombres, petit mot éloigné, œil, chaque et aucun
    P('a1-myt-401', 4, T, 'Le géant Argos a cent', 'œil', 'yeux', 'qui ne dorment jamais en même temps.', 'Après « cent », le nom est au pluriel : « œil » change complètement et devient « yeux ».'),
    P('a1-myt-402', 4, T, 'Chaque cyclope n\'a qu\'un seul', 'œil', 'œil', 'au milieu du front.', 'Le petit mot devant le nom est « un seul » : il n\'y a qu\'un œil, le nom reste au singulier.'),
    P('a1-myt-403', 4, T, 'Le rusé Loki sait prendre plus d\'une', 'apparence', 'apparence', ': saumon, jument ou mouche.', 'Après « plus d\'une », le nom reste au singulier, même s\'il y a plusieurs apparences : il s\'accorde avec « une ».'),
    P('a1-myt-404', 4, T, 'Selon Homère, un millier de', 'navire', 'navires', 'grecs partent pour la ville de Troie.', 'Le mot « un » est un piège : « un millier » veut dire environ mille, il y a donc plusieurs navires, avec un s.'),
    P('a1-myt-405', 4, T, 'Les plus anciens', 'récit', 'récits', 'gallois racontent les aventures du roi Arthur.', 'Le petit mot « les » est un peu loin, mais il commande le nom : « récit » prend un s.'),
    P('a1-myt-406', 4, T, 'Ces deux immenses', 'taureau', 'taureaux', 'crachent du feu, mais Jason les attelle grâce à Médée.', 'Le petit mot « ces » est séparé du nom par « deux immenses » : le nom est au pluriel et prend un x.'),
    P('a1-myt-407', 4, T, 'Aucun', 'labyrinthe', 'labyrinthe', 'n\'est aussi compliqué que celui de Dédale.', 'Après « aucun », le nom reste au singulier : « aucun » veut dire « pas un seul ».'),
    P('a1-myt-408', 4, T, 'Chaque', 'muse', 'muse', 'protège un art : la musique, la danse ou la poésie.', 'Après « chaque », le nom reste toujours au singulier : on parle des muses une par une.'),
    P('a1-myt-409', 4, T, 'Le Parthénon, temple d\'Athéna, existe depuis près de deux mille cinq cents', 'an', 'ans', '.', '« Mille » ne prend jamais de s, mais le nom qui suit le nombre est bien au pluriel : deux mille cinq cents ans.'),
    P('a1-myt-410', 4, T, 'Le dieu romain Janus a deux faces : chacun de ses', 'visage', 'visages', 'regarde dans une direction différente.', 'Attention, « chacun de » n\'est pas « chaque » : on choisit un visage parmi plusieurs, donc « ses visages » reste au pluriel.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 (QCM) : les quatre formes de l'adjectif
    A('a2-myt-101', 1, T, 'Hermès porte des sandales', 'ailé', 'ailées', 'pour voler très vite.', 'L\'adjectif parle des « sandales » (féminin pluriel) : on ajoute un e et un s, ailées.', ['ailé', 'ailée', 'ailés']),
    A('a2-myt-102', 1, T, 'Ulysse est un roi', 'rusé', 'rusé', 'qui trouve toujours une solution.', 'L\'adjectif parle d\'« un roi » (masculin singulier) : il garde sa forme de départ, rusé.', ['rusée', 'rusés', 'rusées']),
    A('a2-myt-103', 1, T, 'Les Valkyries chevauchent des chevaux', 'puissant', 'puissants', 'à travers le ciel.', 'L\'adjectif parle des « chevaux » (masculin pluriel) : on ajoute seulement un s, puissants.', ['puissant', 'puissante', 'puissantes']),
    A('a2-myt-104', 1, T, 'Thor possède un marteau', 'lourd', 'lourd', 'qui revient toujours dans sa main.', 'L\'adjectif parle d\'« un marteau » (masculin singulier) : pas de e ni de s, lourd.', ['lourde', 'lourds', 'lourdes']),
    A('a2-myt-105', 1, T, 'Horus a des yeux', 'perçant', 'perçants', 'qui voient tout.', 'L\'adjectif parle des « yeux » (masculin pluriel) : on ajoute un s, perçants.', ['perçant', 'perçante', 'perçantes']),
    A('a2-myt-106', 1, T, 'Le roi Arthur reçoit une épée', 'brillant', 'brillante', 'nommée Excalibur.', 'L\'adjectif parle d\'« une épée » (féminin singulier) : on ajoute un e, brillante.', ['brillant', 'brillants', 'brillantes']),
    A('a2-myt-107', 1, T, 'Merlin se promène dans la forêt', 'profond', 'profonde', 'de Brocéliande.', 'L\'adjectif parle de « la forêt » (féminin singulier) : on ajoute un e, profonde.', ['profond', 'profonds', 'profondes']),
    A('a2-myt-108', 1, T, 'Le dieu Râ navigue sur une barque', 'doré', 'dorée', 'à travers le ciel.', 'L\'adjectif parle d\'« une barque » (féminin singulier) : on ajoute un e, dorée.', ['doré', 'dorés', 'dorées']),
    A('a2-myt-109', 1, T, 'La licorne a une corne', 'pointu', 'pointue', 'sur le front.', 'L\'adjectif parle d\'« une corne » (féminin singulier) : on ajoute un e, pointue.', ['pointu', 'pointus', 'pointues']),
    A('a2-myt-110', 1, T, 'Les nains nordiques sont des forgerons', 'adroit', 'adroits', 'qui fabriquent des trésors.', 'L\'adjectif parle des « forgerons » (masculin pluriel) : on ajoute un s, adroits.', ['adroit', 'adroite', 'adroites']),
    // Palier 2 (saisie) : féminin en +e, pluriel en +s
    A('a2-myt-201', 2, T, 'Les korrigans de Bretagne portent des chapeaux', 'pointu', 'pointus', 'et dansent sous la lune.', 'L\'adjectif parle des « chapeaux » (masculin pluriel) : on ajoute un s, pointus.'),
    A('a2-myt-202', 2, T, 'Les Aztèques admirent les plumes', 'éclatant', 'éclatantes', 'du serpent Quetzalcoatl.', 'L\'adjectif parle des « plumes » (féminin pluriel) : on ajoute un e et un s, éclatantes.'),
    A('a2-myt-203', 2, T, 'Les chats sont les animaux', 'préféré', 'préférés', 'de la déesse Bastet.', 'L\'adjectif parle des « animaux » (masculin pluriel) : on ajoute un s, préférés.'),
    A('a2-myt-204', 2, T, 'Iris, la messagère des dieux, laisse derrière elle une traînée', 'coloré', 'colorée', 'dans le ciel.', 'L\'adjectif parle d\'« une traînée » (féminin singulier) : on ajoute un e, colorée.'),
    A('a2-myt-205', 2, T, 'Yggdrasil est un frêne', 'géant', 'géant', 'qui relie les neuf mondes.', 'L\'adjectif parle d\'« un frêne » (masculin singulier) : il garde sa forme de départ, géant.'),
    A('a2-myt-206', 2, T, 'Les Muses ont des voix', 'charmant', 'charmantes', 'qui enchantent l\'Olympe.', 'L\'adjectif parle des « voix » (féminin pluriel) : on ajoute un e et un s, charmantes.'),
    A('a2-myt-207', 2, T, 'Osiris est souvent peint avec une peau', 'vert', 'verte', ', signe du retour de la nature.', 'L\'adjectif de couleur parle d\'« une peau » (féminin singulier) : on ajoute un e, verte.'),
    A('a2-myt-208', 2, T, 'Déméter fait pousser des moissons', 'abondant', 'abondantes', 'dans les champs.', 'L\'adjectif parle des « moissons » (féminin pluriel) : on ajoute un e et un s, abondantes.'),
    A('a2-myt-209', 2, T, 'Bragi, le dieu nordique de la poésie, récite des vers', 'parfait', 'parfaits', 'devant les autres dieux.', 'L\'adjectif parle des « vers » (masculin pluriel) : on ajoute un s, parfaits.'),
    A('a2-myt-210', 2, T, 'Dédale construit un labyrinthe aux couloirs', 'étroit', 'étroits', 'pour le roi Minos.', 'L\'adjectif parle des « couloirs » (masculin pluriel), pas du labyrinthe : on ajoute un s, étroits.'),
    // Palier 3 (saisie) : féminins et pluriels irréguliers
    A('a2-myt-301', 3, T, 'La Toison d\'or est une laine', 'merveilleux', 'merveilleuse', 'que Jason rapporte en Grèce.', 'L\'adjectif parle d\'« une laine » (féminin singulier) : -eux devient -euse, merveilleuse.'),
    A('a2-myt-302', 3, T, 'Grâce à ses sandales', 'léger', 'légères', ', Hermès file à travers le ciel.', 'L\'adjectif parle des « sandales » (féminin pluriel) : -er devient -ère, puis on ajoute un s, légères.'),
    A('a2-myt-303', 3, T, 'La musique d\'Orphée est si', 'doux', 'douce', 'que les rochers se mettent à bouger.', 'L\'adjectif parle de « la musique » (féminin singulier) : « doux » devient « douce » au féminin.'),
    A('a2-myt-304', 3, T, 'Pégase a une crinière', 'blanc', 'blanche', 'qui flotte dans le vent.', 'L\'adjectif parle d\'« une crinière » (féminin singulier) : « blanc » devient « blanche » au féminin.'),
    A('a2-myt-305', 3, T, 'Les nains offrent à Sif une chevelure', 'long', 'longue', 'en fils d\'or.', 'L\'adjectif parle d\'« une chevelure » (féminin singulier) : « long » devient « longue », avec un u.'),
    A('a2-myt-306', 3, T, 'Les fées', 'gentil', 'gentilles', 'des légendes celtes aident souvent les voyageurs.', 'L\'adjectif parle des « fées » (féminin pluriel) : « gentil » double son l au féminin, gentilles.'),
    A('a2-myt-307', 3, T, 'Sur l\'Olympe, Apollon joue de', 'beau', 'belles', 'mélodies à la lyre.', 'L\'adjectif parle des « mélodies » (féminin pluriel) : « beau » devient « belle », puis prend un s.'),
    A('a2-myt-308', 3, T, 'Une', 'vieux', 'vieille', 'dame nommée Baucis accueille Zeus et Hermès dans sa maison.', 'L\'adjectif parle d\'« une dame » (féminin singulier) : « vieux » devient « vieille » au féminin.'),
    A('a2-myt-309', 3, T, 'Les dieux', 'principal', 'principaux', 'de l\'Olympe sont au nombre de douze.', 'L\'adjectif parle des « dieux » (masculin pluriel) : les adjectifs en -al font -aux, principaux.'),
    A('a2-myt-310', 3, T, 'Hermès offre une lyre', 'neuf', 'neuve', 'à son frère Apollon.', 'L\'adjectif parle d\'« une lyre » (féminin singulier) : « neuf » devient « neuve » au féminin.'),
    // Palier 4 (saisie) : attribut, adjectif éloigné ou placé avant, masculin et féminin ensemble
    A('a2-myt-401', 4, T, 'Quand Perséphone remonte sur la terre, les prairies deviennent', 'vert', 'vertes', 'et pleines de fleurs.', 'Après « deviennent », l\'adjectif parle des « prairies » (féminin pluriel) : on ajoute e et s, vertes.'),
    A('a2-myt-402', 4, T, 'Au coucher du soleil, les nuages autour du char d\'Hélios deviennent', 'orange', 'orange', 'et roses.', '« Orange » est aussi le nom d\'un fruit : comme adjectif de couleur, il reste invariable, alors que « rose » s\'accorde.'),
    A('a2-myt-403', 4, T, 'La statue d\'Athéna, au Parthénon, est', 'grand', 'grande', 'comme un immeuble de quatre étages.', 'Après « est », l\'adjectif parle de « la statue » (féminin singulier), loin devant : on ajoute un e.'),
    A('a2-myt-404', 4, T, 'Les ailes de Pégase, qui l\'emportent jusqu\'à l\'Olympe, sont', 'blanc', 'blanches', 'comme la neige.', 'L\'adjectif parle des « ailes » (féminin pluriel), loin au début : blanc devient blanche, avec un s.'),
    A('a2-myt-405', 4, T, 'Dans la mythologie nordique, les', 'premier', 'premiers', 'humains s\'appellent Ask et Embla.', 'L\'adjectif est placé avant le nom « humains » (masculin pluriel) : il prend un s, premiers.'),
    A('a2-myt-406', 4, T, 'Apollon et sa sœur Artémis sont', 'jumeau', 'jumeaux', '.', 'Un masculin (Apollon) et un féminin (Artémis) ensemble : l\'adjectif va au masculin pluriel, jumeaux.'),
    A('a2-myt-407', 4, T, 'Odin et Frigg sont', 'savant', 'savants', 'et connaissent l\'avenir.', 'Un masculin (Odin) et un féminin (Frigg) ensemble : l\'adjectif se met au masculin pluriel, savants.'),
    A('a2-myt-408', 4, T, 'Le dragon et la licorne sont des créatures', 'fabuleux', 'fabuleuses', 'des légendes.', 'L\'adjectif parle de « créatures » (féminin pluriel), le nom juste devant : -eux devient -euses.'),
    A('a2-myt-409', 4, T, 'Du haut de l\'Olympe, les villes grecques semblent', 'petit', 'petites', 'comme des fourmis.', 'Après « semblent », l\'adjectif parle des « villes » (féminin pluriel) : on ajoute e et s, petites.'),
    A('a2-myt-410', 4, T, 'Les', 'nombreux', 'nombreuses', 'aventures d\'Ulysse forment le récit de l\'Odyssée.', 'L\'adjectif est placé avant le nom « aventures » (féminin pluriel) : -eux devient -euses.')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 (QCM) : sujet juste devant le verbe
    V('a3-myt-101', 1, T, 'Les conteurs finlandais', 'chanter', 'chantent', 'les vers du Kalevala.', '« Les conteurs finlandais » est au pluriel (ils) : le verbe prend -ent, ils chantent.', ['chante', 'chantes', 'chanter']),
    V('a3-myt-102', 1, T, 'Hermès', 'porter', 'porte', 'les messages des dieux.', 'Le sujet « Hermès » est au singulier (il) : le verbe finit par -e, il porte.', ['portes', 'portent', 'porter']),
    V('a3-myt-103', 1, T, 'Tu', 'trouver', 'trouves', 'la sortie du labyrinthe grâce au fil d\'Ariane.', 'Le sujet est « tu » : le verbe prend un s à la fin, tu trouves.', ['trouve', 'trouvent', 'trouver']),
    V('a3-myt-104', 1, T, 'Nous', 'admirer', 'admirons', 'les hiéroglyphes du temple de Karnak.', 'Le sujet est « nous » : le verbe se termine par -ons, nous admirons.', ['admirer', 'admirez', 'admirent']),
    V('a3-myt-105', 1, T, 'Vous', 'écouter', 'écoutez', 'la légende de la Table ronde.', 'Le sujet est « vous » : le verbe se termine par -ez, vous écoutez.', ['écouter', 'écoutes', 'écoutent']),
    V('a3-myt-106', 1, T, 'Les Valkyries', 'galoper', 'galopent', 'au-dessus des nuages.', '« Les Valkyries » est au pluriel (elles) : le verbe prend -ent, elles galopent.', ['galope', 'galopes', 'galoper']),
    V('a3-myt-107', 1, T, 'Je', 'raconter', 'raconte', 'l\'histoire de Thor et de son marteau.', 'Le sujet est « je » : le verbe en -er se termine par -e, je raconte.', ['racontes', 'racontent', 'raconter']),
    V('a3-myt-108', 1, T, 'Le phénix', 'briller', 'brille', 'comme une flamme dans le ciel.', 'Le sujet « le phénix » est au singulier (il) : le verbe finit par -e, il brille.', ['brilles', 'brillent', 'briller']),
    V('a3-myt-109', 1, T, 'Les Nornes', 'arroser', 'arrosent', 'les racines de l\'arbre Yggdrasil.', '« Les Nornes » est au pluriel (elles) : le verbe prend -ent, elles arrosent.', ['arrose', 'arroses', 'arroser']),
    V('a3-myt-110', 1, T, 'Au Japon, on', 'fêter', 'fête', 'la déesse du Soleil, Amaterasu.', 'Le sujet est « on », qui se conjugue comme « il » : le verbe finit par -e, on fête.', ['fêtes', 'fêtent', 'fêter']),
    // Palier 2 (saisie) : verbes en -er avec tous les sujets
    V('a3-myt-201', 2, T, 'Je', 'rêver', 'rêve', 'de voler sur le dos de Pégase.', 'Le sujet est « je » : le verbe en -er se termine par -e, je rêve.'),
    V('a3-myt-202', 2, T, 'Tu', 'chercher', 'cherches', 'la Toison d\'or avec les Argonautes.', 'Le sujet est « tu » : le verbe prend un s à la fin, tu cherches.'),
    V('a3-myt-203', 2, T, 'Athéna aime les héros malins : elle', 'aider', 'aide', 'souvent Ulysse.', 'Le sujet est « elle », au singulier : le verbe en -er se termine par -e, elle aide.'),
    V('a3-myt-204', 2, T, 'On', 'raconter', 'raconte', 'que la fée Morgane vit sur l\'île d\'Avalon.', 'Le sujet « on » se conjugue comme « il » : le verbe se termine par -e, on raconte.'),
    V('a3-myt-205', 2, T, 'Nous', 'imaginer', 'imaginons', 'les couleurs du pont Bifröst qui mène à Asgard.', 'Le sujet est « nous » : le verbe se termine par -ons, nous imaginons.'),
    V('a3-myt-206', 2, T, 'Vous', 'jouer', 'jouez', 'de la flûte comme le dieu Pan.', 'Le sujet est « vous » : le verbe se termine par -ez, vous jouez.'),
    V('a3-myt-207', 2, T, 'Les nains ont du talent : ils', 'forger', 'forgent', 'le marteau de Thor.', 'Le sujet est « ils », au pluriel : le verbe prend -ent, même si on ne l\'entend pas.'),
    V('a3-myt-208', 2, T, 'Les Hespérides ont un jardin magnifique : elles', 'soigner', 'soignent', 'un pommier aux fruits d\'or.', 'Le sujet est « elles », au pluriel : le verbe prend -ent, elles soignent.'),
    V('a3-myt-209', 2, T, 'Le dieu indien Ganesh', 'aimer', 'aime', 'les gâteaux sucrés appelés modaks.', 'Le sujet « le dieu indien Ganesh » est au singulier (il) : le verbe finit par -e, il aime.'),
    V('a3-myt-210', 2, T, 'Les Égyptiens', 'représenter', 'représentent', 'le dieu Thot avec une tête d\'ibis.', '« Les Égyptiens » est au pluriel (ils) : le verbe prend -ent, ils représentent.'),
    // Palier 3 (saisie) : verbes fréquents des 2e et 3e groupes
    V('a3-myt-301', 3, T, 'Le dieu Râ', 'partir', 'part', 'chaque matin pour traverser le ciel en barque.', 'Le sujet « le dieu Râ » est au singulier (il) : « partir » donne « il part », avec un t.'),
    V('a3-myt-302', 3, T, 'Vous', 'vouloir', 'voulez', 'découvrir le secret du labyrinthe de Dédale ?', 'Le sujet est « vous » : le verbe « vouloir » se termine par -ez, vous voulez.'),
    V('a3-myt-303', 3, T, 'Je', 'lire', 'lis', 'les aventures de Thor dans un livre de légendes nordiques.', 'Le sujet est « je » : le verbe « lire » prend un s à la fin, je lis.'),
    V('a3-myt-304', 3, T, 'Les Argonautes', 'prendre', 'prennent', 'la mer pour trouver la Toison d\'or.', '« Les Argonautes » est au pluriel (ils) : « prendre » donne « ils prennent », avec deux n.'),
    V('a3-myt-305', 3, T, 'Tu', 'pouvoir', 'peux', 'résoudre l\'énigme du Sphinx si tu réfléchis bien.', 'Le sujet est « tu » : le verbe « pouvoir » se termine par un x, tu peux.'),
    V('a3-myt-306', 3, T, 'Nous', 'voir', 'voyons', 'la constellation d\'Orion dans le ciel d\'hiver.', 'Le sujet est « nous » : « voir » donne « nous voyons », avec un y et la terminaison -ons.'),
    V('a3-myt-307', 3, T, 'Les dieux nordiques', 'avoir', 'ont', 'une demeure magnifique appelée Asgard.', '« Les dieux nordiques » est au pluriel (ils) : le verbe « avoir » donne « ils ont ».'),
    V('a3-myt-308', 3, T, 'Le jeune Héraclès', 'grandir', 'grandit', 'très vite et devient très fort.', 'Le sujet « le jeune Héraclès » est au singulier (il) : « grandir » donne « il grandit », avec un t.'),
    V('a3-myt-309', 3, T, 'Les conteurs', 'dire', 'disent', 'que les licornes se cachent dans les forêts.', '« Les conteurs » est au pluriel (ils) : « dire » donne « ils disent », avec -ent.'),
    V('a3-myt-310', 3, T, 'Les élèves du centaure Chiron', 'venir', 'viennent', 'apprendre la médecine et la musique.', '« Les élèves » est au pluriel (ils) : « venir » donne « ils viennent », avec deux n.'),
    // Palier 4 (saisie) : inversion, éloignement, pronom complément, qui, deux sujets
    V('a3-myt-401', 4, T, 'Zeus et les autres dieux', 'habiter', 'habitent', 'au sommet de l\'Olympe.', 'Qui est-ce qui habite là ? « Zeus et les autres dieux » : plusieurs sujets réunis par « et », c\'est un pluriel, donc -ent.'),
    V('a3-myt-402', 4, T, 'Sur les branches d\'Yggdrasil', 'courir', 'court', 'un écureuil nommé Ratatosk.', 'Qui est-ce qui court ? « Un écureuil », placé après le verbe : singulier, donc il court.'),
    V('a3-myt-403', 4, T, 'Les sandales ailées du dieu Hermès', 'permettre', 'permettent', 'de voler très vite.', 'Le sujet est « les sandales », pas « Hermès » : il est au pluriel, donc elles permettent.'),
    V('a3-myt-404', 4, T, 'La voix des neuf Muses', 'enchanter', 'enchante', 'les dieux de l\'Olympe.', 'Le sujet est « la voix », pas « les Muses » : il est au singulier, donc elle enchante.'),
    V('a3-myt-405', 4, T, 'Athéna aime Ulysse et le', 'protéger', 'protège', 'pendant son voyage.', '« le » est devant le verbe, mais ce n\'est pas le sujet : le sujet est « Athéna », elle protège.'),
    V('a3-myt-406', 4, T, 'Selon les Grecs, les dieux nous', 'observer', 'observent', 'du haut de l\'Olympe.', '« nous » n\'est pas le sujet ici : le sujet est « les dieux », au pluriel, donc ils observent.'),
    V('a3-myt-407', 4, T, 'Je cherche les sept étoiles de la Grande Ourse et je les', 'compter', 'compte', 'une à une.', '« les » est devant le verbe, mais le sujet est « je » : pas de -ent, je compte.'),
    V('a3-myt-408', 4, T, 'J\'aime les Muses qui', 'inspirer', 'inspirent', 'les poètes et les musiciens.', '« qui » remplace « les Muses », au pluriel : le verbe prend -ent, elles inspirent.'),
    V('a3-myt-409', 4, T, 'Thor est le dieu qui', 'faire', 'fait', 'gronder le tonnerre.', '« qui » remplace « le dieu », au singulier : « faire » donne « il fait ».'),
    V('a3-myt-410', 4, T, 'Castor et Pollux', 'briller', 'brillent', 'dans la constellation des Gémeaux.', 'Deux sujets, « Castor et Pollux », cela fait « ils » : le verbe prend -ent, ils brillent.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 (QCM) : nom, adjectif ou verbe
    C('a4-myt-101', 1, T, 'Thor fait jaillir des', 'éclair', 'éclairs', 'avec son marteau.', 'Le petit mot « des » commande le nom : il y a plusieurs éclairs, donc on ajoute un s.', ['éclair', 'éclaires', 'éclairent']),
    C('a4-myt-102', 1, T, 'Le Sphinx a une tête', 'humain', 'humaine', 'et un corps de lion.', 'L\'adjectif parle d\'« une tête » (féminin singulier) : on ajoute un e, humaine.', ['humain', 'humains', 'humaines']),
    C('a4-myt-103', 1, T, 'Au Japon, les kitsune', 'être', 'sont', 'des renards rusés qui changent de forme.', 'Le sujet « les kitsune » est au pluriel (ils) : le verbe « être » donne « ils sont ».', ['est', 'es', 'être']),
    C('a4-myt-104', 1, T, 'L\'anneau d\'Odin fait naître huit', 'anneau', 'anneaux', 'en or.', 'Après « huit », le nom est au pluriel : les noms en -eau prennent un x, des anneaux.', ['anneaus', 'anneau', 'anneauxs']),
    C('a4-myt-105', 1, T, 'Le serpent Jörmungandr est si', 'long', 'long', 'qu\'il fait le tour de la Terre.', 'L\'adjectif parle du « serpent » (masculin singulier) : il garde sa forme de départ, long.', ['longue', 'longs', 'longues']),
    C('a4-myt-106', 1, T, 'Nous', 'finir', 'finissons', 'la lecture de l\'Odyssée ce soir.', 'Le sujet est « nous » : « finir » donne « nous finissons », avec -iss- et -ons.', ['finisons', 'finissent', 'finir']),
    C('a4-myt-107', 1, T, 'Poséidon file sur les vagues dans un char tiré par des', 'cheval', 'chevaux', 'marins.', 'Le petit mot « des » annonce le pluriel : « cheval » finit par -al, il devient « chevaux ».', ['chevals', 'cheval', 'chevaus']),
    C('a4-myt-108', 1, T, 'Les pommes d\'or des Hespérides sont', 'rond', 'rondes', 'et lumineuses.', 'Après « sont », l\'adjectif parle des « pommes » (féminin pluriel) : on ajoute e et s, rondes.', ['rond', 'ronde', 'ronds']),
    C('a4-myt-109', 1, T, 'Vous', 'aller', 'allez', 'visiter le temple d\'Athéna à Athènes.', 'Le sujet est « vous » : le verbe « aller » se termine par -ez, vous allez.', ['aller', 'vont', 'allons']),
    C('a4-myt-110', 1, T, 'Zeus est le', 'dieu', 'dieu', 'du ciel et de la foudre.', 'Le petit mot devant le nom est « le » : il n\'y a qu\'un seul dieu, donc pas de x.', ['dieux', 'dieus', 'dieuxs']),
    // Palier 2 (saisie) : groupes nominaux complets
    C('a4-myt-201', 2, T, 'Les Argonautes naviguent vers des', 'île', 'îles', 'lointaines et mystérieuses.', 'Le petit mot « des » annonce le pluriel : le nom « île » prend un s, comme ses adjectifs.'),
    C('a4-myt-202', 2, T, 'Le labyrinthe de Dédale cache des', 'couloir', 'couloirs', 'si nombreux que personne ne trouve la sortie.', 'Le petit mot « des » commande le nom : il y a plusieurs couloirs, on ajoute un s.'),
    C('a4-myt-203', 2, T, 'Les Égyptiens portent des amulettes', 'bleu', 'bleues', 'en forme de scarabée.', 'L\'adjectif de couleur parle des « amulettes » (féminin pluriel) : on ajoute e et s, bleues.'),
    C('a4-myt-204', 2, T, 'Dans la mythologie nordique, les', 'elfe', 'elfes', 'lumineux habitent le monde d\'Alfheim.', 'Le petit mot « les » annonce plusieurs elfes : le nom prend un s, des elfes lumineux.'),
    C('a4-myt-205', 2, T, 'En Bretagne, les', 'menhir', 'menhirs', 'géants se dressent dans les champs de Carnac.', 'Le petit mot « les » commande le nom : « menhir » prend un s, comme l\'adjectif géants.'),
    C('a4-myt-206', 2, T, 'Selon les Maoris, le héros Maui tire de l\'océan une', 'grand', 'grande', 'île avec son hameçon magique.', 'L\'adjectif, placé avant le nom, parle d\'« une île » (féminin singulier) : on ajoute un e.'),
    C('a4-myt-207', 2, T, 'Dans les légendes grecques, des', 'griffon', 'griffons', 'ailés gardent l\'or des montagnes.', 'Le petit mot « des » annonce le pluriel : le nom « griffon » prend un s, des griffons.'),
    C('a4-myt-208', 2, T, 'Les dragons chinois sont des créatures', 'bienveillant', 'bienveillantes', 'qui apportent la pluie.', 'L\'adjectif parle de « créatures » (féminin pluriel) : on ajoute un e et un s.'),
    C('a4-myt-209', 2, T, 'Au musée, des', 'tableau', 'tableaux', 'anciens montrent les dieux de l\'Olympe.', 'Le petit mot « des » annonce le pluriel : les noms en -eau prennent un x, des tableaux.'),
    C('a4-myt-210', 2, T, 'La harpe magique du dieu Dagda joue des mélodies', 'joyeux', 'joyeuses', 'ou apaisantes.', 'L\'adjectif parle des « mélodies » (féminin pluriel) : -eux devient -euses, joyeuses.'),
    // Palier 3 (saisie) : verbe avec un sujet complexe
    C('a4-myt-301', 3, T, 'Les plumes de l\'oiseau de feu', 'éclairer', 'éclairent', 'la nuit comme des lanternes.', 'Le sujet est « les plumes », pas « l\'oiseau » : il est au pluriel, donc elles éclairent.'),
    C('a4-myt-302', 3, T, 'Le groupe des Argonautes', 'naviguer', 'navigue', 'vers la Colchide.', 'Le sujet est « le groupe », au singulier : le verbe finit par -e, il navigue.'),
    C('a4-myt-303', 3, T, 'Le cortège des dauphins de Poséidon', 'accompagner', 'accompagne', 'le dieu de la mer sur les vagues.', 'Le sujet est « le cortège », pas « les dauphins » : il est au singulier, donc il accompagne.'),
    C('a4-myt-304', 3, T, 'Les cornes du dieu celte Cernunnos', 'ressembler', 'ressemblent', 'aux bois d\'un cerf.', 'Le sujet est « les cornes », au pluriel : le verbe prend -ent, elles ressemblent.'),
    C('a4-myt-305', 3, T, 'L\'aigle du roi des dieux', 'porter', 'porte', 'ses éclairs.', 'Le sujet est « l\'aigle », au singulier, pas « les dieux » : le verbe finit par -e, il porte.'),
    C('a4-myt-306', 3, T, 'Les douze travaux d\'Héraclès', 'demander', 'demandent', 'beaucoup de courage et de ruse.', 'Le sujet est « les douze travaux », au pluriel : le verbe prend -ent, ils demandent.'),
    C('a4-myt-307', 3, T, 'Le chaudron du dieu Dagda', 'nourrir', 'nourrit', 'chaque invité sans jamais se vider.', 'Le sujet est « le chaudron », au singulier : « nourrir » donne « il nourrit », avec un t.'),
    C('a4-myt-308', 3, T, 'Les histoires de la mythologie égyptienne', 'parler', 'parlent', 'souvent du Nil et du Soleil.', 'Le sujet est « les histoires », au pluriel : le verbe prend -ent, elles parlent.'),
    C('a4-myt-309', 3, T, 'Les cheveux d\'or de la déesse Sif', 'scintiller', 'scintillent', 'comme les blés en été.', 'Le sujet est « les cheveux », pas « la déesse » : il est au pluriel, donc ils scintillent.'),
    C('a4-myt-310', 3, T, 'Le chant des oiseaux de la déesse Rhiannon', 'endormir', 'endort', 'les voyageurs fatigués.', 'Le sujet est « le chant », au singulier, pas « les oiseaux » : « endormir » donne « il endort ».'),
    // Palier 4 (saisie) : pièges mélangés
    C('a4-myt-401', 4, T, 'Dans les eaux du Nil', 'nager', 'nagent', 'les crocodiles du dieu Sobek.', 'Qui est-ce qui nage ? « Les crocodiles », placés après le verbe : pluriel, donc ils nagent.'),
    C('a4-myt-402', 4, T, 'Au fond du lac', 'vivre', 'vit', 'la fée Viviane, amie de Merlin.', 'Qui est-ce qui vit là ? « La fée Viviane », placée après le verbe : singulier, donc elle vit.'),
    C('a4-myt-403', 4, T, 'Chaque Argonaute', 'ramer', 'rame', 'avec courage sur le navire Argo.', 'Après « chaque », le sujet est au singulier : le verbe finit par -e, il rame.'),
    C('a4-myt-404', 4, T, 'Thésée et Ariane sont', 'fier', 'fiers', 'de quitter ensemble l\'île de Crète.', 'Un masculin (Thésée) et un féminin (Ariane) ensemble : l\'adjectif va au masculin pluriel, fiers.'),
    C('a4-myt-405', 4, T, 'Le dragon chinois a des moustaches longues et', 'fin', 'fines', 'qui flottent au vent.', 'Les deux adjectifs parlent des « moustaches » (féminin pluriel) : comme longues, on écrit fines.'),
    C('a4-myt-406', 4, T, 'Les conseils que la déesse Athéna donne à Ulysse', 'aider', 'aident', 'le héros à rentrer chez lui.', 'Le sujet est « les conseils », loin devant le verbe : il est au pluriel, donc ils aident.'),
    C('a4-myt-407', 4, T, 'Dans le ciel, chaque', 'constellation', 'constellation', 'raconte une légende grecque.', 'Après « chaque », le nom reste au singulier, et le verbe « raconte » le confirme.'),
    C('a4-myt-408', 4, T, 'Thor et Loki', 'partir', 'partent', 'ensemble à l\'aventure au pays des géants.', 'Deux sujets, « Thor et Loki », cela fait « ils » : « partir » donne « ils partent ».'),
    C('a4-myt-409', 4, T, 'Osiris porte une couronne haute et', 'blanc', 'blanche', ', avec deux plumes sur les côtés.', 'Les deux adjectifs parlent d\'« une couronne » (féminin singulier) : blanc devient blanche.'),
    C('a4-myt-410', 4, T, 'Selon les Vikings, quatre', 'nain', 'nains', 'robustes et patients soutiennent le ciel.', 'Après « quatre », le nom est au pluriel : « nain » prend un s, comme ses adjectifs.')
  ]);
})();
