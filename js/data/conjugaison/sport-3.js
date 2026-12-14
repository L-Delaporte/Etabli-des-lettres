/** Thème sport : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'sport';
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
    Q('c9-spo-101', 1, T, 'Quand je suis arrivé au stade, l\'arbitre', B, 'avait', 'déjà sifflé le coup d\'envoi.', '« Quand je suis arrivé » : l\'arbitre a sifflé avant, c\'est le plus-que-parfait. « Siffler » prend avoir, à l\'imparfait : il avait.', ['était', 'étais', 'avais']),
    Q('c9-spo-102', 1, T, 'Lorsque nous sommes entrés dans la piscine, les nageurs', B, 'étaient', 'déjà partis pour leur relais.', 'Les nageurs sont partis avant notre arrivée : plus-que-parfait. « Partir » fait partie de la quinzaine de verbes qui prennent être (aller, venir, arriver…) ; à l\'imparfait, ils étaient.', ['avaient', 'avais', 'était']),
    Q('c9-spo-103', 1, T, 'Ton vélo roulait bien, car la veille, tu', B, 'avais', 'gonflé ses pneus.', '« La veille » : tu as gonflé les pneus avant, c\'est le plus-que-parfait. « Gonfler » prend avoir, à l\'imparfait : tu avais.', ['étais', 'était', 'avait']),
    Q('c9-spo-104', 1, T, 'Quand l\'entraîneur est arrivé, nous', B, 'avions', 'déjà enfilé nos kimonos de judo.', '« Quand l\'entraîneur est arrivé » : nous avons enfilé nos kimonos avant. « Enfiler » prend avoir, à l\'imparfait : nous avions.', ['étions', 'étais', 'aviez']),
    Q('c9-spo-105', 1, T, 'Ma sœur était fière : la semaine précédente, elle', B, 'avait', 'gagné sa première médaille de natation.', '« La semaine précédente » : action faite avant un autre moment passé, c\'est le plus-que-parfait. « Gagner » prend avoir : elle avait.', ['était', 'étais', 'avaient']),
    Q('c9-spo-106', 1, T, 'Quand nous avons rejoint le sommet, les skieuses', B, 'étaient', 'arrivées depuis dix minutes.', 'Les skieuses sont arrivées avant nous : plus-que-parfait. « Arriver » fait partie de la quinzaine de verbes qui prennent être (aller, venir, partir…) ; à l\'imparfait, elles étaient.', ['avaient', 'avais', 'étions']),
    Q('c9-spo-107', 1, T, 'Tu étais essoufflé, car tu', B, 'avais', 'couru trois kilomètres sans pause.', 'Tu as couru avant d\'être essoufflé : c\'est le plus-que-parfait. « Courir » prend avoir, à l\'imparfait avec « tu » : tu avais.', ['étais', 'était', 'avait']),
    Q('c9-spo-108', 1, T, 'Quand le public s\'est assis, vous', B, 'étiez', 'déjà entrés sur le terrain de basket.', 'Vous êtes entrés avant que le public s\'assoie : plus-que-parfait. « Entrer » fait partie de la quinzaine de verbes qui prennent être (aller, venir, sortir…) : vous étiez.', ['aviez', 'avais', 'étions']),
    Q('c9-spo-109', 1, T, 'Ce matin-là, j\'ai très bien grimpé, car la veille, j\'', B, 'avais', 'longtemps dormi.', '« La veille » montre une action passée faite avant une autre : plus-que-parfait. « Dormir » prend avoir, à l\'imparfait : j\'avais.', ['étais', 'était', 'avait']),
    Q('c9-spo-110', 1, T, 'Quand nous avons ouvert la porte, l\'entraîneuse', B, 'était', 'déjà arrivée au vestiaire.', 'L\'entraîneuse est arrivée avant que nous ouvrions : plus-que-parfait. « Arriver » prend être, à l\'imparfait : elle était.', ['avait', 'avais', 'étaient']),

    // Palier 2 : saisie, toutes les personnes
    Q('c9-spo-201', 2, T, 'Quand la course de vélo a commencé, nous', B, 'avions', 'déjà mis nos casques.', 'Nous avons mis nos casques avant le départ : plus-que-parfait. « Mettre » prend avoir, à l\'imparfait avec « nous » : avions.'),
    Q('c9-spo-202', 2, T, 'Lorsque je suis arrivé au gymnase, mes amis', B, 'avaient', 'déjà choisi les maillots du tournoi.', '« Lorsque je suis arrivé » : le choix était fait avant, c\'est le plus-que-parfait. « Choisir » prend avoir : ils avaient.'),
    Q('c9-spo-203', 2, T, 'Dimanche, Paul a reçu une coupe : la veille, déguisé en Robin des Bois, il', B, 'avait', 'remporté le concours de tir à l\'arc.', '« La veille » : il a gagné avant de recevoir la coupe, c\'est le plus-que-parfait. « Remporter » prend avoir : il avait.'),
    Q('c9-spo-204', 2, T, 'Quand vous êtes sortis de l\'eau, vous', B, 'aviez', 'nagé huit longueurs de crawl.', 'Vous avez nagé avant de sortir de l\'eau : plus-que-parfait. « Nager » prend avoir, à l\'imparfait avec « vous » : aviez.'),
    Q('c9-spo-205', 2, T, 'Quand le soleil s\'est couché, les cyclistes', B, 'étaient', 'déjà rentrés de leur longue balade.', '« Déjà » montre que les cyclistes sont rentrés avant le coucher du soleil. « Rentrer » prend être : ils étaient rentrés.'),
    Q('c9-spo-206', 2, T, 'Tu skiais facilement sur la piste rouge, car tu', B, 'avais', 'pris des cours l\'hiver précédent.', '« L\'hiver précédent » : les cours ont eu lieu avant, c\'est le plus-que-parfait. « Prendre » prend avoir : tu avais pris.'),
    Q('c9-spo-207', 2, T, 'Quand les joueurs sont entrés, les supporters', B, 'avaient', 'déjà déployé une immense banderole.', 'La banderole était là avant l\'entrée des joueurs : plus-que-parfait. « Déployer » prend avoir, avec « ils » : avaient.'),
    Q('c9-spo-208', 2, T, 'Après la course, Lina a raconté qu\'elle', B, 'était', 'montée sur le podium pour la première fois.', 'Lina est montée sur le podium avant de le raconter : plus-que-parfait. « Monter » sans complément direct prend être : elle était.'),
    Q('c9-spo-209', 2, T, 'Je connaissais bien le parcours, car j\'y', B, 'étais', 'venu courir l\'année précédente.', '« L\'année précédente » : action passée avant une autre, c\'est le plus-que-parfait. « Venir » prend être : j\'étais venu.'),
    Q('c9-spo-210', 2, T, 'Quand l\'arbitre a sifflé la mi-temps, nous', B, 'étions', 'restés concentrés pendant toute la première période.', 'Nous sommes restés concentrés avant le coup de sifflet : plus-que-parfait. « Rester » prend être : nous étions restés.'),

    // Palier 3 : saisie, verbes en « se », sujet éloigné
    Q('c9-spo-301', 3, T, 'Quand le match a commencé, les joueuses s\'', B, 'étaient', 'échauffées pendant vingt minutes.', 'Les verbes en « se » prennent toujours être : elles s\'étaient échauffées, avant le début du match. Imparfait avec « elles » : -aient.'),
    Q('c9-spo-302', 3, T, 'Le jour du marathon, je me sentais prêt, car je m\'', B, 'étais', 'entraîné pendant six mois.', '« S\'entraîner » est un verbe en « se » : il prend être. L\'entraînement a eu lieu avant le marathon : je m\'étais entraîné.'),
    Q('c9-spo-303', 3, T, 'Les judokas, qui', B, 'avaient', 'salué leur professeur, attendaient le début du combat.', 'Le salut a eu lieu avant l\'attente : plus-que-parfait. « Qui » remplace « les judokas » : « saluer » prend avoir, ils avaient.'),
    Q('c9-spo-304', 3, T, 'Lorsque leurs parents sont arrivés à la gare, Inès et Chloé', B, 'étaient', 'déjà descendues du train.', 'Elles sont descendues avant l\'arrivée des parents. « Descendre » sans complément direct prend être : elles étaient descendues.'),
    Q('c9-spo-305', 3, T, 'Toute l\'équipe souriait : quelques minutes plus tôt, Léa et moi', B, 'avions', 'gagné la finale du double.', '« Léa et moi », c\'est « nous » : à l\'imparfait, avions. « Gagner » prend avoir, et la victoire précède les sourires : plus-que-parfait.'),
    Q('c9-spo-306', 3, T, 'Ton amie et toi', B, 'aviez', 'grimpé jusqu\'au sommet de la voie, et vous étiez épuisés mais heureux.', '« Ton amie et toi », c\'est « vous » : aviez. « Grimper » prend avoir ; l\'escalade précède la fatigue : plus-que-parfait.'),
    Q('c9-spo-307', 3, T, 'Le vélo de Hugo roulait sans bruit, car son père', B, 'avait', 'nettoyé la chaîne la veille.', '« La veille » : le nettoyage a eu lieu avant, c\'est le plus-que-parfait. Le sujet est « son père » : il avait nettoyé.'),
    Q('c9-spo-308', 3, T, 'Quand la sirène a retenti, tu t\'', B, 'étais', 'déjà placé sur le plot de départ.', '« Se placer » est un verbe en « se » : il prend être. « Déjà » montre une action faite avant la sirène : tu t\'étais placé.'),
    Q('c9-spo-309', 3, T, 'La skieuse, qui', B, 'était', 'partie la première, attendait ses amis en bas de la piste.', 'Elle est partie avant d\'attendre ses amis : plus-que-parfait. « Partir » prend être, et « partie » s\'accorde : elle était.'),
    Q('c9-spo-310', 3, T, 'Les supporters chantaient encore : juste avant la fin, leur équipe de football', B, 'avait', 'marqué un but magnifique.', '« Juste avant la fin » : le but a eu lieu avant les chants. Le sujet est « leur équipe » (elle) : elle avait marqué.'),

    // Palier 4 : saisie, pièges sur le choix de l'auxiliaire
    Q('c9-spo-401', 4, T, 'Quand nous sommes arrivés, le gardien', B, 'avait', 'déjà sorti les ballons du filet.', '« Sortir » suivi d\'un complément (les ballons) prend avoir : il avait sorti. L\'action a eu lieu avant notre arrivée.'),
    Q('c9-spo-402', 4, T, 'Quand la nuit est tombée, les grimpeurs', B, 'avaient', 'descendu leurs cordes au pied de la falaise.', '« Descendre » suivi d\'un complément (leurs cordes) prend avoir, sans accord : ils avaient descendu, avant la nuit.'),
    Q('c9-spo-403', 4, T, 'Lorsque le directeur du club est arrivé, Manon et Zoé', B, 'étaient', 'descendues du mur d\'escalade.', '« Descendre » sans complément direct prend être, et le participe s\'accorde : elles étaient descendues, avant le directeur.'),
    Q('c9-spo-404', 4, T, 'Avant la compétition, nous nous', B, 'étions', 'promis de rester calmes, et nous avons réussi.', '« Se promettre » est un verbe en « se » : être. La promesse précède la réussite : nous nous étions promis.'),
    Q('c9-spo-405', 4, T, 'Quand la saison s\'est terminée, les nageurs de mon club', B, 'avaient', 'battu trois records régionaux.', 'Le sujet est « les nageurs », loin du verbe : avec « ils », avaient. Les records ont été battus avant la fin de la saison.'),
    Q('c9-spo-406', 4, T, 'Ma cousine est arrivée en avance au stade, car elle', B, 'était', 'passée par le raccourci du parc.', '« Passer par » sans complément direct prend être : elle était passée. Elle est passée par le parc avant d\'arriver.'),
    Q('c9-spo-407', 4, T, 'Lorsque les supporters sont arrivés, l\'équipe de basket', B, 'était', 'déjà entrée dans le gymnase.', '« L\'équipe » est un seul groupe : elle, au singulier. « Entrer » prend être, donc elle était entrée, avant les supporters.'),
    Q('c9-spo-408', 4, T, 'Tu souriais sur le podium, toi qui', B, 'avais', 'tant progressé pendant la saison.', 'Après « toi qui », le verbe se conjugue avec « tu » : tu avais. Les progrès ont eu lieu avant le podium : plus-que-parfait.'),
    Q('c9-spo-409', 4, T, 'Quand le moniteur est arrivé, vous vous', B, 'étiez', 'déjà équipés de vos skis.', '« S\'équiper » est un verbe en « se » : il prend être. « Déjà » montre l\'action faite avant l\'arrivée du moniteur : vous vous étiez.'),
    Q('c9-spo-410', 4, T, 'Quand le tournoi a commencé, les judokas', B, 'avaient', 'monté les tapis au premier étage du gymnase.', '« Monter » suivi d\'un complément direct (les tapis) prend avoir : ils avaient monté. Sans complément, on dirait « ils étaient montés ».')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes courants
    J('c10-spo-101', 1, T, 'Il faut que tu', 'être', 'sois', 'à l\'heure pour l\'entraînement de judo.', 'Après « il faut que », on emploie le subjonctif. « Être » est irrégulier : que je sois, que tu sois.', ['es', 'soit', 'seras']),
    J('c10-spo-102', 1, T, 'Le coach veut que nous', 'faire', 'fassions', 'dix pompes avant le match.', 'Après « veut que », c\'est le subjonctif. « Faire » devient « fass- », et avec « nous », -ions : que nous fassions.', ['faisons', 'ferons', 'fassiez']),
    J('c10-spo-103', 1, T, 'Pour que l\'équipe', 'pouvoir', 'puisse', 'jouer dimanche, il faut onze joueurs.', 'Après « pour que », on met le subjonctif. « Pouvoir » devient « puiss- » : qu\'elle puisse, avec -e.', ['peut', 'pourra', 'puisses']),
    J('c10-spo-104', 1, T, 'Il faut que j\'', 'aller', 'aille', 'chercher mon vélo chez le réparateur.', 'Après « il faut que », c\'est le subjonctif. « Aller » est irrégulier : que j\'aille, avec -e (« aie » vient d\'avoir).', ['allais', 'aie', 'ailles']),
    J('c10-spo-105', 1, T, 'Je veux que vous', 'prendre', 'preniez', 'vos gourdes pour la balade à vélo.', 'Après « je veux que », on emploie le subjonctif. Avec « vous », la terminaison est -iez : que vous preniez.', ['prenez', 'prendrez', 'prennent']),
    J('c10-spo-106', 1, T, 'Il faut que les nageurs', 'avoir', 'aient', 'un bonnet pour entrer dans le bassin.', 'Après « il faut que », c\'est le subjonctif. « Avoir » est irrégulier : qu\'ils aient, avec -ent.', ['ont', 'aie', 'auront']),
    J('c10-spo-107', 1, T, 'Maman souhaite que je', 'savoir', 'sache', 'nager avant les vacances d\'été.', 'Après « souhaite que », on emploie le subjonctif. « Savoir » devient « sach- » : que je sache, avec -e.', ['sais', 'saurai', 'sachent']),
    J('c10-spo-108', 1, T, 'Il faut que tu', 'venir', 'viennes', 'voir notre match de basket samedi.', 'Après « il faut que », c\'est le subjonctif. « Venir » fait « vienn- » : que tu viennes, avec -es.', ['viens', 'viendras', 'vienne']),
    J('c10-spo-109', 1, T, 'L\'entraîneuse veut que nous', 'grimper', 'grimpions', 'la voie jaune sans aide.', 'Après « veut que », on emploie le subjonctif. Avec « nous », la terminaison est -ions : que nous grimpions.', ['grimpons', 'grimperons', 'grimpiez']),
    J('c10-spo-110', 1, T, 'Il faut que le skieur', 'mettre', 'mette', 'son casque avant de descendre.', 'Après « il faut que », c\'est le subjonctif. « Mettre » garde ses deux t : qu\'il mette, avec -e.', ['met', 'mettra', 'mettent']),

    // Palier 2 : saisie, verbes courants
    J('c10-spo-201', 2, T, 'Il faut que je', 'finir', 'finisse', 'ma série de pompes avant la pause.', 'Après « il faut que », on emploie le subjonctif. « Finir » prend -iss- : que je finisse, avec -e.'),
    J('c10-spo-202', 2, T, 'Le maître d\'armes veut que tu', 'savoir', 'saches', 'manier l\'épée comme Cyrano.', 'Après « veut que », c\'est le subjonctif. « Savoir » devient « sach- » : que tu saches, avec -es.'),
    J('c10-spo-203', 2, T, 'Pour que les spectateurs', 'pouvoir', 'puissent', 'bien voir le match, on a installé des gradins.', 'Après « pour que », on met le subjonctif. « Pouvoir » devient « puiss- » : qu\'ils puissent, avec -ent.'),
    J('c10-spo-204', 2, T, 'Il faut que l\'équipe', 'être', 'soit', 'au complet pour le tournoi de basket.', 'Après « il faut que », c\'est le subjonctif. « Être » est irrégulier : qu\'elle soit, avec un t.'),
    J('c10-spo-205', 2, T, 'Je veux que mon frère', 'venir', 'vienne', 'nager avec moi à la piscine.', 'Après « je veux que », on emploie le subjonctif. « Venir » fait « vienn- » : qu\'il vienne, avec -e.'),
    J('c10-spo-206', 2, T, 'Pour le cours de natation, il faut que tu', 'prendre', 'prennes', 'ton maillot et ta serviette.', 'Après « il faut que », c\'est le subjonctif. « Prendre » fait « prenn- » : que tu prennes, avec -es.'),
    J('c10-spo-207', 2, T, 'Le coach aimerait que les coureurs', 'faire', 'fassent', 'un tour de piste au petit trot.', 'Après « aimerait que », on emploie le subjonctif. « Faire » devient « fass- » : qu\'ils fassent, avec -ent.'),
    J('c10-spo-208', 2, T, 'Il faut que j\'', 'avoir', 'aie', 'mes chaussons d\'escalade pour grimper.', 'Après « il faut que », c\'est le subjonctif. « Avoir » est irrégulier : que j\'aie, avec -e.'),
    J('c10-spo-209', 2, T, 'Avant la course, il faut que tu', 'aller', 'ailles', 'gonfler les pneus de ton vélo.', 'Après « il faut que », on emploie le subjonctif. « Aller » est irrégulier : que tu ailles, avec -es.'),
    J('c10-spo-210', 2, T, 'Ma mère veut que ma sœur', 'choisir', 'choisisse', 'un sport qui lui plaît.', 'Après « veut que », c\'est le subjonctif. « Choisir » prend -iss- comme « finir » : qu\'elle choisisse.'),

    // Palier 3 : saisie, autres déclencheurs et verbes variés
    J('c10-spo-301', 3, T, 'Il est important que vous', 'boire', 'buviez', 'de l\'eau pendant le match.', 'Après « il est important que », on emploie le subjonctif. « Boire » fait « buv- » avec « vous », puis -iez : que vous buviez.'),
    J('c10-spo-302', 3, T, 'Pour que le ballon', 'rebondir', 'rebondisse', 'bien, il faut le gonfler.', 'Après « pour que », c\'est le subjonctif. « Rebondir » se conjugue comme « finir » : qu\'il rebondisse.'),
    J('c10-spo-303', 3, T, 'Il est juste que les vainqueurs du tournoi', 'recevoir', 'reçoivent', 'une médaille.', 'Après « il est juste que », on emploie le subjonctif. « Recevoir » fait « reçoiv- » avec « ils », avec une cédille : qu\'ils reçoivent.'),
    J('c10-spo-304', 3, T, 'Il faut que les cyclistes', 'savoir', 'sachent', 'réparer une crevaison.', 'Après « il faut que », c\'est le subjonctif. « Savoir » devient « sach- » : qu\'ils sachent, avec -ent.'),
    J('c10-spo-305', 3, T, 'Je voudrais que tu', 'faire', 'fasses', 'partie de notre équipe de football.', 'Après « je voudrais que », on emploie le subjonctif. « Faire » devient « fass- » : que tu fasses, avec -es.'),
    J('c10-spo-306', 3, T, 'Il faut que vous', 'tenir', 'teniez', 'la corde à deux mains pendant l\'escalade.', 'Après « il faut que », c\'est le subjonctif. Avec « vous », le radical est « ten- », puis -iez : que vous teniez.'),
    J('c10-spo-307', 3, T, 'Il est temps que les skieurs', 'revenir', 'reviennent', 'au chalet pour le goûter.', 'Après « il est temps que », on emploie le subjonctif. « Revenir » fait « revienn- » : qu\'ils reviennent.'),
    J('c10-spo-308', 3, T, 'Le maître-nageur veut que nous', 'nager', 'nagions', 'le long de la ligne d\'eau.', 'Après « veut que », c\'est le subjonctif. Avec « nous », -ions, sans e après le g : que nous nagions.'),
    J('c10-spo-309', 3, T, 'Il faut que l\'arbitre', 'connaître', 'connaisse', 'les règles du basket par cœur.', 'Après « il faut que », on emploie le subjonctif. « Connaître » fait « connaiss- » : qu\'il connaisse, avec -e.'),
    J('c10-spo-310', 3, T, 'Mes parents veulent que j\'', 'apprendre', 'apprenne', 'le ski de fond cet hiver.', 'Après « veulent que », c\'est le subjonctif. « Apprendre » fait « apprenn- » : que j\'apprenne, avec -e.'),

    // Palier 4 : saisie, « nous » et « vous », « bien que », « avant que »
    J('c10-spo-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'prêts avant le coup d\'envoi.', 'Après « il faut que », on emploie le subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i.'),
    J('c10-spo-402', 4, T, 'Bien que vous', 'avoir', 'ayez', 'couru longtemps, vous gardez le sourire.', 'Après « bien que », c\'est toujours le subjonctif. « Avoir » avec « vous » : que vous ayez, avec un y et sans i.'),
    J('c10-spo-403', 4, T, 'Avant que nous', 'aller', 'allions', 'à la piscine, papa vérifie nos sacs.', 'Après « avant que », on emploie le subjonctif. « Aller » avec « nous » : que nous allions, avec -ions.'),
    J('c10-spo-404', 4, T, 'L\'entraîneuse veut que vous', 'faire', 'fassiez', 'des étirements après la course.', 'Après « veut que », c\'est le subjonctif. « Faire » devient « fass- », et avec « vous », -iez : que vous fassiez.'),
    J('c10-spo-405', 4, T, 'Bien qu\'il', 'pleuvoir', 'pleuve', 'un peu, le match de football continue.', 'Après « bien que », on met le subjonctif. « Pleuvoir » fait « pleuv- » : qu\'il pleuve, avec -e.'),
    J('c10-spo-406', 4, T, 'Pour que vous', 'croire', 'croyiez', 'en vos chances, le coach vous rappelle vos progrès.', 'Après « pour que », c\'est le subjonctif. Avec « vous », on garde le y de « croy- » et on ajoute -iez : que vous croyiez, avec y puis i.'),
    J('c10-spo-407', 4, T, 'Il faut que nous', 'savoir', 'sachions', 'nager cinquante mètres pour le stage de voile.', 'Après « il faut que », on emploie le subjonctif. « Savoir » devient « sach- », et avec « nous », -ions : sachions.'),
    J('c10-spo-408', 4, T, 'Bien que nous', 'avoir', 'ayons', 'peu de temps, nous nous entraînons chaque soir.', 'Après « bien que », c\'est le subjonctif. « Avoir » avec « nous » : que nous ayons, avec un y et sans i.'),
    J('c10-spo-409', 4, T, 'Le capitaine attend que vous', 'venir', 'veniez', 'sur le terrain pour la photo d\'équipe.', 'Après « attend que », on emploie le subjonctif. Avec « vous », le radical est « ven- », puis -iez : que vous veniez.'),
    J('c10-spo-410', 4, T, 'Avant que nous', 'prendre', 'prenions', 'le départ, l\'arbitre vérifie nos dossards.', 'Après « avant que », c\'est le subjonctif. Avec « nous », le radical est « pren- », puis -ions : que nous prenions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent ou adjectif
    A('c11-spo-101', 1, T, 'Les cyclistes discutent en', 'pédaler', 'pédalant', 'sur la piste cyclable.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais, même avec un sujet au pluriel : en pédalant.', ['pédalants', 'pédalent', 'pédalé']),
    A('c11-spo-102', 1, T, 'Hier soir, nous avons regardé un match', 'passionner', 'passionnant', 'à la télévision.', '« Passionnant » décrit une qualité du match : c\'est un adjectif. Il s\'accorde avec « un match », masculin singulier.', ['passionnants', 'passionnante', 'passionner']),
    A('c11-spo-103', 1, T, 'Les skieuses descendent la pente en', 'chanter', 'chantant', 'des chansons de montagne.', 'Après « en », c\'est un gérondif : le participe présent est invariable, même avec « les skieuses » : en chantant.', ['chantantes', 'chantants', 'chantent']),
    A('c11-spo-104', 1, T, 'La course en sac de la fête du club était vraiment', 'amuser', 'amusante', '!', '« Amusante » dit comment était la course : c\'est un adjectif. Il s\'accorde avec « la course », féminin singulier : -ante.', ['amusant', 'amusantes', 'amusait']),
    A('c11-spo-105', 1, T, 'Les joueurs entrent sur le terrain en', 'sourire', 'souriant', 'aux supporters.', 'Après « en », c\'est un gérondif : le participe présent reste invariable, même au pluriel : en souriant.', ['souriants', 'sourient', 'souri']),
    A('c11-spo-106', 1, T, 'Le judo est un sport', 'exiger', 'exigeant', 'qui demande beaucoup de patience.', '« Exigeant » décrit le sport : adjectif masculin singulier. On garde le e après le g pour le son [ʒ] : exigeant.', ['exigeants', 'exigeante', 'exigant']),
    A('c11-spo-107', 1, T, 'Les grimpeurs,', 'tenir', 'tenant', 'fermement la corde, montent lentement.', '« Tenant » est suivi d\'un complément (la corde) : c\'est un participe présent, il ne s\'accorde pas avec « les grimpeurs ».', ['tenants', 'tenantes', 'tiennent']),
    A('c11-spo-108', 1, T, 'Les supporters ont poussé des cris', 'encourager', 'encourageants', 'pour les coureurs.', '« Encourageants » décrit une qualité des cris : c\'est un adjectif. Il s\'accorde avec « des cris », masculin pluriel.', ['encourageant', 'encourageantes', 'encourageaient']),
    A('c11-spo-109', 1, T, 'En', 'arriver', 'arrivant', 'au gymnase, je salue toujours mon entraîneur.', 'Après « en », c\'est un gérondif : le participe présent se termine par -ant et ne change jamais : en arrivant.', ['arrivants', 'arrivée', 'arrive']),
    A('c11-spo-110', 1, T, 'Ces deux équipes de football ont des maillots', 'briller', 'brillants', 'et colorés.', '« Brillants » décrit les maillots, comme « colorés » : c\'est un adjectif, accordé au masculin pluriel avec un s.', ['brillant', 'brillantes', 'brillent']),

    // Palier 2 : saisie
    A('c11-spo-201', 2, T, 'Ma sœur s\'échauffe en', 'sauter', 'sautant', 'à la corde.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en sautant.'),
    A('c11-spo-202', 2, T, 'Le public a assisté à une finale de natation', 'étonner', 'étonnante', 'cet après-midi.', '« Étonnante » décrit la finale : c\'est un adjectif. Il s\'accorde avec « une finale », féminin singulier : -ante.'),
    A('c11-spo-203', 2, T, 'En', 'courir', 'courant', 'chaque matin, tu deviens plus endurant.', 'Après « en », c\'est un gérondif : le participe présent ne change pas et se termine par -ant : en courant.'),
    A('c11-spo-204', 2, T, 'Les skieurs,', 'glisser', 'glissant', 'sur la neige fraîche, rejoignent le chalet.', '« Glissant » est suivi d\'un complément (sur la neige) : participe présent, invariable même avec « les skieurs ».'),
    A('c11-spo-205', 2, T, 'Les matchs de basket de cette saison sont très', 'intéresser', 'intéressants', '.', '« Intéressants » décrit une qualité des matchs : c\'est un adjectif, accordé au masculin pluriel avec un s.'),
    A('c11-spo-206', 2, T, 'Le capitaine encourage son équipe en', 'crier', 'criant', 'son nom.', 'Après « en », c\'est un gérondif : le participe présent est invariable. On garde le i du radical : en criant.'),
    A('c11-spo-207', 2, T, 'L\'arbitre a pris une décision', 'surprendre', 'surprenante', 'en fin de match.', '« Surprenante » décrit la décision : c\'est un adjectif. Il s\'accorde avec « une décision », féminin singulier : -ante.'),
    A('c11-spo-208', 2, T, 'Les nageuses,', 'plonger', 'plongeant', 'ensemble, font une très belle figure.', '« Plongeant » montre une action des nageuses : participe présent, invariable. On garde le e après le g : plongeant.'),
    A('c11-spo-209', 2, T, 'Nous avons eu des entraînements', 'motiver', 'motivants', 'toute la saison.', '« Motivants » décrit une qualité des entraînements : c\'est un adjectif, accordé au masculin pluriel avec un s.'),
    A('c11-spo-210', 2, T, 'Le judoka salue son adversaire en', 'incliner', 'inclinant', 'la tête.', 'Après « en », c\'est un gérondif : le participe présent ne change jamais et se termine par -ant : en inclinant.'),

    // Palier 3 : saisie, participe avec complément ou adjectif
    A('c11-spo-301', 3, T, 'Les joueuses', 'porter', 'portant', 'un brassard sont les capitaines.', '« Portant » est suivi d\'un complément (un brassard) : c\'est un participe présent, invariable malgré « les joueuses ».'),
    A('c11-spo-302', 3, T, 'Les supporters', 'chanter', 'chantant', 'l\'hymne du club remplissent les tribunes.', '« Chantant » a un complément (l\'hymne du club) : c\'est un participe présent, il ne s\'accorde pas.'),
    A('c11-spo-303', 3, T, 'Au stage de ski, nous avons des moniteurs très', 'rassurer', 'rassurants', 'avec les débutants.', 'Après « très », le mot décrit une qualité des moniteurs : c\'est un adjectif, accordé au masculin pluriel : rassurants.'),
    A('c11-spo-304', 3, T, 'Les vélos', 'rouler', 'roulant', 'sur la piste mouillée doivent ralentir.', '« Roulant » est suivi d\'un complément (sur la piste) : c\'est un participe présent, invariable malgré « les vélos ».'),
    A('c11-spo-305', 3, T, 'Après la victoire, les joueuses étaient', 'rayonner', 'rayonnantes', 'de joie.', 'Après « étaient », le mot décrit l\'état des joueuses : c\'est un adjectif, accordé au féminin pluriel : rayonnantes.'),
    A('c11-spo-306', 3, T, 'Les enfants,', 'obéir', 'obéissant', 'à leur moniteur, descendent la piste verte.', '« Obéissant à leur moniteur » montre une action, avec un complément : participe présent, invariable.'),
    A('c11-spo-307', 3, T, 'Les élèves', 'grimper', 'grimpant', 'pour la première fois portent un casque rouge.', '« Grimpant » montre une action, suivie de « pour la première fois » : c\'est un participe présent, invariable.'),
    A('c11-spo-308', 3, T, 'Le parcours de cross comportait des montées', 'impressionner', 'impressionnantes', 'pour les débutants.', '« Impressionnantes » décrit les montées : c\'est un adjectif, accordé avec « des montées », féminin pluriel.'),
    A('c11-spo-309', 3, T, 'Les gardiens,', 'bondir', 'bondissant', 'vers le ballon, protègent leur but.', '« Bondissant vers le ballon » montre une action, avec un complément : c\'est un participe présent, il reste invariable.'),
    A('c11-spo-310', 3, T, 'L\'équipe de basket a joué une partie', 'éblouir', 'éblouissante', 'devant ses supporters.', '« Éblouissante » décrit la partie : c\'est un adjectif. Il s\'accorde avec « une partie », féminin singulier : -ante.'),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-spo-401', 4, T, 'Cette longue course en montagne était très', 'fatiguer', 'fatigante', 'pour les jambes.', 'Après « très », c\'est un adjectif qui décrit la course : il perd le u et s\'accorde au féminin : fatigante.'),
    A('c11-spo-402', 4, T, 'Le coureur avançait vite, se', 'fatiguer', 'fatiguant', 'peu grâce à son entraînement.', '« Se fatiguant » montre une action : c\'est un participe présent, qui garde le u du verbe et reste invariable.'),
    A('c11-spo-403', 4, T, 'Le jour', 'précéder', 'précédant', 'la finale, les joueurs se sont reposés.', '« Précédant » a un complément (la finale) : c\'est un participe présent, invariable, qui s\'écrit avec -ant.'),
    A('c11-spo-404', 4, T, 'La nageuse a battu son record de la saison', 'précéder', 'précédente', 'en crawl.', '« Précédente » décrit la saison : c\'est un adjectif. Il s\'écrit avec -ent et s\'accorde au féminin : précédente.'),
    A('c11-spo-405', 4, T, 'L\'entraîneur a donné des arguments', 'convaincre', 'convaincants', 'pour partir en stage.', '« Convaincants » décrit les arguments : c\'est un adjectif, écrit avec c (et non qu) et accordé au masculin pluriel.'),
    A('c11-spo-406', 4, T, 'En', 'convaincre', 'convainquant', 'ses amis, Théo a formé une équipe de basket.', 'Après « en », c\'est un gérondif : le participe présent garde le qu du verbe (ils convainquent) : convainquant.'),
    A('c11-spo-407', 4, T, 'Au gymnase, nous avons deux vestiaires', 'communiquer', 'communicants', 'par une petite porte.', '« Communicants » décrit les vestiaires reliés : c\'est un adjectif, écrit avec c (et non qu), accordé au pluriel.'),
    A('c11-spo-408', 4, T, 'Les joueurs,', 'communiquer', 'communiquant', 'par des gestes, organisent leur défense.', '« Communiquant par des gestes » montre une action : participe présent, invariable, qui garde le qu du verbe.'),
    A('c11-spo-409', 4, T, 'Les nageuses,', 'exceller', 'excellant', 'en crawl, ont gagné le relais.', '« Excellant en crawl » montre une action : c\'est un participe présent, invariable, écrit avec -ant (l\'adjectif est excellent).'),
    A('c11-spo-410', 4, T, 'Au club, nous pratiquons des sports très', 'différer', 'différents', 'selon les saisons.', 'Après « très », c\'est un adjectif qui décrit les sports : il s\'écrit avec -ent et s\'accorde au masculin pluriel.')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 : QCM, tous les temps
    P('c12-spo-101', 1, T, 'En ce moment, mes amis', 'regarder', 'regardent', 'la finale de basket à la télévision.', '« En ce moment » indique le présent. « Mes amis », c\'est « ils » : les verbes en -er se terminent par -ent.', ['regardaient', 'regarderont', 'regarde']),
    I('c12-spo-102', 1, T, 'Quand il était petit, mon père', 'jouer', 'jouait', 'au football tous les mercredis.', '« Quand il était petit » montre une habitude passée : c\'est l\'imparfait. Avec « il », la terminaison est -ait.', ['jouais', 'jouera', 'joue']),
    F('c12-spo-103', 1, T, 'L\'été prochain, nous', 'participer', 'participerons', 'à un tournoi de volley sur la plage.', '« L\'été prochain » indique le futur. On garde l\'infinitif et on ajoute -ons avec « nous » : participerons.', ['participerez', 'participerions', 'participeront']),
    E('c12-spo-104', 1, T, 'Le moniteur nous apprend à', 'skier', 'skier', 'sans bâtons.', 'Après la préposition « à », le verbe reste à l\'infinitif. Remplace par « vendre » : à vendre, donc -er.', ['skié', 'skiait', 'skiez']),
    C('c12-spo-105', 1, T, 'Hier, notre équipe a', 'battre', 'battu', 'son propre record au relais.', '« Hier » et l\'auxiliaire « a » : passé composé. Le participe de « battre » finit par -u, sans accord après avoir : battu.', ['battue', 'battut', 'battre']),
    D('c12-spo-106', 1, T, 'Si j\'avais des skis, je', 'descendre', 'descendrais', 'la piste bleue avec toi.', '« Si j\'avais » appelle le conditionnel. Avec « je », la terminaison est -rais : je descendrais.', ['descendrai', 'descends', 'descendrait']),
    O('c12-spo-107', 1, T, '', 'mettre', 'Mets', 'ton casque avant de monter sur ton vélo !', 'On parle à une personne (« ton casque ») : impératif avec « tu ». « Mettre » n\'est pas en -er, il garde son s : mets.', ['Met', 'Mettes', 'Mettons']),
    S('c12-spo-108', 1, T, 'Soudain, le gardien', 'sauter', 'sauta', 'et arrêta le penalty.', '« Soudain » et « arrêta » racontent une action brève : passé simple. Avec « il », un verbe en -er se termine par -a : sauta.', ['sautat', 'sautait', 'sauté']),
    R('c12-spo-109', 1, T, 'Quand la course a commencé, les coureurs', B, 'avaient', 'attaché leur dossard.', 'Les dossards ont été attachés avant le départ : plus-que-parfait. « Attacher » prend avoir, avec « ils » : avaient.', ['étaient', 'étais', 'avait']),
    U('c12-spo-110', 1, T, 'Il faut que tu', 'manger', 'manges', 'avant le match de tennis.', 'Après « il faut que », on emploie le subjonctif. Avec « tu », la terminaison est -es : que tu manges.', ['mangeras', 'mangeais', 'mange']),

    // Palier 2 : saisie
    N('c12-spo-201', 2, T, 'Les nageurs se réchauffent en', 'marcher', 'marchant', 'autour du bassin.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant : en marchant.'),
    P('c12-spo-202', 2, T, 'En ce moment, vous', 'faire', 'faites', 'de grands progrès au judo.', '« En ce moment » indique le présent. « Faire » est irrégulier avec « vous » : vous faites (et non « faisez »).'),
    I('c12-spo-203', 2, T, 'Autrefois, Hans Brinker et sa sœur', 'porter', 'portaient', 'des patins en bois.', '« Autrefois » indique une habitude passée : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.'),
    F('c12-spo-204', 2, T, 'Demain, quand tu auras ton vélo, tu', 'rouler', 'rouleras', 'jusqu\'au lac avec nous.', '« Demain » et « quand tu auras » indiquent le futur. On garde l\'infinitif et on ajoute -as : tu rouleras.'),
    C('c12-spo-205', 2, T, 'Ce matin, j\'ai', 'prendre', 'pris', 'le bus pour aller au stade.', 'Après « j\'ai », c\'est le participe passé. Au féminin on dit « prise » : on entend le s, donc pris.'),
    D('c12-spo-206', 2, T, 'Si nous avions une piscine, nous', 'nager', 'nagerions', 'tous les matins.', '« Si nous avions » appelle le conditionnel. On garde l\'infinitif et on ajoute -ions : nous nagerions.'),
    O('c12-spo-207', 2, T, '', 'finir', 'Finissons', 'ce dernier tour de piste, puis rentrons au vestiaire !', '« Rentrons » montre qu\'on parle à son groupe : impératif avec « nous ». « Finir » fait -issons : finissons.'),
    S('c12-spo-208', 2, T, 'Ce jour-là, les joueurs', 'entrer', 'entrèrent', 'sur le terrain et saluèrent le public.', '« Ce jour-là » et « saluèrent » racontent des actions terminées : passé simple. Avec « ils », un verbe en -er se termine par -èrent.'),
    E('c12-spo-209', 2, T, 'Ma cousine va', 'nager', 'nager', 'dans le grand bassin pour la première fois.', 'Après le verbe « aller », le second verbe reste à l\'infinitif. Remplace par « vendre » : elle va vendre, donc -er.'),
    U('c12-spo-210', 2, T, 'Il faut que vous', 'venir', 'veniez', 'à l\'entraînement de basket mardi.', 'Après « il faut que », c\'est le subjonctif. Avec « vous », le radical est « ven- », puis -iez : que vous veniez.'),

    // Palier 3 : saisie, phrases plus riches
    R('c12-spo-301', 3, T, 'Lorsque je suis arrivée au club, mes amies', B, 'étaient', 'déjà parties courir dans le parc.', 'Elles sont parties avant mon arrivée : plus-que-parfait. « Partir » prend être, et le participe s\'accorde : elles étaient.'),
    S('c12-spo-302', 3, T, 'Tout à coup, la coureuse', 'prendre', 'prit', 'la tête de la course et ne la lâcha plus.', '« Tout à coup » et « lâcha » : récit au passé simple. « Prendre » fait -it avec « elle » : elle prit.'),
    D('c12-spo-303', 3, T, 'À ta place, je', 'choisir', 'choisirais', 'l\'escalade plutôt que le tennis.', '« À ta place » donne un conseil : c\'est le conditionnel. Avec « je », la terminaison est -rais : je choisirais.'),
    F('c12-spo-304', 3, T, 'Quand vous serez grands, vous', 'pouvoir', 'pourrez', 'participer au marathon de la ville.', '« Quand vous serez grands » indique le futur. « Pouvoir » change de radical : vous pourrez, avec -ez.'),
    I('c12-spo-305', 3, T, 'À cette époque, nous', 'commencer', 'commencions', 'chaque séance de natation par des longueurs de dos.', '« À cette époque » indique une habitude passée : imparfait. Avec « nous », -ions, sans cédille devant le i.'),
    P('c12-spo-306', 3, T, 'En ce moment, les grimpeurs', 'atteindre', 'atteignent', 'le sommet de la falaise.', '« En ce moment » indique le présent. « Atteindre » fait « atteign- » au pluriel, et avec « ils », -ent.'),
    C('c12-spo-307', 3, T, 'Hier après-midi, les skieuses sont', 'descendre', 'descendues', 'jusqu\'au village.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : « les skieuses », féminin pluriel, donc -ues.'),
    N('c12-spo-308', 3, T, 'Nous avons fait une randonnée à vélo', 'épuiser', 'épuisante', 'mais magnifique.', '« Épuisante » décrit la randonnée, comme « magnifique » : c\'est un adjectif, accordé au féminin singulier.'),
    E('c12-spo-309', 3, T, 'Au basket, ton frère et toi', 'dribbler', 'dribblez', 'beaucoup mieux depuis la rentrée.', '« Ton frère et toi », c\'est « vous ». Avec « vous », au présent : -ez, dribblez.'),
    O('c12-spo-310', 3, T, '', 'être', 'Soyez', 'attentifs aux consignes du maître-nageur, les enfants, et gardez vos bonnets !', 'On parle aux enfants (« gardez vos bonnets ») : impératif avec « vous ». « Être » est irrégulier : sois, soyons, soyez.'),

    // Palier 4 : saisie, pièges
    U('c12-spo-401', 4, T, 'Bien que nous', 'être', 'soyons', 'fatigués, nous finirons la course.', 'Après « bien que », c\'est le subjonctif. « Être » avec « nous » : que nous soyons, avec un y et sans i.'),
    R('c12-spo-402', 4, T, 'Quand le gong a retenti, les judokas s\'', B, 'étaient', 'déjà salués au centre du tapis.', '« Se saluer » est un verbe en « se » : il prend être. Le salut précède le gong : ils s\'étaient salués.'),
    S('c12-spo-403', 4, T, 'Ce jour-là, le champion', 'venir', 'vint', 'saluer ses supporters, puis il repartit.', '« Ce jour-là » et « repartit » : récit au passé simple. « Venir » fait -int avec « il » : il vint.'),
    D('c12-spo-404', 4, T, 'Mon frère m\'avait promis qu\'il', 'courir', 'courrait', 'avec moi le lendemain matin.', 'Après « avait promis », le futur vu du passé se met au conditionnel. « Courir » prend deux r : il courrait (« il courait » est l\'imparfait).'),
    F('c12-spo-405', 4, T, 'Quand tu viendras au stade, je te', 'montrer', 'montrerai', 'ma nouvelle médaille, c\'est promis.', '« Quand tu viendras » et « c\'est promis » : futur certain. Avec « je », -rai sans s : je montrerai.'),
    O('c12-spo-406', 4, T, 'Ces compotes sont délicieuses après l\'effort :', 'goûter', 'goûtes', '-en une, Léo !', 'Devant « en », un verbe en -er prend un s pour la liaison : goûtes-en. Sans « en », on écrit « goûte ».'),
    N('c12-spo-407', 4, T, 'Pour nous motiver, le coach a trouvé un argument', 'convaincre', 'convaincant', '.', '« Convaincant » décrit l\'argument : c\'est un adjectif, écrit avec c (et non qu), au masculin singulier.'),
    I('c12-spo-408', 4, T, 'Chaque hiver, quand vous étiez enfants, vous', 'skier', 'skiiez', 'en famille dans le Jura.', '« Quand vous étiez enfants » : habitude passée, imparfait. Radical « ski- » + -iez : deux i dans skiiez.'),
    P('c12-spo-409', 4, T, 'En ce moment, l\'entraîneur', 'appeler', 'appelle', 'les joueurs un par un.', '« En ce moment » indique le présent. « Appeler » double le l devant un e muet : il appelle.'),
    C('c12-spo-410', 4, T, 'Hier, vous avez', 'peindre', 'peint', 'les lignes du nouveau terrain de basket.', '« Hier » et « avez » : passé composé. Au féminin on dit « peinte » : on entend le t, donc peint.')
  ]);
})();
