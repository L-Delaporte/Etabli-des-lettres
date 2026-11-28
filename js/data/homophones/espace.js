/** Thème espace : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'espace';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-esp-101', 1, T, 'La sonde', 'a', 'photographié les anneaux de Saturne.'),
    A('h1-esp-102', 1, T, 'L\'astronaute', 'a', 'flotté dans la cabine pendant tout le repas.'),
    A('h1-esp-103', 1, T, 'Mon frère', 'a', 'reçu une carte du ciel pour son anniversaire.'),
    A('h1-esp-104', 1, T, 'Nous irons', 'à', 'l\'observatoire samedi soir.'),
    A('h1-esp-105', 1, T, 'La station spatiale tourne', 'à', 'environ quatre cents kilomètres au-dessus de nous.'),
    A('h1-esp-106', 1, T, 'Ma sœur rêve de marcher', 'à', 'la surface de la Lune.'),
    A('h1-esp-107', 1, T, 'Tu', 'as', 'repéré la Grande Ourse en premier !'),
    A('h1-esp-108', 1, T, 'Est-ce que tu', 'as', 'déjà vu une étoile filante ?'),
    A('h1-esp-109', 1, T, '', 'Ah', '! Voilà enfin la Lune qui se lève.'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-esp-201', 2, T, 'La planète Mars', 'est', 'couverte d\'une poussière rouge.'),
    E('h1-esp-202', 2, T, 'Jupiter', 'est', 'la plus grande planète du système solaire.'),
    E('h1-esp-203', 2, T, 'Le ciel', 'est', 'si clair qu\'on distingue des milliers d\'étoiles.'),
    E('h1-esp-204', 2, T, 'Les astronautes mangent', 'et', 'dorment attachés dans la station.'),
    E('h1-esp-205', 2, T, 'Avec mes jumelles, je vois la Lune', 'et', 'ses cratères.'),
    E('h1-esp-206', 2, T, 'La comète brille', 'et', 'traîne derrière elle une longue queue.'),
    E('h1-esp-207', 2, T, 'Tu', 'es', 'prête pour la soirée d\'observation ?'),
    E('h1-esp-208', 2, T, 'J\'', 'ai', 'construit une maquette de fusée avec mon père.'),
    E('h1-esp-209', 2, T, 'Ce soir, la Lune', 'est', 'pleine et toute ronde.'),

    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-esp-301', 3, T, 'Le télescope spatial', 'a', 'découvert une galaxie très lointaine.'),
    A('h1-esp-302', 3, T, 'L\'équipage s\'entraîne', 'à', 'sortir dans l\'espace.'),
    E('h1-esp-303', 3, T, 'La planète Saturne', 'est', 'entourée d\'anneaux de glace.'),
    E('h1-esp-304', 3, T, 'Le Soleil', 'est', 'une étoile parmi des milliards d\'autres.'),
    E('h1-esp-305', 3, T, 'Le ciel devient sombre', 'et', 'les premières étoiles apparaissent.'),
    A('h1-esp-306', 3, T, 'Les élèves posent des questions', 'à', 'la spationaute venue en classe.'),
    A('h1-esp-307', 3, T, 'Grâce à la carte du ciel, tu', 'as', 'trouvé Vénus du premier coup.'),
    E('h1-esp-308', 3, T, 'Hier soir, j\'', 'ai', 'compté sept étoiles filantes.'),
    E('h1-esp-309', 3, T, 'La capsule', 'est', 'revenue sur Terre avec trois astronautes.'),

    // Palier 4 : pièges
    A('h1-esp-401', 4, T, 'Le commandant a', 'à', 'vérifier chaque bouton avant le départ.'),
    E('h1-esp-402', 4, T, 'C\'', 'est', 'la première fois que je vois une aurore boréale.'),
    A('h1-esp-403', 4, T, '', 'À', 'bord de la station, les astronautes voient environ seize levers de soleil par jour.'),
    A('h1-esp-404', 4, T, 'Cette mission est', 'à', 'la fois longue et passionnante.'),
    E('h1-esp-405', 4, T, 'Elle a regardé la comète', 'et', 'elle a fait un vœu.'),
    A('h1-esp-406', 4, T, 'Il y', 'a', 'des milliards d\'étoiles dans notre galaxie.'),
    E('h1-esp-407', 4, T, 'Mon cousin', 'est', 'astronome à l\'observatoire du pic du Midi.'),
    A('h1-esp-408', 4, T, 'Notre club d\'astronomie', 'a', 'à sa disposition un grand télescope.'),
    E('h1-esp-409', 4, T, 'Tu', 'es', 'déjà allé au planétarium ?')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-esp-101', 1, T, 'L\'astronaute range', 'son', 'casque dans le casier.'),
    S('h2-esp-102', 1, T, 'Les anneaux de Saturne', 'sont', 'faits surtout de glace.'),
    O('h2-esp-103', 1, T, 'Depuis la Terre,', 'on', 'voit toujours la même face de la Lune.'),
    O('h2-esp-104', 1, T, 'Les astronomes', 'ont', 'découvert une nouvelle comète.'),
    S('h2-esp-105', 1, T, 'La sonde allume', 'son', 'moteur pour changer de route.'),
    S('h2-esp-106', 1, T, 'Les aurores polaires', 'sont', 'vertes, roses ou violettes.'),
    O('h2-esp-107', 1, T, 'Ce soir,', 'on', 'observe la Lune avec toute la classe.'),
    O('h2-esp-108', 1, T, 'Mes parents', 'ont', 'acheté une lunette astronomique.'),
    S('h2-esp-109', 1, T, 'Ma tante prépare', 'son', 'appareil photo pour filmer l\'éclipse.'),

    // Palier 2 : saisie son / sont
    S('h2-esp-201', 2, T, 'Les satellites', 'sont', 'utiles pour prévoir la météo.'),
    S('h2-esp-202', 2, T, 'La spationaute salue', 'son', 'instructeur avant le départ.'),
    S('h2-esp-203', 2, T, 'Vénus et Mars', 'sont', 'les voisines de la Terre.'),
    S('h2-esp-204', 2, T, 'Mon petit frère a collé des étoiles qui brillent au-dessus de', 'son', 'lit.'),
    S('h2-esp-205', 2, T, 'Les nuits d\'hiver', 'sont', 'idéales pour observer la constellation d\'Orion.'),
    S('h2-esp-206', 2, T, 'Le robot Curiosity utilise', 'son', 'bras pour ramasser des cailloux martiens.'),
    S('h2-esp-207', 2, T, 'Ces points lumineux', 'sont', 'en réalité d\'immenses boules de gaz.'),
    S('h2-esp-208', 2, T, 'Chaque astronaute emporte', 'son', 'petit objet porte-bonheur.'),
    S('h2-esp-209', 2, T, 'Les combinaisons spatiales', 'sont', 'blanches pour renvoyer la lumière du Soleil.'),

    // Palier 3 : saisie on / ont
    O('h2-esp-301', 3, T, 'Les ingénieurs', 'ont', 'testé le moteur de la fusée.'),
    O('h2-esp-302', 3, T, 'Avec un télescope,', 'on', 'peut voir les lunes de Jupiter.'),
    O('h2-esp-303', 3, T, 'Dans la station spatiale,', 'on', 'dort dans un sac accroché au mur.'),
    O('h2-esp-304', 3, T, 'Les élèves', 'ont', 'fabriqué une fusée à eau.'),
    O('h2-esp-305', 3, T, 'Quand le ciel est dégagé,', 'on', 'aperçoit parfois la station spatiale.'),
    O('h2-esp-306', 3, T, 'Armstrong et Aldrin', 'ont', 'rapporté des roches lunaires.'),
    O('h2-esp-307', 3, T, 'En apesanteur,', 'on', 'flotte comme un ballon.'),
    O('h2-esp-308', 3, T, 'Mes cousines', 'ont', 'vu une éclipse de Lune l\'an dernier.'),
    O('h2-esp-309', 3, T, 'Au planétarium,', 'on', 'se croit vraiment sous les étoiles.'),

    // Palier 4 : pièges
    S('h2-esp-401', 4, T, 'Les astronautes', 'sont', '-ils déjà arrivés à la station ?'),
    O('h2-esp-402', 4, T, '', 'Ont', '-ils vu les anneaux de Saturne ?'),
    S('h2-esp-403', 4, T, 'Ils', 'sont', 'allés à Toulouse visiter une salle de contrôle.'),
    S('h2-esp-404', 4, T, 'Chaque soir, Léa cherche', 'son', 'étoile préférée dans le ciel.'),
    O('h2-esp-405', 4, T, 'Grâce au télescope,', 'on', 'a pu voir les cratères de la Lune.'),
    O('h2-esp-406', 4, T, 'Ma sœur et moi,', 'on', 'connaît le nom de toutes les planètes.'),
    O('h2-esp-407', 4, T, 'Il fait si noir qu\'', 'on', 'distingue des milliers d\'étoiles.'),
    S('h2-esp-408', 4, T, 'La Terre tourne sur elle-même et suit', 'son', 'orbite autour du Soleil.'),
    S('h2-esp-409', 4, T, 'Les deux spationautes', 'sont', 'parties pour six mois dans la station.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-esp-101', 1, T, 'Veux-tu observer Mars', 'ou', 'Jupiter avec la lunette ?'),
    U('h3-esp-102', 1, T, 'Sais-tu', 'où', 'se trouve l\'étoile polaire ?'),
    C('h3-esp-103', 1, T, 'Regarde', 'ce', 'satellite qui traverse le ciel !'),
    C('h3-esp-104', 1, T, 'Les astronautes', 'se', 'préparent pour la sortie dans l\'espace.'),
    U('h3-esp-105', 1, T, 'Montre-moi', 'où', 'tu as vu l\'étoile filante.'),
    U('h3-esp-106', 1, T, 'La comète reviendra dans dix', 'ou', 'onze ans.'),
    C('h3-esp-107', 1, T, '', 'Ce', 'télescope permet de voir des galaxies lointaines.'),
    C('h3-esp-108', 1, T, 'La Lune', 'se', 'lève derrière la colline.'),
    U('h3-esp-109', 1, T, 'Préfères-tu les étoiles filantes', 'ou', 'les aurores ?'),
    C('h3-esp-110', 1, T, 'La station spatiale', 'se', 'déplace à très grande vitesse.'),

    // Palier 2 : saisie ou / où
    U('h3-esp-201', 2, T, 'Nous irons au planétarium samedi', 'ou', 'dimanche.'),
    U('h3-esp-202', 2, T, 'Le désert d\'Atacama est un endroit', 'où', 'le ciel est très pur.'),
    U('h3-esp-203', 2, T, 'Je ne sais plus', 'où', 'j\'ai rangé ma carte du ciel.'),
    U('h3-esp-204', 2, T, 'Pour voir les étoiles, prends des jumelles', 'ou', 'une lunette.'),
    U('h3-esp-205', 2, T, '', 'Où', 'atterrira le prochain robot martien ?'),
    U('h3-esp-206', 2, T, 'La sonde envoie des images en noir et blanc', 'ou', 'en couleurs.'),
    U('h3-esp-207', 2, T, 'Kourou, en Guyane, est la ville', 'où', 'décollent les fusées Ariane.'),
    U('h3-esp-208', 2, T, 'Est-ce une planète', 'ou', 'une étoile qui brille là-haut ?'),
    U('h3-esp-209', 2, T, 'Voici la salle', 'où', 'les astronautes s\'entraînent.'),
    U('h3-esp-210', 2, T, 'Tu peux dessiner Saturne', 'ou', 'Neptune pour ton exposé.'),

    // Palier 3 : saisie ce / se
    C('h3-esp-301', 3, T, 'Les deux astronautes', 'se', 'parlent par radio.'),
    C('h3-esp-302', 3, T, 'Pendant', 'ce', 'voyage, l\'équipage fera des expériences.'),
    C('h3-esp-303', 3, T, 'Le ciel', 'se', 'remplit d\'étoiles quand la nuit tombe.'),
    C('h3-esp-304', 3, T, '', 'Ce', 'matin, nous avons vu la Lune en plein jour.'),
    C('h3-esp-305', 3, T, 'Dans l\'espace, les astronautes', 'se', 'lavent sans douche.'),
    C('h3-esp-306', 3, T, 'Mon père m\'a offert', 'ce', 'livre sur les planètes.'),
    C('h3-esp-307', 3, T, 'Les comètes', 'se', 'réchauffent en approchant du Soleil.'),
    C('h3-esp-308', 3, T, 'Tu vois', 'ce', 'point rouge ? Il s\'agit de la planète Mars.'),
    C('h3-esp-309', 3, T, 'La spationaute', 'se', 'filme en train de faire des pirouettes.'),
    C('h3-esp-310', 3, T, 'J\'ai noté', 'ce', 'phénomène dans mon carnet d\'observation.'),

    // Palier 4 : pièges
    U('h3-esp-401', 4, T, 'Je me souviens du soir', 'où', 'j\'ai vu ma première étoile filante.'),
    U('h3-esp-402', 4, T, '', 'Où', 'se trouve la galaxie d\'Andromède ?'),
    C('h3-esp-403', 4, T, 'Les astronautes font du sport pour', 'se', 'garder en forme.'),
    C('h3-esp-404', 4, T, 'Raconte-moi', 'ce', 'que tu as vu au télescope.'),
    C('h3-esp-405', 4, T, 'L\'astronome explique', 'ce', 'qui fait briller les étoiles.'),
    U('h3-esp-406', 4, T, 'Le jour', 'où', 'la fusée décollera, toute l\'école suivra le direct.'),
    C('h3-esp-407', 4, T, 'Après la mission, les astronautes ont hâte de', 'se', 'reposer.'),
    C('h3-esp-408', 4, T, 'Note bien', 'ce', 'que dit l\'animatrice du planétarium.'),
    U('h3-esp-409', 4, T, '', 'Où', 'les astronautes dorment-ils dans la station ?'),
    C('h3-esp-410', 4, T, 'Le petit robot sait', 'se', 'diriger tout seul sur Mars.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-esp-101', 1, T, 'Les astronautes réparent', 'la', 'station en flottant dehors.'),
    L('h4-esp-102', 1, T, 'Nous regardons', 'la', 'fusée s\'éloigner dans le ciel.'),
    L('h4-esp-103', 1, T, 'Cette étoile est si belle que je', 'la', 'cherche chaque soir.'),
    L('h4-esp-104', 1, T, 'Le satellite ? La fusée', 'l\'a', 'placé en orbite hier.'),
    L('h4-esp-105', 1, T, 'Ce cratère, mon frère', 'l\'a', 'repéré avec ses jumelles.'),
    L('h4-esp-106', 1, T, 'L\'étoile polaire est', 'là', ', tout au bout de la Petite Ourse.'),
    L('h4-esp-107', 1, T, 'Le planétarium ? Il se trouve', 'là', ', derrière le musée.'),
    L('h4-esp-108', 1, T, 'Pose ta lampe rouge', 'là', ', sur la table d\'observation.'),
    L('h4-esp-109', 1, T, 'Après six mois dans la station, le commandant se sent un peu', 'las', 'mais très fier.'),
    L('h4-esp-110', 1, T, 'On doit', 'la', 'couleur rouge de Mars à la rouille de son sol.'),

    // Palier 2 : saisie la / l'a / là
    L('h4-esp-201', 2, T, 'Le passage de la comète ? Mon grand-père', 'l\'a', 'photographié.'),
    L('h4-esp-202', 2, T, 'Le robot creuse', 'la', 'poussière martienne.'),
    L('h4-esp-203', 2, T, 'Les traces de pas des astronautes sont encore', 'là', 'sur la Lune, car il n\'y a pas de vent.'),
    L('h4-esp-204', 2, T, 'Le message de la sonde ? L\'équipe', 'l\'a', 'reçu cette nuit.'),
    L('h4-esp-205', 2, T, 'La Grande Ourse ? Je', 'la', 'reconnais à sa forme de casserole.'),
    L('h4-esp-206', 2, T, 'Mets-toi', 'là', 'pour mieux voir les étoiles.'),
    L('h4-esp-207', 2, T, 'Le hublot ? Le technicien', 'l\'a', 'nettoyé avant le lancement.'),
    L('h4-esp-208', 2, T, 'Ma mère m\'a montré', 'la', 'planète Saturne dans sa lunette.'),
    L('h4-esp-209', 2, T, 'Ce petit point qui bouge, juste', 'là', ', c\'est la station spatiale !'),
    L('h4-esp-210', 2, T, 'Cette nébuleuse est si belle qu\'on', 'la', 'dessine dans nos cahiers.'),

    // Palier 3 : saisie leur / leurs
    R('h4-esp-301', 3, T, 'Les astronautes sont ravis : on', 'leur', 'envoie des dessins d\'enfants.'),
    R('h4-esp-302', 3, T, 'Les élèves écoutent : la spationaute', 'leur', 'explique comment on mange en apesanteur.'),
    R('h4-esp-303', 3, T, 'Mes amis adorent les étoiles, alors je', 'leur', 'prête mon télescope.'),
    R('h4-esp-304', 3, T, 'Quand les ingénieurs ont fini, la directrice', 'leur', 'dit bravo.'),
    R('h4-esp-305', 3, T, 'Les astronautes vérifient', 'leurs', 'gants avant de sortir.'),
    R('h4-esp-306', 3, T, 'Les astronomes notent', 'leurs', 'observations dans un carnet.'),
    R('h4-esp-307', 3, T, 'Les enfants éteignent', 'leurs', 'lampes pour admirer la pluie d\'étoiles filantes.'),
    R('h4-esp-308', 3, T, 'Les deux sondes ont terminé', 'leur', 'mission avec succès.', 'Devant un nom au singulier (une seule mission), « leur » ne prend pas de s.'),
    R('h4-esp-309', 3, T, 'Les élèves du club présentent', 'leur', 'fusée à eau.', 'Devant un nom au singulier (une seule fusée), « leur » ne prend pas de s.'),
    R('h4-esp-310', 3, T, 'Les trois astronautes montent dans', 'leur', 'capsule.', 'Devant un nom au singulier (une seule capsule), « leur » ne prend pas de s.'),

    // Palier 4 : pièges, la / l'a / là et leur / leurs mélangés
    L('h4-esp-401', 4, T, 'L\'astronaute aperçoit la Terre par le hublot et', 'la', 'regarde longtemps.'),
    L('h4-esp-402', 4, T, 'Le lever de Terre ? L\'astronaute', 'l\'a', 'regardé pendant de longues minutes.'),
    L('h4-esp-403', 4, T, 'Nous partirons observer le ciel', 'là', '-bas, sur la colline.'),
    R('h4-esp-404', 4, T, 'Les enfants ont écrit aux astronautes, qui', 'leur', 'ont répondu depuis la station.'),
    R('h4-esp-405', 4, T, 'Mes cousins adorent l\'espace : je', 'leur', 'ai donné mes posters de planètes.'),
    L('h4-esp-406', 4, T, 'Cette constellation, on', 'la', 'voit seulement en hiver.'),
    L('h4-esp-407', 4, T, 'Le premier pas sur la Lune ? Neil Armstrong', 'l\'a', 'fait en 1969.'),
    R('h4-esp-408', 4, T, 'Les deux astronomes comparent', 'leurs', 'photos de la nébuleuse.'),
    R('h4-esp-409', 4, T, 'Les élèves posent des questions, et la scientifique', 'leur', 'répond avec le sourire.'),
    L('h4-esp-410', 4, T, 'La salle de contrôle ? C\'est', 'là', 'que l\'on suit la mission jour et nuit.')
  ]);
})();
