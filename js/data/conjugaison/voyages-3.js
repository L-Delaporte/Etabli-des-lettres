/** Thème voyages : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'voyages';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const EA = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait (mauvaises : l'autre auxiliaire, une autre personne)
    Q('c9-voy-101', 1, T, 'Quand nous sommes arrivés sur le quai, le train pour Genève', EA, 'était', 'déjà parti.', 'Le départ a eu lieu avant notre arrivée : plus-que-parfait. « Partir » prend être ; avec « le train » (il), -ait : il était parti.', ['avait', 'étaient', 'avais']),
    Q('c9-voy-102', 1, T, 'Quand le taxi est arrivé devant la maison, j\'', EA, 'avais', 'déjà fermé ma valise.', '« Déjà » et « est arrivé » : la valise était fermée avant. « Fermer » prend avoir ; avec « je », l\'imparfait fait -ais : j\'avais.', ['étais', 'avait', 'avions']),
    Q('c9-voy-103', 1, T, 'Lorsque l\'avion a décollé, tu', EA, 'avais', 'déjà bouclé ta ceinture.', '« Déjà » montre une action finie avant le décollage : plus-que-parfait. « Boucler » prend avoir ; avec « tu », -ais : tu avais.', ['étais', 'avait', 'aviez']),
    Q('c9-voy-104', 1, T, 'Quand Léa est sortie de la gare, ses cousines', EA, 'étaient', 'déjà arrivées pour l\'accueillir.', 'Les cousines sont arrivées avant la sortie de Léa : plus-que-parfait. « Arriver » prend être : elles étaient arrivées.', ['avaient', 'était', 'étions']),
    Q('c9-voy-105', 1, T, 'Quand nous avons atteint le refuge, nous', EA, 'avions', 'marché six heures dans la montagne.', 'La marche a eu lieu avant l\'arrivée au refuge : plus-que-parfait. « Marcher » prend avoir ; avec « nous », -ions : nous avions.', ['étions', 'avaient', 'aviez']),
    Q('c9-voy-106', 1, T, 'Quand nous sommes partis pour la gare, mon frère', EA, 'avait', 'imprimé les billets la veille.', '« La veille » montre une action faite avant le départ : plus-que-parfait. « Imprimer » prend avoir ; avec « il », -ait : il avait.', ['était', 'avais', 'avaient']),
    Q('c9-voy-107', 1, T, 'Quand vous êtes arrivés à Venise, vous', EA, 'aviez', 'déjà réservé une promenade en gondole.', '« Déjà » montre que la réservation était faite avant l\'arrivée. « Réserver » prend avoir ; avec « vous », -iez : vous aviez.', ['étiez', 'avait', 'avions']),
    Q('c9-voy-108', 1, T, 'Quand le guide est arrivé, j\'', EA, 'étais', 'déjà entré dans le musée.', 'Je suis entré avant l\'arrivée du guide : plus-que-parfait. « Entrer » prend être ; avec « je », -ais : j\'étais.', ['avais', 'était', 'étions']),
    Q('c9-voy-109', 1, T, 'Quand la nuit est tombée, les randonneuses', EA, 'étaient', 'déjà redescendues au village.', 'Elles sont redescendues avant la nuit : plus-que-parfait. « Redescendre » prend être : elles étaient redescendues, avec -es.', ['avaient', 'était', 'étiez']),
    Q('c9-voy-110', 1, T, 'Quand nous sommes arrivés à l\'hôtel, ma sœur', EA, 'avait', 'oublié son appareil photo dans le train.', 'L\'oubli a eu lieu avant l\'arrivée à l\'hôtel : plus-que-parfait. « Oublier » prend avoir ; avec « elle », -ait : elle avait.', ['était', 'avais', 'avaient']),

    // Palier 2 : saisie, être ou avoir à toutes les personnes
    Q('c9-voy-201', 2, T, 'Quand le bateau a accosté à Marseille, nous', EA, 'étions', 'déjà sortis sur le pont.', 'Nous sommes sortis avant l\'arrivée au port : plus-que-parfait. « Sortir » prend être ici ; avec « nous », -ions : nous étions.'),
    Q('c9-voy-202', 2, T, 'Quand la pluie a commencé, les randonneurs', EA, 'avaient', 'déjà trouvé un abri sous les sapins.', '« Déjà » montre que l\'abri était trouvé avant la pluie. « Trouver » prend avoir ; avec « ils », -aient : ils avaient.'),
    Q('c9-voy-203', 2, T, 'Quand je suis arrivée à Rome, tu', EA, 'avais', 'déjà visité le Colisée.', '« Déjà » montre que la visite a eu lieu avant mon arrivée. « Visiter » prend avoir ; avec « tu », -ais : tu avais visité.'),
    Q('c9-voy-204', 2, T, 'Quand neuf heures ont sonné, Phileas Fogg', EA, 'était', 'déjà parti de la gare de Charing Cross.', 'Phileas Fogg est parti avant que neuf heures sonnent : plus-que-parfait. « Partir » prend être ; avec « il », -ait : il était parti.'),
    Q('c9-voy-205', 2, T, 'Lorsque le contrôleur est passé, vous', EA, 'aviez', 'déjà préparé vos billets.', '« Déjà » montre une action finie avant le passage du contrôleur. « Préparer » prend avoir ; avec « vous », -iez : vous aviez.'),
    Q('c9-voy-206', 2, T, 'Quand nous sommes arrivés au sommet, le brouillard', EA, 'avait', 'déjà disparu.', 'Le brouillard a disparu avant notre arrivée : plus-que-parfait. « Disparaître » prend avoir : il avait disparu.'),
    Q('c9-voy-207', 2, T, 'Quand le car est reparti, les touristes', EA, 'étaient', 'tous remontés à bord.', 'Les touristes sont remontés avant le départ du car. « Remonter » sans objet (ils ne remontent rien) prend être : ils étaient remontés.'),
    Q('c9-voy-208', 2, T, 'Quand l\'hôtesse a servi le repas, j\'', EA, 'avais', 'déjà regardé deux films.', '« Déjà » montre que les films étaient vus avant le repas. « Regarder » prend avoir ; avec « je », -ais : j\'avais regardé.'),
    Q('c9-voy-209', 2, T, 'Quand nous avons retrouvé Inès à Lisbonne, elle', EA, 'était', 'arrivée depuis la veille.', 'Inès est arrivée la veille, avant nos retrouvailles : plus-que-parfait. « Arriver » prend être : elle était arrivée.'),
    Q('c9-voy-210', 2, T, 'Lorsque le train est entré en gare, les voyageurs', EA, 'avaient', 'déjà rangé leurs livres dans leur sac.', '« Déjà » montre que les livres étaient rangés avant l\'arrivée en gare. « Ranger » prend avoir ; avec « ils », -aient : ils avaient.'),

    // Palier 3 : saisie, sujets éloignés ou composés, accords au féminin
    Q('c9-voy-301', 3, T, 'Quand le train est arrivé à Prague, Lina et moi', EA, 'avions', 'déjà appris quelques mots de tchèque.', '« Lina et moi », c\'est « nous ». Les mots étaient appris avant l\'arrivée : plus-que-parfait avec avoir, nous avions.'),
    Q('c9-voy-302', 3, T, 'Quand le soleil s\'est couché sur le désert, la caravane', EA, 'était', 'déjà arrivée à l\'oasis.', 'La caravane est arrivée avant le coucher du soleil. « Arriver » prend être : elle était arrivée, avec un e au féminin.'),
    Q('c9-voy-303', 3, T, 'Quand vous êtes rentrés de Tokyo, votre frère et vous', EA, 'aviez', 'aperçu le mont Fuji depuis le train à grande vitesse.', '« Votre frère et vous », c\'est « vous ». Le mont Fuji était aperçu avant le retour : plus-que-parfait avec avoir, vous aviez.'),
    Q('c9-voy-304', 3, T, 'Le matin où nous sommes partis, mes parents', EA, 'avaient', 'chargé la voiture la veille.', '« La veille » place l\'action avant notre départ : plus-que-parfait. « Charger » prend avoir ; avec « ils », -aient.'),
    Q('c9-voy-305', 3, T, 'Quand je suis arrivé au camping, mes amis, très pressés,', EA, 'étaient', 'déjà allés se baigner dans le lac.', 'Le sujet est « mes amis » (ils). « Aller » prend toujours être : ils étaient allés, avant mon arrivée.'),
    Q('c9-voy-306', 3, T, 'Quand le guide a commencé la visite du château, tu', EA, 'étais', 'déjà entrée dans la salle de bal.', 'Tu es entrée avant le début de la visite : plus-que-parfait. « Entrer » prend être ; avec « tu », -ais : tu étais entrée.'),
    Q('c9-voy-307', 3, T, 'Quand ils ont enfin aperçu la tour de Pise, les voyageurs, partis de Florence à l\'aube,', EA, 'avaient', 'roulé toute la matinée.', 'Le sujet, « les voyageurs », est loin du verbe. Ils ont roulé avant d\'apercevoir la tour : « rouler » prend avoir, ils avaient.'),
    Q('c9-voy-308', 3, T, 'Le jour où Paul nous a écrit, sa famille et lui', EA, 'étaient', 'déjà revenus du Canada.', '« Sa famille et lui », c\'est « ils ». « Revenir » prend être : ils étaient revenus, avant la lettre de Paul.'),
    Q('c9-voy-309', 3, T, 'Quand l\'avion a atterri à Montréal, mes parents et moi', EA, 'avions', 'survolé l\'Atlantique pendant plus de sept heures.', '« Mes parents et moi », c\'est « nous ». Le vol a eu lieu avant l\'atterrissage : « survoler » prend avoir, nous avions.'),
    Q('c9-voy-310', 3, T, 'Quand nous sommes arrivés à Grenoble, la neige', EA, 'était', 'tombée toute la nuit.', 'La neige est tombée avant notre arrivée : plus-que-parfait. « Tomber » prend être : elle était tombée, au féminin.'),

    // Palier 4 : saisie, pièges (verbes de mouvement avec complément, verbes pronominaux)
    Q('c9-voy-401', 4, T, 'Quand le taxi est arrivé, nous', EA, 'avions', 'déjà descendu nos valises dans le hall.', 'Piège : « descendre nos valises » a un complément, donc l\'auxiliaire est avoir. Avec « nous », -ions : nous avions.'),
    Q('c9-voy-402', 4, T, 'Quand le guide nous a appelés, les porteurs', EA, 'avaient', 'déjà monté les sacs jusqu\'au refuge.', 'Piège : « monter les sacs » a un complément, donc on prend avoir. L\'action est finie avant l\'appel : ils avaient.'),
    Q('c9-voy-403', 4, T, 'Quand la nuit est tombée, les campeurs', EA, 'avaient', 'déjà sorti les lampes de poche.', 'Piège : « sortir les lampes » a un complément, donc l\'auxiliaire est avoir. Avec « ils », -aient : ils avaient sorti.'),
    Q('c9-voy-404', 4, T, 'Quand nous sommes arrivés à la plage, les enfants', EA, 'étaient', 'déjà passés par la boutique de souvenirs.', 'Ici « passer par » n\'a pas de complément d\'objet : l\'auxiliaire est être. Avec « ils », -aient : ils étaient passés.'),
    Q('c9-voy-405', 4, T, 'Quand le guide est revenu, les touristes s\'', EA, 'étaient', 'installés à la terrasse du café.', 'Un verbe pronominal, « s\'installer », se conjugue toujours avec être : ils s\'étaient installés, avant son retour.'),
    Q('c9-voy-406', 4, T, 'Quand nous sommes arrivés à Athènes, nous', EA, 'avions', 'passé deux jours sur l\'île de Naxos.', 'Piège : « passer deux jours » a un complément (deux jours), donc l\'auxiliaire est avoir, et non être comme dans « passer par ». Nous avions.'),
    Q('c9-voy-407', 4, T, 'Quand l\'orage a éclaté sur le gîte, Max et Sofia', EA, 'avaient', 'déjà rentré les vélos dans le garage.', 'Piège : « rentrer les vélos » a un complément, donc on prend avoir. « Max et Sofia », c\'est « ils » : ils avaient rentré.'),
    Q('c9-voy-408', 4, T, 'Quand l\'avion a enfin décollé, maman et ma petite sœur s\'', EA, 'étaient', 'endormies, la tête contre le hublot.', '« S\'endormir » est pronominal : il prend toujours être. « Maman et ma petite sœur », c\'est « elles » : elles s\'étaient endormies.'),
    Q('c9-voy-409', 4, T, 'Quand vous vous êtes réveillés, le train', EA, 'avait', 'déjà passé la frontière.', 'Piège : « passer la frontière » a un complément, donc on prend avoir. Avec « le train » (il), -ait : il avait passé.'),
    Q('c9-voy-410', 4, T, 'Quand nous sommes arrivés en haut du phare, nous nous', EA, 'étions', 'arrêtés trois fois dans l\'escalier.', '« S\'arrêter » est pronominal : il prend toujours être. Les pauses ont eu lieu avant l\'arrivée : nous nous étions arrêtés.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, après « il faut que », « je veux que », « pour que » (mauvaises : présent, futur, autre personne)
    J('c10-voy-101', 1, T, 'Il faut que tu', 'arriver', 'arrives', 'à la gare vingt minutes avant le départ.', '« Il faut que » demande le subjonctif. Avec « tu », un verbe en -er prend -es : que tu arrives.', ['arrivais', 'arriveras', 'arrivent']),
    J('c10-voy-102', 1, T, 'Je veux que nous', 'visiter', 'visitions', 'le château de Versailles cet été.', '« Je veux que » demande le subjonctif. Avec « nous », la terminaison est -ions, et non -ons : que nous visitions.', ['visitons', 'visiterons', 'visitiez']),
    J('c10-voy-103', 1, T, 'Il faut que le sac de Modestine', 'être', 'soit', 'bien attaché.', '« Il faut que » demande le subjonctif. Le verbe être est irrégulier : qu\'il soit, avec -t à la 3e personne.', ['est', 'sera', 'sois']),
    J('c10-voy-104', 1, T, 'Pour que vous', 'avoir', 'ayez', 'une belle vue, réservez une place près du hublot.', '« Pour que » exprime un but : subjonctif. Avoir est irrégulier : que vous ayez, avec un y et -ez.', ['avez', 'aurez', 'ayons']),
    J('c10-voy-105', 1, T, 'Avant le voyage, il faut que j\'', 'aller', 'aille', 'chercher mon passeport à la mairie.', '« Il faut que » demande le subjonctif. « Aller » est irrégulier : que j\'aille, avec -e et sans s.', ['allais', 'irai', 'ailles']),
    J('c10-voy-106', 1, T, 'Mes parents veulent que je', 'faire', 'fasse', 'ma valise tout seul cette fois.', '« Veulent que » demande le subjonctif. « Faire » change de radical : que je fasse, avec -e.', ['fais', 'ferai', 'fasses']),
    J('c10-voy-107', 1, T, 'Il faut que les voyageurs', 'prendre', 'prennent', 'le métro pour aller à l\'aéroport.', '« Il faut que » demande le subjonctif. « Prendre » double le n : qu\'ils prennent, avec -ent.', ['prendront', 'prenaient', 'prenne']),
    J('c10-voy-108', 1, T, 'Pour que tu', 'pouvoir', 'puisses', 'admirer les Alpes, je te laisse la place près de la fenêtre.', '« Pour que » exprime un but : subjonctif. « Pouvoir » change de radical : que tu puisses, avec -es.', ['peux', 'pourras', 'puisse']),
    J('c10-voy-109', 1, T, 'Le guide souhaite que nous', 'finir', 'finissions', 'la randonnée avant midi.', '« Souhaite que » demande le subjonctif. « Finir » prend -iss- ; avec « nous », -ions : que nous finissions.', ['finissons', 'finirons', 'finissiez']),
    J('c10-voy-110', 1, T, 'Il faut que le pilote', 'parler', 'parle', 'anglais avec la tour de contrôle.', '« Il faut que » demande le subjonctif. Avec « il », un verbe en -er prend -e : qu\'il parle.', ['parlait', 'parlera', 'parles']),

    // Palier 2 : saisie, verbes en -er et verbes courants
    J('c10-voy-201', 2, T, 'Il faut que vous', 'montrer', 'montriez', 'vos billets au contrôleur.', '« Il faut que » demande le subjonctif. Avec « vous », la terminaison est -iez, et non -ez : que vous montriez.'),
    J('c10-voy-202', 2, T, 'Maman veut que je', 'ranger', 'range', 'mes chaussures de randonnée dans le sac.', '« Veut que » demande le subjonctif. Avec « je », un verbe en -er prend -e, sans s : que je range.'),
    J('c10-voy-203', 2, T, 'Pour que le train', 'partir', 'parte', 'à l\'heure, les voyageurs montent vite à bord.', '« Pour que » exprime un but : subjonctif. Avec « il », « partir » se termine par -e : qu\'il parte.'),
    J('c10-voy-204', 2, T, 'Il faut que tu', 'venir', 'viennes', 'avec nous au marché flottant de Bangkok.', '« Il faut que » demande le subjonctif. « Venir » double le n : que tu viennes, avec -es.'),
    J('c10-voy-205', 2, T, 'Je souhaite que mes grands-parents', 'découvrir', 'découvrent', 'les fjords de Norvège.', '« Je souhaite que » demande le subjonctif. Avec « mes grands-parents » (ils), la terminaison est -ent.'),
    J('c10-voy-206', 2, T, 'Il faut que les randonneurs', 'être', 'soient', 'bien chaussés pour gravir le sentier.', '« Il faut que » demande le subjonctif. Être est irrégulier : qu\'ils soient, avec -ent.'),
    J('c10-voy-207', 2, T, 'Le guide veut que nous', 'aller', 'allions', 'voir la statue de la Liberté en bateau.', '« Veut que » demande le subjonctif. Avec « nous », « aller » garde le radical all- et prend -ions : que nous allions.'),
    J('c10-voy-208', 2, T, 'Pour monter dans le train, il faut que j\'', 'avoir', 'aie', 'mon billet sur mon téléphone.', '« Il faut que » demande le subjonctif. Avoir fait « que j\'aie », avec -e : ne le confonds pas avec « j\'ai ».'),
    J('c10-voy-209', 2, T, 'Pour que tu', 'choisir', 'choisisses', 'ta prochaine destination, voici une carte du monde.', '« Pour que » exprime un but : subjonctif. « Choisir » se conjugue comme « finir » : que tu choisisses.'),
    J('c10-voy-210', 2, T, 'Il faut qu\'elle', 'prendre', 'prenne', 'le train de nuit pour Venise.', '« Il faut que » demande le subjonctif. « Prendre » double le n : qu\'elle prenne, avec -e.'),

    // Palier 3 : saisie, verbes irréguliers et déclencheurs variés
    J('c10-voy-301', 3, T, 'Il est important que tu', 'savoir', 'saches', 'lire un plan de métro.', '« Il est important que » demande le subjonctif. « Savoir » change de radical : que tu saches, avec -es.'),
    J('c10-voy-302', 3, T, 'J\'aimerais que mon oncle', 'faire', 'fasse', 'le tour du monde à la voile.', 'Un souhait, « j\'aimerais que », demande le subjonctif. « Faire » change de radical : qu\'il fasse.'),
    J('c10-voy-303', 3, T, 'Il faut que les passagers', 'pouvoir', 'puissent', 'ranger les bagages au-dessus des sièges.', '« Il faut que » demande le subjonctif. « Pouvoir » change de radical : qu\'ils puissent, avec -ent.'),
    J('c10-voy-304', 3, T, 'Pour que la visite de Londres', 'plaire', 'plaise', 'aux plus jeunes, le guide raconte des anecdotes sur les rois.', '« Pour que » exprime un but : subjonctif. « Plaire » fait « qu\'elle plaise », avec un s qui s\'entend et -e.'),
    J('c10-voy-305', 3, T, 'Il est préférable que chaque enfant', 'boire', 'boive', 'beaucoup d\'eau pendant la descente du canyon.', '« Il est préférable que » demande le subjonctif. « Boire » change de radical : qu\'il boive, et non « il boit ».'),
    J('c10-voy-306', 3, T, 'Je voudrais que tu', 'voir', 'voies', 'les cerisiers en fleurs à Kyoto.', '« Je voudrais que » demande le subjonctif. « Voir » fait « que tu voies » : un i, puis -es. Le y ne vient qu\'avec nous et vous.'),
    J('c10-voy-307', 3, T, 'Il faut que vous', 'faire', 'fassiez', 'une pause à chaque col.', '« Il faut que » demande le subjonctif. « Faire » change de radical ; avec « vous », -iez : que vous fassiez.'),
    J('c10-voy-308', 3, T, 'Nos amis aimeraient que nous', 'venir', 'venions', 'les voir à Dublin cet automne.', 'Un souhait, « aimeraient que », demande le subjonctif. Avec « nous », -ions : que nous venions.'),
    J('c10-voy-309', 3, T, 'Il faudra que le car du collège', 'attendre', 'attende', 'les retardataires devant le musée du Prado.', '« Il faudra que », même au futur, demande le subjonctif. Avec « le car » (il), « attendre » se termine par -e : qu\'il attende.'),
    J('c10-voy-310', 3, T, 'Le contrôleur demande que chaque voyageur', 'avoir', 'ait', 'son billet à la main.', '« Demande que » appelle le subjonctif. Avoir est irrégulier : qu\'il ait, avec -t à la 3e personne.'),

    // Palier 4 : saisie, « nous » et « vous », « bien que », « avant que »
    J('c10-voy-401', 4, T, 'Bien que nous', 'être', 'soyons', 'un peu fatigués, nous continuons jusqu\'au lac.', '« Bien que » demande le subjonctif. Être fait « que nous soyons », avec un y et sans i après lui.'),
    J('c10-voy-402', 4, T, 'Avant que vous', 'aller', 'alliez', 'à la plage, mettez de la crème solaire.', '« Avant que » demande le subjonctif. Avec « vous », « aller » garde le radical all- et prend -iez : que vous alliez.'),
    J('c10-voy-403', 4, T, 'Bien que vous', 'avoir', 'ayez', 'une grosse valise, elle entre dans le coffre.', '« Bien que » demande le subjonctif. Avoir fait « que vous ayez », avec un y et sans i après lui.'),
    J('c10-voy-404', 4, T, 'Avant que nous', 'prendre', 'prenions', 'l\'avion, papa vérifie les passeports.', '« Avant que » demande le subjonctif. Avec « nous », « prendre » fait « que nous prenions », avec un seul n et -ions.'),
    J('c10-voy-405', 4, T, 'Bien que nous', 'croire', 'croyions', 'connaître le chemin, nous avons emporté une carte.', '« Bien que » demande le subjonctif. Avec « nous », « croire » fait « que nous croyions » : le y du radical, puis -ions.'),
    J('c10-voy-406', 4, T, 'Avant que vous', 'voir', 'voyiez', 'le port s\'éloigner, saluez vos amis restés sur le quai.', '« Avant que » demande le subjonctif. Avec « vous », « voir » fait « que vous voyiez » : le y, puis -iez.'),
    J('c10-voy-407', 4, T, 'Bien que nous', 'faire', 'fassions', 'la queue depuis une heure, nous restons de bonne humeur.', '« Bien que » demande le subjonctif. « Faire » change de radical ; avec « nous », -ions : que nous fassions.'),
    J('c10-voy-408', 4, T, 'Avant le départ, il faut que vous', 'savoir', 'sachiez', 'dire bonjour en japonais.', '« Il faut que » demande le subjonctif. « Savoir » change de radical ; avec « vous », -iez : que vous sachiez.'),
    J('c10-voy-409', 4, T, 'Avant que vous', 'venir', 'veniez', 'nous voir à Québec en hiver, préparez des vêtements chauds.', '« Avant que » demande le subjonctif. Avec « vous », « venir » garde un seul n et prend -iez : que vous veniez.'),
    J('c10-voy-410', 4, T, 'Bien que nous', 'pouvoir', 'puissions', 'prendre l\'ascenseur, nous montons à pied les marches du beffroi.', '« Bien que » demande le subjonctif. « Pouvoir » change de radical ; avec « nous », -ions : que nous puissions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, gérondif invariable ou adjectif accordé
    A('c11-voy-101', 1, T, 'Les touristes visitent Paris en', 'marcher', 'marchant', 'le long de la Seine.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas avec « les touristes ». On écrit en marchant.', ['marchants', 'marchante', 'marchent']),
    A('c11-voy-102', 1, T, 'Le paysage du Grand Canyon est', 'impressionner', 'impressionnant', 'au lever du soleil.', 'Le mot décrit une qualité du paysage : c\'est un adjectif. « Le paysage » est masculin singulier : impressionnant.', ['impressionnants', 'impressionnante', 'impressionné']),
    A('c11-voy-103', 1, T, 'En', 'regarder', 'regardant', 'par le hublot, Lou aperçoit une mer de nuages.', 'Après « en », c\'est un gérondif : le participe présent est invariable et finit par -ant, en regardant.', ['regardants', 'regardante', 'regardé']),
    A('c11-voy-104', 1, T, 'Avec leurs façades de couleur, les rues de Lisbonne sont', 'charmer', 'charmantes', '.', 'Le mot décrit une qualité des rues : c\'est un adjectif. « Les rues » est féminin pluriel : charmantes.', ['charmant', 'charmants', 'charmante']),
    A('c11-voy-105', 1, T, 'Les voyageurs,', 'attendre', 'attendant', 'le train de nuit, lisent sur le quai.', 'Le mot a un complément, « le train de nuit » : c\'est un participe présent, invariable malgré « les voyageurs ».', ['attendants', 'attendent', 'attendu']),
    A('c11-voy-106', 1, T, 'Pour toute la famille, ce séjour au Maroc a été', 'enrichir', 'enrichissant', '.', 'Le mot décrit une qualité du séjour : c\'est un adjectif. « Ce séjour » est masculin singulier : enrichissant.', ['enrichissants', 'enrichissante', 'enrichissent']),
    A('c11-voy-107', 1, T, 'Nous avons pris des photos en', 'grimper', 'grimpant', 'sur la Grande Muraille de Chine.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas avec « nous ». On écrit en grimpant.', ['grimpants', 'grimpante', 'grimpé']),
    A('c11-voy-108', 1, T, 'La nuit, les lumières de New York sont', 'éblouir', 'éblouissantes', '.', 'Le mot décrit une qualité des lumières : c\'est un adjectif. « Les lumières » est féminin pluriel : éblouissantes.', ['éblouissant', 'éblouissants', 'éblouissante']),
    A('c11-voy-109', 1, T, 'Le guide, en', 'sourire', 'souriant', ', nous montre le plan de Rome.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit en souriant, avec -ant.', ['souriants', 'souriante', 'sourit']),
    A('c11-voy-110', 1, T, 'Les montgolfières de Cappadoce offrent un spectacle', 'étonner', 'étonnant', 'au lever du jour.', 'Le mot décrit une qualité du spectacle : c\'est un adjectif. « Un spectacle » est masculin singulier : étonnant.', ['étonnants', 'étonnante', 'étonné']),

    // Palier 2 : saisie, participe présent ou adjectif
    A('c11-voy-201', 2, T, 'Les passagers montent dans l\'avion en', 'montrer', 'montrant', 'leur carte d\'embarquement.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit en montrant, sans s.'),
    A('c11-voy-202', 2, T, 'Au mois de juin, les plages de Corse sont', 'ravir', 'ravissantes', '.', 'Le mot décrit une qualité des plages : c\'est un adjectif. « Les plages » est féminin pluriel : ravissantes.'),
    A('c11-voy-203', 2, T, 'Les randonneurs,', 'suivre', 'suivant', 'les balises jaunes, arrivent au col.', 'Le mot a un complément, « les balises jaunes » : c\'est un participe présent. Il reste invariable : suivant.'),
    A('c11-voy-204', 2, T, 'Quand la mer est calme, la traversée en ferry vers l\'Irlande est', 'reposer', 'reposante', '.', 'Le mot décrit une qualité de la traversée : c\'est un adjectif. « La traversée » est féminin singulier : reposante.'),
    A('c11-voy-205', 2, T, 'En', 'sortir', 'sortant', 'du métro Charles-de-Gaulle-Étoile, nous découvrons l\'Arc de triomphe.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas avec « nous ». On écrit en sortant.'),
    A('c11-voy-206', 2, T, 'Dans ce petit village de montagne, les habitants sont très', 'accueillir', 'accueillants', '.', 'Le mot décrit une qualité des habitants : c\'est un adjectif. « Les habitants » est masculin pluriel : accueillants.'),
    A('c11-voy-207', 2, T, 'Les guides,', 'parler', 'parlant', 'plusieurs langues, aident les touristes du monde entier.', 'Le mot a un complément, « plusieurs langues » : c\'est un participe présent. Il ne s\'accorde pas : parlant.'),
    A('c11-voy-208', 2, T, 'Le carnet de voyage de ma tante contient des récits', 'captiver', 'captivants', 'sur l\'Islande.', 'Le mot décrit une qualité des récits : c\'est un adjectif. « Des récits » est masculin pluriel : captivants.'),
    A('c11-voy-209', 2, T, 'Nous avons traversé le désert en', 'rouler', 'roulant', 'de nuit, sous les étoiles.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit en roulant, avec -ant.'),
    A('c11-voy-210', 2, T, 'À Marrakech, les soirées sur la place Jemaa el-Fna sont très', 'vivre', 'vivantes', '.', 'Après « très », le mot décrit une qualité des soirées : c\'est un adjectif, au féminin pluriel : vivantes.'),

    // Palier 3 : saisie, sujets au pluriel et au féminin
    A('c11-voy-301', 3, T, 'Nous avons admiré des cascades', 'jaillir', 'jaillissant', 'entre les rochers de la falaise.', 'Le mot montre une action et a un complément, « entre les rochers » : participe présent, invariable malgré « cascades ».'),
    A('c11-voy-302', 3, T, 'Les touristes,', 'admirer', 'admirant', 'le coucher du soleil, restent silencieux sur la plage.', 'Le mot a un complément, « le coucher du soleil » : c\'est un participe présent, invariable malgré « les touristes ».'),
    A('c11-voy-303', 3, T, 'Pour les voyageurs, les nuits dans le train Transsibérien sont', 'dépayser', 'dépaysantes', '.', 'Le mot décrit une qualité des nuits : c\'est un adjectif. « Les nuits » est féminin pluriel : dépaysantes.'),
    A('c11-voy-304', 3, T, 'Dans les ruelles de Séville, ma sœur et sa correspondante ont trouvé des boutiques', 'surprendre', 'surprenantes', '.', 'Le mot décrit une qualité des boutiques, sans complément : c\'est un adjectif. « Des boutiques » est féminin pluriel : surprenantes.'),
    A('c11-voy-305', 3, T, 'Les cartes postales,', 'arriver', 'arrivant', 'de tous les pays, décorent le mur de ma chambre.', 'Le mot montre une action et a un complément, « de tous les pays » : le participe présent « arrivant » est invariable. On peut aussi dire « arrivées », un participe passé qui, lui, s\'accorde.', { variants: ['arrivées'] }),
    A('c11-voy-306', 3, T, 'En Laponie, les aurores boréales,', 'danser', 'dansant', 'au-dessus des lacs gelés, fascinent les voyageurs.', 'Le mot montre une action et a un complément, « au-dessus des lacs gelés » : participe présent, invariable malgré « les aurores ».'),
    A('c11-voy-307', 3, T, 'En', 'prendre', 'prenant', 'le téléphérique, vous atteindrez le sommet en dix minutes.', 'Après « en », c\'est un gérondif : le participe présent est invariable. « Prendre » donne prenant, avec un seul n.'),
    A('c11-voy-308', 3, T, 'Les cyclistes,', 'traverser', 'traversant', 'les Pays-Bas, longent des champs de tulipes.', 'Le mot a un complément, « les Pays-Bas » : c\'est un participe présent. Il ne s\'accorde pas avec « les cyclistes ».'),
    A('c11-voy-309', 3, T, 'Pour les randonneurs débutants, les sentiers bien balisés sont', 'rassurer', 'rassurants', '.', 'Le mot décrit une qualité des sentiers : c\'est un adjectif. « Les sentiers » est masculin pluriel : rassurants.'),
    A('c11-voy-310', 3, T, 'À l\'auberge, nous avons rencontré deux voyageuses', 'venir', 'venant', 'du Brésil.', 'Le mot a un complément, « du Brésil » : le participe présent « venant » est invariable malgré « deux voyageuses ». On peut aussi dire « venues », un participe passé qui, lui, s\'accorde.', { variants: ['venues'] }),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-voy-401', 4, T, 'La montée à pied jusqu\'au sommet du Ventoux est', 'fatiguer', 'fatigante', ', mais la vue est superbe.', 'Le mot décrit une qualité de la montée : c\'est l\'adjectif, qui s\'écrit sans u : fatigant, ici au féminin, fatigante.'),
    A('c11-voy-402', 4, T, 'En', 'fatiguer', 'fatiguant', 'les enfants avec cette longue marche, nous les aiderons à dormir sous la tente.', 'Après « en », c\'est le participe présent : il garde le u de « fatiguer » et ne s\'accorde pas, en fatiguant.'),
    A('c11-voy-403', 4, T, 'La nuit', 'précéder', 'précédant', 'le départ pour Rome, j\'ai à peine dormi tant j\'étais impatient.', 'Le mot a un complément, « le départ » : c\'est le participe présent, en -ant. L\'adjectif, lui, s\'écrit précédent.'),
    A('c11-voy-404', 4, T, 'L\'été', 'précéder', 'précédent', ', nous avions visité la Bretagne à vélo.', 'Le mot décrit l\'été, sans complément : c\'est l\'adjectif précédent, en -ent, au masculin singulier.'),
    A('c11-voy-405', 4, T, 'Les photos de ma cousine sont si', 'convaincre', 'convaincantes', 'que nous voulons tous partir en Écosse.', 'Le mot décrit une qualité des photos : c\'est l\'adjectif, écrit avec c : convaincant, ici au féminin pluriel.'),
    A('c11-voy-406', 4, T, 'C\'est en', 'convaincre', 'convainquant', 'toute la famille que Yanis a choisi Berlin pour les vacances.', 'Après « en », c\'est le participe présent : il s\'écrit avec qu, comme « nous convainquons », et reste invariable.'),
    A('c11-voy-407', 4, T, 'Les deux wagons,', 'communiquer', 'communiquant', 'par une passerelle, mènent au wagon-restaurant.', 'Le mot a un complément, « par une passerelle » : participe présent, avec qu comme « communiquer », et invariable.'),
    A('c11-voy-408', 4, T, 'Pour toute la famille, notre hôtel de Venise propose deux chambres', 'communiquer', 'communicantes', '.', 'Le mot décrit les chambres, sans complément : c\'est l\'adjectif, écrit avec c, communicant, ici au féminin pluriel.'),
    A('c11-voy-409', 4, T, 'À bord de l\'avion, le personnel', 'naviguer', 'navigant', 'accueille les passagers avec le sourire.', '« Le personnel navigant » : le mot décrit le personnel, c\'est l\'adjectif, qui s\'écrit sans u : navigant.'),
    A('c11-voy-410', 4, T, 'En', 'naviguer', 'naviguant', 'entre les îles grecques, nous avons vu des dauphins.', 'Après « en », c\'est le participe présent : il garde le u de « naviguer » et reste invariable, en naviguant.')
  ]);

  const Pr = LettresBank.form('conj-12', 'conj-present');
  const Im = LettresBank.form('conj-12', 'conj-imparfait');
  const Fu = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const Q2 = LettresBank.form('conj-12', 'plus-que-parfait');
  const J2 = LettresBank.form('conj-12', 'subjonctif');
  const A2 = LettresBank.form('conj-12', 'participes');

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, toutes les cartes
    Pr('c12-voy-101', 1, T, 'En ce moment, nous', 'traverser', 'traversons', 'le pont du Golden Gate à vélo.', '« En ce moment » indique le présent. Avec « nous », un verbe en -er prend -ons : nous traversons.', ['traversions', 'traverserons', 'traversez']),
    Im('c12-voy-102', 1, T, 'Quand mon grand-père était jeune, il', 'voyager', 'voyageait', 'chaque été en train à vapeur.', '« Quand mon grand-père était jeune » et « chaque été » : une habitude passée, imparfait. On garde le e après le g : il voyageait.', ['voyage', 'voyagera', 'voyagait']),
    Fu('c12-voy-103', 1, T, 'L\'an prochain, quand nous irons au Pérou, nous', 'visiter', 'visiterons', 'le Machu Picchu.', '« L\'an prochain » et « nous irons » annoncent le futur. Avec « nous », on garde l\'infinitif et on ajoute -ons.', ['visitons', 'visiterions', 'visiteront']),
    E('c12-voy-104', 1, T, 'Pour', 'trouver', 'trouver', 'le bon quai, regarde le grand panneau.', 'Après la préposition « pour », le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['trouvé', 'trouvait', 'trouvez']),
    C('c12-voy-105', 1, T, 'Hier, nous avons', 'prendre', 'pris', 'le bateau pour Belle-Île.', '« Hier » et « avons » forment le passé composé. Le participe de « prendre » est « pris », avec un s final muet.', ['prit', 'prendre', 'pri']),
    D('c12-voy-106', 1, T, 'Si j\'avais un mois de vacances, je', 'partir', 'partirais', 'en Australie.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais : je partirais.', ['partirai', 'pars', 'partirait']),
    O('c12-voy-107', 1, T, '', 'vérifier', 'Vérifie', 'que ton passeport est bien dans ton sac.', 'On donne un conseil à une personne qu\'on tutoie (ton sac) : impératif. Un verbe en -er n\'a pas de s : vérifie.', ['Vérifies', 'Vérifier', 'Vérifié']),
    S('c12-voy-108', 1, T, 'Soudain, le train', 'sortir', 'sortit', 'du tunnel et la mer apparut.', '« Soudain » et « apparut » montrent une action brève du récit : passé simple. « Sortir » fait « il sortit », en -it.', ['sortait', 'sortira', 'sorta']),
    J2('c12-voy-109', 1, T, 'Il faut que nous', 'être', 'soyons', 'à l\'aéroport deux heures avant le vol.', '« Il faut que » demande le subjonctif. Être fait « que nous soyons », avec un y et -ons.', ['sommes', 'serons', 'soyez']),
    Q2('c12-voy-110', 1, T, 'Quand nous sommes arrivés au belvédère, les nuages', EA, 'avaient', 'complètement caché la vallée.', 'Les nuages ont caché la vallée avant notre arrivée : plus-que-parfait. « Cacher » prend avoir : ils avaient caché.', ['étaient', 'avait', 'avions']),

    // Palier 2 : saisie
    A2('c12-voy-201', 2, T, 'En', 'visiter', 'visitant', 'le musée de l\'Acropole, nous avons vu des statues très anciennes.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit en visitant, avec -ant.'),
    Pr('c12-voy-202', 2, T, 'Regarde, en ce moment, l\'avion', 'atterrir', 'atterrit', 'sur la piste de Nice !', '« Regarde » et « en ce moment » : présent. « Atterrir » se conjugue comme « finir » ; avec « il », -it : il atterrit.'),
    Im('c12-voy-203', 2, T, 'Autrefois, chaque année, les pèlerins japonais', 'traverser', 'traversaient', 'à pied les montagnes du nord, comme le poète Bashō.', '« Autrefois » et « chaque année » : une habitude passée, c\'est l\'imparfait. Avec « les pèlerins » (ils), la terminaison est -aient.'),
    Fu('c12-voy-204', 2, T, 'Demain, quand le car arrivera, le guide', 'compter', 'comptera', 'les élèves.', '« Demain » et « arrivera » annoncent le futur. On garde l\'infinitif et on ajoute -a : il comptera.'),
    C('c12-voy-205', 2, T, 'Ce matin, j\'ai', 'écrire', 'écrit', 'une carte postale à ma grand-mère.', '« Ce matin » et l\'auxiliaire « ai » forment le passé composé. Au féminin, « écrite » : le participe finit par -t.'),
    D('c12-voy-206', 2, T, 'Si nous habitions à Venise, nous', 'aller', 'irions', 'à l\'école en vaporetto.', '« Si nous habitions » est à l\'imparfait : la suite est au conditionnel. « Aller » devient ir- ; avec « nous », -ions.'),
    S('c12-voy-207', 2, T, 'Ce jour-là, les voyageurs', 'découvrir', 'découvrirent', 'le lac et plantèrent leurs tentes sur la rive.', '« Ce jour-là » et « plantèrent » : récit au passé simple. « Découvrir » fait « ils découvrirent », en -irent.'),
    O('c12-voy-208', 2, T, '', 'mettre', 'Mettez', 'vos bagages dans le filet, s\'il vous plaît.', '« Vos bagages » et « s\'il vous plaît » : on s\'adresse à « vous » à l\'impératif, sans sujet. « Mettre » fait mettez.'),
    J2('c12-voy-209', 2, T, 'Il faut que le randonneur', 'emporter', 'emporte', 'une gourde d\'eau.', '« Il faut que » demande le subjonctif. Avec « il », un verbe en -er prend -e : qu\'il emporte.'),
    E('c12-voy-210', 2, T, 'Les touristes ont', 'photographier', 'photographié', 'la Sagrada Família à Barcelone.', 'Après l\'auxiliaire avoir (ont), on écrit le participe passé : remplace par « vendu », c\'est -é.'),

    // Palier 3 : saisie
    Q2('c12-voy-301', 3, T, 'Quand nous sommes arrivés à Bruges, la pluie, qui tombait depuis l\'aube,', EA, 'avait', 'déjà cessé.', 'Le sujet, « la pluie », est loin du verbe. « Déjà » : elle s\'est arrêtée avant notre arrivée, c\'est le plus-que-parfait ; « cesser » prend avoir, elle avait cessé.'),
    D('c12-voy-302', 3, T, 'À ta place, je', 'monter', 'monterais', 'en haut de la tour pour voir toute la ville.', '« À ta place » donne un conseil : conditionnel. Avec « je », la terminaison est -rais : je monterais.'),
    Fu('c12-voy-303', 3, T, 'Quand tu seras à New York, tu', 'voir', 'verras', 'la statue de la Liberté.', '« Quand tu seras » annonce le futur. « Voir » change de radical : tu verras, avec -as.'),
    Im('c12-voy-304', 3, T, 'Quand nous vivions à Rome, nous', 'manger', 'mangions', 'une glace place Navone chaque dimanche.', '« Quand nous vivions » et « chaque dimanche » : habitude passée, imparfait. Devant -ions, pas de e après le g.'),
    S('c12-voy-305', 3, T, 'Alors, le guide', 'prendre', 'prit', 'sa boussole et nous montra la bonne direction.', '« Alors » et « montra » : actions du récit au passé simple. « Prendre » fait « il prit », en -it.'),
    J2('c12-voy-306', 3, T, 'Avant le décollage, le pilote veut que tous les passagers', 'attacher', 'attachent', 'leur ceinture.', '« Veut que » demande le subjonctif. Avec « les passagers » (ils), la terminaison est -ent : qu\'ils attachent.'),
    Pr('c12-voy-307', 3, T, 'En ce moment, vous', 'faire', 'faites', 'le tour de l\'Islande en camping-car.', '« En ce moment » indique le présent. « Faire » est irrégulier avec « vous » : vous faites, sans -ez.'),
    C('c12-voy-308', 3, T, 'Hier, Malo a', 'découvrir', 'découvert', 'les canaux d\'Amsterdam en bateau.', '« Hier » et l\'auxiliaire « a » forment le passé composé. Le participe de « découvrir » est « découvert », en -ert.'),
    A2('c12-voy-309', 3, T, 'Les sentiers', 'serpenter', 'serpentant', 'entre les vignes mènent au village.', 'Le mot a un complément, « entre les vignes » : c\'est un participe présent, invariable malgré « les sentiers ».'),
    O('c12-voy-310', 3, T, 'Les enfants,', 'être', 'soyez', 'prudents sur le quai et tenez bien vos sacs : le train arrive !', 'On parle à plusieurs enfants (« tenez bien vos sacs ») : impératif avec « vous », sans sujet. « Être » est irrégulier : soyez, et non « êtes ».'),

    // Palier 4 : saisie, pièges
    Fu('c12-voy-401', 4, T, 'Demain, c\'est promis, j\'', 'envoyer', 'enverrai', 'une photo de la tour de Pise à mamie, et elle la recevra aussitôt.', '« Demain, c\'est promis » et « recevra » : futur certain. « Envoyer » fait enverr- au futur ; avec « je », -rai sans s.'),
    D('c12-voy-402', 4, T, 'Si le train passait par Lyon, je', 'courir', 'courrais', 'embrasser mes cousins sur le quai.', '« Si le train passait » : conditionnel. « Courir » prend deux r (courr- + -ais) : je courrais, à ne pas confondre avec « je courais ».'),
    S('c12-voy-403', 4, T, 'Ce jour-là, nous', 'faire', 'fîmes', 'le tour du lac à pied, puis nous rentrâmes au refuge.', '« Ce jour-là » et « rentrâmes » : récit au passé simple. « Faire » fait « nous fîmes », avec un accent circonflexe.'),
    Im('c12-voy-404', 4, T, 'Chaque hiver, il y a longtemps, ma mère et moi', 'skier', 'skiions', 'dans les Vosges.', '« Il y a longtemps » : imparfait d\'habitude. « Ma mère et moi », c\'est « nous » : ski + -ions, avec deux i.'),
    Pr('c12-voy-405', 4, T, 'En ce moment, devant la gare, j\'', 'appeler', 'appelle', 'un taxi pour rejoindre l\'hôtel.', '« En ce moment » indique le présent. « Appeler » double le l devant un e muet : j\'appelle.'),
    O('c12-voy-406', 4, T, 'Le phare est tout près :', 'aller', 'vas', '-y à pied avec ton frère.', 'On parle à « tu » (ton frère) : impératif. Devant « y », « va » prend un s pour la liaison : vas-y.'),
    J2('c12-voy-407', 4, T, 'Bien qu\'il', 'pleuvoir', 'pleuve', 'depuis le matin, nous visitons le vieux port à pied.', '« Bien que » demande le subjonctif. « Pleuvoir » fait « qu\'il pleuve », avec -e : ne le confonds pas avec « il pleut ».'),
    Q2('c12-voy-408', 4, T, 'Quand le bus est reparti, Mia', EA, 'avait', 'déjà sorti son appareil photo de son sac.', 'Piège : « sortir son appareil » a un complément, donc on prend avoir. Avec « elle », -ait : elle avait sorti.'),
    A2('c12-voy-409', 4, T, 'Les deux itinéraires sont très', 'différer', 'différents', ': l\'un longe la mer, l\'autre traverse la montagne.', 'Le mot décrit les itinéraires : c\'est l\'adjectif, écrit en -ent : différent, ici au masculin pluriel.'),
    C('c12-voy-410', 4, T, 'Hier soir, les randonneuses sont', 'arriver', 'arrivées', 'au refuge avant la nuit.', 'Passé composé avec être : le participe s\'accorde avec « les randonneuses », féminin pluriel : arrivées.')
  ]);
})();
