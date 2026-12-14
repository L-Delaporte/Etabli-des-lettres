/** Thème oceans : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'oceans';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const XP = LettresBank.form('conj-12', 'conj-present');
  const XI = LettresBank.form('conj-12', 'conj-imparfait');
  const XF = LettresBank.form('conj-12', 'conj-futur');
  const XE = LettresBank.form('conj-12', 'e-er');
  const XC = LettresBank.form('conj-12', 'passe-compose');
  const XD = LettresBank.form('conj-12', 'conditionnel');
  const XO = LettresBank.form('conj-12', 'imperatif');
  const XS = LettresBank.form('conj-12', 'passe-simple');
  const XQ = LettresBank.form('conj-12', 'plus-que-parfait');
  const XJ = LettresBank.form('conj-12', 'subjonctif');
  const XA = LettresBank.form('conj-12', 'participes');
  const EA = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM (l'autre auxiliaire, le présent, une autre personne)
    Q('c9-oce-101', 1, T, 'Quand nous sommes arrivés au port, le bateau', EA, 'était', 'déjà parti pour l\'île.', 'Le départ a eu lieu avant notre arrivée : plus-que-parfait. « Partir » fait partie de la quinzaine de verbes qui prennent être (aller, venir, arriver…) : il était.', ['avait', 'avais', 'étaient']),
    Q('c9-oce-102', 1, T, 'Le jour de la plongée, tout était prêt, car la veille nous', EA, 'avions', 'vérifié chaque bouteille.', '« La veille » : l\'action vient avant « tout était prêt ». « Vérifier » prend avoir, à l\'imparfait avec « nous » : avions.', ['étions', 'étais', 'aviez']),
    Q('c9-oce-103', 1, T, 'Quand la nuit est tombée, le gardien du phare', EA, 'avait', 'déjà allumé la grande lampe.', 'La lampe est allumée avant la tombée de la nuit : plus-que-parfait. « Allumer » prend avoir : il avait, en -ait.', ['était', 'étais', 'avaient']),
    Q('c9-oce-104', 1, T, 'Les dauphins', EA, 'étaient', 'repartis vers le large quand nous avons sorti nos appareils photo.', 'Ils sont repartis avant que nous sortions nos appareils : plus-que-parfait. « Repartir » prend être, comme « partir » : ils étaient repartis.', ['avaient', 'avais', 'était']),
    Q('c9-oce-105', 1, T, 'Le soir, tu étais fier, car le matin même tu', EA, 'avais', 'trouvé un coquillage rare.', 'La trouvaille du matin vient avant la fierté du soir : plus-que-parfait. « Trouver » prend avoir : tu avais, en -ais.', ['étais', 'était', 'avait']),
    Q('c9-oce-106', 1, T, 'Quand le guide nous a appelés, vous', EA, 'étiez', 'déjà montés sur le bateau.', '« Déjà » : vous êtes montés avant l\'appel du guide. « Monter » sans complément prend être : vous étiez montés.', ['aviez', 'avais', 'étions']),
    Q('c9-oce-107', 1, T, 'Ce soir-là, les marins racontaient qu\'ils', EA, 'avaient', 'vu une baleine à bosse au large.', 'Ils ont vu la baleine avant de le raconter : plus-que-parfait. « Voir » prend avoir : ils avaient, en -aient.', ['étaient', 'étais', 'avait']),
    Q('c9-oce-108', 1, T, 'Quand je suis arrivé au club, ma sœur', EA, 'était', 'déjà allée nager au bout de la plage.', '« Déjà » : elle est partie avant mon arrivée. « Aller » prend être, et « allée » s\'accorde avec « ma sœur » : elle était.', ['avait', 'avais', 'étais']),
    Q('c9-oce-109', 1, T, 'Le lendemain matin, nous avons vu que la tortue marine', EA, 'avait', 'pondu ses œufs dans le sable.', 'La ponte a eu lieu avant que nous la voyions : plus-que-parfait. « Pondre » prend avoir : elle avait, en -ait.', ['était', 'étais', 'avaient']),
    Q('c9-oce-110', 1, T, 'J\'étais heureux : la veille, j\'', EA, 'avais', 'nagé avec des dauphins.', '« La veille » place l\'action avant « j\'étais heureux » : plus-que-parfait. « Nager » prend avoir : j\'avais, en -ais.', ['étais', 'était', 'avait']),

    // Palier 2 : saisie, avoir ou être à l'imparfait
    Q('c9-oce-201', 2, T, 'Quand Jim Hawkins est arrivé à Bristol, Trelawney et Silver', EA, 'avaient', 'déjà recruté l\'équipage.', '« Déjà » : le recrutement a eu lieu avant l\'arrivée de Jim. « Recruter » prend avoir : ils avaient, en -aient.'),
    Q('c9-oce-202', 2, T, 'Quand le soleil s\'est couché, nous', EA, 'étions', 'déjà rentrés au port avec le voilier.', 'Nous sommes rentrés avant le coucher du soleil : plus-que-parfait. « Rentrer » prend être : nous étions, en -ions.'),
    Q('c9-oce-203', 2, T, 'Le moniteur souriait : la veille, tu', EA, 'avais', 'réussi ta première plongée.', '« La veille » : la plongée vient avant le sourire. « Réussir » prend avoir : tu avais, avec -ais à l\'imparfait.'),
    Q('c9-oce-204', 2, T, 'Quand notre bateau s\'est approché, la baleine', EA, 'avait', 'déjà plongé vers les profondeurs.', '« Déjà » : elle a plongé avant notre arrivée. « Plonger » prend avoir (comme « elle a plongé ») : elle avait.'),
    Q('c9-oce-205', 2, T, 'Le soir, vous étiez fatigués, car vous', EA, 'aviez', 'nagé toute la matinée dans les vagues.', 'La nage du matin vient avant la fatigue du soir : plus-que-parfait. « Nager » prend avoir : vous aviez, en -iez.'),
    Q('c9-oce-206', 2, T, 'Quand ses amis sont venus la chercher, Inès', EA, 'était', 'déjà arrivée au phare.', 'Inès est arrivée avant ses amis : plus-que-parfait. « Arriver » prend être, et « arrivée » s\'accorde avec Inès : elle était.'),
    Q('c9-oce-207', 2, T, 'Je ne voyais plus le crabe : il', EA, 'était', 'déjà retourné sous son rocher.', '« Déjà » : il est retourné sous son rocher avant que je regarde. « Retourner » prend être, comme aller ou revenir : il était.'),
    Q('c9-oce-208', 2, T, 'Le matin, le sable était tout lisse, car pendant la nuit la mer', EA, 'avait', 'effacé nos traces.', '« Pendant la nuit » : avant le matin, donc plus-que-parfait. « Effacer » prend avoir : la mer avait, en -ait.'),
    Q('c9-oce-209', 2, T, 'Quand le capitaine a donné le signal, les marins', EA, 'avaient', 'déjà hissé les voiles.', '« Déjà » : les voiles sont hissées avant le signal. « Hisser » prend avoir : les marins avaient, en -aient.'),
    Q('c9-oce-210', 2, T, 'Les enfants étaient ravis, car la veille ils', EA, 'étaient', 'allés voir les phoques sur la plage.', '« La veille » : la sortie vient avant la joie. « Aller » prend être, et « allés » s\'accorde avec « ils » : ils étaient.'),

    // Palier 3 : saisie, accords avec être, nous et vous
    Q('c9-oce-301', 3, T, 'Quand le gardien a ouvert la porte du phare, les visiteuses', EA, 'étaient', 'déjà arrivées devant l\'entrée.', 'Elles sont arrivées avant l\'ouverture : plus-que-parfait. « Arriver » prend être ; « arrivées » s\'accorde : elles étaient.'),
    Q('c9-oce-302', 3, T, 'Le vieux chalutier brillait au soleil : la veille, mon oncle et moi', EA, 'avions', 'repeint sa coque en bleu marine.', '« La veille » : avant « brillait », donc plus-que-parfait. « Mon oncle et moi » valent « nous », et « repeindre » prend avoir : nous avions.'),
    Q('c9-oce-303', 3, T, 'Quand la marée est remontée, vous', EA, 'étiez', 'déjà sortis de la grotte.', 'Vous êtes sortis avant la marée haute : plus-que-parfait. « Sortir » sans complément prend être : vous étiez, en -iez.'),
    Q('c9-oce-304', 3, T, 'Émerveillées, les plongeuses évoquaient encore les tortues marines que leur groupe', EA, 'avait', 'aperçues au large le matin même.', 'Le sujet est « leur groupe » (il), au singulier. « Apercevoir » prend avoir : il avait ; « aperçues » s\'accorde avec « les tortues », placées avant.'),
    Q('c9-oce-305', 3, T, 'Quand nous sommes revenus, la petite tortue', EA, 'était', 'déjà descendue jusqu\'à l\'eau.', '« Déjà » : elle est descendue avant notre retour. « Descendre » sans complément prend être ; « descendue » s\'accorde.'),
    Q('c9-oce-306', 3, T, 'Quand le guide a sonné la cloche, la plupart des passagers', EA, 'avaient', 'déjà pris place à l\'avant du bateau.', '« La plupart des passagers » demande un verbe au pluriel : ils avaient. « Prendre place » prend avoir, et « déjà » marque l\'action d\'avant.'),
    Q('c9-oce-307', 3, T, 'Mes cousines m\'ont raconté qu\'elles', EA, 'étaient', 'venues ici en bateau l\'année précédente.', '« L\'année précédente » : avant le récit. « Venir » prend être, et « venues » s\'accorde avec « elles » : elles étaient.'),
    Q('c9-oce-308', 3, T, 'Les biologistes se réjouissaient : la veille, au fond de la baie, l\'équipe de plongeurs du club', EA, 'avait', 'découvert un champ d\'anémones de mer.', 'Le sujet est « l\'équipe » (elle), au singulier, malgré « plongeurs ». « Découvrir » prend avoir : elle avait, en -ait.'),
    Q('c9-oce-309', 3, T, 'Nous étions contents : la veille, nous', EA, 'étions', 'partis voir les dauphins au lever du soleil.', '« La veille » : avant « nous étions contents ». « Partir » prend être ; « partis » s\'accorde avec « nous » : nous étions.'),
    Q('c9-oce-310', 3, T, 'Quand le bateau du parc marin a accosté, Léo et toi', EA, 'aviez', 'déjà ramassé tous les déchets de la plage.', '« Léo et toi » valent « vous » : vous aviez, en -iez. « Ramasser » prend avoir, et « déjà » marque l\'action d\'avant.'),

    // Palier 4 : saisie, pièges (verbes en « se », sortir ou descendre avec un complément, on, sujet inversé)
    Q('c9-oce-401', 4, T, 'Quand nous sommes arrivés, les enfants s\'', EA, 'étaient', 'déjà baignés dans l\'eau tiède du lagon.', 'Les verbes en « se » prennent toujours être : ils s\'étaient baignés. « Déjà » montre une action d\'avant notre arrivée.'),
    Q('c9-oce-402', 4, T, 'Quand nous sommes montés à bord, le capitaine', EA, 'avait', 'déjà sorti les gilets du coffre.', 'Piège : « sortir » suivi d\'un complément (« les gilets ») prend avoir : il avait sorti. « Déjà » : plus-que-parfait.'),
    Q('c9-oce-403', 4, T, 'Le capitaine félicita les passagers : pendant toute la tempête, ils', EA, 'étaient', 'restés calmes dans la cabine.', 'Piège : « rester » prend être, comme « devenir » : ils étaient restés. La tempête vient avant les félicitations.'),
    Q('c9-oce-404', 4, T, 'Quand le ferry est parti, les marins', EA, 'avaient', 'déjà descendu les valises dans la cale.', 'Piège : « descendre les valises » a un complément, donc avoir : ils avaient descendu. « Déjà » : plus-que-parfait.'),
    Q('c9-oce-405', 4, T, 'Quand nous avons rejoint la crique, Zoé et sa mère s\'', EA, 'étaient', 'déjà installées sur un rocher.', 'Verbe en « se » : être. Le sujet « Zoé et sa mère » est au pluriel : elles s\'étaient installées, avec -ées.'),
    Q('c9-oce-406', 4, T, 'Au dîner, on riait encore, car le matin on', EA, 'avait', 'aperçu un phoque qui faisait des bulles.', '« On » se conjugue comme « il » : on avait aperçu. Le matin vient avant le dîner : c\'est le plus-que-parfait.'),
    Q('c9-oce-407', 4, T, 'Au réveil, nous avons vu que le grand voilier aux voiles rouges', EA, 'était', 'reparti vers le large.', 'Le sujet est « le grand voilier » (il), pas « les voiles ». « Repartir » prend être : il était reparti, avant notre réveil.'),
    Q('c9-oce-408', 4, T, 'Quand le moniteur est revenu, vous vous', EA, 'étiez', 'déjà équipés pour la plongée.', '« Vous vous » : verbe en « se », donc être. « Déjà » montre l\'action d\'avant : vous vous étiez équipés, en -iez.'),
    Q('c9-oce-409', 4, T, 'Nous avons visité le phare où', EA, 'était', 'née notre arrière-grand-mère, cent ans plus tôt.', 'Sujet inversé : « notre arrière-grand-mère ». « Naître » prend être : elle était née, « cent ans plus tôt » que la visite.'),
    Q('c9-oce-410', 4, T, 'Le soir, Paul était ravi : ses amis et lui', EA, 'avaient', 'passé l\'après-midi à observer les marées.', 'Piège : « passer l\'après-midi » a un complément, donc avoir. Le sujet « ses amis et lui » vaut « ils » : ils avaient.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes courants (l'indicatif, le futur, une autre personne)
    J('c10-oce-101', 1, T, 'Il faut que tu', 'dire', 'dises', 'bonjour au gardien du phare.', 'Après « il faut que », le verbe est au subjonctif. Avec « tu », la terminaison est -es : que tu dises.', ['dis', 'diras', 'disent']),
    J('c10-oce-102', 1, T, 'Le moniteur veut que nous', 'mettre', 'mettions', 'nos palmes avant de sauter.', '« Veut que » demande le subjonctif. Avec « nous », la terminaison est -ions : que nous mettions.', ['mettons', 'mettrons', 'mettiez']),
    J('c10-oce-103', 1, T, 'On éteint les lampes pour que les tortues', 'pouvoir', 'puissent', 'pondre.', '« Pour que » exprime un but : subjonctif. « Pouvoir » est irrégulier : qu\'elles puissent, avec -ent.', ['peuvent', 'pourront', 'puisse']),
    J('c10-oce-104', 1, T, 'Maman veut que je', 'finir', 'finisse', 'mon château de sable avant la marée haute.', 'Après « veut que », c\'est le subjonctif. « Finir » donne que je finisse, avec -isse, et non « je finis ».', ['finis', 'finirai', 'finissent']),
    J('c10-oce-105', 1, T, 'Il faut que vous', 'écrire', 'écriviez', 'le nom des coquillages sur les étiquettes.', 'Après « il faut que », le subjonctif. Avec « vous », la terminaison est -iez : que vous écriviez.', ['écrivez', 'écrirez', 'écrivent']),
    J('c10-oce-106', 1, T, 'Le capitaine souhaite que tu', 'prendre', 'prennes', 'la barre un moment.', '« Souhaite que » demande le subjonctif. « Prendre » double le n : que tu prennes, avec -es.', ['prends', 'prendras', 'prenne']),
    J('c10-oce-107', 1, T, 'Pour voir les baleines, il faut qu\'il', 'faire', 'fasse', 'beau sur la mer.', 'Après « il faut que », c\'est le subjonctif. « Faire » est irrégulier : qu\'il fasse, avec -e.', ['fait', 'fera', 'fassent']),
    J('c10-oce-108', 1, T, 'Je veux que mes amis', 'venir', 'viennent', 'avec moi au club de plongée.', '« Je veux que » demande le subjonctif. « Venir » donne qu\'ils viennent, avec deux n et -ent.', ['viendront', 'vient', 'vienne']),
    J('c10-oce-109', 1, T, 'Pour que nous', 'regarder', 'regardions', 'les poissons, le guide allume sa lampe.', '« Pour que » exprime un but : subjonctif. Avec « nous », la terminaison est -ions : que nous regardions.', ['regardons', 'regarderons', 'regardiez']),
    J('c10-oce-110', 1, T, 'Il faut que chaque marin', 'savoir', 'sache', 'faire des nœuds solides.', 'Après « il faut que », le subjonctif. « Savoir » est irrégulier : qu\'il sache, avec -e.', ['sait', 'saura', 'sachent']),

    // Palier 2 : saisie, verbes en -er, finir, prendre
    J('c10-oce-201', 2, T, 'Il faut que tu', 'ranger', 'ranges', 'ton masque dans le sac après la plongée.', 'Après « il faut que », le subjonctif. Avec « tu », un verbe en -er prend -es : que tu ranges.'),
    J('c10-oce-202', 2, T, 'Le capitaine Nemo veut que nous', 'observer', 'observions', 'les poissons par la vitre du salon.', '« Veut que » demande le subjonctif. Avec « nous », la terminaison est -ions et non -ons : que nous observions.'),
    J('c10-oce-203', 2, T, 'Pour que les bateaux', 'trouver', 'trouvent', 'le port la nuit, le phare brille jusqu\'au matin.', '« Pour que » exprime un but : subjonctif. Avec « les bateaux » (ils), la terminaison est -ent.'),
    J('c10-oce-204', 2, T, 'Je voudrais que vous', 'nager', 'nagiez', 'jusqu\'à la bouée avec moi.', 'Après « je voudrais que », le subjonctif. Avec « vous », -iez : que vous nagiez, sans e après le g.'),
    J('c10-oce-205', 2, T, 'Il faut que la tortue', 'choisir', 'choisisse', 'une plage calme pour pondre.', 'Après « il faut que », le subjonctif. « Choisir » fait comme « finir » : qu\'elle choisisse, avec -isse.'),
    J('c10-oce-206', 2, T, 'Papa attend que je', 'prendre', 'prenne', 'mon tuba avant de partir à la plage.', '« Attend que » demande le subjonctif. « Prendre » double le n : que je prenne, avec -e.'),
    J('c10-oce-207', 2, T, 'Il faut que les enfants', 'remplir', 'remplissent', 'leurs seaux d\'eau de mer pour observer les crevettes.', 'Après « il faut que », le subjonctif. « Remplir » fait comme « finir » : qu\'ils remplissent, en -issent.'),
    J('c10-oce-208', 2, T, 'Pour que tu', 'apprendre', 'apprennes', 'à plonger, le club propose des cours le samedi.', '« Pour que » exprime un but : subjonctif. « Apprendre » fait comme « prendre » : que tu apprennes.'),
    J('c10-oce-209', 2, T, 'Je veux que vous', 'ramasser', 'ramassiez', 'les plus jolis coquillages de la plage.', '« Je veux que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous ramassiez.'),
    J('c10-oce-210', 2, T, 'Il faut que nous', 'finir', 'finissions', 'de gonfler le canot avant midi.', 'Après « il faut que », le subjonctif. Avec « nous », « finir » donne que nous finissions, en -issions.'),

    // Palier 3 : saisie, verbes irréguliers
    J('c10-oce-301', 3, T, 'Il faut que tu', 'avoir', 'aies', 'ta carte du club pour louer un kayak.', 'Après « il faut que », le subjonctif. « Avoir » donne que tu aies, avec -es, comme « que j\'aie ».'),
    J('c10-oce-302', 3, T, 'Le capitaine veut que les mousses', 'tenir', 'tiennent', 'la corde bien serrée.', '« Veut que » demande le subjonctif. « Tenir » fait comme « venir » : qu\'ils tiennent, avec deux n.'),
    J('c10-oce-303', 3, T, 'Pour qu\'il', 'pouvoir', 'puisse', 'voir les récifs, mon petit frère porte un masque.', '« Pour que » exprime un but : subjonctif. « Pouvoir » est irrégulier : qu\'il puisse, avec -e.'),
    J('c10-oce-304', 3, T, 'Après cette longue nage, il faut que je', 'boire', 'boive', 'un grand verre d\'eau.', 'Après « il faut que », le subjonctif. « Boire » change de radical : que je boive, avec -e.'),
    J('c10-oce-305', 3, T, 'Le moniteur veut que tu', 'recevoir', 'reçoives', 'ton diplôme de plongée samedi.', '« Veut que » demande le subjonctif. « Recevoir » donne que tu reçoives, avec une cédille et -es.'),
    J('c10-oce-306', 3, T, 'Il faut que les plongeurs', 'savoir', 'sachent', 'lire la carte des marées.', 'Après « il faut que », le subjonctif. « Savoir » est irrégulier : qu\'ils sachent, avec -ent.'),
    J('c10-oce-307', 3, T, 'Je souhaite que ma cousine', 'venir', 'vienne', 'voir les phoques avec nous.', '« Je souhaite que » demande le subjonctif. « Venir » donne qu\'elle vienne, avec deux n et -e.'),
    J('c10-oce-308', 3, T, 'Il faut que le capitaine', 'connaître', 'connaisse', 'chaque rocher de la baie.', 'Après « il faut que », le subjonctif. « Connaître » donne qu\'il connaisse, avec -sse et sans accent.'),
    J('c10-oce-309', 3, T, 'Pour que je', 'comprendre', 'comprenne', 'les marées, ma tante me montre un calendrier.', '« Pour que » exprime un but : subjonctif. « Comprendre » fait comme « prendre » : que je comprenne.'),
    J('c10-oce-310', 3, T, 'Il faut que tu', 'lire', 'lises', 'les panneaux sur les tortues marines.', 'Après « il faut que », le subjonctif. « Lire » donne que tu lises, avec un s et la terminaison -es.'),

    // Palier 4 : saisie, nous et vous, « bien que », « avant que »
    J('c10-oce-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'prêts à partir avant le lever du soleil.', 'Après « il faut que », le subjonctif. « Être » est irrégulier : que nous soyons, avec y et sans i.'),
    J('c10-oce-402', 4, T, 'Bien que vous', 'aller', 'alliez', 'souvent à la plage, vous n\'avez jamais vu de phoque.', '« Bien que » est toujours suivi du subjonctif. Avec « vous », « aller » donne que vous alliez, en -iez.'),
    J('c10-oce-403', 4, T, 'Il faut que, d\'ici la tombée de la nuit, le vieux pêcheur et son fils', 'pouvoir', 'puissent', 'rentrer au port.', 'Le sujet est éloigné et double : « le vieux pêcheur et son fils » valent « ils ». Après « il faut que », « pouvoir » donne qu\'ils puissent.'),
    J('c10-oce-404', 4, T, 'Bien que nous', 'avoir', 'ayons', 'peu de temps, nous visitons le phare.', '« Bien que » demande le subjonctif. « Avoir » donne que nous ayons, avec y et sans i.'),
    J('c10-oce-405', 4, T, 'Il est important que vous ne', 'rire', 'riiez', 'pas trop fort près des nids de tortues.', '« Il est important que » demande le subjonctif. Le radical ri- reçoit -iez : que vous riiez, avec deux i (et non « riez », l\'indicatif).'),
    J('c10-oce-406', 4, T, 'Bien que le récif', 'paraître', 'paraisse', 'immobile, il est plein de vie.', '« Bien que » demande le subjonctif. « Paraître » donne qu\'il paraisse, avec -sse et sans accent.'),
    J('c10-oce-407', 4, T, 'Bien que vous', 'croire', 'croyiez', 'avoir tout vu, le récif cache encore mille surprises.', '« Bien que » demande le subjonctif. « Croire » garde le y et prend -iez : que vous croyiez (et non « croyez », l\'indicatif).'),
    J('c10-oce-408', 4, T, 'Il faut que nous', 'appeler', 'appelions', 'le capitaine du port avant de rentrer.', 'Après « il faut que », le subjonctif. Avec « nous », « appeler » garde un seul l : que nous appelions.'),
    J('c10-oce-409', 4, T, 'Bien que vous', 'faire', 'fassiez', 'de la voile depuis peu, vous naviguez très bien.', '« Bien que » demande le subjonctif. « Faire » donne que vous fassiez, avec -ss- et -iez.'),
    J('c10-oce-410', 4, T, 'Avant que nous', 'aller', 'allions', 'voir les dauphins, le guide nous explique les règles.', '« Avant que » demande le subjonctif. Avec « nous », « aller » donne que nous allions, en -ions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent (invariable) ou adjectif (accordé)
    A('c11-oce-101', 1, T, 'Les dauphins jouent en', 'sauter', 'sautant', 'par-dessus les vagues.', 'Après « en », c\'est un participe présent (gérondif) : il est invariable, toujours en -ant.', ['sautants', 'sautante', 'sautent']),
    A('c11-oce-102', 1, T, 'Le soir, le phare envoie sur la mer une lumière', 'briller', 'brillante', '.', '« Brillante » décrit la lumière : c\'est un adjectif. Il s\'accorde avec « une lumière », au féminin singulier.', ['brillant', 'brillants', 'brillantes']),
    A('c11-oce-103', 1, T, 'En', 'nager', 'nageant', 'doucement, tu verras mieux les poissons.', 'Après « en », participe présent invariable. On garde le e après le g pour le son doux : nageant.', ['nagant', 'nageants', 'nageante']),
    A('c11-oce-104', 1, T, 'Les tortues marines,', 'traverser', 'traversant', 'l\'océan, parcourent des milliers de kilomètres.', 'Suivi d\'un complément (« l\'océan »), c\'est un participe présent : il ne s\'accorde pas, toujours -ant.', ['traversantes', 'traversante', 'traversants']),
    A('c11-oce-105', 1, T, 'Ces coquillages ont des couleurs', 'étonner', 'étonnantes', ', du rose au violet.', '« Étonnantes » décrit une qualité des couleurs : adjectif. Il s\'accorde au féminin pluriel : -antes.', ['étonnant', 'étonnants', 'étonnante']),
    A('c11-oce-106', 1, T, 'Les marins chantent en', 'hisser', 'hissant', 'les voiles du grand bateau.', 'Après « en », participe présent (gérondif) : invariable. On écrit hissant, sans s ni e.', ['hissants', 'hissante', 'hissent']),
    A('c11-oce-107', 1, T, 'Nous avons passé une journée', 'amuser', 'amusante', 'sur le bateau de pêche.', '« Amusante » décrit la journée : adjectif. Il s\'accorde avec « une journée », féminin singulier : -ante.', ['amusant', 'amusants', 'amusantes']),
    A('c11-oce-108', 1, T, 'Les vagues', 'arriver', 'arrivant', 'sur la plage effacent nos traces.', 'Suivi d\'un complément (« sur la plage »), il montre une action : participe présent, invariable en -ant.', ['arrivantes', 'arrivante', 'arrivants']),
    A('c11-oce-109', 1, T, 'Les plongeurs ont filmé des poissons aux reflets', 'changer', 'changeants', '.', '« Changeants » décrit les reflets : adjectif, masculin pluriel. On garde le e après le g : -geants.', ['changeant', 'changeantes', 'changants']),
    A('c11-oce-110', 1, T, 'Le gardien monte l\'escalier du phare en', 'siffler', 'sifflant', '.', 'Après « en », c\'est le gérondif : un participe présent qui ne change jamais. On écrit sifflant.', ['sifflants', 'sifflante', 'sifflent']),

    // Palier 2 : saisie
    A('c11-oce-201', 2, T, 'En', 'observer', 'observant', 'les marées, on apprend à lire la carte du port.', 'Après « en », participe présent (gérondif) : il est invariable, terminaison -ant.'),
    A('c11-oce-202', 2, T, 'Les baleines', 'souffler', 'soufflant', 'de grands jets d\'eau émerveillent les touristes.', 'Suivi du complément « de grands jets d\'eau », c\'est un participe présent : invariable, sans s.'),
    A('c11-oce-203', 2, T, 'La visite de l\'aquarium était vraiment', 'intéresser', 'intéressante', '.', '« Intéressante » décrit la visite : adjectif. Il s\'accorde avec « la visite », féminin singulier : -ante.'),
    A('c11-oce-204', 2, T, 'Les enfants ramassent des coquillages en', 'marcher', 'marchant', 'pieds nus.', 'Après « en », participe présent : il ne change jamais. On écrit marchant, même avec « les enfants ».'),
    A('c11-oce-205', 2, T, 'Le récif abrite des anémones aux couleurs', 'éclater', 'éclatantes', '.', '« Éclatantes » décrit les couleurs : adjectif. Il s\'accorde avec « couleurs », féminin pluriel : -antes.'),
    A('c11-oce-206', 2, T, 'Les mouettes,', 'suivre', 'suivant', 'les bateaux de pêche, crient au-dessus du port.', 'Suivi du complément « les bateaux », c\'est un participe présent : invariable en -ant.'),
    A('c11-oce-207', 2, T, 'Le capitaine nous a raconté des aventures', 'captiver', 'captivantes', 'sur les mers du Sud.', '« Captivantes » décrit une qualité des aventures : adjectif, accordé au féminin pluriel : -antes.'),
    A('c11-oce-208', 2, T, 'Les phares,', 'guider', 'guidant', 'les navires dans la nuit, brillent jusqu\'au matin.', 'Suivi du complément « les navires », c\'est un participe présent : il est invariable, en -ant.'),
    A('c11-oce-209', 2, T, 'En', 'plonger', 'plongeant', 'avec un masque, Inès a vu une raie.', 'Après « en », participe présent invariable. On garde le e après le g pour le son doux : plongeant.'),
    A('c11-oce-210', 2, T, 'Les récifs de corail sont des milieux très', 'vivre', 'vivants', '.', '« Vivants » décrit une qualité des milieux : adjectif. Il s\'accorde au masculin pluriel : -ants.'),

    // Palier 3 : saisie, participe ou adjectif dans des phrases plus longues
    A('c11-oce-301', 3, T, 'Nous avons admiré des vagues', 'impressionner', 'impressionnantes', 'au pied du phare.', '« Impressionnantes » décrit les vagues : adjectif. Il s\'accorde avec « des vagues », féminin pluriel.'),
    A('c11-oce-302', 3, T, 'Les marins,', 'connaître', 'connaissant', 'bien les marées, sortent du port à l\'aube.', 'Suivi du complément « les marées », c\'est un participe présent : invariable, en -ant.'),
    A('c11-oce-303', 3, T, 'Les nuits d\'été, la mer devient', 'scintiller', 'scintillante', 'sous la lune.', '« Scintillante » décrit la mer : adjectif. Il s\'accorde avec « la mer », féminin singulier : -ante.'),
    A('c11-oce-304', 3, T, 'Les plongeuses,', 'avoir', 'ayant', 'peu d\'air dans leurs bouteilles, remontèrent vers la surface.', 'Suivi du complément « peu d\'air », c\'est un participe présent : invariable, même avec « les plongeuses ». « Avoir » donne ayant, avec un y.'),
    A('c11-oce-305', 3, T, 'Les crabes,', 'creuser', 'creusant', 'des trous dans le sable, se cachent à marée basse.', 'Suivi du complément « des trous », c\'est un participe présent : il reste invariable, en -ant.'),
    A('c11-oce-306', 3, T, 'Les élèves trouvent les cours de voile', 'passionner', 'passionnants', '.', '« Passionnants » décrit les cours : adjectif. Il s\'accorde avec « les cours », masculin pluriel : -ants.'),
    A('c11-oce-307', 3, T, 'Les enfants,', 'tenir', 'tenant', 'leurs seaux à la main, courent vers les rochers.', 'Suivi du complément « leurs seaux », c\'est un participe présent : invariable, même au pluriel.'),
    A('c11-oce-308', 3, T, 'Le guide nous montre des poissons aux formes', 'surprendre', 'surprenantes', '.', '« Surprenantes » décrit les formes : adjectif. Il s\'accorde avec « formes », féminin pluriel : -antes.'),
    A('c11-oce-309', 3, T, 'Les chants', 'émouvoir', 'émouvants', 'des baleines résonnent sous l\'eau.', '« Émouvants » décrit une qualité des chants : adjectif. Il s\'accorde au masculin pluriel : -ants.'),
    A('c11-oce-310', 3, T, 'Ne', 'voir', 'voyant', 'plus la côte, les marins se repérèrent grâce aux étoiles.', 'Une action avec un complément (« la côte ») : participe présent, invariable malgré « les marins ». « Voir » donne voyant, avec un y.'),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-oce-401', 4, T, 'Cette longue nage contre le courant était très', 'fatiguer', 'fatigante', '.', 'Adjectif (une qualité de la nage) : il s\'écrit sans u, fatigante, et s\'accorde au féminin. Le participe est fatiguant.'),
    A('c11-oce-402', 4, T, 'La plongée,', 'fatiguer', 'fatiguant', 'les muscles des jambes, donne faim aux enfants.', 'Suivi du complément « les muscles », c\'est le participe présent : il garde le u du verbe, fatiguant.'),
    A('c11-oce-403', 4, T, 'Le jour', 'précéder', 'précédant', 'la grande course de voiliers, le port était en fête.', 'Suivi du complément « la course », c\'est le participe présent, en -ant : précédant. L\'adjectif s\'écrit précédent.'),
    A('c11-oce-404', 4, T, 'Les dauphins étaient déjà venus la semaine', 'précéder', 'précédente', '.', '« Précédente » décrit la semaine : adjectif en -ent, accordé au féminin. Le participe présent s\'écrit précédant.'),
    A('c11-oce-405', 4, T, 'Le moniteur a donné des arguments', 'convaincre', 'convaincants', 'pour protéger les récifs.', 'Adjectif qui décrit les arguments : il s\'écrit avec c, convaincants, accordé au pluriel. Le participe est convainquant.'),
    A('c11-oce-406', 4, T, 'Le guide,', 'convaincre', 'convainquant', 'les touristes de ne pas toucher le corail, protège le récif.', 'Suivi du complément « les touristes », c\'est le participe présent : il s\'écrit avec qu, convainquant.'),
    A('c11-oce-407', 4, T, 'Ici, les deux grands bassins sont', 'communiquer', 'communicants', ', et les poissons passent de l\'un à l\'autre.', 'Adjectif qui décrit les bassins : il s\'écrit avec c, communicants, au pluriel. Le participe est communiquant.'),
    A('c11-oce-408', 4, T, 'Les dauphins,', 'communiquer', 'communiquant', 'entre eux par des sifflements, nagent en groupe.', 'Suivi d\'un complément, il montre une action : participe présent avec qu, communiquant, invariable.'),
    A('c11-oce-409', 4, T, 'Le personnel', 'naviguer', 'navigant', 'du bateau accueille les passagers.', '« Navigant » décrit le personnel (celui qui travaille à bord) : adjectif, sans u. Le participe est naviguant.'),
    A('c11-oce-410', 4, T, 'En', 'naviguer', 'naviguant', 'le long de la côte, nous avons compté douze phares.', 'Après « en », c\'est le participe présent : il garde le u du verbe, naviguant, et ne s\'accorde pas.')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, tous les temps mélangés
    XP('c12-oce-101', 1, T, 'Regarde : en ce moment, les phoques', 'dormir', 'dorment', 'sur les rochers.', '« Regarde » et « en ce moment » : présent. Avec « les phoques » (ils), « dormir » fait ils dorment, en -ent.', ['dort', 'dormaient', 'dormiront']),
    XI('c12-oce-102', 1, T, 'Autrefois, chaque soir, le gardien', 'monter', 'montait', 'allumer la lampe du phare.', '« Autrefois, chaque soir » : une habitude du passé, donc l\'imparfait. Avec « il », la terminaison est -ait.', ['monte', 'montera', 'montais']),
    XF('c12-oce-103', 1, T, 'L\'été prochain, quand nous serons en Bretagne, nous', 'visiter', 'visiterons', 'le phare.', '« L\'été prochain » et « quand nous serons » : futur. Avec « nous », la terminaison est -rons.', ['visitons', 'visiterions', 'visiterez']),
    XE('c12-oce-104', 1, T, 'Demain, nous allons', 'observer', 'observer', 'les marées depuis la falaise.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['observé', 'observions', 'observez']),
    XC('c12-oce-105', 1, T, 'Hier, au large, nous avons', 'apercevoir', 'aperçu', 'trois baleines.', '« Hier » et « avons » : passé composé. Le participe passé d\'« apercevoir » est aperçu, avec une cédille et -u.', ['aperçus', 'apercevoir', 'aperçut']),
    XD('c12-oce-106', 1, T, 'Si j\'avais un bateau, je', 'naviguer', 'naviguerais', 'jusqu\'aux îles.', '« Si j\'avais » (si + imparfait) demande le conditionnel. Avec « je », la terminaison est -rais, avec un s.', ['naviguerai', 'navigue', 'naviguera']),
    XO('c12-oce-107', 1, T, '', 'regarder', 'Regardez', ', les enfants : un dauphin saute près du bateau !', 'On donne un ordre aux enfants, sans sujet : impératif avec « vous ». La terminaison est -ez : regardez.', ['Regarder', 'Regardé', 'Regardes']),
    XS('c12-oce-108', 1, T, 'Soudain, une tortue marine', 'sortir', 'sortit', 'la tête de l\'eau pour respirer.', '« Soudain » annonce une action brève : passé simple. « Sortir » fait elle sortit, avec -it.', ['sortait', 'sortira', 'sortirent']),
    XJ('c12-oce-109', 1, T, 'Il faut que tu', 'mettre', 'mettes', 'de la crème solaire avant la sortie en mer.', 'Après « il faut que », le subjonctif. Avec « tu », la terminaison est -es : que tu mettes.', ['mets', 'mettras', 'mette']),
    XA('c12-oce-110', 1, T, 'Les enfants rient en', 'éclabousser', 'éclaboussant', 'leurs parents dans les vagues.', 'Après « en », c\'est un participe présent (gérondif) : il ne s\'accorde jamais, toujours -ant.', ['éclaboussants', 'éclaboussante', 'éclaboussent']),

    // Palier 2 : saisie
    XQ('c12-oce-201', 2, T, 'Quand le bateau a jeté l\'ancre, les plongeurs', EA, 'avaient', 'déjà enfilé leurs palmes.', '« Déjà » : action d\'avant l\'arrêt du bateau, plus-que-parfait. « Enfiler » prend avoir : ils avaient.'),
    XF('c12-oce-202', 2, T, 'Quand tu seras grande, tu', 'devenir', 'deviendras', 'peut-être biologiste marine.', '« Quand tu seras grande » annonce le futur. « Devenir » fait comme « venir » : tu deviendras, en -ras.'),
    XD('c12-oce-203', 2, T, 'Si j\'avais des palmes, je', 'pouvoir', 'pourrais', 'nager jusqu\'à l\'île de Kensuké.', '« Si j\'avais » demande le conditionnel. « Pouvoir » a deux r : je pourrais, avec -rais.'),
    XI('c12-oce-204', 2, T, 'Quand mon grand-père était jeune, il', 'réparer', 'réparait', 'les filets chaque hiver.', '« Quand mon grand-père était jeune » et « chaque hiver » : habitude passée, imparfait. Avec « il » : -ait.'),
    XP('c12-oce-205', 2, T, 'En ce moment, vous', 'prendre', 'prenez', 'le bateau pour l\'île aux oiseaux.', '« En ce moment » : présent. Avec « vous », « prendre » fait vous prenez, avec un seul n et -ez.'),
    XS('c12-oce-206', 2, T, 'Ce jour-là, les marins', 'lever', 'levèrent', 'l\'ancre à l\'aube et quittèrent la baie.', '« Ce jour-là » et « quittèrent » : passé simple. Avec « ils », un verbe en -er prend -èrent : levèrent.'),
    XO('c12-oce-207', 2, T, '', 'finir', 'Finis', 'ton sandwich, Hugo, le bateau va partir !', 'Ordre donné à Hugo, sans sujet : impératif avec « tu ». « Finir » n\'est pas en -er, il garde son s : finis.'),
    XC('c12-oce-208', 2, T, 'Ce matin, la monitrice a', 'ouvrir', 'ouvert', 'le coffre aux palmes.', '« Ce matin » et l\'auxiliaire « a » : passé composé. Le participe passé d\'« ouvrir » est ouvert, en -ert.'),
    XJ('c12-oce-209', 2, T, 'Le guide veut que vous', 'rester', 'restiez', 'près de la bouée jaune.', '« Veut que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous restiez.'),
    XE('c12-oce-210', 2, T, 'Après la plongée, Léa a', 'rincer', 'rincé', 'son masque à l\'eau douce.', 'Après l\'auxiliaire « a », c\'est le participe passé : remplace par « vendu », c\'est la forme en -é.'),

    // Palier 3 : saisie, phrases plus riches
    XQ('c12-oce-301', 3, T, 'Au retour, Tom raconta que la veille, au large de la pointe, une tortue marine', EA, 'était', 'remontée juste à côté de lui.', '« La veille » : l\'action vient avant le récit, c\'est le plus-que-parfait. « Remonter » sans complément prend être, comme monter : elle était remontée.'),
    XS('c12-oce-302', 3, T, 'Soudain, le dauphin', 'prendre', 'prit', 'son élan et bondit au-dessus de la vague.', '« Soudain » et « bondit » : passé simple. « Prendre » fait il prit, avec -it.'),
    XD('c12-oce-303', 3, T, 'Si la mer était calme, nous', 'aller', 'irions', 'pêcher des crevettes à marée basse.', '« Si la mer était » demande le conditionnel. « Aller » change de radical : nous irions, en -rions.'),
    XF('c12-oce-304', 3, T, 'Demain, quand la marée sera basse, les enfants', 'faire', 'feront', 'un grand château de sable.', '« Demain » et « quand la marée sera » : futur. « Faire » change de radical : ils feront, en -ront.'),
    XP('c12-oce-305', 3, T, 'Regarde : ce banc de dauphins qui nous accompagne depuis l\'aube', 'suivre', 'suit', 'encore notre sillage !', '« Regarde » et « encore » : présent. Le sujet est « ce banc », au singulier, et non « dauphins » : il suit, avec un t.'),
    XA('c12-oce-306', 3, T, 'Sur la mer, le soleil couchant laisse des reflets', 'éblouir', 'éblouissants', '.', '« Éblouissants » décrit les reflets : adjectif, accordé au masculin pluriel : -ants.'),
    XJ('c12-oce-307', 3, T, 'Bien que la plage', 'être', 'soit', 'loin, nous y allons à vélo.', '« Bien que » demande le subjonctif. « Être » est irrégulier : qu\'elle soit, avec -t.'),
    XI('c12-oce-308', 3, T, 'À cette époque, les gardiens', 'vivre', 'vivaient', 'toute l\'année dans le phare.', '« À cette époque » : une situation qui durait, imparfait. Avec « les gardiens » (ils) : -aient.'),
    XC('c12-oce-309', 3, T, 'L\'été dernier, mes cousins sont', 'venir', 'venus', 'voir les tortues avec nous.', '« L\'été dernier » et « sont » : passé composé avec être. Le participe s\'accorde avec « mes cousins » : venus.'),
    XO('c12-oce-310', 3, T, 'Pour voir les poissons,', 'mettre', 'mettez', 'vos masques, les amis !', 'Ordre aux amis (« vos masques »), sans sujet : impératif avec « vous ». La terminaison est -ez.'),

    // Palier 4 : saisie, pièges
    XD('c12-oce-401', 4, T, 'Si nous avions le temps, je', 'plonger', 'plongerais', 'encore une fois près du récif.', '« Si nous avions » : condition, donc conditionnel. Avec « je », -rais avec un s (et non le futur -rai).'),
    XF('c12-oce-402', 4, T, 'C\'est promis : quand tu viendras, je te', 'montrer', 'montrerai', 'le phare.', '« Quand tu viendras » et « c\'est promis » : futur certain. Avec « je », -rai sans s (pas le conditionnel).'),
    XS('c12-oce-403', 4, T, 'Ce jour-là, nous', 'apercevoir', 'aperçûmes', 'un banc de dauphins au large et nous le suivîmes jusqu\'à la côte.', '« Ce jour-là » et « suivîmes » : récit au passé simple. Avec « nous », -ûmes, avec une cédille et un accent circonflexe.'),
    XS('c12-oce-404', 4, T, 'Alors, le capitaine', 'venir', 'vint', 'sur le pont et salua les passagers.', '« Alors » et « salua » : passé simple. « Venir » fait il vint, avec -int.'),
    XQ('c12-oce-405', 4, T, 'Quand maman est revenue, mes sœurs s\'', EA, 'étaient', 'déjà endormies sur le sable chaud.', '« Déjà » : elles se sont endormies avant le retour de maman, c\'est le plus-que-parfait. Verbe en « se », donc être : elles s\'étaient endormies.'),
    XJ('c12-oce-406', 4, T, 'Il faut que nous', 'faire', 'fassions', 'le tour de l\'île avant la marée haute.', 'Après « il faut que », le subjonctif. « Faire » donne que nous fassions, avec -ss- et -ions.'),
    XO('c12-oce-407', 4, T, '', 'être', 'Soyez', 'patients, les enfants : vous verrez bientôt les baleines remonter pour respirer.', 'Conseil donné aux enfants (« vous verrez »), sans sujet : impératif avec « vous ». « Être » fait soyez.'),
    XA('c12-oce-408', 4, T, 'Ces deux coquillages ont des formes très', 'différer', 'différentes', '.', '« Différentes » décrit les formes : adjectif en -ent, accordé au féminin pluriel. Le participe est différant.'),
    XE('c12-oce-409', 4, T, 'Depuis le pont, nous avons vu les dauphins', 'sauter', 'sauter', 'autour de la proue.', 'Piège : « avons vu » porte déjà le passé composé ; « sauter » est un second verbe, à l\'infinitif. Remplace par « mordre » : c\'est -er.'),
    XC('c12-oce-410', 4, T, 'Mardi dernier, les filles de ma classe sont', 'descendre', 'descendues', 'jusqu\'à la plage en courant.', '« Mardi dernier » et « sont » : passé composé avec être. Le participe s\'accorde avec « les filles » : -ues.')
  ]);
})();
