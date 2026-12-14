/** Thème aventure : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'aventure';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-ave-101', 1, T, 'Ce matin, les exploratrices sont', 'partir', 'parties', 'vers la jungle avant l\'aube.', 'Avec « être », le participe s\'accorde avec le sujet « les exploratrices », féminin pluriel : on ajoute -es, parties.', ['parti', 'partis', 'partir']),
    E('a5-ave-102', 1, T, 'Le radeau est', 'arriver', 'arrivé', 'sans encombre sur l\'autre rive du fleuve.', 'Qui est-ce qui est arrivé ? « Le radeau », masculin singulier : avec « être », le participe reste « arrivé ».', ['arrivée', 'arrivés', 'arriver']),
    E('a5-ave-103', 1, T, 'La cordée est', 'monter', 'montée', 'jusqu\'au refuge avant midi.', 'Le sujet « la cordée » est féminin singulier : avec « être », le participe prend un e, montée.', ['monté', 'montés', 'monter']),
    E('a5-ave-104', 1, T, 'Mes cousins sont', 'descendre', 'descendus', 'dans la grotte avec une guide.', 'Le sujet « mes cousins » est masculin pluriel : avec « être », le participe prend un s, descendus.', ['descendu', 'descendues', 'descendre']),
    E('a5-ave-105', 1, T, 'La carte au trésor est', 'tomber', 'tombée', 'de la poche de Lina, qui la ramasse aussitôt.', 'Qui est-ce qui est tombé ? « La carte au trésor », féminin singulier : le participe prend un e, tombée.', ['tombé', 'tombés', 'tomber']),
    E('a5-ave-106', 1, T, 'Les randonneurs sont', 'rester', 'restés', 'deux jours au campement du lac.', 'Le sujet « les randonneurs » est masculin pluriel : avec « être », on ajoute un s au participe, restés.', ['resté', 'restées', 'rester']),
    E('a5-ave-107', 1, T, 'Ma tante Clara est', 'venir', 'venue', 'avec nous dans les montagnes.', 'Le sujet « ma tante Clara » est féminin singulier : avec « être », le participe prend un e, venue.', ['venu', 'venues', 'venir']),
    E('a5-ave-108', 1, T, 'Le guide est', 'entrer', 'entré', 'dans la grotte aux cristaux.', 'Qui est-ce qui est entré ? « Le guide », masculin singulier : avec « être », le participe reste « entré ».', ['entrés', 'entrée', 'entrer']),
    E('a5-ave-109', 1, T, 'Les pirogues sont', 'revenir', 'revenues', 'au village avec des paniers de fruits.', 'Qui est-ce qui est revenu ? « Les pirogues », féminin pluriel : avec « être », le participe prend -es, revenues.', ['revenu', 'revenus', 'revenir']),
    E('a5-ave-110', 1, T, 'Le jeune explorateur Malo est', 'sortir', 'sorti', 'de la tente pour admirer le lever du soleil.', 'Le sujet « Malo » est un garçon, masculin singulier : avec « être », le participe reste « sorti ».', ['sortie', 'sortis', 'sortir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-ave-201', 2, T, 'Les deux aventurières de l\'équipage sont', 'arriver', 'arrivées', 'au pied de la cascade.', 'Qui est-ce qui est arrivé ? « Les deux aventurières », féminin pluriel, et non « l\'équipage » : le participe prend -es.'),
    E('a5-ave-202', 2, T, 'Hier soir, après une longue montée, Nora est enfin', 'aller', 'allée', 'jusqu\'au sommet de la colline.', '« Enfin » se glisse entre « est » et le participe, mais le sujet reste « Nora », féminin singulier : allée.'),
    E('a5-ave-203', 2, T, 'Les caravanes des marchands sont', 'partir', 'parties', 'de l\'oasis au lever du jour.', 'Qui est-ce qui est parti ? « Les caravanes », féminin pluriel, et non « des marchands » : on ajoute -es, parties.'),
    E('a5-ave-204', 2, T, 'Le guide Samir est', 'rester', 'resté', 'près du feu pour préparer le dîner.', 'Le sujet « le guide Samir » est masculin singulier : avec « être », le participe reste « resté ».'),
    E('a5-ave-205', 2, T, 'Nos amis du village voisin sont', 'venir', 'venus', 'nous rejoindre au bord du lac.', 'Le sujet est « nos amis », masculin pluriel, et non « village voisin » : le participe de « venir » prend un s, venus.'),
    E('a5-ave-206', 2, T, 'Au fil de la soirée, la pleine lune est lentement', 'monter', 'montée', 'au-dessus des sommets enneigés.', '« Lentement » s\'intercale, mais le sujet reste « la pleine lune », féminin singulier : on ajoute un e, montée.'),
    E('a5-ave-207', 2, T, 'Des feuilles de bananier sont', 'tomber', 'tombées', 'sur le toit de notre cabane.', 'Qui est-ce qui est tombé ? « Des feuilles », féminin pluriel : avec « être », le participe prend -es, tombées.'),
    E('a5-ave-208', 2, T, 'Mon grand frère est', 'devenir', 'devenu', 'guide de haute montagne.', 'Le sujet « mon grand frère » est masculin singulier : avec « être », le participe reste « devenu ».'),
    E('a5-ave-209', 2, T, 'Les deux archéologues, Inès et Jade, sont', 'entrer', 'entrées', 'dans le temple couvert de lianes.', 'Le sujet désigne deux filles, Inès et Jade, féminin pluriel : avec « être », on ajoute -es, entrées.'),
    E('a5-ave-210', 2, T, 'Avant l\'orage, les marcheurs sont déjà', 'descendre', 'descendus', 'vers la vallée en chantant.', '« Déjà » se glisse avant le participe, mais le sujet reste « les marcheurs », masculin pluriel : descendus.'),

    // Palier 3 : saisie, « je », « nous », « vous » et participes moins réguliers
    E('a5-ave-301', 3, T, 'Nous, les filles de l\'équipe, sommes', 'partir', 'parties', 'avant le lever du soleil.', '« Nous » désigne ici « les filles de l\'équipe », féminin pluriel : avec « être », le participe prend -es.'),
    E('a5-ave-302', 3, T, '« Je suis', 'arriver', 'arrivée', 'la première au refuge ! » s\'écrie Zoé.', 'C\'est Zoé qui parle : « je » est une fille, féminin singulier. Avec « être », le participe prend un e.'),
    E('a5-ave-303', 3, T, '« Vous êtes enfin', 'revenir', 'revenus', 'du glacier ! » lance la guide à Tom et Malik.', '« Vous » désigne Tom et Malik, deux garçons, masculin pluriel : avec « être », le participe prend un s.'),
    E('a5-ave-304', 3, T, 'Cette petite île est', 'naître', 'née', 'd\'un ancien volcan, il y a très longtemps.', 'Le participe de « naître » est « né ». Le sujet « cette petite île » est féminin singulier : on ajoute un e, née.'),
    E('a5-ave-305', 3, T, 'Mamie Rose et Mamie Lou, que nous attendions depuis l\'aube, sont enfin', 'venir', 'venues', 'au campement.', 'Le sujet « Mamie Rose et Mamie Lou » est loin du verbe : deux femmes, féminin pluriel, venues.'),
    E('a5-ave-306', 3, T, 'Paul et moi, nous sommes', 'descendre', 'descendus', 'en radeau jusqu\'au village.', '« Nous », c\'est Paul et moi : avec un garçon dans le groupe, on accorde au masculin pluriel, descendus.'),
    E('a5-ave-307', 3, T, '« Nous sommes', 'retourner', 'retournées', 'au camp de base ! » annoncent Inès et Jade.', '« Nous » désigne Inès et Jade, deux filles, féminin pluriel : avec « être », le participe prend -es.'),
    E('a5-ave-308', 3, T, 'Après trois jours de marche, l\'expédition est', 'revenir', 'revenue', 'au village.', 'Qui est-ce qui est revenu ? « L\'expédition », un nom féminin singulier : le participe prend un e, revenue.'),
    E('a5-ave-309', 3, T, '« Nous sommes', 'sortir', 'sorties', 'de la grotte avant la marée ! » s\'exclament les grimpeuses.', '« Nous » désigne les grimpeuses, que l\'on découvre à la fin : féminin pluriel, le participe prend -es, sorties.'),
    E('a5-ave-310', 3, T, '« Je suis', 'devenir', 'devenue', 'cheffe d\'expédition à vingt-cinq ans », raconte fièrement ma cousine Elsa.', 'C\'est Elsa qui parle : « je » est une femme, féminin singulier. Avec « être », le participe prend un e, devenue.'),

    // Palier 4 : saisie, pièges (chef éloigné, inversion, « qui », masculin et féminin ensemble)
    E('a5-ave-401', 4, T, 'Les exploratrices de notre club de randonnée sont', 'arriver', 'arrivées', 'au sommet.', 'Le sujet est « les exploratrices », féminin pluriel, et non « notre club » : le participe prend -es.'),
    E('a5-ave-402', 4, T, 'Léo et sa sœur Anna sont', 'partir', 'partis', 'chercher du bois pour le feu.', 'Un garçon et une fille : le sujet « Léo et sa sœur Anna » est masculin pluriel, le participe prend un s.'),
    E('a5-ave-403', 4, T, 'La boussole, la carte et la lampe sont', 'rester', 'restées', 'dans le sac de Malo.', 'Le sujet réunit trois noms féminins, « la boussole, la carte et la lampe » : féminin pluriel, restées.'),
    E('a5-ave-404', 4, T, 'Voici les aventurières qui sont', 'venir', 'venues', 'du désert à dos de chameau.', '« Qui » remplace « les aventurières », féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-ave-405', 4, T, 'Au campement sont', 'arriver', 'arrivées', 'trois exploratrices du Québec.', 'Le sujet est placé après le verbe : « trois exploratrices », féminin pluriel. Le participe prend -es.'),
    E('a5-ave-406', 4, T, 'Ma cousine et mon oncle sont', 'monter', 'montés', 'jusqu\'à la grotte des cristaux.', 'Un nom féminin et un nom masculin : le sujet est au masculin pluriel, le participe prend un s, montés.'),
    E('a5-ave-407', 4, T, 'La troupe des jeunes explorateurs est', 'sortir', 'sortie', 'de la jungle à midi.', 'Le sujet est « la troupe », féminin singulier, et non « explorateurs » : le participe prend un e, sortie.'),
    E('a5-ave-408', 4, T, '« Les filles, vous êtes', 'descendre', 'descendues', 'jusqu\'à la rivière en dix minutes ! » s\'étonne le guide.', '« Vous » désigne « les filles », féminin pluriel : avec « être », le participe prend -es, descendues.'),
    E('a5-ave-409', 4, T, '« Madame la capitaine, vous êtes', 'arriver', 'arrivée', 'la première au port ! » s\'écrie le mousse.', 'Ce « vous » de politesse ne désigne qu\'une personne, la capitaine : féminin singulier, arrivée, sans s.'),
    E('a5-ave-410', 4, T, 'Lina, après une longue marche dans les dunes, est', 'arriver', 'arrivée', 'à l\'oasis.', 'Le sujet « Lina » est loin du verbe, mais c\'est lui qui commande : féminin singulier, arrivée.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-ave-101', 1, T, 'Les explorateurs ont', 'trouver', 'trouvé', 'un coffre au pied du vieux baobab.', 'Ils ont trouvé quoi ? « un coffre », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['trouvés', 'trouvée', 'trouver']),
    H('a6-ave-102', 1, T, 'Zoé a', 'tracer', 'tracé', 'le chemin du trésor sur la carte.', 'Avec « avoir », on ne regarde pas le sujet. Zoé a tracé quoi ? « le chemin », placé après : pas d\'accord.', ['tracée', 'tracés', 'tracer']),
    H('a6-ave-103', 1, T, 'Les grimpeuses ont', 'atteindre', 'atteint', 'le sommet avant la pluie.', 'Elles ont atteint quoi ? « le sommet », placé après : avec « avoir », pas d\'accord avec le sujet.', ['atteintes', 'atteinte', 'atteindre']),
    H('a6-ave-104', 1, T, 'Nous avons', 'construire', 'construit', 'un radeau avec des troncs et des lianes.', 'Nous avons construit quoi ? « un radeau », placé après le verbe : avec « avoir », le participe reste « construit ».', ['construits', 'construite', 'construire']),
    H('a6-ave-105', 1, T, 'Comme Bilbon, mes cousines ont', 'marcher', 'marché', 'toute la journée dans la forêt.', 'Avec « avoir », le participe ne s\'accorde jamais avec le sujet « mes cousines » : on écrit « marché ».', ['marchées', 'marchés', 'marcher']),
    H('a6-ave-106', 1, T, 'La guide a', 'allumer', 'allumé', 'un grand feu au milieu du campement.', 'Elle a allumé quoi ? « un grand feu », placé après le verbe : avec « avoir », pas d\'accord.', ['allumée', 'allumés', 'allumer']),
    H('a6-ave-107', 1, T, 'Les enfants ont', 'explorer', 'exploré', 'la grotte avec leurs lampes.', 'Ils ont exploré quoi ? « la grotte », placée après le verbe : avec « avoir », le participe ne change pas.', ['explorés', 'explorée', 'explorer']),
    H('a6-ave-108', 1, T, 'Malik a', 'découvrir', 'découvert', 'une source fraîche derrière les rochers.', 'Il a découvert quoi ? « une source », placée après : avec « avoir », le participe reste « découvert ».', ['découverte', 'découverts', 'découvrir']),
    H('a6-ave-109', 1, T, 'Les aventurières ont', 'rire', 'ri', 'en lisant Deux ans de vacances.', 'Il n\'y a pas de réponse à « quoi ? », et avec « avoir » on n\'accorde pas avec le sujet : on écrit « ri ».', ['ries', 'rit', 'rire']),
    H('a6-ave-110', 1, T, 'Le capitaine du radeau a', 'choisir', 'choisi', 'le passage le plus calme.', 'Il a choisi quoi ? « le passage le plus calme », placé après : avec « avoir », pas d\'accord.', ['choisie', 'choisis', 'choisir']),

    // Palier 2 : saisie, toujours sans accord, sujets féminins ou pluriels pour tenter l'élève
    H('a6-ave-201', 2, T, 'Les exploratrices ont', 'traverser', 'traversé', 'les gorges de la rivière en riant.', 'Elles ont traversé quoi ? « les gorges », placées après : ni le sujet ni ce nom féminin pluriel ne commandent, traversé.'),
    H('a6-ave-202', 2, T, 'Avant de partir, ma sœur a', 'prendre', 'pris', 'sa boussole et sa gourde.', 'Elle a pris quoi ? « sa boussole et sa gourde », placées après : avec « avoir », le participe reste « pris ».'),
    H('a6-ave-203', 2, T, 'Depuis l\'aube, nous avons', 'suivre', 'suivi', 'les traces des chamois jusqu\'à la cascade.', 'Nous avons suivi quoi ? « les traces », placées après le verbe : avec « avoir », le participe ne change pas.'),
    H('a6-ave-204', 2, T, 'À la tombée de la nuit, Lina et Jade ont', 'planter', 'planté', 'leurs deux tentes sous les étoiles.', 'Elles ont planté quoi ? « leurs deux tentes », placées après : avec « avoir », pas d\'accord, planté.'),
    H('a6-ave-205', 2, T, 'Le chef de l\'expédition a', 'ouvrir', 'ouvert', 'la vieille malle en bois.', 'Il a ouvert quoi ? « la vieille malle », placée après le verbe : avec « avoir », le participe reste « ouvert ».'),
    H('a6-ave-206', 2, T, 'Les randonneuses ont', 'dormir', 'dormi', 'dans un refuge de montagne.', 'Pas de réponse à « quoi ? », et avec « avoir » on n\'accorde pas avec « les randonneuses » : dormi.'),
    H('a6-ave-207', 2, T, 'Au fond de la grotte, Hugo a', 'apercevoir', 'aperçu', 'des cristaux brillants.', 'Il a aperçu quoi ? « des cristaux », placés après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-ave-208', 2, T, 'Chaque soir, les filles ont', 'écrire', 'écrit', 'le journal de bord de l\'expédition.', 'Elles ont écrit quoi ? « le journal de bord », placé après : avec « avoir », le participe reste « écrit ».'),
    H('a6-ave-209', 2, T, 'Épuisées par la montée, les cyclistes ont', 'faire', 'fait', 'plusieurs pauses au bord du torrent.', 'Elles ont fait quoi ? « plusieurs pauses », placées après le verbe : avec « avoir », le participe reste « fait ».'),
    H('a6-ave-210', 2, T, 'La petite équipe a', 'remplir', 'rempli', 'les gourdes à la source.', 'Elle a rempli quoi ? « les gourdes », placées après : avec « avoir », pas d\'accord, on écrit « rempli ».'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant (que, la, l', les) : accord
    H('a6-ave-301', 3, T, 'Les pièces d\'or que nous avons', 'trouver', 'trouvées', 'brillent au soleil.', 'Nous avons trouvé quoi ? « que », mis pour « les pièces », placé avant : accord au féminin pluriel.'),
    H('a6-ave-302', 3, T, 'La vieille carte, Lina l\'a', 'déchiffrer', 'déchiffrée', 'en une soirée.', 'Lina a déchiffré quoi ? « l\' », mis pour « la vieille carte », placé avant : on accorde, déchiffrée.'),
    H('a6-ave-303', 3, T, 'Les sentiers que les guides ont', 'choisir', 'choisis', 'sont très sûrs.', 'Ils ont choisi quoi ? « que », mis pour « les sentiers », placé avant : accord au masculin pluriel.'),
    H('a6-ave-304', 3, T, 'Cette grotte, nous l\'avons', 'explorer', 'explorée', 'avec une lampe frontale.', 'Nous avons exploré quoi ? « l\' », mis pour « cette grotte », placé avant : on ajoute un e, explorée.'),
    H('a6-ave-305', 3, T, 'Les cabanes que les fils du Robinson suisse ont', 'construire', 'construites', 'résistent au vent.', 'Ils ont construit quoi ? « que », mis pour « les cabanes », placé avant : accord, construites.'),
    H('a6-ave-306', 3, T, 'Mes boussoles ? Je les ai', 'ranger', 'rangées', 'dans la poche du sac.', 'J\'ai rangé quoi ? « les », mis pour « mes boussoles », placé avant : accord au féminin pluriel.'),
    H('a6-ave-307', 3, T, 'Le radeau que Tom a', 'fabriquer', 'fabriqué', 'flotte parfaitement.', '« Que » remplace « le radeau », masculin singulier, placé avant : on accorde, mais il n\'y a rien à ajouter.'),
    H('a6-ave-308', 3, T, 'Les montagnes que nous avons', 'gravir', 'gravies', 'sont couvertes de neige.', 'Nous avons gravi quoi ? « que », mis pour « les montagnes », placé avant : accord, gravies.'),
    H('a6-ave-309', 3, T, 'La rivière, les explorateurs l\'ont', 'traverser', 'traversée', 'sur un tronc d\'arbre.', 'Ils ont traversé quoi ? « l\' », mis pour « la rivière », placé avant : on ajoute un e, traversée.'),
    H('a6-ave-310', 3, T, 'Les photos que Zoé a', 'prendre', 'prises', 'pendant l\'expédition sont magnifiques.', 'Zoé a pris quoi ? « que », mis pour « les photos », placé avant : accord au féminin pluriel, prises.'),

    // Palier 4 : saisie, participes difficiles et chefs éloignés
    H('a6-ave-401', 4, T, 'Les lettres que mon grand-père a', 'écrire', 'écrites', 'pendant son voyage racontent ses aventures.', '« Que » remplace « les lettres », féminin pluriel, placées avant : accord. Au féminin, « écrit » donne « écrite ».'),
    H('a6-ave-402', 4, T, 'Quelle belle cascade ! Les voyageurs l\'ont', 'découvrir', 'découverte', 'au détour du sentier.', 'Ils ont découvert quoi ? « l\' », mis pour « belle cascade », placé avant : on ajoute un e, découverte.'),
    H('a6-ave-403', 4, T, 'Les cartes au trésor que le vieux marin a', 'dessiner', 'dessinées', 'sont pleines de symboles.', '« Que » remplace « les cartes », féminin pluriel, placées avant : accord avec elles, et non avec « le vieux marin ».'),
    H('a6-ave-404', 4, T, 'Les exploratrices ? Le vieux berger leur a', 'montrer', 'montré', 'le chemin du col.', 'Piège : « leur » n\'est pas « les ». Il a montré quoi ? « le chemin », placé après ; « leur » répond à « à qui ? » : pas d\'accord.'),
    H('a6-ave-405', 4, T, 'Le trésor que les exploratrices ont', 'découvrir', 'découvert', 'est exposé au musée.', '« Que » remplace « le trésor », masculin singulier : on accorde avec lui, pas avec « les exploratrices ».'),
    H('a6-ave-406', 4, T, 'Quelles grottes les spéléologues ont-ils', 'explorer', 'explorées', 'cet été ?', 'Ils ont exploré quoi ? « quelles grottes », placées en tête de la question, donc avant : accord au féminin pluriel.'),
    H('a6-ave-407', 4, T, 'La boussole que ma tante m\'a', 'offrir', 'offerte', 'indique toujours le nord.', 'Elle m\'a offert quoi ? « que », mis pour « la boussole », placé avant : on ajoute un e, offerte.'),
    H('a6-ave-408', 4, T, 'La gourde et le couteau que Malo avait', 'perdre', 'perdus', 'dans la rivière ont été retrouvés sur la rive.', '« Que » remplace « la gourde et le couteau », un nom féminin et un masculin, placés avant : accord au masculin pluriel.'),
    H('a6-ave-409', 4, T, 'La traversée de la jungle ? Nous l\'avons', 'faire', 'faite', 'en quatre jours.', 'Nous avons fait quoi ? « l\' », mis pour « la traversée », placé avant : au féminin, « fait » devient « faite ».'),
    H('a6-ave-410', 4, T, 'Les belles pierres que Jade et Léo ont', 'ramasser', 'ramassées', 'au bord du torrent brillent sur l\'étagère.', '« Que » remplace « les belles pierres », féminin pluriel, placées avant : accord avec elles, ramassées.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples qui s'accordent et quelques couleurs venant d'un nom
    K('a7-ave-101', 1, T, 'Nous montons une tente', 'vert', 'verte', 'au bord du lac.', '« Vert » est une couleur simple : elle s\'accorde avec « une tente », féminin singulier, et prend un e.', ['vert', 'verts', 'vertes']),
    K('a7-ave-102', 1, T, 'Les randonneurs ont des chaussures', 'marron', 'marron', 'pleines de boue.', '« Marron » est le nom d\'un fruit : cette couleur ne s\'accorde pas avec « des chaussures ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-ave-103', 1, T, 'La cheffe d\'expédition porte une veste', 'noir', 'noire', 'à grandes poches.', '« Noir » est une couleur simple : elle s\'accorde avec « une veste », féminin singulier, et prend un e.', ['noir', 'noirs', 'noires']),
    K('a7-ave-104', 1, T, 'Dans la jungle, nous observons des grenouilles', 'bleu', 'bleues', 'minuscules.', '« Bleu » s\'accorde avec « des grenouilles », féminin pluriel : on ajoute un e et un s, bleues.', ['bleu', 'bleus', 'bleue']),
    K('a7-ave-105', 1, T, 'Les explorateurs portent des pantalons', 'kaki', 'kaki', 'et des chapeaux de toile.', '« Kaki » est une couleur qui vient d\'un nom : elle ne s\'accorde pas avec « des pantalons ».', ['kakis', 'kakies', 'kakie']),
    K('a7-ave-106', 1, T, 'Au campement, les tentes', 'blanc', 'blanches', 'brillent sous la lune.', '« Blanc » s\'accorde avec « les tentes », féminin pluriel : au féminin, il devient « blanche », ici blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-ave-107', 1, T, 'Le guide nous montre des fleurs', 'violet', 'violettes', 'au bord du sentier.', '« Violet » s\'accorde avec « des fleurs », féminin pluriel : au féminin, il double le t, violettes.', ['violets', 'violètes', 'violet']),
    K('a7-ave-108', 1, T, 'Au loin, on aperçoit des montagnes', 'gris', 'grises', 'aux sommets blancs.', '« Gris » s\'accorde avec « des montagnes », féminin pluriel : on ajoute -es, grises.', ['gris', 'grise', 'grisses']),
    K('a7-ave-109', 1, T, 'Au bord du fleuve, nous louons deux canoës', 'citron', 'citron', 'très légers.', '« Citron » est le nom d\'un fruit : cette couleur ne change pas, même après « deux canoës ».', ['citrons', 'citronnes', 'citronne']),
    K('a7-ave-110', 1, T, 'Les aventurières portent des foulards', 'rouge', 'rouges', 'noués autour du cou.', '« Rouge » est une couleur simple : il s\'accorde avec « des foulards », masculin pluriel, et prend un s.', ['rouge', 'rougent', 'rougies']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-ave-201', 2, T, 'Au fond de la grotte, nous admirons des cristaux', 'violet', 'violets', 'et brillants.', '« Violet » est une couleur simple : il s\'accorde avec « des cristaux », masculin pluriel, et prend un s.'),
    K('a7-ave-202', 2, T, 'Les explorateurs suivent des balises', 'jaune', 'jaunes', 'le long du sentier.', '« Jaune » est une couleur simple : il s\'accorde avec « des balises », au pluriel, et prend un s.'),
    K('a7-ave-203', 2, T, 'Inès enfile ses bottes', 'marron', 'marron', 'avant d\'entrer dans la grotte.', '« Marron » est le nom d\'un fruit : cette couleur reste pareille, même avec « ses bottes » au pluriel.'),
    K('a7-ave-204', 2, T, 'Au coucher du soleil, les dunes deviennent', 'rose', 'roses', 'puis dorées.', 'Après « deviennent », la couleur parle de « les dunes » : « rose » fait exception, il s\'accorde.'),
    K('a7-ave-205', 2, T, 'Le perroquet a des ailes', 'vert', 'vertes', 'et un bec crochu.', '« Vert » est une couleur simple : il s\'accorde avec « des ailes », féminin pluriel, et prend -es.'),
    K('a7-ave-206', 2, T, 'Les guides distribuent des casques', 'orange', 'orange', 'aux jeunes spéléologues.', '« Orange » est le nom d\'un fruit : cette couleur ne s\'accorde pas avec « des casques ».'),
    K('a7-ave-207', 2, T, 'Accrochée au sac de Malo, une petite boussole', 'noir', 'noire', 'se balance à chaque pas.', '« Noir » est une couleur simple : il s\'accorde avec « une petite boussole », féminin singulier, et prend un e.'),
    K('a7-ave-208', 2, T, 'Sur le sentier, les randonneurs croisent des chèvres', 'blanc', 'blanches', 'et curieuses.', '« Blanc » s\'accorde avec « des chèvres », féminin pluriel : au féminin, il devient « blanche ».'),
    K('a7-ave-209', 2, T, 'Sous le radeau nagent des poissons', 'jaune', 'jaunes', 'et bleus.', '« Jaune » est une couleur simple : il s\'accorde avec « des poissons », masculin pluriel, et prend un s.'),
    K('a7-ave-210', 2, T, 'Les explorateurs dorment dans des hamacs', 'kaki', 'kaki', 'entre deux arbres.', '« Kaki » est une couleur qui vient d\'un nom : elle ne s\'accorde pas avec « des hamacs ».'),

    // Palier 3 : saisie, couleurs composées, couleurs venant d'un nom, exceptions qui s'accordent
    K('a7-ave-301', 3, T, 'Les eaux du lac de montagne sont', 'bleu foncé', 'bleu foncé', 'et très froides.', '« Bleu foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les eaux ».'),
    K('a7-ave-302', 3, T, 'Les exploratrices portent des vestes', 'rouge vif', 'rouge vif', 'pour être vues de loin.', '« Rouge vif » est une couleur faite de deux mots : aucun accord avec « des vestes ».'),
    K('a7-ave-303', 3, T, 'Dans la jungle poussent des orchidées', 'mauve', 'mauves', 'et parfumées.', '« Mauve » vient d\'une fleur, mais c\'est une exception : il s\'accorde avec « des orchidées », mauves.'),
    K('a7-ave-304', 3, T, 'Au campement, les tentes', 'vert foncé', 'vert foncé', 'se cachent sous les arbres.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les tentes ».'),
    K('a7-ave-305', 3, T, 'Le radeau flotte sur des eaux', 'émeraude', 'émeraude', 'et calmes.', '« Émeraude » est le nom d\'une pierre précieuse : cette couleur ne s\'accorde pas avec « des eaux ».'),
    K('a7-ave-306', 3, T, 'Les dromadaires de la caravane ont des poils', 'fauve', 'fauves', 'et épais.', '« Fauve » fait partie des exceptions qui s\'accordent : il prend un s avec « des poils ».'),
    K('a7-ave-307', 3, T, 'Le matin, les nuages au-dessus des sommets sont', 'gris perle', 'gris perle', 'et légers.', '« Gris perle » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les nuages ».'),
    K('a7-ave-308', 3, T, 'Au coucher du soleil, les sommets se couvrent de reflets', 'pourpre', 'pourpres', 'et dorés.', '« Pourpre » fait partie des exceptions qui s\'accordent : il prend un s avec « reflets ».'),
    K('a7-ave-309', 3, T, 'Les sacs à dos des explorateurs sont', 'ocre', 'ocre', 'comme la terre du désert.', '« Ocre » est le nom d\'une terre colorée : cette couleur ne s\'accorde pas avec « les sacs à dos ».'),
    K('a7-ave-310', 3, T, 'Les jeunes aventuriers portent des chemises', 'crème', 'crème', 'et des shorts bleus.', '« Crème » est une couleur qui vient d\'un nom : elle ne s\'accorde pas avec « des chemises ».'),

    // Palier 4 : saisie, pièges (chef éloigné, attribut, deux couleurs, exceptions)
    K('a7-ave-401', 4, T, 'Les ailes du papillon de la jungle sont', 'bleu clair', 'bleu clair', 'et brillent au soleil.', '« Bleu clair » est fait de deux mots : aucun accord, même si la couleur parle de « les ailes ».'),
    K('a7-ave-402', 4, T, 'Après la marche dans la boue, les bottes de Hugo paraissent', 'marron', 'marron', 'de haut en bas.', 'La couleur parle de « les bottes », mais « marron » est le nom d\'un fruit : il ne s\'accorde pas.'),
    K('a7-ave-403', 4, T, 'Chaque exploratrice emporte un sac et une gourde, tous deux', 'vert', 'verts', 'comme la forêt.', 'La couleur parle à la fois du sac et de la gourde : un masculin et un féminin réunis donnent le masculin pluriel, verts.'),
    K('a7-ave-404', 4, T, 'Les petites fleurs au bord du sentier sont', 'écarlate', 'écarlates', 'comme des fraises.', 'Après « sont », la couleur parle de « les petites fleurs » : « écarlate » s\'accorde et prend un s.'),
    K('a7-ave-405', 4, T, 'Au crépuscule, les falaises du canyon deviennent', 'orangé', 'orangées', 'puis violettes.', 'Piège : « orangé » n\'est pas le nom d\'un fruit, c\'est un adjectif tiré de « orange » : il s\'accorde avec « les falaises ».'),
    K('a7-ave-406', 4, T, 'Lina accroche à son sac deux petites boussoles', 'turquoise', 'turquoise', 'très pratiques.', '« Turquoise » est le nom d\'une pierre : cette couleur ne s\'accorde pas avec « deux petites boussoles ».'),
    K('a7-ave-407', 4, T, 'Les cheveux de la jeune guide, que le vent emmêle, sont', 'châtain', 'châtains', 'et bouclés.', '« Châtain » est une vraie couleur, pas le nom d\'un fruit comme « marron » : il s\'accorde avec « les cheveux ».'),
    K('a7-ave-408', 4, T, 'Mes cousines et moi portons des écharpes', 'mauve', 'mauves', 'et des bonnets blancs.', '« Mauve » est une exception qui s\'accorde : il prend un s avec « des écharpes », au pluriel.'),
    K('a7-ave-409', 4, T, 'Les yeux du petit singe qui nous observe depuis la branche sont', 'noir', 'noirs', 'et pétillants.', 'La couleur parle de « les yeux », masculin pluriel, et non du singe : « noir » prend un s.'),
    K('a7-ave-410', 4, T, 'Pour la fête du campement, les enfants peignent des cailloux', 'orange', 'orange', 'et violets.', '« Orange » vient d\'un fruit et ne change pas, mais « violets » s\'accorde avec « des cailloux ».')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-ave-101', 1, T, 'Notre tour du monde en ballon doit durer', '80', 'quatre-vingts', 'jours.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingts']),
    N('a8-ave-102', 1, T, 'Pour atteindre le temple, les explorateurs montent', '300', 'trois cents', 'marches de pierre.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'troi cents', 'trois centes']),
    N('a8-ave-103', 1, T, 'Cette grotte descend à', '95', 'quatre-vingt-quinze', 'mètres sous la terre.', '« Vingt » est suivi de « quinze » : il ne termine pas le nombre, donc pas de s, quatre-vingt-quinze.', ['quatre-vingts-quinze', 'quatres-vingt-quinze', 'quatre-vingt-quinzes']),
    N('a8-ave-104', 1, T, 'Notre radeau va descendre le fleuve sur', '2 000', 'deux mille', 'kilomètres.', '« Mille » ne prend jamais de s, même quand il est multiplié : on écrit « deux mille ».', ['deux milles', 'deux-milles', 'deu mille']),
    N('a8-ave-105', 1, T, 'Dans le coffre, les aventuriers comptent', '500', 'cinq cents', 'pièces d\'or.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinq cens', 'cinqs cents']),
    N('a8-ave-106', 1, T, 'Le parc de la jungle compte', '101', 'cent un', 'sentiers balisés.', '« Cent » n\'est pas multiplié et il est suivi de « un » : il ne prend pas de s, cent un.', ['cents un', 'cent uns', 'cent-uns']),
    N('a8-ave-107', 1, T, 'Le campement se trouve à', '1 200', 'mille deux cents', 'mètres d\'altitude.', 'On ne dit pas « un » devant « mille ». « Cent », multiplié par deux, termine le nombre : deux cents.', ['mille deux cent', 'un mille deux cents', 'milles deux cents']),
    N('a8-ave-108', 1, T, 'La caravane du désert compte', '70', 'soixante-dix', 'chameaux.', 'On met un trait d\'union entre « soixante » et « dix », et ces deux nombres ne prennent jamais de s.', ['soixante-dixs', 'soixantes-dix', 'soixante dix']),
    N('a8-ave-109', 1, T, 'Cette vieille carte au trésor a plus de', '600', 'six cents', 'ans.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', ['six cent', 'six cens', 'sis cents']),
    N('a8-ave-110', 1, T, 'Ce volcan endormi mesure près de', '3 000', 'trois mille', 'mètres.', '« Mille » ne prend jamais de s, même multiplié par trois : on écrit « trois mille ».', ['trois milles', 'trois-milles', 'troi mille']),

    // Palier 2 : saisie, nombres courants avec vingt, cent et mille
    N('a8-ave-201', 2, T, 'Pour la traversée du désert, l\'expédition emporte', '200', 'deux cents', 'litres d\'eau.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.'),
    N('a8-ave-202', 2, T, 'Le vieux phare de l\'île compte', '100', 'cent', 'marches en spirale.', '« Cent » tout seul n\'est pas multiplié : il ne prend pas de s, on écrit simplement « cent ».'),
    N('a8-ave-203', 2, T, 'Dans cette forêt, les botanistes repèrent', '80', 'quatre-vingts', 'sortes d\'orchidées.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.'),
    N('a8-ave-204', 2, T, 'Notre carte indique', '22', 'vingt-deux', 'grottes à explorer.', 'On met un trait d\'union entre les nombres plus petits que cent, et « vingt » n\'est pas multiplié.'),
    N('a8-ave-205', 2, T, 'Le collier du trésor contient', '700', 'sept cents', 'perles.', '« Cent » est multiplié par sept et termine le nombre : il prend un s, sept cents.'),
    N('a8-ave-206', 2, T, 'Nous parcourons', '33', 'trente-trois', 'kilomètres en deux jours de marche.', 'On met un trait d\'union entre « trente » et « trois », car le nombre est plus petit que cent.'),
    N('a8-ave-207', 2, T, 'La grande pirogue peut transporter', '120', 'cent vingt', 'kilos de provisions.', 'Ni « cent » ni « vingt » ne sont multipliés ici : aucun des deux ne prend de s, cent vingt.'),
    N('a8-ave-208', 2, T, 'Ce baobab géant a plus de', '1 000', 'mille', 'ans.', '« Mille » ne prend jamais de s, et on ne met pas « un » devant : on écrit simplement « mille ».'),
    N('a8-ave-209', 2, T, 'Cette cascade fait', '90', 'quatre-vingt-dix', 'mètres de haut.', '« Vingt » est suivi de « dix » : il ne termine pas le nombre, donc pas de s, quatre-vingt-dix.'),
    N('a8-ave-210', 2, T, 'Le festival des explorateurs accueille', '400', 'quatre cents', 'visiteurs chaque été.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-ave-301', 3, T, 'Le sommet le plus proche culmine à', '3 200', 'trois mille deux cents', 'mètres.', '« Mille » reste invariable. « Cent », multiplié par deux et à la fin du nombre, prend un s.'),
    N('a8-ave-302', 3, T, 'La route des caravanes traverse', '280', 'deux cent quatre-vingts', 'kilomètres de désert.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié par quatre, termine le nombre : un s.'),
    N('a8-ave-303', 3, T, 'Au plafond de la grotte, Nora compte', '205', 'deux cent cinq', 'chauves-souris.', '« Cent » est multiplié par deux, mais il est suivi de « cinq » : il ne termine pas le nombre, pas de s.'),
    N('a8-ave-304', 3, T, 'Le mont Blanc s\'élève à environ', '4 800', 'quatre mille huit cents', 'mètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par huit et à la fin du nombre, prend un s.'),
    N('a8-ave-305', 3, T, 'Notre expédition dans la jungle dure', '89', 'quatre-vingt-neuf', 'jours.', '« Vingt » est suivi de « neuf » : il ne termine pas le nombre et ne prend donc pas de s.'),
    N('a8-ave-306', 3, T, 'Le coffre de la légende contient', '1 500', 'mille cinq cents', 'pièces d\'argent.', 'Pas de « un » devant « mille ». « Cent », multiplié par cinq, termine le nombre : il prend un s.', { variants: ['quinze cents', 'quinze-cents'] }),
    N('a8-ave-307', 3, T, 'Cette jungle abrite plus de', '310', 'trois cent dix', 'espèces d\'oiseaux.', '« Cent » est multiplié par trois, mais il est suivi de « dix » : il ne prend pas de s, trois cent dix.'),
    N('a8-ave-308', 3, T, 'Pendant l\'été, l\'équipe parcourt', '2 080', 'deux mille quatre-vingts', 'kilomètres à vélo.', '« Mille » reste invariable. « Vingt », multiplié par quatre, termine le nombre : il prend un s.'),
    N('a8-ave-309', 3, T, 'Le refuge des marmottes est perché à', '2 400', 'deux mille quatre cents', 'mètres d\'altitude.', '« Mille » ne change jamais. « Cent », multiplié par quatre et à la fin du nombre, prend un s.'),
    N('a8-ave-310', 3, T, 'Le carnet de bord de l\'explorateur compte', '180', 'cent quatre-vingts', 'pages de dessins et de notes.', '« Cent » n\'est pas multiplié : pas de s. « Vingt », multiplié par quatre, termine le nombre : un s.'),

    // Palier 4 : saisie, pièges (cent suivi de mille, vingt au milieu, grands nombres)
    N('a8-ave-401', 4, T, 'Ce sentier de grande randonnée mesure', '921', 'neuf cent vingt et un', 'kilomètres.', '« Cent » est suivi d\'autres nombres : pas de s. Comme dans « vingt et un », on écrit « et », mais pas dans « quatre-vingt-un ».'),
    N('a8-ave-402', 4, T, 'Au sommet, l\'altimètre de la guide indique', '3 090', 'trois mille quatre-vingt-dix', 'mètres.', '« Mille » reste invariable, et « vingt », suivi de « dix », ne termine pas le nombre : pas de s.'),
    N('a8-ave-403', 4, T, 'Le grand livre des explorateurs compte', '1 280', 'mille deux cent quatre-vingts', 'pages illustrées.', '« Cent » est suivi d\'autres nombres : pas de s. Seul « vingt », qui termine le nombre, prend un s.', { variants: ['douze cent quatre-vingts', 'douze-cent-quatre-vingts'] }),
    N('a8-ave-404', 4, T, 'La plus profonde grotte du massif descend à', '1 100', 'mille cent', 'mètres.', '« Cent » n\'est pas multiplié ici : il ne prend pas de s. « Mille », lui, ne change jamais.', { variants: ['onze cents', 'onze-cents'] }),
    N('a8-ave-405', 4, T, 'Notre trajet en pirogue sur le fleuve couvre', '481', 'quatre cent quatre-vingt-un', 'kilomètres.', 'Ni « cent » ni « vingt » ne terminent le nombre : aucun s. Pas de « et » dans quatre-vingt-un.'),
    N('a8-ave-406', 4, T, 'Sur le lac salé, les explorateurs observent près de', '80 000', 'quatre-vingt mille', 'flamants roses.', 'Piège : « vingt » est multiplié, mais il est suivi de « mille » : il ne termine pas le nombre, pas de s.'),
    N('a8-ave-407', 4, T, 'L\'île de la carte au trésor est dessinée à la page', '400', 'quatre cent', 'du vieil atlas.', 'Ici, « page quatre cent » veut dire « la quatre-centième page » : c\'est un numéro, et « cent » ne prend pas de s.'),
    N('a8-ave-408', 4, T, 'Le refuge des glaciers est construit à', '2 980', 'deux mille neuf cent quatre-vingts', 'mètres d\'altitude.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié et à la fin du nombre, prend un s.'),
    N('a8-ave-409', 4, T, 'Ce printemps, les ornithologues de l\'expédition ont compté', '300 080', 'trois cent mille quatre-vingts', 'oiseaux dans le delta.', '« Cent », suivi de « mille », ne prend pas de s. « Vingt », multiplié par quatre, termine le nombre : un s.'),
    N('a8-ave-410', 4, T, 'Selon la légende, le coffre renfermerait', '200 000', 'deux cent mille', 'pièces d\'or.', '« Cent » est multiplié par deux, mais il est suivi de « mille » : il ne termine pas le nombre, pas de s.')
  ]);
})();
