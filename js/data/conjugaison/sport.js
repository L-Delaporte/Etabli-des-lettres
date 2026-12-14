/** Thème sport : phrases des terres 1 à 4 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'sport';
  const P = LettresBank.form('conj-1', 'conj-present');
  const I = LettresBank.form('conj-2', 'conj-imparfait');
  const F = LettresBank.form('conj-3', 'conj-futur');
  const E = LettresBank.form('conj-4', 'e-er');

  LettresBank.add('conj-1', [
    // Palier 1 : QCM, verbes en -er
    P('c1-spo-101', 1, T, 'Au stade, nous', 'tourner', 'tournons', 'trois fois autour de la piste.', 'Au présent avec « nous », les verbes en -er se terminent par -ons : nous tournons.', ['tournont', 'tournez', 'tourne']),
    P('c1-spo-102', 1, T, 'Après le match, nous', 'fêter', 'fêtons', 'la victoire avec toute l\'équipe.', 'Au présent avec « nous », les verbes en -er se terminent par -ons : nous fêtons.', ['fêtont', 'fêtez', 'fête']),
    P('c1-spo-103', 1, T, 'Le samedi, je', 'nager', 'nage', 'à la piscine avec mon cousin.', '« Le samedi » montre une habitude : c\'est le présent. Avec « je », les verbes en -er se terminent par -e.', ['nages', 'nagent', 'nagez']),
    P('c1-spo-104', 1, T, 'Sur le terrain, tu', 'passer', 'passes', 'toujours le ballon à ton coéquipier.', 'Au présent avec « tu », les verbes en -er prennent toujours un s à la fin : tu passes.', ['passe', 'passent', 'passez']),
    P('c1-spo-105', 1, T, 'À la dernière minute, l\'arbitre', 'siffler', 'siffle', 'la fin du match.', 'Le sujet est « l\'arbitre », c\'est « il » : au présent, les verbes en -er se terminent par -e.', ['siffles', 'sifflent', 'sifflé']),
    P('c1-spo-106', 1, T, 'Vous', 'grimper', 'grimpez', 'le long du mur d\'escalade avec prudence.', 'Au présent avec « vous », les verbes en -er se terminent par -ez : vous grimpez.', ['grimpent', 'grimpons', 'grimpe']),
    P('c1-spo-107', 1, T, 'Les skieurs', 'dévaler', 'dévalent', 'la piste rouge à toute vitesse.', '« Les skieurs », c\'est « ils » : au présent, les verbes en -er se terminent par -ent, qu\'on n\'entend pas.', ['dévale', 'dévales', 'dévalont']),
    P('c1-spo-108', 1, T, 'Chaque mercredi, ma sœur', 'jouer', 'joue', 'au basket dans le gymnase.', '« Chaque mercredi » montre une habitude : présent. « Ma sœur », c\'est « elle », donc la terminaison est -e.', ['joues', 'jouent', 'jouer']),
    P('c1-spo-109', 1, T, 'Au judo, nous', 'saluer', 'saluons', 'notre adversaire avant chaque combat.', 'Au présent avec « nous », les verbes en -er se terminent par -ons : nous saluons.', ['saluont', 'saluez', 'salue']),
    P('c1-spo-110', 1, T, 'Avant chaque course, vous', 'gonfler', 'gonflez', 'les pneus de vos vélos.', '« Avant chaque course » montre une habitude : présent. Avec « vous », la terminaison est -ez.', ['gonflent', 'gonflons', 'gonfles']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    P('c1-spo-201', 2, T, 'Grâce au sport, les enfants', 'grandir', 'grandissent', 'en bonne santé, et ils sont pleins d\'énergie.', '« Ils sont » est au présent. « Grandir » se conjugue comme « finir » : avec « ils », la terminaison est -issent.'),
    P('c1-spo-202', 2, T, 'Après l\'entraînement, je', 'finir', 'finis', 'toujours par des étirements, car ils me font du bien.', '« Ils me font du bien » est au présent. Avec « je », « finir » se termine par -is : je finis.'),
    P('c1-spo-203', 2, T, 'Le jeune d\'Artagnan', 'bondir', 'bondit', 'et croise le fer.', '« Bondir » se conjugue comme « finir » : au présent avec « il », la terminaison est -it.'),
    P('c1-spo-204', 2, T, 'Regarde : nous', 'choisir', 'choisissons', 'les maillots bleus pour le tournoi !', '« Regarde » montre que c\'est maintenant : présent. « Choisir » fait comme « finir » : avec « nous », -issons.'),
    P('c1-spo-205', 2, T, 'Vous', 'réussir', 'réussissez', 'vos plongeons du grand tremplin, car vous vous entraînez beaucoup.', '« Vous vous entraînez » est au présent. « Réussir » se conjugue comme « finir » : avec « vous », -issez.'),
    P('c1-spo-206', 2, T, 'Tu', 'ralentir', 'ralentis', 'dans les virages de la piste cyclable : tu es prudent !', '« Tu es » est au présent, donc ce verbe aussi. « Ralentir » se conjugue comme « finir » : avec « tu », -is.'),
    P('c1-spo-207', 2, T, 'À chaque match, les supporters', 'chanter', 'chantent', 'l\'hymne du club, et les joueurs les applaudissent.', '« Les joueurs les applaudissent » est au présent. « Les supporters », c\'est « ils » : la terminaison est -ent.'),
    P('c1-spo-208', 2, T, 'Mon frère et moi', 'lancer', 'lançons', 'le frisbee au parc, et notre chien court après.', '« Notre chien court » est au présent. « Mon frère et moi », c\'est « nous » : -ons, avec une cédille pour le son [s].'),
    P('c1-spo-209', 2, T, 'Avant chaque marathon, tu', 'attacher', 'attaches', 'ton dossard sur ton maillot, puis tu t\'échauffes.', '« Tu t\'échauffes » est au présent. Avec « tu », les verbes en -er font -es : tu attaches.'),
    P('c1-spo-210', 2, T, 'Regarde : mes amis', 'applaudir', 'applaudissent', 'chaque but de notre équipe !', '« Regarde » montre que c\'est maintenant : présent. « Applaudir » se conjugue comme « finir » : avec « ils », -issent.'),

    // Palier 3 : saisie, verbes fréquents du 3e groupe
    P('c1-spo-301', 3, T, 'Sur le court de tennis, tu', 'être', 'es', 'toujours très concentré quand tu joues.', '« Quand tu joues » est au présent. « Être » est irrégulier : je suis, tu es, il est. Avec « tu », on écrit « es ».'),
    P('c1-spo-302', 3, T, 'Cette saison, notre équipe', 'avoir', 'a', 'un nouvel entraîneur, qui s\'appelle Karim.', '« Qui s\'appelle » est au présent. « Avoir » fait « a » avec « il » ou « elle » : notre équipe a, sans accent.'),
    P('c1-spo-303', 3, T, 'Le mercredi, je', 'aller', 'vais', 'au club d\'escalade en bus, car il est loin de chez moi.', '« Il est loin » est au présent. « Aller » est irrégulier : avec « je », on écrit « vais », je vais, tu vas, il va.'),
    P('c1-spo-304', 3, T, 'Chaque samedi, nous', 'venir', 'venons', 'au stade pour encourager l\'équipe, qui joue à domicile.', '« Qui joue » est au présent. « Venir » fait « venons » avec « nous » : le radical ven- et la terminaison -ons.'),
    P('c1-spo-305', 3, T, 'Regarde : pendant le combat, le judoka', 'prendre', 'prend', 'son adversaire par la manche !', '« Regarde » montre que c\'est maintenant : présent. « Prendre » garde son d avec « il » : il prend, sans t.'),
    P('c1-spo-306', 3, T, 'D\'ici, depuis les gradins, vous', 'voir', 'voyez', 'bien la piste d\'athlétisme, n\'est-ce pas ?', '« D\'ici » montre que l\'on parle de maintenant : présent. « Voir » prend un y devant -ez : vous voyez.'),
    P('c1-spo-307', 3, T, 'En ce moment, Léa', 'pouvoir', 'peut', 'nager deux kilomètres sans s\'arrêter.', '« En ce moment » annonce le présent. « Pouvoir » fait « peut » avec « elle », terminé par un t.'),
    P('c1-spo-308', 3, T, 'Avant chaque course, les nageurs', 'mettre', 'mettent', 'un bonnet et des lunettes : c\'est obligatoire.', '« C\'est obligatoire » est au présent : c\'est la règle. « Mettre » fait « mettent » avec « ils » : deux t, puis -ent.'),
    P('c1-spo-309', 3, T, 'Après l\'effort, je', 'boire', 'bois', 'toujours un grand verre d\'eau, comme le conseille mon entraîneur.', '« Le conseille » est au présent. « Boire » fait « bois » avec « je » : le radical boi- et la terminaison -s.'),
    P('c1-spo-310', 3, T, 'Chaque dimanche, tu', 'courir', 'cours', 'autour du lac avec ton chien, qui adore ça.', '« Qui adore ça » est au présent. « Courir » fait « cours » avec « tu » : un seul r et un s à la fin.'),

    // Palier 4 : saisie, pièges
    P('c1-spo-401', 4, T, 'Au début de chaque match, j\'', 'appeler', 'appelle', 'mes coéquipiers, et nous poussons le cri de l\'équipe.', '« Nous poussons » est au présent. « Appeler » double le l devant un e muet : j\'appelle, mais nous appelons.'),
    P('c1-spo-402', 4, T, 'Après chaque entraînement, Tom', 'jeter', 'jette', 'sa bouteille vide dans la poubelle de tri, comme le demande le club.', '« Le demande » est au présent. « Jeter » double le t devant un e muet : il jette, mais nous jetons.'),
    P('c1-spo-403', 4, T, 'Chaque hiver, ma mère m\'', 'acheter', 'achète', 'des gants bien chauds, car je skie beaucoup.', '« Je skie » est au présent, donc ce verbe aussi. « Acheter » prend un accent grave devant un e muet : elle achète.'),
    P('c1-spo-404', 4, T, 'Regarde : au signal de l\'arbitre, les haltérophiles', 'lever', 'lèvent', 'la barre au-dessus de la tête !', '« Regarde » montre que c\'est maintenant : présent. « Lever » prend un accent grave devant -ent : ils lèvent.'),
    P('c1-spo-405', 4, T, 'Après chaque match, le gardien', 'nettoyer', 'nettoie', 'ses gants, qui sont pleins de boue.', '« Qui sont pleins » est au présent. Les verbes en -oyer changent le y en i devant un e muet : il nettoie.'),
    P('c1-spo-406', 4, T, 'En ce moment, pendant l\'échauffement, vous', 'faire', 'faites', 'des sauts sur place.', '« En ce moment » indique le présent. Piège : « faire » donne « vous faites », sans la terminaison -ez des autres verbes.'),
    P('c1-spo-407', 4, T, 'À chaque mi-temps, vous', 'dire', 'dites', 'bravo aux joueurs qui sortent du terrain.', 'Piège : au présent, « dire » donne « vous dites », sans -ez à la fin, comme « vous faites ».'),
    P('c1-spo-408', 4, T, 'Le dimanche, mes deux cousins', 'faire', 'font', 'du ski de fond, car ils habitent à la montagne.', '« Ils habitent » est au présent. Piège : avec « ils », « faire » donne « font », comme « ils vont » et « ils sont ».'),
    P('c1-spo-409', 4, T, 'Le jeudi, Inès et Malo', 'aller', 'vont', 'à la piscine, car ils apprennent à nager.', '« Ils apprennent » est au présent. Piège : avec « Inès et Malo » (ils), « aller » donne « vont », et non « allent ».'),
    P('c1-spo-410', 4, T, 'Regarde : grâce à mes progrès, je', 'pouvoir', 'peux', 'enfin grimper jusqu\'en haut du mur !', '« Regarde » montre que c\'est maintenant : présent. Piège : « pouvoir » donne « je peux », avec un x à la fin.')
  ]);

  LettresBank.add('conj-2', [
    // Palier 1 : QCM, verbes en -er
    I('c2-spo-101', 1, T, 'Autrefois, les cyclistes', 'rouler', 'roulaient', 'sur des vélos très lourds.', '« Autrefois » indique un passé qui durait : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.', ['roulait', 'roulent', 'rouleront']),
    I('c2-spo-102', 1, T, 'Quand j\'étais petit, je', 'jouer', 'jouais', 'au football dans la cour.', '« Quand j\'étais petit » annonce une habitude passée : imparfait. Avec « je », la terminaison est -ais.', ['jouait', 'joue', 'jouerai']),
    I('c2-spo-103', 1, T, 'À cette époque, tu', 'nager', 'nageais', 'déjà comme un poisson.', '« À cette époque » annonce l\'imparfait. Avec « tu », -ais ; le e après le g garde le son [ʒ].', ['nageait', 'nages', 'nageras']),
    I('c2-spo-104', 1, T, 'Autrefois, l\'arbitre', 'porter', 'portait', 'toujours un costume noir.', '« Autrefois » indique un passé qui durait : imparfait. Avec « l\'arbitre » (il), la terminaison est -ait.', ['portais', 'porte', 'portera']),
    I('c2-spo-105', 1, T, 'Quand nous étions petits, nous', 'patiner', 'patinions', 'sur le lac gelé chaque hiver.', 'Une habitude du passé se dit à l\'imparfait. Avec « nous », la terminaison est -ions : nous patinions.', ['patinons', 'patiniez', 'patinerons']),
    I('c2-spo-106', 1, T, 'À cette époque, vous', 'gagner', 'gagniez', 'tous les tournois de la région.', '« À cette époque » annonce l\'imparfait. Avec « vous », la terminaison est -iez : vous gagniez.', ['gagnez', 'gagnions', 'gagnerez']),
    I('c2-spo-107', 1, T, 'Chaque été, il y a longtemps, mon grand-père', 'escalader', 'escaladait', 'les falaises de Bretagne.', '« Chaque été, il y a longtemps » décrit une habitude passée : imparfait. Avec « il », -ait.', ['escaladais', 'escalade', 'escaladera']),
    I('c2-spo-108', 1, T, 'Autrefois, les joueurs de tennis', 'utiliser', 'utilisaient', 'des raquettes en bois.', '« Autrefois » annonce l\'imparfait. « Les joueurs », c\'est « ils » : la terminaison est -aient.', ['utilisait', 'utilisent', 'utiliseront']),
    I('c2-spo-109', 1, T, 'Quand elle avait six ans, ma sœur', 'pratiquer', 'pratiquait', 'la gymnastique deux fois par semaine.', 'Une habitude de son enfance se dit à l\'imparfait. « Ma sœur », c\'est « elle » : -ait.', ['pratiquais', 'pratique', 'pratiquera']),
    I('c2-spo-110', 1, T, 'Pendant les vacances de mon enfance, je', 'marcher', 'marchais', 'en montagne tous les matins.', '« Tous les matins », dans l\'enfance, montre une habitude passée : imparfait. Avec « je », -ais.', ['marchait', 'marche', 'marcherai']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    I('c2-spo-201', 2, T, 'Autrefois, le match', 'finir', 'finissait', 'toujours avant la nuit.', '« Autrefois » annonce l\'imparfait. « Finir » garde -iss- : avec « il », la terminaison est -ait.'),
    I('c2-spo-202', 2, T, 'Quand nous étions petits, nous', 'prendre', 'prenions', 'le bus pour aller à la piscine.', 'On part de « nous prenons » : on garde pren- et, à l\'imparfait avec « nous », on ajoute -ions.'),
    I('c2-spo-203', 2, T, 'À cette époque, les spectateurs', 'voir', 'voyaient', 'les courses depuis le bord de la route.', 'On part de « nous voyons » : radical voy-, et à l\'imparfait avec « ils », la terminaison -aient.'),
    I('c2-spo-204', 2, T, 'Quand j\'avais dix ans, je', 'faire', 'faisais', 'du judo tous les mercredis.', 'On part de « nous faisons » : radical fais-, et à l\'imparfait avec « je », la terminaison -ais.'),
    I('c2-spo-205', 2, T, 'Autrefois, tu', 'courir', 'courais', 'le cross du collège chaque automne.', '« Autrefois » annonce l\'imparfait. On part de « nous courons » : cour-, puis -ais avec « tu ».'),
    I('c2-spo-206', 2, T, 'Chaque hiver, il y a longtemps, mes parents', 'partir', 'partaient', 'skier dans les Alpes.', 'Une habitude ancienne se dit à l\'imparfait. On part de « nous partons » : part-, puis -aient.'),
    I('c2-spo-207', 2, T, 'À cette époque, vous', 'choisir', 'choisissiez', 'toujours la piste la plus difficile.', '« Choisir » se conjugue comme « finir » : à l\'imparfait avec « vous », on écrit -issiez.'),
    I('c2-spo-208', 2, T, 'Quand il était jeune, notre entraîneur', 'vouloir', 'voulait', 'devenir champion de natation.', 'On part de « nous voulons » : radical voul-, et à l\'imparfait avec « il », la terminaison -ait.'),
    I('c2-spo-209', 2, T, 'Autrefois, les arbitres', 'écrire', 'écrivaient', 'les scores sur un grand tableau noir.', 'On part de « nous écrivons » : radical écriv-, et à l\'imparfait avec « ils », la terminaison -aient.'),
    I('c2-spo-210', 2, T, 'Quand elle était petite, Zoé', 'lire', 'lisait', 'tous les magazines de football.', 'On part de « nous lisons » : radical lis-, et à l\'imparfait avec « elle », la terminaison -ait.'),

    // Palier 3 : saisie, être et avoir, -cer et -ger, -ier et -yer
    I('c2-spo-301', 3, T, 'Autrefois, les ballons de football', 'être', 'étaient', 'en cuir très épais.', '« Être » est le seul verbe dont l\'imparfait ne se forme pas à partir de « nous …ons » : radical ét-, puis -aient avec « ils ».'),
    I('c2-spo-302', 3, T, 'Quand j\'étais enfant, j\'', 'avoir', 'avais', 'un petit vélo rouge.', 'À l\'imparfait, « avoir » garde le radical av- de « nous avons » ; avec « je », la terminaison est -ais.'),
    I('c2-spo-303', 3, T, 'À cette époque, tu', 'être', 'étais', 'le meilleur gardien du quartier.', 'À l\'imparfait, « être » prend le radical ét- ; avec « tu », la terminaison est -ais : tu étais.'),
    I('c2-spo-304', 3, T, 'Autrefois, la saison de ski', 'commencer', 'commençait', 'dès le mois de novembre.', 'À l\'imparfait avec « elle », -ait ; avec -cer, une cédille devant le a garde le son [s].'),
    I('c2-spo-305', 3, T, 'Quand nous étions jeunes, nous', 'plonger', 'plongions', 'du grand plongeoir chaque été.', 'Avec « nous », l\'imparfait fait -ions : le i suit le g, donc pas besoin de e, nous plongions.'),
    I('c2-spo-306', 3, T, 'Il y a longtemps, les cyclistes', 'avancer', 'avançaient', 'lentement sur les chemins de terre.', 'À l\'imparfait avec « ils », -aient ; avec -cer, une cédille devant le a garde le son [s].'),
    I('c2-spo-307', 3, T, 'À cette époque, nous', 'étudier', 'étudiions', 'les règles du rugby avec notre professeur.', 'Le radical est « étudi- » et l\'imparfait ajoute -ions : cela fait deux i, nous étudiions.'),
    I('c2-spo-308', 3, T, 'Autrefois, vous', 'crier', 'criiez', 'très fort pour encourager les coureurs.', 'Le radical est « cri- » et l\'imparfait ajoute -iez avec « vous » : cela fait deux i, vous criiez.'),
    I('c2-spo-309', 3, T, 'Chaque été, il y a longtemps, vous', 'essayer', 'essayiez', 'un nouveau sport sur la plage.', 'Le radical « essay- » garde son y, puis l\'imparfait ajoute -iez avec « vous » : vous essayiez.'),
    I('c2-spo-310', 3, T, 'Quand ils étaient petits, mes cousins', 'partager', 'partageaient', 'le même vélo.', 'À l\'imparfait avec « ils », -aient ; avec -ger, on garde le e devant le a pour le son [ʒ].'),

    // Palier 4 : saisie, pièges
    I('c2-spo-401', 4, T, 'Chaque été, quand j\'étais petit, mon oncle et moi', 'grimper', 'grimpions', 'sur les rochers de la plage.', '« Mon oncle et moi », c\'est « nous » : pour cette habitude passée, l\'imparfait prend -ions.'),
    I('c2-spo-402', 4, T, 'Autrefois, dans ce vieux stade,', 'jouer', 'jouaient', 'les meilleures équipes du pays.', 'Le sujet est après le verbe : qui jouait ? Les meilleures équipes. Avec ce pluriel, -aient.'),
    I('c2-spo-403', 4, T, 'Quand vous étiez petits, ta sœur et toi', 'aller', 'alliez', 'à la patinoire tous les dimanches.', '« Ta sœur et toi », c\'est « vous » : à l\'imparfait, la terminaison est -iez, vous alliez.'),
    I('c2-spo-404', 4, T, 'Autrefois, les joueurs du club de mon grand-père s\'', 'entraîner', 'entraînaient', 'sur un terrain de terre battue.', 'Le sujet est « les joueurs », pas « mon grand-père » : à l\'imparfait, avec « ils », -aient.'),
    I('c2-spo-405', 4, T, 'Il y a longtemps, chaque hiver, nous', 'rire', 'riions', 'aux éclats en descendant la piste en luge.', 'Habitude passée : imparfait. On part de « nous rions » : radical ri-, puis -ions. Piège : cela fait deux i, nous riions.'),
    I('c2-spo-406', 4, T, 'Quand j\'étais petit, chaque mercredi, ma mère m\'', 'emmener', 'emmenait', 'au cours de natation.', 'Le sujet est « ma mère », pas « je » : pour cette habitude passée, l\'imparfait prend -ait.'),
    I('c2-spo-407', 4, T, 'À cette époque, vous nous', 'battre', 'battiez', 'souvent au ping-pong.', 'Le sujet est « vous » ; « nous » n\'est qu\'un complément : à l\'imparfait, la terminaison est -iez.'),
    I('c2-spo-408', 4, T, 'Chaque été, il y a longtemps, nous vous', 'attendre', 'attendions', 'à l\'arrivée de la course.', 'Le sujet est « nous » ; « vous » n\'est qu\'un complément : à l\'imparfait, la terminaison est -ions.'),
    I('c2-spo-409', 4, T, 'Autrefois, au début de chaque match,', 'retentir', 'retentissait', 'le sifflet de l\'arbitre.', 'Le sujet est après le verbe : qu\'est-ce qui retentissait ? Le sifflet. Avec « il », -issait.'),
    I('c2-spo-410', 4, T, 'Quand il était petit, le champion que nous admirons', 'dormir', 'dormait', 'avec son ballon de rugby.', 'Le sujet est « le champion », pas « nous » : à l\'imparfait, avec « il », la terminaison est -ait.')
  ]);

  LettresBank.add('conj-3', [
    // Palier 1 : QCM, verbes en -er
    F('c3-spo-101', 1, T, 'Demain, je', 'nager', 'nagerai', 'dans le grand bassin.', '« Demain » annonce le futur. Avec « je », on ajoute -ai à l\'infinitif : je nagerai.', ['nagerais', 'nagera', 'nageras']),
    F('c3-spo-102', 1, T, 'L\'été prochain, tu', 'participer', 'participeras', 'à ton premier triathlon.', '« L\'été prochain » annonce le futur. Avec « tu », on ajoute -as à l\'infinitif : tu participeras.', ['participerais', 'participera', 'participerez']),
    F('c3-spo-103', 1, T, 'Bientôt, l\'équipe', 'gagner', 'gagnera', 'son premier trophée.', '« Bientôt » annonce le futur. « L\'équipe », c\'est « elle » : on ajoute -a à l\'infinitif.', ['gagnerait', 'gagneras', 'gagneront']),
    F('c3-spo-104', 1, T, 'Dans deux semaines, nous', 'monter', 'monterons', 'au sommet de la station en télésiège.', '« Dans deux semaines » annonce le futur. Avec « nous », on ajoute -ons à l\'infinitif.', ['monterions', 'monteront', 'monterez']),
    F('c3-spo-105', 1, T, 'Samedi prochain, vous', 'encourager', 'encouragerez', 'les joueuses de handball.', '« Samedi prochain » annonce le futur. Avec « vous », on ajoute -ez à l\'infinitif : vous encouragerez.', ['encourageriez', 'encourageront', 'encouragerons']),
    F('c3-spo-106', 1, T, 'L\'année prochaine, les cyclistes', 'traverser', 'traverseront', 'les Alpes pendant le Tour.', '« L\'année prochaine » annonce le futur. Avec « ils », on ajoute -ont à l\'infinitif.', ['traverseraient', 'traversera', 'traverserons']),
    F('c3-spo-107', 1, T, 'Demain soir, l\'arbitre', 'donner', 'donnera', 'le coup d\'envoi du match.', '« Demain soir » annonce le futur. « L\'arbitre », c\'est « il » : on ajoute -a à l\'infinitif.', ['donnerait', 'donneras', 'donneront']),
    F('c3-spo-108', 1, T, 'Dans un mois, je', 'passer', 'passerai', 'ma ceinture jaune de judo.', '« Dans un mois » annonce un futur certain. Avec « je », on ajoute -ai, sans s : je passerai.', ['passerais', 'passeras', 'passera']),
    F('c3-spo-109', 1, T, 'Bientôt, tu', 'lancer', 'lanceras', 'le javelot plus loin que l\'an dernier.', '« Bientôt » annonce le futur. Avec « tu », on ajoute -as à l\'infinitif : tu lanceras.', ['lancerais', 'lancera', 'lancerez']),
    F('c3-spo-110', 1, T, 'L\'hiver prochain, mes amies', 'patiner', 'patineront', 'sur la grande patinoire.', '« L\'hiver prochain » annonce le futur. « Mes amies », c\'est « elles » : on ajoute -ont.', ['patineraient', 'patinera', 'patinerons']),

    // Palier 2 : saisie, 2e groupe, verbes en -re, en -ier et en -ouer
    F('c3-spo-201', 2, T, 'Demain, le coureur', 'finir', 'finira', 'le marathon en moins de quatre heures, et il recevra une médaille.', '« Demain » et « il recevra » annoncent le futur. On garde l\'infinitif « finir » et on ajoute -a avec « il ».'),
    F('c3-spo-202', 2, T, 'L\'été prochain, les nageuses', 'prendre', 'prendront', 'le train, et elles iront aux championnats.', '« L\'été prochain » et « elles iront » annoncent le futur. Le e de « prendre » tombe : elles prendront.'),
    F('c3-spo-203', 2, T, 'Quand le tournoi sera fini, tu', 'écrire', 'écriras', 'le résultat dans ton carnet.', '« Quand le tournoi sera fini » annonce le futur. Le e final de « écrire » tombe, puis on ajoute -as avec « tu ».'),
    F('c3-spo-204', 2, T, 'Quand l\'équipe marquera, le public', 'crier', 'criera', 'de joie dans les tribunes.', '« Quand l\'équipe marquera » annonce le futur. « Crier » garde son e muet : l\'infinitif entier, puis -a avec « il ».'),
    F('c3-spo-205', 2, T, 'Demain, je', 'jouer', 'jouerai', 'mon premier match de basket, et mes parents viendront me voir.', '« Demain » et « viendront » annoncent le futur. « Jouer » garde son e muet : l\'infinitif entier, puis -ai avec « je ».'),
    F('c3-spo-206', 2, T, 'Dans quelques semaines, nous', 'réussir', 'réussirons', 'enfin notre double salto, et nous serons fiers.', '« Dans quelques semaines » et « nous serons » annoncent le futur : « réussir » plus -ons avec « nous ».'),
    F('c3-spo-207', 2, T, 'La semaine prochaine, vous', 'attendre', 'attendrez', 'les coureurs au bord de la route, et vous les applaudirez.', '« La semaine prochaine » et « vous les applaudirez » : futur. Le e final de « attendre » tombe : vous attendrez.'),
    F('c3-spo-208', 2, T, 'Quand elle aura cinq ans, l\'hiver prochain, ma petite sœur', 'skier', 'skiera', 'pour la première fois.', '« Quand elle aura cinq ans » annonce le futur. « Skier » garde son e muet : elle skiera, avec -a.'),
    F('c3-spo-209', 2, T, 'Quand il arrivera à la montagne, le cycliste', 'louer', 'louera', 'un vélo de course pour la randonnée.', '« Quand il arrivera » annonce le futur. « Louer » garde son e muet : l\'infinitif entier, puis -a avec « il ».'),
    F('c3-spo-210', 2, T, 'Quand tu seras grand, tu', 'franchir', 'franchiras', 'des haies très hautes.', '« Quand tu seras grand » parle de l\'avenir : futur. On garde « franchir » et on ajoute -as.'),

    // Palier 3 : saisie, futurs irréguliers
    F('c3-spo-301', 3, T, 'Demain, nous', 'être', 'serons', 'sur la ligne de départ à huit heures, et la course commencera.', '« Demain » et « commencera » annoncent le futur. « Être » change de radical : ser-. Avec « nous », nous serons.'),
    F('c3-spo-302', 3, T, 'Quand tu passeras ta ceinture jaune, tu', 'avoir', 'auras', 'ton propre kimono de judo.', '« Quand tu passeras » annonce le futur. « Avoir » change de radical : aur-. Avec « tu », on ajoute -as, tu auras.'),
    F('c3-spo-303', 3, T, 'Samedi prochain, j\'', 'aller', 'irai', 'voir la finale de basket, et mon père viendra avec moi.', '« Samedi prochain » et « viendra » annoncent le futur. « Aller » change de radical : ir-. Avec « je », j\'irai.'),
    F('c3-spo-304', 3, T, 'Quand l\'été arrivera, vous', 'faire', 'ferez', 'du kayak sur la rivière.', '« Quand l\'été arrivera » annonce le futur. « Faire » change de radical : fer-. Avec « vous », -ez, vous ferez.'),
    F('c3-spo-305', 3, T, 'Demain, les champions', 'venir', 'viendront', 'au club, et ils signeront des autographes.', '« Demain » et « signeront » annoncent le futur. « Venir » devient « viendr- » ; avec « ils », on ajoute -ont.'),
    F('c3-spo-306', 3, T, 'Quand le Tour de France passera l\'été prochain, nous', 'voir', 'verrons', 'les cyclistes devant chez nous.', '« Quand le Tour de France passera » annonce le futur. « Voir » devient « verr- », avec deux r : nous verrons.'),
    F('c3-spo-307', 3, T, 'Quand il aura huit ans, Lucas', 'pouvoir', 'pourra', 'plonger du tremplin de trois mètres.', '« Quand il aura huit ans » annonce le futur. « Pouvoir » devient « pourr- », avec deux r : il pourra.'),
    F('c3-spo-308', 3, T, 'Bientôt, tu', 'savoir', 'sauras', 'nager le crawl, et tu pourras faire la course avec moi.', '« Bientôt » et « tu pourras » annoncent le futur. « Savoir » devient « saur- » : tu sauras.'),
    F('c3-spo-309', 3, T, 'Dimanche prochain, je', 'courir', 'courrai', 'mon premier dix kilomètres, et tu m\'encourageras.', '« Dimanche prochain » et « tu m\'encourageras » : futur. « Courir » prend deux r : courr-, je courrai.'),
    F('c3-spo-310', 3, T, 'Demain matin, l\'entraîneur', 'envoyer', 'enverra', 'la liste des joueurs qui partiront au tournoi.', '« Demain matin » et « qui partiront » annoncent le futur. « Envoyer » devient « enverr- » : il enverra.'),

    // Palier 4 : saisie, pièges
    F('c3-spo-401', 4, T, 'Demain, quand l\'échauffement sera fini, je', 'sauter', 'sauterai', 'dans le bac à sable du saut en longueur.', '« Quand l\'échauffement sera fini » : futur certain. Avec « je », c\'est -rai, sans s ; -rais serait le conditionnel.'),
    F('c3-spo-402', 4, T, 'Quand je serai grande, je', 'devenir', 'deviendrai', 'arbitre de football.', '« Quand je serai grande » annonce le futur : « devenir » fait « deviendr- », puis -ai sans s.'),
    F('c3-spo-403', 4, T, 'L\'année prochaine, quand nous irons au lac, j\'', 'apprendre', 'apprendrai', 'le ski nautique.', '« Quand nous irons au lac » annonce un futur certain : le e de « apprendre » tombe, puis -ai sans s.'),
    F('c3-spo-404', 4, T, 'Dans dix ans, quand je serai entraîneuse, j\'', 'appeler', 'appellerai', 'chaque joueuse par son prénom.', '« Quand je serai » annonce le futur. Piège : au futur, « appeler » double le l, j\'appellerai, avec -ai sans s.'),
    F('c3-spo-405', 4, T, 'Bientôt, les joueuses de l\'équipe de ma cousine', 'porter', 'porteront', 'un nouveau maillot vert, qu\'elles recevront demain.', '« Qu\'elles recevront demain » montre le futur. Le sujet est « les joueuses », pas « ma cousine » : avec « elles », -ont.'),
    F('c3-spo-406', 4, T, 'Quand vous viendrez à la piscine demain, nous vous', 'montrer', 'montrerons', 'nos plus beaux plongeons.', '« Quand vous viendrez » annonce le futur. Le sujet est « nous » ; « vous » n\'est qu\'un complément : -ons.'),
    F('c3-spo-407', 4, T, 'Quand vous aurez dix ans, la saison prochaine, vous nous', 'rejoindre', 'rejoindrez', 'dans l\'équipe de handball.', '« Quand vous aurez dix ans » annonce le futur. Le sujet est « vous » : le e de « rejoindre » tombe, puis -ez.'),
    F('c3-spo-408', 4, T, 'Demain matin, quand le jour se lèvera, au sommet de la falaise,', 'arriver', 'arriveront', 'les deux grimpeuses.', 'Le sujet est après le verbe : qui arrivera ? Les deux grimpeuses. « Se lèvera » annonce le futur : -ont.'),
    F('c3-spo-409', 4, T, 'L\'été prochain, quand je serai dans les Alpes, j\'', 'acheter', 'achèterai', 'une vraie corde d\'escalade.', '« Quand je serai dans les Alpes » annonce le futur. Piège : « acheter » prend un accent grave au futur, j\'achèterai, et -ai sans s.'),
    F('c3-spo-410', 4, T, 'Quand tu seras grand, toi et tes amis', 'organiser', 'organiserez', 'un grand tournoi de rugby.', '« Toi et tes amis », c\'est « vous » : au futur, on ajoute -ez à l\'infinitif, vous organiserez.')
  ]);

  LettresBank.add('conj-4', [
    // Palier 1 : QCM, les quatre formes
    E('c4-spo-101', 1, T, 'Le gardien va', 'plonger', 'plonger', 'sur sa gauche.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['plongé', 'plongeait', 'plongez']),
    E('c4-spo-102', 1, T, 'Hier, l\'équipe Robin des Bois a', 'gagner', 'gagné', 'le concours de tir à l\'arc.', 'Après « a » (le verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.', ['gagner', 'gagnait', 'gagnez']),
    E('c4-spo-103', 1, T, 'Autrefois, mon grand-père', 'skier', 'skiait', 'tout l\'hiver.', '« Autrefois » annonce l\'imparfait : remplace par « vendait ». Avec « il », on écrit -ait.', ['skier', 'skié', 'skiez']),
    E('c4-spo-104', 1, T, 'Vous', 'grimper', 'grimpez', 'très vite sur le mur d\'escalade.', 'Avec « vous » au présent, c\'est -ez : remplace par « vous prenez » pour vérifier.', ['grimper', 'grimpé', 'grimpait']),
    E('c4-spo-105', 1, T, 'Elle s\'entraîne tous les jours pour', 'progresser', 'progresser', 'au saut en hauteur.', 'Après la préposition « pour », le verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['progressé', 'progressait', 'progressez']),
    E('c4-spo-106', 1, T, 'Les joueurs ont', 'marquer', 'marqué', 'trois paniers en deux minutes.', 'Après « ont » (le verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.', ['marquer', 'marquaient', 'marquez']),
    E('c4-spo-107', 1, T, 'Quand j\'étais petite, je', 'rouler', 'roulais', 'sur un vélo à trois roues.', 'Une habitude passée se dit à l\'imparfait : remplace par « je vendais ». Avec « je », c\'est -ais.', ['rouler', 'roulé', 'roulez']),
    E('c4-spo-108', 1, T, 'Ce matin, vous', 'nager', 'nagez', 'dans le couloir numéro trois.', 'Avec « vous » au présent, c\'est -ez : remplace par « vous prenez », vous nagez.', ['nager', 'nagé', 'nageait']),
    E('c4-spo-109', 1, T, 'Le capitaine aime', 'tirer', 'tirer', 'les penalties.', 'Après le verbe « aimer », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['tiré', 'tirait', 'tirez']),
    E('c4-spo-110', 1, T, 'Tu as', 'lancer', 'lancé', 'le poids très loin.', 'Après « as » (le verbe avoir), on met le participe passé : remplace par « vendu », c\'est -é.', ['lancer', 'lançais', 'lancez']),

    // Palier 2 : saisie, -er ou -é
    E('c4-spo-201', 2, T, 'Tom, qui lit Les Patins d\'argent, a', 'réparer', 'réparé', 'ses vieux patins.', 'Après « a » (le verbe avoir), c\'est le participe passé : on dirait « vendu », donc -é.'),
    E('c4-spo-202', 2, T, 'Les enfants veulent', 'essayer', 'essayer', 'le nouveau trampoline.', 'Après le verbe « vouloir », le second verbe reste à l\'infinitif : on dirait « vendre », donc -er.'),
    E('c4-spo-203', 2, T, 'Hier, nous avons', 'regarder', 'regardé', 'la finale de rugby à la télévision.', 'Après « avons » (le verbe avoir), c\'est le participe passé : on dirait « vendu », donc -é.'),
    E('c4-spo-204', 2, T, 'Le nageur apprend à', 'respirer', 'respirer', 'sous l\'eau.', 'Après la préposition « à », le verbe reste à l\'infinitif : on dirait « vendre », donc -er.'),
    E('c4-spo-205', 2, T, 'Juste avant la mi-temps, l\'arbitre a', 'siffler', 'sifflé', 'un penalty.', 'Après « a » (le verbe avoir), c\'est le participe passé : on dirait « il a vendu », donc -é.'),
    E('c4-spo-206', 2, T, 'Mes amis vont', 'encourager', 'encourager', 'l\'équipe au stade.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : on dirait « vendre », donc -er.'),
    E('c4-spo-207', 2, T, 'J\'ai', 'ranger', 'rangé', 'mes chaussures de foot dans mon sac.', 'Après « ai » (le verbe avoir), c\'est le participe passé : on dirait « j\'ai vendu », donc -é.'),
    E('c4-spo-208', 2, T, 'La gymnaste doit', 'garder', 'garder', 'l\'équilibre sur la poutre.', 'Après le verbe « devoir », le second verbe reste à l\'infinitif : on dirait « vendre », donc -er.'),
    E('c4-spo-209', 2, T, 'Ce matin, tu as', 'gonfler', 'gonflé', 'le ballon de basket.', 'Après « as » (le verbe avoir), c\'est le participe passé : on dirait « tu as vendu », donc -é.'),
    E('c4-spo-210', 2, T, 'Nous partons au gymnase pour', 'jouer', 'jouer', 'au badminton.', 'Après la préposition « pour », le verbe reste à l\'infinitif : on dirait « vendre », donc -er.'),

    // Palier 3 : saisie, -er, -é ou -ez
    E('c4-spo-301', 3, T, 'Au bord du bassin, vous les', 'encourager', 'encouragez', 'à chaque longueur.', '« Les » s\'intercale entre le sujet « vous » et le verbe : on dirait « vous les prenez », donc -ez.'),
    E('c4-spo-302', 3, T, 'Le skieur a très vite', 'dévaler', 'dévalé', 'la piste noire sans tomber.', '« Très vite » s\'intercale, mais le verbe dépend de « a » (avoir) : on dirait « il a très vite vendu », donc -é.'),
    E('c4-spo-303', 3, T, 'Au judo, on apprend d\'abord à bien', 'tomber', 'tomber', 'en douceur sur le tapis.', '« Bien » s\'intercale, mais le verbe dépend de la préposition « à » : on dirait « à bien vendre », donc -er.'),
    E('c4-spo-304', 3, T, 'Dans la montée, vous ne', 'pédaler', 'pédalez', 'jamais trop vite : vous gardez des forces.', '« Ne » s\'intercale ; le sujet est « vous » et « vous gardez » est au présent : on dirait « vous ne prenez », donc -ez.'),
    E('c4-spo-305', 3, T, 'Mon frère a enfin', 'participer', 'participé', 'à son premier tournoi de tennis.', '« Enfin » s\'intercale, mais le verbe dépend de « a » (avoir) : on dirait « il a enfin vendu », donc -é.'),
    E('c4-spo-306', 3, T, 'Avant le match, vous', 'écouter', 'écoutez', 'les conseils de l\'entraîneur, qui vous parle calmement.', 'Le sujet est « vous » et « qui vous parle » est au présent : on dirait « vous prenez », donc -ez.'),
    E('c4-spo-307', 3, T, 'Cette saison, nous voulons vraiment', 'améliorer', 'améliorer', 'notre record au relais.', '« Vraiment » s\'intercale, mais le verbe dépend de « voulons » : on dirait « nous voulons vraiment vendre », donc -er.'),
    E('c4-spo-308', 3, T, 'Le public a longuement', 'acclamer', 'acclamé', 'la championne de natation.', '« Longuement » s\'intercale, mais le verbe dépend de « a » (avoir) : on dirait « il a longuement vendu », donc -é.'),
    E('c4-spo-309', 3, T, 'Après chaque match, vous', 'féliciter', 'félicitez', 'l\'équipe adverse : c\'est une belle règle du sport.', 'Le sujet est « vous » et « c\'est » montre le présent : on dirait « vous prenez », donc vous félicitez.'),
    E('c4-spo-310', 3, T, 'Avec la corde, la grimpeuse peut facilement', 'monter', 'monter', 'jusqu\'au sommet du mur.', '« Facilement » s\'intercale, mais le verbe dépend de « peut » (pouvoir) : on dirait « elle peut facilement vendre », -er.'),

    // Palier 4 : saisie, les quatre formes et des pièges
    E('c4-spo-401', 4, T, 'Avant la course, il faut bien s\'', 'échauffer', 'échauffer', 'pendant dix minutes.', 'Après « il faut », le verbe reste à l\'infinitif : on dirait « il faut vendre », donc -er.'),
    E('c4-spo-402', 4, T, 'Le nageur a parcouru vingt-cinq mètres sous l\'eau sans', 'remonter', 'remonter', 'à la surface.', 'Après la préposition « sans », le verbe reste à l\'infinitif : on dirait « sans vendre », donc -er.'),
    E('c4-spo-403', 4, T, 'Autrefois, chaque dimanche, notre grand-père nous', 'emmener', 'emmenait', 'voir les matchs de rugby.', 'Piège : « nous » est un complément, le sujet est « notre grand-père ». Habitude passée : on dirait « il nous vendait », donc -ait.'),
    E('c4-spo-404', 4, T, 'Vous aimez', 'pratiquer', 'pratiquer', 'le ski de fond en famille.', 'Piège : « aimez » est déjà conjugué avec « vous » ; le second verbe reste à l\'infinitif, -er.'),
    E('c4-spo-405', 4, T, 'Vous avez', 'gagner', 'gagné', 'la médaille d\'or du relais.', 'Piège : le sujet est « vous », mais après « avez » (avoir), c\'est le participe passé : « vendu », -é.'),
    E('c4-spo-406', 4, T, 'Pour ne jamais', 'lâcher', 'lâcher', 'la corde, le grimpeur serre les mains très fort.', 'La préposition « pour » est un peu loin, mais elle commande le verbe : on dirait « vendre », -er.'),
    E('c4-spo-407', 4, T, 'Ce cours de judo, je vous l\'ai', 'conseiller', 'conseillé', 'parce qu\'il est vraiment génial.', 'Piège : « vous » est un complément, pas le sujet ; le verbe dépend de « ai » (avoir) : on dirait « je vous l\'ai vendu », donc -é.'),
    E('c4-spo-408', 4, T, 'Le lundi, vous', 'entraîner', 'entraînez', 'les plus jeunes joueurs du club, qui vous adorent.', 'Le sujet est « vous » et « qui vous adorent » est au présent : on dirait « vous prenez », donc -ez.'),
    E('c4-spo-409', 4, T, 'L\'entraîneuse nous a demandé de', 'ramasser', 'ramasser', 'tous les plots après la séance.', 'Après la préposition « de », le verbe reste à l\'infinitif, même si « a demandé » vient juste avant.'),
    E('c4-spo-410', 4, T, 'Pendant une heure, le coach nous a fait', 'travailler', 'travailler', 'les passes en mouvement.', 'Piège : après « a », le participe est « fait » ; le verbe suivant dépend de « faire » : on dirait « faire vendre », donc -er.')
  ]);
})();
