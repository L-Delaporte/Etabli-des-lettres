/** Thème sport : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'sport';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-spo-101', 1, T, 'La nageuse', 'a', 'battu son record personnel.'),
    A('h1-spo-102', 1, T, 'Notre club de rugby', 'a', 'gagné le tournoi régional.'),
    A('h1-spo-103', 1, T, 'L\'arbitre', 'a', 'sifflé la fin de la première mi-temps.'),
    A('h1-spo-104', 1, T, 'Le départ de la course est donné', 'à', 'neuf heures précises.'),
    A('h1-spo-105', 1, T, 'Mon frère joue', 'à', 'la pétanque avec notre grand-père.'),
    A('h1-spo-106', 1, T, 'Le stade se trouve', 'à', 'côté de la piscine.'),
    A('h1-spo-107', 1, T, 'Tu', 'as', 'réussi ton premier saut sur le trampoline !'),
    A('h1-spo-108', 1, T, 'Est-ce que tu', 'as', 'pensé à prendre ta gourde ?'),
    A('h1-spo-109', 1, T, '', 'Ah', ', quel magnifique panier à trois points !'),

    // Palier 2 : QCM et / est / es / ai
    E('h1-spo-201', 2, T, 'Le terrain de basket', 'est', 'tout neuf cette année.'),
    E('h1-spo-202', 2, T, 'La gymnaste', 'est', 'concentrée avant son passage à la poutre.'),
    E('h1-spo-203', 2, T, 'Le Tour de France', 'est', 'une course cycliste très célèbre.'),
    E('h1-spo-204', 2, T, 'Le fair-play', 'est', 'aussi important que la victoire.'),
    E('h1-spo-205', 2, T, 'Il faut une raquette', 'et', 'des balles pour jouer au tennis.'),
    E('h1-spo-206', 2, T, 'Les judokas se saluent', 'et', 'commencent leur entraînement.'),
    E('h1-spo-207', 2, T, 'Le basket', 'et', 'le handball se jouent en salle.'),
    E('h1-spo-208', 2, T, 'Tu', 'es', 'la meilleure gardienne de notre équipe !'),
    E('h1-spo-209', 2, T, 'J\'', 'ai', 'appris à nager le crawl cet été.'),

    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-spo-301', 3, T, 'Le cycliste', 'a', 'changé de vitesse avant la montée.'),
    A('h1-spo-302', 3, T, 'La patinoire ouvre ses portes', 'à', 'quatorze heures.'),
    E('h1-spo-303', 3, T, 'Le ballon de rugby', 'est', 'de forme ovale.'),
    E('h1-spo-304', 3, T, 'Elle prend son élan', 'et', 'saute par-dessus la barre.'),
    A('h1-spo-305', 3, T, 'Ce soir, nous regardons le match', 'à', 'la télévision.'),
    E('h1-spo-306', 3, T, 'La piscine du quartier', 'est', 'ouverte jusqu\'à vingt heures.'),
    A('h1-spo-307', 3, T, 'Notre équipe', 'a', 'remporté trois matchs de suite.'),
    E('h1-spo-308', 3, T, 'Tu', 'es', 'vraiment doué au tennis de table !'),
    A('h1-spo-309', 3, T, 'Tu', 'as', 'fait un très beau plongeon.'),

    // Palier 4 : pièges, saisie
    A('h1-spo-401', 4, T, 'Mon équipe', 'a', 'à jouer deux matchs ce week-end.'),
    A('h1-spo-402', 4, T, '', 'À', 'la mi-temps, les joueuses boivent un peu d\'eau.'),
    E('h1-spo-403', 4, T, 'C\'', 'est', 'la première fois que je fais du ski.'),
    E('h1-spo-404', 4, T, 'Elle est à la fois rapide', 'et', 'très endurante.'),
    A('h1-spo-405', 4, T, 'Il est', 'à', 'la fois arbitre et entraîneur du club.'),
    E('h1-spo-406', 4, T, '', 'Est', '-ce que le match commence bientôt ?'),
    A('h1-spo-407', 4, T, 'Le gardien', 'a', 'arrêté le penalty à la dernière minute.'),
    E('h1-spo-408', 4, T, 'Le skieur est parti vite', 'et', 'il est arrivé premier.'),
    A('h1-spo-409', 4, T, 'Il a appris', 'à', 'faire du vélo à cinq ans.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-spo-101', 1, T, 'Les vestiaires', 'sont', 'juste à côté du gymnase.'),
    S('h2-spo-102', 1, T, 'Les deux équipes', 'sont', 'à égalité à la mi-temps.'),
    S('h2-spo-103', 1, T, 'La skieuse ajuste', 'son', 'casque avant la descente.'),
    S('h2-spo-104', 1, T, 'Chaque coureur accroche', 'son', 'dossard sur son maillot.'),
    O('h2-spo-105', 1, T, 'Au club de judo,', 'on', 'salue toujours le tatami.'),
    O('h2-spo-106', 1, T, 'Pendant l\'échauffement,', 'on', 'court trois tours de piste.'),
    O('h2-spo-107', 1, T, 'Les cyclistes', 'ont', 'franchi la ligne d\'arrivée ensemble.'),
    O('h2-spo-108', 1, T, 'Les supportrices', 'ont', 'préparé une grande banderole.'),
    O('h2-spo-109', 1, T, 'Mes cousines', 'ont', 'gagné le tournoi de badminton.'),

    // Palier 2 : son / sont, saisie
    S('h2-spo-201', 2, T, 'Les nageurs', 'sont', 'prêts à plonger.'),
    S('h2-spo-202', 2, T, 'Le basketteur dribble avec', 'son', 'ballon orange.'),
    S('h2-spo-203', 2, T, 'Les chaussures de foot', 'sont', 'équipées de crampons.'),
    S('h2-spo-204', 2, T, 'Mon amie range', 'son', 'kimono de judo dans un sac.'),
    S('h2-spo-205', 2, T, 'Les arbitres', 'sont', 'arrivés sur le terrain.'),
    S('h2-spo-206', 2, T, 'Le grimpeur vérifie', 'son', 'baudrier avant de monter.'),
    S('h2-spo-207', 2, T, 'Les Jeux olympiques d\'été', 'sont', 'organisés tous les quatre ans.'),
    S('h2-spo-208', 2, T, 'Ma sœur a gagné', 'son', 'premier match de tennis.'),
    S('h2-spo-209', 2, T, 'Les gymnastes', 'sont', 'souples comme des chats.'),

    // Palier 3 : on / ont, saisie
    O('h2-spo-301', 3, T, 'Les joueurs', 'ont', 'serré la main de leurs adversaires.'),
    O('h2-spo-302', 3, T, 'Au ski,', 'on', 'apprend d\'abord à freiner en chasse-neige.'),
    O('h2-spo-303', 3, T, 'Les grimpeuses', 'ont', 'atteint le haut du mur d\'escalade.'),
    O('h2-spo-304', 3, T, 'Dans notre équipe,', 'on', 'encourage toujours celui qui rate.'),
    O('h2-spo-305', 3, T, 'Les athlètes', 'ont', 'reçu leur médaille sur le podium.'),
    O('h2-spo-306', 3, T, 'Au tennis,', 'on', 'compte les points d\'une drôle de façon : 15, 30, 40.'),
    O('h2-spo-307', 3, T, 'Mes parents', 'ont', 'inscrit ma petite sœur au club de gym.'),
    O('h2-spo-308', 3, T, 'Si', 'on', 'veut progresser, il faut s\'entraîner régulièrement.'),
    O('h2-spo-309', 3, T, 'Les joueuses de rugby', 'ont', 'marqué un superbe essai.'),

    // Palier 4 : pièges, saisie
    S('h2-spo-401', 4, T, 'Les marathoniens', 'sont', '-ils déjà arrivés ?'),
    O('h2-spo-402', 4, T, '', 'Ont', '-elles gagné la médaille d\'or ?'),
    S('h2-spo-403', 4, T, 'Mes amies', 'sont', 'allées au gymnase à vélo.'),
    S('h2-spo-404', 4, T, 'La capitaine félicite', 'son', 'équipe après la victoire.'),
    O('h2-spo-405', 4, T, 'Ma sœur et moi,', 'on', 'fait du roller tous les samedis.'),
    O('h2-spo-406', 4, T, 'Hier,', 'on', 'a fait une belle balade à vélo.'),
    O('h2-spo-407', 4, T, 'Le coach dit qu\'', 'on', 'doit boire souvent pendant l\'effort.'),
    S('h2-spo-408', 4, T, 'Les spectateurs', 'sont', 'venus nombreux pour la finale.'),
    O('h2-spo-409', 4, T, 'Les judokas', 'ont', 'eu leur ceinture jaune aujourd\'hui.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-spo-101', 1, T, 'Tu préfères le foot', 'ou', 'le basket ?'),
    U('h3-spo-102', 1, T, 'On jouera dehors', 'ou', 'dans le gymnase, selon la météo.'),
    U('h3-spo-103', 1, T, 'Sais-tu', 'où', 'se trouve la piscine municipale ?'),
    U('h3-spo-104', 1, T, 'Voici le stade', 'où', 'mon équipe s\'entraîne.'),
    C('h3-spo-105', 1, T, '', 'Ce', 'matin, nous avons couru dans le parc.'),
    C('h3-spo-106', 1, T, 'Regarde', 'ce', 'plongeur, il fait un saut parfait !'),
    C('h3-spo-107', 1, T, 'J\'ai acheté', 'ce', 'vélo pour faire le tour du lac.'),
    C('h3-spo-108', 1, T, 'Les joueuses', 'se', 'passent le ballon très vite.'),
    C('h3-spo-109', 1, T, 'Avant la course, le coureur', 'se', 'concentre en silence.'),
    C('h3-spo-110', 1, T, 'Le gymnaste', 'se', 'suspend aux anneaux.'),

    // Palier 2 : ou / où, saisie
    U('h3-spo-201', 2, T, 'Pour la natation, mets un bonnet', 'ou', 'attache bien tes cheveux.'),
    U('h3-spo-202', 2, T, 'Paris est la ville', 'où', 'se sont déroulés les Jeux olympiques de 2024.'),
    U('h3-spo-203', 2, T, 'Le gagnant recevra une coupe', 'ou', 'une médaille.'),
    U('h3-spo-204', 2, T, 'Le gymnase', 'où', 'nous jouons au volley est tout neuf.'),
    U('h3-spo-205', 2, T, 'Ce week-end, ma tante fera du ski de fond', 'ou', 'des raquettes.'),
    U('h3-spo-206', 2, T, 'Je ne sais plus', 'où', 'j\'ai rangé mes protège-tibias.'),
    U('h3-spo-207', 2, T, 'Tu peux faire une passe', 'ou', 'tirer directement au but.'),
    U('h3-spo-208', 2, T, 'Le refuge', 'où', 'nous dormons est au pied des pistes.'),
    U('h3-spo-209', 2, T, 'Tu viens au club à pied', 'ou', 'à vélo ?'),
    U('h3-spo-210', 2, T, 'La piste', 'où', 'je m\'entraîne mesure quatre cents mètres.'),

    // Palier 3 : ce / se, saisie
    C('h3-spo-301', 3, T, 'Les nageurs', 'se', 'rafraîchissent sous la douche après l\'entraînement.'),
    C('h3-spo-302', 3, T, '', 'Ce', 'tournoi de tennis réunit des joueurs du monde entier.'),
    C('h3-spo-303', 3, T, 'La gardienne', 'se', 'jette sur le côté pour arrêter le tir.'),
    C('h3-spo-304', 3, T, 'Mon cousin a gagné', 'ce', 'trophée à la fin de la saison.'),
    C('h3-spo-305', 3, T, 'Les cyclistes', 'se', 'relaient en tête du peloton.'),
    C('h3-spo-306', 3, T, 'Nous avons un match important', 'ce', 'samedi.'),
    C('h3-spo-307', 3, T, 'Le skieur', 'se', 'penche dans chaque virage.'),
    C('h3-spo-308', 3, T, 'Regarde comme', 'ce', 'cheval saute haut !'),
    C('h3-spo-309', 3, T, 'Les athlètes', 'se', 'félicitent les uns les autres.'),
    C('h3-spo-310', 3, T, 'Notre équipe a disputé', 'ce', 'match avec beaucoup de fair-play.'),

    // Palier 4 : pièges, saisie
    U('h3-spo-401', 4, T, 'Je me souviens du jour', 'où', 'j\'ai gagné ma première médaille.'),
    U('h3-spo-402', 4, T, '', 'Où', 'se déroule la prochaine étape du Tour ?'),
    C('h3-spo-403', 4, T, 'Les joueuses font une pause pour', 'se', 'reposer un peu.'),
    C('h3-spo-404', 4, T, 'Écoute bien', 'ce', 'que dit l\'arbitre.'),
    C('h3-spo-405', 4, T, 'Le fair-play, voilà', 'ce', 'qui rend le sport si beau.'),
    U('h3-spo-406', 4, T, 'À l\'instant', 'où', 'le coup de sifflet retentit, les coureurs s\'élancent.'),
    C('h3-spo-407', 4, T, 'Avant de', 'se', 'lancer, la gymnaste respire profondément.'),
    U('h3-spo-408', 4, T, 'Où vas-tu courir : au parc', 'ou', 'au stade ?'),
    C('h3-spo-409', 4, T, 'Les deux capitaines', 'se', 'serrent la main avant le coup d\'envoi.'),
    U('h3-spo-410', 4, T, 'Gagner', 'ou', 'perdre, l\'important est de bien jouer ensemble.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-spo-101', 1, T, 'Le capitaine soulève', 'la', 'coupe sous les applaudissements.'),
    L('h4-spo-102', 1, T, 'Elle attrape la balle et', 'la', 'renvoie de l\'autre côté du filet.'),
    L('h4-spo-103', 1, T, 'Le coureur passe', 'la', 'ligne d\'arrivée les bras levés.'),
    L('h4-spo-104', 1, T, 'La skieuse dévale', 'la', 'piste noire avec élégance.'),
    L('h4-spo-105', 1, T, 'Ce maillot, mon frère', 'l\'a', 'porté pendant toute la saison.'),
    L('h4-spo-106', 1, T, 'Le record du club ? Inès', 'l\'a', 'battu dimanche dernier.'),
    L('h4-spo-107', 1, T, 'Pose ton sac de sport', 'là', ', près du banc.'),
    L('h4-spo-108', 1, T, 'Les vestiaires sont', 'là', '-bas, au bout du couloir.'),
    L('h4-spo-109', 1, T, 'Le coach se tient', 'là', ', au bord du bassin, pour nous encourager.'),
    L('h4-spo-110', 1, T, 'Après trois heures de vélo, mon père, un peu', 'las', 'mais heureux, range son casque.'),

    // Palier 2 : la / l'a / là, saisie
    L('h4-spo-201', 2, T, 'Le maître-nageur surveille', 'la', 'piscine du haut de sa chaise.'),
    L('h4-spo-202', 2, T, 'Mon vélo ? Papa', 'l\'a', 'réparé hier soir.'),
    L('h4-spo-203', 2, T, 'Le club de tennis est juste', 'là', ', derrière la mairie.'),
    L('h4-spo-204', 2, T, 'Ma coéquipière me fait une belle passe et je', 'la', 'remercie.'),
    L('h4-spo-205', 2, T, 'Ce but magnifique, tout le stade', 'l\'a', 'applaudi.'),
    L('h4-spo-206', 2, T, 'Attendez-moi', 'là', 'pendant que je vais chercher les plots.'),
    L('h4-spo-207', 2, T, 'La grimpeuse atteint', 'la', 'dernière prise du mur.'),
    L('h4-spo-208', 2, T, 'Le premier essai du match, Hugo', 'l\'a', 'marqué en courant très vite.'),
    L('h4-spo-209', 2, T, 'Rendez-vous', 'là', 'où commence la piste cyclable.'),
    L('h4-spo-210', 2, T, 'Les joueurs écoutent', 'la', 'consigne de l\'entraîneuse.'),

    // Palier 3 : leur / leurs, saisie
    R('h4-spo-301', 3, T, 'Le moniteur de ski', 'leur', 'montre comment freiner.'),
    R('h4-spo-302', 3, T, 'Les joueuses ont soif : nous', 'leur', 'apportons des gourdes.'),
    R('h4-spo-303', 3, T, 'L\'arbitre', 'leur', 'explique les règles du jeu.'),
    R('h4-spo-304', 3, T, 'Les jeunes nageurs attendent : le coach', 'leur', 'donne le signal du départ.'),
    R('h4-spo-305', 3, T, 'Les footballeurs lacent', 'leurs', 'chaussures à crampons.'),
    R('h4-spo-306', 3, T, 'Les gymnastes montrent', 'leurs', 'plus belles figures au public.'),
    R('h4-spo-307', 3, T, 'Les skieurs enlèvent', 'leurs', 'gants pour applaudir.'),
    R('h4-spo-308', 3, T, 'Les basketteuses rejoignent', 'leur', 'entraîneuse au bord du terrain.', 'Devant un nom au singulier (une seule entraîneuse), « leur » ne prend pas de s.'),
    R('h4-spo-309', 3, T, 'Les supporters encouragent', 'leur', 'équipe préférée.', 'Devant un nom au singulier (une seule équipe), « leur » ne prend pas de s.'),
    R('h4-spo-310', 3, T, 'Les rameurs avancent ensemble dans', 'leur', 'bateau.', 'Devant un nom au singulier (un seul bateau), « leur » ne prend pas de s.'),

    // Palier 4 : pièges, saisie
    L('h4-spo-401', 4, T, 'La championne passe et le public', 'la', 'regarde avec admiration.'),
    L('h4-spo-402', 4, T, 'Le saut de l\'athlète ? L\'entraîneur', 'l\'a', 'regardé au ralenti.'),
    L('h4-spo-403', 4, T, 'Allons courir', 'là', '-bas, près du lac.'),
    R('h4-spo-404', 4, T, 'Mes coéquipiers m\'ont aidée, alors je', 'leur', 'ai dit merci.'),
    R('h4-spo-405', 4, T, 'Les champions signent', 'leurs', 'autographes avec le sourire.'),
    R('h4-spo-406', 4, T, 'Les grimpeurs suivent', 'leur', 'guide jusqu\'au sommet.', 'Devant un nom au singulier (un seul guide), « leur » ne prend pas de s.'),
    L('h4-spo-407', 4, T, 'Cette figure est difficile, mais la gymnaste', 'la', 'réussit du premier coup.'),
    L('h4-spo-408', 4, T, 'Le trophée, notre équipe', 'l\'a', 'gagné après une belle saison.'),
    R('h4-spo-409', 4, T, 'Quand les nageurs sortent de l\'eau, on', 'leur', 'tend une serviette.'),
    L('h4-spo-410', 4, T, 'Par ici ou par', 'là', '? Le parcours de cross est bien balisé.')
  ]);
})();
