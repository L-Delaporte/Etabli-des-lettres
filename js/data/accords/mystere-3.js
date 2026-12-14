/** Thème mystere : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mystere';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const W = LettresBank.form('acc-11', 'mots-composes');
  // Citadelle : toutes les cartes d'accord des terres 1 à 11
  const P12 = LettresBank.form('acc-12', 'pluriel-nom');
  const A12 = LettresBank.form('acc-12', 'accord-adj');
  const V12 = LettresBank.form('acc-12', 'sujet-verbe');
  const C12 = LettresBank.form('acc-12', 'chaine');
  const E12 = LettresBank.form('acc-12', 'pp-etre');
  const H12 = LettresBank.form('acc-12', 'pp-avoir');
  const K12 = LettresBank.form('acc-12', 'couleurs');
  const N12 = LettresBank.form('acc-12', 'nombres');
  const M12 = LettresBank.form('acc-12', 'tout-meme');
  const R12 = LettresBank.form('acc-12', 'pronominaux');
  const W12 = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom, « même » au sens de « pareil » ou « aussi »
    M('a9-mys-101', 1, T, 'Sherlock Holmes cherche un indice pendant', 'tout', 'toute', 'la soirée.', '« Tout » est devant le nom « la soirée », féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'toutes', 'tous']),
    M('a9-mys-102', 1, T, 'Le club des enquêteurs se réunit', 'tout', 'tous', 'les mercredis dans la cabane.', '« Tout » est devant « les mercredis », masculin pluriel : il s\'accorde et s\'écrit « tous ».', ['tout', 'toutes', 'toute']),
    M('a9-mys-103', 1, T, 'Inès a résolu', 'tout', 'toutes', 'les énigmes du vieux livre.', '« Tout » est devant « les énigmes », féminin pluriel : il prend la marque du féminin et du pluriel, « toutes ».', ['tout', 'tous', 'toute']),
    M('a9-mys-104', 1, T, 'Lila a lu', 'tout', 'tout', 'le journal pour trouver un indice.', '« Tout » est devant « le journal », masculin singulier : il ne change pas, on écrit « tout le journal ».', ['tous', 'toute', 'toutes']),
    M('a9-mys-105', 1, T, 'Les jumeaux portent les', 'même', 'mêmes', 'chapeaux de détective.', '« Même » est devant le nom « chapeaux » et veut dire « pareils » : il s\'accorde au pluriel, les mêmes chapeaux.', ['même', 'mème', 'mèmes']),
    M('a9-mys-106', 1, T, 'Tom et Lou suivent la', 'même', 'même', 'piste depuis ce matin.', '« Même » veut dire « pareille » et parle de « la piste », au singulier : il ne prend pas de s.', ['mêmes', 'mème', 'meme']),
    M('a9-mys-107', 1, T, '', 'même', 'Même', 'les parents participent au jeu de piste.', 'Ici, « même » veut dire « aussi » : il ne change pas, même devant un nom au pluriel comme « les parents ».', ['Mêmes', 'Mème', 'Meme']),
    M('a9-mys-108', 1, T, 'Le code secret du coffre change', 'tout', 'tous', 'les trois jours.', '« Tout » est devant « les trois jours », masculin pluriel : il s\'accorde et devient « tous ».', ['tout', 'toutes', 'toute']),
    M('a9-mys-109', 1, T, 'Nous cherchons Le Mystère de la chambre jaune dans', 'tout', 'toute', 'la bibliothèque.', '« Tout » est devant « la bibliothèque », féminin singulier : il prend un e, « toute la bibliothèque ».', ['tout', 'toutes', 'tous']),
    M('a9-mys-110', 1, T, 'Les enquêtrices posent les', 'même', 'mêmes', 'questions à chaque témoin.', '« Même » est devant le nom « questions » et veut dire « pareilles » : il s\'accorde au pluriel, mêmes.', ['même', 'mème', 'mèmes']),

    // Palier 2 : saisie, « tout » devant un nom, « même » pareil ou aussi
    M('a9-mys-201', 2, T, 'Le grand jeu de piste organisé par le club dure', 'tout', 'tout', 'ce long week-end de printemps.', '« Tout » est devant « ce long week-end », masculin singulier : il ne change pas, tout ce week-end.'),
    M('a9-mys-202', 2, T, 'Après des années d\'enquête, le vieux détective connaît', 'tout', 'toutes', 'ces ruelles du port.', '« Tout » est devant « ces ruelles », féminin pluriel : il s\'accorde avec ce nom et devient « toutes ».'),
    M('a9-mys-203', 2, T, 'Ce matin, l\'inspectrice range', 'tout', 'tous', 'ses précieux indices dans une seule boîte.', '« Tout » est devant « ses précieux indices » : l\'adjectif s\'intercale, mais le nom « indices » est masculin pluriel, donc « tous ».'),
    M('a9-mys-204', 2, T, 'Depuis l\'été dernier, mes deux amies dévorent les', 'même', 'mêmes', 'romans policiers.', '« Même » veut dire « pareils » et accompagne le nom « romans », au pluriel : il prend un s, mêmes.'),
    M('a9-mys-205', 2, T, '', 'même', 'Même', 'le chien du voisin flaire la piste.', 'Ici, « même » veut dire « aussi » (le chien aussi flaire la piste) : il ne s\'accorde pas.'),
    M('a9-mys-206', 2, T, 'Les lettres du code secret se cachent sur', 'tout', 'toutes', 'les pages jaunies du vieil almanach.', '« Tout » est devant « les pages », féminin pluriel : il prend la marque du féminin pluriel, toutes.'),
    M('a9-mys-207', 2, T, 'Mila et Hugo ont trouvé le', 'même', 'même', 'indice, chacun de son côté.', '« Même » veut dire « pareil » et parle d\'un seul indice, « le même indice » : il reste au singulier.'),
    M('a9-mys-208', 2, T, 'Pour guider les bateaux, la lanterne du vieux phare clignote', 'tout', 'toute', 'cette nuit d\'orage.', '« Tout » est devant « cette nuit », féminin singulier : il prend un e et devient « toute ».'),
    M('a9-mys-209', 2, T, 'Pour cette énigme, Zoé sort', 'tout', 'tous', 'ses carnets de notes.', '« Tout » est devant « ses carnets », masculin pluriel : il s\'accorde et s\'écrit « tous ».'),
    M('a9-mys-210', 2, T, 'Les deux détectives, amis depuis l\'enfance, ont souvent les', 'même', 'mêmes', 'idées.', '« Même » veut dire « pareilles » et accompagne le nom « idées », au pluriel : on écrit « mêmes ».'),

    // Palier 3 : saisie, « tout » devant un adjectif (très), et « même »
    M('a9-mys-301', 3, T, 'Le détective a trouvé un', 'tout', 'tout', 'petit bouton sous le tapis.', 'Devant l\'adjectif « petit », « tout » veut dire « très » : il ne change pas, un tout petit bouton.'),
    M('a9-mys-302', 3, T, 'Une', 'tout', 'toute', 'petite clé ouvre le coffre secret.', '« Tout » veut dire « très » devant « petite » : devant un féminin qui commence par une consonne, il devient « toute ».'),
    M('a9-mys-303', 3, T, 'Louise est', 'tout', 'tout', 'étonnée par la solution de l\'énigme.', 'Devant « étonnée », féminin qui commence par une voyelle, « tout » veut dire « très » et ne change pas.'),
    M('a9-mys-304', 3, T, 'Pour son anniversaire, Noé reçoit une loupe', 'tout', 'toute', 'neuve.', '« Tout » veut dire « très » devant « neuve », féminin qui commence par une consonne : il devient « toute ».'),
    M('a9-mys-305', 3, T, 'Le message secret est écrit en', 'tout', 'toutes', 'petites lettres.', '« Tout » veut dire « très » devant « petites », féminin pluriel commençant par une consonne : il devient « toutes ».'),
    M('a9-mys-306', 3, T, 'Dans les deux carnets, le détective retrouve les', 'même', 'mêmes', 'curieux dessins à l\'encre bleue.', '« Même » veut dire « pareils » : l\'adjectif « curieux » s\'intercale, mais « même » accompagne le nom « dessins », au pluriel.'),
    M('a9-mys-307', 3, T, 'Dans la serre, les vitres', 'tout', 'tout', 'embuées cachent un message écrit au doigt.', 'Devant « embuées », féminin pluriel qui commence par une voyelle, « tout » veut dire « très » : il ne change pas.'),
    M('a9-mys-308', 3, T, 'Le vieux plan du trésor est', 'tout', 'tout', 'froissé, mais encore lisible.', 'Devant l\'adjectif « froissé », masculin, « tout » veut dire « très » : il ne change pas.'),
    M('a9-mys-309', 3, T, 'Zoé est', 'tout', 'tout', 'heureuse d\'avoir trouvé le code.', '« Heureuse » commence par un h muet, comme par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    M('a9-mys-310', 3, T, '', 'même', 'Même', 'les plus grands détectives cherchent parfois longtemps.', 'Ici, « même » veut dire « aussi » : il ne change pas, même devant « les plus grands détectives ».'),

    // Palier 4 : saisie, pièges (consonne ou voyelle, « tout une », « en même temps », « même » aussi)
    M('a9-mys-401', 4, T, 'Les enquêtrices sont', 'tout', 'toutes', 'contentes de leur découverte.', 'Devant « contentes », féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes contentes.'),
    M('a9-mys-402', 4, T, 'Clara est', 'tout', 'tout', 'émue en ouvrant la boîte à secrets.', 'Piège : « émue » est féminin, mais commence par une voyelle. « Tout » veut dire « très » et ne change pas.'),
    M('a9-mys-403', 4, T, 'Le club a passé', 'tout', 'toute', 'une journée à déchiffrer le code.', '« Tout » est devant « une journée », féminin singulier : il s\'accorde avec ce nom, toute une journée.'),
    M('a9-mys-404', 4, T, 'Les enfants, et', 'même', 'même', 'leurs parents, ont adoré le jeu de piste.', 'Ici, « même » veut dire « aussi » (les parents aussi) : il ne change pas, même devant un nom au pluriel.'),
    M('a9-mys-405', 4, T, 'Les jumeaux cherchent', 'tout', 'tous', 'les deux la clé du grenier.', '« Tous les deux » parle des jumeaux, masculin pluriel : « tout » s\'accorde et s\'écrit « tous ».'),
    M('a9-mys-406', 4, T, 'Sur la vitre, Inès repère de', 'tout', 'tout', 'petits points de peinture.', 'Devant l\'adjectif masculin « petits », « tout » veut dire « très » : il ne change pas, même au pluriel.'),
    M('a9-mys-407', 4, T, 'Les deux équipes arrivent en', 'même', 'même', 'temps au dernier indice.', 'Dans « en même temps », « même » accompagne le nom « temps », au singulier : il ne prend pas de s.'),
    M('a9-mys-408', 4, T, 'Les jumelles ont dessiné la carte au trésor', 'elle-même', 'elles-mêmes', ', sans aucune aide.', '« Même », relié par un trait d\'union au pronom « elles », au pluriel, s\'accorde avec lui : elles-mêmes.'),
    M('a9-mys-409', 4, T, 'Après un été d\'enquêtes au grand air, Lou et Inès reviennent', 'tout', 'toutes', 'hâlées.', 'Piège : « hâlées » (bronzées) commence par un h aspiré, traité comme une consonne : « tout » (très) s\'accorde, toutes.'),
    M('a9-mys-410', 4, T, 'Applaudies par la classe, les deux enquêtrices deviennent', 'tout', 'toutes', 'roses.', 'Devant « roses », féminin pluriel qui commence par une consonne, « tout » (très) s\'accorde : toutes roses.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-mys-101', 1, T, 'Les enquêtrices se sont', 'cacher', 'cachées', 'derrière le grand rideau du salon.', 'Avec un verbe en « se », le participe s\'accorde ici avec le sujet « les enquêtrices », féminin pluriel : cachées.', ['caché', 'cachés', 'cacher']),
    R('a10-mys-102', 1, T, 'Le détective s\'est', 'lever', 'levé', 'très tôt pour suivre la piste.', 'Le sujet « le détective » est masculin singulier : le participe « levé » ne prend ni e ni s.', ['levée', 'levés', 'lever']),
    R('a10-mys-103', 1, T, 'Ma sœur s\'est', 'réveiller', 'réveillée', 'en pensant à la solution de l\'énigme.', 'Le sujet « ma sœur » est féminin singulier : le participe s\'accorde avec lui et prend un e, réveillée.', ['réveillé', 'réveillés', 'réveiller']),
    R('a10-mys-104', 1, T, 'Les jumeaux se sont', 'amuser', 'amusés', 'à inventer un code secret.', 'Le sujet « les jumeaux » est masculin pluriel : le participe s\'accorde avec lui et prend un s, amusés.', ['amusé', 'amusées', 'amuser']),
    R('a10-mys-105', 1, T, 'Les feuilles du carnet se sont', 'envoler', 'envolées', 'par la fenêtre ouverte.', 'Le chef du sujet est « les feuilles », féminin pluriel : le participe prend -es, envolées.', ['envolé', 'envolés', 'envoler']),
    R('a10-mys-106', 1, T, 'Léo s\'est', 'promener', 'promené', 'dans le parc pour chercher des indices.', 'Le sujet « Léo » est un garçon, masculin singulier : le participe s\'écrit « promené », sans e ni s.', ['promenée', 'promenés', 'promener']),
    R('a10-mys-107', 1, T, 'Les filles du club se sont', 'installer', 'installées', 'dans la cabane pour réfléchir.', 'Le chef du sujet est « les filles », féminin pluriel : le participe s\'accorde et prend -es, installées.', ['installé', 'installés', 'installer']),
    R('a10-mys-108', 1, T, 'La boîte à secrets s\'est', 'ouvrir', 'ouverte', 'd\'un seul petit clic.', 'Le sujet « la boîte » est féminin singulier : le participe de « ouvrir » s\'accorde avec lui, ouverte.', ['ouvert', 'ouverts', 'ouvrir']),
    R('a10-mys-109', 1, T, 'Les enquêteurs se sont', 'arrêter', 'arrêtés', 'devant une curieuse statue.', 'Le sujet « les enquêteurs » est masculin pluriel : le participe s\'accorde avec lui et prend un s, arrêtés.', ['arrêté', 'arrêtées', 'arrêter']),
    R('a10-mys-110', 1, T, 'Zoé et Lila se sont', 'préparer', 'préparées', 'pour le grand jeu de piste.', 'Le sujet « Zoé et Lila » désigne deux filles, féminin pluriel : le participe prend -es, préparées.', ['préparé', 'préparés', 'préparer']),

    // Palier 2 : saisie, accord avec le sujet
    R('a10-mys-201', 2, T, 'Hier soir, Inès s\'est', 'coucher', 'couchée', 'en rêvant de codes secrets.', 'Le sujet « Inès » est une fille, féminin singulier : le participe s\'accorde et prend un e, couchée.'),
    R('a10-mys-202', 2, T, 'Mes cousins de la campagne se sont', 'tromper', 'trompés', 'de chemin pendant le jeu de piste.', 'Le chef du sujet est « mes cousins », masculin pluriel ; « de la campagne » ne compte pas : trompés.'),
    R('a10-mys-203', 2, T, 'La chatte du voisin s\'est', 'glisser', 'glissée', 'sous le buffet de la cuisine.', 'Le chef du sujet est « la chatte », féminin singulier : le participe s\'accorde et prend un e, glissée.'),
    R('a10-mys-204', 2, T, 'Les garçons du club se sont', 'approcher', 'approchés', 'sans bruit de la vitrine.', 'Le chef du sujet est « les garçons », masculin pluriel : le participe s\'accorde et prend un s, approchés.'),
    R('a10-mys-205', 2, T, 'Sous la pluie, le message codé s\'est', 'effacer', 'effacé', 'à moitié.', 'Le chef du sujet est « le message », masculin singulier : le participe s\'écrit « effacé », sans e ni s.'),
    R('a10-mys-206', 2, T, 'Les deux amies se sont', 'asseoir', 'assises', 'au fond de la bibliothèque.', 'Le sujet « les deux amies » est féminin pluriel : le participe de « s\'asseoir » devient « assises ».'),
    R('a10-mys-207', 2, T, 'Mamie s\'est', 'souvenir', 'souvenue', 'de la cachette de ses vieilles lettres.', 'Le sujet « Mamie » est féminin singulier : le participe de « se souvenir » prend un e, souvenue.'),
    R('a10-mys-208', 2, T, 'Sur le bureau de l\'inspectrice, les indices se sont', 'accumuler', 'accumulés', 'peu à peu.', 'Le sujet est « les indices », masculin pluriel, et non « l\'inspectrice » : le participe prend un s, accumulés.'),
    R('a10-mys-209', 2, T, 'Toute l\'équipe s\'est', 'réunir', 'réunie', 'autour de la carte au trésor.', 'Le chef du sujet est « l\'équipe », féminin singulier : le participe de « réunir » prend un e, réunie.'),
    R('a10-mys-210', 2, T, 'Les lampes de poche se sont', 'allumer', 'allumées', 'd\'un coup dans le grenier.', 'Le chef du sujet est « les lampes », féminin pluriel : le participe s\'accorde et prend -es, allumées.'),

    // Palier 3 : saisie, nous, vous, je, sujet inversé, « qui », sujet avec un complément
    R('a10-mys-301', 3, T, 'Nous, les filles du club, nous nous sommes', 'lever', 'levées', 'aux aurores.', '« Nous », ce sont « les filles du club », féminin pluriel : le participe s\'accorde et prend -es, levées.'),
    R('a10-mys-302', 3, T, 'Vous vous êtes', 'amuser', 'amusés', ', les garçons, pendant le jeu de piste ?', '« Vous » parle aux garçons, masculin pluriel : le participe s\'accorde avec ce sujet et prend un s, amusés.'),
    R('a10-mys-303', 3, T, '« Je me suis', 'tromper', 'trompée', 'de code », avoue Clara en riant.', 'Ici, « je », c\'est Clara, une fille, féminin singulier : le participe s\'accorde et prend un e, trompée.'),
    R('a10-mys-304', 3, T, 'Dans la cabane se sont', 'installer', 'installés', 'trois enquêteurs très curieux.', 'Le sujet est après le verbe : qui s\'est installé ? « Trois enquêteurs », masculin pluriel : installés.'),
    R('a10-mys-305', 3, T, 'Les pages du vieil album se sont', 'décoller', 'décollées', 'une à une.', 'Le chef du sujet est « les pages », féminin pluriel, et non « album » : le participe prend -es.'),
    R('a10-mys-306', 3, T, 'Les filles qui se sont', 'déguiser', 'déguisées', 'en détectives ont gagné le concours.', '« Qui » remplace « les filles », féminin pluriel : le participe s\'accorde avec ce sujet, déguisées.'),
    R('a10-mys-307', 3, T, 'La bande des petits enquêteurs s\'est', 'disperser', 'dispersée', 'dans tout le jardin.', 'Le chef du sujet est « la bande », féminin singulier, pas « enquêteurs » : le participe prend un e.'),
    R('a10-mys-308', 3, T, 'Quand l\'inspectrice est entrée, les filles du club se sont', 'taire', 'tues', 'pour l\'écouter.', 'Le sujet « les filles du club » est féminin pluriel. Le participe de « se taire » est « tu » : il devient « tues ».'),
    R('a10-mys-309', 3, T, 'Les deux chiens du détective se sont', 'endormir', 'endormis', 'près de la cheminée.', 'Le chef du sujet est « les chiens », masculin pluriel : le participe de « s\'endormir » prend un s.'),
    R('a10-mys-310', 3, T, 'Nos deux voisines se sont', 'apercevoir', 'aperçues', 'de la disparition du vase bleu.', 'Le sujet « nos deux voisines » est féminin pluriel : le participe de « s\'apercevoir » devient « aperçues ».'),

    // Palier 4 : saisie, pièges de la carte (chose après le verbe, « se » qui veut dire « à soi »)
    R('a10-mys-401', 4, T, 'Avant de toucher l\'indice, Inès s\'est', 'laver', 'lavé', 'les mains.', 'Elle a lavé quoi ? « Les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-mys-402', 4, T, 'Les deux détectives se sont', 'parler', 'parlé', 'à voix basse.', 'On parle À quelqu\'un : « se » veut dire « l\'un à l\'autre », ce n\'est pas ce qu\'on parle. Pas d\'accord.'),
    R('a10-mys-403', 4, T, 'En trouvant la clé, les jumelles se sont', 'sourire', 'souri', 'd\'un air complice.', 'On sourit À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas, souri.'),
    R('a10-mys-404', 4, T, 'Les enquêtrices se sont', 'écrire', 'écrit', 'des messages codés toute la semaine.', 'Elles ont écrit quoi ? « Des messages », placés après le verbe : le participe ne s\'accorde pas.'),
    R('a10-mys-405', 4, T, 'Les deux équipes se sont', 'retrouver', 'retrouvées', 'devant la fontaine du parc.', 'Elles ont retrouvé qui ? « Se », l\'une l\'autre, placé avant : le participe s\'accorde, retrouvées.'),
    R('a10-mys-406', 4, T, 'Les enquêteurs se sont', 'rendre', 'rendu', 'compte de leur erreur.', 'Dans « se rendre compte », le nom « compte » suit le verbe : le participe ne s\'accorde pas, rendu.'),
    R('a10-mys-407', 4, T, 'Toute la journée, les indices se sont', 'succéder', 'succédé', 'sur la table.', 'On succède À quelque chose : « se » veut dire « l\'un à l\'autre ». Le participe ne s\'accorde pas.'),
    R('a10-mys-408', 4, T, 'Les deux amies se sont', 'téléphoner', 'téléphoné', 'pour partager leur découverte.', 'On téléphone À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas.'),
    R('a10-mys-409', 4, T, 'La détective et son assistant se sont', 'installer', 'installés', 'près de la fenêtre.', 'Le sujet réunit un nom féminin et un nom masculin : le participe se met au masculin pluriel, installés.'),
    R('a10-mys-410', 4, T, 'Les deux sœurs se sont', 'offrir', 'offert', 'une loupe toute neuve.', 'Elles ont offert quoi ? « Une loupe », placée après le verbe : le participe ne s\'accorde pas, offert.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + nom, nom + adjectif, petit mot + nom
    W('a11-mys-101', 1, T, 'Au marché, le détective achète deux', 'chou-fleur', 'choux-fleurs', 'pour son repas.', 'Deux noms : « chou » et « fleur » prennent tous les deux la marque du pluriel, des choux-fleurs.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    W('a11-mys-102', 1, T, 'Dans le ciel du parc flottent des', 'cerf-volant', 'cerfs-volants', 'aux couleurs vives.', 'Un nom, « cerf », et un adjectif, « volant » : les deux mots prennent un s, des cerfs-volants.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    W('a11-mys-103', 1, T, 'Le musée de la mer expose deux', 'sous-marin', 'sous-marins', 'miniatures.', '« Sous » est un petit mot qui ne change jamais ; seul « marin » prend un s, des sous-marins.', ['sous-marin', 'sous-marines', 'sou-marins']),
    W('a11-mys-104', 1, T, 'Le vieux château cache deux', 'coffre-fort', 'coffres-forts', 'derrière ses tableaux.', 'Un nom, « coffre », et un adjectif, « fort » : les deux mots prennent un s, des coffres-forts.', ['coffre-forts', 'coffres-fort', 'coffre-fort']),
    W('a11-mys-105', 1, T, 'Le train de l\'enquête compte deux', 'wagon-restaurant', 'wagons-restaurants', 'très animés.', 'Deux noms : « wagon » et « restaurant » prennent tous les deux un s, des wagons-restaurants.', ['wagon-restaurants', 'wagons-restaurant', 'wagon-restaurant']),
    W('a11-mys-106', 1, T, 'Au bord de l\'étang, Lou compte trois', 'poisson-chat', 'poissons-chats', 'endormis.', 'Deux noms : « poisson » et « chat » prennent tous les deux un s, des poissons-chats.', ['poisson-chats', 'poissons-chat', 'poisson-chat']),
    W('a11-mys-107', 1, T, 'Dans le jardin, Lou observe trois', 'rouge-gorge', 'rouges-gorges', 'sur la clôture.', 'Un adjectif, « rouge », et un nom, « gorge » : les deux mots prennent un s, des rouges-gorges.', ['rouge-gorges', 'rouges-gorge', 'rouge-gorge']),
    W('a11-mys-108', 1, T, 'Le club organise deux', 'pique-nique', 'pique-niques', 'pour fêter les énigmes résolues.', '« Pique » vient du verbe piquer et ne change pas ; « nique » prend un s : des pique-niques.', ['piques-niques', 'pique-nique', 'piques-nique']),
    W('a11-mys-109', 1, T, 'Mes deux', 'grand-père', 'grands-pères', 'adorent les aventures d\'Arsène Lupin.', 'Un adjectif, « grand », et un nom, « père » : les deux mots prennent un s, des grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    W('a11-mys-110', 1, T, 'Le gagnant du jeu de piste reçoit un', 'casse-tête', 'casse-tête', 'en bois.', 'Le petit mot « un » annonce un seul objet : le nom composé reste au singulier, un casse-tête.', ['casse-têtes', 'casses-têtes', 'casses-tête']),

    // Palier 2 : saisie, nom + nom, adjectif + nom, verbe + nom
    W('a11-mys-201', 2, T, 'Pour l\'enquête, le train de nuit compte six', 'wagon-lit', 'wagons-lits', 'bien chauffés.', 'Deux noms : « wagon » et « lit » prennent tous les deux la marque du pluriel, des wagons-lits.'),
    W('a11-mys-202', 2, T, 'Dans la serre du jardin botanique, Mila repère deux', 'oiseau-mouche', 'oiseaux-mouches', 'minuscules.', 'Deux noms : « oiseau » prend un x et « mouche » un s, des oiseaux-mouches.'),
    W('a11-mys-203', 2, T, 'L\'inspectrice souligne les', 'mot-clé', 'mots-clés', 'du message codé.', 'Deux noms : « mot » et « clé » prennent tous les deux un s au pluriel, des mots-clés.', { variants: ['mots-clefs'] }),
    W('a11-mys-204', 2, T, 'Dans la salle de spectacle, deux', 'haut-parleur', 'haut-parleurs', 'annoncent l\'énigme du jour.', '« Haut » veut dire « fort », comme dans « parler haut » : il ne change pas ; seul le nom « parleur » prend un s.', { variants: ['hautparleurs'] }),
    W('a11-mys-205', 2, T, 'Ma mère et ses deux', 'belle-sœur', 'belles-sœurs', 'organisent un jeu de piste.', 'Un adjectif, « belle », et un nom, « sœur » : les deux mots prennent un s, des belles-sœurs.'),
    W('a11-mys-206', 2, T, 'Dans la trousse du détective, il y a deux', 'taille-crayon', 'taille-crayons', 'et une gomme.', '« Taille » vient du verbe tailler et ne change pas ; le nom « crayon » prend un s.'),
    W('a11-mys-207', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'racontent des histoires d\'objets disparus.', 'Un adjectif, « grand », et un nom, « mère » : les deux prennent un s. On écrit aussi « grand-mères ».', { variants: ['grand-mères'] }),
    W('a11-mys-208', 2, T, 'Le petit pont du jeu de piste a deux', 'garde-fou', 'garde-fous', 'en bois.', '« Garde » vient du verbe garder et ne change pas ; « fou » prend un s : des garde-fous.'),
    W('a11-mys-209', 2, T, 'La voiture de l\'inspecteur a des', 'essuie-glace', 'essuie-glaces', 'tout neufs.', '« Essuie » vient du verbe essuyer et ne change pas ; le nom « glace » prend un s.'),
    W('a11-mys-210', 2, T, 'Les enfants protègent leurs carnets d\'enquête avec des', 'couvre-livre', 'couvre-livres', 'colorés.', '« Couvre » vient du verbe couvrir et ne change pas ; le nom « livre » prend un s.'),

    // Palier 3 : saisie, verbe + nom qui reste au singulier, mots avec un petit mot, demi
    W('a11-mys-301', 3, T, 'Dans le grenier, Noé trouve trois vieux', 'porte-monnaie', 'porte-monnaie', 'remplis de boutons.', 'Ils portent « la monnaie » : « porte » est un verbe, « monnaie » reste au singulier. On écrit aussi porte-monnaies.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    W('a11-mys-302', 3, T, 'Le club se réunit deux', 'après-midi', 'après-midi', 'par semaine.', '« Après » est un petit mot qui ne change pas, et il n\'y a qu\'un midi. On écrit aussi « après-midis ».', { variants: ['après-midis'] }),
    W('a11-mys-303', 3, T, 'Chez Mamie, deux anciens', 'garde-manger', 'garde-manger', 'cachent des lettres d\'autrefois.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : aucun ne prend de s. On écrit aussi « garde-mangers ».', { variants: ['garde-mangers'] }),
    W('a11-mys-304', 3, T, 'Les enquêteurs examinent deux', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'du vieux musée.', 'Ce sont des chefs « d\'œuvre » : seul le premier nom, « chef », prend un s, des chefs-d\'œuvre.'),
    W('a11-mys-305', 3, T, 'Le club adore les', 'casse-tête', 'casse-tête', 'en bois et en métal.', '« Casse » vient du verbe casser : on ne met pas de s. Depuis 1990, on écrit aussi « casse-têtes ».', { variants: ['casse-têtes'] }),
    W('a11-mys-306', 3, T, 'En ville, les détectives admirent les', 'gratte-ciel', 'gratte-ciel', 'illuminés.', '« Gratte » est un verbe et il n\'y a qu\'un ciel : pas de s. On écrit aussi « gratte-ciels ».', { variants: ['gratte-ciels'] }),
    W('a11-mys-307', 3, T, 'Les deux', 'porte-parole', 'porte-parole', 'du club annoncent la solution.', 'Ils portent « la parole » : « porte » est un verbe, « parole » reste au singulier. On écrit aussi porte-paroles.', { variants: ['porte-paroles'] }),
    W('a11-mys-308', 3, T, 'Les vitraux de la chapelle dessinent des', 'arc-en-ciel', 'arcs-en-ciel', 'sur le sol.', 'Seul le nom « arc » prend un s : il n\'y a qu\'un ciel, et « en » est un petit mot qui ne change pas.'),
    W('a11-mys-309', 3, T, 'L\'enquêtrice attend deux', 'demi-heure', 'demi-heures', 'devant le musée.', 'Devant le nom, « demi » ne change jamais ; seul le nom « heure » prend un s, des demi-heures.'),
    W('a11-mys-310', 3, T, 'Le message codé contient trois', 'point-virgule', 'points-virgules', 'au lieu de lettres.', 'Deux noms : « point » et « virgule » prennent tous les deux un s au pluriel, des points-virgules.'),

    // Palier 4 : saisie, pièges (singulier après « chaque » ou « aucun », sujet inversé, mots plus rares)
    W('a11-mys-401', 4, T, 'Mes deux', 'arrière-grand-mère', 'arrière-grands-mères', 'adorent résoudre des énigmes.', '« Arrière » ne change jamais ; « grand » et « mère » prennent un s. On écrit aussi « arrière-grand-mères ».', { variants: ['arrière-grand-mères'] }),
    W('a11-mys-402', 4, T, 'Chaque', 'coffre-fort', 'coffre-fort', 'du musée possède un code secret différent.', 'Piège : après « chaque », le nom reste au singulier, même s\'il y a plusieurs coffres : chaque coffre-fort.'),
    W('a11-mys-403', 4, T, 'Sur le bureau de l\'inspectrice traînent trois', 'coupe-papier', 'coupe-papier', 'en métal.', '« Coupe » est un verbe, et on coupe « du papier » : pas de s. On écrit aussi « coupe-papiers ».', { variants: ['coupe-papiers'] }),
    W('a11-mys-404', 4, T, 'Sur cette enveloppe, il n\'y a aucun', 'timbre-poste', 'timbre-poste', ', donc on l\'a déposée à la main.', 'Piège : après « aucun », le nom reste au singulier : aucun timbre-poste, sans s.'),
    W('a11-mys-405', 4, T, 'Dans la forêt du jeu de piste, deux', 'garde-chasse', 'gardes-chasse', 'guident les enquêteurs.', 'Piège : ici, « garde » désigne des personnes, c\'est un nom et il prend un s. On écrit aussi « gardes-chasses ».', { variants: ['gardes-chasses'] }),
    W('a11-mys-406', 4, T, 'Les enquêtrices relèvent leurs manches jusqu\'aux', 'avant-bras', 'avant-bras', 'pour fouiller la malle.', '« Avant » est un petit mot qui ne change pas, et « bras » finit déjà par un s : avant-bras ne change pas.'),
    W('a11-mys-407', 4, T, 'Derrière les deux', 'abat-jour', 'abat-jour', 'du salon, Inès découvre un message.', '« Abat » est un verbe, et la lampe abat « le jour » : pas de s. On écrit aussi « abat-jours ».', { variants: ['abat-jours'] }),
    W('a11-mys-408', 4, T, 'Le grand jeu de piste traverse trois', 'chef-lieu', 'chefs-lieux', 'de canton.', 'Deux noms : « chef » prend un s et « lieu » un x (-eu donne -eux), des chefs-lieux.'),
    W('a11-mys-409', 4, T, 'Dans la grange où se cache l\'indice, la chatte veille sur ses trois', 'nouveau-né', 'nouveau-nés', 'endormis.', 'Piège : « nouveau » veut dire ici « nouvellement » (nés depuis peu) et ne change pas ; seul « né » prend un s.'),
    W('a11-mys-410', 4, T, 'Le détective garde toujours deux', 'porte-bonheur', 'porte-bonheur', 'dans sa poche.', '« Porte » est un verbe, et ils portent « le bonheur » : pas de s. On écrit aussi « porte-bonheurs ».', { variants: ['porte-bonheurs'] })
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, une carte différente à chaque phrase
    P12('a12-mys-101', 1, T, 'Le détective range ses', 'clé', 'clés', 'dans un coffret en bois verni.', 'Le petit mot « ses » annonce plusieurs clés : le nom prend un s au pluriel, des clés.', ['clé', 'clées', 'cléx']),
    A12('a12-mys-102', 1, T, 'Sur la table, Inès trouve une enveloppe', 'mystérieux', 'mystérieuse', 'sans adresse.', 'L\'adjectif parle de « une enveloppe », féminin singulier : -eux devient -euse, mystérieuse.', ['mystérieux', 'mystérieuses', 'mystérieuxe']),
    V12('a12-mys-103', 1, T, 'Chaque soir, les jumeaux', 'déchiffrer', 'déchiffrent', 'un nouveau message codé.', 'Qui est-ce qui déchiffre ? « Les jumeaux », pluriel, comme « ils » : le verbe prend -ent.', ['déchiffre', 'déchiffres', 'déchiffrer']),
    E12('a12-mys-104', 1, T, 'Les deux inspectrices sont', 'retourner', 'retournées', 'au musée après la fermeture.', 'Avec « être », le participe s\'accorde avec le sujet « les deux inspectrices », féminin pluriel : retournées.', ['retourné', 'retournés', 'retourner']),
    H12('a12-mys-105', 1, T, 'Ce matin, Zoé a', 'trouver', 'trouvé', 'un indice sous le banc.', 'Avec « avoir », le participe ne s\'accorde pas avec le sujet « Zoé » : on écrit « trouvé ».', ['trouvée', 'trouvés', 'trouver']),
    K12('a12-mys-106', 1, T, 'Le détective enfile des gants', 'marron', 'marron', 'pour ne laisser aucune trace.', '« Marron » est une couleur qui vient d\'un nom, le fruit du marronnier : elle ne change jamais.', ['marrons', 'marronnes', 'marronne']),
    N12('a12-mys-107', 1, T, 'La carte du trésor indique', '400', 'quatre cents', 'pas jusqu\'au vieux chêne.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatres cents', 'quatre centes']),
    M12('a12-mys-108', 1, T, 'Les deux équipes ont résolu', 'tout', 'toutes', 'les énigmes du château.', '« Tout » est devant « les énigmes », féminin pluriel : il s\'accorde avec ce nom, toutes.', ['tout', 'tous', 'toute']),
    R12('a12-mys-109', 1, T, 'Les petits détectives se sont', 'réunir', 'réunis', 'dans le grenier de Mamie.', 'Le sujet « les petits détectives » est masculin pluriel : le participe du verbe en « se » prend un s.', ['réuni', 'réunies', 'réunir']),
    W12('a12-mys-110', 1, T, 'Le détective a deux', 'beau-frère', 'beaux-frères', 'qui l\'aident à enquêter.', 'Un adjectif, « beau », et un nom, « frère » : les deux prennent la marque du pluriel, des beaux-frères.', ['beau-frères', 'beaux-frère', 'beaus-frères']),

    // Palier 2 : saisie, cartes mélangées
    C12('a12-mys-201', 2, T, 'Les empreintes', 'boueux', 'boueuses', 'mènent jusqu\'à la cabane du jardin.', 'L\'adjectif parle de « les empreintes », féminin pluriel : -eux devient -euses, boueuses.'),
    E12('a12-mys-202', 2, T, 'La lettre mystérieuse est', 'arriver', 'arrivée', 'ce matin, sans timbre.', 'Avec « être », le participe s\'accorde avec le sujet « la lettre », féminin singulier : arrivée.'),
    H12('a12-mys-203', 2, T, 'Lila a', 'noter', 'noté', 'tous les indices dans son carnet.', 'Avec « avoir », elle a noté quoi ? « Les indices », placés après : le participe ne s\'accorde pas.'),
    K12('a12-mys-204', 2, T, 'L\'inspectrice range ses dossiers dans des chemises', 'orange', 'orange', 'bien étiquetées.', '« Orange » est une couleur qui vient d\'un nom, le fruit : elle ne change pas, même au pluriel.'),
    N12('a12-mys-205', 2, T, 'Le grand jeu de piste réunit', '280', 'deux cent quatre-vingts', 'enfants du quartier.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre, finit le nombre : -vingts.'),
    M12('a12-mys-206', 2, T, 'Les deux enquêtrices ont la', 'même', 'même', 'idée en lisant le message.', '« Même » veut dire « pareille » et parle d\'une seule idée, « la même idée » : pas de s.'),
    R12('a12-mys-207', 2, T, 'Les deux cousines se sont', 'promener', 'promenées', 'le long du canal pour chercher des indices.', 'Le sujet « les deux cousines » est féminin pluriel : le participe du verbe en « se » prend -es.'),
    W12('a12-mys-208', 2, T, 'Les vieux manteaux du détective remplissent deux', 'garde-robe', 'garde-robes', 'du grenier.', '« Garde » vient du verbe garder et ne change pas ; le nom « robe » prend un s, des garde-robes.'),
    V12('a12-mys-209', 2, T, 'Vous', 'découvrir', 'découvrez', 'enfin la cachette du collier !', 'Le sujet est « vous » : au présent, le verbe se termine par -ez, vous découvrez.'),
    A12('a12-mys-210', 2, T, 'Ces vieilles cartes', 'secret', 'secrètes', 'montrent un passage sous le jardin.', 'L\'adjectif parle de « ces cartes », féminin pluriel : -et devient -ète, puis on ajoute un s.'),

    // Palier 3 : saisie, phrases plus riches
    H12('a12-mys-301', 3, T, 'La clé que Noé a', 'cacher', 'cachée', 'sous le pot de fleurs reste introuvable.', 'Avec « avoir », « que » remplace « la clé », placée avant : le participe s\'accorde, cachée.'),
    P12('a12-mys-302', 3, T, 'Dans la vitrine du musée brillent des', 'émail', 'émaux', 'aux couleurs de la mer.', 'Après « des », le nom est au pluriel ; « émail » fait partie des noms en -ail qui font -aux.'),
    V12('a12-mys-303', 3, T, 'Les membres du club des enquêteurs', 'prendre', 'prennent', 'des notes à chaque rencontre.', 'Le chef du sujet est « les membres », pluriel : le verbe « prendre » devient « ils prennent ».'),
    C12('a12-mys-304', 3, T, 'Au fond de la malle dorment deux poupées', 'ancien', 'anciennes', 'aux robes de dentelle.', 'L\'adjectif parle de « deux poupées », féminin pluriel : -ien double son n, anciennes.'),
    K12('a12-mys-305', 3, T, 'Les enquêtrices portent des casquettes', 'bleu foncé', 'bleu foncé', 'pour se reconnaître.', 'Une couleur faite de deux mots, « bleu foncé », ne change pas : aucun accord, même au pluriel.'),
    N12('a12-mys-306', 3, T, 'Le vieux coffre renferme', '1 200', 'mille deux cents', 'pièces en chocolat.', '« Mille » ne prend jamais de s. « Cent », multiplié par deux, termine le nombre : deux cents.', { variants: ['douze cents', 'douze-cents'] }),
    M12('a12-mys-307', 3, T, 'La boîte à secrets est', 'tout', 'toute', 'petite, mais très lourde.', 'Devant « petite », féminin qui commence par une consonne, « tout » (très) devient « toute ».'),
    R12('a12-mys-308', 3, T, 'Les rideaux du théâtre se sont', 'ouvrir', 'ouverts', 'sur le grand détective du spectacle.', 'Le sujet « les rideaux » est masculin pluriel : le participe de « s\'ouvrir » prend un s, ouverts.'),
    W12('a12-mys-309', 3, T, 'Pendant les vacances, nous passons nos', 'après-midi', 'après-midi', 'à résoudre des énigmes.', '« Après » ne change pas et il n\'y a qu\'un midi : pas de s. On écrit aussi « après-midis ».', { variants: ['après-midis'] }),
    E12('a12-mys-310', 3, T, 'Les invitées du club sont', 'repartir', 'reparties', 'avec un carnet d\'énigmes chacune.', 'Avec « être », le participe s\'accorde avec « les invitées », féminin pluriel : reparties.'),

    // Palier 4 : saisie, pièges mélangés
    H12('a12-mys-401', 4, T, 'Quelles énigmes as-tu', 'résoudre', 'résolues', 'cette semaine ?', 'Avec « avoir », tu as résolu quoi ? « Quelles énigmes », placées avant : accord au féminin pluriel.'),
    R12('a12-mys-402', 4, T, 'Après l\'enquête, les deux détectives se sont', 'serrer', 'serré', 'la main.', 'Ils ont serré quoi ? « La main », placée après le verbe : le participe ne s\'accorde pas, serré.'),
    C12('a12-mys-403', 4, T, 'Sous la loupe', 'apparaître', 'apparaissent', 'de minuscules traces de craie.', 'Le sujet est après le verbe : qui est-ce qui apparaît ? « De minuscules traces », pluriel : -ent.'),
    N12('a12-mys-404', 4, T, 'Le puzzle géant du club compte', '4 080', 'quatre mille quatre-vingts', 'pièces.', '« Mille » ne change jamais. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    M12('a12-mys-405', 4, T, 'Devant le coffre aux trésors, les deux enquêtrices restent', 'tout', 'tout', 'ébahies.', 'Piège : « ébahies » est féminin pluriel, mais commence par une voyelle : « tout » (très) ne change pas.'),
    K12('a12-mys-406', 4, T, 'Les filles du club portent des foulards', 'rose', 'roses', 'et des bottes vertes.', 'Piège : « rose » vient d\'une fleur, mais il s\'accorde quand même. Il parle de « foulards » : roses.'),
    W12('a12-mys-407', 4, T, 'Avant de partir, l\'enquêtrice vérifie ses deux', 'porte-monnaie', 'porte-monnaie', 'et sa loupe.', '« Porte » est un verbe, « monnaie » reste au singulier : pas de s. On écrit aussi « porte-monnaies ».', { variants: ['porte-monnaies', 'portemonnaies'] }),
    E12('a12-mys-408', 4, T, 'Au rendez-vous des détectives sont', 'venir', 'venues', 'deux inspectrices célèbres.', 'Le sujet est après le verbe : qui est venu ? « Deux inspectrices », féminin pluriel : venues.'),
    A12('a12-mys-409', 4, T, 'La loupe et le carnet de Zoé semblent', 'neuf', 'neufs', ', car elle en prend grand soin.', 'Un nom féminin et un nom masculin : l\'adjectif se met au masculin pluriel, neufs.'),
    P12('a12-mys-410', 4, T, 'Avec sa loupe, Hugo observe les', 'œil', 'yeux', 'dorés du chat de la voisine.', 'Après « les », le nom est au pluriel ; « œil » change complètement au pluriel et devient « yeux ».')
  ]);
})();
