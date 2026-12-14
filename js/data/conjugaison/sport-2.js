/** Thème sport : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'sport';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes passés après avoir
    C('c5-spo-101', 1, T, 'Hier, au stade, nous avons', 'courir', 'couru', 'quatre tours de piste sans nous arrêter.', '« Hier » et l\'auxiliaire « avons » forment le passé composé. « Courir » a un participe passé en -u, avec un seul r : couru.', ['courru', 'courus', 'courir']),
    C('c5-spo-102', 1, T, 'Samedi dernier, notre équipe de football a', 'gagner', 'gagné', 'le tournoi de l\'école.', '« Samedi dernier » et l\'auxiliaire « a » : passé composé. Verbe en -er, remplace par « vendu » : le participe finit par -é.', ['gagner', 'gagnait', 'gagnez']),
    C('c5-spo-103', 1, T, 'Ce matin, l\'arbitre a', 'siffler', 'sifflé', 'le coup d\'envoi à neuf heures pile.', 'Après l\'auxiliaire « a », on écrit le participe passé. Pour un verbe en -er, il finit par -é : sifflé.', ['siffler', 'sifflait', 'sifflez']),
    C('c5-spo-104', 1, T, 'Hier soir, j\'ai', 'finir', 'fini', 'ma séance de natation par dix longueurs de dos.', 'Après « j\'ai », c\'est le participe passé. Au féminin on dit « finie » : rien ne s\'entend après le i, donc fini.', ['finis', 'finit', 'finir']),
    C('c5-spo-105', 1, T, 'Dimanche dernier, ma cousine a', 'remporter', 'remporté', 'une médaille d\'or au judo.', '« Dimanche dernier » et l\'auxiliaire « a » : passé composé. Le participe des verbes en -er finit par -é : remporté.', ['remporter', 'remportait', 'remportez']),
    C('c5-spo-106', 1, T, 'L\'hiver dernier, vous avez', 'choisir', 'choisi', 'le stage de ski de fond dans les Vosges.', 'Après « vous avez », il faut le participe passé. Au féminin, « choisie » : rien ne s\'entend après le i, donc choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-spo-107', 1, T, 'Ce matin, tu as', 'mettre', 'mis', 'ton casque avant de monter sur ton vélo.', 'Après « tu as », c\'est le participe passé. Au féminin on dit « mise » : on entend le s, donc on écrit mis.', ['mit', 'mi', 'mettre']),
    C('c5-spo-108', 1, T, 'Hier, les joueurs ont', 'lancer', 'lancé', 'le ballon vers le panier.', '« Hier » et l\'auxiliaire « ont » : passé composé. Verbe en -er : le participe finit par -é, sans cédille devant é.', ['lancer', 'lançaient', 'lancez']),
    C('c5-spo-109', 1, T, 'Mercredi dernier, l\'entraîneur a', 'ouvrir', 'ouvert', 'la nouvelle salle d\'escalade du club.', 'Après l\'auxiliaire « a », c\'est le participe passé. « Ouvrir » a un participe irrégulier en -ert : ouvert.', ['ouvri', 'ouvrit', 'ouvrir']),
    C('c5-spo-110', 1, T, 'À la mi-temps du match d\'hier, tu as', 'boire', 'bu', 'une grande gourde d\'eau fraîche.', '« Le match d\'hier » et « tu as » : passé composé. « Boire » a un participe passé très court en -u : bu.', ['bus', 'but', 'boire']),

    // Palier 2 : saisie, participes en -is, -it, -u, -int après avoir
    C('c5-spo-201', 2, T, 'Hier, Phileas Fogg a', 'prendre', 'pris', 'le départ de son tour du monde.', '« Hier » et « a » : passé composé. Au féminin on dit « prise » : on entend le s, donc le participe est pris.'),
    C('c5-spo-202', 2, T, 'L\'année dernière, j\'ai', 'apprendre', 'appris', 'l\'escrime au club, comme d\'Artagnan.', '« L\'année dernière » et « j\'ai » : passé composé. Comme « prendre », le participe finit par -is : appris (apprise).'),
    C('c5-spo-203', 2, T, 'Samedi, après le match, nous avons', 'dire', 'dit', 'merci à l\'arbitre et à nos adversaires.', 'Après « nous avons », il faut le participe passé. Au féminin on dit « dite » : on entend le t, donc dit.'),
    C('c5-spo-204', 2, T, 'Hier, les nageuses ont', 'battre', 'battu', 'le record du club au relais.', '« Hier » et l\'auxiliaire « ont » : passé composé. « Battre » a un participe passé en -u : battu.'),
    C('c5-spo-205', 2, T, 'Ce matin, vous avez', 'voir', 'vu', 'les skieurs s\'élancer sur la piste noire.', '« Ce matin » et « vous avez » : passé composé. « Voir » a un participe passé très court en -u : vu.'),
    C('c5-spo-206', 2, T, 'Au dernier entraînement, l\'entraîneuse a', 'écrire', 'écrit', 'le programme de la semaine au tableau.', 'Après « a », c\'est le participe passé. Au féminin on dit « écrite » : on entend le t, donc on écrit écrit.'),
    C('c5-spo-207', 2, T, 'Dimanche dernier, tu as', 'réussir', 'réussi', 'ta première descente sur la piste bleue.', '« Dimanche dernier » et « tu as » : passé composé. Comme « finir », le participe finit par -i : réussi.'),
    C('c5-spo-208', 2, T, 'Hier, ma sœur a', 'tenir', 'tenu', 'le ballon de basket en équilibre sur un doigt.', '« Hier » et l\'auxiliaire « a » : passé composé. « Tenir » a un participe passé en -u : tenu.'),
    C('c5-spo-209', 2, T, 'La semaine dernière, nous avons', 'peindre', 'peint', 'les lignes du nouveau terrain de basket.', 'Après « nous avons », le participe passé. Au féminin on dit « peinte » : on entend le t, donc peint, en -int.'),
    C('c5-spo-210', 2, T, 'Hier, les judokas ont', 'attendre', 'attendu', 'leur tour en silence au bord du tapis.', '« Hier » et l\'auxiliaire « ont » : passé composé. Les verbes en -dre comme « attendre » font -u : attendu.'),

    // Palier 3 : saisie, être avec les verbes de mouvement, participes irréguliers
    C('c5-spo-301', 3, T, 'Hier, Léa est', 'partir', 'partie', 'tôt pour sa course de vélo en montagne.', '« Partir » se conjugue avec être : le participe s\'accorde avec le sujet. « Léa » est au féminin, donc partie.'),
    C('c5-spo-302', 3, T, 'Samedi dernier, les nageurs sont', 'arriver', 'arrivés', 'à la piscine en avance pour s\'échauffer.', 'Avec être, le participe s\'accorde avec le sujet : « les nageurs » est masculin pluriel, donc arrivés.'),
    C('c5-spo-303', 3, T, 'Hier, notre équipe a', 'recevoir', 'reçu', 'la coupe des mains du maire.', '« Hier » et « a » : passé composé. « Recevoir » fait reçu, en -u, avec une cédille pour garder le son [s].'),
    C('c5-spo-304', 3, T, 'L\'hiver dernier, j\'ai', 'découvrir', 'découvert', 'le ski de fond dans le Jura.', '« L\'hiver dernier » et « j\'ai » : passé composé. Comme « ouvrir », « découvrir » a un participe en -ert : découvert.'),
    C('c5-spo-305', 3, T, 'Hier, les bénévoles ont', 'construire', 'construit', 'un podium en bois pour la remise des médailles.', 'Après « ont », le participe passé. Au féminin on dit « construite » : on entend le t, donc construit.'),
    C('c5-spo-306', 3, T, 'Hier soir, après trois heures de piste, les skieuses du club sont', 'descendre', 'descendues', 'au chalet en chantant.', 'Sans complément direct, « descendre » se conjugue avec être : on accorde avec le sujet, loin du verbe. « Les skieuses » : féminin pluriel, descendues.'),
    C('c5-spo-307', 3, T, 'Hier après-midi, mes amies sont', 'aller', 'allées', 'au mur d\'escalade du gymnase.', '« Aller » se conjugue avec être : on accorde avec le sujet. « Mes amies » est féminin pluriel : allées.'),
    C('c5-spo-308', 3, T, 'Le mois dernier, mon cousin a', 'rejoindre', 'rejoint', 'l\'équipe de basket de son collège.', 'Après « a », le participe passé. Au féminin on dit « rejointe » : on entend le t, donc rejoint, en -int.'),
    C('c5-spo-309', 3, T, 'Hier, nous avons', 'offrir', 'offert', 'un bouquet à notre professeure de natation.', '« Hier » et « nous avons » : passé composé. « Offrir » a un participe irrégulier en -ert : offert.'),
    C('c5-spo-310', 3, T, 'Ce soir-là, Hugo est', 'revenir', 'revenu', 'de la compétition avec deux médailles.', '« Revenir » se conjugue avec être : on accorde avec « Hugo », masculin singulier, donc revenu, sans e ni s.'),

    // Palier 4 : saisie, pièges
    C('c5-spo-401', 4, T, 'Hier matin, les skieuses sont', 'monter', 'montées', 'au sommet en télésiège.', 'Ici « monter » n\'a pas de complément direct : il prend être et s\'accorde. « Les skieuses » : féminin pluriel, montées.'),
    C('c5-spo-402', 4, T, 'L\'été dernier, après cinq heures de marche, les deux alpinistes ont', 'atteindre', 'atteint', 'le sommet du mont Blanc.', 'Piège : le sujet est au pluriel, mais avec l\'auxiliaire avoir, le participe ne s\'accorde pas avec le sujet : atteint, sans s.'),
    C('c5-spo-403', 4, T, 'Ce matin, les skieuses ont', 'monter', 'monté', 'leurs skis jusqu\'au chalet.', 'Piège : ici « monter » a un complément direct (leurs skis). Il prend avoir, et le participe ne s\'accorde pas avec le sujet : monté.'),
    C('c5-spo-404', 4, T, 'Pendant le trail d\'hier, Chloé et ses amies ont', 'parcourir', 'parcouru', 'vingt kilomètres dans la forêt.', 'Avec avoir, pas d\'accord avec le sujet, même féminin pluriel. Comme « courir », un seul r et la fin en -u : parcouru.'),
    C('c5-spo-405', 4, T, 'Ce matin, Inès et Manon sont', 'venir', 'venues', 'encourager leur frère au tournoi de judo.', '« Venir » se conjugue avec être : on accorde avec « Inès et Manon », féminin pluriel, donc venues.'),
    C('c5-spo-406', 4, T, 'Hier, la victoire de nos basketteuses, obtenue à la dernière seconde, a', 'permettre', 'permis', 'à l\'équipe de jouer la finale régionale.', 'Le sujet « la victoire » est féminin, mais avec avoir le participe ne s\'accorde pas avec lui : permis, et non « permise ».'),
    C('c5-spo-407', 4, T, 'Hier, Lucas et ses trois sœurs sont', 'partir', 'partis', 'tôt pour le cross du collège.', 'Avec être, on accorde avec tout le sujet : un garçon et des filles, le masculin pluriel l\'emporte, donc partis.'),
    C('c5-spo-408', 4, T, 'Dimanche dernier, après la course, les cyclistes ont', 'rire', 'ri', 'en voyant leurs maillots couverts de boue.', '« Dimanche dernier » et « ont » : passé composé. « Rire » a un participe en -i, sans lettre muette : ri.'),
    C('c5-spo-409', 4, T, 'Hier soir, nos joueuses de basket sont', 'rentrer', 'rentrées', 'très fières de leur victoire.', 'Sans complément direct, « rentrer » prend être et s\'accorde : « nos joueuses », féminin pluriel, donc rentrées.'),
    C('c5-spo-410', 4, T, 'Hier soir, au bord du bassin, sont', 'arriver', 'arrivées', 'les nageuses de l\'équipe de France.', 'Le sujet est placé après le verbe : qui est arrivé ? « Les nageuses ». Avec être, on accorde : féminin pluriel, arrivées.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er après « si + imparfait » ou « à ta place »
    D('c6-spo-101', 1, T, 'Si j\'avais un vélo de course, je', 'rouler', 'roulerais', 'sur les routes de montagne.', '« Si j\'avais » est à l\'imparfait : le second verbe est au conditionnel. Avec « je », la terminaison est -rais.', ['roulerai', 'roule', 'roulerait']),
    D('c6-spo-102', 1, T, 'Si nous gagnions ce match, nous', 'danser', 'danserions', 'de joie sur le terrain.', '« Si nous gagnions » est à l\'imparfait : conditionnel. Avec « nous », la terminaison est -rions.', ['danserons', 'dansons', 'danseriez']),
    D('c6-spo-103', 1, T, 'À ta place, je', 'porter', 'porterais', 'un casque pour faire du vélo.', '« À ta place » imagine une situation : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['porterai', 'portais', 'porterait']),
    D('c6-spo-104', 1, T, 'Si tu t\'entraînais chaque jour, tu', 'nager', 'nagerais', 'beaucoup plus vite.', '« Si tu t\'entraînais » est à l\'imparfait : le second verbe va au conditionnel. Avec « tu », c\'est -rais.', ['nageras', 'nages', 'nagerait']),
    D('c6-spo-105', 1, T, 'Si l\'arbitre voyait cette faute, il', 'siffler', 'sifflerait', 'un coup franc.', '« Si l\'arbitre voyait » est à l\'imparfait : conditionnel. Avec « il », la terminaison est -rait.', ['sifflera', 'siffle', 'siffleraient']),
    D('c6-spo-106', 1, T, 'Si vous aviez des skis, vous', 'glisser', 'glisseriez', 'avec nous sur la piste bleue.', '« Si vous aviez » est à l\'imparfait : le second verbe est au conditionnel. Avec « vous », c\'est -riez.', ['glisserez', 'glissez', 'glisserions']),
    D('c6-spo-107', 1, T, 'Si les joueurs écoutaient mieux l\'entraîneur, ils', 'marquer', 'marqueraient', 'plus de paniers.', '« Si les joueurs écoutaient » est à l\'imparfait : conditionnel. Avec « ils », la terminaison est -raient.', ['marqueront', 'marquent', 'marquerait']),
    D('c6-spo-108', 1, T, 'Si mon équipe remportait la coupe, je', 'sauter', 'sauterais', 'de joie toute la soirée.', '« Si mon équipe remportait » est à l\'imparfait : conditionnel. Avec « je », on écrit -rais, avec un s.', ['sauterai', 'saute', 'sauterait']),
    D('c6-spo-109', 1, T, 'Si nous avions une piscine à l\'école, nous', 'plonger', 'plongerions', 'tous les jours.', '« Si nous avions » est à l\'imparfait : le second verbe est au conditionnel. Avec « nous », c\'est -rions.', ['plongerons', 'plongeons', 'plongeriez']),
    D('c6-spo-110', 1, T, 'Si elle avait plus de temps, Clara', 'grimper', 'grimperait', 'au mur d\'escalade chaque soir.', '« Si elle avait » est à l\'imparfait : conditionnel. « Clara », c\'est « elle » : la terminaison est -rait.', ['grimpera', 'grimpe', 'grimperais']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes réguliers
    D('c6-spo-201', 2, T, 'Si tu courais plus souvent, tu', 'finir', 'finirais', 'la course parmi les premiers.', '« Si tu courais » est à l\'imparfait : conditionnel. On garde l\'infinitif « finir » et on ajoute -ais : finirais.'),
    D('c6-spo-202', 2, T, 'Si nous avions le choix, nous', 'prendre', 'prendrions', 'le maillot rouge pour la finale.', '« Si nous avions » : conditionnel. On enlève le e de « prendre » et on ajoute -ions : prendrions.'),
    D('c6-spo-203', 2, T, 'À votre place, je', 'choisir', 'choisirais', 'la natation : c\'est excellent pour le dos.', '« À votre place » imagine une situation : conditionnel. Infinitif « choisir » + -ais avec « je » : choisirais.'),
    D('c6-spo-204', 2, T, 'Si le ski de fond l\'intéressait, Paul', 'partir', 'partirait', 'en stage cet hiver.', '« Si le ski de fond l\'intéressait » est à l\'imparfait : conditionnel. Infinitif « partir » + -ait avec « il » : partirait.'),
    D('c6-spo-205', 2, T, 'Si vous lisiez ce livre sur le judo, vous', 'apprendre', 'apprendriez', 'le nom de chaque prise.', '« Si vous lisiez » est à l\'imparfait : conditionnel. On enlève le e de « apprendre » et on ajoute -iez.'),
    D('c6-spo-206', 2, T, 'Si tu posais ta question à l\'arbitre, il te', 'répondre', 'répondrait', 'avec plaisir.', '« Si tu posais » est à l\'imparfait : conditionnel. On enlève le e de « répondre » et on ajoute -ait : répondrait.'),
    D('c6-spo-207', 2, T, 'Si j\'avais un bon vélo, je', 'descendre', 'descendrais', 'la route du col en douceur.', '« Si j\'avais » est à l\'imparfait : conditionnel. On enlève le e de « descendre » et on ajoute -ais.'),
    D('c6-spo-208', 2, T, 'Si les nageurs dormaient davantage, ils', 'réussir', 'réussiraient', 'mieux leurs courses.', '« Si les nageurs dormaient » est à l\'imparfait : conditionnel. Infinitif « réussir » + -aient avec « ils ».'),
    D('c6-spo-209', 2, T, 'Si tu tendais le bras plus loin, tu', 'saisir', 'saisirais', 'la prise suivante du mur d\'escalade.', '« Si tu tendais » est à l\'imparfait : conditionnel. Infinitif « saisir » + -ais avec « tu » : saisirais.'),
    D('c6-spo-210', 2, T, 'Si notre équipe gagnait encore, elle', 'rejoindre', 'rejoindrait', 'les meilleures équipes du pays.', '« Si notre équipe gagnait » : conditionnel. On enlève le e de « rejoindre » et on ajoute -ait : rejoindrait.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-spo-301', 3, T, 'Si tu t\'entraînais avec nous, tu', 'être', 'serais', 'le plus rapide du club.', '« Si tu t\'entraînais » est à l\'imparfait : conditionnel. « Être » change de radical : tu serais, en -ais.'),
    D('c6-spo-302', 3, T, 'Si nous gagnions la finale, nous', 'avoir', 'aurions', 'une belle médaille autour du cou.', '« Si nous gagnions » est à l\'imparfait : conditionnel. « Avoir » a le radical aur- : nous aurions.'),
    D('c6-spo-303', 3, T, 'Si la neige tombait cette nuit, nous', 'aller', 'irions', 'skier dès demain matin.', '« Si la neige tombait » est à l\'imparfait : conditionnel. « Aller » a le radical ir- : nous irions.'),
    D('c6-spo-304', 3, T, 'À ta place, je', 'faire', 'ferais', 'des étirements après chaque course.', '« À ta place » imagine une situation : conditionnel. « Faire » a le radical fer- : je ferais, avec un s.'),
    D('c6-spo-305', 3, T, 'Si tu le lui demandais, l\'entraîneur', 'venir', 'viendrait', 'voir ton match samedi.', '« Si tu le lui demandais » est à l\'imparfait : conditionnel. « Venir » a le radical viendr- : il viendrait.'),
    D('c6-spo-306', 3, T, 'Si vous montiez en haut des tribunes, vous', 'voir', 'verriez', 'tout le terrain de football.', '« Si vous montiez » est à l\'imparfait : conditionnel. « Voir » a le radical verr-, avec deux r : vous verriez.'),
    D('c6-spo-307', 3, T, 'Si j\'avais des palmes, je', 'pouvoir', 'pourrais', 'nager encore plus vite.', '« Si j\'avais » est à l\'imparfait : conditionnel. « Pouvoir » a le radical pourr-, avec deux r : je pourrais.'),
    D('c6-spo-308', 3, T, 'Si vous essayiez l\'escalade, vous', 'savoir', 'sauriez', 'bientôt grimper comme des chats.', '« Si vous essayiez » est à l\'imparfait : conditionnel. « Savoir » a le radical saur- : vous sauriez.'),
    D('c6-spo-309', 3, T, 'Si le terrain était plus long, les joueurs', 'courir', 'courraient', 'encore davantage.', '« Si le terrain était » : conditionnel. « Courir » prend deux r, un pour le radical, un pour le conditionnel : courraient.'),
    D('c6-spo-310', 3, T, 'Si nous gagnions le tournoi, le club nous', 'envoyer', 'enverrait', 'au championnat régional.', '« Si nous gagnions » est à l\'imparfait : conditionnel. « Envoyer » a le radical enverr- : il enverrait.'),

    // Palier 4 : saisie, je -rai (futur) ou je -rais (conditionnel)
    D('c6-spo-401', 4, T, 'Demain, quand tu nageras ton premier cinquante mètres, je', 'être', 'serai', 'au bord du bassin.', '« Quand tu nageras » est au futur : c\'est certain, donc futur aussi. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-spo-402', 4, T, 'Si j\'avais plus de souffle, je', 'courir', 'courrais', 'le marathon avec mon père.', '« Si j\'avais » : conditionnel, donc -rais avec un s. « Courir » prend deux r : je courrais.'),
    D('c6-spo-403', 4, T, 'Quand tu viendras au club, je te', 'montrer', 'montrerai', 'ma nouvelle prise de judo.', '« Quand tu viendras » est au futur : l\'action est sûre, c\'est le futur. Avec « je », -rai, sans s.'),
    D('c6-spo-404', 4, T, 'Si, un jour, je savais skier aussi bien que toi, je', 'dévaler', 'dévalerais', 'la piste noire sans trembler.', '« Si je savais » est à l\'imparfait, même loin du verbe : c\'est une condition, donc conditionnel. Avec « je », -rais avec un s.'),
    D('c6-spo-405', 4, T, 'Quand je serai grand, je', 'participer', 'participerai', 'au Tour de France à vélo.', '« Quand je serai grand » est au futur : le second verbe aussi. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-spo-406', 4, T, 'Je', 'donner', 'donnerais', 'un carton jaune à ce joueur si j\'étais l\'arbitre du match.', 'La condition « si j\'étais » arrive après le verbe : il faut lire toute la phrase. C\'est le conditionnel : -rais avec un s.'),
    D('c6-spo-407', 4, T, 'Quand la piscine rouvrira, l\'été prochain, je m\'', 'inscrire', 'inscrirai', 'au cours de plongeon.', '« Quand la piscine rouvrira » est au futur : c\'est prévu, donc futur. Avec « je », la terminaison est -rai, sans s.'),
    D('c6-spo-408', 4, T, 'Hier, j\'ai promis à mon entraîneur que je', 'venir', 'viendrais', 'à chaque séance de natation.', '« J\'ai promis » est au passé : un futur vu depuis le passé s\'écrit au conditionnel. Avec « je », -rais avec un s : viendrais.'),
    D('c6-spo-409', 4, T, 'Samedi prochain, quand l\'arbitre sifflera le début du match, je', 'tirer', 'tirerai', 'le premier penalty.', '« Quand l\'arbitre sifflera » est au futur : le second verbe aussi. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-spo-410', 4, T, 'Au cas où la piscine fermerait cet été, je', 'nager', 'nagerais', 'au lac avec mon club.', '« Au cas où » imagine une situation incertaine : on emploie le conditionnel. Avec « je », la terminaison est -rais, avec un s.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-spo-101', 1, T, '', 'passer', 'Passe', 'le ballon à ton coéquipier, Hugo !', 'On parle à Hugo (« ton coéquipier ») : impératif avec « tu ». Les verbes en -er n\'ont pas de s : passe.', ['Passes', 'Passez', 'Passer']),
    O('c7-spo-102', 1, T, '', 'enfiler', 'Enfilez', 'vos bonnets de bain avant d\'entrer dans l\'eau, les enfants.', 'On parle aux enfants (« vos bonnets ») : impératif avec « vous ». La terminaison est -ez : enfilez.', ['Enfile', 'Enfiler', 'Enfilé']),
    O('c7-spo-103', 1, T, '', 'chausser', 'Chaussons', 'vite nos skis : la piste nous attend !', '« Nos skis » et « nous attend » : on se donne un ordre à nous-mêmes. Impératif avec « nous » : -ons.', ['Chaussont', 'Chausser', 'Chaussez']),
    O('c7-spo-104', 1, T, '', 'écouter', 'Écoute', 'bien ton entraîneur, Malik : il a de bons conseils.', 'On parle à Malik (« ton entraîneur ») : impératif avec « tu ». Verbe en -er, donc pas de s : écoute.', ['Écoutes', 'Écoutez', 'Écouter']),
    O('c7-spo-105', 1, T, '', 'attacher', 'Attachez', 'vos casques avant de monter sur vos vélos, les amis.', 'On parle aux amis (« vos casques ») : impératif avec « vous ». La terminaison est -ez : attachez.', ['Attache', 'Attaché', 'Attacher']),
    O('c7-spo-106', 1, T, '', 'remercier', 'Remercions', 'l\'arbitre et nos adversaires à la fin du match.', '« Nos adversaires » : l\'ordre s\'adresse à nous. Impératif avec « nous » : on ajoute -ons à « remerci- ».', ['Remercie', 'Remerciont', 'Remercier']),
    O('c7-spo-107', 1, T, '', 'lancer', 'Lance', 'le ballon plus haut, Zoé, et vise le panier !', 'On parle à Zoé : impératif avec « tu ». Les verbes en -er n\'ont pas de s à l\'impératif : lance.', ['Lances', 'Lancez', 'Lancer']),
    O('c7-spo-108', 1, T, '', 'respirer', 'Respirez', 'calmement entre deux longueurs : vous irez plus loin.', '« Vous irez » montre qu\'on parle à « vous » : impératif en -ez, respirez.', ['Respire', 'Respirer', 'Respiré']),
    O('c7-spo-109', 1, T, '', 'encourager', 'Encourageons', 'notre équipe de basket en chantant très fort !', '« Notre équipe » : l\'ordre s\'adresse à nous. Impératif en -ons, avec le e après le g pour le son [ʒ].', ['Encourageont', 'Encouragons', 'Encourager']),
    O('c7-spo-110', 1, T, '', 'garder', 'Garde', 'ton équilibre sur ton vélo, Emma : tu y es presque !', 'On parle à Emma (« ton vélo ») : impératif avec « tu ». Verbe en -er : pas de s, garde.', ['Gardes', 'Gardez', 'Garder']),

    // Palier 2 : saisie, autres verbes (avec s) et toutes les personnes
    O('c7-spo-201', 2, T, '', 'finir', 'Finis', 'ton échauffement, Lucas, puis rejoins les autres.', 'On parle à Lucas : impératif avec « tu ». « Finir » n\'est pas un verbe en -er, il garde son s : finis.'),
    O('c7-spo-202', 2, T, '', 'prendre', 'Prends', 'ta gourde, Inès : la course va être longue.', 'On parle à Inès (« ta gourde ») : impératif avec « tu ». « Prendre » garde son s : prends.'),
    O('c7-spo-203', 2, T, '', 'courir', 'Cours', 'vers le but, Théo, le ballon arrive !', 'On parle à Théo : impératif avec « tu ». « Courir » n\'est pas en -er, il garde le s : cours.'),
    O('c7-spo-204', 2, T, '', 'choisir', 'Choisissez', 'vos équipes, les enfants, et le match commencera.', 'On parle aux enfants (« vos équipes ») : impératif avec « vous ». « Choisir » fait comme « finir » : -issez.'),
    O('c7-spo-205', 2, T, '', 'mettre', 'Mettons', 'nos kimonos : le cours de judo commence dans cinq minutes !', '« Nos kimonos » : l\'ordre s\'adresse à nous. Impératif avec « nous », terminaison -ons : mettons.'),
    O('c7-spo-206', 2, T, '', 'descendre', 'Descends', 'doucement le long de la corde, Sarah.', 'On parle à Sarah : impératif avec « tu ». « Descendre » n\'est pas en -er, il garde son s : descends.'),
    O('c7-spo-207', 2, T, '', 'partir', 'Partez', 'au coup de sifflet, les coureurs, et bonne chance à vous !', 'On parle aux coureurs (« à vous ») : impératif avec « vous », terminaison -ez : partez.'),
    O('c7-spo-208', 2, T, '', 'boire', 'Bois', 'un peu d\'eau à la mi-temps, Maël : tu as beaucoup couru.', 'On parle à Maël : impératif avec « tu ». « Boire » n\'est pas en -er, il garde le s : bois.'),
    O('c7-spo-209', 2, T, '', 'réfléchir', 'Réfléchissons', 'ensemble à notre tactique avant la deuxième mi-temps.', '« Notre tactique » : l\'ordre s\'adresse à nous. « Réfléchir » fait comme « finir » : -issons.'),
    O('c7-spo-210', 2, T, '', 'tenir', 'Tenez', 'fermement vos bâtons dans la descente, les skieurs.', 'On parle aux skieurs (« vos bâtons ») : impératif avec « vous », terminaison -ez : tenez.'),

    // Palier 3 : saisie, être, avoir, aller, savoir et les verbes en -frir
    O('c7-spo-301', 3, T, '', 'être', 'Sois', 'patient, Adam : tu feras bientôt ta première descente à ski.', 'On parle à Adam : impératif avec « tu ». « Être » est irrégulier : sois, soyons, soyez.'),
    O('c7-spo-302', 3, T, '', 'avoir', 'Ayez', 'confiance en vous, les filles : vous êtes prêtes pour la finale !', 'On parle aux filles (« vous êtes ») : impératif avec « vous ». « Avoir » est irrégulier : ayez, sans i.'),
    O('c7-spo-303', 3, T, '', 'rejoindre', 'Rejoignons', 'vite le gymnase : notre match de basket commence bientôt.', '« Notre match » : l\'ordre s\'adresse à nous. « Rejoindre » fait rejoignons avec « nous » : -gn- puis -ons.'),
    O('c7-spo-304', 3, T, '', 'faire', 'Faites', 'dix longueurs de bassin, puis vous pourrez jouer.', '« Vous pourrez » : on parle à « vous ». « Faire » est irrégulier : vous faites, donc faites.'),
    O('c7-spo-305', 3, T, '', 'être', 'Soyons', 'fiers de notre équipe : elle a tout donné !', '« Notre équipe » : l\'ordre s\'adresse à nous. « Être » fait soyons avec « nous », avec un y.'),
    O('c7-spo-306', 3, T, '', 'aller', 'Va', 'chercher les ballons dans le local, Samir, s\'il te plaît.', 'On parle à Samir (« s\'il te plaît ») : impératif avec « tu ». « Aller » s\'écrit comme un verbe en -er : va, sans s.'),
    O('c7-spo-307', 3, T, '', 'ouvrir', 'Ouvre', 'bien les yeux pendant la descente, Léo : la piste est pleine de bosses.', 'On parle à Léo : impératif avec « tu ». « Ouvrir » se conjugue comme un verbe en -er (tu ouvres) : pas de s, ouvre.'),
    O('c7-spo-308', 3, T, '', 'avoir', 'Aie', 'le courage de demander conseil à ton entraîneur, Jade.', 'On parle à Jade (« ton entraîneur ») : impératif avec « tu ». « Avoir » est irrégulier : aie, sans s.'),
    O('c7-spo-309', 3, T, '', 'savoir', 'Sachez', 'que la piscine ferme à dix-neuf heures, chers nageurs.', 'On parle aux nageurs : impératif avec « vous ». « Savoir » est irrégulier : sache, sachons, sachez.'),
    O('c7-spo-310', 3, T, '', 'offrir', 'Offre', 'ce bouquet à la gagnante, Lou : elle le mérite.', 'On parle à Lou : impératif avec « tu ». « Offrir » se conjugue comme un verbe en -er (tu offres) : pas de s, offre.'),

    // Palier 4 : saisie, pièges (vas-y, manges-en, -yer, -ueillir, veuillez, dites)
    O('c7-spo-401', 4, T, '', 'aller', 'Vas', '-y, Nora : tu peux grimper jusqu\'en haut du mur !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-spo-402', 4, T, 'À la mi-temps, voici des oranges :', 'manger', 'manges', '-en une, Tom, ça donne de l\'énergie !', 'Devant « en », un verbe en -er prend un s pour la liaison : manges-en. Sans « en », on écrit « mange ».'),
    O('c7-spo-403', 4, T, '', 'accueillir', 'Accueille', 'le nouveau joueur avec le sourire, Paul.', 'On parle à Paul : impératif avec « tu ». « Accueillir » se conjugue comme un verbe en -er (tu accueilles) : accueille.'),
    O('c7-spo-404', 4, T, 'Ton vélo est prêt :', 'monter', 'montes', '-y et rejoins-nous sur la piste cyclable !', 'Devant « y », un verbe en -er prend un s pour la liaison : montes-y. Sans « y », on écrit « monte ».'),
    O('c7-spo-405', 4, T, '', 'vouloir', 'Veuillez', 'vous installer dans les tribunes : le match va commencer.', 'Pour une demande polie à « vous », « vouloir » a un impératif très particulier : veuillez.'),
    O('c7-spo-406', 4, T, 'Ces barres de céréales sont pour l\'équipe :', 'prendre', 'prends', '-en deux, Lina, avant la course.', 'On parle à Lina : impératif avec « tu ». « Prendre » garde toujours son s, devant « en » aussi : prends-en.'),
    O('c7-spo-407', 4, T, '', 'envoyer', 'Envoie', 'le ballon vers l\'aile gauche, Nathan !', 'On parle à Nathan : impératif avec « tu ». « Envoyer » est un verbe en -er : envoie, avec un i et sans s.'),
    O('c7-spo-408', 4, T, 'Tu as aimé ce tournoi de basket ? Alors', 'parler', 'parles', '-en à tes amis du club !', 'Devant « en », un verbe en -er prend un s pour la liaison : parles-en. Sans « en », on écrit « parle ».'),
    O('c7-spo-409', 4, T, '', 'asseoir', 'Assieds', '-toi sur le banc, Ethan, et reprends ton souffle.', 'On parle à Ethan : impératif avec « tu ». « S\'asseoir » est irrégulier : assieds-toi (on admet aussi assois-toi).', { variants: ['Assois'] }),
    O('c7-spo-410', 4, T, '', 'dire', 'Dites', 'bravo à vos adversaires après chaque match, les joueurs.', 'On parle aux joueurs (« vos adversaires ») : impératif avec « vous ». « Dire » est irrégulier : dites, comme « vous dites ».')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er au passé simple
    S('c8-spo-101', 1, T, 'Soudain, le gardien', 'plonger', 'plongea', 'et arrêta le ballon.', '« Soudain » et « arrêta » : action brève et terminée, passé simple. Avec « il », on garde le e après le g : plongea.', ['plongeat', 'plongeait', 'plongèrent']),
    S('c8-spo-102', 1, T, 'Tout à coup, les supporters', 'crier', 'crièrent', 'de joie et se levèrent.', '« Tout à coup » et « se levèrent » : passé simple. Avec « ils », les verbes en -er font -èrent, avec un accent grave.', ['crierent', 'criaient', 'cria']),
    S('c8-spo-103', 1, T, 'Ce jour-là, la nageuse', 'gagner', 'gagna', 'sa première médaille d\'or et monta sur le podium.', '« Ce jour-là » et « monta » : passé simple. Avec « elle », un verbe en -er finit par -a, sans t : gagna.', ['gagnat', 'gagnait', 'gagnèrent']),
    S('c8-spo-104', 1, T, 'Alors l\'arbitre', 'lever', 'leva', 'le bras et indiqua un corner.', '« Alors » et « indiqua » : action terminée, passé simple. Avec « il », un verbe en -er finit par -a : leva.', ['levat', 'levait', 'levèrent']),
    S('c8-spo-105', 1, T, 'Soudain, le skieur', 'accélérer', 'accéléra', 'et passa la ligne en tête.', '« Soudain » et « passa » : passé simple. Avec « il », un verbe en -er finit par -a, sans t : accéléra.', ['accélérat', 'accélérait', 'accélérèrent']),
    S('c8-spo-106', 1, T, 'Ce jour-là, les cyclistes', 'grimper', 'grimpèrent', 'le col du Tourmalet, puis redescendirent vers la vallée.', '« Redescendirent » est au passé simple, ce verbe aussi. Avec « ils », un verbe en -er fait -èrent : grimpèrent.', ['grimperent', 'grimpaient', 'grimpa']),
    S('c8-spo-107', 1, T, 'Ce jour-là, je', 'marquer', 'marquai', 'mon premier panier à trois points, et toute l\'équipe me félicita.', '« Félicita » est au passé simple, ce verbe aussi. Avec « je », un verbe en -er fait -ai, sans s : marquai.', ['marquais', 'marqua', 'marquas']),
    S('c8-spo-108', 1, T, 'Alors nous', 'entrer', 'entrâmes', 'sur le terrain sous les applaudissements.', '« Alors » marque une action terminée : passé simple. Avec « nous », un verbe en -er fait -âmes, avec un accent circonflexe.', ['entrames', 'entrâtes', 'entrèrent']),
    S('c8-spo-109', 1, T, 'Soudain, la grimpeuse', 'attraper', 'attrapa', 'la dernière prise et toucha le sommet.', '« Soudain » et « toucha » : passé simple. Avec « elle », un verbe en -er finit par -a, sans t : attrapa.', ['attrapat', 'attrapait', 'attrapèrent']),
    S('c8-spo-110', 1, T, 'Ce jour-là, les judokas', 'saluer', 'saluèrent', 'le public, puis montèrent sur le tapis.', '« Montèrent » est au passé simple, ce verbe aussi. Avec « ils », un verbe en -er fait -èrent : saluèrent.', ['saluerent', 'saluaient', 'salua']),

    // Palier 2 : saisie, passés simples en -it, -irent, -îmes
    S('c8-spo-201', 2, T, 'Soudain, le gardien', 'bondir', 'bondit', 'vers la droite et bloqua le tir.', '« Soudain » et « bloqua » : passé simple. « Bondir » fait comme « finir » : avec « il », la terminaison est -it.'),
    S('c8-spo-202', 2, T, 'Ce jour-là, une admiratrice de Hans Brinker', 'prendre', 'prit', 'le départ de la course de patins.', '« Ce jour-là » : action terminée, passé simple. « Prendre » fait prit avec « elle », en -it.'),
    S('c8-spo-203', 2, T, 'Tout à coup, les coureurs', 'sortir', 'sortirent', 'du virage et foncèrent vers l\'arrivée.', '« Tout à coup » et « foncèrent » : passé simple. « Sortir » fait -irent avec « ils » : sortirent.'),
    S('c8-spo-204', 2, T, 'Alors l\'entraîneur', 'choisir', 'choisit', 'Emma comme capitaine et lui confia le brassard.', '« Alors » et « confia » : passé simple. « Choisir » fait comme « finir » : avec « il », -it.'),
    S('c8-spo-205', 2, T, 'Ce jour-là, nous', 'partir', 'partîmes', 'à l\'aube pour une grande randonnée à vélo.', '« Ce jour-là » : passé simple. Avec « nous », « partir » fait -îmes, avec un accent circonflexe sur le i.'),
    S('c8-spo-206', 2, T, 'Soudain, les deux judokas', 'saisir', 'saisirent', 'le col de leur kimono et commencèrent le combat.', '« Soudain » et « commencèrent » : passé simple. « Saisir » fait comme « finir » : avec « ils », -irent.'),
    S('c8-spo-207', 2, T, 'Après une longue course, la cycliste', 'franchir', 'franchit', 'enfin la ligne d\'arrivée et leva les bras.', '« Leva » est au passé simple, ce verbe aussi. « Franchir » fait comme « finir » : avec « elle », -it.'),
    S('c8-spo-208', 2, T, 'Alors les basketteurs', 'mettre', 'mirent', 'leurs maillots et entrèrent dans le gymnase.', '« Alors » et « entrèrent » : passé simple. « Mettre » change de radical : ils mirent, en -irent.'),
    S('c8-spo-209', 2, T, 'Tout à coup, je', 'réussir', 'réussis', 'un saut parfait sur le tremplin et la foule applaudit.', '« Tout à coup » : action brève, passé simple. « Réussir » fait comme « finir » : avec « je », -is.'),
    S('c8-spo-210', 2, T, 'Ce jour-là, l\'arbitre', 'répondre', 'répondit', 'avec le sourire aux questions des joueurs.', '« Ce jour-là » : action terminée, passé simple. « Répondre » fait -it avec « il » : répondit.'),

    // Palier 3 : saisie, passés simples en -ut, -urent, -ûmes, -us
    S('c8-spo-301', 3, T, 'Ce jour-là, le champion', 'courir', 'courut', 'le cent mètres en moins de dix secondes.', '« Ce jour-là » : action terminée, passé simple. « Courir » fait courut avec « il », en -ut.'),
    S('c8-spo-302', 3, T, 'Soudain, la foule', 'voir', 'vit', 'le ballon entrer dans le panier et cria de joie.', '« Soudain » et « cria » : passé simple. « Voir » fait vit avec « elle », en -it.'),
    S('c8-spo-303', 3, T, 'Alors nous', 'boire', 'bûmes', 'une gourde d\'eau, puis nous repartîmes sur nos vélos.', '« Repartîmes » est au passé simple, ce verbe aussi. « Boire » fait -ûmes avec « nous », avec un accent circonflexe.'),
    S('c8-spo-304', 3, T, 'Tout à coup, les nageurs', 'pouvoir', 'purent', 'enfin plonger dans le grand bassin.', '« Tout à coup » : action terminée, passé simple. « Pouvoir » fait purent avec « ils », en -urent.'),
    S('c8-spo-305', 3, T, 'Ce jour-là, je', 'recevoir', 'reçus', 'ma ceinture verte de judo des mains du professeur.', '« Ce jour-là » : passé simple. « Recevoir » fait je reçus, en -us, avec une cédille pour le son [s].'),
    S('c8-spo-306', 3, T, 'Alors l\'équipe', 'vouloir', 'voulut', 'fêter sa victoire avec tous les supporters.', '« Alors » : action terminée, passé simple. « Vouloir » fait voulut avec « elle », en -ut.'),
    S('c8-spo-307', 3, T, 'Soudain, les skieuses', 'apercevoir', 'aperçurent', 'le sommet au soleil et poussèrent un cri de joie.', '« Poussèrent » est au passé simple. « Apercevoir » fait -urent avec « elles », avec une cédille : aperçurent.'),
    S('c8-spo-308', 3, T, 'Ce soir-là, l\'entraîneur', 'écrire', 'écrivit', 'une belle lettre à chaque joueur de l\'équipe.', '« Ce soir-là » : action terminée, passé simple. « Écrire » prend un v : il écrivit, en -it.'),
    S('c8-spo-309', 3, T, 'Dans la descente, tout à coup, nous', 'devoir', 'dûmes', 'freiner : un troupeau de moutons traversait la route.', '« Tout à coup » : action brève, passé simple. « Devoir » fait nous dûmes, en -ûmes, avec un accent circonflexe.'),
    S('c8-spo-310', 3, T, 'Alors les spectateurs', 'lire', 'lurent', 'le score sur le grand tableau et applaudirent.', '« Applaudirent » est au passé simple, ce verbe aussi. « Lire » fait lurent avec « ils », en -urent.'),

    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-spo-401', 4, T, 'Ce jour-là, une championne de natation', 'venir', 'vint', 'nous rencontrer au club.', '« Ce jour-là » : action terminée, passé simple. « Venir » avec « elle » fait vint, en -int.'),
    S('c8-spo-402', 4, T, 'Alors les deux capitaines', 'tenir', 'tinrent', 'la coupe ensemble et la levèrent très haut.', '« Levèrent » est au passé simple, ce verbe aussi. « Tenir » avec « ils » fait tinrent, comme « vinrent ».'),
    S('c8-spo-403', 4, T, 'Soudain, nous', 'être', 'fûmes', 'tous debout pour applaudir le but.', '« Soudain » : passé simple. « Être » est irrégulier : nous fûmes, avec un accent circonflexe sur le u.'),
    S('c8-spo-404', 4, T, 'Ce jour-là, la grimpeuse', 'avoir', 'eut', 'enfin le courage d\'essayer la voie la plus difficile.', '« Ce jour-là » : passé simple. « Avoir » est irrégulier : elle eut, sans accent, en -ut.'),
    S('c8-spo-405', 4, T, 'Tout à coup, les judokas', 'faire', 'firent', 'un grand salut et quittèrent le tapis.', '« Quittèrent » est au passé simple, ce verbe aussi. « Faire » est irrégulier : ils firent, en -irent.'),
    S('c8-spo-406', 4, T, 'Alors je', 'tenir', 'tins', 'fermement le guidon et pris le virage avec prudence.', '« Alors » et « pris » : passé simple. « Tenir » avec « je » fait tins, en -ins, comme « je vins ».'),
    S('c8-spo-407', 4, T, 'Ce jour-là, les supporters', 'venir', 'vinrent', 'nombreux encourager notre équipe de basket.', '« Ce jour-là » : action terminée, passé simple. « Venir » avec « ils » fait vinrent, en -inrent.'),
    S('c8-spo-408', 4, T, 'Soudain, l\'entraîneur', 'avoir', 'eut', 'une excellente idée et changea la tactique.', '« Soudain » et « changea » : passé simple. « Avoir » est irrégulier : il eut, en -ut.'),
    S('c8-spo-409', 4, T, 'Ce soir-là, les skieurs', 'être', 'furent', 'très fiers de leur descente et rentrèrent au chalet.', '« Rentrèrent » est au passé simple, ce verbe aussi. « Être » est irrégulier : ils furent, en -urent.', { variants: ['étaient'] }),
    S('c8-spo-410', 4, T, 'Alors nous', 'faire', 'fîmes', 'le tour du stade avec nos médailles autour du cou.', '« Alors » : action terminée, passé simple. « Faire » est irrégulier : nous fîmes, avec un accent circonflexe.')
  ]);
})();
