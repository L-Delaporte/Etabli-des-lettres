/** Thème aventure : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'aventure';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const P12 = LettresBank.form('conj-12', 'conj-present');
  const I12 = LettresBank.form('conj-12', 'conj-imparfait');
  const F12 = LettresBank.form('conj-12', 'conj-futur');
  const E12 = LettresBank.form('conj-12', 'e-er');
  const C12 = LettresBank.form('conj-12', 'passe-compose');
  const D12 = LettresBank.form('conj-12', 'conditionnel');
  const O12 = LettresBank.form('conj-12', 'imperatif');
  const S12 = LettresBank.form('conj-12', 'passe-simple');
  const Q12 = LettresBank.form('conj-12', 'plus-que-parfait');
  const J12 = LettresBank.form('conj-12', 'subjonctif');
  const A12 = LettresBank.form('conj-12', 'participes');
  const EA = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, auxiliaire à l'imparfait
    Q('c9-ave-101', 1, T, 'Quand nous sommes arrivés au camp, les guides', EA, 'avaient', 'déjà installé les tentes.', 'Les tentes sont installées avant « sommes arrivés » : plus-que-parfait. « Installer » prend avoir ; avec « ils », avaient.', ['étaient', 'étais', 'avait']),
    Q('c9-ave-102', 1, T, 'Le matin du départ, tout était prêt : la veille, j\'', EA, 'avais', 'tracé notre parcours sur la carte.', '« La veille » montre une action faite avant une autre action passée : plus-que-parfait. « Tracer » prend avoir : j\'avais.', ['étais', 'était', 'avait']),
    Q('c9-ave-103', 1, T, 'Lorsque le radeau a touché la rive, tu', EA, 'avais', 'déjà repéré un bon endroit pour camper.', 'Le repérage a eu lieu avant « a touché » : plus-que-parfait. « Repérer » prend avoir ; avec « tu », c\'est avais.', ['étais', 'était', 'avait']),
    Q('c9-ave-104', 1, T, 'Quand Léo a ouvert le coffre, ses amis', EA, 'avaient', 'déjà deviné ce qu\'il contenait.', 'Ils ont deviné avant que Léo ouvre le coffre : plus-que-parfait. « Deviner » prend avoir ; avec « ils » (ses amis), avaient.', ['étaient', 'étais', 'avions']),
    Q('c9-ave-105', 1, T, 'Lina nous a montré la grotte où elle', EA, 'avait', 'vu des stalactites géantes la veille.', '« La veille » : avant « a montré », c\'est le plus-que-parfait. « Voir » prend avoir ; avec « elle », c\'est avait.', ['était', 'étais', 'avais']),
    Q('c9-ave-106', 1, T, 'Quand la pluie a commencé, nous', EA, 'avions', 'déjà allumé un feu sous l\'abri.', '« Déjà » et « a commencé » : le feu était allumé avant, c\'est le plus-que-parfait. « Allumer » prend avoir : nous avions.', ['étions', 'étais', 'aviez']),
    Q('c9-ave-107', 1, T, 'Au moment où le soleil s\'est levé, vous', EA, 'aviez', 'déjà replié tout le campement.', 'Le campement est replié avant le lever du soleil : plus-que-parfait. « Replier » prend avoir ; avec « vous », aviez.', ['étiez', 'étais', 'avions']),
    Q('c9-ave-108', 1, T, 'Quand le guide a donné le signal, Zoé', EA, 'était', 'déjà montée dans le canoë.', 'Avant « a donné », c\'est le plus-que-parfait. « Monter » sans complément prend être, comme aller ou partir, et « montée » s\'accorde avec Zoé.', ['avait', 'avais', 'étais']),
    Q('c9-ave-109', 1, T, 'Lorsque nous avons atteint le sommet, les grimpeurs', EA, 'étaient', 'déjà redescendus vers le refuge.', 'Ils sont redescendus avant « avons atteint » : plus-que-parfait. « Redescendre » sans complément prend être : avec « ils », étaient redescendus.', ['avaient', 'avais', 'était']),
    Q('c9-ave-110', 1, T, 'Quand je suis arrivée au refuge, mon frère', EA, 'était', 'déjà rentré de sa marche.', 'Il est rentré avant mon arrivée : plus-que-parfait. « Rentrer » sans complément prend être, comme entrer ou partir ; « rentré » s\'accorde avec mon frère.', ['avait', 'avais', 'étais']),

    // Palier 2 : saisie, surtout avec avoir
    Q('c9-ave-201', 2, T, 'Au sommet, nous avons compris que nous', EA, 'avions', 'oublié la boussole au refuge.', 'L\'oubli a eu lieu avant « avons compris » : plus-que-parfait. « Oublier » prend avoir ; avec « nous », avions.'),
    Q('c9-ave-202', 2, T, 'Le radeau a tenu bon, car tu', EA, 'avais', 'serré chaque nœud la veille.', '« La veille » : l\'action est faite avant « a tenu », c\'est le plus-que-parfait. « Serrer » prend avoir ; avec « tu », avais.'),
    Q('c9-ave-203', 2, T, 'Quand Michel Strogoff et Nadia sont arrivés au relais, ils', EA, 'avaient', 'voyagé pendant des heures.', 'Le voyage a précédé l\'arrivée au relais : plus-que-parfait. « Voyager » prend avoir ; avec « ils », avaient.'),
    Q('c9-ave-204', 2, T, 'Mia a enfin trouvé le coffre : son grand-père', EA, 'avait', 'dessiné la carte cinquante ans plus tôt.', '« Cinquante ans plus tôt » : bien avant « a trouvé », c\'est le plus-que-parfait. « Dessiner » prend avoir : il avait.'),
    Q('c9-ave-205', 2, T, 'Lorsque vous êtes arrivés à la grotte, vous', EA, 'aviez', 'déjà parcouru dix kilomètres.', 'Les dix kilomètres sont faits avant l\'arrivée : plus-que-parfait. « Parcourir » prend avoir ; avec « vous », aviez.'),
    Q('c9-ave-206', 2, T, 'J\'ai reconnu le sentier tout de suite, car j\'', EA, 'avais', 'étudié la carte la veille.', '« La veille » et « ai reconnu » : l\'étude de la carte vient avant, c\'est le plus-que-parfait. Avec « je » et avoir : avais.'),
    Q('c9-ave-207', 2, T, 'Au lever du jour, le feu brillait encore : Paul', EA, 'avait', 'ajouté du bois pendant la nuit.', 'Le bois est ajouté pendant la nuit, avant le matin : plus-que-parfait. « Ajouter » prend avoir ; avec « il », avait.'),
    Q('c9-ave-208', 2, T, 'La cordée a vite progressé, car elle', EA, 'avait', 'bien préparé son itinéraire.', 'La préparation a eu lieu avant « a progressé » : plus-que-parfait. « Préparer » prend avoir ; avec « elle », avait.'),
    Q('c9-ave-209', 2, T, 'Les enfants ont applaudi : les animateurs', EA, 'avaient', 'caché un trésor dans la forêt.', 'Le trésor est caché avant les applaudissements : plus-que-parfait. « Cacher » prend avoir ; avec « ils », avaient.'),
    Q('c9-ave-210', 2, T, 'Au bord du lac, vous avez reconnu l\'endroit où vous', EA, 'aviez', 'pêché l\'été précédent.', '« L\'été précédent » : avant « avez reconnu », c\'est le plus-que-parfait. « Pêcher » prend avoir ; avec « vous », aviez.'),

    // Palier 3 : saisie, être et l'accord du participe
    Q('c9-ave-301', 3, T, 'Quand la nuit est tombée, les exploratrices', EA, 'étaient', 'arrivées au campement depuis une heure.', 'Leur arrivée précède la nuit : plus-que-parfait. « Arriver » prend être ; « arrivées » s\'accorde avec les exploratrices.'),
    Q('c9-ave-302', 3, T, 'Le guide a compté les marcheurs : personne n\'', EA, 'était', 'resté en arrière.', 'Avant « a compté », c\'est le plus-que-parfait. « Rester » prend être ; « personne » est singulier, d\'où était resté.'),
    Q('c9-ave-303', 3, T, 'Lorsque Nina nous a appelés, nous', EA, 'étions', 'déjà partis vers la cascade.', 'Le départ précède l\'appel : plus-que-parfait. « Partir » prend être ; avec « nous », étions, et « partis » au pluriel.'),
    Q('c9-ave-304', 3, T, 'Hier soir, j\'ai enfin revu Tom : il', EA, 'était', 'revenu de son expédition la veille.', '« La veille » : avant « ai revu », c\'est le plus-que-parfait. « Revenir » prend être ; avec « il », était revenu.'),
    Q('c9-ave-305', 3, T, 'Quand nous avons retrouvé Léa et Inès, elles', EA, 'étaient', 'descendues explorer le fond de la grotte.', 'Elles sont descendues avant nos retrouvailles : plus-que-parfait. « Descendre » sans complément prend être ; « descendues » s\'accorde avec elles.'),
    Q('c9-ave-306', 3, T, 'Les filles, quand je vous ai appelées, vous', EA, 'étiez', 'déjà montées au belvédère.', 'Avant « ai appelées », c\'est le plus-que-parfait. « Monter » sans complément prend être, comme aller ou partir : avec « vous », étiez montées.'),
    Q('c9-ave-307', 3, T, 'L\'explorateur a montré ses photos : il', EA, 'était', 'entré dans la grotte par une fente minuscule.', 'Il est entré avant de montrer ses photos : plus-que-parfait. « Entrer » prend être ; avec « il », était entré.'),
    Q('c9-ave-308', 3, T, 'Quand Lucas a rejoint le campement, ses amies', EA, 'étaient', 'allées chercher de l\'eau à la source.', 'Avant « a rejoint », c\'est le plus-que-parfait. « Aller » prend être ; « allées » s\'accorde avec ses amies.'),
    Q('c9-ave-309', 3, T, 'Quand la lune s\'est levée, la caravane', EA, 'était', 'déjà parvenue à l\'oasis.', '« Déjà » et « s\'est levée » : l\'arrivée a eu lieu avant, c\'est le plus-que-parfait. « Parvenir » prend être : était parvenue.'),
    Q('c9-ave-310', 3, T, 'Ce matin-là, nous avons vu que les chamois', EA, 'étaient', 'descendus boire au torrent.', 'Ils sont descendus avant que nous les voyions : plus-que-parfait. « Descendre » sans complément prend être ; « descendus » s\'accorde avec les chamois.'),

    // Palier 4 : saisie, verbes en « se », sujet inversé ou groupé, pièges
    Q('c9-ave-401', 4, T, 'Quand le guide est arrivé, les alpinistes s\'', EA, 'étaient', 'déjà installés au refuge.', 'Avant « est arrivé », plus-que-parfait. Les verbes en « se » prennent être : ils s\'étaient installés, avec accord.'),
    Q('c9-ave-402', 4, T, 'Nous nous', EA, 'étions', 'levées avant l\'aube, puis nous avons admiré le lever du soleil.', 'Le lever précède « avons admiré » : plus-que-parfait. Verbe en « se » : être ; avec « nous », étions, et « levées » s\'accorde.'),
    Q('c9-ave-403', 4, T, 'Quand la nuit est tombée, les randonneurs', EA, 'avaient', 'déjà sorti leurs lampes frontales de leurs sacs.', 'Avant « est tombée » : plus-que-parfait. « Sortir » suivi d\'un COD (« leurs lampes ») prend avoir : ils avaient sorti.'),
    Q('c9-ave-404', 4, T, 'Quand la marée est montée, les pêcheurs', EA, 'avaient', 'déjà rentré leurs barques sur la plage.', 'Avant « est montée » : plus-que-parfait. « Rentrer » suivi d\'un COD (« leurs barques ») prend avoir : ils avaient rentré.'),
    Q('c9-ave-405', 4, T, 'Sur la vieille carte, Hugo a suivi le sentier qu\'', EA, 'avait', 'tracé un marin des années plus tôt.', 'Le sujet est placé après : « un marin ». Il a tracé le sentier bien avant Hugo : plus-que-parfait, avec avoir, avait.'),
    Q('c9-ave-406', 4, T, 'Ravis, nous avons raconté au guide que nous', EA, 'avions', 'passé la nuit entière à observer les étoiles.', 'La nuit précède le récit : plus-que-parfait. « Passer » suivi d\'un COD (« la nuit ») prend avoir : nous avions passé.'),
    Q('c9-ave-407', 4, T, 'Quand ma sœur s\'est réveillée, le guide et moi', EA, 'étions', 'déjà sortis de la tente.', '« Le guide et moi » = nous : étions. Sortir avant son réveil, c\'est le plus-que-parfait ; « sortir » sans complément prend être : « sortis ».'),
    Q('c9-ave-408', 4, T, 'Les deux exploratrices ont raconté qu\'elles s\'', EA, 'étaient', 'rencontrées dans cette grotte dix ans plus tôt.', '« Dix ans plus tôt » : avant « ont raconté », plus-que-parfait. Verbe en « se » : être ; « rencontrées » s\'accorde.'),
    Q('c9-ave-409', 4, T, 'Mon frère et ma cousine', EA, 'étaient', 'partis à l\'aube ; nous les avons rejoints à midi.', 'Ils sont partis avant « avons rejoints » : plus-que-parfait. Deux sujets = ils : étaient, et « partis » au masculin pluriel.'),
    Q('c9-ave-410', 4, T, 'Le chef a retrouvé la piste qu\'', EA, 'avaient', 'suivie les premiers explorateurs un siècle plus tôt.', 'Sujet placé après : « les premiers explorateurs ». « Suivre » prend avoir : avaient ; « suivie » s\'accorde avec « qu\' » (la piste).')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes en -er, être et avoir
    J('c10-ave-101', 1, T, 'Il faut que tu', 'allumer', 'allumes', 'la lanterne avant la tombée de la nuit.', 'Après « il faut que », on met le subjonctif. Avec « tu », un verbe en -er prend la terminaison -es : que tu allumes.', ['allumeras', 'allume', 'allumais']),
    J('c10-ave-102', 1, T, 'Le guide veut que nous', 'marcher', 'marchions', 'en file indienne dans la jungle.', 'Après « veut que », c\'est le subjonctif. Avec « nous », la terminaison est -ions : que nous marchions.', ['marchons', 'marcherons', 'marchiez']),
    J('c10-ave-103', 1, T, 'Il faut que vous', 'emporter', 'emportiez', 'une boussole pour la randonnée.', 'Après « il faut que », on met le subjonctif. Avec « vous », la terminaison est -iez : que vous emportiez.', ['emportez', 'emporterez', 'emportions']),
    J('c10-ave-104', 1, T, 'Pour que le radeau', 'flotter', 'flotte', 'jusqu\'à l\'île, Tom Sawyer et ses amis le guident avec soin.', '« Pour que » exprime un but : subjonctif. Avec « il » (le radeau), un verbe en -er prend -e : qu\'il flotte.', ['flottera', 'flottait', 'flottes']),
    J('c10-ave-105', 1, T, 'Je veux que tu', 'être', 'sois', 'mon équipier pour cette expédition.', 'Après « je veux que », c\'est le subjonctif. « Être » est irrégulier : que tu sois, avec un s pour « tu ».', ['es', 'seras', 'soit']),
    J('c10-ave-106', 1, T, 'Il faut que les explorateurs', 'avoir', 'aient', 'assez d\'eau pour la traversée.', 'Après « il faut que », on met le subjonctif. « Avoir » est irrégulier : qu\'ils aient, terminaison -ent.', ['ont', 'auront', 'ait']),
    J('c10-ave-107', 1, T, 'Maman souhaite que je', 'téléphoner', 'téléphone', 'en arrivant au refuge.', 'Après « souhaite que », c\'est le subjonctif. Avec « je », un verbe en -er prend la terminaison -e : que je téléphone.', ['téléphonerai', 'téléphones', 'téléphonais']),
    J('c10-ave-108', 1, T, 'Il faut que Lina', 'garder', 'garde', 'la carte au trésor bien au sec.', 'Après « il faut que », on met le subjonctif. Avec « elle » (Lina), un verbe en -er prend -e : qu\'elle garde.', ['gardera', 'gardes', 'gardait']),
    J('c10-ave-109', 1, T, 'Le capitaine demande que nous', 'ramer', 'ramions', 'tous ensemble vers l\'île.', 'Après « demande que », c\'est le subjonctif. Avec « nous », la terminaison est -ions : que nous ramions.', ['ramons', 'ramerons', 'rament']),
    J('c10-ave-110', 1, T, 'Pour que vous', 'trouver', 'trouviez', 'le coffre, je vous donne un indice.', '« Pour que » exprime un but : subjonctif. Avec « vous », la terminaison est -iez : que vous trouviez.', ['trouvez', 'trouverez', 'trouvions']),

    // Palier 2 : saisie, verbes courants
    J('c10-ave-201', 2, T, 'Il faut que je', 'faire', 'fasse', 'mon sac avant le départ.', 'Après « il faut que », c\'est le subjonctif. « Faire » change de radical : que je fasse, avec deux s et un e final.'),
    J('c10-ave-202', 2, T, 'Le guide veut que tu', 'venir', 'viennes', 'avec nous jusqu\'à la cascade.', 'Après « veut que », c\'est le subjonctif. « Venir » fait « que tu viennes » : deux n, et la terminaison -es.'),
    J('c10-ave-203', 2, T, 'Il faut que les enfants', 'finir', 'finissent', 'de monter la tente avant la pluie.', 'Après « il faut que », on met le subjonctif. « Finir » prend -iss- : qu\'ils finissent, terminaison -ent.'),
    J('c10-ave-204', 2, T, 'Pour que Malik', 'pouvoir', 'puisse', 'grimper, nous tenons la corde.', '« Pour que » exprime un but : subjonctif. « Pouvoir » est irrégulier : qu\'il puisse, avec deux s.'),
    J('c10-ave-205', 2, T, 'Il faut que tu', 'prendre', 'prennes', 'ta lampe pour visiter la grotte.', 'Après « il faut que », c\'est le subjonctif. « Prendre » double le n : que tu prennes, terminaison -es.'),
    J('c10-ave-206', 2, T, 'Je veux que mon frère', 'aller', 'aille', 'chercher du bois pour le feu.', 'Après « je veux que », on met le subjonctif. « Aller » est irrégulier : qu\'il aille, avec -ill- et un e final.'),
    J('c10-ave-207', 2, T, 'Il faut que les randonneurs', 'savoir', 'sachent', 'lire une carte de montagne.', 'Après « il faut que », c\'est le subjonctif. « Savoir » change de radical : qu\'ils sachent, terminaison -ent.'),
    J('c10-ave-208', 2, T, 'Il faut que j\'', 'avoir', 'aie', 'mon carnet pour noter nos découvertes.', 'Après « il faut que », on met le subjonctif. Avec « je », « avoir » s\'écrit « aie » : que j\'aie, avec un e final.'),
    J('c10-ave-209', 2, T, 'Avant la longue montée, il faut que chacun', 'boire', 'boive', 'un grand verre d\'eau fraîche.', 'Après « il faut que », c\'est le subjonctif. « Boire » change de radical : qu\'il boive, avec un v et un e final.'),
    J('c10-ave-210', 2, T, 'Pour que tu', 'choisir', 'choisisses', 'le bon chemin, je te prête ma boussole.', '« Pour que » exprime un but : subjonctif. « Choisir » prend -iss- comme finir : que tu choisisses.'),

    // Palier 3 : saisie, d'autres verbes et d'autres tournures
    J('c10-ave-301', 3, T, 'Il faut que les explorateurs', 'apprendre', 'apprennent', 'les signaux de la jungle.', 'Après « il faut que », on met le subjonctif. « Apprendre » double le n : qu\'ils apprennent, terminaison -ent.'),
    J('c10-ave-302', 3, T, 'Le chef d\'expédition veut que chacun', 'connaître', 'connaisse', 'le chemin du retour.', 'Après « veut que », c\'est le subjonctif. « Chacun » est singulier : qu\'il connaisse, avec -ss- et un e final.'),
    J('c10-ave-303', 3, T, 'Il faut que je', 'tenir', 'tienne', 'la corde bien serrée pendant la descente.', 'Après « il faut que », on met le subjonctif. « Tenir » fait comme venir : que je tienne, avec deux n.'),
    J('c10-ave-304', 3, T, 'Pour que les grimpeurs', 'dormir', 'dorment', 'au chaud, on a monté un refuge.', '« Pour que » exprime un but : subjonctif. Avec « ils », la terminaison est -ent : qu\'ils dorment.'),
    J('c10-ave-305', 3, T, 'Il est temps que tu', 'écrire', 'écrives', 'le récit de notre voyage.', 'Après « il est temps que », c\'est le subjonctif. « Écrire » prend un v : que tu écrives, terminaison -es.'),
    J('c10-ave-306', 3, T, 'Je voudrais que Zoé', 'découvrir', 'découvre', 'la grotte aux cristaux avec nous.', 'Après « je voudrais que », on met le subjonctif. Avec « elle », « découvrir » prend -e : qu\'elle découvre.'),
    J('c10-ave-307', 3, T, 'Il est indispensable que les campeurs', 'rejoindre', 'rejoignent', 'le camp avant la tombée de la nuit.', 'Après « il est indispensable que », subjonctif. « Rejoindre » fait rejoign- : qu\'ils rejoignent, terminaison -ent.'),
    J('c10-ave-308', 3, T, 'Il faut que l\'équipe', 'finir', 'finisse', 'la carte avant de quitter l\'île.', 'Après « il faut que », on met le subjonctif. « L\'équipe » = elle : qu\'elle finisse, avec -iss- et un e final.'),
    J('c10-ave-309', 3, T, 'Pour que tu', 'voir', 'voies', 'les flamants roses, nous irons jusqu\'au lac.', '« Pour que » exprime un but : subjonctif. « Voir » fait « que tu voies » : le radical voi-, puis un e muet et le s de « tu ».'),
    J('c10-ave-310', 3, T, 'Il faut que le cuisinier du camp', 'servir', 'serve', 'la soupe avant la veillée.', 'Après « il faut que », c\'est le subjonctif. « Servir » perd le i : qu\'il serve, avec un e final.'),

    // Palier 4 : saisie, « nous », « vous », « bien que », « avant que »
    J('c10-ave-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'au sommet avant midi.', 'Après « il faut que », on met le subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i.'),
    J('c10-ave-402', 4, T, 'Je veux que vous', 'aller', 'alliez', 'voir la cascade avant de partir.', 'Après « je veux que », c\'est le subjonctif. Avec « vous », « aller » reprend le radical all- : que vous alliez.'),
    J('c10-ave-403', 4, T, 'Bien que la jungle', 'être', 'soit', 'épaisse, nous avançons sans nous perdre.', '« Bien que » est toujours suivi du subjonctif. « Être » avec « elle » (la jungle) : qu\'elle soit, avec un t.'),
    J('c10-ave-404', 4, T, 'Pour que nous n\'', 'oublier', 'oubliions', 'pas le chemin du retour, Lina trace une carte.', '« Pour que » : subjonctif. Radical oubli- + -ions : deux i, que nous n\'oubliions pas. Avec un seul i, ce serait le présent.'),
    J('c10-ave-405', 4, T, 'Il faut que vous', 'avoir', 'ayez', 'tous une boussole dans votre sac.', 'Après « il faut que », on met le subjonctif. « Avoir » avec « vous » : que vous ayez, avec un y et sans i.'),
    J('c10-ave-406', 4, T, 'Bien que nous', 'faire', 'fassions', 'une longue marche, personne n\'est fatigué.', '« Bien que » est suivi du subjonctif. « Faire » avec « nous » : que nous fassions, radical fass- et -ions.'),
    J('c10-ave-407', 4, T, 'Pour que nous', 'pouvoir', 'puissions', 'traverser le gué, le guide tend une corde.', '« Pour que » exprime un but : subjonctif. « Pouvoir » avec « nous » : que nous puissions, radical puiss- et -ions.'),
    J('c10-ave-408', 4, T, 'Avant que vous', 'prendre', 'preniez', 'la route, remplissez vos gourdes.', '« Avant que » est suivi du subjonctif. Avec « vous », « prendre » a un seul n : que vous preniez, terminaison -iez.'),
    J('c10-ave-409', 4, T, 'Bien que vous', 'savoir', 'sachiez', 'nager, gardez votre gilet sur le radeau.', '« Bien que » est suivi du subjonctif. « Savoir » avec « vous » : que vous sachiez, radical sach- et -iez.'),
    J('c10-ave-410', 4, T, 'Il faudrait que nous', 'venir', 'venions', 'camper ici l\'été prochain.', 'Après « il faudrait que », c\'est le subjonctif. Avec « nous », « venir » garde un seul n : que nous venions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent invariable ou adjectif accordé
    A('c11-ave-101', 1, T, 'Les explorateurs avancent en', 'chanter', 'chantant', 'pour se donner du courage.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais. On écrit chantant, sans accord.', ['chantants', 'chantante', 'chantantes']),
    A('c11-ave-102', 1, T, 'Le guide raconte des légendes', 'passionner', 'passionnantes', 'autour du feu de camp.', 'Le mot décrit une qualité des légendes : c\'est un adjectif, il s\'accorde au féminin pluriel : passionnantes.', ['passionnant', 'passionnants', 'passionnante']),
    A('c11-ave-103', 1, T, 'Les enfants, en', 'suivre', 'suivant', 'la carte, trouvent le coffre.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit suivant, sans s.', ['suivants', 'suivante', 'suivantes']),
    A('c11-ave-104', 1, T, 'Nous avons vu une cascade', 'étonner', 'étonnante', 'au cœur de la jungle.', 'Le mot dit comment est la cascade : c\'est un adjectif. Il s\'accorde au féminin singulier : étonnante.', ['étonnant', 'étonnants', 'étonnantes']),
    A('c11-ave-105', 1, T, 'Les alpinistes,', 'regarder', 'regardant', 'la vallée, prennent des photos.', 'Le mot est suivi d\'un complément (« la vallée ») : c\'est un participe présent, invariable. On écrit regardant.', ['regardants', 'regardante', 'regardantes']),
    A('c11-ave-106', 1, T, 'Ces sentiers', 'glisser', 'glissants', 'demandent de bonnes chaussures.', 'Le mot décrit une qualité des sentiers : adjectif. Il s\'accorde au masculin pluriel : glissants, avec un s.', ['glissant', 'glissante', 'glissantes']),
    A('c11-ave-107', 1, T, 'Mia ouvre le coffre en', 'sourire', 'souriant', 'jusqu\'aux oreilles.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde pas. On écrit souriant, même pour Mia.', ['souriants', 'souriante', 'souriantes']),
    A('c11-ave-108', 1, T, 'Les perroquets ont des plumes', 'briller', 'brillantes', 'de toutes les couleurs.', 'Le mot dit comment sont les plumes : c\'est un adjectif, accordé au féminin pluriel : brillantes.', ['brillant', 'brillants', 'brillante']),
    A('c11-ave-109', 1, T, 'Les randonneuses,', 'porter', 'portant', 'de gros sacs, montent vers le refuge.', 'Le mot est suivi d\'un complément (« de gros sacs ») : participe présent, invariable. On écrit portant.', ['portantes', 'portante', 'portants']),
    A('c11-ave-110', 1, T, 'Notre descente en radeau a été une aventure', 'amuser', 'amusante', 'pour toute la famille.', 'Le mot décrit l\'aventure : c\'est un adjectif. Il s\'accorde au féminin singulier : amusante.', ['amusant', 'amusants', 'amusantes']),

    // Palier 2 : saisie
    A('c11-ave-201', 2, T, 'En', 'traverser', 'traversant', 'le pont de lianes, Léo admire la rivière.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On écrit traversant, avec -ant.'),
    A('c11-ave-202', 2, T, 'Les étoiles', 'scintiller', 'scintillantes', 'éclairent notre campement.', 'Le mot dit comment sont les étoiles, sans complément : adjectif. Il s\'accorde au féminin pluriel : scintillantes.'),
    A('c11-ave-203', 2, T, 'Les explorateurs,', 'chercher', 'cherchant', 'un abri, découvrent une grotte.', 'Le mot est suivi d\'un complément (« un abri ») : participe présent, invariable. On écrit cherchant.'),
    A('c11-ave-204', 2, T, 'Une soupe', 'fumer', 'fumante', 'attend les marcheurs au refuge.', 'Le mot décrit la soupe : c\'est un adjectif. Il s\'accorde au féminin singulier : fumante, avec un e.'),
    A('c11-ave-205', 2, T, 'Tom repère le nord en', 'observer', 'observant', 'la position du soleil.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais. On écrit observant.'),
    A('c11-ave-206', 2, T, 'Des lianes', 'pendre', 'pendantes', 'barrent le sentier de la jungle.', 'Le mot décrit les lianes, sans complément : adjectif. Il s\'accorde au féminin pluriel : pendantes.'),
    A('c11-ave-207', 2, T, 'Elles ont trouvé le trésor en', 'creuser', 'creusant', 'sous le vieux palmier.', 'Après « en », c\'est un gérondif : le participe présent est invariable, même avec « elles ». On écrit creusant.'),
    A('c11-ave-208', 2, T, 'Les deux amies,', 'tenir', 'tenant', 'chacune un bout de la carte, avancent prudemment.', 'Le mot est suivi d\'un complément : participe présent, invariable. On écrit tenant, sans e ni s.'),
    A('c11-ave-209', 2, T, 'Cette randonnée offre des paysages', 'surprendre', 'surprenants', 'à chaque virage.', 'Le mot décrit une qualité des paysages : adjectif. Il s\'accorde au masculin pluriel : surprenants.'),
    A('c11-ave-210', 2, T, 'Les guides,', 'connaître', 'connaissant', 'bien la montagne, ouvrent la marche.', 'Le mot est suivi d\'un complément (« la montagne ») : participe présent, invariable. On écrit connaissant.'),

    // Palier 3 : saisie, sans virgule ni « en »
    A('c11-ave-301', 3, T, 'On voit des singes', 'sauter', 'sautant', 'de branche en branche.', 'Les singes font une action, suivie d\'un complément : c\'est un participe présent, invariable. On écrit sautant.'),
    A('c11-ave-302', 3, T, 'Ces histoires de pirates sont vraiment', 'captiver', 'captivantes', '!', 'Après « sont », le mot décrit une qualité des histoires : adjectif, accordé au féminin pluriel : captivantes.'),
    A('c11-ave-303', 3, T, 'Nous croisons des chamois', 'brouter', 'broutant', 'l\'herbe du versant.', 'Les chamois broutent quelque chose : « l\'herbe » est un complément. Participe présent, invariable : broutant.'),
    A('c11-ave-304', 3, T, 'La grotte est remplie de cristaux', 'étinceler', 'étincelants', 'qui ravissent les visiteurs.', 'Le mot décrit une qualité des cristaux : adjectif. Il s\'accorde au masculin pluriel : étincelants.'),
    A('c11-ave-305', 3, T, 'Sur le port, on aperçoit des pêcheuses', 'réparer', 'réparant', 'leurs filets avant la marée.', 'Les pêcheuses réparent « leurs filets » : complément, donc participe présent, invariable même au féminin : réparant.'),
    A('c11-ave-306', 3, T, 'Ces cartes anciennes sont', 'intéresser', 'intéressantes', 'pour tous les explorateurs.', 'Après « sont », le mot décrit les cartes : c\'est un adjectif, accordé au féminin pluriel : intéressantes.'),
    A('c11-ave-307', 3, T, 'Depuis le bateau, nous observons des dauphins', 'jouer', 'jouant', 'avec les vagues.', 'Les dauphins font une action, suivie d\'un complément (« avec les vagues ») : participe présent, invariable : jouant.'),
    A('c11-ave-308', 3, T, 'Les montagnes', 'dominer', 'dominant', 'le lac se reflètent dans l\'eau.', 'Les montagnes dominent le lac : « le lac » est un complément. C\'est un participe présent, invariable : dominant.'),
    A('c11-ave-309', 3, T, 'Le carnet de l\'exploratrice contient des pages', 'émouvoir', 'émouvantes', 'sur ses voyages.', 'Le mot décrit une qualité des pages : adjectif. Il s\'accorde au féminin pluriel : émouvantes.'),
    A('c11-ave-310', 3, T, 'J\'entends des marmottes', 'siffler', 'sifflant', 'pour avertir leurs petits du danger.', 'Le mot montre une action, suivie de « pour avertir… » : participe présent, invariable. On écrit sifflant, sans s.'),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-ave-401', 4, T, 'La montée vers le col est', 'fatiguer', 'fatigante', ', mais le panorama est superbe.', 'Après « est », le mot décrit la montée : c\'est l\'adjectif, écrit sans u : fatigante, accordé au féminin.'),
    A('c11-ave-402', 4, T, 'Les guides marchent lentement, ne', 'fatiguer', 'fatiguant', 'jamais les plus jeunes.', 'Ici, c\'est une action suivie d\'un complément : le participe présent garde le u du verbe : fatiguant, invariable.'),
    A('c11-ave-403', 4, T, 'Nous avions tout préparé le soir', 'précéder', 'précédant', 'le grand départ.', 'Le soir précède le départ : action suivie d\'un complément. Participe présent en -ant : précédant, invariable.'),
    A('c11-ave-404', 4, T, 'Comme la semaine', 'précéder', 'précédente', ', nous campons au bord du lac.', 'Le mot décrit la semaine : c\'est l\'adjectif, qui s\'écrit -ent. Au féminin, il prend un e : précédente.'),
    A('c11-ave-405', 4, T, 'Le guide a donné des arguments', 'convaincre', 'convaincants', 'pour passer par la crête.', 'Le mot décrit les arguments : c\'est l\'adjectif, écrit avec -c- : convaincants, au masculin pluriel.'),
    A('c11-ave-406', 4, T, 'Les explorateurs,', 'convaincre', 'convainquant', 'le capitaine de faire escale, obtiennent une visite de l\'île.', 'Action suivie d\'un complément : c\'est le participe présent, écrit avec -qu- : convainquant, invariable.'),
    A('c11-ave-407', 4, T, 'Les deux grottes,', 'communiquer', 'communiquant', 'par un étroit couloir, forment un labyrinthe.', 'Le mot est suivi d\'un complément : participe présent, avec -qu- comme le verbe : communiquant, invariable.'),
    A('c11-ave-408', 4, T, 'Le refuge possède deux chambres', 'communiquer', 'communicantes', 'pour les familles.', 'Le mot décrit les chambres : c\'est l\'adjectif, écrit avec un c : communicantes, accordé au féminin pluriel.'),
    A('c11-ave-409', 4, T, 'En', 'naviguer', 'naviguant', 'entre les îles, nous avons aperçu des dauphins.', 'Après « en », c\'est un gérondif : le participe présent garde le u du verbe : naviguant. L\'adjectif s\'écrit « navigant ».'),
    A('c11-ave-410', 4, T, 'Trois sentiers', 'différer', 'différents', 'mènent au sommet de la montagne.', 'Le mot décrit les sentiers : c\'est l\'adjectif, écrit -ent : différents. Le participe présent s\'écrit « différant ».')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, toutes les cartes
    P12('c12-ave-101', 1, T, 'En ce moment, les écoliers de Deux ans de vacances', 'franchir', 'franchissent', 'un ruisseau pour explorer l\'île.', '« En ce moment » indique le présent. « Franchir » se conjugue comme finir : avec « ils », -issent.', ['franchisent', 'franchissaient', 'franchiront']),
    I12('c12-ave-102', 1, T, 'Quand il était petit, mon grand-père', 'explorer', 'explorait', 'chaque été les grottes de la région.', '« Quand il était petit » et « chaque été » : une habitude passée, c\'est l\'imparfait. Avec « il », -ait.', ['explore', 'explorera', 'explorais']),
    F12('c12-ave-103', 1, T, 'L\'été prochain, quand nous serons en Islande, nous', 'camper', 'camperons', 'près d\'un glacier.', '« L\'été prochain » et « serons » annoncent le futur. Avec « nous », on ajoute -ons à l\'infinitif : camperons.', ['campons', 'camperions', 'camperez']),
    E12('c12-ave-104', 1, T, 'Avant la nuit, le guide doit', 'installer', 'installer', 'les hamacs entre les arbres.', 'Après le verbe « doit », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['installé', 'installait', 'installez']),
    C12('c12-ave-105', 1, T, 'Hier, nous avons', 'ouvrir', 'ouvert', 'le vieux coffre trouvé sur la plage.', '« Hier » et « avons » forment le passé composé. Le participe passé de « ouvrir » finit par -ert : ouvert.', ['ouvri', 'ouvrit', 'ouverts']),
    D12('c12-ave-106', 1, T, 'Si nous avions un radeau, nous', 'descendre', 'descendrions', 'la rivière jusqu\'à la mer.', '« Si nous avions » : après si + imparfait, c\'est le conditionnel. Avec « nous », la terminaison est -rions.', ['descendrons', 'descendons', 'descendriez']),
    O12('c12-ave-107', 1, T, '', 'prendre', 'Prends', 'ta boussole, Lucas, nous partons dans cinq minutes !', 'C\'est un ordre donné à Lucas, sans sujet : l\'impératif. « Prendre » n\'est pas en -er, il garde son s : prends.', ['Prend', 'Prenais', 'Prendras']),
    S12('c12-ave-108', 1, T, 'Ils marchèrent longtemps ; tout à coup, les deux amis', 'découvrir', 'découvrirent', 'l\'entrée d\'une grotte.', '« Marchèrent » et « tout à coup » : récit d\'une action soudaine, c\'est le passé simple. Avec « ils », -irent.', ['découvrent', 'découvraient', 'découvrit']),
    Q12('c12-ave-109', 1, T, 'Quand nous sommes arrivés au lac, les canards', EA, 'étaient', 'déjà partis vers le sud.', 'Ils sont partis avant notre arrivée : plus-que-parfait. « Partir » prend être : étaient, et « partis » s\'accorde.', ['avaient', 'avais', 'était']),
    J12('c12-ave-110', 1, T, 'Il faut que tu', 'finir', 'finisses', 'ton croquis de la montagne avant la nuit.', 'Après « il faut que », on met le subjonctif. « Finir » prend -iss- : que tu finisses, avec -es.', ['finis', 'finiras', 'finisse']),

    // Palier 2 : saisie
    A12('c12-ave-201', 2, T, 'Nous écoutons le guide en', 'manger', 'mangeant', 'nos tartines au bord du lac.', 'Après « en », c\'est un gérondif, invariable. On garde le e après le g pour le son [ʒ] : mangeant.'),
    P12('c12-ave-202', 2, T, 'Regarde : les guides', 'jeter', 'jettent', 'des cordes par-dessus le torrent.', '« Regarde » montre que l\'action a lieu maintenant : présent. « Jeter » double le t : ils jettent.'),
    F12('c12-ave-203', 2, T, 'Demain, nous partirons à l\'aube et tu', 'voir', 'verras', 'enfin le glacier.', '« Demain » et « partirons » annoncent le futur. « Voir » change de radical : tu verras, terminaison -as.'),
    I12('c12-ave-204', 2, T, 'Autrefois, les marins', 'naviguer', 'naviguaient', 'en lisant les étoiles.', '« Autrefois » indique une habitude passée : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.'),
    C12('c12-ave-205', 2, T, 'Ce matin, Inès a', 'peindre', 'peint', 'le paysage depuis le campement.', '« Ce matin » et « a » : passé composé. Le participe passé de « peindre » finit par -int : peint (peinte au féminin).'),
    D12('c12-ave-206', 2, T, 'À ta place, je', 'prendre', 'prendrais', 'un pull : il fait froid en montagne.', '« À ta place » donne un conseil : c\'est le conditionnel. Avec « je », la terminaison est -rais : je prendrais.'),
    S12('c12-ave-207', 2, T, 'Ce jour-là, les grimpeurs', 'arriver', 'arrivèrent', 'au sommet à midi, puis ils déjeunèrent.', '« Ce jour-là » et « déjeunèrent » : récit au passé simple. Verbe en -er avec « ils » : -èrent.'),
    E12('c12-ave-208', 2, T, 'Sans', 'hésiter', 'hésiter', ', Nora a plongé dans le lac.', 'Après la préposition « sans », le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    J12('c12-ave-209', 2, T, 'Pour que nous', 'aller', 'allions', 'plus vite, le guide connaît un raccourci.', '« Pour que » exprime un but : subjonctif. Avec « nous », « aller » fait « que nous allions », terminaison -ions.'),
    O12('c12-ave-210', 2, T, '', 'avoir', 'Ayez', 'confiance en votre guide, les amis : le sentier est bien balisé !', 'C\'est un conseil donné à plusieurs amis (« votre guide »), sans sujet : l\'impératif. « Avoir » est irrégulier : ayez.'),

    // Palier 3 : saisie
    Q12('c12-ave-301', 3, T, 'Lorsque la neige s\'est mise à tomber, les alpinistes', EA, 'avaient', 'déjà atteint le refuge.', 'Ils ont atteint le refuge avant la neige : plus-que-parfait. « Atteindre » prend avoir ; avec « ils », avaient.'),
    P12('c12-ave-302', 3, T, 'En ce moment même, vous', 'faire', 'faites', 'le tour du lac en canoë.', '« En ce moment même » indique le présent. « Faire » est irrégulier avec « vous » : vous faites, sans -ez.'),
    F12('c12-ave-303', 3, T, 'Quand tu seras plus grand, tu', 'pouvoir', 'pourras', 'gravir les plus hauts sommets.', '« Quand tu seras plus grand » annonce le futur. « Pouvoir » change de radical : tu pourras, avec deux r.'),
    I12('c12-ave-304', 3, T, 'À cette époque, nous', 'étudier', 'étudiions', 'les cartes chaque soir sous la tente.', '« À cette époque » et « chaque soir » : habitude passée, imparfait. Radical étudi- + -ions : deux i, étudiions.'),
    C12('c12-ave-305', 3, T, 'Samedi dernier, Léa et Rose sont', 'aller', 'allées', 'camper au bord de la rivière.', '« Samedi dernier » et « sont » : passé composé avec être. Le participe s\'accorde avec Léa et Rose : allées.'),
    D12('c12-ave-306', 3, T, 'Si la marée était basse, nous', 'pouvoir', 'pourrions', 'rejoindre l\'île à pied.', '« Si la marée était » : après si + imparfait, c\'est le conditionnel. « Pouvoir » fait pourr- ; avec « nous », -ions.'),
    S12('c12-ave-307', 3, T, 'Nous marchions depuis une heure quand soudain nous', 'entendre', 'entendîmes', 'le cri d\'un aigle.', '« Quand soudain » marque une action brève dans un récit : passé simple. Avec « nous », -îmes, avec un accent : entendîmes.'),
    E12('c12-ave-308', 3, T, 'Ces étoiles, le guide nous les a fait', 'repérer', 'repérer', 'une à une dans le ciel d\'été.', 'Après « fait », le verbe reste à l\'infinitif : remplace par « vendre » (« fait vendre »), c\'est -er.'),
    J12('c12-ave-309', 3, T, 'Bien que le chemin', 'être', 'soit', 'long, les enfants marchent en chantant.', '« Bien que » est toujours suivi du subjonctif. « Être » avec « il » (le chemin) : qu\'il soit, avec un t.'),
    A12('c12-ave-310', 3, T, 'Ces récits d\'explorateurs sont', 'fasciner', 'fascinants', 'à écouter près du feu.', 'Après « sont », le mot décrit une qualité des récits : adjectif, accordé au masculin pluriel : fascinants.'),

    // Palier 4 : saisie, pièges
    D12('c12-ave-401', 4, T, 'Si je trouvais le trésor, je le', 'partager', 'partagerais', 'avec tous mes amis.', '« Si je trouvais » : après si + imparfait, conditionnel. Avec « je », -rais avec un s : je partagerais.'),
    F12('c12-ave-402', 4, T, 'Demain, c\'est promis, j\'', 'emporter', 'emporterai', 'la grande tente et nous dormirons au bord du lac.', '« Demain, c\'est promis » et « dormirons » : le futur est certain. Avec « je », le futur finit par -rai, sans s : j\'emporterai.'),
    O12('c12-ave-403', 4, T, 'Il reste des figues fraîches :', 'goûter', 'goûtes', '-en une, Hugo !', 'C\'est un conseil, sans sujet : impératif. Devant « en », un verbe en -er prend un s pour la liaison : goûtes-en.'),
    S12('c12-ave-404', 4, T, 'Ce jour-là, le capitaine', 'tenir', 'tint', 'la barre jusqu\'au port, puis il salua l\'équipage.', '« Ce jour-là » et « salua » : récit au passé simple. « Tenir » fait comme venir : il tint, en -int.'),
    Q12('c12-ave-405', 4, T, 'Cette année, nous sommes revenus au village, comme nous nous', EA, 'étions', 'promis de le faire dix ans plus tôt.', '« Dix ans plus tôt » : la promesse vient avant le retour, déjà passé. C\'est le plus-que-parfait. Verbe en « se » : être ; avec « nous », étions promis.'),
    J12('c12-ave-406', 4, T, 'Avant que vous', 'faire', 'fassiez', 'le feu, ramassez du bois bien sec.', '« Avant que » est suivi du subjonctif. « Faire » avec « vous » : que vous fassiez, radical fass- et -iez.'),
    A12('c12-ave-407', 4, T, 'Les navigateurs,', 'exceller', 'excellant', 'dans la lecture des cartes, tracent la route.', 'Action suivie d\'un complément : participe présent en -ant, invariable : excellant. L\'adjectif s\'écrit « excellent ».'),
    I12('c12-ave-408', 4, T, 'Autrefois, les caravanes qui traversaient le désert', 'avancer', 'avançaient', 'la nuit, quand il faisait plus frais.', '« Autrefois » : habitude passée, imparfait. Le sujet est « les caravanes » : -aient, et une cédille : avançaient.'),
    C12('c12-ave-409', 4, T, 'Ce matin, les explorateurs ont', 'apercevoir', 'aperçu', 'un toucan perché sur une branche.', '« Ce matin » et « ont » : passé composé. Participe en -u, avec une cédille devant u pour le son [s] : aperçu.'),
    P12('c12-ave-410', 4, T, 'Écoute ! Depuis le sommet, nous', 'appeler', 'appelons', 'les marcheurs restés au fond de la vallée.', '« Écoute ! » : présent. « Appeler » double le l devant un e muet (il appelle), mais pas avec « nous » : nous appelons.')
  ]);
})();
