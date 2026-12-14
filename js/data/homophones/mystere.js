/** Thème mystère : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mystere';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-mys-101', 1, T, 'Lina', 'a', 'repéré une empreinte de botte près de la fenêtre.'),
    A('h1-mys-102', 1, T, 'Sherlock Holmes', 'a', 'rangé sa loupe dans son bureau de Baker Street.'),
    A('h1-mys-103', 1, T, 'Ce vieux coffre', 'a', 'une serrure en forme de lune.'),
    A('h1-mys-104', 1, T, 'Le message secret était caché', 'à', 'l\'intérieur d\'une horloge.'),
    A('h1-mys-105', 1, T, 'Les jeunes enquêteurs ont rendez-vous', 'à', 'dix heures devant la bibliothèque.'),
    A('h1-mys-106', 1, T, 'Ce passage secret conduit directement', 'à', 'la salle des archives.'),
    A('h1-mys-107', 1, T, 'Avec ta loupe, tu', 'as', 'remarqué un détail que personne n\'avait vu.'),
    A('h1-mys-108', 1, T, 'Est-ce que tu', 'as', 'gardé le plan du labyrinthe ?'),
    A('h1-mys-109', 1, T, '', 'Ah', '! Le code du cadenas était donc la date d\'anniversaire de Mamie.'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-mys-201', 2, T, 'Le vieux coffre du grenier', 'est', 'fermé par un cadenas à trois chiffres.'),
    E('h1-mys-202', 2, T, 'La solution de cette énigme si compliquée', 'est', 'écrite à l\'encre invisible.'),
    E('h1-mys-203', 2, T, 'Volé il y a deux ans, le tableau', 'est', 'enfin de retour au musée !'),
    E('h1-mys-204', 2, T, 'Depuis ce matin, Zoé', 'et', 'son cousin suivent les traces de pas dans la neige.'),
    E('h1-mys-205', 2, T, 'Le détective sort sa loupe de sa poche', 'et', 'examine la poignée de la porte.'),
    E('h1-mys-206', 2, T, 'Sur la carte ancienne, on distingue une rivière sinueuse', 'et', 'une croix rouge.'),
    E('h1-mys-207', 2, T, 'Avec ton imperméable et tes lunettes noires, tu', 'es', 'le parfait détective de la classe.'),
    E('h1-mys-208', 2, T, 'Après une heure de réflexion, j\'', 'ai', 'enfin compris le sens de cette devinette.'),
    E('h1-mys-209', 2, T, 'Le suspect', 'est', 'en réalité le chat du voisin, qui adore les pelotes de laine !'),

    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-mys-301', 3, T, 'Le gardien du musée, qui fait sa ronde chaque nuit,', 'a', 'remarqué que la statue avait changé de place.'),
    A('h1-mys-302', 3, T, 'D\'après le vieux manuscrit, le souterrain débute', 'à', 'gauche de la monumentale cheminée.'),
    E('h1-mys-303', 3, T, 'Le plan, que nous cherchions depuis des semaines,', 'est', 'dessiné au dos d\'une vieille affiche de cirque.'),
    E('h1-mys-304', 3, T, 'Les indices laissés par le cambrioleur sont minuscules', 'et', 'remarquablement dissimulés.'),
    A('h1-mys-305', 3, T, 'Chaque énigme résolue par les participants donne droit', 'à', 'un fragment du puzzle final.'),
    E('h1-mys-306', 3, T, 'Avec ce dernier indice, tu n\'', 'es', 'plus très loin de la vérité.'),
    A('h1-mys-307', 3, T, 'Mon frère aîné, passionné de messages codés,', 'a', 'inventé un alphabet secret composé de symboles.'),
    E('h1-mys-308', 3, T, 'Ce code, imaginé par un horloger excentrique,', 'est', 'si ingénieux que personne ne l\'a encore percé.'),
    E('h1-mys-309', 3, T, 'La lettre anonyme déposée sur le bureau sent la lavande', 'et', 'porte un sceau doré.'),

    // Palier 4 : pièges
    A('h1-mys-401', 4, T, 'Notre équipe a', 'à', 'retrouver la clé avant la fin de la chasse au trésor.'),
    E('h1-mys-402', 4, T, 'C\'', 'est', 'grâce à une miette de biscuit que l\'enquêtrice a trouvé la piste.'),
    A('h1-mys-403', 4, T, '', 'À', 'force de patience, Hugo a reconstitué la carte déchirée.'),
    A('h1-mys-404', 4, T, 'L\'inspectrice suit', 'à', 'la fois deux pistes très différentes.'),
    E('h1-mys-405', 4, T, 'Est-ce que le trésor', 'est', 'vraiment enterré sous le vieux chêne ?'),
    E('h1-mys-406', 4, T, 'Toi qui', 'es', 'si observateur, as-tu remarqué la tache d\'encre sur la nappe ?', 'Après « toi qui », le verbe s\'accorde avec « toi » : on dit « tu es », donc « es ».'),
    A('h1-mys-407', 4, T, 'Elle', 'a', 'à peine ouvert la boîte qu\'une petite musique se met à jouer.'),
    E('h1-mys-408', 4, T, 'Qui', 'est', 'l\'auteur de ce mystérieux billet glissé sous la porte ?'),
    E('h1-mys-409', 4, T, 'J\'', 'ai', 'cherché partout, et la clé était dans ma poche !')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-mys-101', 1, T, 'Les empreintes', 'sont', 'encore fraîches dans la boue.'),
    S('h2-mys-102', 1, T, 'Le magicien cherche', 'son', 'lapin, qui s\'est caché dans une valise.'),
    O('h2-mys-103', 1, T, 'Dans Émile et les Détectives, des enfants', 'ont', 'pris en chasse un voleur.'),
    O('h2-mys-104', 1, T, 'Dans ce manoir,', 'on', 'raconte qu\'une pièce secrète existe.'),
    S('h2-mys-105', 1, T, 'Ces vieux parchemins', 'sont', 'couverts de symboles étranges.'),
    O('h2-mys-106', 1, T, 'Les détectives', 'ont', 'interrogé le jardinier.'),
    S('h2-mys-107', 1, T, 'Chaque espion a', 'son', 'propre mot de passe.'),
    O('h2-mys-108', 1, T, 'Avec une lampe de poche,', 'on', 'voit apparaître des lettres sur le mur.'),
    O('h2-mys-109', 1, T, 'Mes voisines', 'ont', 'retrouvé le perroquet qui s\'était envolé.'),

    // Palier 2 : son / sont
    S('h2-mys-201', 2, T, 'Avant de quitter le navire, le capitaine a caché', 'son', 'précieux journal de bord dans un double fond.'),
    S('h2-mys-202', 2, T, 'Les deux statues de l\'entrée', 'sont', 'parfaitement identiques, sauf un minuscule détail.'),
    S('h2-mys-203', 2, T, 'Malgré le grincement des volets, Arthur garde', 'son', 'calme et observe chaque indice.'),
    S('h2-mys-204', 2, T, 'Les lettres reçues par le notaire', 'sont', 'toutes tapées à la machine à écrire.'),
    S('h2-mys-205', 2, T, 'Grâce à un indice, Léa a retrouvé', 'son', 'bracelet perdu.'),
    S('h2-mys-206', 2, T, 'Les codes de ce jeu', 'sont', 'de plus en plus difficiles.'),
    S('h2-mys-207', 2, T, 'Avant d\'entrer dans le manoir, le détective ajuste', 'son', 'vieux chapeau et sort sa loupe.'),
    S('h2-mys-208', 2, T, 'Mes carnets d\'enquête', 'sont', 'rangés dans une boîte à chaussures.'),
    S('h2-mys-209', 2, T, 'Le perroquet répète', 'son', 'mot de passe à tous les visiteurs.'),

    // Palier 3 : on / ont
    O('h2-mys-301', 3, T, 'Les élèves de CM2, passionnés de romans policiers,', 'ont', 'créé une agence de détectives dans la cour.'),
    O('h2-mys-302', 3, T, 'Quand', 'on', 'l\'éclaire à la bougie, la tache dessine une flèche.'),
    O('h2-mys-303', 3, T, 'Pour mon anniversaire, mes parents m\'', 'ont', 'organisé une chasse au trésor dans tout le quartier.'),
    O('h2-mys-304', 3, T, 'Sur ce parchemin jauni par les siècles,', 'on', 'devine encore le contour d\'une île.'),
    O('h2-mys-305', 3, T, 'Les archéologues venus du Caire', 'ont', 'enfin déchiffré une inscription très ancienne.'),
    O('h2-mys-306', 3, T, '', 'On', 'n\'entend plus le tic-tac qui résonnait derrière le tableau.'),
    O('h2-mys-307', 3, T, 'Mes cousines, qui adorent les casse-tête,', 'ont', 'inventé une devinette que personne ne résout.'),
    O('h2-mys-308', 3, T, 'Pour ouvrir la porte dérobée de la bibliothèque,', 'on', 'doit tirer sur le troisième livre.'),
    O('h2-mys-309', 3, T, 'Les deux écritures, les enquêteuses les', 'ont', 'comparées à la loupe.'),

    // Palier 4 : pièges
    S('h2-mys-401', 4, T, 'Ces traces de pas', 'sont', '-elles celles du facteur ?'),
    O('h2-mys-402', 4, T, '', 'Ont', '-ils trouvé la sortie du labyrinthe ?'),
    S('h2-mys-403', 4, T, 'Les enquêteurs', 'sont', 'allés interroger le boulanger.'),
    S('h2-mys-404', 4, T, 'Pendant', 'son', 'enquête, Inès a rempli trois carnets.'),
    O('h2-mys-405', 4, T, 'Ma sœur et moi,', 'on', 'a décodé le message en un quart d\'heure.'),
    O('h2-mys-406', 4, T, 'Le détective pense qu\'', 'on', 'lui cache une surprise.'),
    O('h2-mys-407', 4, T, 'Voici le passage secret qu\'', 'ont', 'découvert les jumeaux en jouant à cache-cache.', 'Le sujet est placé après le verbe : « les jumeaux ont découvert », donc « ont ».'),
    S('h2-mys-408', 4, T, 'La détective relit', 'son', 'ancienne affaire, toujours pas résolue.'),
    O('h2-mys-409', 4, T, 'Les deux enquêtrices', 'ont', 'eu la même idée au même moment.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-mys-101', 1, T, 'Préfères-tu les énigmes', 'ou', 'les codes secrets ?'),
    U('h3-mys-102', 1, T, 'Personne ne sait', 'où', 'le pirate a enterré son coffre.'),
    C('h3-mys-103', 1, T, 'Rouletabille', 'se', 'penche sur l\'énigme.'),
    C('h3-mys-104', 1, T, '', 'Ce', 'vieux grimoire contient une recette de potion pour rire.'),
    U('h3-mys-105', 1, T, 'La clé est-elle dans le tiroir', 'ou', 'sous le tapis ?'),
    U('h3-mys-106', 1, T, 'Voici la cabane', 'où', 'notre club se réunit chaque mercredi.'),
    C('h3-mys-107', 1, T, 'Les deux espions', 'se', 'donnent rendez-vous près de la fontaine.'),
    C('h3-mys-108', 1, T, 'Qui a écrit', 'ce', 'message à l\'envers ?'),
    U('h3-mys-109', 1, T, '', 'Où', 'mène ce passage secret ?'),
    C('h3-mys-110', 1, T, 'Le chat de la voisine', 'se', 'cache toujours dans la même malle.'),

    // Palier 2 : ou / où
    U('h3-mys-201', 2, T, 'Le message trouvé dans la bouteille est-il écrit en anglais', 'ou', 'en espagnol ?'),
    U('h3-mys-202', 2, T, 'Je me demande', 'où', 'mène cet escalier en colimaçon.'),
    U('h3-mys-203', 2, T, 'Pour ouvrir ce coffre ancien, faut-il tourner la clé vers la droite', 'ou', 'vers la gauche ?'),
    U('h3-mys-204', 2, T, 'Nous avons trouvé la grotte', 'où', 'dormait le vieux coffre.'),
    U('h3-mys-205', 2, T, 'Le mot de passe est « soleil »', 'ou', '« lune », j\'ai oublié !'),
    U('h3-mys-206', 2, T, 'Le détective note dans son carnet', 'où', 'chaque indice a été trouvé.'),
    U('h3-mys-207', 2, T, 'Cette flèche est-elle un indice', 'ou', 'une fausse piste ?'),
    U('h3-mys-208', 2, T, 'Le musée', 'où', 'la statue a disparu ouvre ses portes aux enquêteurs.'),
    U('h3-mys-209', 2, T, 'Demain, nous chercherons le grimoire dans le grenier', 'ou', 'peut-être dans la cave.'),
    U('h3-mys-210', 2, T, 'Sur la carte, une croix rouge indique', 'où', 'creuser.'),

    // Palier 3 : ce / se
    C('h3-mys-301', 3, T, 'Selon l\'inspectrice, tous les indices de l\'affaire', 'se', 'trouvent dans la même pièce.'),
    C('h3-mys-302', 3, T, 'Qui a bien pu dessiner', 'ce', 'gigantesque labyrinthe sur le mur du grenier ?'),
    C('h3-mys-303', 3, T, 'Chaque soir, le gardien du phare', 'se', 'promène sur la jetée avec sa lanterne.'),
    C('h3-mys-304', 3, T, '', 'Ce', 'mystérieux cadenas en laiton possède quatre roulettes chiffrées.'),
    C('h3-mys-305', 3, T, 'Les deux détectives ne', 'se', 'quittent plus depuis le début de l\'enquête.'),
    C('h3-mys-306', 3, T, 'Le mystère de', 'ce', 'portrait aux yeux mobiles intrigue tout le village.'),
    C('h3-mys-307', 3, T, 'Le voleur de biscuits, pourtant très prudent,', 'se', 'trahit à cause des miettes !'),
    C('h3-mys-308', 3, T, 'Depuis des siècles, personne n\'a osé ouvrir', 'ce', 'coffre rouillé.'),
    C('h3-mys-309', 3, T, 'Peu à peu, les pièces du puzzle', 'se', 'mettent en place.'),
    C('h3-mys-310', 3, T, 'Pendant', 'ce', 'temps, Max recopie le code secret.'),

    // Palier 4 : pièges
    U('h3-mys-401', 4, T, 'Je me souviens du jour', 'où', 'nous avons trouvé la première pièce du trésor.'),
    U('h3-mys-402', 4, T, 'Par', 'où', 'le voleur a-t-il pu s\'enfuir, puisque toutes les fenêtres sont fermées ?', 'Après « par », « où » indique un lieu (par quel endroit ?) : il prend un accent.'),
    C('h3-mys-403', 4, T, 'Les détectives font une pause pour', 'se', 'reposer un peu.'),
    C('h3-mys-404', 4, T, 'Raconte-moi', 'ce', 'que tu as vu par le trou de la serrure.'),
    C('h3-mys-405', 4, T, 'Note bien', 'ce', 'qui est écrit au dos de la carte.'),
    U('h3-mys-406', 4, T, 'Au moment', 'où', 'la pendule sonne, un tiroir secret s\'ouvre.'),
    C('h3-mys-407', 4, T, 'Les espions', 'se', 'sont déguisés en jardiniers pour entrer dans le parc.', 'Au passé composé, « se » reste devant l\'auxiliaire : ils se déguisent, ils se sont déguisés.'),
    U('h3-mys-408', 4, T, 'Choisis la porte bleue', 'ou', 'la verte, mais pas les deux !'),
    C('h3-mys-409', 4, T, '', 'Ce', 'sont les empreintes du chat, et non celles d\'un cambrioleur !', 'Ici, « ce » veut dire « cela » et montre les empreintes. « Se » ne s\'emploie qu\'avec un verbe pronominal, comme « se cacher ».'),
    U('h3-mys-410', 4, T, 'D\'', 'où', 'vient cette mystérieuse plume bleue ?')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-mys-101', 1, T, 'Zoé déplie', 'la', 'carte ancienne avec précaution.'),
    L('h4-mys-102', 1, T, 'Cette énigme est difficile, mais Nina', 'la', 'résoudra.'),
    L('h4-mys-103', 1, T, 'Le hibou du jardin garde', 'la', 'clé du coffre dans son nid.'),
    L('h4-mys-104', 1, T, 'Le parchemin ? Le professeur', 'l\'a', 'déchiffré en une heure.'),
    L('h4-mys-105', 1, T, 'Ce mystère, Léo', 'l\'a', 'résolu avant tout le monde.'),
    L('h4-mys-106', 1, T, 'Le trésor est enterré', 'là', ', sous le grand saule.'),
    L('h4-mys-107', 1, T, 'Le détective est passé par', 'là', 'avant nous.'),
    L('h4-mys-108', 1, T, 'Les empreintes s\'arrêtent', 'là', ', au pied du mur.'),
    L('h4-mys-109', 1, T, 'Après cette longue chasse au trésor, Paul se sent', 'las', 'mais ravi.'),
    L('h4-mys-110', 1, T, 'Elle ouvre', 'la', 'boîte à musique et trouve un billet.'),

    // Palier 2 : la / l'a / là
    L('h4-mys-201', 2, T, 'Ce code secret, Sam', 'l\'a', 'trouvé dans une bouteille échouée sur la plage.'),
    L('h4-mys-202', 2, T, 'Avant de partir, Clara range soigneusement', 'la', 'loupe dans son cartable.'),
    L('h4-mys-203', 2, T, 'Le dessin ? Ma sœur', 'l\'a', 'caché sous son oreiller.'),
    L('h4-mys-204', 2, T, 'Ne bouge pas et attends-moi', 'là', ', près de la statue du jardin.'),
    L('h4-mys-205', 2, T, 'La lettre codée, je', 'la', 'relis pour la dixième fois.'),
    L('h4-mys-206', 2, T, 'L\'indice se cachait', 'là', 'depuis le début !'),
    L('h4-mys-207', 2, T, 'Le passage secret ? Le jardinier', 'l\'a', 'découvert par hasard.'),
    L('h4-mys-208', 2, T, 'Sous la pluie battante, le détective suit', 'la', 'piste jusqu\'au vieux moulin.'),
    L('h4-mys-209', 2, T, 'Nous avons cherché', 'là', 'où le vieux plan indiquait une croix.'),
    L('h4-mys-210', 2, T, 'La porte secrète s\'ouvre dès qu\'on', 'la', 'pousse doucement.'),

    // Palier 3 : leur / leurs
    R('h4-mys-301', 3, T, 'Le guide raconte aux visiteurs l\'histoire du diamant, puis il', 'leur', 'montre la vitrine vide.'),
    R('h4-mys-302', 3, T, 'Quand les enfants arrivent, la détective', 'leur', 'montre l\'empreinte mystérieuse.'),
    R('h4-mys-303', 3, T, 'Les jumelles ont caché', 'leurs', 'plus précieux messages secrets dans des coquillages.'),
    R('h4-mys-304', 3, T, 'Les deux détectives poursuivent', 'leur', 'enquête au bord du lac.', 'Devant un nom au singulier (une seule enquête), « leur » ne prend pas de s.'),
    R('h4-mys-305', 3, T, 'Ce magicien', 'leur', 'a promis de révéler son secret.'),
    R('h4-mys-306', 3, T, 'À la fin de chaque journée, les enquêteurs comparent', 'leurs', 'nombreuses notes.'),
    R('h4-mys-307', 3, T, 'Les explorateurs déroulent', 'leur', 'carte au trésor sur la table.', 'Devant un nom au singulier (une seule carte), « leur » ne prend pas de s.'),
    R('h4-mys-308', 3, T, 'Si mes amis se perdent, je', 'leur', 'envoie le plan du labyrinthe.'),
    R('h4-mys-309', 3, T, 'Les petits espions du quartier cachent', 'leurs', 'déguisements sous une vieille bâche du grenier.'),
    R('h4-mys-310', 3, T, 'Mes voisins ont enfin retrouvé', 'leur', 'tortue, cachée sous une feuille de salade !', 'Devant un nom au singulier (une seule tortue), « leur » ne prend pas de s.'),

    // Palier 4 : pièges, tout mélangé
    L('h4-mys-401', 4, T, 'Le détective observe la statue : il', 'la', 'regarde sous tous les angles.'),
    L('h4-mys-402', 4, T, 'Le tableau ? Le gardien', 'l\'a', 'regardé pendant des heures sans voir le détail.'),
    L('h4-mys-403', 4, T, '', 'Là', '-bas, derrière la colline, se trouve la grotte aux énigmes.'),
    R('h4-mys-404', 4, T, 'Mes camarades cherchaient le code : je', 'leur', 'ai donné un petit indice.'),
    R('h4-mys-405', 4, T, 'Les habitants du village étaient inquiets, alors on', 'leur', 'a rendu la cloche disparue.'),
    L('h4-mys-406', 4, T, 'La porte du grenier ? Un courant d\'air', 'l\'a', 'refermée derrière nous.', 'On peut dire « un courant d\'air l\'avait refermée » : c\'est « l\'a ». Le participe « refermée » s\'accorde avec « la porte », placée avant.'),
    L('h4-mys-407', 4, T, 'La boussole de Léo ? Je', 'la', 'lui ai rendue ce matin.', 'On ne peut pas remplacer par « l\'avait » : c\'est le pronom « la » (la boussole), suivi de « lui ai rendue ».'),
    R('h4-mys-408', 4, T, 'Les visiteurs posent mille questions : les détectives', 'leur', 'présentent fièrement leurs découvertes.', 'Devant un verbe, « leur » est un pronom personnel (= à eux) : il ne prend jamais de s.'),
    R('h4-mys-409', 4, T, 'Les jumeaux partagent', 'leur', 'chambre, où se cache un passage secret.', 'Devant un nom au singulier (une seule chambre), « leur » ne prend pas de s.'),
    L('h4-mys-410', 4, T, 'Ce jour-', 'là', ', personne ne se doutait que le coffre était vide.', 'Dans « ce jour-là », « là » renforce le nom et désigne un moment précis : il garde son accent.')
  ]);
})();
