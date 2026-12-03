/** Thème aventure : phrases des terres 1 à 4 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'aventure';
  const P = LettresBank.form('acc-1', 'pluriel-nom');
  const A = LettresBank.form('acc-2', 'accord-adj');
  const V = LettresBank.form('acc-3', 'sujet-verbe');
  const C = LettresBank.form('acc-4', 'chaine');

  LettresBank.add('acc-1', [
    // Palier 1 : QCM
    P('a1-ave-101', 1, T, 'Les', 'explorateur', 'explorateurs', 'déplient la carte de Jim Hawkins sur un rocher plat.', 'Après « les », le nom est au pluriel : on ajoute un s à « explorateur ».', ['explorateur', 'explorateurx', 'explorateurent']),
    P('a1-ave-102', 1, T, 'Pour descendre la rivière, nous construisons deux', 'radeau', 'radeaux', 'en bambou.', 'Après « deux », le nom est au pluriel : « radeau » finit par -eau, il prend un x.', ['radeaus', 'radeau', 'radeauxs']),
    P('a1-ave-103', 1, T, 'Au campement, les enfants inventent des', 'jeu', 'jeux', 'avec des cailloux et des bâtons.', 'Après « des », le nom est au pluriel : « jeu » finit par -eu, il prend un x.', ['jeus', 'jeu', 'jeuxs']),
    P('a1-ave-104', 1, T, 'Au ranch, nous brossons les', 'poney', 'poneys', 'du club.', 'Après « les », le nom est au pluriel : on ajoute un s à « poney ».', ['poney', 'poneyx', 'poneyent']),
    P('a1-ave-105', 1, T, 'Mes', 'boussole', 'boussoles', 'indiquent le nord sans jamais se tromper.', 'Après « mes », le nom est au pluriel : on ajoute un s à « boussole ».', ['boussole', 'boussolex', 'boussolent']),
    P('a1-ave-106', 1, T, 'Les', 'randonneur', 'randonneurs', 'remplissent leur gourde à la source.', 'Après « les », le nom est au pluriel : on ajoute un s à « randonneur ».', ['randonneur', 'randonneurx', 'randonneurent']),
    P('a1-ave-107', 1, T, 'Au fond de la grotte, la guide nous montre un', 'trésor', 'trésor', 'caché sous les pierres.', 'Après « un », il n\'y en a qu\'un seul : le nom « trésor » reste au singulier, sans s.', ['trésors', 'trésorx', 'trésorent']),
    P('a1-ave-108', 1, T, 'Les', 'chameau', 'chameaux', 'traversent le désert en file indienne.', 'Après « les », le nom est au pluriel : « chameau » finit par -eau, il prend un x.', ['chameaus', 'chameau', 'chameauxs']),
    P('a1-ave-109', 1, T, 'Ces', 'sentier', 'sentiers', 'mènent au lac de montagne.', 'Après « ces », le nom est au pluriel : on ajoute un s à « sentier ».', ['sentier', 'sentierx', 'sentierent']),
    P('a1-ave-110', 1, T, 'Sur la plage de l\'île, les aventuriers ouvrent des', 'coffre', 'coffres', 'en bois sculpté.', 'Après « des », le nom est au pluriel : on ajoute un s à « coffre ».', ['coffre', 'coffrex', 'coffrent']),
    // Palier 2 : saisie, s, -eau, -eu, -au
    P('a1-ave-201', 2, T, 'Les', 'cabane', 'cabanes', 'du camp ont un toit de feuilles de palmier.', 'Après « les », le nom est au pluriel : on ajoute un s à « cabane ».'),
    P('a1-ave-202', 2, T, 'Au sommet, des', 'drapeau', 'drapeaux', 'colorés flottent au vent.', '« Des » annonce un pluriel : « drapeau » finit par -eau, il prend donc un x.'),
    P('a1-ave-203', 2, T, 'Le soir, les campeurs éteignent soigneusement les', 'feu', 'feux', 'de camp.', '« Les » annonce un pluriel : « feu » finit par -eu, il prend donc un x.'),
    P('a1-ave-204', 2, T, 'Dans le vieux coffre, Lina trouve des', 'joyau', 'joyaux', 'anciens et des pièces d\'or.', '« Des » annonce un pluriel : « joyau » finit par -au, il prend donc un x.'),
    P('a1-ave-205', 2, T, 'Avant l\'expédition dans le désert, Malik vérifie les', 'pneu', 'pneus', 'du camion.', 'Après « les », le nom est au pluriel : « pneu » est une exception des mots en -eu, il prend un s.'),
    P('a1-ave-206', 2, T, 'Les', 'oiseau', 'oiseaux', 'de la jungle chantent dès le lever du soleil.', '« Les » annonce un pluriel : « oiseau » finit par -eau, il prend donc un x.'),
    P('a1-ave-207', 2, T, 'Sur le Mississippi, Tom Sawyer salue deux', 'bateau', 'bateaux', 'à vapeur.', 'Après « deux », le nom est au pluriel : « bateau » finit par -eau, il prend un x.'),
    P('a1-ave-208', 2, T, 'Les exploratrices rangent les', 'carte', 'cartes', 'dans une pochette étanche.', 'Après « les », le nom est au pluriel : on ajoute un s à « carte ».'),
    P('a1-ave-209', 2, T, 'Le vent du désert ébouriffe les', 'cheveu', 'cheveux', 'de Nora.', '« Les » annonce un pluriel : « cheveu » finit par -eu, il prend donc un x.'),
    P('a1-ave-210', 2, T, 'Nous montons nos', 'tente', 'tentes', 'au bord de la rivière.', 'Après « nos », le nom est au pluriel : on ajoute un s à « tente ».'),
    // Palier 3 : saisie, -al, -ail, -ou, noms invariables
    P('a1-ave-301', 3, T, 'Nous explorons en canoë les', 'canal', 'canaux', 'de la mangrove.', '« Les » annonce un pluriel : « canal » finit par -al, il devient « canaux ».'),
    P('a1-ave-302', 3, T, 'Pour fêter le retour des explorateurs, le village organise deux', 'bal', 'bals', 'sur la place.', 'Après « deux », le nom est au pluriel : « bal » fait exception aux mots en -al, il prend un s.'),
    P('a1-ave-303', 3, T, 'Les', 'travail', 'travaux', 'de notre cabane dans l\'arbre avancent bien.', '« Les » annonce un pluriel : « travail » fait partie des mots en -ail qui deviennent -aux.'),
    P('a1-ave-304', 3, T, 'Sur la carte au trésor, Zoé repère les', 'détail', 'détails', 'importants.', '« Les » annonce un pluriel : « détail » prend simplement un s, comme la plupart des mots en -ail.'),
    P('a1-ave-305', 3, T, 'Le long du torrent, les enfants ramassent des', 'caillou', 'cailloux', 'lisses et brillants.', '« Des » annonce un pluriel : « caillou » fait partie des 7 mots en -ou qui prennent un x.'),
    P('a1-ave-306', 3, T, 'La nuit, au campement, on entend les', 'hibou', 'hiboux', 'dans les arbres.', '« Les » annonce un pluriel : « hibou » fait partie des 7 mots en -ou qui prennent un x.'),
    P('a1-ave-307', 3, T, 'Au flanc de la montagne, les marmottes creusent des', 'trou', 'trous', 'profonds.', '« Des » annonce un pluriel : « trou » n\'est pas un des 7 mots en -ou à x, il prend un s.'),
    P('a1-ave-308', 3, T, 'Dans la grotte, les explorateurs aperçoivent deux', 'souris', 'souris', 'grises.', 'Après « deux », le nom est au pluriel, mais « souris » finit déjà par un s : il ne change pas.'),
    P('a1-ave-309', 3, T, 'Le jury du concours de cabanes remet trois', 'prix', 'prix', 'aux équipes.', 'Après « trois », le nom est au pluriel, mais « prix » finit déjà par un x : il reste pareil.'),
    P('a1-ave-310', 3, T, 'Après la longue randonnée, Hugo se frotte les', 'genou', 'genoux', 'au bord du lac.', '« Les » annonce un pluriel : « genou » fait partie des 7 mots en -ou qui prennent un x.'),
    // Palier 4 : saisie, pièges
    P('a1-ave-401', 4, T, 'Masque sur le nez, les plongeurs de l\'expédition admirent les', 'corail', 'coraux', 'aux mille couleurs du lagon.', '« Les » annonce un pluriel : « corail » fait partie des rares mots en -ail qui deviennent -aux, comme « travail » et « vitrail ».'),
    P('a1-ave-402', 4, T, 'Dans la plaine australienne, nous apercevons deux', 'émeu', 'émeus', 'qui courent à toute vitesse.', 'Après « deux », le nom est au pluriel : « émeu » est une exception des mots en -eu, il prend un s, comme « pneu » et « bleu ».'),
    P('a1-ave-403', 4, T, 'Le guide traverse les très anciens', 'pont', 'ponts', 'de corde de la jungle.', 'Le petit mot « les » est un peu loin du nom, mais il commande : « pont » prend un s.'),
    P('a1-ave-404', 4, T, 'Dans le noir de la grotte, nos', 'œil', 'yeux', 's\'habituent peu à peu.', 'Après « nos », le nom est au pluriel : « œil » change complètement et devient « yeux ».'),
    P('a1-ave-405', 4, T, 'Avant de partir, chaque', 'exploratrice', 'exploratrice', 'vérifie sa lampe frontale.', 'Après « chaque », le nom reste au singulier, même si elles sont nombreuses : pas de s.'),
    P('a1-ave-406', 4, T, 'Ce matin, aucun', 'nuage', 'nuage', 'ne cache le sommet.', 'Après « aucun », le nom reste au singulier : « nuage » ne prend pas de s.'),
    P('a1-ave-407', 4, T, 'À la nuit tombée, dans la savane, les', 'chacal', 'chacals', 'rôdent autour du campement endormi.', '« Les » annonce un pluriel : « chacal » fait exception aux mots en -al, il prend un s, comme « bal » et « festival ».'),
    P('a1-ave-408', 4, T, 'Sur la carte, Léa entoure les trois mystérieux', 'tunnel', 'tunnels', 'de la montagne.', 'Les petits mots « les trois » sont loin du nom, mais ils commandent : « tunnel » prend un s.'),
    P('a1-ave-409', 4, T, 'Au monastère perché sur la falaise, la lumière du matin traverse les', 'vitrail', 'vitraux', 'de la chapelle.', '« Les » annonce un pluriel : « vitrail » ne prend pas simplement un s comme « détail », il devient « vitraux ».'),
    P('a1-ave-410', 4, T, 'Chaque', 'matin', 'matin', ', la cheffe d\'expédition consulte la météo.', 'Après « chaque », le nom reste au singulier : « matin » ne prend pas de s.')
  ]);

  LettresBank.add('acc-2', [
    // Palier 1 : QCM, les 4 formes de l'adjectif
    A('a2-ave-101', 1, T, 'Nous dormons dans une', 'petit', 'petite', 'cabane au bord du lac.', 'L\'adjectif parle de « cabane », un nom féminin singulier : on ajoute un e.', ['petit', 'petits', 'petites']),
    A('a2-ave-102', 1, T, 'Les perroquets', 'vert', 'verts', 'crient dans les grands arbres.', 'L\'adjectif parle de « perroquets », masculin pluriel : on ajoute un s.', ['vert', 'verte', 'vertes']),
    A('a2-ave-103', 1, T, 'Un vent', 'froid', 'froid', 'souffle sur le glacier.', 'L\'adjectif parle de « vent », masculin singulier : il reste tel quel, sans e ni s.', ['froide', 'froids', 'froides']),
    A('a2-ave-104', 1, T, 'Lou ramasse des pierres', 'noir', 'noires', 'au pied du volcan endormi.', 'L\'adjectif parle de « pierres », féminin pluriel : il prend un e et un s.', ['noir', 'noire', 'noirs']),
    A('a2-ave-105', 1, T, 'Les randonneuses suivent un sentier', 'étroit', 'étroit', 'le long de la falaise.', 'L\'adjectif parle de « sentier », masculin singulier : il reste « étroit », sans e ni s.', ['étroite', 'étroits', 'étroites']),
    A('a2-ave-106', 1, T, 'Nous découvrons une', 'grand', 'grande', 'grotte derrière la cascade.', 'L\'adjectif parle de « grotte », un nom féminin singulier : on ajoute un e.', ['grand', 'grands', 'grandes']),
    A('a2-ave-107', 1, T, 'Sur la plage, Noé ramasse des coquillages', 'rond', 'ronds', 'et lisses.', 'L\'adjectif parle de « coquillages », masculin pluriel : on ajoute un s.', ['rond', 'ronde', 'rondes']),
    A('a2-ave-108', 1, T, 'Les tentes', 'bleu', 'bleues', 'du campement se voient de loin.', 'L\'adjectif parle de « tentes », féminin pluriel : il prend un e et un s.', ['bleu', 'bleue', 'bleus']),
    A('a2-ave-109', 1, T, 'Les aventuriers portent des sacs', 'lourd', 'lourds', 'sur le dos.', 'L\'adjectif parle de « sacs », masculin pluriel : on ajoute un s.', ['lourd', 'lourde', 'lourdes']),
    A('a2-ave-110', 1, T, 'La guide allume une lampe', 'puissant', 'puissante', 'pour éclairer la galerie.', 'L\'adjectif parle de « lampe », un nom féminin singulier : on ajoute un e.', ['puissant', 'puissants', 'puissantes']),
    // Palier 2 : saisie, +e et +s
    A('a2-ave-201', 2, T, 'Nous campons au bord d\'une rivière', 'profond', 'profonde', 'et claire.', 'L\'adjectif parle de « rivière », un nom féminin singulier : on ajoute un e.'),
    A('a2-ave-202', 2, T, 'Devant nous se dressent de', 'haut', 'hautes', 'montagnes.', 'L\'adjectif parle de « montagnes », féminin pluriel : on ajoute un e et un s.'),
    A('a2-ave-203', 2, T, 'Pour traverser le marais, Mia enfile des bottes', 'imperméable', 'imperméables', '.', 'L\'adjectif parle de « bottes », au pluriel : il finit déjà par e, on ajoute seulement un s.'),
    A('a2-ave-204', 2, T, 'L\'exploratrice découvre une plage', 'désert', 'déserte', 'au bout de l\'île.', 'L\'adjectif parle de « plage », un nom féminin singulier : on ajoute un e.'),
    A('a2-ave-205', 2, T, 'Notre bateau longe des falaises', 'immense', 'immenses', 'couvertes d\'oiseaux.', 'L\'adjectif parle de « falaises », au pluriel : il finit déjà par e, on ajoute seulement un s.'),
    A('a2-ave-206', 2, T, 'Dans la jungle, Sam observe une grenouille', 'vert', 'verte', 'sur une feuille.', 'L\'adjectif parle de « grenouille », un nom féminin singulier : on ajoute un e.'),
    A('a2-ave-207', 2, T, 'Au milieu de la clairière pousse un arbre', 'géant', 'géant', 'aux racines énormes.', 'L\'adjectif parle de « arbre », masculin singulier : il reste « géant », sans e ni s.'),
    A('a2-ave-208', 2, T, 'Les guides racontent des histoires', 'amusant', 'amusantes', 'autour du feu.', 'L\'adjectif parle de « histoires », féminin pluriel : on ajoute un e et un s.'),
    A('a2-ave-209', 2, T, 'La nuit, nous admirons des étoiles', 'brillant', 'brillantes', 'au-dessus du désert.', 'L\'adjectif parle de « étoiles », féminin pluriel : on ajoute un e et un s.'),
    A('a2-ave-210', 2, T, 'Ma sœur dessine une carte', 'précis', 'précise', 'de la vallée.', 'L\'adjectif parle de « carte », un nom féminin singulier : on ajoute un e à « précis ».'),
    // Palier 3 : saisie, féminins et pluriels irréguliers
    A('a2-ave-301', 3, T, 'Une exploratrice', 'heureux', 'heureuse', 'plante son drapeau au sommet.', '« Exploratrice » est féminin singulier : « heureux » devient « heureuse », le x se change en -se.'),
    A('a2-ave-302', 3, T, 'Avant le départ, Yanis achète une boussole', 'neuf', 'neuve', 'et une gourde.', '« Boussole » est féminin singulier : « neuf » devient « neuve », le f se change en v.'),
    A('a2-ave-303', 3, T, 'Pour la randonnée, nous emportons une veste', 'léger', 'légère', 'et chaude.', '« Veste » est féminin singulier : « léger » devient « légère », avec un e et un accent grave.'),
    A('a2-ave-304', 3, T, 'Au musée de la marine, nous admirons une carte', 'ancien', 'ancienne', 'du monde.', '« Carte » est féminin singulier : « ancien » double son n et prend un e, « ancienne ».'),
    A('a2-ave-305', 3, T, 'Nous grimpons une', 'long', 'longue', 'pente jusqu\'au refuge.', '« Pente » est féminin singulier : « long » devient « longue », avec -gue.'),
    A('a2-ave-306', 3, T, 'Au cœur du désert, l\'oasis offre une eau', 'doux', 'douce', 'et fraîche.', '« Eau » est féminin singulier : « doux » devient « douce », le x se change en -ce.'),
    A('a2-ave-307', 3, T, 'Une', 'beau', 'belle', 'cascade tombe au fond de la vallée.', '« Cascade » est féminin singulier : « beau » change complètement et devient « belle ».'),
    A('a2-ave-308', 3, T, 'Grand-père raconte une', 'vieux', 'vieille', 'légende de la montagne.', '« Légende » est féminin singulier : « vieux » change complètement et devient « vieille ».'),
    A('a2-ave-309', 3, T, 'Une', 'gentil', 'gentille', 'guide nous montre le chemin du refuge.', '« Guide » est ici féminin, car on dit « une » : « gentil » double son l, « gentille ».'),
    A('a2-ave-310', 3, T, 'Les explorateurs étudient les oiseaux', 'tropical', 'tropicaux', 'de la forêt.', '« Oiseaux » est masculin pluriel : « tropical » finit par -al, il devient « tropicaux ».'),
    // Palier 4 : saisie, pièges
    A('a2-ave-401', 4, T, 'Au sommet de la montagne, les deux sœurs sont', 'joyeux', 'joyeuses', '!', 'Après « sont », l\'adjectif parle des « deux sœurs », féminin pluriel : « joyeux » devient « joyeuses ».'),
    A('a2-ave-402', 4, T, 'Au bord du sentier, Hugo ramasse des châtaignes', 'marron', 'marron', 'et brillantes.', '« Marron » est aussi le nom d\'un fruit : employé comme couleur, il reste invariable, sans e ni s, même après « châtaignes ».'),
    A('a2-ave-403', 4, T, 'À la tombée de la nuit, les dunes du désert deviennent', 'froid', 'froides', '.', 'Après « deviennent », l\'adjectif parle des « dunes », féminin pluriel : on ajoute un e et un s.'),
    A('a2-ave-404', 4, T, 'Les traces dans la neige,', 'frais', 'fraîches', 'et nettes, mènent jusqu\'au refuge.', 'L\'adjectif parle des « traces » (féminin pluriel), pas de « neige » : « frais » devient « fraîches ».'),
    A('a2-ave-405', 4, T, 'Le trésor des pirates de l\'île, très', 'ancien', 'ancien', ', dort sous le sable.', 'L\'adjectif parle du « trésor » (masculin singulier), pas de « l\'île » ni des « pirates » : « ancien ».'),
    A('a2-ave-406', 4, T, 'Depuis le sommet, nous admirons de', 'beau', 'beaux', 'paysages.', '« Beau » est placé avant « paysages », masculin pluriel : il devient « beaux », avec un x.'),
    A('a2-ave-407', 4, T, 'Au loin, on aperçoit les', 'premier', 'premières', 'lueurs du campement.', 'L\'adjectif est avant « lueurs », féminin pluriel : « premier » devient « premières ».'),
    A('a2-ave-408', 4, T, 'Après l\'averse, le sentier et la piste sont', 'glissant', 'glissants', '.', 'Un nom masculin (« sentier ») et un nom féminin (« piste ») : l\'adjectif va au masculin pluriel.'),
    A('a2-ave-409', 4, T, 'Le guide et la cuisinière du camp semblent', 'content', 'contents', 'du voyage.', 'Un nom masculin (« guide ») et un nom féminin (« cuisinière ») : l\'adjectif va au masculin pluriel.'),
    A('a2-ave-410', 4, T, 'L\'été prochain, au pied du glacier, nous bâtirons un', 'nouveau', 'nouvel', 'abri en pierre.', '« Abri » est masculin singulier, mais il commence par une voyelle : devant lui, « nouveau » devient « nouvel ».')
  ]);

  LettresBank.add('acc-3', [
    // Palier 1 : QCM, sujet juste devant le verbe
    V('a3-ave-101', 1, T, 'Les exploratrices', 'grimper', 'grimpent', 'jusqu\'au sommet de la colline.', '« Les exploratrices » est au pluriel : le verbe prend -ent, elles grimpent.', ['grimpe', 'grimpes', 'grimper']),
    V('a3-ave-102', 1, T, 'Le guide', 'montrer', 'montre', 'le chemin aux randonneurs.', '« Le guide » est au singulier, comme « il » : le verbe finit par -e, il montre.', ['montres', 'montrent', 'montrer']),
    V('a3-ave-103', 1, T, 'Pendant la randonnée, tu', 'porter', 'portes', 'la boussole.', 'Le sujet est « tu » : à toi tout seul, le verbe prend quand même un s à la fin, tu portes.', ['porte', 'portent', 'porter']),
    V('a3-ave-104', 1, T, 'Ce soir, nous', 'camper', 'campons', 'au pied de la grande dune.', 'Le sujet est « nous », c\'est-à-dire moi et d\'autres : le verbe se termine par -ons, nous campons.', ['campe', 'campent', 'camper']),
    V('a3-ave-105', 1, T, 'Au fond du volcan, Lidenbrock', 'allumer', 'allume', 'sa lampe.', '« Lidenbrock » est une seule personne, comme « il » : le verbe finit par -e, il allume.', ['allumes', 'allument', 'allumer']),
    V('a3-ave-106', 1, T, 'Dans mon carnet, je', 'dessiner', 'dessine', 'la carte de l\'île.', 'Avec « je », un verbe en -er finit par -e, sans s : je dessine.', ['dessines', 'dessinent', 'dessiner']),
    V('a3-ave-107', 1, T, 'Avec une lampe frontale, vous', 'explorer', 'explorez', 'la grotte.', 'Le sujet est « vous » : le verbe se termine par -ez, vous explorez, même si on entend « é ».', ['explore', 'explorent', 'explorer']),
    V('a3-ave-108', 1, T, 'Au-dessus de nous, les singes', 'sauter', 'sautent', 'de liane en liane.', '« Les singes » est au pluriel : le verbe prend -ent, ils sautent.', ['saute', 'sautes', 'sauter']),
    V('a3-ave-109', 1, T, 'Autour du feu de camp, on', 'chanter', 'chante', 'des airs joyeux.', 'Avec « on », le verbe se conjugue comme avec « il » : on chante, avec un e.', ['chantes', 'chantent', 'chanter']),
    V('a3-ave-110', 1, T, 'Elles', 'traverser', 'traversent', 'la rivière sur un pont de cordes.', 'Avec « elles », le verbe prend -ent, même si on ne l\'entend pas : elles traversent.', ['traverse', 'traverses', 'traverser']),
    // Palier 2 : saisie, verbes en -er avec tous les sujets
    V('a3-ave-201', 2, T, 'J\'', 'observer', 'observe', 'les aigles qui tournent au-dessus du canyon.', 'Avec « je » (ici « j\' »), un verbe en -er finit par -e : j\'observe.'),
    V('a3-ave-202', 2, T, 'Tu', 'ramer', 'rames', 'à l\'avant du canoë.', 'Le sujet est « tu » : le verbe prend un s à la fin, que l\'on n\'entend pas, tu rames.'),
    V('a3-ave-203', 2, T, 'Elle', 'marcher', 'marche', 'en tête de la caravane.', 'Le sujet est « elle », au singulier : un verbe en -er finit par -e, elle marche.'),
    V('a3-ave-204', 2, T, 'Nous', 'préparer', 'préparons', 'nos sacs pour l\'expédition.', 'Avec « nous », le verbe se termine par -ons : nous préparons.'),
    V('a3-ave-205', 2, T, 'Vous', 'longer', 'longez', 'la rivière jusqu\'à la cascade.', 'Le sujet est « vous » : le verbe se termine par -ez, vous longez, même si on entend « é ».'),
    V('a3-ave-206', 2, T, 'Ils', 'escalader', 'escaladent', 'le rocher avec prudence.', 'Avec « ils », le verbe prend -ent, même si on ne l\'entend pas : ils escaladent.'),
    V('a3-ave-207', 2, T, 'Les chameaux', 'avancer', 'avancent', 'lentement dans le sable chaud.', '« Les chameaux » est au pluriel, comme « ils » : le verbe prend -ent.'),
    V('a3-ave-208', 2, T, 'Mon cousin', 'chercher', 'cherche', 'des fossiles dans la falaise.', '« Mon cousin » est au singulier, comme « il » : le verbe finit par -e.'),
    V('a3-ave-209', 2, T, 'On', 'installer', 'installe', 'la tente avant la nuit.', 'Avec « on », le verbe se conjugue comme avec « il » : on installe.'),
    V('a3-ave-210', 2, T, 'Les deux amies', 'admirer', 'admirent', 'le lever du soleil sur les montagnes.', '« Les deux amies » est au pluriel, comme « elles » : le verbe prend -ent.'),
    // Palier 3 : saisie, verbes fréquents des 2e et 3e groupes
    V('a3-ave-301', 3, T, 'Les randonneurs', 'finir', 'finissent', 'l\'ascension en fin de matinée.', '« Les randonneurs » est au pluriel : « finir » devient « finissent », ils finissent.'),
    V('a3-ave-302', 3, T, 'Nous', 'partir', 'partons', 'à l\'aube pour la jungle.', 'Le sujet est « nous » : le verbe « partir » se termine par -ons, nous partons.'),
    V('a3-ave-303', 3, T, 'Tu', 'être', 'es', 'la meilleure lectrice de cartes de l\'équipe.', 'Le sujet est « tu » : le verbe « être » devient « es », avec un s, tu es.'),
    V('a3-ave-304', 3, T, 'Les explorateurs', 'avoir', 'ont', 'une carte et une boussole.', '« Les explorateurs » est au pluriel, comme « ils » : le verbe « avoir » devient « ont ».'),
    V('a3-ave-305', 3, T, 'Demain, je', 'aller', 'vais', 'visiter la grotte aux cristaux.', 'Le sujet est « je » : le verbe « aller » change complètement et devient « vais ».'),
    V('a3-ave-306', 3, T, 'Vous', 'faire', 'faites', 'une pause près du lac.', 'Avec « vous », le verbe « faire » devient « faites » : vous faites.'),
    V('a3-ave-307', 3, T, 'Elle', 'prendre', 'prend', 'des photos du volcan.', 'Avec « elle », le verbe « prendre » finit par un d : elle prend.'),
    V('a3-ave-308', 3, T, 'Les guides', 'venir', 'viennent', 'nous chercher au campement.', '« Les guides » est au pluriel, comme « ils » : « venir » devient « viennent ».'),
    V('a3-ave-309', 3, T, 'Du sommet, on', 'voir', 'voit', 'la vallée entière.', 'Avec « on », le verbe se conjugue comme avec « il » : on voit, avec un t.'),
    V('a3-ave-310', 3, T, 'Les enfants', 'dormir', 'dorment', 'sous la tente, près du feu.', '« Les enfants » est au pluriel, comme « ils » : « dormir » devient « dorment ».'),
    // Palier 4 : saisie, pièges
    V('a3-ave-401', 4, T, 'Au fond de la grotte', 'briller', 'brillent', 'des milliers de cristaux.', 'Le sujet est placé après le verbe : qui est-ce qui brille ? « des milliers de cristaux », donc -ent.'),
    V('a3-ave-402', 4, T, 'Derrière la colline se', 'cacher', 'cache', 'le village des bergers.', 'Qui est-ce qui se cache ? « le village », au singulier, et non « les bergers » : il se cache.'),
    V('a3-ave-403', 4, T, 'Les cartes de la vieille exploratrice', 'indiquer', 'indiquent', 'un passage secret.', 'Qui est-ce qui indique ? « les cartes », au pluriel, et non « l\'exploratrice » : le verbe prend -ent.'),
    V('a3-ave-404', 4, T, 'Le chef des guides de montagne', 'choisir', 'choisit', 'le meilleur sentier.', 'Qui est-ce qui choisit ? « le chef », au singulier, et non « les guides » : il choisit.'),
    V('a3-ave-405', 4, T, 'Depuis les rochers, les marmottes nous', 'regarder', 'regardent', 'avec curiosité.', 'Le sujet est « les marmottes », pas « nous » : elles regardent, avec -ent.'),
    V('a3-ave-406', 4, T, 'Ces perroquets sont si beaux : je les', 'photographier', 'photographie', '.', 'Le sujet est « je », pas « les » : le verbe finit par -e, je photographie.'),
    V('a3-ave-407', 4, T, 'Nous suivons les guides qui', 'parler', 'parlent', 'trois langues.', '« Qui » remplace « les guides », au pluriel : le verbe prend -ent, ils parlent.'),
    V('a3-ave-408', 4, T, 'Aujourd\'hui, c\'est toi qui', 'porter', 'portes', 'la carte de l\'expédition.', '« Qui » remplace « toi », c\'est comme « tu » : le verbe prend un s, tu portes.'),
    V('a3-ave-409', 4, T, 'Lina et Hugo', 'plonger', 'plongent', 'dans le lac de montagne.', 'Deux sujets, « Lina et Hugo », font un pluriel, comme « ils » : le verbe prend -ent.'),
    V('a3-ave-410', 4, T, 'Mon frère et moi', 'monter', 'montons', 'la tente sous les sapins.', '« Mon frère et moi », c\'est comme « nous » : le verbe se termine par -ons.')
  ]);

  LettresBank.add('acc-4', [
    // Palier 1 : QCM, mélange
    C('a4-ave-101', 1, T, 'Les explorateurs traversent trois', 'désert', 'déserts', 'en un mois.', '« Trois » annonce un pluriel : le nom « désert » prend un s.', ['désert', 'désertx', 'désertent']),
    C('a4-ave-102', 1, T, 'Sous les arbres, nous dormons dans des hamacs', 'léger', 'légers', '.', 'L\'adjectif parle de « hamacs », masculin pluriel : on ajoute un s à « léger ».', ['léger', 'légère', 'légères']),
    C('a4-ave-103', 1, T, 'Les grenouilles de la mare', 'coasser', 'coassent', 'toute la soirée.', 'Qui est-ce qui coasse ? « les grenouilles », au pluriel : le verbe prend -ent.', ['coasse', 'coasses', 'coasser']),
    C('a4-ave-104', 1, T, 'Au fond du sac, Zoé range deux', 'manteau', 'manteaux', 'chauds pour la montagne.', '« Deux » annonce un pluriel : « manteau » finit par -eau, il prend un x.', ['manteaus', 'manteau', 'manteauxs']),
    C('a4-ave-105', 1, T, 'Sur la branche pousse une orchidée', 'blanc', 'blanche', 'au parfum sucré.', 'L\'adjectif parle de « orchidée », féminin singulier : « blanc » devient « blanche ».', ['blanc', 'blancs', 'blanches']),
    C('a4-ave-106', 1, T, 'Vous', 'grimper', 'grimpez', 'à l\'échelle de corde de la cabane.', 'Le sujet est « vous » : le verbe se termine par -ez, vous grimpez, même si on entend « é ».', ['grimpe', 'grimpent', 'grimper']),
    C('a4-ave-107', 1, T, 'Le soleil du désert', 'chauffer', 'chauffe', 'le sable dès le matin.', 'Qui est-ce qui chauffe ? « le soleil », au singulier : le verbe finit par -e.', ['chauffes', 'chauffent', 'chauffer']),
    C('a4-ave-108', 1, T, 'Dans le grand chêne, un', 'hibou', 'hibou', 'nous observe sans bouger.', 'Après « un », il n\'y a qu\'un seul oiseau : « hibou » reste au singulier.', ['hiboux', 'hibous', 'hiboue']),
    C('a4-ave-109', 1, T, 'Sous la tente, j\'enfile mes chaussettes', 'chaud', 'chaudes', 'avant de dormir.', 'L\'adjectif parle de « chaussettes », féminin pluriel : il prend un e et un s.', ['chaud', 'chaude', 'chauds']),
    C('a4-ave-110', 1, T, 'Au croisement des pistes, tu', 'choisir', 'choisis', 'le chemin de la cascade.', 'Le sujet est « tu » : le verbe prend un s à la fin, et non un t, tu choisis.', ['choisit', 'choisissent', 'choisir']),
    // Palier 2 : saisie, groupes nominaux complets
    C('a4-ave-201', 2, T, 'Avec le vent, les', 'grand', 'grandes', 'dunes du Sahara changent de forme.', 'L\'adjectif parle de « dunes », féminin pluriel : on ajoute un e et un s.'),
    C('a4-ave-202', 2, T, 'Ces', 'canoë', 'canoës', 'rouges glissent sur le lac.', '« Ces » annonce un pluriel : le nom « canoë » prend un s, comme l\'adjectif « rouges ».'),
    C('a4-ave-203', 2, T, 'Mes', 'nouveau', 'nouvelles', 'chaussures de marche sont très pratiques.', 'L\'adjectif est avant « chaussures », féminin pluriel : « nouveau » devient « nouvelles ».'),
    C('a4-ave-204', 2, T, 'Des', 'sentier', 'sentiers', 'étroits serpentent dans la forêt.', '« Des » annonce un pluriel : le nom « sentier » prend un s, comme l\'adjectif « étroits ».'),
    C('a4-ave-205', 2, T, 'Notre guide porte un chapeau', 'noir', 'noir', 'et une veste verte.', 'L\'adjectif parle de « un chapeau », masculin singulier : il reste « noir », sans e ni s.'),
    C('a4-ave-206', 2, T, 'Ces', 'vallée', 'vallées', 'verdoyantes abritent des villages de bergers.', '« Ces » annonce un pluriel : le nom « vallée » prend un s, comme l\'adjectif « verdoyantes ».'),
    C('a4-ave-207', 2, T, 'Nous longeons de', 'long', 'longues', 'plages de sable fin.', 'L\'adjectif est avant « plages », féminin pluriel : « long » devient « longues ».'),
    C('a4-ave-208', 2, T, 'Les', 'montagne', 'montagnes', 'enneigées brillent au soleil.', '« Les » annonce un pluriel : le nom « montagne » prend un s, comme l\'adjectif « enneigées ».'),
    C('a4-ave-209', 2, T, 'Nos lampes', 'frontal', 'frontales', 'éclairent la galerie de la grotte.', 'L\'adjectif parle de « nos lampes », féminin pluriel : « frontal » devient « frontales ».'),
    C('a4-ave-210', 2, T, 'Une', 'joli', 'jolie', 'clairière nous attend après la forêt.', 'L\'adjectif parle de « une clairière », féminin singulier : on ajoute un e à « joli ».'),
    // Palier 3 : saisie, verbe avec un sujet complexe
    C('a4-ave-301', 3, T, 'Les fleurs de la jungle', 'attirer', 'attirent', 'des papillons géants.', 'Qui est-ce qui attire ? « les fleurs », au pluriel : le verbe prend -ent.'),
    C('a4-ave-302', 3, T, 'Le groupe des randonneurs', 'arriver', 'arrive', 'au refuge avant la nuit.', 'Qui est-ce qui arrive ? « le groupe », au singulier, et non « les randonneurs » : il arrive.'),
    C('a4-ave-303', 3, T, 'Les traces du renard', 'mener', 'mènent', 'vers la rivière.', 'Qui est-ce qui mène ? « les traces », au pluriel : le verbe prend -ent, elles mènent.'),
    C('a4-ave-304', 3, T, 'La boussole des exploratrices', 'pointer', 'pointe', 'vers le nord.', 'Qui est-ce qui pointe ? « la boussole », au singulier, et non « les exploratrices » : elle pointe.'),
    C('a4-ave-305', 3, T, 'Le sac de mes cousins', 'peser', 'pèse', 'presque dix kilos.', 'Qui est-ce qui pèse ? « le sac », au singulier : « peser » devient « pèse », avec un accent grave.'),
    C('a4-ave-306', 3, T, 'Les cabanes du village', 'être', 'sont', 'en bambou.', 'Qui est-ce qui est en bambou ? « les cabanes », au pluriel : le verbe « être » devient « sont ».'),
    C('a4-ave-307', 3, T, 'L\'équipe des jeunes explorateurs', 'partir', 'part', 'chaque matin à l\'aube.', 'Qui est-ce qui part ? « l\'équipe », au singulier, et non « les explorateurs » : elle part.'),
    C('a4-ave-308', 3, T, 'Les enfants de la colonie', 'faire', 'font', 'un grand feu de camp.', 'Qui est-ce qui fait ? « les enfants », au pluriel : le verbe « faire » devient « font ».'),
    C('a4-ave-309', 3, T, 'Le chant des oiseaux', 'réveiller', 'réveille', 'le campement.', 'Qui est-ce qui réveille ? « le chant », au singulier, et non « les oiseaux » : il réveille.'),
    C('a4-ave-310', 3, T, 'Le troupeau de chèvres', 'descendre', 'descend', 'la montagne au coucher du soleil.', 'Qui est-ce qui descend ? « le troupeau », au singulier, comme « il » : il descend, sans -ent.'),
    // Palier 4 : saisie, pièges mélangés
    C('a4-ave-401', 4, T, 'Sous les palmiers de l\'oasis se', 'reposer', 'reposent', 'les chameaux.', 'Le sujet est après le verbe : qui est-ce qui se repose ? « les chameaux », donc le verbe prend -ent.'),
    C('a4-ave-402', 4, T, 'Chaque', 'équipe', 'équipe', 'reçoit une carte et une boussole.', 'Après « chaque », le nom reste au singulier : « équipe » ne prend pas de s.'),
    C('a4-ave-403', 4, T, 'En hiver, le lac et la rivière de la vallée sont', 'froid', 'froids', '.', 'Un nom masculin (« lac ») et un nom féminin (« rivière ») : l\'adjectif va au masculin pluriel.'),
    C('a4-ave-404', 4, T, 'Pour être bien visibles dans la brume, les guides portent des vestes', 'bleu', 'bleu', 'clair.', '« Bleu clair » est une couleur faite de deux mots : elle reste invariable, même après « vestes », féminin pluriel.'),
    C('a4-ave-405', 4, T, 'Les lanternes du campement, au bord du lac,', 'scintiller', 'scintillent', 'dans la nuit.', 'Qui est-ce qui scintille ? « les lanternes », au pluriel, même si le sujet est loin : -ent.'),
    C('a4-ave-406', 4, T, 'Le guide les', 'appeler', 'appelle', 'pour le départ.', 'Le sujet est « le guide », pas « les » : il appelle, avec deux l et un e.'),
    C('a4-ave-407', 4, T, 'Au village, Lina achète trois très jolis', 'bracelet', 'bracelets', 'en perles.', 'Le petit mot « trois » est loin du nom, mais il commande : « bracelet » prend un s.'),
    C('a4-ave-408', 4, T, 'Dans la nuit, le hibou ouvre de grands', 'œil', 'yeux', 'ronds.', '« De grands » annonce un pluriel : « œil » change complètement et devient « yeux ».'),
    C('a4-ave-409', 4, T, 'Ce sont les exploratrices qui', 'découvrir', 'découvrent', 'la cité perdue.', '« Qui » remplace « les exploratrices », au pluriel : le verbe prend -ent, elles découvrent.'),
    C('a4-ave-410', 4, T, 'Le guide et ses deux chiens', 'partir', 'partent', 'en éclaireurs.', '« Le guide et ses deux chiens » forment un sujet pluriel, comme « ils » : le verbe prend -ent.')
  ]);
})();
