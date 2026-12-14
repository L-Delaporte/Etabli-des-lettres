/** Thème mystere : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'mystere';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-mys-101', 1, T, 'Hier, l\'enquêtrice a', 'examiner', 'examiné', 'la serrure avec sa loupe.', '« Hier » et l\'auxiliaire « a » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['examiner', 'examinait', 'examinez']),
    C('c5-mys-102', 1, T, 'Ce matin, nous avons', 'trouver', 'trouvé', 'un indice sous le tapis du salon.', 'Après l\'auxiliaire « avons », on écrit le participe passé. Remplace par « vendu » : c\'est le participe en -é.', ['trouver', 'trouvions', 'trouvez']),
    C('c5-mys-103', 1, T, 'Samedi, Malo a', 'déchiffrer', 'déchiffré', 'le code secret du coffre.', '« Samedi » et « a » forment le passé composé. Verbe en -er : participe passé en -é, déchiffré.', ['déchiffrer', 'déchiffrait', 'déchiffrez']),
    C('c5-mys-104', 1, T, 'Hier soir, j\'ai', 'finir', 'fini', 'le dernier chapitre de mon roman policier.', 'Après « j\'ai », le participe passé. Au féminin, « finie » : rien ne s\'entend après le i, donc fini, sans lettre muette.', ['finis', 'finit', 'finir']),
    C('c5-mys-105', 1, T, 'La semaine dernière, tu as', 'choisir', 'choisi', 'la piste du jardin pour notre enquête.', '« Tu as » est l\'auxiliaire : il faut le participe passé. « Choisir » est comme « finir » : choisi, en -i.', ['choisis', 'choisit', 'choisir']),
    C('c5-mys-106', 1, T, 'Tout à l\'heure, les enquêteurs ont', 'interroger', 'interrogé', 'le facteur sur le colis égaré.', 'Après « ont », le participe passé en -é : interrogé. Devant le é, pas besoin d\'ajouter un e après le g.', ['interroger', 'interrogeaient', 'interrogez']),
    C('c5-mys-107', 1, T, 'Hier après-midi, vous avez', 'retrouver', 'retrouvé', 'le chat de la voisine dans le grenier.', '« Hier après-midi » et « vous avez » forment le passé composé : participe passé en -é, et non -ez du présent.', ['retrouver', 'retrouviez', 'retrouvez']),
    C('c5-mys-108', 1, T, 'Ce matin, Inès a', 'réussir', 'réussi', 'l\'énigme du coffre en moins de cinq minutes.', 'Après l\'auxiliaire « a », le participe passé. « Réussir » se conjugue comme « finir » : réussi, en -i.', ['réussis', 'réussit', 'réussir']),
    C('c5-mys-109', 1, T, 'Hier, nous avons', 'suivre', 'suivi', 'les flèches tracées à la craie.', '« Hier » et « avons » annoncent le passé composé. Au féminin, « suivie » : rien ne s\'entend après le i, donc suivi.', ['suivis', 'suivit', 'suivre']),
    C('c5-mys-110', 1, T, 'Avant-hier, grand-mère a', 'cacher', 'caché', 'un trésor de bonbons dans le jardin.', '« Avant-hier » et l\'auxiliaire « a » forment le passé composé. Remplace par « vendu » : participe en -é.', ['cacher', 'cachait', 'cachez']),

    // Palier 2 : saisie, participes en -é, -i et -u
    C('c5-mys-201', 2, T, 'Hier, Zoé a', 'photographier', 'photographié', 'chaque trace de pas, en digne élève de Rouletabille.', '« Hier » et « a » annoncent le passé composé. Le verbe finit par -er : le participe passé finit par -é.'),
    C('c5-mys-202', 2, T, 'Ce midi, Léon a', 'entendre', 'entendu', 'un grattement derrière la bibliothèque : c\'était le hamster !', 'Après l\'auxiliaire « a », le participe passé. « Entendre » fait « entendu », en -u, comme « vendre » donne « vendu ».'),
    C('c5-mys-203', 2, T, 'Mardi dernier, vous avez', 'coller', 'collé', 'les morceaux de la carte au trésor.', '« Mardi dernier » et « vous avez » forment le passé composé : participe en -é, et non -ez du présent.'),
    C('c5-mys-204', 2, T, 'Ce matin, j\'ai', 'perdre', 'perdu', 'ma loupe, et toute la famille a mené l\'enquête.', '« Ce matin » et « j\'ai » forment le passé composé. Le participe de « perdre » est « perdu », en -u.'),
    C('c5-mys-205', 2, T, 'Hier soir, nous avons', 'remplir', 'rempli', 'tout un carnet d\'indices.', 'Après « avons », le participe passé. « Remplir » est comme « finir » : le participe finit par -i.'),
    C('c5-mys-206', 2, T, 'Dimanche, tu as', 'attendre', 'attendu', 'le signal secret derrière la haie du jardin.', '« Dimanche » et « tu as » forment le passé composé. « Attendre » donne « attendu », en -u.'),
    C('c5-mys-207', 2, T, 'L\'an dernier, mon club d\'enquêteurs a', 'gagner', 'gagné', 'le grand jeu de piste de la ville.', '« L\'an dernier » et « a » forment le passé composé. Verbe en -er : participe en -é, gagné.'),
    C('c5-mys-208', 2, T, 'Hier, à la récréation, Paul et Lina ont', 'répondre', 'répondu', 'à la devinette de la maîtresse.', 'Après l\'auxiliaire « ont », le participe passé. « Répondre » fait « répondu », en -u.'),
    C('c5-mys-209', 2, T, 'Ce matin, l\'enquêteur a', 'saisir', 'saisi', 'sa loupe pour lire la minuscule inscription.', '« Ce matin » et « a » forment le passé composé. Au féminin, « saisie » : rien ne s\'entend après le i, donc saisi.'),
    C('c5-mys-210', 2, T, 'Hier, mes cousins ont', 'voir', 'vu', 'des empreintes de renard près de la cabane.', '« Hier » et « ont » forment le passé composé. Le participe de « voir » est « vu », sans lettre muette.'),

    // Palier 3 : saisie, participes en -is, -it, -ert, -int, et deux verbes de mouvement avec être
    C('c5-mys-301', 3, T, 'Hier, Zoé a', 'prendre', 'pris', 'des notes sur chaque personnage du jeu de rôle.', 'Après « a », le participe passé. Au féminin, « prise » fait entendre le s : on écrit pris.'),
    C('c5-mys-302', 3, T, 'Ce matin, mon frère a', 'écrire', 'écrit', 'un message codé à l\'encre invisible.', '« Ce matin » et « a » forment le passé composé. Au féminin, « écrite » fait entendre le t : écrit.'),
    C('c5-mys-303', 3, T, 'Hier soir, nous avons', 'ouvrir', 'ouvert', 'le coffret grâce au code secret.', 'Après « avons », le participe passé. Celui d\'« ouvrir » est « ouvert » (au féminin, ouverte).'),
    C('c5-mys-304', 3, T, 'La semaine dernière, tu as', 'peindre', 'peint', 'une fausse porte secrète pour notre cabane.', 'Après « tu as », le participe passé. Au féminin, « peinte » fait entendre le t : on écrit peint.'),
    C('c5-mys-305', 3, T, 'Hier, l\'enquêtrice a', 'mettre', 'mis', 'ses gants pour ramasser le petit indice.', '« Hier » et « a » forment le passé composé. Au féminin, « mise » fait entendre le s : mis.'),
    C('c5-mys-306', 3, T, 'Samedi, Léa est', 'aller', 'allée', 'chercher le dernier indice au fond du jardin.', '« Aller » fait partie de la quinzaine de verbes qui prennent l\'auxiliaire être (venir, partir, arriver…). Le participe s\'accorde avec Léa, au féminin : allée.'),
    C('c5-mys-307', 3, T, 'Ce matin, les jumeaux Hugo et Max sont', 'arriver', 'arrivés', 'les premiers au rendez-vous du jeu de piste.', 'Avec être, le participe s\'accorde avec le sujet : Hugo et Max, masculin pluriel, donc arrivés.'),
    C('c5-mys-308', 3, T, 'Hier, vous avez', 'dire', 'dit', 'le mot de passe à voix basse.', '« Hier » et « vous avez » : passé composé. Au féminin, « dite » fait entendre le t : on écrit dit.'),
    C('c5-mys-309', 3, T, 'Cet après-midi, j\'ai', 'découvrir', 'découvert', 'une carte au trésor dans un vieux livre.', 'Après « j\'ai », le participe passé. « Découvrir » fait « découvert », comme « ouvrir » fait « ouvert ».'),
    C('c5-mys-310', 3, T, 'Hier soir, les enquêteurs ont', 'comprendre', 'compris', 'le secret de la boîte à double fond.', 'Après « ont », le participe passé. Au féminin, « comprise » fait entendre le s : compris.'),

    // Palier 4 : saisie, participes irréguliers et accords avec être
    C('c5-mys-401', 4, T, 'Hier, Nina et Jade sont', 'descendre', 'descendues', 'dans la cour pour suivre les flèches de craie.', '« Descendre » sans complément fait partie de la quinzaine de verbes qui prennent l\'auxiliaire être. Le participe s\'accorde avec Nina et Jade, féminin pluriel : descendues.'),
    C('c5-mys-402', 4, T, 'Mercredi, la petite chienne Pistache est', 'revenir', 'revenue', 'avec la chaussette disparue dans la gueule.', 'Avec être, le participe s\'accorde avec le sujet : « la petite chienne » est au féminin singulier, donc revenue.'),
    C('c5-mys-403', 4, T, 'Ce soir-là, après une longue recherche dans les bois, Léo et sa sœur Jeanne sont', 'rentrer', 'rentrés', 'avec la boussole perdue.', 'Avec être, accord avec le sujet. Léo et Jeanne : un garçon et une fille, le masculin l\'emporte au pluriel, donc rentrés.'),
    C('c5-mys-404', 4, T, 'Hier, les jumelles Rose et Iris ont', 'conduire', 'conduit', 'toute la classe jusqu\'au passage secret.', 'Piège : avec avoir, le participe ne s\'accorde pas avec le sujet, même féminin pluriel. Au féminin « conduite » : conduit.'),
    C('c5-mys-405', 4, T, 'Mesdames, vous êtes', 'venir', 'venues', 'nombreuses au rendez-vous des énigmes.', 'Avec être, on accorde avec « vous ». Ici, « Mesdames » et « nombreuses » montrent un féminin pluriel : venues.'),
    C('c5-mys-406', 4, T, 'C\'est dans ce vieux manoir qu\'est', 'naître', 'née', 'la célèbre détective Agathe Plume.', 'Le sujet est placé après le verbe : qui est née ? la détective, féminin singulier. « Naître » se conjugue avec être : née.'),
    C('c5-mys-407', 4, T, 'Grâce à ces jeux d\'énigmes, mes camarades et moi avons', 'acquérir', 'acquis', 'un vrai sens de l\'observation.', '« Mes camarades et moi » vaut « nous ». Le participe d\'« acquérir » est irrégulier : acquis (au féminin, acquise).'),
    C('c5-mys-408', 4, T, 'Du vieux livre de grand-père est', 'tomber', 'tombée', 'une carte jaunie couverte de signes.', 'Le sujet est après le verbe : qu\'est-ce qui est tombé ? une carte, féminin singulier. Avec être : tombée.'),
    C('c5-mys-409', 4, T, 'Le mois dernier, vous avez', 'résoudre', 'résolu', 'l\'énigme de la tour de l\'horloge en une soirée.', 'Après « vous avez », le participe passé. Celui de « résoudre » est irrégulier : résolu, en -u.'),
    C('c5-mys-410', 4, T, 'Ce matin, les deux sœurs sont', 'partir', 'parties', 'tôt pour suivre le jeu de piste du village.', 'Avec être, le participe s\'accorde avec « les deux sœurs », féminin pluriel : parties, avec -es.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, « si + imparfait », demande polie, verbes en -er
    D('c6-mys-101', 1, T, 'Si j\'avais une loupe géante, j\'', 'observer', 'observerais', 'chaque fourmi du jardin.', '« Si j\'avais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.', ['observerai', 'observe', 'observerait']),
    D('c6-mys-102', 1, T, 'Monsieur, je', 'vouloir', 'voudrais', 'voir la salle des objets trouvés.', 'Pour demander poliment, on emploie le conditionnel : je voudrais. Avec « je », la terminaison est -ais, avec un s.', ['voudrai', 'voudrait', 'voudras']),
    D('c6-mys-103', 1, T, 'Si nous trouvions le code, nous', 'fêter', 'fêterions', 'notre victoire.', '« Si nous trouvions » est à l\'imparfait : conditionnel. Avec « nous », on ajoute -ions à l\'infinitif.', ['fêterons', 'fêtons', 'fêteriez']),
    D('c6-mys-104', 1, T, 'Si j\'étais à ta place, je', 'demander', 'demanderais', 'de l\'aide au bibliothécaire.', '« Si j\'étais à ta place » imagine une autre situation : conditionnel. Avec « je », la terminaison est -rais.', ['demanderai', 'demande', 'demanderait']),
    D('c6-mys-105', 1, T, 'Si Tom avait une boussole, il', 'trouver', 'trouverait', 'plus vite la cabane du jeu de piste.', '« Si Tom avait » est à l\'imparfait : la suite est au conditionnel. Avec « il », la terminaison est -rait.', ['trouvera', 'trouve', 'trouverais']),
    D('c6-mys-106', 1, T, 'Dis, Lou,', 'pouvoir', 'pourrais', '-tu me prêter ta loupe pour l\'enquête ?', 'Pour demander poliment, on met « pouvoir » au conditionnel : pourrais-tu ? Avec « tu », la terminaison est -rais.', ['pourrait', 'pourrai', 'pourrions']),
    D('c6-mys-107', 1, T, 'Si vous regardiez sous le tapis, vous', 'remarquer', 'remarqueriez', 'une petite trappe en bois.', '« Si vous regardiez » est à l\'imparfait : conditionnel. Avec « vous », on ajoute -iez à l\'infinitif : remarqueriez.', ['remarquerez', 'remarquez', 'remarqueraient']),
    D('c6-mys-108', 1, T, 'Si les enquêteurs avaient une lampe, ils', 'explorer', 'exploreraient', 'le grenier ce soir.', '« Si les enquêteurs avaient » : imparfait, donc conditionnel. Avec « ils », la terminaison est -raient.', ['exploreront', 'exploraient', 'explorerait']),
    D('c6-mys-109', 1, T, 'Si tu connaissais le mot de passe, tu', 'entrer', 'entrerais', 'dans la cabane secrète.', '« Si tu connaissais » est à l\'imparfait : conditionnel. Avec « tu », la terminaison est -rais, avec un s.', ['entreras', 'entrais', 'entrerait']),
    D('c6-mys-110', 1, T, 'Si Léna était à ta place, elle', 'chercher', 'chercherait', 'sous le canapé.', '« Si Léna était » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « elle » : -rait.', ['cherchera', 'cherche', 'chercherais']),

    // Palier 2 : saisie, verbes en -er, -ir et -re
    D('c6-mys-201', 2, T, 'Si nous avions un chien pisteur, il', 'suivre', 'suivrait', 'la trace du lapin perdu.', '« Si nous avions » est à l\'imparfait : conditionnel. « Suivre » perd son e : suivr- + -ait, il suivrait.'),
    D('c6-mys-202', 2, T, 'Si j\'étais Sherlock Holmes, je', 'résoudre', 'résoudrais', 'toutes les énigmes du quartier.', '« Si j\'étais » est à l\'imparfait : conditionnel. On enlève le e de « résoudre », puis -ais : résoudrais.'),
    D('c6-mys-203', 2, T, 'Si vous lisiez la lettre à l\'envers, vous', 'comprendre', 'comprendriez', 'le message caché.', '« Si vous lisiez » : imparfait, donc conditionnel. Avec « vous », comprendr- + -iez : vous comprendriez.'),
    D('c6-mys-204', 2, T, 'Si Malo avait le temps, il', 'finir', 'finirait', 'son grand puzzle mystère avant ce soir.', '« Si Malo avait » est à l\'imparfait : conditionnel. On garde l\'infinitif « finir » et on ajoute -ait.'),
    D('c6-mys-205', 2, T, 'Si tu tournais la clé deux fois, tu', 'entendre', 'entendrais', 'un petit déclic.', '« Si tu tournais » est à l\'imparfait : conditionnel. Avec « tu », entendr- + -ais : tu entendrais.'),
    D('c6-mys-206', 2, T, 'Si les indices étaient plus clairs, nous', 'choisir', 'choisirions', 'la bonne porte.', '« Si les indices étaient » : imparfait, donc conditionnel. Avec « nous », choisir + -ions : choisirions.'),
    D('c6-mys-207', 2, T, 'Si Lina gagnait le jeu de piste, elle', 'partager', 'partagerait', 'le trésor de bonbons avec tous.', '« Si Lina gagnait » est à l\'imparfait : conditionnel. Avec « elle », partager + -ait : elle partagerait.'),
    D('c6-mys-208', 2, T, 'Si les enquêteurs trouvaient ce portefeuille, ils le', 'rendre', 'rendraient', 'tout de suite à son propriétaire.', '« Si les enquêteurs trouvaient » : imparfait, donc conditionnel. Avec « ils », rendr- + -aient.'),
    D('c6-mys-209', 2, T, 'Si vous étiez plus patients, vous', 'réussir', 'réussiriez', 'à ouvrir ce cadenas à chiffres.', '« Si vous étiez » est à l\'imparfait : conditionnel. Avec « vous », réussir + -iez : vous réussiriez.'),
    D('c6-mys-210', 2, T, 'Si j\'avais un carnet secret, je', 'noter', 'noterais', 'chaque indice de la journée.', '« Si j\'avais » est à l\'imparfait : conditionnel. Avec « je », noter + -ais : je noterais.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-mys-301', 3, T, 'Si tu portais ce chapeau, tu', 'être', 'serais', 'un vrai détective !', '« Si tu portais » est à l\'imparfait : conditionnel. « Être » change de radical : ser- + -ais, tu serais.'),
    D('c6-mys-302', 3, T, 'Si nous fouillions le grenier, nous', 'avoir', 'aurions', 'peut-être la solution.', '« Si nous fouillions » : imparfait, donc conditionnel. « Avoir » devient aur- : nous aurions.'),
    D('c6-mys-303', 3, T, 'Si le temps était beau, les enquêteurs', 'aller', 'iraient', 'chercher les indices dans le parc.', '« Si le temps était » est à l\'imparfait : conditionnel. « Aller » a un radical court : ir- + -aient.'),
    D('c6-mys-304', 3, T, 'Si j\'avais plus de craie, je', 'faire', 'ferais', 'un jeu de piste dans toute la cour.', '« Si j\'avais » est à l\'imparfait : conditionnel. « Faire » devient fer- : je ferais, avec -ais.'),
    D('c6-mys-305', 3, T, 'Si tu l\'invitais, Mila', 'venir', 'viendrait', 'résoudre l\'énigme avec nous.', '« Si tu l\'invitais » est à l\'imparfait : conditionnel. « Venir » devient viendr- : elle viendrait.'),
    D('c6-mys-306', 3, T, 'Si vous preniez ma loupe, vous', 'voir', 'verriez', 'l\'empreinte minuscule sur la vitre.', '« Si vous preniez » est à l\'imparfait : conditionnel. « Voir » devient verr-, avec deux r : vous verriez.'),
    D('c6-mys-307', 3, T, 'Si Noé lisait ce livre, il', 'savoir', 'saurait', 'enfin déchiffrer les hiéroglyphes.', '« Si Noé lisait » est à l\'imparfait : conditionnel. « Savoir » devient saur- : il saurait.'),
    D('c6-mys-308', 3, T, 'Si je trouvais un message dans une bouteille, j\'', 'envoyer', 'enverrais', 'une réponse à son auteur.', '« Si je trouvais » est à l\'imparfait : conditionnel. « Envoyer » devient enverr- : j\'enverrais.'),
    D('c6-mys-309', 3, T, 'Si elles avaient le plan, Lou et Ana', 'pouvoir', 'pourraient', 'sortir du labyrinthe de maïs.', '« Si elles avaient » est à l\'imparfait : conditionnel. « Pouvoir » devient pourr- : elles pourraient.'),
    D('c6-mys-310', 3, T, 'Si on entendait le signal, nous', 'courir', 'courrions', 'jusqu\'à la cabane secrète.', '« Si on entendait » est à l\'imparfait : conditionnel. « Courir » prend deux r : nous courrions.'),

    // Palier 4 : saisie, je + -rai (futur certain) ou -rais (si + imparfait)
    D('c6-mys-401', 4, T, 'C\'est promis : si tu me prêtes ta lampe, demain j\'', 'éclairer', 'éclairerai', 'le fond de la cave.', 'Piège : « si » n\'appelle pas toujours le conditionnel. « Tu me prêtes » est au présent : la suite est au futur, j\'éclairerai.'),
    D('c6-mys-402', 4, T, 'Je te le', 'rapporter', 'rapporterais', 'aussitôt si je retrouvais ton bracelet perdu.', 'La condition vient après le verbe : « si je retrouvais » est à l\'imparfait, donc conditionnel. Avec « je » : -rais.'),
    D('c6-mys-403', 4, T, 'Quand nous aurons le code, j\'', 'ouvrir', 'ouvrirai', 'le coffre devant toute la classe.', '« Quand nous aurons » est au futur : c\'est prévu. Futur avec « je » : -rai, sans s, j\'ouvrirai.'),
    D('c6-mys-404', 4, T, 'Au cas où j\'', 'oublier', 'oublierais', 'le code, je l\'ai noté au dos de mon carnet.', 'Pas de « si » ici, mais « au cas où » est toujours suivi du conditionnel. Avec « je » : oublier + -ais, j\'oublierais.'),
    D('c6-mys-405', 4, T, 'Lorsque tu seras prêt, je', 'donner', 'donnerai', 'le signal du départ de la chasse au trésor.', '« Lorsque tu seras prêt » est au futur : c\'est certain. Futur avec « je » : -rai, sans s.'),
    D('c6-mys-406', 4, T, 'Même si personne ne me croyait, je', 'continuer', 'continuerais', 'à chercher le trésor du grenier.', '« Même si » suivi de l\'imparfait (« croyait ») fonctionne comme « si » : la suite est au conditionnel, je continuerais.'),
    D('c6-mys-407', 4, T, 'Dès que la pluie s\'arrêtera, je', 'fouiller', 'fouillerai', 'le jardin à la recherche de la balle perdue.', '« Dès que la pluie s\'arrêtera » est au futur : c\'est sûr. Avec « je », le futur finit par -rai.'),
    D('c6-mys-408', 4, T, 'S\'il faisait plus clair dans ce couloir, je', 'retrouver', 'retrouverais', 'vite la porte de la salle des énigmes.', 'Le « si » se cache dans « s\'il » : « s\'il faisait » est à l\'imparfait, donc conditionnel. Avec « je » : je retrouverais.'),
    D('c6-mys-409', 4, T, 'L\'an prochain, quand je serai en sixième, je', 'créer', 'créerai', 'un club d\'enquêteurs au collège.', '« Quand je serai en sixième » est au futur : c\'est un projet sûr. Avec « je », on garde « créer » et -ai.'),
    D('c6-mys-410', 4, T, 'Si ma tante me le demandait, je', 'courir', 'courrais', 'chercher sa loupe au grenier.', 'Si + imparfait : conditionnel. « Courir » prend deux r (courr- + -ais) : je courrais, à ne pas confondre avec « je courais ».')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-mys-101', 1, T, '', 'examiner', 'Examine', 'bien cette empreinte avec ta loupe, Lucie.', 'On parle à Lucie (« ta loupe ») : impératif avec « tu ». Les verbes en -er n\'ont pas de s : examine.', ['Examines', 'Examinez', 'Examiner']),
    O('c7-mys-102', 1, T, '', 'chercher', 'Cherchons', 'ensemble la clé disparue du grenier !', '« Ensemble » : celui qui parle se compte dans le groupe. Impératif avec « nous », terminaison -ons.', ['Cherchont', 'Chercher', 'Cherchions']),
    O('c7-mys-103', 1, T, 'Les enquêteurs,', 'noter', 'notez', 'chaque indice dans votre carnet.', 'On parle aux enquêteurs (« votre carnet ») : impératif avec « vous ». Les verbes en -er prennent -ez.', ['noter', 'noté', 'notes']),
    O('c7-mys-104', 1, T, '', 'garder', 'Garde', 'ce code secret pour toi, Simon !', 'On parle à Simon (« pour toi ») : impératif avec « tu ». Verbe en -er : pas de s, garde.', ['Gardes', 'Gardez', 'Garder']),
    O('c7-mys-105', 1, T, '', 'tourner', 'Tournez', 'trois fois la poignée, mes amis, et la porte s\'ouvrira.', 'On parle à plusieurs amis : impératif avec « vous ». Les verbes en -er prennent la terminaison -ez.', ['Tourner', 'Tourné', 'Tourne']),
    O('c7-mys-106', 1, T, 'Pour lire le message caché,', 'approcher', 'approche', 'la feuille de la lampe, Rose.', 'On parle à Rose seule : impératif avec « tu ». Les verbes en -er n\'ont pas de s : approche.', ['approches', 'approchez', 'approcher']),
    O('c7-mys-107', 1, T, '', 'décoder', 'Décodons', 'ce message tous ensemble avant le goûter.', '« Tous ensemble » : on s\'inclut dans le groupe. Impératif avec « nous », terminaison -ons : décodons.', ['Décodont', 'Décoder', 'Décodions']),
    O('c7-mys-108', 1, T, 'Mes chers détectives,', 'écouter', 'écoutez', 'bien la première énigme du jeu.', 'On parle à plusieurs détectives : impératif avec « vous ». Les verbes en -er prennent -ez.', ['écouter', 'écouté', 'écoute']),
    O('c7-mys-109', 1, T, '', 'montrer', 'Montre', 'ta trouvaille à toute la classe, Adam.', 'On parle à Adam (« ta trouvaille ») : impératif avec « tu ». Verbe en -er : pas de s, montre.', ['Montres', 'Montrer', 'Montrez']),
    O('c7-mys-110', 1, T, '', 'ranger', 'Rangeons', 'nos loupes dans notre mallette d\'enquêteurs.', '« Nos loupes » : on se parle à nous-mêmes, impératif avec « nous ». On garde le e après le g : rangeons.', ['Rangons', 'Ranger', 'Rangions']),

    // Palier 2 : saisie, verbes en -er et autres verbes (avec s)
    O('c7-mys-201', 2, T, '', 'prendre', 'Prends', 'ta lampe de poche, Jules, on part en jeu de piste.', 'On parle à Jules : impératif avec « tu ». « Prendre » n\'est pas un verbe en -er : il garde son s, prends.'),
    O('c7-mys-202', 2, T, '', 'choisir', 'Choisis', 'une clé, Maëlle : une seule ouvre le coffre.', 'On parle à Maëlle : impératif avec « tu ». « Choisir » est comme « finir » : il garde son s, choisis.'),
    O('c7-mys-203', 2, T, 'Les enfants,', 'suivre', 'suivez', 'les flèches de craie jusqu\'au trésor.', 'On parle aux enfants : impératif avec « vous ». « Suivre » donne suivez, avec la terminaison -ez.'),
    O('c7-mys-204', 2, T, 'Toi et moi,', 'réfléchir', 'réfléchissons', 'ensemble à cette devinette du club.', '« Toi et moi » veut dire « nous » : impératif avec « nous ». « Réfléchir » est comme « finir » : réfléchissons, avec -issons.'),
    O('c7-mys-205', 2, T, '', 'lire', 'Lis', 'la lettre à voix haute, Elsa, nous t\'écoutons.', 'On parle à Elsa : impératif avec « tu ». « Lire » n\'est pas en -er : il garde son s, lis.'),
    O('c7-mys-206', 2, T, 'Monsieur l\'inspecteur,', 'attendre', 'attendez', 'un instant : j\'ai trouvé un nouvel indice !', 'On s\'adresse poliment à l\'inspecteur : impératif avec « vous ». « Attendre » donne attendez, en -ez.'),
    O('c7-mys-207', 2, T, '', 'dessiner', 'Dessine', 'le plan du jardin sur ton carnet, Yanis.', 'On parle à Yanis (« ton carnet ») : impératif avec « tu ». Verbe en -er : pas de s, dessine.'),
    O('c7-mys-208', 2, T, 'Toi et moi,', 'écrire', 'écrivons', 'un message à l\'encre de citron.', '« Toi et moi » veut dire « nous » : impératif avec « nous ». « Écrire » donne écrivons, avec -ons.'),
    O('c7-mys-209', 2, T, '', 'descendre', 'Descends', 'vite, Pablo : le facteur a apporté une lettre mystère !', 'On parle à Pablo : impératif avec « tu ». « Descendre » n\'est pas en -er : il garde son s, descends.'),
    O('c7-mys-210', 2, T, '', 'remplir', 'Remplissez', 'la grille de mots codés, les amis, puis lisez la solution.', 'On parle aux amis : impératif avec « vous ». « Remplir » est comme « finir » : remplissez.'),

    // Palier 3 : saisie, être, avoir et verbes irréguliers
    O('c7-mys-301', 3, T, '', 'être', 'Sois', 'patient, Arthur : la solution va venir.', 'On parle à Arthur : impératif avec « tu ». « Être » est irrégulier : sois, soyons, soyez.'),
    O('c7-mys-302', 3, T, '', 'avoir', 'Ayez', 'confiance, les enquêteurs : nous touchons au but !', 'On parle aux enquêteurs : impératif avec « vous ». « Avoir » est irrégulier : aie, ayons, ayez, sans i après le y.'),
    O('c7-mys-303', 3, T, '', 'tenir', 'Tiens', 'bien la lanterne, Lola, pendant que je lis la carte.', 'On parle à Lola : impératif avec « tu ». « Tenir » n\'est pas en -er : il garde son s, tiens.'),
    O('c7-mys-304', 3, T, '', 'faire', 'Faites', 'silence, les amis : on écoute le message enregistré.', 'On parle aux amis : impératif avec « vous ». « Faire » est irrégulier : faites, comme « vous faites ».'),
    O('c7-mys-305', 3, T, '', 'venir', 'Viens', 'voir, Hugo : la clé était dans la poche du manteau !', 'On parle à Hugo : impératif avec « tu ». « Venir » n\'est pas en -er : il garde son s, viens.'),
    O('c7-mys-306', 3, T, '', 'dire', 'Dites', 'le mot de passe tout bas, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Dire » est irrégulier : dites, comme « vous dites ».'),
    O('c7-mys-307', 3, T, 'Toi et moi,', 'être', 'soyons', 'discrets pendant la filature du chat.', '« Toi et moi » veut dire « nous » : impératif avec « nous ». « Être » est irrégulier : soyons.'),
    O('c7-mys-308', 3, T, '', 'avoir', 'Aie', 'toujours ta loupe sur toi, Mathis !', 'On parle à Mathis (« sur toi ») : impératif avec « tu ». « Avoir » est irrégulier : aie, avec un e final.'),
    O('c7-mys-309', 3, T, '', 'savoir', 'Sachez', 'que chaque énigme cache un petit trésor, chers joueurs.', 'On parle aux joueurs : impératif avec « vous ». « Savoir » est irrégulier : sache, sachons, sachez.'),
    O('c7-mys-310', 3, T, '', 'aller', 'Va', 'voir au grenier, Lou : la vieille malle est ouverte !', 'On parle à Lou : impératif avec « tu ». « Aller » est irrégulier : va, sans s (on écrit « vas » seulement devant « y »).'),

    // Palier 4 : saisie, pièges (vas-y, goûtes-en, consonne doublée, verbes en -vrir et -llir)
    O('c7-mys-401', 4, T, '', 'aller', 'Vas', '-y, Rose : ouvre la dernière enveloppe !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-mys-402', 4, T, 'Le gâteau du club des détectives est prêt :', 'goûter', 'goûtes', '-en un morceau, Lina !', 'Devant « en », un verbe en -er prend un s pour la liaison : goûtes-en. Sans « en », on écrit « goûte ».'),
    O('c7-mys-403', 4, T, '', 'retourner', 'Retournes', '-y vite, Élio : ta loupe est restée dans la cabane.', 'Devant « y », un verbe en -er prend un s pour la liaison : retournes-y. Sans « y », on écrit « retourne ».'),
    O('c7-mys-404', 4, T, '', 'appeler', 'Appelle', 'tes cousins, Inès : le jeu de piste commence !', 'On parle à Inès (« tes cousins ») : impératif avec « tu ». « Appeler » double son l : appelle, sans s.'),
    O('c7-mys-405', 4, T, '', 'cueillir', 'Cueille', 'la troisième fleur du massif, Noa : l\'indice est dessous !', 'Impératif avec « tu ». « Cueillir » se conjugue comme un verbe en -er (tu cueilles) : pas de s, cueille.'),
    O('c7-mys-406', 4, T, '', 'couvrir', 'Couvre', 'tes yeux, Max, pendant que je cache l\'objet mystère.', 'On parle à Max : impératif avec « tu ». « Couvrir » se conjugue comme un verbe en -er (tu couvres) : pas de s.'),
    O('c7-mys-407', 4, T, '', 'vouloir', 'Veuillez', 'signer le registre des enquêteurs, madame.', 'On s\'adresse poliment à une dame : impératif avec « vous ». « Vouloir » donne alors « veuillez ».'),
    O('c7-mys-408', 4, T, '', 'jeter', 'Jette', 'le dé, Sacha : c\'est à toi de jouer au jeu de l\'enquête.', 'On parle à Sacha : impératif avec « tu ». « Jeter » double son t devant le e muet : jette, sans s.'),
    O('c7-mys-409', 4, T, '', 'parler', 'Parles', '-en à la maîtresse, Nour : elle adore les énigmes.', 'Devant « en », un verbe en -er prend un s pour la liaison : parles-en. Sans « en », on écrit « parle ».'),
    O('c7-mys-410', 4, T, '', 'essuyer', 'Essuie', 'la buée de la vitre, Romy : un message y est écrit au doigt !', 'On parle à Romy : impératif avec « tu ». Le y devient i devant le e muet, et pas de s : essuie.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er au passé simple
    S('c8-mys-101', 1, T, 'Soudain, l\'enquêtrice', 'remarquer', 'remarqua', 'une trace de peinture bleue sur la porte.', '« Soudain » marque une action courte et terminée : passé simple. Avec « elle », un verbe en -er finit par -a.', ['remarquait', 'remarquat', 'remarquèrent']),
    S('c8-mys-102', 1, T, 'Ce jour-là, les enfants', 'trouver', 'trouvèrent', 'enfin la clé sous le pot de fleurs.', '« Ce jour-là » annonce une action terminée du récit : passé simple. Avec « ils », un verbe en -er prend -èrent.', ['trouva', 'trouvâmes', 'trouvérent']),
    S('c8-mys-103', 1, T, 'Tout à coup, Sherlock Holmes', 'lever', 'leva', 'sa loupe et sourit.', '« Tout à coup » montre une action soudaine : passé simple. Avec « il », un verbe en -er finit par -a.', ['levait', 'levat', 'levèrent']),
    S('c8-mys-104', 1, T, 'Alors Margot', 'soulever', 'souleva', 'le couvercle de la vieille malle.', '« Alors » lance une nouvelle action du récit : passé simple. Avec « Margot » (elle), verbe en -er : -a.', ['soulevas', 'soulevat', 'soulevèrent']),
    S('c8-mys-105', 1, T, 'Soudain, les deux amies', 'éclater', 'éclatèrent', 'de rire : le bruit venait du hamster !', '« Soudain » annonce une action brève : passé simple. Avec « les deux amies » (elles), on écrit -èrent.', ['éclata', 'éclataient', 'éclatérent']),
    S('c8-mys-106', 1, T, 'Ce matin-là, je', 'ramasser', 'ramassai', 'un ticket, puis je le montrai.', '« Puis je le montrai » montre une suite d\'actions au passé simple. Avec « je », un verbe en -er prend -ai.', ['ramassais', 'ramassa', 'ramassas']),
    S('c8-mys-107', 1, T, 'Tout à coup, nous', 'deviner', 'devinâmes', 'la réponse de l\'énigme.', '« Tout à coup » annonce une action brève : passé simple. Avec « nous », un verbe en -er prend -âmes, avec un accent.', ['devinions', 'devinèrent', 'devinames']),
    S('c8-mys-108', 1, T, 'Alors l\'enquêteur', 'tourner', 'tourna', 'la clé, et le coffre s\'ouvrit.', '« Alors » et « s\'ouvrit » montrent une suite d\'actions : passé simple. Avec « il », -a sans t.', ['tournas', 'tournat', 'tournèrent']),
    S('c8-mys-109', 1, T, 'Ce jour-là, les enquêteurs', 'rapporter', 'rapportèrent', 'le doudou perdu à Louise.', '« Ce jour-là » situe une action terminée : passé simple. Avec « les enquêteurs » (ils) : -èrent.', ['rapporta', 'rapportâmes', 'rapportérent']),
    S('c8-mys-110', 1, T, 'Soudain, Tom', 'appuyer', 'appuya', 'sur un livre, et la bibliothèque pivota.', '« Soudain » et « pivota » montrent des actions brèves : passé simple. Avec « il », verbe en -er : -a.', ['appuyait', 'appuyat', 'appuyèrent']),

    // Palier 2 : saisie, passés simples en -it, -irent et -ut
    S('c8-mys-201', 2, T, 'Tout à coup, Léon', 'saisir', 'saisit', 'la boussole et partit vers le nord.', '« Tout à coup » et « partit » montrent un récit au passé simple. « Saisir » est comme « finir » : il saisit.'),
    S('c8-mys-202', 2, T, 'Ce jour-là, les détectives', 'finir', 'finirent', 'la grande enquête de l\'été et fêtèrent leur succès.', '« Ce jour-là » et « fêtèrent » : passé simple. « Finir » avec « ils » donne -irent : finirent.'),
    S('c8-mys-203', 2, T, 'Soudain, Anna', 'prendre', 'prit', 'la lettre et la lut à voix haute.', '« Soudain » annonce une action brève : passé simple. « Prendre » avec « elle » donne prit, en -it.'),
    S('c8-mys-204', 2, T, 'Alors les jumelles', 'répondre', 'répondirent', 'à l\'énigme en même temps et éclatèrent de rire.', '« Alors » et « éclatèrent » : récit au passé simple. « Répondre » avec « elles » donne -irent : répondirent.'),
    S('c8-mys-205', 2, T, 'Tout à coup, le chien', 'courir', 'courut', 'vers le buisson où dormait le chaton disparu.', '« Tout à coup » annonce une action soudaine : passé simple. « Courir » avec « il » donne courut, en -ut.'),
    S('c8-mys-206', 2, T, 'Ce soir-là, nous', 'lire', 'lûmes', 'le carnet secret de tante Agathe, puis nous allâmes dormir.', '« Ce soir-là » et « nous allâmes » : passé simple. Avec « nous », « lire » donne lûmes, avec un accent.'),
    S('c8-mys-207', 2, T, 'Alors l\'enquêtrice', 'écrire', 'écrivit', 'la solution au tableau et posa sa craie.', '« Alors » et « posa » montrent un récit au passé simple. « Écrire » avec « elle » donne écrivit.'),
    S('c8-mys-208', 2, T, 'Soudain, je', 'voir', 'vis', 'une flèche sur le mur du préau, et je la suivis.', '« Soudain » et « je la suivis » : passé simple. « Voir » avec « je » donne vis, en -is.'),
    S('c8-mys-209', 2, T, 'Le lendemain, Paul et Zoé', 'rendre', 'rendirent', 'la loupe à la maîtresse et la remercièrent.', '« Remercièrent » est au passé simple, ce verbe aussi. « Rendre » avec « ils » donne -irent : rendirent.'),
    S('c8-mys-210', 2, T, 'À cet instant, Lina', 'bondir', 'bondit', 'de joie : elle tenait la clé du mystère !', '« À cet instant » montre une action soudaine : passé simple. « Bondir » est comme « finir » : elle bondit.'),

    // Palier 3 : saisie, je et nous, passés simples en -ut et -urent
    S('c8-mys-301', 3, T, 'Ce matin-là, Malo', 'recevoir', 'reçut', 'une lettre codée et la décoda aussitôt.', '« Décoda » est au passé simple : ce verbe aussi. « Recevoir » donne reçut, avec une cédille devant le u.'),
    S('c8-mys-302', 3, T, 'Soudain, nous', 'entendre', 'entendîmes', 'trois petits coups à la porte : c\'était Mamie !', '« Soudain » annonce une action brève : passé simple. Avec « nous », « entendre » donne -îmes : entendîmes.'),
    S('c8-mys-303', 3, T, 'Alors l\'inspecteur', 'mettre', 'mit', 'ses lunettes et lut le message.', '« Alors » et « lut » montrent un récit au passé simple. « Mettre » avec « il » donne mit, en -it.'),
    S('c8-mys-304', 3, T, 'Tout à coup, Lou', 'savoir', 'sut', 'où se cachait le dernier indice.', '« Tout à coup » montre une action soudaine : passé simple. « Savoir » avec « elle » donne sut, en -ut.'),
    S('c8-mys-305', 3, T, 'Ce jour-là, les enquêteurs', 'vouloir', 'voulurent', 'percer le secret du vieux phare, et ils y parvinrent.', '« Ce jour-là » et « parvinrent » : passé simple. « Vouloir » avec « ils » donne voulurent, en -urent.'),
    S('c8-mys-306', 3, T, 'Alors j\'', 'ouvrir', 'ouvris', 'le coffret et découvris une carte au trésor.', '« Alors » et « découvris » montrent une suite d\'actions : passé simple. « Ouvrir » avec « je » donne ouvris.'),
    S('c8-mys-307', 3, T, 'Soudain, les enfants', 'pouvoir', 'purent', 'lire le message : Papa venait d\'allumer la lampe ultraviolette.', '« Soudain » annonce une action brève : passé simple. « Pouvoir » avec « ils » donne purent, en -urent.'),
    S('c8-mys-308', 3, T, 'Ce soir-là, Jade', 'dire', 'dit', 'le mot de passe, et la porte du club s\'ouvrit.', '« S\'ouvrit » est au passé simple, ce verbe aussi. « Dire » avec « elle » donne dit, en -it.'),
    S('c8-mys-309', 3, T, 'Tout à coup, nous', 'apercevoir', 'aperçûmes', 'une lumière dans la cabane : nos amis nous attendaient !', '« Tout à coup » montre une action soudaine. « Apercevoir » avec « nous » : aperçûmes, cédille et accent.'),
    S('c8-mys-310', 3, T, 'Alors les deux enquêtrices', 'descendre', 'descendirent', 'au jardin et suivirent les traces de pas.', '« Alors » et « suivirent » : récit au passé simple. « Descendre » avec « elles » donne -irent.'),

    // Palier 4 : saisie, venir, tenir, être, avoir et faire
    S('c8-mys-401', 4, T, 'Soudain, le chat disparu', 'revenir', 'revint', 'en ronronnant sur le rebord de la fenêtre, et Mila l\'embrassa.', '« Soudain » et « embrassa » : passé simple. « Revenir » se conjugue comme « venir » : il revint, en -int.'),
    S('c8-mys-402', 4, T, 'Ce jour-là, après mille essais, Louise et son frère', 'tenir', 'tinrent', 'enfin la clé du coffre et l\'ouvrirent.', 'Deux sujets, Louise et son frère : « ils ». « Tenir » se conjugue comme « venir » : ils tinrent, comme ils vinrent.'),
    S('c8-mys-403', 4, T, 'Tout à coup, Hugo, qui fouillait le grenier avec ses cousins,', 'avoir', 'eut', 'une idée lumineuse et fila chercher une lampe.', 'Piège : « ses cousins » est juste avant le verbe, mais qui eut l\'idée ? Hugo, au singulier : il eut, en -ut.'),
    S('c8-mys-404', 4, T, 'Ce soir-là, la fête des enquêteurs et de leurs familles', 'être', 'fut', 'une réussite, et chacun reçut une médaille.', 'Qu\'est-ce qui fut une réussite ? la fête, au singulier, pas « leurs familles ». « Être » avec « elle » : fut.', { variants: ['était'] }),
    S('c8-mys-405', 4, T, 'Alors, sans un bruit, chacun des enfants', 'faire', 'fit', 'le tour du jardin, et l\'un d\'eux trouva l\'indice.', 'Piège : « chacun » est au singulier, même suivi de « des enfants ». « Faire » avec « il » donne fit, en -it.'),
    S('c8-mys-406', 4, T, 'Soudain, mes cousines', 'venir', 'vinrent', 'nous chercher : le jeu de piste commençait !', '« Soudain » annonce une action brève. « Venir » avec « elles » donne vinrent : radical vin- et -rent.'),
    S('c8-mys-407', 4, T, 'Ce matin-là, grâce à la loupe, nous', 'être', 'fûmes', 'les premiers à voir la cachette, et nous criâmes.', '« Nous criâmes » est au passé simple, ce verbe aussi. « Être » avec « nous » donne fûmes, avec un accent.'),
    S('c8-mys-408', 4, T, 'Tout à coup, Lila et moi', 'faire', 'fîmes', 'une découverte : la clé était collée sous la table !', '« Lila et moi » vaut « nous ». « Faire » avec « nous » donne fîmes, avec un accent circonflexe sur le i.'),
    S('c8-mys-409', 4, T, 'Alors le chef des détectives et son assistante', 'avoir', 'eurent', 'la réponse et applaudirent très fort.', 'Deux sujets, le chef et son assistante : « ils », comme « applaudirent ». « Avoir » avec « ils » donne eurent.'),
    S('c8-mys-410', 4, T, 'Ce jour-là, nous', 'tenir', 'tînmes', 'notre promesse et rendîmes le trésor au musée.', '« Rendîmes » est au passé simple, ce verbe aussi. « Tenir » avec « nous » donne tînmes, avec un accent.')
  ]);
})();
