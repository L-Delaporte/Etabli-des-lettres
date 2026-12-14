/** Thème oceans : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'oceans';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-oce-101', 1, T, 'Les dauphins sont', 'revenir', 'revenus', 'dans la baie au lever du soleil.', 'Avec « être », le participe s\'accorde avec le sujet « les dauphins », masculin pluriel : on ajoute un s, revenus.', ['revenu', 'revenues', 'revenir']),
    E('a5-oce-102', 1, T, 'La tortue marine est', 'retourner', 'retournée', 'sur sa plage de ponte.', 'Qui est-ce qui est retourné ? « La tortue marine », féminin singulier : le participe prend un e, retournée.', ['retourné', 'retournées', 'retourner']),
    E('a5-oce-103', 1, T, 'Le petit voilier est', 'arriver', 'arrivé', 'au port avant la marée haute.', 'Le sujet « le petit voilier » est masculin singulier : avec « être », le participe reste « arrivé », sans e ni s.', ['arrivée', 'arrivés', 'arriver']),
    E('a5-oce-104', 1, T, 'Les plongeuses sont', 'descendre', 'descendues', 'jusqu\'au récif de corail.', 'Le sujet « les plongeuses » est féminin pluriel : avec « être », le participe prend -es, descendues.', ['descendu', 'descendus', 'descendre']),
    E('a5-oce-105', 1, T, 'Ce matin, la mer est', 'monter', 'montée', 'jusqu\'au pied du phare.', 'Qui est-ce qui est monté ? « La mer », féminin singulier : avec « être », le participe prend un e, montée.', ['monté', 'montées', 'monter']),
    E('a5-oce-106', 1, T, 'Mon oncle Paul est', 'devenir', 'devenu', 'moniteur de plongée en Corse.', 'Le sujet « mon oncle Paul » est masculin singulier : avec « être », le participe reste « devenu ».', ['devenue', 'devenus', 'devenir']),
    E('a5-oce-107', 1, T, 'Les deux baleines sont', 'rester', 'restées', 'près de la côte toute la matinée.', 'Le sujet « les deux baleines » est féminin pluriel : avec « être », le participe prend -es, restées.', ['resté', 'restés', 'rester']),
    E('a5-oce-108', 1, T, 'Un petit dauphin est', 'naître', 'né', 'dans la lagune cet été.', 'Qui est-ce qui est né ? « Un petit dauphin », masculin singulier : le participe reste « né », sans e ni s.', ['née', 'nés', 'naître']),
    E('a5-oce-109', 1, T, 'Les explorateurs sont', 'partir', 'partis', 'à bord d\'un sous-marin jaune.', 'Le sujet « les explorateurs » est masculin pluriel : avec « être », le participe prend un s, partis.', ['parti', 'parties', 'partir']),
    E('a5-oce-110', 1, T, 'Ma cousine Léa est', 'sortir', 'sortie', 'de l\'eau avec un beau coquillage.', 'Le sujet « ma cousine Léa » est féminin singulier : avec « être », le participe prend un e, sortie.', ['sorti', 'sorties', 'sortir']),

    // Palier 2 : saisie, sujets variés juste avant « être »
    E('a5-oce-201', 2, T, 'Les mouettes sont aussitôt', 'venir', 'venues', 'tourner autour du bateau des pêcheurs.', '« Aussitôt » s\'intercale, mais le sujet reste « les mouettes », féminin pluriel : avec « être », venues.'),
    E('a5-oce-202', 2, T, 'Le capitaine est', 'monter', 'monté', 'sur le pont pour saluer les passagers.', 'Qui est-ce qui est monté ? « Le capitaine », masculin singulier : le participe reste « monté ».'),
    E('a5-oce-203', 2, T, 'Les tortues marines sont', 'retourner', 'retournées', 'vers le large après la ponte.', 'Le sujet « les tortues marines » est féminin pluriel : avec « être », le participe prend -es, retournées.'),
    E('a5-oce-204', 2, T, 'Notre bateau est', 'entrer', 'entré', 'dans le port sous un grand soleil.', 'Le sujet « notre bateau » est masculin singulier : avec « être », le participe reste « entré », sans e ni s.'),
    E('a5-oce-205', 2, T, 'Ma sœur et ma mère sont', 'aller', 'allées', 'à la pêche aux crevettes.', 'Le sujet « ma sœur et ma mère » réunit deux noms féminins : féminin pluriel, le participe prend -es, allées.'),
    E('a5-oce-206', 2, T, 'Les phoques gris sont', 'rester', 'restés', 'allongés sur les rochers tout l\'après-midi.', 'Qui est-ce qui est resté ? « Les phoques », masculin pluriel : avec « être », le participe prend un s, restés.'),
    E('a5-oce-207', 2, T, 'Cette pieuvre, amie de la Petite Fille de la mer, est', 'sortir', 'sortie', 'de sa cachette.', 'Le sujet « cette pieuvre » est féminin singulier : avec « être », le participe prend un e, sortie.'),
    E('a5-oce-208', 2, T, 'Les marins du chalutier sont', 'descendre', 'descendus', 'à terre pour visiter le village.', 'Le chef est « les marins », et non « chalutier » : masculin pluriel, le participe prend un s, descendus.'),
    E('a5-oce-209', 2, T, 'Une immense vague est', 'arriver', 'arrivée', 'sous les cris joyeux des surfeurs.', 'Qui est-ce qui est arrivé ? « Une immense vague », féminin singulier : le participe prend un e, arrivée.'),
    E('a5-oce-210', 2, T, 'Tous les coquillages du seau sont', 'tomber', 'tombés', 'dans le sable mouillé.', 'Qui est-ce qui est tombé ? « Tous les coquillages », masculin pluriel : avec « être », le participe prend un s.'),

    // Palier 3 : saisie, je / nous / vous dont le genre se lit, autres temps de « être », sujets mêlés
    E('a5-oce-301', 3, T, 'Ma cousine et moi, nous sommes', 'aller', 'allées', 'toutes les deux à la pêche à pied.', '« Nous », ce sont ma cousine et moi, « toutes les deux » : deux filles, féminin pluriel, donc allées.'),
    E('a5-oce-302', 3, T, 'Les filles, vous êtes', 'arriver', 'arrivées', 'les premières en haut du phare !', '« Vous » désigne « les filles », féminin pluriel : avec « être », le participe prend -es, arrivées.'),
    E('a5-oce-303', 3, T, 'Les garçons, vous êtes', 'venir', 'venus', 'en bateau ou à la nage ?', '« Vous » désigne « les garçons », masculin pluriel : avec « être », le participe prend un s, venus.'),
    E('a5-oce-304', 3, T, 'Au printemps, les baleines étaient', 'partir', 'parties', 'vers les eaux froides du nord.', '« Étaient » vient du verbe être : le participe s\'accorde avec « les baleines », féminin pluriel, parties.'),
    E('a5-oce-305', 3, T, 'Demain à midi, la marée sera', 'descendre', 'descendue', 'très bas sur la plage.', '« Sera » vient du verbe être : le participe s\'accorde avec « la marée », féminin singulier, descendue.'),
    E('a5-oce-306', 3, T, 'Moi, Inès, je suis', 'naître', 'née', 'dans un petit port de pêche breton.', '« Je », c\'est Inès, une fille : féminin singulier, le participe prend un e, née.'),
    E('a5-oce-307', 3, T, 'Moi, Hugo, je suis', 'devenir', 'devenu', 'champion de nage avec palmes.', '« Je », c\'est Hugo, un garçon : masculin singulier, le participe reste « devenu », sans e.'),
    E('a5-oce-308', 3, T, 'Les biologistes Emma et Chloé sont', 'retourner', 'retournées', 'au récif cet été.', 'Le sujet « Emma et Chloé » désigne deux filles : féminin pluriel, le participe prend -es, retournées.'),
    E('a5-oce-309', 3, T, 'Mon grand-père et ma grand-mère sont', 'monter', 'montés', 'au sommet du phare.', 'Un nom masculin et un nom féminin ensemble : le sujet est masculin pluriel, le participe prend un s, montés.'),
    E('a5-oce-310', 3, T, 'Avant l\'orage, les barques de pêche étaient toutes', 'rentrer', 'rentrées', 'au port.', '« Étaient » vient du verbe être et « toutes » s\'intercale : le sujet « les barques », féminin pluriel, donne rentrées.'),

    // Palier 4 : saisie, sujet éloigné, sujet inversé, faux chef
    E('a5-oce-401', 4, T, 'Les petits crabes qui vivaient sous ce rocher sont', 'partir', 'partis', 'vers une autre cachette.', 'Le sujet est loin : « les petits crabes », masculin pluriel. Avec « être », le participe prend un s, partis.'),
    E('a5-oce-402', 4, T, 'Madame la capitaine, vous êtes', 'arriver', 'arrivée', 'à l\'heure malgré la tempête !', 'Piège : ce « vous » de politesse ne désigne qu\'une personne, une femme. Féminin singulier : arrivée, sans s.'),
    E('a5-oce-403', 4, T, 'Les plongeuses qui explorent l\'épave sont', 'sortir', 'sorties', 'de l\'eau en souriant.', 'Le chef n\'est pas « l\'épave » mais « les plongeuses », féminin pluriel : avec « être », on écrit sorties.'),
    E('a5-oce-404', 4, T, 'Paul et sa sœur Julie sont', 'venir', 'venus', 'admirer les coquillages de la plage.', 'Un garçon et une fille : le sujet « Paul et sa sœur Julie » est masculin pluriel, le participe prend un s.'),
    E('a5-oce-405', 4, T, 'La classe de Monsieur Martin est', 'aller', 'allée', 'à l\'aquarium de la ville.', 'Le chef est « la classe », féminin singulier, et non « Monsieur Martin » : avec « être », on écrit allée.'),
    E('a5-oce-406', 4, T, 'Le groupe de tortues est', 'arriver', 'arrivé', 'sur la plage pendant la nuit.', 'Le chef est « le groupe », masculin singulier, et non « tortues » : avec « être », le participe reste arrivé.'),
    E('a5-oce-407', 4, T, 'Les filles du club de voile sont', 'rester', 'restées', 'au port pour réparer leur bateau.', 'Le chef est « les filles », féminin pluriel, et non « le club » : avec « être », le participe prend -es.'),
    E('a5-oce-408', 4, T, 'Hier soir, dans la baie, sont', 'arriver', 'arrivés', 'trois grands voiliers.', 'Le sujet est placé après le verbe : « trois grands voiliers », masculin pluriel. Le participe prend un s.'),
    E('a5-oce-409', 4, T, 'Sur cette petite île sont', 'naître', 'nées', 'des centaines de tortues marines.', 'Qui est-ce qui est né ? « Des centaines de tortues marines », placées après : féminin pluriel, donc nées.'),
    E('a5-oce-410', 4, T, 'Ma tante, qui collectionnait les coquillages depuis l\'enfance, est', 'devenir', 'devenue', 'biologiste marine.', 'Le sujet « ma tante » est loin du verbe, mais c\'est bien lui le chef : féminin singulier, devenue.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, réponse à « quoi ? » après le verbe ou absente : pas d'accord
    H('a6-oce-101', 1, T, 'Le plongeur a', 'photographier', 'photographié', 'une tortue marine.', 'Il a photographié quoi ? « Une tortue marine », placée après le verbe : avec « avoir », pas d\'accord.', ['photographiée', 'photographiés', 'photographier']),
    H('a6-oce-102', 1, T, 'Les dauphins ont', 'sauter', 'sauté', 'très haut derrière le bateau.', 'Avec « avoir », on n\'accorde jamais avec le sujet « les dauphins », et ici aucune réponse à « quoi ? ».', ['sautés', 'sautées', 'sauter']),
    H('a6-oce-103', 1, T, 'Ma sœur a', 'ramasser', 'ramassé', 'des coquillages tout l\'après-midi.', 'Elle a ramassé quoi ? « Des coquillages », placés après le verbe : avec « avoir », pas d\'accord.', ['ramassée', 'ramassés', 'ramasser']),
    H('a6-oce-104', 1, T, 'Les baleines ont', 'chanter', 'chanté', 'pendant des heures sous l\'eau.', 'Avec « avoir », pas d\'accord avec le sujet « les baleines » : on écrit « elles ont chanté », sans e ni s.', ['chantées', 'chantés', 'chanter']),
    H('a6-oce-105', 1, T, 'Le gardien a', 'allumer', 'allumé', 'la lampe du phare au coucher du soleil.', 'Il a allumé quoi ? « La lampe du phare », placée après le verbe : avec « avoir », le participe ne change pas.', ['allumée', 'allumés', 'allumer']),
    H('a6-oce-106', 1, T, 'Nous avons', 'visiter', 'visité', 'un aquarium géant à Brest.', 'Nous avons visité quoi ? « Un aquarium géant », placé après le verbe : avec « avoir », pas d\'accord.', ['visités', 'visitée', 'visiter']),
    H('a6-oce-107', 1, T, 'Les explorateurs ont', 'découvrir', 'découvert', 'une épave couverte de coraux.', 'Ils ont découvert quoi ? « Une épave », placée après le verbe : avec « avoir », le participe reste découvert.', ['découverte', 'découverts', 'découvrir']),
    H('a6-oce-108', 1, T, 'Les élèves ont', 'nager', 'nagé', 'avec un masque et un tuba.', 'Avec « avoir », pas d\'accord avec le sujet « les élèves », et aucune réponse à « quoi ? » : on écrit nagé.', ['nagés', 'nagées', 'nager']),
    H('a6-oce-109', 1, T, 'Sur l\'île de Kensuké, la mer a', 'recouvrir', 'recouvert', 'les rochers de la plage.', 'La mer a recouvert quoi ? « Les rochers », placés après le verbe : avec « avoir », pas d\'accord.', ['recouverte', 'recouverts', 'recouvrir']),
    H('a6-oce-110', 1, T, 'Mes cousines ont', 'construire', 'construit', 'un grand château de sable.', 'Elles ont construit quoi ? « Un grand château », placé après : pas d\'accord, ni avec lui, ni avec « mes cousines ».', ['construites', 'construite', 'construire']),

    // Palier 2 : saisie, pas d'accord, participes irréguliers
    H('a6-oce-201', 2, T, 'Les marins ont', 'prendre', 'pris', 'la mer avant le lever du soleil.', 'Ils ont pris quoi ? « La mer », placée après le verbe : avec « avoir », le participe reste « pris ».'),
    H('a6-oce-202', 2, T, 'Depuis la plage, Lucie a', 'voir', 'vu', 'trois dauphins.', 'Elle a vu quoi ? « Trois dauphins », placés après le verbe : avec « avoir », pas d\'accord, on écrit vu.'),
    H('a6-oce-203', 2, T, 'Les enfants ont', 'faire', 'fait', 'une belle collection de coquillages.', 'Ils ont fait quoi ? « Une belle collection », placée après le verbe : avec « avoir », le participe reste fait.'),
    H('a6-oce-204', 2, T, 'Ma grand-mère a', 'écrire', 'écrit', 'un livre sur les phares de Bretagne.', 'Elle a écrit quoi ? « Un livre », placé après le verbe : avec « avoir », pas d\'accord avec « ma grand-mère ».'),
    H('a6-oce-205', 2, T, 'Les tortues marines ont', 'pondre', 'pondu', 'leurs œufs dans le sable chaud.', 'Elles ont pondu quoi ? « Leurs œufs », placés après le verbe : avec « avoir », le participe reste pondu.'),
    H('a6-oce-206', 2, T, 'Vous avez', 'mettre', 'mis', 'vos palmes avant de plonger ?', 'Vous avez mis quoi ? « Vos palmes », placées après le verbe : avec « avoir », le participe reste « mis ».'),
    H('a6-oce-207', 2, T, 'Ce matin, les filles ont', 'offrir', 'offert', 'à leur maman une étoile de mer en tissu.', 'Elles ont offert quoi ? « Une étoile de mer », placée après le verbe : avec « avoir », pas d\'accord, offert.'),
    H('a6-oce-208', 2, T, 'Ce matin, la marée basse a', 'découvrir', 'découvert', 'des centaines de coquillages.', 'Elle a découvert quoi ? « Des centaines de coquillages », placés après : avec « avoir », pas d\'accord.'),
    H('a6-oce-209', 2, T, 'Les océanographes ont', 'recueillir', 'recueilli', 'des échantillons d\'eau très profonde.', 'Ils ont recueilli quoi ? « Des échantillons », placés après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-oce-210', 2, T, 'Le capitaine a', 'choisir', 'choisi', 'une route calme pour traverser.', 'Il a choisi quoi ? « Une route calme », placée après le verbe : avec « avoir », le participe reste choisi.'),

    // Palier 3 : saisie, réponse à « quoi ? » placée avant (que, l', les) : accord
    H('a6-oce-301', 3, T, 'Les coquillages que Zoé a', 'trouver', 'trouvés', 'brillent au soleil.', 'Zoé a trouvé quoi ? « que », c\'est-à-dire « les coquillages », placé avant : accord au masculin pluriel.'),
    H('a6-oce-302', 3, T, 'La baleine que nous avons', 'apercevoir', 'aperçue', 'nageait avec son petit.', 'Nous avons aperçu quoi ? « que », qui remplace « la baleine », placé avant : accord au féminin singulier.'),
    H('a6-oce-303', 3, T, 'Cette épave, les plongeurs l\'ont', 'explorer', 'explorée', 'pendant deux heures.', 'Ils ont exploré quoi ? « l\' », qui remplace « cette épave », placé avant : accord au féminin singulier.'),
    H('a6-oce-304', 3, T, 'Les dauphins, je les ai', 'photographier', 'photographiés', 'depuis le pont du bateau.', 'J\'ai photographié quoi ? « les », qui remplace « les dauphins », placé avant : accord au masculin pluriel.'),
    H('a6-oce-305', 3, T, 'La carte que le capitaine a', 'dessiner', 'dessinée', 'montre toutes les îles.', 'Il a dessiné quoi ? « que », qui remplace « la carte », placé avant : accord au féminin singulier, dessinée.'),
    H('a6-oce-306', 3, T, 'Les tortues que les biologistes ont', 'compter', 'comptées', 'sont nombreuses cette année.', 'Ils ont compté quoi ? « que », c\'est-à-dire « les tortues », placé avant : accord au féminin pluriel.'),
    H('a6-oce-307', 3, T, 'Les phares que nous avons', 'visiter', 'visités', 'sont très anciens.', 'Nous avons visité quoi ? « que », qui remplace « les phares », placé avant : accord au masculin pluriel.'),
    H('a6-oce-308', 3, T, 'Cette jolie étoile de mer, Hugo l\'a', 'dessiner', 'dessinée', 'dans son carnet.', 'Hugo a dessiné quoi ? « l\' », qui remplace « cette jolie étoile de mer », placé avant : accord au féminin singulier.'),
    H('a6-oce-309', 3, T, 'Les vagues que les surfeurs ont', 'attendre', 'attendues', 'arrivent enfin.', 'Ils ont attendu quoi ? « que », c\'est-à-dire « les vagues », placé avant : accord au féminin pluriel.'),
    H('a6-oce-310', 3, T, 'Les photos que tu as', 'prendre', 'prises', 'sous l\'eau sont magnifiques.', 'Tu as pris quoi ? « que », qui remplace « les photos », placé avant : accord au féminin pluriel, prises.'),

    // Palier 4 : saisie, pièges (faux chef, sujet féminin pluriel sans accord, participes irréguliers)
    H('a6-oce-401', 4, T, 'Ces jeunes dauphins, les biologistes leur ont', 'donner', 'donné', 'des noms amusants.', 'Piège : « leur » répond à « à qui ? », pas à « quoi ? ». Ils ont donné quoi ? Des noms, placés après : donné.'),
    H('a6-oce-402', 4, T, 'La perle rare que mon frère a enfin', 'trouver', 'trouvée', 'brille dans sa main.', 'Il a trouvé quoi ? « que », qui remplace « la perle rare », placé avant : accord au féminin singulier.'),
    H('a6-oce-403', 4, T, 'Quelles espèces les plongeurs ont-ils', 'observer', 'observées', 'autour de l\'épave ?', 'Ils ont observé quoi ? « Quelles espèces », placées avant le verbe dans la question : accord au féminin pluriel.'),
    H('a6-oce-404', 4, T, 'Les mouettes qui ont', 'suivre', 'suivi', 'le bateau crient au-dessus du port.', 'Ici « qui » est le sujet. Elles ont suivi quoi ? « Le bateau », placé après : pas d\'accord, suivi.'),
    H('a6-oce-405', 4, T, 'Les histoires de marins que mon grand-père nous a', 'raconter', 'racontées', 'font rêver toute la famille.', 'Il a raconté quoi ? « que », c\'est-à-dire « les histoires » et non « marins » : accord au féminin pluriel.'),
    H('a6-oce-406', 4, T, 'Cette île, les explorateurs l\'ont', 'découvrir', 'découverte', 'il y a très longtemps.', 'Ils ont découvert quoi ? « l\' », qui remplace « cette île », placé avant : accord au féminin, découverte.'),
    H('a6-oce-407', 4, T, 'Les coquillages de ma collection, je les ai', 'ramasser', 'ramassés', 'sur cette plage.', 'J\'ai ramassé quoi ? « les », qui remplace « les coquillages », placé avant : accord au masculin pluriel.'),
    H('a6-oce-408', 4, T, 'Les lettres que le vieux marin a', 'écrire', 'écrites', 'à sa famille sont exposées au musée.', 'Il a écrit quoi ? « que », c\'est-à-dire « les lettres », placé avant : féminin pluriel, et on entend le t, écrites.'),
    H('a6-oce-409', 4, T, 'Des crevettes, nous en avons', 'pêcher', 'pêché', 'tout l\'après-midi.', 'Piège : « en » est placé avant le verbe, mais avec « en », le participe ne s\'accorde pas : pêché.'),
    H('a6-oce-410', 4, T, 'La plongée que nous avons', 'faire', 'faite', 'hier restera un beau souvenir.', 'Nous avons fait quoi ? « que », qui remplace « la plongée », placé avant : « fait » devient « faite ».')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples, couleurs venant d'un nom, une couleur composée
    K('a7-oce-101', 1, T, 'Le poisson-clown porte des bandes', 'blanc', 'blanches', 'sur son corps orange.', '« Blanc » est une couleur simple : il s\'accorde avec « des bandes », féminin pluriel, et devient blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-oce-102', 1, T, 'Cette tortue marine a une carapace', 'vert', 'verte', 'et brillante.', '« Vert » est une couleur simple : il s\'accorde avec « une carapace », féminin singulier, et prend un e.', ['vert', 'vertes', 'verts']),
    K('a7-oce-103', 1, T, 'Les phoques ont de grands yeux', 'marron', 'marron', 'et très doux.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « yeux ».', ['marrons', 'marronne', 'marronnes']),
    K('a7-oce-104', 1, T, 'Les dauphins nagent dans des eaux', 'bleu clair', 'bleu clair', 'et transparentes.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « des eaux ».', ['bleues claires', 'bleus clairs', 'bleue claire']),
    K('a7-oce-105', 1, T, 'Ces petits coquillages', 'jaune', 'jaunes', 'viennent des Caraïbes.', '« Jaune » est une couleur simple : il s\'accorde avec « ces petits coquillages », masculin pluriel, et prend un s.', ['jaune', 'jaunent', 'jaunies']),
    K('a7-oce-106', 1, T, 'Les voiles du bateau sont', 'violet', 'violettes', 'comme des fleurs de lavande.', '« Violet » s\'accorde avec « les voiles », féminin pluriel : au féminin, il double le t, violettes.', ['violets', 'violetes', 'violet']),
    K('a7-oce-107', 1, T, 'Le récif abrite des poissons', 'turquoise', 'turquoise', 'et des coraux.', '« Turquoise » est d\'abord une pierre : cette couleur vient d\'un nom et ne s\'accorde pas avec « des poissons ».', ['turquoises', 'turquoisent', 'turquoisés']),
    K('a7-oce-108', 1, T, 'L\'orque a une peau', 'noir', 'noire', 'avec de belles taches blanches.', '« Noir » est une couleur simple : il s\'accorde avec « une peau », féminin singulier, et prend un e.', ['noir', 'noires', 'noirs']),
    K('a7-oce-109', 1, T, 'Sur le port, les bouées', 'citron', 'citron', 'flottent près des bateaux.', '« Citron » est un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « les bouées ».', ['citrons', 'citronnes', 'citronnées']),
    K('a7-oce-110', 1, T, 'Les petits crabes', 'brun', 'bruns', 'se cachent sous les algues.', '« Brun » est une couleur simple : il s\'accorde avec « les petits crabes », masculin pluriel, et prend un s.', ['brun', 'brunes', 'brune']),

    // Palier 2 : saisie, couleurs simples et premières couleurs venant d'un nom
    K('a7-oce-201', 2, T, 'Les longues algues', 'vert', 'vertes', 'dansent au fond de l\'eau.', '« Vert » est une couleur simple : il s\'accorde avec « les longues algues », féminin pluriel, et prend -es.'),
    K('a7-oce-202', 2, T, 'Les marins enfilent des cirés', 'jaune', 'jaunes', 'avant la sortie en mer.', '« Jaune » est une couleur simple : il s\'accorde avec « des cirés », masculin pluriel, et prend un s.'),
    K('a7-oce-203', 2, T, 'Dans le bassin, des étoiles de mer', 'orange', 'orange', 'se reposent sur les rochers.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et reste invariable, même au pluriel.'),
    K('a7-oce-204', 2, T, 'Les phares de cette côte sont', 'blanc', 'blancs', 'et très hauts.', '« Blanc » est une couleur simple : il s\'accorde avec « les phares », masculin pluriel, et prend un s.'),
    K('a7-oce-205', 2, T, 'Ces petites méduses', 'violet', 'violettes', 'flottent près de la surface.', '« Violet » s\'accorde avec « ces petites méduses », féminin pluriel : il double le t et prend -es.'),
    K('a7-oce-206', 2, T, 'Sur le sable, je ramasse des coquilles', 'crème', 'crème', 'très fines.', '« Crème » est d\'abord un nom : cette couleur ne s\'accorde pas avec « des coquilles », pas de s.'),
    K('a7-oce-207', 2, T, 'Les dauphins de cette baie sont', 'gris', 'gris', 'et très joueurs.', '« Gris » s\'accorde avec « les dauphins », masculin pluriel, mais il finit déjà par un s : il ne change pas.'),
    K('a7-oce-208', 2, T, 'La coque de notre bateau est', 'bleu', 'bleue', 'comme la mer.', '« Bleu » s\'accorde avec « la coque », féminin singulier, et non avec « bateau » : il prend un e.'),
    K('a7-oce-209', 2, T, 'Les gilets de sauvetage', 'orange', 'orange', 'sont rangés dans le coffre.', '« Orange » vient du nom d\'un fruit : cette couleur ne s\'accorde pas avec « les gilets », pas de s.'),
    K('a7-oce-210', 2, T, 'Les tortues marines pondent des œufs', 'blanc', 'blancs', 'comme des balles de ping-pong.', '« Blanc » est une couleur simple : il s\'accorde avec « des œufs », masculin pluriel, et prend un s.'),

    // Palier 3 : saisie, couleurs venant d'un nom, rose et pourpre qui s'accordent, couleurs composées
    K('a7-oce-301', 3, T, 'Au coucher du soleil, les rochers du port sont', 'ocre', 'ocre', 'et dorés.', '« Ocre » est d\'abord le nom d\'une terre : cette couleur ne s\'accorde pas avec « les rochers ».'),
    K('a7-oce-302', 3, T, 'Cette mer aux eaux', 'émeraude', 'émeraude', 'attire les plongeurs du monde entier.', '« Émeraude » est le nom d\'une pierre précieuse : cette couleur ne s\'accorde pas avec « les eaux ».'),
    K('a7-oce-303', 3, T, 'Des milliers de petits poissons', 'argent', 'argent', 'scintillent sous la surface.', '« Argent » est le nom d\'un métal : cette couleur ne s\'accorde pas avec « poissons », pas de s.'),
    K('a7-oce-304', 3, T, 'Les explorateurs portent des combinaisons', 'kaki', 'kaki', 'et des masques noirs.', '« Kaki » vient d\'un mot étranger qui veut dire « couleur de poussière » : cette couleur ne s\'accorde pas avec « des combinaisons ».'),
    K('a7-oce-305', 3, T, 'Le soir, vus du Nautilus, les nuages deviennent', 'rose', 'roses', 'puis violets.', '« Rose » vient d\'une fleur, mais il fait partie des couleurs qui s\'accordent : avec « les nuages », roses.'),
    K('a7-oce-306', 3, T, 'Les coraux de ce récif sont', 'pourpre', 'pourpres', 'et jaunes.', '« Pourpre » fait partie des couleurs qui s\'accordent : avec « les coraux », masculin pluriel, il prend un s.'),
    K('a7-oce-307', 3, T, 'Le pêcheur porte des bottes', 'vert foncé', 'vert foncé', 'et un ciré jaune.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « des bottes ».'),
    K('a7-oce-308', 3, T, 'Les mouettes ont des ailes', 'gris perle', 'gris perle', 'et un bec rouge.', '« Gris perle » est une couleur faite de deux mots : elle reste invariable, même avec « des ailes ».'),
    K('a7-oce-309', 3, T, 'Les étoiles de mer', 'mauve', 'mauves', 'sont rares sur cette plage.', '« Mauve » vient d\'une fleur, mais il s\'accorde : avec « les étoiles de mer », féminin pluriel, il prend un s.'),
    K('a7-oce-310', 3, T, 'Les phares sont décorés de bandes', 'rouge vif', 'rouge vif', 'très visibles de loin.', '« Rouge vif » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des bandes ».'),

    // Palier 4 : saisie, pièges (couleur loin du nom, deux couleurs, attribut, mélange)
    K('a7-oce-401', 4, T, 'Les yeux de ce petit phoque sont', 'marron foncé', 'marron foncé', 'et très brillants.', '« Marron foncé » est une couleur faite de deux mots : elle reste invariable, même après le verbe « sont ».'),
    K('a7-oce-402', 4, T, 'Le capitaine hisse des drapeaux', 'bleu', 'bleus', 'et blancs pour saluer le port.', 'Deux couleurs simples séparées par « et » : chacune s\'accorde avec « des drapeaux », bleus et blancs.'),
    K('a7-oce-403', 4, T, 'Dans la lumière du matin, les poissons du récif semblent', 'orange', 'orange', '.', 'Même après « semblent », « orange » reste invariable : cette couleur vient du nom d\'un fruit.'),
    K('a7-oce-404', 4, T, 'Après la course sur la plage, les joues de ma petite sœur sont', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les joues », féminin pluriel, il prend un s.'),
    K('a7-oce-405', 4, T, 'Au soleil couchant, les dunes qui bordent la plage paraissent', 'fauve', 'fauves', '.', '« Fauve » fait partie des exceptions qui s\'accordent, comme rose ou mauve : avec « les dunes », fauves.'),
    K('a7-oce-406', 4, T, 'Les plongeuses admirent des éponges', 'jaune citron', 'jaune citron', 'accrochées au récif.', '« Jaune citron » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des éponges ».'),
    K('a7-oce-407', 4, T, 'Les galets de la plage, lisses et', 'blanc', 'blancs', ', brillent au soleil.', 'L\'adjectif est loin du nom, mais il parle des « galets », masculin pluriel : couleur simple, blancs.'),
    K('a7-oce-408', 4, T, 'Le soir, la mer et le ciel deviennent', 'violet', 'violets', 'au-dessus du phare.', 'Un nom féminin et un nom masculin ensemble : la couleur simple va au masculin pluriel, violets.'),
    K('a7-oce-409', 4, T, 'Les voiles du bateau de course sont', 'argent', 'argent', 'et noires.', '« Argent » est le nom d\'un métal et reste invariable, alors que « noires » s\'accorde avec « les voiles ».'),
    K('a7-oce-410', 4, T, 'Au coucher du soleil, les voiles prennent des reflets', 'orangé', 'orangés', 'magnifiques.', 'Piège : « orangé » n\'est pas le nom du fruit, c\'est un vrai adjectif tiré de lui : il s\'accorde, orangés.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt et cent multipliés, mille
    N('a8-oce-101', 1, T, 'Pour monter en haut de ce phare, il faut gravir', '200', 'deux cents', 'marches.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux cens', 'deux-cent']),
    N('a8-oce-102', 1, T, 'Le bateau de l\'île transporte', '80', 'quatre-vingts', 'passagers.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingt']),
    N('a8-oce-103', 1, T, 'Sur la plage, nous avons ramassé', '95', 'quatre-vingt-quinze', 'coquillages.', '« Vingt » est suivi d\'un autre nombre, « quinze » : il ne prend pas de s, quatre-vingt-quinze.', ['quatre-vingts-quinze', 'quatres-vingt-quinze', 'quatre-vingt-quinzes']),
    N('a8-oce-104', 1, T, 'Un grand dauphin adulte peut peser', '300', 'trois cents', 'kilogrammes.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois cens', 'troi cents']),
    N('a8-oce-105', 1, T, 'Ce récif abrite plus de', '500', 'cinq cents', 'espèces de poissons.', '« Cent » est multiplié par cinq et rien ne le suit : il prend un s, cinq cents.', ['cinq cent', 'cinqs cents', 'cinq cens']),
    N('a8-oce-106', 1, T, 'Le petit sous-marin descend à', '120', 'cent vingt', 'mètres de profondeur.', '« Cent » n\'est pas multiplié et « vingt » non plus : aucun des deux ne prend de s, cent vingt.', ['cent vingts', 'cents vingt', 'cents vingts']),
    N('a8-oce-107', 1, T, 'L\'aquarium accueille', '1 000', 'mille', 'visiteurs chaque jour.', '« Mille » ne prend jamais de s, et on ne met pas « un » devant : mille visiteurs.', ['milles', 'un mille', 'mile']),
    N('a8-oce-108', 1, T, 'Une tortue luth peut peser', '600', 'six cents', 'kilogrammes.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', ['six cent', 'six cens', 'sixs cents']),
    N('a8-oce-109', 1, T, 'Mon grand-père a', '81', 'quatre-vingt-un', 'ans et navigue encore.', '« Vingt » est suivi de « un » : pas de s, et pas de « et » après quatre-vingt, quatre-vingt-un.', ['quatre-vingts-un', 'quatre-vingts et un', 'quatre-vingt et un']),
    N('a8-oce-110', 1, T, 'Le grand port de la ville accueille', '2 000', 'deux mille', 'bateaux.', '« Mille » ne prend jamais de s, même multiplié par deux : deux mille.', ['deux milles', 'deux-milles', 'deux mile']),

    // Palier 2 : saisie, vingt, cent, dizaines
    N('a8-oce-201', 2, T, 'Cette baleine bleue mesure', '25', 'vingt-cinq', 'mètres de long.', 'Entre les nombres plus petits que cent, on met un trait d\'union : vingt-cinq, sans s à vingt.'),
    N('a8-oce-202', 2, T, 'Le club de plongée compte', '400', 'quatre cents', 'membres.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.'),
    N('a8-oce-203', 2, T, 'Ce grand voilier embarque', '90', 'quatre-vingt-dix', 'passagers pour la croisière.', '« Vingt » est suivi de « dix » : il ne prend pas de s, et des traits d\'union relient les trois mots.'),
    N('a8-oce-204', 2, T, 'À chaque ponte, la tortue marine dépose environ', '100', 'cent', 'œufs dans le sable.', '« Cent » tout seul n\'est pas multiplié : il ne prend pas de s, et on ne dit pas « un cent ».'),
    N('a8-oce-205', 2, T, 'Ce phare éclaire la mer depuis', '150', 'cent cinquante', 'ans.', '« Cent » n\'est pas multiplié et il est suivi de « cinquante » : pas de s, cent cinquante.'),
    N('a8-oce-206', 2, T, 'Le grand bassin de l\'aquarium abrite', '280', 'deux cent quatre-vingts', 'poissons.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié et en fin de nombre, prend un s.'),
    N('a8-oce-207', 2, T, 'Le ferry peut transporter', '260', 'deux cent soixante', 'voitures jusqu\'à l\'île.', '« Cent » est multiplié par deux, mais suivi de « soixante » : il ne prend pas de s, deux cent soixante.'),
    N('a8-oce-208', 2, T, 'Sur les rochers, nous avons compté', '85', 'quatre-vingt-cinq', 'étoiles de mer.', '« Vingt » est suivi de « cinq » : il ne prend pas de s, quatre-vingt-cinq, avec deux traits d\'union.'),
    N('a8-oce-209', 2, T, 'Ce sous-marin de recherche peut plonger à', '900', 'neuf cents', 'mètres de profondeur.', '« Cent » est multiplié par neuf et termine le nombre : il prend un s, neuf cents.'),
    N('a8-oce-210', 2, T, 'Cette épave repose à', '70', 'soixante-dix', 'mètres sous la surface.', 'Entre les nombres plus petits que cent, on met un trait d\'union : soixante-dix.'),

    // Palier 3 : saisie, mille, nombres plus longs
    N('a8-oce-301', 3, T, 'Les explorateurs ont plongé à', '3 240', 'trois mille deux cent quarante', 'mètres dans un sous-marin.', '« Mille » ne prend jamais de s. « Cent » est multiplié par deux, mais suivi de « quarante » : pas de s.'),
    N('a8-oce-302', 3, T, 'La Grande Barrière de corail s\'étend sur environ', '2 300', 'deux mille trois cents', 'kilomètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par trois et en fin de nombre, prend un s.'),
    N('a8-oce-303', 3, T, 'Ce bateau de pêche a rapporté', '4 290', 'quatre mille deux cent quatre-vingt-dix', 'kilogrammes de sardines.', '« Mille » ne prend jamais de s. « Cent » est suivi d\'autres nombres, et « vingt » de « dix » : aucun s.'),
    N('a8-oce-304', 3, T, 'Pour atteindre la lanterne du phare, on gravit', '365', 'trois cent soixante-cinq', 'marches.', '« Cent » est suivi d\'autres nombres : pas de s. Un trait d\'union relie « soixante » et « cinq ».'),
    N('a8-oce-305', 3, T, 'Pour son exposition, notre classe a rassemblé', '1 200', 'mille deux cents', 'coquillages.', '« Mille » ne change pas. « Cent » est multiplié par deux et termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),
    N('a8-oce-306', 3, T, 'Le voyage des explorateurs a duré', '180', 'cent quatre-vingts', 'jours en mer.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s. « Cent », seul, n\'en prend pas.'),
    N('a8-oce-307', 3, T, 'Cette année, on a compté', '5 080', 'cinq mille quatre-vingts', 'nids de tortues sur l\'île.', '« Mille » ne prend jamais de s. « Vingt », multiplié et à la fin du nombre, prend un s : quatre-vingts.'),
    N('a8-oce-308', 3, T, 'L\'éléphant de mer peut plonger à', '1 500', 'mille cinq cents', 'mètres de profondeur.', '« Mille » ne prend pas de s, et on ne met pas « un » devant. « Cent » finit le nombre : cinq cents.', { variants: ['quinze cents', 'quinze-cents'] }),
    N('a8-oce-309', 3, T, 'La grande course de voiliers réunit', '220', 'deux cent vingt', 'bateaux au départ.', '« Cent » est suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.'),
    N('a8-oce-310', 3, T, 'Ce petit sous-marin jaune a déjà fait', '480', 'quatre cent quatre-vingts', 'plongées.', '« Cent » est suivi d\'autres nombres : pas de s. « Quatre-vingts » termine le nombre : vingt prend un s.'),

    // Palier 4 : saisie, pièges (et un, cent suivi, vingt caché, grands nombres)
    N('a8-oce-401', 4, T, 'Ce vieux phare guide les marins depuis', '71', 'soixante et onze', 'ans.', 'Avec « et », on ne met pas de trait d\'union dans l\'écriture traditionnelle : soixante et onze. Depuis 1990, on peut aussi écrire soixante-et-onze.'),
    N('a8-oce-402', 4, T, 'Le port de plaisance accueille', '301', 'trois cent un', 'voiliers.', '« Cent » est multiplié par trois, mais suivi de « un » : il ne prend pas de s, et on n\'ajoute pas « et ».'),
    N('a8-oce-403', 4, T, 'Le navire des explorateurs a parcouru', '8 400', 'huit mille quatre cents', 'kilomètres.', '« Mille » reste invariable. « Cent », multiplié par quatre et à la fin du nombre, prend un s.'),
    N('a8-oce-404', 4, T, 'Le dessin de la pieuvre géante se trouve à la page', '80', 'quatre-vingt', 'de mon livre.', 'Piège : « page quatre-vingt » veut dire « la quatre-vingtième page ». Le nombre indique un rang : vingt reste sans s.'),
    N('a8-oce-405', 4, T, 'Ma grand-tante, passionnée de voile, fête ses', '99', 'quatre-vingt-dix-neuf', 'ans.', '« Vingt » est suivi de « dix-neuf » : pas de s, et des traits d\'union relient les quatre mots.'),
    N('a8-oce-406', 4, T, 'En une semaine, les biologistes ont photographié', '1 580', 'mille cinq cent quatre-vingts', 'poissons.', '« Cent » est suivi d\'autres nombres : pas de s. « Vingt », multiplié et en fin de nombre, en prend un.'),
    N('a8-oce-407', 4, T, 'Pendant sa plongée, mon père a pris', '620', 'six cent vingt', 'photos du récif.', '« Cent » est suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : il reste sans s.'),
    N('a8-oce-408', 4, T, 'Cette encyclopédie de la mer compte', '2 080', 'deux mille quatre-vingts', 'pages.', '« Mille » ne change pas. « Vingt » est multiplié par quatre et termine le nombre : quatre-vingts.'),
    N('a8-oce-409', 4, T, 'Le musée de la mer expose', '4 200', 'quatre mille deux cents', 'coquillages du monde entier.', '« Mille » ne prend jamais de s. « Cent » est multiplié par deux et finit le nombre : deux cents.'),
    N('a8-oce-410', 4, T, 'Les premiers poissons sont apparus dans les océans il y a environ', '500', 'cinq cents', 'millions d\'années.', 'Piège : « millions » est un nom, pas un nombre comme vingt ou mille. « Cent » finit donc le nombre : cinq cents.')
  ]);
})();
