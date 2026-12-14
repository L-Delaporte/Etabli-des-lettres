/** Thème cuisine : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'cuisine';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const P = LettresBank.form('conj-12', 'conj-present');
  const I = LettresBank.form('conj-12', 'conj-imparfait');
  const F = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const R = LettresBank.form('conj-12', 'plus-que-parfait');
  const U = LettresBank.form('conj-12', 'subjonctif');
  const N = LettresBank.form('conj-12', 'participes');
  const B = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait
    Q('c9-cui-101', 1, T, 'Quand nous sommes arrivés à la boulangerie, le boulanger', B, 'avait', 'déjà vendu toutes ses baguettes.', '« Quand nous sommes arrivés » : la vente a eu lieu avant, c\'est le plus-que-parfait. « Vendre » prend avoir : il avait.', ['était', 'étais', 'avais']),
    Q('c9-cui-102', 1, T, 'Lorsque je suis entré dans la cuisine, mes parents', B, 'avaient', 'déjà préparé une tarte aux pommes.', 'La tarte a été préparée avant mon entrée : plus-que-parfait. « Préparer » prend avoir, avec « ils » : avaient.', ['étaient', 'étais', 'avait']),
    Q('c9-cui-103', 1, T, 'Quand mamie est rentrée du marché, nous', B, 'avions', 'déjà épluché les pommes de terre.', '« Quand mamie est rentrée » : nous avons épluché avant, c\'est le plus-que-parfait. « Éplucher » prend avoir : nous avions.', ['étions', 'étais', 'aviez']),
    Q('c9-cui-104', 1, T, 'La soupe sentait bon, car la veille, tu', B, 'avais', 'cueilli du basilic au jardin.', '« La veille » : la cueillette a eu lieu avant, c\'est le plus-que-parfait. « Cueillir » prend avoir, avec « tu » : tu avais.', ['étais', 'était', 'avait']),
    Q('c9-cui-105', 1, T, 'Quand le marchand a ouvert son étal, les clientes', B, 'étaient', 'déjà arrivées avec leurs paniers.', 'Les clientes sont arrivées avant l\'ouverture : plus-que-parfait. « Arriver » fait partie de la quinzaine de verbes qui prennent être (aller, venir, partir…) : elles étaient.', ['avaient', 'avais', 'était']),
    Q('c9-cui-106', 1, T, 'Quand les invités sont arrivés, vous', B, 'aviez', 'dressé une jolie table pour le goûter.', 'La table a été dressée avant l\'arrivée des invités : plus-que-parfait. « Dresser » prend avoir : vous aviez.', ['étiez', 'étais', 'avions']),
    Q('c9-cui-107', 1, T, 'Ma sœur était fière : la semaine précédente, elle', B, 'était', 'allée seule à son cours de pâtisserie.', '« La semaine précédente » : action passée avant une autre, plus-que-parfait. « Aller » prend être, et « allée » s\'accorde : elle était.', ['avait', 'avais', 'étais']),
    Q('c9-cui-108', 1, T, 'Quand le minuteur du four a sonné, j\'', B, 'avais', 'déjà lavé tous les ustensiles.', '« Quand le minuteur a sonné » : la vaisselle était faite avant, c\'est le plus-que-parfait. « Laver » prend avoir : j\'avais.', ['étais', 'était', 'avait']),
    Q('c9-cui-109', 1, T, 'Lorsque papa a servi les crêpes, mes cousines', B, 'étaient', 'déjà descendues de leur chambre.', 'Elles sont descendues avant le service : plus-que-parfait. « Descendre » sans complément prend être, comme aller ou partir : elles étaient.', ['avaient', 'avais', 'était']),
    Q('c9-cui-110', 1, T, 'Le cuisinier souriait, car il', B, 'avait', 'réussi sa première mayonnaise.', 'Il a réussi la mayonnaise avant de sourire : c\'est le plus-que-parfait. « Réussir » prend avoir, avec « il » : il avait.', ['était', 'étais', 'avaient']),

    // Palier 2 : saisie
    Q('c9-cui-201', 2, T, 'Quand nous sommes arrivés au marché, les fermiers', B, 'avaient', 'déjà installé leurs cagettes de légumes.', '« Quand nous sommes arrivés » : l\'installation a eu lieu avant, plus-que-parfait. « Installer » prend avoir : ils avaient.'),
    Q('c9-cui-202', 2, T, 'Pour la fête de samedi, tout était prêt : la veille, le grand-père de Heidi', B, 'avait', 'préparé un fromage de chèvre.', '« La veille » : le fromage a été préparé avant la fête, c\'est le plus-que-parfait. « Préparer » prend avoir : il avait.'),
    Q('c9-cui-203', 2, T, 'Quand je suis arrivée chez ma tante, elle', B, 'était', 'déjà partie chercher des croissants.', '« Déjà » : elle est partie avant mon arrivée, c\'est le plus-que-parfait. « Partir » fait partie de la quinzaine de verbes qui prennent être (aller, venir, arriver…), et « partie » s\'accorde.'),
    Q('c9-cui-204', 2, T, 'Lorsque nous avons goûté le chili, tu', B, 'avais', 'déjà ajouté une pincée de cumin.', 'Le cumin a été ajouté avant la dégustation : plus-que-parfait. « Ajouter » prend avoir, avec « tu » : tu avais.'),
    Q('c9-cui-205', 2, T, 'Quand la cloche du goûter a sonné, les élèves', B, 'étaient', 'déjà sortis dans la cour avec leurs pommes.', 'Les élèves sont sortis avant la cloche : plus-que-parfait. « Sortir » sans complément prend être, comme entrer ou partir : ils étaient.'),
    Q('c9-cui-206', 2, T, 'Quand vous êtes rentrés, nous', B, 'avions', 'déjà préparé des nems et des rouleaux de printemps.', 'Les nems ont été préparés avant votre retour : plus-que-parfait. « Préparer » prend avoir, avec « nous » : avions.'),
    Q('c9-cui-207', 2, T, 'En arrivant à la boulangerie, j\'ai vu que tu', B, 'étais', 'venu acheter du pain avant moi.', '« Avant moi » : ta venue précède la mienne, c\'est le plus-que-parfait. « Venir » prend être, avec « tu » : tu étais.'),
    Q('c9-cui-208', 2, T, 'Les tartines étaient prêtes : vous', B, 'aviez', 'beurré le pain avant notre réveil.', '« Avant notre réveil » : action passée avant une autre, plus-que-parfait. « Beurrer » prend avoir, avec « vous » : aviez.'),
    Q('c9-cui-209', 2, T, 'Lorsque les invités ont goûté la paella, le chef', B, 'avait', 'déjà ajouté des crevettes et du safran.', 'Le chef a cuisiné avant la dégustation : plus-que-parfait. Avec le verbe « ajouter », on prend avoir : il avait.'),
    Q('c9-cui-210', 2, T, 'La pâte à pizza était bien gonflée, car nous', B, 'avions', 'attendu deux heures avant de l\'étaler.', 'L\'attente a précédé le moment où la pâte était gonflée : plus-que-parfait. « Attendre » prend avoir : nous avions.'),

    // Palier 3 : saisie, accords et compléments
    Q('c9-cui-301', 3, T, 'Quand nous sommes arrivées au salon du chocolat, nos amies', B, 'étaient', 'déjà entrées dans la grande salle.', 'Nos amies sont entrées avant nous : plus-que-parfait. « Entrer » prend être, et « entrées » s\'accorde au féminin pluriel.'),
    Q('c9-cui-302', 3, T, 'Le jour du pique-nique, le panier débordait de mûres que nous', B, 'avions', 'cueillies dès l\'aube au bord du chemin.', 'Le sujet est « nous », placé après « que ». La cueillette a précédé le pique-nique : plus-que-parfait. « Cueillir » prend avoir : avions.'),
    Q('c9-cui-303', 3, T, 'Lorsque le serveur a apporté les gaufres, vous', B, 'étiez', 'déjà revenus de la plage.', 'Vous êtes revenus avant l\'arrivée des gaufres : plus-que-parfait. « Revenir » prend être, comme venir : vous étiez.'),
    Q('c9-cui-304', 3, T, 'Mes cousins découvraient les sushis : ils n\'en', B, 'avaient', 'jamais mangé avant ce dîner.', '« Avant ce dîner » : il faut le plus-que-parfait. « Manger » prend avoir, même avec « n\'en » devant : ils avaient.'),
    Q('c9-cui-305', 3, T, 'Quand j\'ai ouvert la porte, ma grand-mère', B, 'était', 'déjà montée au grenier chercher ses moules à cannelés.', '« Déjà » : elle est montée avant que j\'ouvre, c\'est le plus-que-parfait. « Monter » sans complément prend être, comme aller ou partir, et « montée » s\'accorde.'),
    Q('c9-cui-306', 3, T, 'Lorsque nous avons servi le dessert, les enfants, d\'habitude peu friands de légumes,', B, 'avaient', 'terminé leur assiette de brocolis.', 'Le sujet « les enfants » est séparé du verbe par une précision. Les assiettes ont été terminées avant le dessert : « terminer » prend avoir, ils avaient.'),
    Q('c9-cui-307', 3, T, 'Tu réussissais bien le pain d\'épices, car ta grand-mère t\'', B, 'avait', 'montré sa recette.', 'Elle a montré la recette avant : plus-que-parfait. « Montrer » prend avoir ; « t\' » veut dire « à toi », sans accord : avait.'),
    Q('c9-cui-308', 3, T, 'Quand la pâtissière est arrivée, son apprenti', B, 'était', 'déjà allé chercher le beurre.', 'L\'apprenti est allé chercher le beurre avant son arrivée : plus-que-parfait. « Aller » prend être : il était.'),
    Q('c9-cui-309', 3, T, 'Ce soir-là, le tajine était savoureux : tout l\'après-midi, l\'agneau', B, 'avait', 'mijoté à feu doux avec des abricots secs.', '« Tout l\'après-midi », avant le dîner : plus-que-parfait. L\'agneau ne fait rien lui-même, mais « mijoter » prend avoir (il a mijoté) : il avait.'),
    Q('c9-cui-310', 3, T, 'Quand Lina est entrée à l\'atelier de cuisine, les garçons', B, 'étaient', 'arrivés depuis un quart d\'heure.', 'Les garçons sont arrivés avant Lina : plus-que-parfait. « Arriver » fait partie de la quinzaine de verbes qui prennent être (aller, venir, partir…) : ils étaient.'),

    // Palier 4 : saisie, pièges
    Q('c9-cui-401', 4, T, 'Quand nous sommes passés à la fromagerie, le fromager', B, 'était', 'resté dans sa cave pour affiner les comtés.', '« Rester » fait partie de la quinzaine de verbes qui prennent être, comme au passé composé (il est resté) : il était resté.'),
    Q('c9-cui-402', 4, T, 'Mes cousins avaient très faim au goûter, car le matin, ils', B, 'avaient', 'couru tout autour du parc.', 'Piège : « courir » prend avoir, comme marcher ou sauter (ils ont couru). Au plus-que-parfait : ils avaient couru.'),
    Q('c9-cui-403', 4, T, 'Quand la boulangerie a ouvert ses portes, une longue file de clients s\'', B, 'était', 'formée devant la vitrine.', 'Le sujet est « une longue file », au singulier. « Se former » est un verbe en « se » : il prend être, elle s\'était formée.'),
    Q('c9-cui-404', 4, T, 'Quand j\'ai servi le couscous, Julien et toi', B, 'aviez', 'déjà coupé les courgettes et les navets.', '« Julien et toi », c\'est « vous ». La découpe a précédé le service : plus-que-parfait, avec avoir : vous aviez.'),
    Q('c9-cui-405', 4, T, 'En rentrant, j\'ai tout de suite deviné ce qu\'', B, 'avaient', 'cuisiné mes parents : une ratatouille !', 'Le sujet « mes parents » est placé après le verbe. Ils ont cuisiné avant mon retour : plus-que-parfait, ils avaient.'),
    Q('c9-cui-406', 4, T, 'Quand nous avons rejoint le pique-nique, Emma et sa sœur', B, 'étaient', 'reparties chercher des jus de fruits.', '« Emma et sa sœur », c\'est « elles ». « Repartir » prend être, comme partir, et « reparties » s\'accorde au féminin pluriel.'),
    Q('c9-cui-407', 4, T, 'Nos macarons étaient parfaits : la veille, mes camarades et moi', B, 'avions', 'répété la recette.', '« Mes camarades et moi », c\'est « nous ». « La veille » montre l\'action d\'avant : plus-que-parfait, nous avions.'),
    Q('c9-cui-408', 4, T, 'Quand le gâteau est sorti du four, vous vous', B, 'étiez', 'déjà installés autour de la table.', '« S\'installer » est un verbe en « se » : il prend toujours être. Avant la sortie du gâteau : vous vous étiez installés.'),
    Q('c9-cui-409', 4, T, 'Quand j\'ai voulu des cerises, la marchande aux grands paniers d\'osier', B, 'avait', 'déjà vendu les dernières.', 'Le sujet est « la marchande », loin du verbe. La vente a eu lieu avant ma demande : plus-que-parfait, elle avait.'),
    Q('c9-cui-410', 4, T, 'Au lever du soleil, les boulangères', B, 'étaient', 'descendues au fournil depuis longtemps.', '« Depuis longtemps » montre une action d\'avant : plus-que-parfait. « Descendre » prend être, accordé : elles étaient.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, subjonctif présent
    J('c10-cui-101', 1, T, 'Il faut que tu', 'laver', 'laves', 'les légumes avant de les couper.', 'Après « il faut que », on emploie le subjonctif. Avec « tu », un verbe en -er prend la terminaison -es : que tu laves.', ['laveras', 'lavais', 'lavent']),
    J('c10-cui-102', 1, T, 'Maman veut que je', 'goûter', 'goûte', 'la nouvelle confiture de figues.', 'Après « veut que », c\'est le subjonctif. Avec « je », la terminaison est -e : que je goûte.', ['goûterai', 'goûtes', 'goûtais']),
    J('c10-cui-103', 1, T, 'Il faut que nous', 'finir', 'finissions', 'la salade de fruits avant le goûter.', 'Après « il faut que », c\'est le subjonctif. « Finir » garde -iss-, et avec « nous », on ajoute -ions : finissions.', ['finissons', 'finirons', 'finissiez']),
    J('c10-cui-104', 1, T, 'Le chef veut que vous', 'prendre', 'preniez', 'un tablier avant d\'entrer en cuisine.', 'Après « veut que », c\'est le subjonctif. Avec « vous », « prendre » fait « pren- » puis -iez : que vous preniez.', ['prenez', 'prendrez', 'prenions']),
    J('c10-cui-105', 1, T, 'Il faut que le pain', 'être', 'soit', 'bien doré pour être croustillant.', 'Après « il faut que », c\'est le subjonctif. « Être » est irrégulier : que le pain soit, avec -t.', ['est', 'sera', 'soient']),
    J('c10-cui-106', 1, T, 'Je souhaite que vous', 'faire', 'fassiez', 'une tarte aux mirabelles pour dimanche.', 'Après « je souhaite que », c\'est le subjonctif. « Faire » devient « fass- » : que vous fassiez, avec -iez.', ['faites', 'ferez', 'fassions']),
    J('c10-cui-107', 1, T, 'Il faut que les enfants', 'avoir', 'aient', 'un bon goûter après l\'école.', 'Après « il faut que », c\'est le subjonctif. « Avoir » est irrégulier : qu\'ils aient, avec -ent.', ['ont', 'auront', 'ait']),
    J('c10-cui-108', 1, T, 'Papa veut que nous', 'aller', 'allions', 'au marché avant midi.', 'Après « veut que », c\'est le subjonctif. Avec « nous », « aller » fait « all- » puis -ions : que nous allions.', ['allons', 'irons', 'alliez']),
    J('c10-cui-109', 1, T, 'Il faut que je', 'remuer', 'remue', 'la sauce doucement.', 'Après « il faut que », c\'est le subjonctif. Avec « je », un verbe en -er prend la terminaison -e : que je remue.', ['remuerai', 'remues', 'remuais']),
    J('c10-cui-110', 1, T, 'Il faut que tu', 'venir', 'viennes', 'nous aider à décorer les cupcakes.', 'Après « il faut que », c\'est le subjonctif. « Venir » fait « vienn- » avec « tu », puis -es : que tu viennes.', ['viens', 'viendras', 'vienne']),

    // Palier 2 : saisie
    J('c10-cui-201', 2, T, 'Il faut que j\'', 'émincer', 'émince', 'les poivrons en fines lanières.', 'Après « il faut que », c\'est le subjonctif. Avec « je », un verbe en -er prend la terminaison -e : que j\'émince.'),
    J('c10-cui-202', 2, T, 'Mon grand-père veut que tu', 'choisir', 'choisisses', 'les plus belles pêches.', 'Après « veut que », c\'est le subjonctif. « Choisir » garde -iss-, et avec « tu », -es : que tu choisisses.'),
    J('c10-cui-203', 2, T, 'Il faut que la pâte', 'reposer', 'repose', 'une heure au frais.', 'Après « il faut que », c\'est le subjonctif. Avec « la pâte » (elle), un verbe en -er prend -e : qu\'elle repose.'),
    J('c10-cui-204', 2, T, 'Je voudrais que ma sœur', 'préparer', 'prépare', 'un goûter de hobbit.', 'Après « je voudrais que », c\'est le subjonctif. Avec « ma sœur » (elle), la terminaison est -e : qu\'elle prépare.'),
    J('c10-cui-205', 2, T, 'Il faut que les gâteaux', 'refroidir', 'refroidissent', 'avant d\'ajouter le glaçage.', 'Après « il faut que », c\'est le subjonctif. « Refroidir » garde -iss-, et avec « ils », -ent : refroidissent.'),
    J('c10-cui-206', 2, T, 'Ma tante veut que je', 'savoir', 'sache', 'préparer une vraie pâte brisée.', 'Après « veut que », c\'est le subjonctif. « Savoir » change de radical : que je sache, avec la terminaison -e.'),
    J('c10-cui-207', 2, T, 'Pour que les invités', 'trouver', 'trouvent', 'le buffet joli, nous décorons la table.', '« Pour que » est suivi du subjonctif. Avec « les invités » (ils), un verbe en -er prend -ent : qu\'ils trouvent.'),
    J('c10-cui-208', 2, T, 'Il faut que tu', 'pouvoir', 'puisses', 'atteindre le sucre sur l\'étagère.', 'Après « il faut que », c\'est le subjonctif. « Pouvoir » devient « puiss- » : que tu puisses, avec -es.'),
    J('c10-cui-209', 2, T, 'Le boulanger veut que son apprentie', 'pétrir', 'pétrisse', 'la pâte pendant dix minutes.', 'Après « veut que », c\'est le subjonctif. « Pétrir » garde -iss-, et avec « elle », -e : qu\'elle pétrisse.'),
    J('c10-cui-210', 2, T, 'Il faut qu\'elle', 'acheter', 'achète', 'du lait à l\'épicerie.', 'Après « il faut que », c\'est le subjonctif. « Acheter » prend un accent grave devant le e muet : qu\'elle achète.'),

    // Palier 3 : saisie
    J('c10-cui-301', 3, T, 'Pour que, dans la grande marmite, la soupe de potiron', 'chauffer', 'chauffe', 'plus vite, mets un couvercle.', '« Pour que » exprime un but : subjonctif. Le sujet « la soupe » est éloigné de « que », mais c\'est bien « elle » : qu\'elle chauffe.'),
    J('c10-cui-302', 3, T, 'Mon oncle tient à ce que tu', 'déguster', 'dégustes', 'sa tarte au citron encore tiède.', '« Tenir à ce que » exprime un souhait : il est suivi du subjonctif. Avec « tu », un verbe en -er prend -es : que tu dégustes.'),
    J('c10-cui-303', 3, T, 'Il faut que les pâtissiers', 'prendre', 'prennent', 'le temps de bien tamiser la farine.', 'Après « il faut que », c\'est le subjonctif. « Prendre » fait « prenn- » avec « ils », puis -ent : qu\'ils prennent.'),
    J('c10-cui-304', 3, T, 'Il est important que Léo', 'boire', 'boive', 'un grand verre d\'eau pendant le repas.', '« Il est important que » est suivi du subjonctif. « Boire » change de radical : qu\'il boive, avec un v et la terminaison -e.'),
    J('c10-cui-305', 3, T, 'Mes parents veulent que je', 'venir', 'vienne', 'avec eux au marché du samedi.', 'Après « veulent que », c\'est le subjonctif. « Venir » fait « vienn- » avec « je », puis -e : que je vienne.'),
    J('c10-cui-306', 3, T, 'Il faut que les fraises', 'mûrir', 'mûrissent', 'encore un peu au soleil.', 'Après « il faut que », c\'est le subjonctif. « Mûrir » garde -iss-, et avec « elles », -ent : qu\'elles mûrissent.', { variants: ['murissent'] }),
    J('c10-cui-307', 3, T, 'Pour que le pain', 'lever', 'lève', 'bien, on le couvre d\'un torchon.', '« Pour que » est suivi du subjonctif. « Lever » prend un accent grave devant le e muet : qu\'il lève.'),
    J('c10-cui-308', 3, T, 'Le chef souhaite que ses commis', 'nettoyer', 'nettoient', 'les plans de travail.', 'Après « souhaite que », c\'est le subjonctif. Devant un e muet, le y devient i : qu\'ils nettoient, avec -ent.'),
    J('c10-cui-309', 3, T, 'Pour réussir ce soufflé, il faut que le four', 'atteindre', 'atteigne', 'une température bien régulière.', 'Après « il faut que », c\'est le subjonctif. « Atteindre » fait « atteign- » (nous atteignons), puis -e : qu\'il atteigne.'),
    J('c10-cui-310', 3, T, 'Je voudrais qu\'on', 'pouvoir', 'puisse', 'cuisiner un vrai curry indien.', 'Après « je voudrais que », c\'est le subjonctif. « Pouvoir » devient « puiss- », et avec « on », -e : qu\'on puisse.'),

    // Palier 4 : saisie, nous et vous, bien que et avant que
    J('c10-cui-401', 4, T, 'Bien que nous', 'être', 'soyons', 'pressés, nous prenons le temps de petit-déjeuner.', '« Bien que » est suivi du subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i après.'),
    J('c10-cui-402', 4, T, 'Pour cette recette, il faut que vous', 'avoir', 'ayez', 'un grand saladier.', 'Après « il faut que », c\'est le subjonctif. « Avoir » avec « vous » : que vous ayez, avec un y et sans i après.'),
    J('c10-cui-403', 4, T, 'Avant que vous', 'aller', 'alliez', 'au marché, je vais écrire la liste des courses.', '« Avant que » est suivi du subjonctif. Avec « vous », « aller » fait « all- » puis -iez : que vous alliez.'),
    J('c10-cui-404', 4, T, 'Bien que vous', 'faire', 'fassiez', 'souvent du pain, vous ratez parfois la croûte.', '« Bien que » est suivi du subjonctif. « Faire » devient « fass- », avec « vous », -iez : que vous fassiez.'),
    J('c10-cui-405', 4, T, 'Avant que nous', 'voir', 'voyions', 'le flan démoulé, il doit refroidir une heure.', '« Avant que » est suivi du subjonctif. « Voir » fait « voy- », puis -ions : que nous voyions, avec y et i (et non « voyons »).'),
    J('c10-cui-406', 4, T, 'Bien que nous', 'croire', 'croyions', 'connaître cette recette, mamie nous apprend toujours une astuce.', '« Bien que » est suivi du subjonctif. « Croire » fait « croy- », puis -ions : que nous croyions, avec y suivi d\'un i.'),
    J('c10-cui-407', 4, T, 'Au marché, il faut que vous', 'savoir', 'sachiez', 'reconnaître une mangue bien mûre.', 'Après « il faut que », c\'est le subjonctif. « Savoir » devient « sach- », et avec « vous », -iez : que vous sachiez.'),
    J('c10-cui-408', 4, T, 'Avant que vous', 'payer', 'payiez', 'le marchand, vérifiez que les fruits sont bien mûrs.', '« Avant que » est suivi du subjonctif. « Payer » garde « pay- », puis -iez : que vous payiez, avec y suivi d\'un i.'),
    J('c10-cui-409', 4, T, 'Il faut que nous', 'travailler', 'travaillions', 'la pâte à beignets délicatement pour qu\'elle reste légère.', 'Après « il faut que », c\'est le subjonctif. « Travaill- » + -ions : on garde le i de la terminaison après ill, travaillions.'),
    J('c10-cui-410', 4, T, 'Bien que vous', 'étudier', 'étudiiez', 'souvent les livres de cuisine, rien ne vaut la pratique.', '« Bien que » est suivi du subjonctif. « Étudi- » + -iez : il faut deux i à la suite, que vous étudiiez.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent ou adjectif
    A('c11-cui-101', 1, T, 'Mon frère épluche les carottes en', 'siffler', 'sifflant', 'gaiement.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et ne change jamais : en sifflant.', ['sifflants', 'sifflent', 'sifflé']),
    A('c11-cui-102', 1, T, 'Nous avons goûté une soupe', 'rafraîchir', 'rafraîchissante', 'au concombre et à la menthe.', '« Rafraîchissante » décrit la soupe : c\'est un adjectif. Il s\'accorde avec « une soupe », féminin singulier.', ['rafraîchissant', 'rafraîchissantes', 'rafraîchissait']),
    A('c11-cui-103', 1, T, 'Les pâtissières travaillent en', 'écouter', 'écoutant', 'de la musique.', 'Après « en », c\'est un gérondif : le participe présent reste invariable, même avec « les pâtissières » : en écoutant.', ['écoutantes', 'écoutants', 'écoutent']),
    A('c11-cui-104', 1, T, 'Ces chocolats chauds sont très', 'réconforter', 'réconfortants', 'après une promenade.', '« Réconfortants » décrit les chocolats chauds : c\'est un adjectif, accordé au masculin pluriel avec un s.', ['réconfortant', 'réconfortantes', 'réconfortent']),
    A('c11-cui-105', 1, T, 'En', 'ouvrir', 'ouvrant', 'le four, Léa sent une bonne odeur de cannelle.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et ne s\'accorde pas : en ouvrant.', ['ouvrants', 'ouvert', 'ouvre']),
    A('c11-cui-106', 1, T, 'Au marché, il y a des poivrons aux couleurs', 'éclater', 'éclatantes', 'et des aubergines violettes.', '« Éclatantes » décrit les couleurs : c\'est un adjectif. Il s\'accorde avec « couleurs », féminin pluriel : -antes.', ['éclatant', 'éclatants', 'éclataient']),
    A('c11-cui-107', 1, T, 'Les cuisiniers,', 'goûter', 'goûtant', 'chaque sauce, ajustent le sel.', '« Goûtant » est suivi d\'un complément (chaque sauce) : c\'est un participe présent, il ne s\'accorde pas.', ['goûtants', 'goûtent', 'goûté']),
    A('c11-cui-108', 1, T, 'Cette sauce au gingembre a un goût', 'piquer', 'piquant', 'très agréable.', '« Piquant » décrit le goût : c\'est un adjectif. Il s\'accorde avec « un goût », masculin singulier.', ['piquante', 'piquants', 'piquait']),
    A('c11-cui-109', 1, T, 'Ma grand-mère prépare la pâte en', 'chantonner', 'chantonnant', 'une vieille chanson.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en chantonnant.', ['chantonnante', 'chantonne', 'chantonnée']),
    A('c11-cui-110', 1, T, 'Les enfants ont trouvé les ateliers de pâtisserie', 'passionner', 'passionnants', 'cette année.', '« Passionnants » dit comment étaient les ateliers : c\'est un adjectif, accordé au masculin pluriel avec un s.', ['passionnant', 'passionnantes', 'passionnaient']),

    // Palier 2 : saisie
    A('c11-cui-201', 2, T, 'Papa remue la sauce tomate en', 'lire', 'lisant', 'la recette.', 'Après « en », c\'est un gérondif : le participe présent se forme sur « nous lisons » et finit par -ant : lisant.'),
    A('c11-cui-202', 2, T, 'Sur le comptoir, voici des croissants encore', 'fumer', 'fumants', 'et dorés.', '« Fumants » décrit les croissants, comme « dorés » : c\'est un adjectif, accordé au masculin pluriel.'),
    A('c11-cui-203', 2, T, 'Les marchands,', 'crier', 'criant', 'le prix des melons, attirent les clients.', '« Criant » est suivi d\'un complément (le prix des melons) : c\'est un participe présent, invariable.'),
    A('c11-cui-204', 2, T, 'Ce gâteau au chocolat est', 'fondre', 'fondant', 'à l\'intérieur.', '« Fondant » décrit le gâteau : c\'est un adjectif, accordé avec « ce gâteau », au masculin singulier.'),
    A('c11-cui-205', 2, T, 'En', 'mélanger', 'mélangeant', 'doucement, tu obtiendras une pâte bien lisse.', 'Après « en », c\'est un gérondif, invariable. On garde le e après le g pour qu\'il se prononce « j » : en mélangeant.'),
    A('c11-cui-206', 2, T, 'Les clientes,', 'attendre', 'attendant', 'leur tour, regardent les pâtisseries.', '« Attendant » est suivi d\'un complément (leur tour) : c\'est un participe présent, qui ne s\'accorde pas.'),
    A('c11-cui-207', 2, T, 'Ma sœur a préparé une citronnade', 'pétiller', 'pétillante', 'pour le pique-nique.', '« Pétillante » décrit la citronnade : c\'est un adjectif, accordé au féminin singulier avec -ante.'),
    A('c11-cui-208', 2, T, 'Nous avons dégusté des frites bien', 'croustiller', 'croustillantes', 'avec de la mayonnaise.', '« Croustillantes » décrit les frites : c\'est un adjectif, accordé au féminin pluriel avec -antes.'),
    A('c11-cui-209', 2, T, 'Le boulanger façonne les baguettes en', 'parler', 'parlant', 'avec ses clients.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais et se termine par -ant : en parlant.'),
    A('c11-cui-210', 2, T, 'Les pommes de terre,', 'cuire', 'cuisant', 'encore dans l\'eau salée, deviennent peu à peu tendres.', '« Cuisant encore » montre une action en cours : participe présent, invariable, formé sur « nous cuisons ».'),

    // Palier 3 : saisie
    A('c11-cui-301', 3, T, 'Les épices de ce curry sont', 'surprendre', 'surprenantes', 'pour ceux qui les découvrent.', '« Surprenantes » décrit les épices : c\'est un adjectif, accordé avec « les épices », féminin pluriel.'),
    A('c11-cui-302', 3, T, 'Les apprentis,', 'suivre', 'suivant', 'les conseils du chef, réussissent leurs choux.', '« Suivant les conseils » montre une action avec un complément : c\'est un participe présent, invariable.'),
    A('c11-cui-303', 3, T, 'Ces sablés au beurre, servis encore tièdes, sont', 'craquer', 'craquants', 'sous la dent.', '« Craquants » décrit les sablés, placés loin du mot : c\'est un adjectif, accordé avec « ces sablés », au masculin pluriel.'),
    A('c11-cui-304', 3, T, 'Le cuisinier,', 'craindre', 'craignant', 'de brûler le caramel, baisse aussitôt le feu.', '« Craignant de brûler » a un complément : participe présent, invariable, formé sur « nous craignons » : craignant.'),
    A('c11-cui-305', 3, T, 'Mamie connaît une recette', 'étonner', 'étonnante', 'de tarte aux tomates et au miel.', '« Étonnante » décrit la recette : c\'est un adjectif, accordé avec « une recette », féminin singulier.'),
    A('c11-cui-306', 3, T, 'Les abricots,', 'mûrir', 'mûrissant', 'encore au soleil, deviennent chaque jour plus sucrés.', '« Mûrissant encore » montre une action en cours : participe présent, invariable, formé sur « nous mûrissons ».', { variants: ['murissant'] }),
    A('c11-cui-307', 3, T, 'Ces deux cuisinières sont très', 'accueillir', 'accueillantes', 'avec les clients du restaurant.', '« Accueillantes » décrit les cuisinières : c\'est un adjectif, accordé au féminin pluriel avec -antes.'),
    A('c11-cui-308', 3, T, 'Maman,', 'voir', 'voyant', 'nos mains pleines de farine, éclate de rire.', '« Voyant nos mains » a un complément : c\'est un participe présent, invariable, formé sur « nous voyons ».'),
    A('c11-cui-309', 3, T, 'Au marché, les étals de fruits sont', 'charmer', 'charmants', 'sous le soleil du matin.', '« Charmants » décrit les étals : c\'est un adjectif, accordé avec « les étals », au masculin pluriel.'),
    A('c11-cui-310', 3, T, 'Les jeunes commis,', 'savoir', 'sachant', 'que le chef arrive, rangent vite leurs couteaux.', '« Sachant que… » a un complément : participe présent, invariable. Il ne se forme pas sur « nous savons » : on écrit sachant.'),

    // Palier 4 : saisie, paires qui changent d'orthographe
    A('c11-cui-401', 4, T, 'Pour le boulanger, la nuit au fournil est très', 'fatiguer', 'fatigante', '.', '« Fatigante » décrit la nuit : c\'est un adjectif. Il s\'écrit sans u (fatigant) et s\'accorde au féminin.'),
    A('c11-cui-402', 4, T, 'On mélange bien la salade en la', 'fatiguer', 'fatiguant', 'avec deux cuillères.', '« Fatiguer la salade », c\'est la remuer longtemps. Après « en », gérondif invariable, qui garde le u : fatiguant.'),
    A('c11-cui-403', 4, T, 'Pendant les heures', 'précéder', 'précédant', 'le dîner, nous avons préparé des légumes farcis.', '« Précédant » a un complément (le dîner) : c\'est un participe présent, invariable, qui s\'écrit avec -ant.'),
    A('c11-cui-404', 4, T, 'Comme l\'année', 'précéder', 'précédente', ', nous avons cueilli des cerises en juin.', '« Précédente » décrit l\'année : c\'est un adjectif. Il s\'écrit avec -ent et s\'accorde au féminin : précédente.'),
    A('c11-cui-405', 4, T, 'Ce chef donne des explications très', 'convaincre', 'convaincantes', 'sur la cuisson du riz.', '« Convaincantes » décrit les explications : adjectif écrit avec c (et non qu), accordé au féminin pluriel.'),
    A('c11-cui-406', 4, T, 'Mon cousin,', 'convaincre', 'convainquant', 'toute la famille, a fait adopter sa recette de lasagnes.', '« Convainquant toute la famille » a un complément : participe présent, invariable, qui garde le qu du verbe.'),
    A('c11-cui-407', 4, T, 'Chez mamie, la cuisine et le salon sont deux pièces', 'communiquer', 'communicantes', '.', '« Communicantes » décrit les pièces reliées : c\'est un adjectif, écrit avec c (et non qu), au féminin pluriel.'),
    A('c11-cui-408', 4, T, 'Les serveurs,', 'communiquer', 'communiquant', 'par signes avec la cuisine, servent vite les plats.', '« Communiquant par signes » montre une action : participe présent, invariable, qui garde le qu du verbe.'),
    A('c11-cui-409', 4, T, 'Ce gratin de légumes est vraiment', 'exceller', 'excellent', '!', 'Après « vraiment », « excellent » décrit le gratin : c\'est un adjectif, écrit avec -ent (le participe est excellant).'),
    A('c11-cui-410', 4, T, 'Le sucre,', 'adhérer', 'adhérant', 'aux pommes, forme un joli caramel doré.', '« Adhérant aux pommes » montre une action : participe présent, invariable, écrit avec -ant (l\'adjectif est adhérent).')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, toutes les cartes
    P('c12-cui-101', 1, T, 'En ce moment, les marchands', 'installer', 'installent', 'leurs étals sur la place du village.', '« En ce moment » indique le présent. « Les marchands », c\'est « ils » : un verbe en -er se termine par -ent.', ['installaient', 'installeront', 'installe']),
    I('c12-cui-102', 1, T, 'Autrefois, ma grand-mère', 'cuire', 'cuisait', 'son pain dans un four à bois.', '« Autrefois » indique une habitude passée : c\'est l\'imparfait. « Cuire » fait « cuis- » et -ait avec « elle ».', ['cuit', 'cuira', 'cuisais']),
    F('c12-cui-103', 1, T, 'Demain, quand tu viendras, nous', 'préparer', 'préparerons', 'des rouleaux de printemps.', '« Demain » et « quand tu viendras » indiquent le futur. On garde l\'infinitif et on ajoute -ons : nous préparerons.', ['préparions', 'préparerions', 'prépareront']),
    E('c12-cui-104', 1, T, 'Ce soir, nous allons', 'griller', 'griller', 'des épis de maïs au barbecue.', 'Après le verbe « aller », le second verbe reste à l\'infinitif. Remplace par « vendre » : nous allons vendre, donc -er.', ['grillé', 'grillions', 'grillez']),
    C('c12-cui-105', 1, T, 'Hier soir, mon oncle a', 'servir', 'servi', 'un délicieux gratin dauphinois.', '« Hier soir » et l\'auxiliaire « a » : passé composé. Le participe de « servir » finit par -i, sans accord : servi.', ['servit', 'servie', 'servir']),
    D('c12-cui-106', 1, T, 'Si nous avions un jardin, nous', 'cultiver', 'cultiverions', 'nos propres tomates.', '« Si nous avions » appelle le conditionnel. On garde l\'infinitif et on ajoute -ions : nous cultiverions.', ['cultiverons', 'cultivons', 'cultiveraient']),
    O('c12-cui-107', 1, T, '', 'laver', 'Lave', 'tes mains avant de toucher la pâte à pain !', 'On parle à une personne (« tes mains ») : impératif avec « tu ». Un verbe en -er ne prend pas de s : lave.', ['Laves', 'Lavons', 'Lavais']),
    S('c12-cui-108', 1, T, 'Soudain, le chef', 'saisir', 'saisit', 'la poêle et fit sauter la crêpe.', '« Soudain » et « fit » racontent une action brève : passé simple. « Saisir » fait -it avec « il » : il saisit.', ['saisissait', 'saisira', 'saisi']),
    R('c12-cui-109', 1, T, 'Quand nous sommes arrivés, la pâtissière', B, 'avait', 'déjà rempli les choux de crème.', 'Les choux ont été remplis avant notre arrivée : plus-que-parfait. « Remplir » prend avoir, avec « elle » : avait.', ['était', 'étais', 'avaient']),
    U('c12-cui-110', 1, T, 'Il faut que tu', 'mettre', 'mettes', 'un tablier pour faire de la pâtisserie.', 'Après « il faut que », on emploie le subjonctif. « Mettre » garde « mett- » et prend -es : que tu mettes.', ['mets', 'mettras', 'mette']),

    // Palier 2 : saisie
    N('c12-cui-201', 2, T, 'Nous mangeons nos glaces en', 'flâner', 'flânant', 'sur le port.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en flânant.'),
    P('c12-cui-202', 2, T, 'En ce moment, vous', 'dire', 'dites', 'que cette tarte est la meilleure !', '« En ce moment » indique le présent. « Dire » est irrégulier avec « vous » : vous dites (et non « disez »).'),
    I('c12-cui-203', 2, T, 'Quand j\'étais petit, j\'', 'adorer', 'adorais', 'le miel, comme Winnie l\'ourson.', '« Quand j\'étais petit » montre une habitude passée : c\'est l\'imparfait. Avec « je », la terminaison est -ais.'),
    F('c12-cui-204', 2, T, 'L\'été prochain, quand nous irons chez eux, mes cousins', 'faire', 'feront', 'des confitures d\'abricots avec nous.', '« L\'été prochain » et « nous irons » indiquent le futur. « Faire » change de radical : ils feront, avec la terminaison -ont.'),
    C('c12-cui-205', 2, T, 'Ce matin, nous avons', 'ouvrir', 'ouvert', 'une grenade pour la première fois.', 'Après « nous avons », c\'est le participe passé. « Ouvrir » fait « ouvert », avec -ert, sans accord.'),
    D('c12-cui-206', 2, T, 'À ta place, j\'', 'ajouter', 'ajouterais', 'un peu de miel dans ce yaourt.', '« À ta place » donne un conseil : c\'est le conditionnel. Avec « je », la terminaison est -rais : j\'ajouterais.'),
    O('c12-cui-207', 2, T, '', 'prendre', 'Prenons', 'nos paniers et allons au marché tous ensemble !', '« Allons » et « nos paniers » montrent qu\'on parle à son groupe : impératif avec « nous ». « Prendre » fait prenons, avec -ons.'),
    S('c12-cui-208', 2, T, 'Ce jour-là, les enfants', 'cueillir', 'cueillirent', 'trois paniers de framboises et les rapportèrent à la maison.', '« Ce jour-là » et « rapportèrent » racontent des actions terminées : passé simple. « Cueillir » fait -irent avec « ils » : cueillirent.'),
    E('c12-cui-209', 2, T, 'Mon père aime', 'cuisiner', 'cuisiner', 'le dimanche matin.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif. Remplace par « vendre » : il aime vendre, donc -er.'),
    U('c12-cui-210', 2, T, 'Il faut que nous', 'acheter', 'achetions', 'des œufs pour la pâte à crêpes.', 'Après « il faut que », c\'est le subjonctif. Avec « nous », -ions, et pas d\'accent grave : que nous achetions.'),

    // Palier 3 : saisie, phrases plus riches
    R('c12-cui-301', 3, T, 'Le soir de la fête, les invités se régalaient : nous', B, 'avions', 'cuisiné le couscous aux légumes la veille.', '« La veille » : le couscous a été cuisiné avant la fête, qui est déjà au passé. C\'est le plus-que-parfait. « Cuisiner » prend avoir, avec « nous » : avions.'),
    S('c12-cui-302', 3, T, 'Tout à coup, sous les yeux ravis des enfants, la brioche', 'gonfler', 'gonfla', 'et dépassa du moule.', '« Tout à coup » et « dépassa » : récit au passé simple. Le sujet est « la brioche » (elle) : un verbe en -er prend -a, elle gonfla.'),
    D('c12-cui-303', 3, T, 'Si tu venais samedi, nous', 'faire', 'ferions', 'ensemble un gâteau au yaourt.', '« Si tu venais » appelle le conditionnel. « Faire » change de radical : nous ferions, avec -ions.'),
    F('c12-cui-304', 3, T, 'Lorsque vous visiterez Tokyo, vous', 'pouvoir', 'pourrez', 'goûter de vrais sushis.', '« Lorsque vous visiterez » indique le futur. « Pouvoir » change de radical, avec deux r : vous pourrez.'),
    I('c12-cui-305', 3, T, 'Chaque été, il y a longtemps, nous', 'partager', 'partagions', 'une pastèque sur la plage.', '« Il y a longtemps » : habitude passée, imparfait. Avec « nous », -ions, sans e après le g devant le i : partagions.'),
    C('c12-cui-306', 3, T, 'Avant le goûter d\'hier, Lucie a', 'écrire', 'écrit', 'la recette des cookies dans son carnet.', 'Après « a », c\'est le participe passé. Au féminin, on dit « écrite » : on entend le t, donc écrit.'),
    N('c12-cui-307', 3, T, 'Les tartelettes, nappées de chocolat noir, sont', 'briller', 'brillantes', 'sous la lumière de la vitrine.', '« Brillantes » décrit les tartelettes, loin du mot : c\'est un adjectif, accordé au féminin pluriel avec -antes.'),
    U('c12-cui-308', 3, T, 'Bien que nous', 'être', 'soyons', 'débutants, nos crêpes sont réussies.', '« Bien que » est suivi du subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i.'),
    O('c12-cui-309', 3, T, '', 'être', 'Soyez', 'patients, les enfants : votre pain doit lever encore une heure.', '« Votre pain » montre qu\'on parle aux enfants : impératif avec « vous ». « Être » est irrégulier : soyez.'),
    P('c12-cui-310', 3, T, 'Depuis que nous habitons ici, nous', 'aller', 'allons', 'chaque samedi au marché bio.', '« Depuis que nous habitons » : l\'habitude dure encore, c\'est le présent. « Aller » est irrégulier : nous allons.'),

    // Palier 4 : saisie, pièges
    S('c12-cui-401', 4, T, 'Ce jour-là, le jeune pâtissier', 'venir', 'vint', 'présenter son gâteau au concours et le gagna.', '« Ce jour-là » et « gagna » racontent des actions terminées : passé simple. « Venir » fait -int avec « il » : il vint.'),
    D('c12-cui-402', 4, T, 'Si nous habitions à la campagne, nous', 'cueillir', 'cueillerions', 'nous-mêmes les mûres pour la confiture.', '« Si nous habitions » appelle le conditionnel. Piège : « cueillir » fait « cueiller- » (et non « cueillir- ») : nous cueillerions.'),
    F('c12-cui-403', 4, T, 'Demain, c\'est promis, je', 'cuisiner', 'cuisinerai', 'des pâtes et nous mangerons tous ensemble.', '« Demain, c\'est promis » et « mangerons » : futur certain. Avec « je », la terminaison est -rai, sans s : je cuisinerai.'),
    O('c12-cui-404', 4, T, '', 'aller', 'Vas', '-y doucement avec le sel, s\'il te plaît !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    C('c12-cui-405', 4, T, 'Dimanche dernier, mamie nous a', 'transmettre', 'transmis', 'sa recette secrète de madeleines.', 'Après « a », c\'est le participe passé. Au féminin, on dit « transmise » : on entend le s, donc transmis.'),
    U('c12-cui-406', 4, T, 'Il faudrait que vous', 'prévoir', 'prévoyiez', 'assez de farine pour toutes les crêpes.', '« Il faudrait que » est suivi du subjonctif. « Prévoir » fait « prévoy- », puis -iez : que vous prévoyiez, avec y suivi d\'un i.'),
    R('c12-cui-407', 4, T, 'Quand mes parents sont rentrés, ma sœur et moi', B, 'avions', 'déjà préparé tout le dîner.', '« Ma sœur et moi », c\'est « nous ». « Déjà » : le dîner a été préparé avant leur retour, c\'est le plus-que-parfait, nous avions.'),
    N('c12-cui-408', 4, T, 'Pétrir la pâte à la main est', 'fatiguer', 'fatigant', 'mais amusant.', '« Fatigant » décrit le pétrissage, comme « amusant » : c\'est un adjectif, écrit sans u : fatigant.'),
    I('c12-cui-409', 4, T, 'Quand ils étaient enfants, mon père et ses frères', 'aider', 'aidaient', 'mamie à la crêperie chaque été.', '« Quand ils étaient enfants » : habitude passée, imparfait. « Mon père et ses frères », c\'est « ils » : -aient.'),
    E('c12-cui-410', 4, T, 'Pour éviter les grumeaux, mamie m\'a appris à', 'remuer', 'remuer', 'la sauce sans jamais m\'arrêter.', 'Piège : « a appris » est loin. Juste avant, « à » est une préposition : le verbe reste à l\'infinitif. Remplace par « vendre » : à vendre, donc -er.')
  ]);
})();
