/** Thème sport : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'sport';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-spo-101', 1, T, 'Les nageuses sont', 'arriver', 'arrivées', 'au bord du bassin avant le signal.', 'Avec « être », le participe s\'accorde avec le sujet « les nageuses », féminin pluriel : on ajoute -es, arrivées.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-spo-102', 1, T, 'L\'arbitre Paul est', 'entrer', 'entré', 'sur le terrain sous les applaudissements.', 'Le sujet est « Paul », un homme, masculin singulier : avec « être », le participe reste « entré », sans e ni s.', ['entrée', 'entrés', 'entrer']),
    E('a5-spo-103', 1, T, 'La skieuse est', 'partir', 'partie', 'en tête dès le premier virage.', 'Qui est-ce qui est parti ? « La skieuse », féminin singulier : avec « être », le participe prend un e, partie.', ['parti', 'parties', 'partir']),
    E('a5-spo-104', 1, T, 'Les deux grimpeurs sont', 'monter', 'montés', 'jusqu\'en haut du mur d\'escalade.', 'Le sujet « les deux grimpeurs » est masculin pluriel : avec « être », le participe prend un s, montés.', ['monté', 'montées', 'monter']),
    E('a5-spo-105', 1, T, 'Ma cousine est', 'devenir', 'devenue', 'championne régionale de judo.', 'Le sujet « ma cousine » est féminin singulier : avec « être », on ajoute un e au participe, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-spo-106', 1, T, 'Le ballon est', 'sortir', 'sorti', 'du terrain juste avant la ligne de but.', 'Qui est-ce qui est sorti ? « Le ballon », masculin singulier : avec « être », le participe reste « sorti ».', ['sortie', 'sortis', 'sortir']),
    E('a5-spo-107', 1, T, 'Après leur course, les coureuses sont', 'rester', 'restées', 'pour applaudir les dernières arrivées.', 'Le sujet « les coureuses » est féminin pluriel : avec « être », le participe prend -es, restées.', ['resté', 'restés', 'rester']),
    E('a5-spo-108', 1, T, 'Le petit basketteur est', 'tomber', 'tombé', 'sur le parquet sans se faire mal.', 'Le sujet « le petit basketteur » est masculin singulier : avec « être », le participe s\'écrit « tombé ».', ['tombée', 'tombés', 'tomber']),
    E('a5-spo-109', 1, T, 'Les joueuses de basket sont', 'descendre', 'descendues', 'du car devant le gymnase.', 'Qui est-ce qui est descendu ? « Les joueuses », féminin pluriel : le participe prend -es, descendues.', ['descendu', 'descendus', 'descendre']),
    E('a5-spo-110', 1, T, 'Les supporters du club sont', 'venir', 'venus', 'en grand nombre au stade.', 'Le sujet « les supporters » est masculin pluriel : avec « être », le participe prend un s, venus.', ['venu', 'venues', 'venir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-spo-201', 2, T, 'Hier soir, Chloé est', 'aller', 'allée', 'à la piscine avec son club de natation.', 'Le sujet « Chloé » est une fille, féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-spo-202', 2, T, 'À la mi-temps, les footballeurs sont', 'retourner', 'retournés', 'au vestiaire.', 'Le sujet « les footballeurs » est masculin pluriel : avec « être », on ajoute un s au participe, retournés.'),
    E('a5-spo-203', 2, T, 'Après dix ans d\'attente, la coupe est', 'revenir', 'revenue', 'dans notre club.', 'Qui est-ce qui est revenu ? « La coupe », féminin singulier : avec « être », le participe prend un e, revenue.'),
    E('a5-spo-204', 2, T, 'Les deux équipes sont', 'entrer', 'entrées', 'sur la pelouse en se tenant la main.', 'Le sujet « les deux équipes » est féminin pluriel : avec « être », le participe prend -es, entrées.'),
    E('a5-spo-205', 2, T, 'Ce grand champion de ski est', 'naître', 'né', 'dans un petit village de montagne.', 'Le sujet « ce grand champion » est masculin singulier : le participe de « naître » s\'écrit « né ».'),
    E('a5-spo-206', 2, T, 'Ce matin, les skieurs sont', 'monter', 'montés', 'au sommet par le télésiège.', 'Le sujet « les skieurs » est masculin pluriel : avec « être », le participe prend un s, montés.'),
    E('a5-spo-207', 2, T, 'Notre entraîneuse est', 'arriver', 'arrivée', 'au gymnase avec un grand sac de ballons.', 'Le sujet « notre entraîneuse » est féminin singulier : avec « être », on ajoute un e, arrivée.'),
    E('a5-spo-208', 2, T, 'Hugo et Sami sont', 'sortir', 'sortis', 'du tatami en saluant l\'arbitre.', 'Le sujet « Hugo et Sami » désigne deux garçons, masculin pluriel : avec « être », le participe prend un s.'),
    E('a5-spo-209', 2, T, 'La cycliste italienne est', 'partir', 'partie', 'seule dans la dernière montée.', 'Qui est-ce qui est parti ? « La cycliste italienne », féminin singulier : le participe prend un e, partie.'),
    E('a5-spo-210', 2, T, 'Dans la descente, deux gourdes sont', 'tomber', 'tombées', 'du vélo de Marc.', 'Le sujet « deux gourdes » est féminin pluriel : avec « être », le participe prend -es, tombées.'),

    // Palier 3 : saisie, « nous » et « vous », sujet plus long
    E('a5-spo-301', 3, T, 'Léa et moi, nous sommes', 'arriver', 'arrivées', 'premières au relais de natation.', '« Nous », c\'est Léa et moi, et « premières » montre que ce sont des filles : féminin pluriel, arrivées.'),
    E('a5-spo-302', 3, T, 'Avec mes coéquipiers, nous sommes', 'partir', 'partis', 'tôt pour le tournoi de basket.', '« Nous » réunit des coéquipiers, des garçons : avec « être », le participe se met au masculin pluriel, partis.'),
    E('a5-spo-303', 3, T, 'Les filles du club d\'escalade sont', 'descendre', 'descendues', 'du rocher avec prudence.', 'Le chef est « les filles », pas « le club » : féminin pluriel, le participe prend -es, descendues.'),
    E('a5-spo-304', 3, T, 'L\'équipe de football des cadets est', 'retourner', 'retournée', 'au stade pour fêter sa victoire.', 'Le chef est « l\'équipe », féminin singulier, pas « les cadets » : avec « être », on écrit retournée.'),
    E('a5-spo-305', 3, T, 'Les spectateurs, très nombreux ce soir, sont', 'venir', 'venus', 'voir Robin des Bois tirer à l\'arc.', 'Le sujet « les spectateurs » est séparé du verbe par « très nombreux ce soir » : masculin pluriel, venus.'),
    E('a5-spo-306', 3, T, 'Inès et Jade, vous êtes', 'arriver', 'arrivées', 'très vite en haut de la voie !', '« Vous », ce sont Inès et Jade, deux filles : avec « être », le participe se met au féminin pluriel, arrivées.'),
    E('a5-spo-307', 3, T, 'La médaille de bronze de ma sœur est', 'rester', 'restée', 'accrochée au mur de sa chambre.', 'Le chef est « la médaille », féminin singulier : avec « être », le participe prend un e, restée.'),
    E('a5-spo-308', 3, T, 'Les deux arbitres du match sont', 'sortir', 'sortis', 'les derniers du terrain.', '« Les derniers » montre que les arbitres sont des hommes : masculin pluriel, le participe prend un s, sortis.'),
    E('a5-spo-309', 3, T, 'Au départ du marathon, les coureuses venues du Kenya sont', 'partir', 'parties', 'très vite.', 'Qui est-ce qui est parti ? « Les coureuses », et non « le Kenya » : féminin pluriel, le participe s\'écrit parties.'),
    E('a5-spo-310', 3, T, 'Le gardien et le capitaine sont', 'monter', 'montés', 'ensemble sur le podium.', 'Le sujet « le gardien et le capitaine » est masculin pluriel : avec « être », le participe prend un s.'),

    // Palier 4 : saisie, pièges (sujet inversé, éloigné, masculin et féminin ensemble)
    E('a5-spo-401', 4, T, 'Sur la plus haute marche du podium sont', 'monter', 'montées', 'les trois gagnantes du relais.', 'Le sujet est placé après le verbe : qui est monté ? « Les trois gagnantes », féminin pluriel, donc montées.'),
    E('a5-spo-402', 4, T, 'Ma sœur et mon frère sont', 'devenir', 'devenus', 'moniteurs de ski cet hiver.', 'Un nom féminin et un nom masculin ensemble : le participe se met au masculin pluriel, devenus.'),
    E('a5-spo-403', 4, T, 'Mes coéquipières et moi, nous sommes', 'retourner', 'retournées', 'fières au club après la finale.', '« Fières » montre que « nous » désigne un groupe de filles : avec « être », le participe s\'écrit retournées.'),
    E('a5-spo-404', 4, T, 'Les nageuses du relais, fatiguées mais heureuses, sont', 'sortir', 'sorties', 'du bassin en riant.', 'Le sujet « les nageuses » est loin du verbe, mais il commande : féminin pluriel, le participe s\'écrit sorties.'),
    E('a5-spo-405', 4, T, 'Le jeune skieur, comme ses deux sœurs, est', 'partir', 'parti', 'tôt vers les pistes.', '« Comme ses deux sœurs » est une simple comparaison : le verbe « est » se rapporte au seul « skieur », d\'où parti.'),
    E('a5-spo-406', 4, T, 'Les filles, à quelle heure êtes-vous', 'arriver', 'arrivées', 'au gymnase ce matin ?', '« Vous », ce sont « les filles », féminin pluriel : même dans une question, le participe s\'écrit arrivées.'),
    E('a5-spo-407', 4, T, 'La raquette de mes deux frères est', 'tomber', 'tombée', 'dans le filet.', 'Le chef est « la raquette », féminin singulier, et non « mes deux frères » : le participe s\'écrit tombée.'),
    E('a5-spo-408', 4, T, 'C\'est à Chamonix que sont', 'naître', 'nés', 'les premiers Jeux olympiques d\'hiver, en 1924.', 'Le sujet est après le verbe : « les premiers Jeux olympiques », masculin pluriel. Le participe de naître donne nés.'),
    E('a5-spo-409', 4, T, 'Le père et la fille sont', 'partir', 'partis', 'ensemble faire le tour du lac à vélo.', 'Un nom masculin et un nom féminin ensemble : le participe se met au masculin pluriel, partis.'),
    E('a5-spo-410', 4, T, 'Madame l\'entraîneuse, vous êtes', 'arriver', 'arrivée', 'bien tôt au gymnase ce matin !', 'Ce « vous » de politesse désigne une seule personne, une femme : le participe est au féminin singulier, arrivée.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-spo-101', 1, T, 'Le capitaine a', 'marquer', 'marqué', 'un but magnifique de la tête.', 'Il a marqué quoi ? « un but », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['marqués', 'marquée', 'marquer']),
    H('a6-spo-102', 1, T, 'Les nageuses ont', 'gagner', 'gagné', 'la course de relais.', 'Avec « avoir », pas d\'accord avec le sujet « les nageuses ». « La course » est après le verbe : gagné.', ['gagnées', 'gagnés', 'gagner']),
    H('a6-spo-103', 1, T, 'Ma sœur a', 'réussir', 'réussi', 'son premier saut à ski.', 'Elle a réussi quoi ? « son premier saut », placé après le verbe : le participe reste « réussi ».', ['réussie', 'réussit', 'réussis']),
    H('a6-spo-104', 1, T, 'Les arbitres ont', 'siffler', 'sifflé', 'la fin du match.', 'Avec « avoir », on n\'accorde jamais avec le sujet. La réponse à « quoi ? », « la fin », vient après : sifflé.', ['sifflés', 'sifflées', 'siffler']),
    H('a6-spo-105', 1, T, 'Ce matin, nous avons', 'courir', 'couru', 'dix kilomètres autour du lac.', 'Avec « avoir », le participe ne s\'accorde pas avec « nous », et rien n\'est placé avant : on écrit couru.', ['courus', 'courir', 'courut']),
    H('a6-spo-106', 1, T, 'Les judokas ont', 'saluer', 'salué', 'leur professeur avant le combat.', 'Ils ont salué qui ? « leur professeur », placé après le verbe : avec « avoir », pas d\'accord, salué.', ['salués', 'saluées', 'saluer']),
    H('a6-spo-107', 1, T, 'Hier, Léa a', 'nager', 'nagé', 'pendant une heure sans s\'arrêter.', 'Avec « avoir », pas d\'accord avec le sujet « Léa ». Il n\'y a pas de réponse à « quoi ? » : nagé.', ['nagée', 'nagés', 'nager']),
    H('a6-spo-108', 1, T, 'Les grimpeuses ont', 'atteindre', 'atteint', 'le sommet de la falaise.', 'Elles ont atteint quoi ? « le sommet », placé après le verbe : avec « avoir », le participe reste « atteint ».', ['atteintes', 'atteinte', 'atteins']),
    H('a6-spo-109', 1, T, 'L\'entraîneur a', 'choisir', 'choisi', 'les joueurs de la finale.', 'Il a choisi qui ? « les joueurs », placés après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['choisis', 'choisit', 'choisir']),
    H('a6-spo-110', 1, T, 'Les cyclistes ont', 'terminer', 'terminé', 'l\'étape sous un grand soleil.', 'Avec « avoir », pas d\'accord avec le sujet. La réponse à « quoi ? », « l\'étape », est après le verbe : terminé.', ['terminés', 'terminer', 'terminées']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-spo-201', 2, T, 'Les basketteuses ont', 'lancer', 'lancé', 'le ballon vers le panier.', 'Elles ont lancé quoi ? « le ballon », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-spo-202', 2, T, 'Mon petit frère a', 'prendre', 'pris', 'sa première leçon d\'escalade.', 'Il a pris quoi ? « sa première leçon », placée après le verbe : pas d\'accord, on écrit pris.'),
    H('a6-spo-203', 2, T, 'Les skieurs ont', 'descendre', 'descendu', 'la piste rouge à grande vitesse.', 'Ils ont descendu quoi ? « la piste rouge », placée après : avec « avoir », le participe reste « descendu ».'),
    H('a6-spo-204', 2, T, 'Ma grand-mère a', 'faire', 'fait', 'une belle randonnée à vélo.', 'Elle a fait quoi ? « une belle randonnée », placée après le verbe : avec « avoir », pas d\'accord, fait.'),
    H('a6-spo-205', 2, T, 'À la fin du match, les deux équipes ont', 'applaudir', 'applaudi', 'l\'arbitre.', 'Avec « avoir », on n\'accorde pas avec le sujet « les deux équipes », et « l\'arbitre » est après : applaudi.'),
    H('a6-spo-206', 2, T, 'La championne a', 'recevoir', 'reçu', 'trois médailles d\'or.', 'Elle a reçu quoi ? « trois médailles », placées après le verbe : avec « avoir », le participe reste « reçu ».'),
    H('a6-spo-207', 2, T, 'Dimanche, nous avons', 'regarder', 'regardé', 'la finale de judo à la télévision.', 'Nous avons regardé quoi ? « la finale », placée après le verbe : avec « avoir », pas d\'accord, regardé.'),
    H('a6-spo-208', 2, T, 'Les joueuses ont', 'mettre', 'mis', 'leurs maillots bleus avant le match.', 'Elles ont mis quoi ? « leurs maillots », placés après le verbe : avec « avoir », le participe reste « mis ».'),
    H('a6-spo-209', 2, T, 'Ma classe a', 'visiter', 'visité', 'le grand stade de la ville.', 'Elle a visité quoi ? « le grand stade », placé après le verbe : avec « avoir », pas d\'accord, visité.'),
    H('a6-spo-210', 2, T, 'Au coup de sifflet, les nageurs ont', 'plonger', 'plongé', 'dans le bassin.', 'Avec « avoir », pas d\'accord avec le sujet « les nageurs », et il n\'y a pas de réponse à « quoi ? » : plongé.'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant : accord
    H('a6-spo-301', 3, T, 'Les médailles que nous avons', 'gagner', 'gagnées', 'brillent sur l\'étagère.', 'Nous avons gagné quoi ? « que », c\'est-à-dire « les médailles », placé avant : accord au féminin pluriel.'),
    H('a6-spo-302', 3, T, 'La coupe, notre capitaine l\'a', 'soulever', 'soulevée', 'très haut.', 'Il a soulevé quoi ? « l\' », qui remplace « la coupe », placé avant le verbe : accord au féminin, soulevée.'),
    H('a6-spo-303', 3, T, 'Les ballons que le coach a', 'acheter', 'achetés', 'sont rouges et blancs.', 'Il a acheté quoi ? « que », c\'est-à-dire « les ballons », placé avant : accord au masculin pluriel, achetés.'),
    H('a6-spo-304', 3, T, 'Cette piste noire, mon père l\'a', 'descendre', 'descendue', 'sans tomber.', 'Il a descendu quoi ? « l\' », qui remplace « cette piste noire », placé avant : accord au féminin, descendue.'),
    H('a6-spo-305', 3, T, 'Les patins que tu as', 'choisir', 'choisis', 'ressemblent à ceux de Hans Brinker.', 'Tu as choisi quoi ? « que », c\'est-à-dire « les patins », placé avant : accord au masculin pluriel, choisis.'),
    H('a6-spo-306', 3, T, 'Les joueuses, l\'entraîneuse les a', 'féliciter', 'félicitées', 'après le match.', 'Elle a félicité qui ? « les », qui remplace « les joueuses », placé avant : accord au féminin pluriel.'),
    H('a6-spo-307', 3, T, 'La voie d\'escalade que Max a', 'réussir', 'réussie', 'est très difficile.', 'Max a réussi quoi ? « que », c\'est-à-dire « la voie d\'escalade », placé avant : accord au féminin, réussie.'),
    H('a6-spo-308', 3, T, 'Le maillot que ma tante m\'a', 'offrir', 'offert', 'porte le numéro dix.', '« Que » remplace « le maillot », masculin singulier, placé avant : l\'accord ne change rien, offert.'),
    H('a6-spo-309', 3, T, 'Les règles du basket, l\'arbitre les a', 'expliquer', 'expliquées', 'aux plus jeunes.', 'Il a expliqué quoi ? « les », qui remplace « les règles », placé avant : accord au féminin pluriel.'),
    H('a6-spo-310', 3, T, 'Les lunettes de natation que j\'ai', 'retrouver', 'retrouvées', 'étaient au fond de mon sac.', 'J\'ai retrouvé quoi ? « que », c\'est-à-dire « les lunettes », placé avant : accord au féminin pluriel.'),

    // Palier 4 : saisie, pièges
    H('a6-spo-401', 4, T, 'Quelle belle victoire vous avez', 'remporter', 'remportée', 'dimanche !', 'Vous avez remporté quoi ? « quelle belle victoire », placée avant le verbe : accord au féminin, remportée.'),
    H('a6-spo-402', 4, T, 'Des médailles d\'or ? Cette nageuse en a', 'gagner', 'gagné', 'beaucoup.', 'Le petit mot « en » placé avant n\'entraîne pas d\'accord : le participe reste « gagné ».'),
    H('a6-spo-403', 4, T, 'Les deux heures que la finale a', 'durer', 'duré', 'nous ont semblé bien courtes.', 'La finale a duré combien de temps, et non quoi : « que » indique une durée, donc pas d\'accord, duré.'),
    H('a6-spo-404', 4, T, 'Les deux buts que notre équipe a', 'marquer', 'marqués', 'nous donnent la victoire.', 'Le sujet est « notre équipe », mais l\'accord se fait avec « que », c\'est-à-dire « les deux buts » : marqués.'),
    H('a6-spo-405', 4, T, 'Ces chaussures de course, ma sœur les a', 'user', 'usées', 'en un seul été.', 'Elle a usé quoi ? « les », qui remplace « ces chaussures », placé avant : accord au féminin pluriel, usées.'),
    H('a6-spo-406', 4, T, 'Combien de médailles le nageur a-t-il', 'gagner', 'gagnées', 'pendant sa carrière ?', 'Il a gagné quoi ? « combien de médailles », placées avant le verbe : accord au féminin pluriel, gagnées.'),
    H('a6-spo-407', 4, T, 'Ces exercices, l\'entraîneuse nous les a', 'faire', 'fait', 'répéter dix fois.', '« Fait » suivi d\'un infinitif ne s\'accorde jamais : « les » est ce qu\'on répète, pas ce qu\'on fait.'),
    H('a6-spo-408', 4, T, 'Les photos qu\'a', 'prendre', 'prises', 'le photographe du club sont superbes.', 'Le sujet « le photographe » est placé après le verbe. Il a pris quoi ? « que », les photos, placé avant : prises.'),
    H('a6-spo-409', 4, T, 'Mes skis, je les ai', 'laisser', 'laissés', 'au pied des pistes.', 'J\'ai laissé quoi ? « les », qui remplace « mes skis », placé avant le verbe : accord au masculin pluriel.'),
    H('a6-spo-410', 4, T, 'La médaille d\'or, le jury l\'a enfin', 'remettre', 'remise', 'au jeune nageur.', 'Le jury a remis quoi ? « l\' », c\'est-à-dire « la médaille », placé avant. « Au jeune nageur » ne compte pas : remise.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs venant d'un nom
    K('a7-spo-101', 1, T, 'Les joueurs portent des maillots', 'vert', 'verts', 'comme Robin des Bois.', '« Vert » est une couleur simple : il s\'accorde avec « des maillots », masculin pluriel, et prend un s.', ['vert', 'vertes', 'verte']),
    K('a7-spo-102', 1, T, 'Les nageuses ont des bonnets', 'orange', 'orange', 'très faciles à repérer.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des bonnets ».', ['oranges', 'orangées', 'orangent']),
    K('a7-spo-103', 1, T, 'Depuis cette année, la judoka porte une ceinture', 'noir', 'noire', '.', '« Noir » est une couleur simple : il s\'accorde avec « une ceinture », féminin singulier, et prend un e.', ['noir', 'noires', 'noirs']),
    K('a7-spo-104', 1, T, 'Mon vélo de course a des roues', 'blanc', 'blanches', 'et un cadre bleu.', '« Blanc » s\'accorde avec « des roues », féminin pluriel : au féminin, il devient « blanche », ici blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-spo-105', 1, T, 'Avant le match, les basketteurs lacent des chaussures', 'marron', 'marron', 'neuves.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des chaussures ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-spo-106', 1, T, 'Le nouveau ballon du club a des bandes', 'bleu', 'bleues', 'et jaunes.', '« Bleu » est une couleur simple : il s\'accorde avec « des bandes », féminin pluriel, et prend -es.', ['bleus', 'bleu', 'bleue']),
    K('a7-spo-107', 1, T, 'Le gardien de but a des gants', 'kaki', 'kaki', 'et noirs.', '« Kaki » vient d\'un nom : cette couleur reste invariable, alors que « noirs », couleur simple, s\'accorde.', ['kakis', 'kakies', 'kakie']),
    K('a7-spo-108', 1, T, 'Les nageuses du club ont des maillots', 'noir', 'noirs', 'et rouges.', 'Le chef est « des maillots », pas « les nageuses » : la couleur simple « noir » se met au masculin pluriel.', ['noires', 'noir', 'noire']),
    K('a7-spo-109', 1, T, 'Les tribunes sont décorées de drapeaux', 'turquoise', 'turquoise', 'et blancs.', '« Turquoise » est le nom d\'une pierre : cette couleur vient d\'un nom et ne s\'accorde pas avec « drapeaux ».', ['turquoises', 'turquoisés', 'turquoisent']),
    K('a7-spo-110', 1, T, 'Les coureurs portent des casquettes', 'gris', 'grises', 'pour se protéger du soleil.', '« Gris » est une couleur simple : il s\'accorde avec « des casquettes », féminin pluriel, et devient grises.', ['gris', 'grise', 'grisses']),

    // Palier 2 : saisie, couleurs simples et couleurs venant d'un nom
    K('a7-spo-201', 2, T, 'Les skieurs filent sur la neige', 'blanc', 'blanche', 'de la piste.', '« Blanc » s\'accorde avec « la neige », féminin singulier : au féminin, il devient blanche.'),
    K('a7-spo-202', 2, T, 'Au tennis, on joue le plus souvent avec des balles', 'jaune', 'jaunes', '.', '« Jaune » est une couleur simple : il s\'accorde avec « des balles », au pluriel, et prend un s.'),
    K('a7-spo-203', 2, T, 'Pour grimper, ma sœur porte un baudrier', 'orange', 'orange', 'très léger.', '« Orange » vient du nom d\'un fruit : cette couleur ne s\'accorde pas avec « un baudrier », ni au féminin ni au pluriel.'),
    K('a7-spo-204', 2, T, 'Au club de judo, nous portons des kimonos', 'blanc', 'blancs', 'ou bleus.', '« Blanc » est une couleur simple : il s\'accorde avec « des kimonos », masculin pluriel, et prend un s.'),
    K('a7-spo-205', 2, T, 'Dans la piscine, les bouées forment des lignes', 'rouge', 'rouges', 'et blanches.', '« Rouge » est une couleur simple : il s\'accorde avec « des lignes », au pluriel, et prend un s.'),
    K('a7-spo-206', 2, T, 'L\'équipe de France de football joue souvent en maillots', 'bleu', 'bleus', '.', '« Bleu » est une couleur simple : il s\'accorde avec « maillots », masculin pluriel, et prend un s.'),
    K('a7-spo-207', 2, T, 'Pour l\'entraînement, le club a acheté des cônes', 'citron', 'citron', '.', '« Citron » est le nom d\'un fruit : cette couleur ne s\'accorde pas, même avec « des cônes ».'),
    K('a7-spo-208', 2, T, 'Les cyclistes portent des casques', 'argent', 'argent', 'qui brillent au soleil.', '« Argent » est le nom d\'un métal : cette couleur reste invariable, même avec « des casques ».'),
    K('a7-spo-209', 2, T, 'Ma tante court avec des baskets', 'violet', 'violettes', 'très légères.', '« Violet » s\'accorde avec « des baskets », féminin pluriel : au féminin, il double le t, ici violettes.'),
    K('a7-spo-210', 2, T, 'Les skieurs de fond portent des bonnets', 'crème', 'crème', 'tricotés à la main.', '« Crème » vient d\'un nom : cette couleur reste invariable, même avec « des bonnets » au pluriel.'),

    // Palier 3 : saisie, couleurs composées, et rose, mauve, pourpre, fauve, écarlate qui s'accordent
    K('a7-spo-301', 3, T, 'Les gymnastes portent des justaucorps', 'rose', 'roses', 'et argentés.', '« Rose » vient d\'une fleur, mais il s\'accorde quand même : avec « des justaucorps », il prend un s.'),
    K('a7-spo-302', 3, T, 'Notre club joue avec des maillots', 'bleu clair', 'bleu clair', 'et des shorts blancs.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « des maillots ».'),
    K('a7-spo-303', 3, T, 'Les supporters agitent des drapeaux', 'vert foncé', 'vert foncé', 'et blancs.', '« Vert foncé » est fait de deux mots : il reste invariable, alors que « blancs », couleur simple, s\'accorde.'),
    K('a7-spo-304', 3, T, 'La skieuse a des gants', 'mauve', 'mauves', 'assortis à son bonnet.', '« Mauve » vient d\'une fleur, mais il fait partie des couleurs qui s\'accordent : avec « des gants », il prend un s.'),
    K('a7-spo-305', 3, T, 'Dans les tribunes, les enfants agitent des écharpes', 'rouge vif', 'rouge vif', '.', '« Rouge vif » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des écharpes ».'),
    K('a7-spo-306', 3, T, 'Les deux frères jumeaux du club de tennis ont les cheveux', 'châtain', 'châtains', '.', '« Châtain » est un adjectif de couleur, ce n\'est pas le nom du fruit (la châtaigne) : il s\'accorde, châtains.'),
    K('a7-spo-307', 3, T, 'Pour la fête du club, les gymnastes ont noué des rubans', 'orangé', 'orangés', 'dans leurs cheveux.', '« Orangé » n\'est pas le nom du fruit, c\'est un adjectif : il s\'accorde avec « des rubans », orangés.'),
    K('a7-spo-308', 3, T, 'Les sièges du nouveau gymnase sont', 'gris perle', 'gris perle', 'et très confortables.', '« Gris perle » est une couleur faite de deux mots : elle reste invariable, même avec « les sièges ».'),
    K('a7-spo-309', 3, T, 'Les maillots des cyclistes ont de fines rayures', 'pourpre', 'pourpres', '.', '« Pourpre » fait partie des couleurs qui s\'accordent : avec « de fines rayures », au pluriel, il prend un s.'),
    K('a7-spo-310', 3, T, 'Après le sprint, les joues des coureuses deviennent', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les joues », au pluriel, il prend un s.'),

    // Palier 4 : saisie, pièges (chef éloigné, deux noms, couleurs composées)
    K('a7-spo-401', 4, T, 'Les chaussettes du nouvel arbitre sont', 'noir', 'noires', 'comme ses chaussures.', 'Le chef est « les chaussettes », pas « l\'arbitre » : la couleur simple « noir » se met au féminin pluriel.'),
    K('a7-spo-402', 4, T, 'Les shorts des basketteuses sont', 'vert foncé', 'vert foncé', 'avec une bande blanche.', '« Vert foncé » est fait de deux mots : il ne s\'accorde ni avec « les shorts » ni avec « les basketteuses ».'),
    K('a7-spo-403', 4, T, 'Le maillot de bain et la serviette de Léo sont', 'bleu', 'bleus', '.', 'Un nom masculin et un nom féminin ensemble : la couleur simple « bleu » se met au masculin pluriel, bleus.'),
    K('a7-spo-404', 4, T, 'Les médailles du tournoi pendent à des rubans', 'émeraude', 'émeraude', 'et dorés.', '« Émeraude » est le nom d\'une pierre précieuse : elle ne s\'accorde pas, alors que « dorés » s\'accorde.'),
    K('a7-spo-405', 4, T, 'Les coureuses du relais portent des tenues', 'fauve', 'fauves', 'et noires.', '« Fauve » fait partie des couleurs qui s\'accordent : avec « des tenues », féminin pluriel, il prend un s.'),
    K('a7-spo-406', 4, T, 'Les tenues de nos gymnastes sont', 'rose bonbon', 'rose bonbon', '.', 'Seul, « rose » s\'accorde. Mais « rose bonbon » est une couleur faite de deux mots : elle reste invariable.'),
    K('a7-spo-407', 4, T, 'Les nouvelles lunettes de ski de mon père sont', 'ocre', 'ocre', '.', '« Ocre » est le nom d\'une terre colorée : cette couleur reste invariable, même avec « les lunettes ».'),
    K('a7-spo-408', 4, T, 'La jeune skieuse fixe la piste de ses grands yeux', 'noisette', 'noisette', 'pleins de courage.', '« Noisette » est le nom d\'un fruit : invariable. Rose, mauve, pourpre, fauve et écarlate font partie des rares exceptions.'),
    K('a7-spo-409', 4, T, 'Les vestes des moniteurs de ski sont', 'bleu marine', 'bleu marine', '.', '« Bleu marine » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les vestes ».'),
    K('a7-spo-410', 4, T, 'Après la course, les joues de mes sœurs semblent', 'rose', 'roses', 'de plaisir.', 'Après « semblent », la couleur parle de « les joues » : « rose » fait partie des couleurs qui s\'accordent.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-spo-101', 1, T, 'Notre équipe de basket a marqué', '80', 'quatre-vingts', 'points pendant le match.', '« Vingt » est multiplié par quatre et rien ne vient après lui : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatres-vingt']),
    N('a8-spo-102', 1, T, 'Cette année, le marathon de la ville a réuni', '300', 'trois cents', 'coureurs.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois cens', 'troi cents']),
    N('a8-spo-103', 1, T, 'Le plus long saut du concours mesure', '95', 'quatre-vingt-quinze', 'mètres.', '« Vingt » est suivi de « quinze » : il ne termine pas le nombre et ne prend donc pas de s.', ['quatre-vingts-quinze', 'quatres-vingt-quinze', 'quatre-vingt-quinzes']),
    N('a8-spo-104', 1, T, 'Le gymnase du collège compte', '200', 'deux cents', 'places assises.', '« Cent » est multiplié par deux et rien ne vient après lui : il prend un s, deux cents.', ['deux cent', 'deux cens', 'deux-cent']),
    N('a8-spo-105', 1, T, 'Le club de natation compte', '1 000', 'mille', 'adhérents.', 'On n\'écrit pas « un » devant « mille », et « mille » ne prend jamais de s : on écrit simplement « mille ».', ['un mille', 'milles', 'mile']),
    N('a8-spo-106', 1, T, 'La course cycliste du dimanche fait', '120', 'cent vingt', 'kilomètres.', 'Ni « cent » ni « vingt » ne sont multipliés ici : aucun des deux ne prend de s, cent vingt.', ['cents vingt', 'cent vingts', 'un cent vingt']),
    N('a8-spo-107', 1, T, 'Cet été, mon père a parcouru', '2 000', 'deux mille', 'kilomètres à vélo.', '« Mille » ne prend jamais de s, même multiplié par deux : on écrit « deux mille ».', ['deux milles', 'deux-milles', 'deux mile']),
    N('a8-spo-108', 1, T, 'Cette saison, la basketteuse a réussi', '81', 'quatre-vingt-un', 'paniers à trois points.', 'Pas de « et » dans quatre-vingt-un, et « vingt » est suivi de « un » : il ne prend pas de s.', ['quatre-vingts-un', 'quatre-vingt-et-un', 'quatres-vingt-un']),
    N('a8-spo-109', 1, T, 'Ce grand tournoi de tennis accueille', '128', 'cent vingt-huit', 'joueurs.', '« Cent » n\'est pas multiplié et « vingt » est suivi de « huit » : pas de s, et un trait d\'union dans vingt-huit.', ['cents vingt-huit', 'cent vingts-huit', 'cent vingt huit']),
    N('a8-spo-110', 1, T, 'La piste du vélodrome mesure', '250', 'deux cent cinquante', 'mètres.', '« Cent » est multiplié par deux, mais il est suivi de « cinquante » : il ne prend pas de s.', ['deux cents cinquante', 'deux cent cinquantes', 'deux cents cinquantes']),

    // Palier 2 : saisie
    N('a8-spo-201', 2, T, 'Le parcours de ski de fond fait', '20', 'vingt', 'kilomètres à travers la forêt.', '« Vingt » n\'est pas multiplié ici : il ne prend pas de s, on écrit simplement « vingt ».'),
    N('a8-spo-202', 2, T, 'Le club de football organise un tournoi pour', '400', 'quatre cents', 'enfants.', '« Cent » est multiplié par quatre et termine le nombre : il prend un s, quatre cents.'),
    N('a8-spo-203', 2, T, 'La finale de judo a attiré', '600', 'six cents', 'spectateurs.', '« Cent » est multiplié par six et rien ne vient après lui : il prend un s, six cents.'),
    N('a8-spo-204', 2, T, 'Au marathon, les coureurs parcourent un peu plus de', '42', 'quarante-deux', 'kilomètres.', 'Entre les nombres plus petits que cent, on met un trait d\'union : on écrit « quarante-deux ».'),
    N('a8-spo-205', 2, T, 'Dans cette montée, les cyclistes grimpent', '800', 'huit cents', 'mètres.', '« Cent » est multiplié par huit et termine le nombre : il prend un s, huit cents.'),
    N('a8-spo-206', 2, T, 'Depuis sa création, notre club a gagné', '85', 'quatre-vingt-cinq', 'médailles.', '« Vingt » est suivi de « cinq » : il ne termine pas le nombre, donc pas de s, quatre-vingt-cinq.'),
    N('a8-spo-207', 2, T, 'La grande salle de judo peut recevoir', '150', 'cent cinquante', 'judokas.', 'On n\'écrit pas « un » devant « cent », et « cent » n\'est pas multiplié : pas de s, cent cinquante.'),
    N('a8-spo-208', 2, T, 'Ce refuge d\'alpinistes se trouve à', '3 000', 'trois mille', 'mètres d\'altitude.', '« Mille » ne prend jamais de s, même quand il est multiplié par trois : on écrit « trois mille ».'),
    N('a8-spo-209', 2, T, 'Pour ce match, l\'équipe a parcouru', '500', 'cinq cents', 'kilomètres en car.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.'),
    N('a8-spo-210', 2, T, 'Les skieurs ont descendu une piste longue de', '2 500', 'deux mille cinq cents', 'mètres.', '« Mille » ne change jamais. « Cent », multiplié par cinq et à la fin du nombre, prend un s.'),

    // Palier 3 : saisie, nombres plus longs et dates
    N('a8-spo-301', 3, T, 'Le Stade de France peut accueillir environ', '80 000', 'quatre-vingt mille', 'spectateurs.', '« Vingt » est suivi de « mille » : il ne termine pas le nombre et ne prend pas de s. « Mille » ne change jamais.'),
    N('a8-spo-302', 3, T, 'Le Tour de France fait environ', '3 500', 'trois mille cinq cents', 'kilomètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par cinq et à la fin du nombre, prend un s.'),
    N('a8-spo-303', 3, T, 'Cette saison, notre gardienne a arrêté', '280', 'deux cent quatre-vingts', 'tirs.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre et à la fin, prend un s.'),
    N('a8-spo-304', 3, T, 'Les premiers Jeux olympiques modernes ont eu lieu en', '1896', 'mille huit cent quatre-vingt-seize', '.', '« Mille » ne change pas, « cent » et « vingt » sont suivis d\'un autre nombre : aucun s.', { variants: ['dix-huit cent quatre-vingt-seize', 'dix-huit-cent-quatre-vingt-seize'] }),
    N('a8-spo-305', 3, T, 'En quelques minutes, le téléphérique monte de', '580', 'cinq cent quatre-vingts', 'mètres.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre et à la fin, prend un s.'),
    N('a8-spo-306', 3, T, 'La grande course de ski a réuni', '201', 'deux cent un', 'skieurs.', '« Cent » est multiplié par deux, mais il est suivi de « un » : il ne prend pas de s, deux cent un.'),
    N('a8-spo-307', 3, T, 'Le sommet du mont Blanc culmine à plus de', '4 800', 'quatre mille huit cents', 'mètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par huit et à la fin du nombre, prend un s.'),
    N('a8-spo-308', 3, T, 'Pendant cette étape, le cycliste a pédalé', '180', 'cent quatre-vingts', 'kilomètres.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s. « Cent », seul, n\'en prend pas.'),
    N('a8-spo-309', 3, T, 'Cet été, la piscine municipale a accueilli', '1 200', 'mille deux cents', 'nageurs.', 'On n\'écrit pas « un » devant « mille ». « Cent », multiplié par deux et à la fin du nombre, prend un s.', { variants: ['douze cents', 'douze-cents'] }),
    N('a8-spo-310', 3, T, 'Le club de basket de mon village a été fondé en', '1920', 'mille neuf cent vingt', '.', '« Cent » est suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.', { variants: ['dix-neuf cent vingt', 'dix-neuf-cent-vingt'] }),

    // Palier 4 : saisie, pièges
    N('a8-spo-401', 4, T, 'Les Jeux olympiques de Paris ont eu lieu en', '2024', 'deux mille vingt-quatre', '.', '« Mille » ne prend jamais de s, et on met un trait d\'union dans « vingt-quatre », plus petit que cent.'),
    N('a8-spo-402', 4, T, 'Pour la finale, le stade a accueilli', '80 400', 'quatre-vingt mille quatre cents', 'spectateurs.', '« Vingt » est suivi de « mille » : pas de s. « Cent », multiplié par quatre et à la fin, prend un s.'),
    N('a8-spo-403', 4, T, 'Notre club de judo a ouvert ses portes en', '1980', 'mille neuf cent quatre-vingts', '.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre et à la fin, prend un s.', { variants: ['dix-neuf cent quatre-vingts', 'dix-neuf-cent-quatre-vingts'] }),
    N('a8-spo-404', 4, T, 'Au départ du trail, Lucas porte le dossard numéro', '200', 'deux cent', '.', 'Ici, le nombre indique un rang (le deux-centième dossard) : « cent » ne prend pas de s, même multiplié.'),
    N('a8-spo-405', 4, T, 'Les coureurs de ce trail montent jusqu\'à', '2 280', 'deux mille deux cent quatre-vingts', 'mètres d\'altitude.', '« Mille » ne change pas, « cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié et à la fin, prend un s.'),
    N('a8-spo-406', 4, T, 'Ce champion de tennis a brillé dans les années', '80', 'quatre-vingt', '.', 'Dans « les années quatre-vingt », le nombre désigne un rang, comme « la page quatre-vingt » : vingt ne prend pas de s.'),
    N('a8-spo-407', 4, T, 'Un semi-marathon fait un peu plus de', '21', 'vingt et un', 'kilomètres.', 'Dans « vingt et un », le petit mot « et » remplace le trait d\'union (depuis 1990, on peut aussi écrire vingt-et-un), et « vingt » ne prend pas de s.'),
    N('a8-spo-408', 4, T, 'Le jour de la grande course, la ville a accueilli', '300 000', 'trois cent mille', 'visiteurs.', '« Cent » est suivi de « mille » : il ne termine pas le nombre, donc pas de s. « Mille » ne change jamais.'),
    N('a8-spo-409', 4, T, 'Pendant les vacances, la patinoire a reçu', '4 080', 'quatre mille quatre-vingts', 'visiteurs.', '« Mille » ne prend jamais de s. « Vingt », multiplié par quatre et à la fin du nombre, prend un s.'),
    N('a8-spo-410', 4, T, 'En une saison, le club a réussi', '1 280', 'mille deux cent quatre-vingts', 'paniers.', 'Pas de « un » devant « mille ». « Cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié et à la fin, prend un s.', { variants: ['douze cent quatre-vingts', 'douze-cent-quatre-vingts'] })
  ]);
})();
