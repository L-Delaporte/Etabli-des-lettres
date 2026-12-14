/** Thème sport : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'sport';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const D = LettresBank.form('acc-11', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, tout devant un nom ou un adjectif, même au sens de « pareil » ou « aussi »
    M('a9-spo-101', 1, T, '', 'tout', 'Toute', 'la journée, les cyclistes ont roulé sous le soleil.', '« Tout » est devant « la journée », un nom féminin singulier : il s\'accorde avec lui et devient « toute ».', ['Tout', 'Tous', 'Toutes']),
    M('a9-spo-102', 1, T, 'L\'équipe de basket s\'entraîne', 'tout', 'tous', 'les mercredis après l\'école.', '« Tout » est devant « les mercredis », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-spo-103', 1, T, 'Le club de natation a gagné', 'tout', 'toutes', 'les courses de relais.', '« Tout » est devant « les courses », un nom féminin pluriel : il prend la marque du féminin pluriel, « toutes ».', ['tout', 'tous', 'toute']),
    M('a9-spo-104', 1, T, 'Le petit judoka est', 'tout', 'tout', 'fier de sa nouvelle ceinture jaune.', 'Devant l\'adjectif « fier », « tout » veut dire « très ». Avec un masculin singulier, il reste « tout ».', ['toute', 'tous', 'toutes']),
    M('a9-spo-105', 1, T, 'Après son premier saut, la skieuse est', 'tout', 'toute', 'contente.', '« Tout » veut dire « très » devant « contente », un féminin qui commence par une consonne : il devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-spo-106', 1, T, 'Les deux équipes portent les', 'même', 'mêmes', 'chaussettes blanches.', 'Ici, « même » veut dire « pareil » et parle des « chaussettes », au pluriel : il prend un s, « les mêmes ».', ['même', 'mème', 'mêmmes']),
    M('a9-spo-107', 1, T, 'Les grimpeurs utilisent la', 'même', 'même', 'corde pour monter au sommet.', '« Même » veut dire « pareil » et parle de « la corde », au singulier : il reste « même », sans s.', ['mêmes', 'mème', 'mêmme']),
    M('a9-spo-108', 1, T, 'Nous avons skié', 'tout', 'tout', 'le week-end dans les Alpes.', '« Tout » est devant « le week-end », un nom masculin singulier : il reste « tout », sans e ni s.', ['toute', 'tous', 'toutes']),
    M('a9-spo-109', 1, T, '', 'même', 'Même', 'les parents ont couru avec les enfants à la fête du club.', 'Ici, « même » veut dire « aussi » : les parents aussi ont couru. Dans ce sens, il ne change jamais.', ['Mêmes', 'Mème', 'Mêmme']),
    M('a9-spo-110', 1, T, 'Les nageurs ont gagné', 'tout', 'tous', 'leurs matchs cette année.', '« Tout » est devant « leurs matchs », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['tout', 'toute', 'toutes']),

    // Palier 2 : saisie, tout devant un nom, même au sens de « pareil »
    M('a9-spo-201', 2, T, 'Le gardien a arrêté', 'tout', 'tous', 'les tirs pendant le match.', '« Tout » est devant « les tirs », un nom masculin pluriel : il s\'accorde et s\'écrit « tous ».'),
    M('a9-spo-202', 2, T, 'À la piscine,', 'tout', 'toutes', 'les nageuses portent un bonnet de bain.', '« Tout » est devant « les nageuses », un nom féminin pluriel : il s\'accorde avec lui et devient « toutes ».'),
    M('a9-spo-203', 2, T, 'Pour la course du dimanche, mon frère et moi avons le', 'même', 'même', 'vélo rouge.', '« Même » veut dire « pareil » et parle du « vélo », au singulier : il reste « même », sans s.'),
    M('a9-spo-204', 2, T, 'Les coureurs suivent les', 'même', 'mêmes', 'règles que l\'année dernière.', '« Même » veut dire « pareil » et parle des « règles », au pluriel : il prend un s, « les mêmes ».'),
    M('a9-spo-205', 2, T, 'Les supporters ont chanté pendant', 'tout', 'tout', 'le match de football.', '« Tout » est devant « le match », un nom masculin singulier : il reste « tout », sans e ni s.'),
    M('a9-spo-206', 2, T, 'Gretel, la sœur de Hans Brinker, a glissé', 'tout', 'toute', 'seule sur la glace.', 'Devant « seule », un féminin qui commence par une consonne, « tout » prend la marque du féminin : « toute seule ».'),
    M('a9-spo-207', 2, T, 'Le jeune nageur reste', 'tout', 'tout', 'calme avant le départ de la course.', 'Devant l\'adjectif « calme », « tout » veut dire « très ». Il parle d\'un garçon, au masculin singulier : « tout ».'),
    M('a9-spo-208', 2, T, 'Notre équipe de handball joue', 'tout', 'toute', 'la saison dans ce gymnase.', '« Tout » est devant « la saison », un nom féminin singulier : il s\'accorde et devient « toute ».'),
    M('a9-spo-209', 2, T, '', 'même', 'Même', 'le capitaine applaudit les belles actions de l\'équipe adverse.', '« Même » veut dire « aussi » : le capitaine aussi applaudit. Dans ce sens, il ne change pas.'),
    M('a9-spo-210', 2, T, 'Les deux skieurs ont choisi les', 'même', 'mêmes', 'gants pour la descente.', '« Même » veut dire « pareil » et parle des « gants », au pluriel : il prend un s, « les mêmes ».'),

    // Palier 3 : saisie, phrases plus longues, tout devant un adjectif
    M('a9-spo-301', 3, T, 'Les gymnastes, qui préparent ensemble le championnat, ont répété leur enchaînement', 'tout', 'toute', 'la soirée.', '« Tout » ne parle pas des gymnastes mais du nom qui le suit, « la soirée », féminin singulier : il prend un e, « toute ».'),
    M('a9-spo-302', 3, T, 'Lina est', 'tout', 'tout', 'heureuse d\'avoir fini sa première course de dix kilomètres.', '« Heureuse » commence par un h muet, comme une voyelle : « tout », qui veut dire « très », ne change pas.'),
    M('a9-spo-303', 3, T, 'Malgré la chaleur, les cyclistes de l\'équipe ont gravi', 'tout', 'tous', 'les cols des Pyrénées sans faiblir.', '« Tout » s\'accorde avec le nom qui le suit, « les cols », masculin pluriel, et non avec « l\'équipe » : « tous ».'),
    M('a9-spo-304', 3, T, 'En bas de la piste, le moniteur félicite chaleureusement', 'tout', 'tous', 'ses petits skieurs, fiers de leur première descente.', '« Ses petits » se glisse entre « tout » et le nom : il s\'accorde quand même avec « skieurs », masculin pluriel, « tous ».'),
    M('a9-spo-305', 3, T, 'Ma sœur fait de l\'escrime comme d\'Artagnan ; j\'aime le', 'même', 'même', 'sport qu\'elle.', '« Même » veut dire « pareil » et parle du « sport », au singulier : il reste « même », sans s.'),
    M('a9-spo-306', 3, T, 'La basketteuse est', 'tout', 'toute', 'fière après son panier à trois points.', 'Devant « fière », un féminin qui commence par une consonne, « tout » (qui veut dire « très ») devient « toute ».'),
    M('a9-spo-307', 3, T, 'Depuis l\'école primaire, ma meilleure amie et moi admirons les', 'même', 'mêmes', 'grandes championnes de handball.', '« Même » veut dire « pareil » et parle des « championnes », placées après lui, au pluriel : il prend un s, « les mêmes ».'),
    M('a9-spo-308', 3, T, 'En été, des matchs de football se disputent presque', 'tout', 'tous', 'les soirs au stade municipal.', '« Tout » est devant « les soirs », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».'),
    M('a9-spo-309', 3, T, 'Émue aux larmes, la championne a remercié', 'tout', 'toutes', 'les entraîneuses qui l\'ont accompagnée.', '« Tout » ne parle pas de la championne mais des « entraîneuses », féminin pluriel : il devient « toutes ».'),
    M('a9-spo-310', 3, T, 'Le vélo de course que Théo a reçu pour son anniversaire est', 'tout', 'tout', 'neuf et étincelant.', 'Devant l\'adjectif « neuf », « tout » veut dire « très ». Il parle du vélo, masculin singulier : il reste « tout ».'),

    // Palier 4 : saisie, pièges (voyelle ou consonne, l\' qui cache le genre, tous pronom, même « aussi »)
    M('a9-spo-401', 4, T, 'Arrivée en haut de la voie, la grimpeuse est', 'tout', 'tout', 'émerveillée par la vue.', '« Émerveillée » est féminin mais commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    M('a9-spo-402', 4, T, 'Les skieuses arrivent', 'tout', 'toutes', 'souriantes en bas de la piste.', 'Devant « souriantes », féminin pluriel qui commence par une consonne, « tout » s\'accorde : « toutes ».'),
    M('a9-spo-403', 4, T, 'Sur le grand plongeoir, ma petite sœur reste', 'tout', 'toute', 'calme.', '« Calme » parle de ma sœur (féminin) et commence par une consonne : « tout » prend un e, « toute calme ».'),
    M('a9-spo-404', 4, T, '', 'même', 'Même', 'les champions les plus expérimentés ressentent parfois le trac avant une finale.', 'Il est suivi d\'un nom pluriel, mais « même » veut dire ici « aussi » : même les champions ont le trac. C\'est un adverbe, il ne change pas.'),
    M('a9-spo-405', 4, T, 'Après la victoire, les supporters ont découvert une', 'tout', 'tout', 'autre ambiance dans le stade.', 'Ici, « tout autre » veut dire « complètement différente » : « tout » est un adverbe qui renforce « autre », il ne change pas.'),
    M('a9-spo-406', 4, T, 'Après le sprint final, la coureuse était', 'tout', 'toute', 'haletante, mais radieuse.', 'Le h de « haletante » est aspiré : il compte comme une consonne. « Tout » prend donc la marque du féminin, « toute ».'),
    M('a9-spo-407', 4, T, 'Les joueurs de l\'équipe sont', 'tout', 'tous', 'venus voir le match de leur ami.', 'Ici, « tous » remplace « les joueurs » : tous les joueurs sont venus. Il prend la marque du masculin pluriel.'),
    M('a9-spo-408', 4, T, 'Pour fêter le titre,', 'tout', 'toute', 'l\'équipe a chanté dans les vestiaires.', 'L\'apostrophe cache le genre : on dit « une équipe », un nom féminin singulier. « Tout » s\'accorde donc : « toute l\'équipe ».'),
    M('a9-spo-409', 4, T, 'Les footballeuses de l\'équipe sont', 'tout', 'toutes', 'prêtes pour la finale.', 'Devant « prêtes », féminin pluriel qui commence par une consonne, « tout » s\'accorde avec les footballeuses : « toutes ».'),
    M('a9-spo-410', 4, T, 'Ma tante a fait du ski', 'tout', 'tout', 'l\'hiver dans les Pyrénées.', 'L\'apostrophe cache le genre : on dit « un hiver », un nom masculin singulier. « Tout » ne change donc pas.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-spo-101', 1, T, 'Les nageuses se sont', 'préparer', 'préparées', 'au bord du bassin.', 'Le verbe « se préparer » s\'accorde ici avec le sujet « les nageuses », féminin pluriel : on ajoute -es.', ['préparé', 'préparés', 'préparer']),
    R('a10-spo-102', 1, T, 'Le cycliste s\'est', 'arrêter', 'arrêté', 'pour boire un peu d\'eau.', 'Le participe s\'accorde avec le sujet « le cycliste », masculin singulier : il reste « arrêté », sans e ni s.', ['arrêtée', 'arrêtés', 'arrêter']),
    R('a10-spo-103', 1, T, 'Ma sœur s\'est', 'inscrire', 'inscrite', 'au club d\'escalade.', 'Le sujet « ma sœur » est féminin singulier : le participe prend un e, « inscrite ». Le t s\'entend alors.', ['inscrit', 'inscrites', 'inscrire']),
    R('a10-spo-104', 1, T, 'Les footballeurs se sont', 'échauffer', 'échauffés', 'avant le coup d\'envoi.', 'Le participe s\'accorde avec le sujet « les footballeurs », masculin pluriel : on ajoute un s, « échauffés ».', ['échauffé', 'échauffées', 'échauffer']),
    R('a10-spo-105', 1, T, 'Les skieuses se sont', 'élancer', 'élancées', 'sur la piste rouge.', 'Qui s\'est élancé ? « Les skieuses », féminin pluriel : le participe prend -es, « élancées ».', ['élancé', 'élancés', 'élancer']),
    R('a10-spo-106', 1, T, 'Le judoka s\'est', 'incliner', 'incliné', 'devant son adversaire au début du combat.', 'Le participe s\'accorde avec le sujet « le judoka », masculin singulier : il s\'écrit « incliné ».', ['inclinée', 'inclinés', 'incliner']),
    R('a10-spo-107', 1, T, 'La basketteuse s\'est', 'concentrer', 'concentrée', 'avant de tirer son lancer franc.', 'Le sujet « la basketteuse » est féminin singulier : le participe prend un e, « concentrée ».', ['concentré', 'concentrées', 'concentrer']),
    R('a10-spo-108', 1, T, 'Les deux coureurs se sont', 'reposer', 'reposés', 'à l\'ombre après la course.', 'Le sujet « les deux coureurs » est masculin pluriel : le participe s\'accorde et prend un s, « reposés ».', ['reposé', 'reposées', 'reposer']),
    R('a10-spo-109', 1, T, 'Mes cousines se sont', 'amuser', 'amusées', 'à la patinoire tout l\'après-midi.', 'Qui s\'est amusé ? « Mes cousines », féminin pluriel : le participe prend -es, « amusées ».', ['amusé', 'amusés', 'amuser']),
    R('a10-spo-110', 1, T, 'Le jeune grimpeur s\'est', 'hisser', 'hissé', 'jusqu\'au sommet du mur.', 'Le participe s\'accorde avec le sujet « le jeune grimpeur », masculin singulier : « hissé », sans e ni s.', ['hissée', 'hissés', 'hisser']),

    // Palier 2 : saisie, accord avec le sujet
    R('a10-spo-201', 2, T, 'Ce matin, Léa s\'est', 'lever', 'levée', 'tôt pour aller courir.', 'Le sujet « Léa » est une fille, féminin singulier : le participe de « se lever » prend un e, « levée ».'),
    R('a10-spo-202', 2, T, 'Les joueurs de basket se sont', 'retrouver', 'retrouvés', 'au gymnase après l\'école.', 'Le sujet « les joueurs » est masculin pluriel : le participe s\'accorde et prend un s, « retrouvés ».'),
    R('a10-spo-203', 2, T, 'Les judokas Emma et Inès se sont', 'saluer', 'saluées', 'avant le combat.', 'Emma et Inès sont deux filles : le participe s\'accorde avec ce sujet féminin pluriel, « saluées ».'),
    R('a10-spo-204', 2, T, 'Mon frère s\'est', 'entraîner', 'entraîné', 'au tir à l\'arc comme Robin des Bois.', 'Le sujet « mon frère » est masculin singulier : le participe reste « entraîné », sans e ni s.'),
    R('a10-spo-205', 2, T, 'Au coup de sifflet, les nageuses se sont', 'jeter', 'jetées', 'à l\'eau.', 'Qui s\'est jeté à l\'eau ? « Les nageuses », féminin pluriel : le participe prend -es, « jetées ».'),
    R('a10-spo-206', 2, T, 'La gymnaste Clara s\'est', 'étirer', 'étirée', 'après son exercice au sol.', 'Le sujet « Clara » est une fille, féminin singulier : le participe prend un e, « étirée ».'),
    R('a10-spo-207', 2, T, 'Les garçons du club de vélo se sont', 'regrouper', 'regroupés', 'au pied du col.', 'Le sujet « les garçons » est masculin pluriel : le participe prend un s, « regroupés ».'),
    R('a10-spo-208', 2, T, 'Notre équipe s\'est', 'qualifier', 'qualifiée', 'pour la finale du championnat.', 'Le sujet « notre équipe » est féminin singulier : le participe prend un e, « qualifiée ».'),
    R('a10-spo-209', 2, T, 'Après le ski, mes oncles se sont', 'promener', 'promenés', 'en raquettes dans la forêt.', 'Le sujet « mes oncles » est masculin pluriel : le participe s\'accorde et prend un s, « promenés ».'),
    R('a10-spo-210', 2, T, 'Ma grand-mère s\'est', 'mettre', 'mise', 'à la natation à soixante ans.', 'Le sujet « ma grand-mère » est féminin singulier : « mis » prend un e, « mise », et le s s\'entend.'),

    // Palier 3 : saisie, participes irréguliers, nous et vous, sens réciproque
    R('a10-spo-301', 3, T, 'Après le cross, les deux coureuses se sont', 'asseoir', 'assises', 'sur l\'herbe.', 'Le sujet « les deux coureuses » est féminin pluriel : « assis » prend -es, « assises ».'),
    R('a10-spo-302', 3, T, 'Les championnes se sont', 'souvenir', 'souvenues', 'de leur tout premier match.', 'Le sujet « les championnes » est féminin pluriel : le participe de « se souvenir » s\'écrit « souvenues ».'),
    R('a10-spo-303', 3, T, 'Les deux équipes se sont', 'rencontrer', 'rencontrées', 'en finale de la coupe.', 'Les équipes ont rencontré qui ? l\'une l\'autre, « se », placé avant : accord avec « les équipes », féminin pluriel.'),
    R('a10-spo-304', 3, T, 'Fatiguée mais ravie, la jeune skieuse s\'est', 'endormir', 'endormie', 'dans le car du retour.', 'Le sujet « la jeune skieuse » est féminin singulier : le participe prend un e, « endormie ».'),
    R('a10-spo-305', 3, T, 'Pendant la pause, les basketteurs se sont', 'désaltérer', 'désaltérés', 'au bord du terrain.', 'Le sujet « les basketteurs » est masculin pluriel : le participe prend un s, « désaltérés ».'),
    R('a10-spo-306', 3, T, 'Mes amies et moi, nous nous sommes', 'inscrire', 'inscrites', 'au tournoi de tennis.', '« Nous », ce sont « mes amies et moi », un groupe de filles : le participe se met au féminin pluriel, « inscrites ».'),
    R('a10-spo-307', 3, T, 'Lucas et toi, vous vous êtes', 'entraîner', 'entraînés', 'sur la piste d\'athlétisme.', '« Vous », c\'est « Lucas et toi » : avec un garçon dans le groupe, le participe va au masculin pluriel.'),
    R('a10-spo-308', 3, T, 'Les grimpeuses se sont', 'aider', 'aidées', 'pour franchir le passage difficile.', 'Elles ont aidé qui ? l\'une l\'autre, « se », placé avant : le participe s\'accorde au féminin pluriel.'),
    R('a10-spo-309', 3, T, 'Tom et Noé, les deux judokas qui venaient de s\'affronter en finale, se sont', 'féliciter', 'félicités', 'en souriant.', 'Ils ont félicité qui ? l\'un l\'autre, « se », placé avant : le participe s\'accorde avec Tom et Noé, masculin pluriel.'),
    R('a10-spo-310', 3, T, 'La nageuse s\'est', 'apercevoir', 'aperçue', 'qu\'elle avait battu son record.', 'Le sujet « la nageuse » est féminin singulier : le participe prend un e, « aperçue », avec une cédille.'),

    // Palier 4 : saisie, pièges de la carte
    R('a10-spo-401', 4, T, 'Après l\'entraînement, la nageuse s\'est', 'sécher', 'séché', 'les cheveux.', 'Elle a séché quoi ? « les cheveux », placés après le verbe : pas d\'accord, on écrit « séché ».'),
    R('a10-spo-402', 4, T, 'Les deux capitaines se sont', 'serrer', 'serré', 'la main avant le match.', 'Ils ont serré quoi ? « la main », placée après le verbe : le participe ne s\'accorde pas, « serré ».'),
    R('a10-spo-403', 4, T, 'Après le match, les joueuses se sont', 'parler', 'parlé', 'longuement.', 'On parle À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde donc pas : « parlé ».'),
    R('a10-spo-404', 4, T, 'Sur le podium, les championnes se sont', 'sourire', 'souri', 'avec joie.', 'On sourit À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas : « souri ».'),
    R('a10-spo-405', 4, T, 'Les skieuses se sont', 'rendre', 'rendu', 'compte que la neige était parfaite.', 'Elles ont rendu quoi ? « compte », placé après le verbe : pas d\'accord, on écrit « se sont rendu compte ».'),
    R('a10-spo-406', 4, T, 'Les relayeuses se sont', 'succéder', 'succédé', 'sur la piste sans perdre de temps.', 'On succède À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Pas d\'accord : « succédé ».'),
    R('a10-spo-407', 4, T, 'Le soir de la victoire, les deux amies se sont', 'téléphoner', 'téléphoné', 'pour fêter ça.', 'On téléphone À quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne change pas : « téléphoné ».'),
    R('a10-spo-408', 4, T, 'Avant l\'étape, la cycliste s\'est', 'fixer', 'fixé', 'un objectif ambitieux.', 'Elle a fixé quoi ? « un objectif », placé après le verbe : pas d\'accord, on écrit « fixé ».'),
    R('a10-spo-409', 4, T, 'Pour leur anniversaire, les deux sœurs se sont', 'offrir', 'offert', 'un ballon de basket.', 'Elles ont offert quoi ? « un ballon », placé après le verbe : le participe ne s\'accorde pas, « offert ».'),
    R('a10-spo-410', 4, T, 'Les gants que la gardienne s\'est', 'acheter', 'achetés', 'sont parfaits pour les matchs.', 'Elle a acheté quoi ? « que », mis pour « les gants », placé avant : accord au masculin pluriel, « achetés ».')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, noms composés sans autre graphie admise
    D('a11-spo-101', 1, T, 'Les', 'avant-centre', 'avants-centres', 'des deux équipes ont marqué un but.', 'Ici, « avant » est un nom : un avant, c\'est un joueur placé devant. Les deux noms prennent un s, « avants-centres ».', ['avant-centres', 'avant-centre', 'avants-centre']),
    D('a11-spo-102', 1, T, 'Après l\'averse, deux', 'arc-en-ciel', 'arcs-en-ciel', 'sont apparus au-dessus du stade.', 'Il y a plusieurs arcs, mais un seul ciel : seul « arc » prend un s, « des arcs-en-ciel ».', ['arc-en-ciels', 'arcs-en-ciels', 'arc-en-ciel']),
    D('a11-spo-103', 1, T, 'Les cyclistes ont franchi trois', 'rond-point', 'ronds-points', 'avant l\'arrivée.', '« Rond » est un adjectif et « point » un nom : les deux mots prennent la marque du pluriel, « ronds-points ».', ['rond-points', 'ronds-point', 'rond-point']),
    D('a11-spo-104', 1, T, 'Les deux', 'demi-finale', 'demi-finales', 'de basket ont lieu samedi.', 'Placé devant un nom avec un trait d\'union, « demi » ne change jamais : seul « finale » prend un s.', ['demis-finales', 'demi-finale', 'demis-finale']),
    D('a11-spo-105', 1, T, 'Les', 'porte-drapeau', 'porte-drapeaux', 'défilent en tête pendant la cérémonie des Jeux.', '« Porte » est un verbe, il ne change pas. Le nom « drapeau » prend la marque du pluriel : un x.', ['portes-drapeaux', 'porte-drapeau', 'portes-drapeau']),
    D('a11-spo-106', 1, T, 'Les skieurs prennent les', 'remonte-pente', 'remonte-pentes', 'pour monter au sommet.', '« Remonte » est un verbe, il reste invariable. Le nom « pente » prend un s : on remonte des pentes.', ['remontes-pentes', 'remonte-pente', 'remontes-pente']),
    D('a11-spo-107', 1, T, 'Après le tournoi de volley, les enfants font voler des', 'cerf-volant', 'cerfs-volants', 'sur la plage.', '« Cerf » est un nom et « volant » un adjectif : les deux mots prennent un s, « cerfs-volants ».', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    D('a11-spo-108', 1, T, 'Les', 'haut-parleur', 'haut-parleurs', 'du stade annoncent le nom des joueurs.', 'Ici, « haut » veut dire « fort », comme dans « parler haut » : il ne change pas. Seul « parleur » prend un s.', ['hauts-parleurs', 'haut-parleur', 'hauts-parleur']),
    D('a11-spo-109', 1, T, 'Le footballeur porte des', 'protège-tibia', 'protège-tibias', 'sous ses chaussettes.', '« Protège » est un verbe, il ne change pas. Le nom « tibia » prend un s : on protège les deux tibias.', ['protèges-tibias', 'protège-tibia', 'protèges-tibia']),
    D('a11-spo-110', 1, T, 'Le club range ses coupes dans deux', 'coffre-fort', 'coffres-forts', 'très solides.', '« Coffre » est un nom et « fort » un adjectif : les deux prennent la marque du pluriel, « coffres-forts ».', ['coffre-forts', 'coffres-fort', 'coffre-fort']),

    // Palier 2 : saisie, nom + adjectif, verbe ou petit mot + nom
    D('a11-spo-201', 2, T, 'Le club de foot organise deux', 'pique-nique', 'pique-niques', 'au bord de la rivière.', '« Pique » vient du verbe « piquer » et ne change pas : seul « nique » prend un s, « pique-niques ».', { variants: ['piqueniques'] }),
    D('a11-spo-202', 2, T, 'À la cantine du stage de natation, nous avons mangé des', 'chou-fleur', 'choux-fleurs', 'gratinés.', 'Ce sont des choux qui ressemblent à des fleurs : deux noms, deux pluriels. « Chou » prend un x.'),
    D('a11-spo-203', 2, T, 'En hiver, les grimpeurs portent des', 'passe-montagne', 'passe-montagnes', 'bien chauds.', '« Passe » est un verbe, il ne change pas. Le nom « montagne » prend un s, « passe-montagnes ».'),
    D('a11-spo-204', 2, T, 'Les cyclistes accrochent leurs bidons sur des', 'porte-bidon', 'porte-bidons', 'en plastique.', '« Porte » est un verbe, il reste invariable. Le nom « bidon » prend un s, « porte-bidons ».'),
    D('a11-spo-205', 2, T, 'Les handballeuses ont lancé plusieurs', 'contre-attaque', 'contre-attaques', 'très rapides.', '« Contre » est un petit mot qui ne change jamais : seul le nom « attaque » prend un s.'),
    D('a11-spo-206', 2, T, 'Pour aller aux championnats de ski, nous dormons dans les', 'wagon-lit', 'wagons-lits', 'du train de nuit.', '« Wagon » et « lit » sont deux noms : chacun prend la marque du pluriel, « wagons-lits ».'),
    D('a11-spo-207', 2, T, 'Mes deux', 'belle-sœur', 'belles-sœurs', 'jouent dans la même équipe de volley.', '« Belle » est un adjectif et « sœur » un nom : les deux prennent un s, « belles-sœurs ».'),
    D('a11-spo-208', 2, T, 'Au sommet de la piste, des', 'garde-fou', 'garde-fous', 'bordent le point de vue.', '« Garde » est ici un verbe, il ne change pas : seul le nom « fou » prend un s, « garde-fous ».'),
    D('a11-spo-209', 2, T, 'Mes deux', 'grand-oncle', 'grands-oncles', 'regardent tous les matchs de rugby.', '« Grand » est un adjectif et « oncle » un nom : les deux prennent la marque du pluriel, « grands-oncles ».'),
    D('a11-spo-210', 2, T, 'Mes deux cousines sont', 'vice-championne', 'vice-championnes', 'de natation, chacune dans sa catégorie.', '« Vice » est un petit mot qui ne change jamais : seul « championne » prend un s.'),

    // Palier 3 : saisie, noms qui ne changent pas (orthographe de 1990 admise)
    D('a11-spo-301', 3, T, 'Avant la descente du col, les cyclistes enfilent leurs', 'coupe-vent', 'coupe-vent', 'légers.', 'Un coupe-vent coupe LE vent : « coupe » est un verbe et « vent » reste au singulier. Rien ne change.', { variants: ['coupe-vents'] }),
    D('a11-spo-302', 3, T, 'Nous passons nos', 'après-midi', 'après-midi', 'du mercredi à la piscine.', '« Après » est un petit mot invariable, et il n\'y a qu\'un midi : on écrit « des après-midi ».', { variants: ['après-midis'] }),
    D('a11-spo-303', 3, T, 'Les vélos tout-terrain du club ont des', 'garde-boue', 'garde-boue', 'noirs.', 'Un garde-boue protège de LA boue : « garde » est un verbe et « boue » reste au singulier.', { variants: ['garde-boues'] }),
    D('a11-spo-304', 3, T, 'Sur la piste verte, les débutants freinent en faisant des', 'chasse-neige', 'chasse-neige', 'prudents.', 'Le skieur chasse LA neige : « chasse » est un verbe et « neige » reste au singulier.', { variants: ['chasse-neiges'] }),
    D('a11-spo-305', 3, T, 'Les joueuses gardent leurs', 'porte-bonheur', 'porte-bonheur', 'dans leur sac de sport.', 'Un porte-bonheur porte DU bonheur : « porte » est un verbe et « bonheur » reste au singulier.', { variants: ['porte-bonheurs'] }),
    D('a11-spo-306', 3, T, 'Les', 'porte-parole', 'porte-parole', 'des deux clubs répondent aux journalistes.', 'Un porte-parole porte LA parole du groupe : « porte » est un verbe et « parole » reste au singulier.', { variants: ['porte-paroles'] }),
    D('a11-spo-307', 3, T, 'Au concours de saut, la cavalière a réussi trois', 'sans-faute', 'sans-faute', 'de suite.', 'Un sans-faute, c\'est un parcours sans aucune faute : « sans » ne change pas, « faute » non plus.', { variants: ['sans-fautes'] }),
    D('a11-spo-308', 3, T, 'Avant d\'entrer dans la piscine, les enfants rangent leurs', 'porte-monnaie', 'porte-monnaie', 'au vestiaire.', 'Un porte-monnaie porte LA monnaie : « porte » est un verbe et « monnaie » reste au singulier.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    D('a11-spo-309', 3, T, 'Un match de football se joue en deux', 'mi-temps', 'mi-temps', 'de quarante-cinq minutes.', '« Mi » ne change jamais, et « temps » a déjà un s au singulier : on écrit « deux mi-temps ».'),
    D('a11-spo-310', 3, T, 'Ce collectionneur garde des', 'timbre-poste', 'timbres-poste', 'sur les Jeux olympiques.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, « poste » reste au singulier.'),

    // Palier 4 : saisie, pièges
    D('a11-spo-401', 4, T, 'Le capitaine fête la naissance de ses jumeaux : deux', 'nouveau-né', 'nouveau-nés', 'en pleine forme.', 'Ici, « nouveau » veut dire « nouvellement » (nés depuis peu) : c\'est un adverbe, il ne change pas. Seul « né » prend un s.'),
    D('a11-spo-402', 4, T, 'Au volley, on réceptionne le service en tendant les deux', 'avant-bras', 'avant-bras', 'devant soi.', '« Avant » est un petit mot qui ne change jamais, et « bras » finit déjà par un s au singulier : rien ne bouge.'),
    D('a11-spo-403', 4, T, 'Le tournoi de judo a offert plusieurs', 'face-à-face', 'face-à-face', 'très serrés.', 'C\'est une expression toute faite, « face à face » : le nom composé ne prend pas de s, ni sur « face » ni ailleurs.'),
    D('a11-spo-404', 4, T, 'Cette semaine, l\'équipe a fait deux', 'aller-retour', 'allers-retours', 'en car jusqu\'au stade.', 'Ici, « aller » et « retour » sont deux noms (un aller, un retour) : les deux prennent un s.'),
    D('a11-spo-405', 4, T, 'Ses deux', 'arrière-grand-père', 'arrière-grands-pères', 'étaient de grands skieurs.', '« Arrière » est un petit mot qui ne change pas, mais « grand » (adjectif) et « père » (nom) prennent un s.'),
    D('a11-spo-406', 4, T, 'Pendant le marathon, les coureurs passent au pied des', 'gratte-ciel', 'gratte-ciel', 'de la ville.', 'Les immeubles grattent LE ciel, il n\'y en a qu\'un : « gratte » est un verbe et « ciel » reste au singulier.', { variants: ['gratte-ciels'] }),
    D('a11-spo-407', 4, T, 'Dans le vestiaire de la piscine, les nageuses se partagent deux', 'sèche-cheveux', 'sèche-cheveux', 'muraux.', '« Sèche » est un verbe, il ne change pas, et un sèche-cheveux sèche déjà les cheveux : le x est là dès le singulier.'),
    D('a11-spo-408', 4, T, 'Les deux buts de la finale, marqués de loin, étaient de vrais', 'chef-d\'œuvre', 'chefs-d\'œuvre', '.', 'Chacun est le chef d\'une œuvre : seul « chef » prend un s, « d\'œuvre » ne change pas. On écrit des chefs-d\'œuvre.', { variants: ['chefs-d\'oeuvre'] }),
    D('a11-spo-409', 4, T, 'Sous la pluie, les pilotes de karting ont fait plusieurs', 'tête-à-queue', 'tête-à-queue', 'sans gravité.', 'C\'est une expression toute faite, « tête à queue » : le nom composé ne change pas au pluriel, aucun mot ne prend de s.'),
    D('a11-spo-410', 4, T, 'Les plongeurs sautent des', 'plate-forme', 'plates-formes', 'de dix mètres de haut.', '« Plate » est un adjectif et « forme » un nom : les deux prennent un s. On peut aussi écrire « plateformes ».', { variants: ['plateformes'] })
  ]);

  // Terre 12 : toutes les cartes d'accord des terres 1 à 11
  const P = LettresBank.form('acc-12', 'pluriel-nom');
  const A = LettresBank.form('acc-12', 'accord-adj');
  const V = LettresBank.form('acc-12', 'sujet-verbe');
  const C = LettresBank.form('acc-12', 'chaine');
  const E = LettresBank.form('acc-12', 'pp-etre');
  const H = LettresBank.form('acc-12', 'pp-avoir');
  const K = LettresBank.form('acc-12', 'couleurs');
  const N = LettresBank.form('acc-12', 'nombres');
  const TM = LettresBank.form('acc-12', 'tout-meme');
  const PR = LettresBank.form('acc-12', 'pronominaux');
  const MC = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P('a12-spo-101', 1, T, 'Les', 'journal', 'journaux', 'du matin racontent la victoire de nos basketteuses.', 'Après « les », le nom est au pluriel : « journal » finit par -al, il devient « journaux ».', ['journals', 'journal', 'journeaux']),
    A('a12-spo-102', 1, T, 'Les skieuses portent des combinaisons', 'léger', 'légères', 'pour aller plus vite.', 'L\'adjectif parle des « combinaisons », féminin pluriel : « léger » devient « légère », puis prend un s.', ['léger', 'légers', 'légère']),
    V('a12-spo-103', 1, T, 'Chaque samedi, les cyclistes du club', 'rouler', 'roulent', 'jusqu\'au lac.', 'Qui est-ce qui roule ? « Les cyclistes », au pluriel, c\'est « ils » : le verbe prend -ent, ils roulent.', ['roule', 'roules', 'rouler']),
    E('a12-spo-104', 1, T, 'Les gymnastes Inès et Zoé sont', 'monter', 'montées', 'sur le podium en souriant.', 'Avec « être », le participe s\'accorde avec le sujet « Inès et Zoé », deux filles : on ajoute -es.', ['monté', 'montés', 'monter']),
    H('a12-spo-105', 1, T, 'L\'équipe de football a', 'gagner', 'gagné', 'la coupe de la région.', 'Avec « avoir », on ne regarde pas le sujet. Elle a gagné quoi ? « la coupe », placée après : pas d\'accord.', ['gagnée', 'gagnés', 'gagner']),
    K('a12-spo-106', 1, T, 'Les basketteurs portent des maillots', 'vert', 'verts', 'et des shorts noirs.', '« Vert » est une couleur simple qui parle des « maillots », masculin pluriel : elle prend un s, « verts ».', ['vert', 'verte', 'vertes']),
    N('a12-spo-107', 1, T, 'Le gymnase du collège peut accueillir', '200', 'deux cents', 'spectateurs.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux-cent', 'deux cens']),
    TM('a12-spo-108', 1, T, 'Les grimpeuses ont escaladé', 'tout', 'toutes', 'les voies du mur.', '« Tout » est devant « les voies », un nom féminin pluriel : il s\'accorde avec lui, « toutes ».', ['tout', 'tous', 'toute']),
    PR('a12-spo-109', 1, T, 'Avant la mêlée, les rugbymen se sont', 'regrouper', 'regroupés', 'autour du capitaine.', 'Le participe de « se regrouper » s\'accorde avec le sujet « les rugbymen », masculin pluriel : un s.', ['regroupé', 'regroupées', 'regrouper']),
    MC('a12-spo-110', 1, T, 'Mes', 'grand-père', 'grands-pères', 'viennent voir tous mes matchs de basket.', '« Grand » est un adjectif et « père » un nom : les deux prennent la marque du pluriel, « grands-pères ».', ['grand-pères', 'grands-père', 'grand-père']),

    // Palier 2 : saisie, phrases simples
    C('a12-spo-201', 2, T, 'Les', 'petit', 'petites', 'nageuses de l\'école plongent dans le grand bassin.', 'L\'adjectif parle des « nageuses », féminin pluriel : il prend un e et un s, « petites ».'),
    E('a12-spo-202', 2, T, 'Hier, Lucie et sa sœur sont', 'partir', 'parties', 'tôt pour le tournoi de tennis.', 'Avec « être », le participe s\'accorde avec « Lucie et sa sœur », féminin pluriel : on ajoute -es.'),
    H('a12-spo-203', 2, T, 'En une minute, les joueuses ont', 'marquer', 'marqué', 'trois paniers.', 'Avec « avoir », pas d\'accord avec le sujet. Elles ont marqué quoi ? « trois paniers », placés après.'),
    K('a12-spo-204', 2, T, 'Le cycliste porte un casque et des gants', 'jaune', 'jaunes', 'bien visibles.', '« Jaune » est une couleur simple qui parle des gants, au pluriel : elle s\'accorde et prend un s.'),
    N('a12-spo-205', 2, T, 'En une matinée, le cycliste a parcouru', '80', 'quatre-vingts', 'kilomètres.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.'),
    P('a12-spo-206', 2, T, 'Le basketteur a lancé le ballon au-dessus de deux', 'défenseur', 'défenseurs', 'très grands.', 'Après « deux », le nom est au pluriel : on ajoute un s à « défenseur », sans l\'entendre.'),
    V('a12-spo-207', 2, T, 'Les supporters du club', 'chanter', 'chantent', 'pendant tout le match.', 'Qui est-ce qui chante ? « Les supporters », au pluriel, c\'est « ils » : le verbe prend -ent.'),
    TM('a12-spo-208', 2, T, 'Les footballeuses ont les', 'même', 'mêmes', 'chaussures que leur capitaine.', '« Même » veut dire « pareil » et parle des « chaussures », au pluriel : il prend un s.'),
    A('a12-spo-209', 2, T, 'Cette piste de ski est', 'long', 'longue', 'et très large.', 'L\'adjectif parle de « cette piste », féminin singulier : « long » devient « longue », avec -ue.'),
    PR('a12-spo-210', 2, T, 'Notre équipe de volley s\'est', 'préparer', 'préparée', 'pendant tout l\'été.', 'Le participe de « se préparer » s\'accorde avec le sujet « notre équipe », féminin singulier : un e.'),

    // Palier 3 : saisie, phrases plus riches
    V('a12-spo-301', 3, T, 'Avant chaque match, les joueurs de l\'équipe de rugby', 'faire', 'font', 'des étirements.', 'Le sujet est « les joueurs », pas « l\'équipe » : au pluriel, « faire » devient « ils font ».'),
    H('a12-spo-302', 3, T, 'Les médailles que nos nageurs ont', 'gagner', 'gagnées', 'brillent dans la vitrine du club.', 'Ils ont gagné quoi ? « que », mis pour « les médailles », placé avant « avoir » : accord féminin pluriel.'),
    N('a12-spo-303', 3, T, 'La course cycliste de notre ville réunit', '280', 'deux cent quatre-vingts', 'coureurs.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié et à la fin, en prend un.'),
    MC('a12-spo-304', 3, T, 'Mes deux', 'beau-frère', 'beaux-frères', 'font du ski de fond chaque hiver.', '« Beau » est un adjectif et « frère » un nom : les deux prennent la marque du pluriel. « Beau » prend un x.'),
    K('a12-spo-305', 3, T, 'Les nageuses portent des maillots', 'bleu foncé', 'bleu foncé', 'et des bonnets blancs.', '« Bleu foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec un nom pluriel.'),
    E('a12-spo-306', 3, T, 'Mes amis et moi, nous sommes', 'arriver', 'arrivés', 'les premiers au gymnase.', '« Nous », c\'est « mes amis et moi », un groupe avec des garçons : le participe va au masculin pluriel.'),
    A('a12-spo-307', 3, T, 'Sur le podium, les deux championnes semblent', 'heureux', 'heureuses', '.', 'L\'adjectif parle des « championnes », féminin pluriel : « heureux » devient « heureuse », puis prend un s.'),
    C('a12-spo-308', 3, T, 'La foule des supporters', 'applaudir', 'applaudit', 'les coureurs à l\'arrivée.', 'Le chef du sujet est « la foule », au singulier : « applaudir » se conjugue comme « elle applaudit ».'),
    TM('a12-spo-309', 3, T, 'Réunies autour de leur capitaine, les joueuses de l\'équipe sont', 'tout', 'toutes', 'fières de leur saison.', '« Tout » veut dire « très » devant « fières », féminin pluriel qui commence par une consonne : il s\'accorde, « toutes ».'),
    PR('a12-spo-310', 3, T, 'Les deux grimpeuses se sont', 'encourager', 'encouragées', 'pendant toute la montée.', 'Elles ont encouragé qui ? l\'une l\'autre, « se », placé avant : accord au féminin pluriel.'),

    // Palier 4 : saisie, pièges mélangés
    V('a12-spo-401', 4, T, 'Sur la ligne d\'arrivée', 'attendre', 'attendent', 'les parents des jeunes coureurs.', 'Le sujet est placé après le verbe : qui est-ce qui attend ? « les parents », au pluriel. Donc -ent.'),
    H('a12-spo-402', 4, T, 'La course que Léa a', 'remporter', 'remportée', 'lui ouvre les portes de la finale.', 'Elle a remporté quoi ? « que », mis pour « la course », placé avant « avoir » : accord féminin singulier.'),
    PR('a12-spo-403', 4, T, 'Avant le match, la gardienne s\'est', 'attacher', 'attaché', 'les cheveux.', 'Elle a attaché quoi ? « les cheveux », placés après le verbe : le participe ne s\'accorde pas.'),
    N('a12-spo-404', 4, T, 'Le grand stade de la ville peut accueillir', '80 000', 'quatre-vingt mille', 'supporters.', '« Vingt » est suivi de « mille » : il ne termine pas le nombre et ne prend pas de s. « Mille » ne change jamais.'),
    K('a12-spo-405', 4, T, 'Pour le tournoi de printemps, les joueuses portent des chaussettes', 'rose', 'roses', '.', '« Rose » vient d\'une fleur, mais c\'est une exception : elle s\'accorde avec « les chaussettes », au pluriel.'),
    A('a12-spo-406', 4, T, 'Un nageur et une nageuse semblent', 'content', 'contents', 'de leur temps.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, « contents ».'),
    MC('a12-spo-407', 4, T, 'Les jours de match, les supporters garent leurs', 'deux-roues', 'deux-roues', 'devant le stade.', 'Un deux-roues a déjà deux roues : le s est là dès le singulier, et « deux » ne change pas. Rien ne bouge au pluriel.'),
    C('a12-spo-408', 4, T, 'Chaque joueuse de l\'équipe', 'recevoir', 'reçoit', 'une médaille dorée.', 'Le sujet commence par « chaque » : il est au singulier. « Recevoir » se conjugue comme « elle reçoit ».'),
    TM('a12-spo-409', 4, T, 'Après la descente, la skieuse était', 'tout', 'tout', 'étonnée de sa victoire.', '« Étonnée » est féminin mais commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    E('a12-spo-410', 4, T, 'Léa, Zoé et Hugo sont', 'devenir', 'devenus', 'champions de relais.', 'Le sujet mêle deux filles et un garçon : avec « être », le participe va au masculin pluriel, « devenus ».')
  ]);
})();
