/** Thème mythes : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'mythes';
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

  LettresBank.add('conj-9', [
    // Palier 1 (QCM) : l'auxiliaire à l'imparfait
    Q('c9-myt-101', 1, T, 'Quand la conteuse arriva, nous', 'être ou avoir', 'avions', 'déjà installé les coussins pour écouter la légende de Thésée.', '« Arriva » est au passé et « déjà » montre une action plus ancienne : plus-que-parfait. « Installer » prend avoir : nous avions.', ['étions', 'étais', 'avaient']),
    Q('c9-myt-102', 1, T, 'Lina était ravie : la veille, elle', 'être ou avoir', 'était', 'allée voir les statues grecques au musée.', '« La veille » place l\'action avant « était ravie » : plus-que-parfait. « Aller » prend être : elle était allée, avec -e.', ['avait', 'avais', 'étaient']),
    Q('c9-myt-103', 1, T, 'Ce soir-là, Tom connaissait bien Ulysse : il', 'être ou avoir', 'avait', 'lu toute l\'Odyssée l\'après-midi.', 'La lecture a eu lieu avant « connaissait », dans le passé : plus-que-parfait. « Lire » prend avoir ; avec « il » : avait.', ['était', 'étais', 'avais']),
    Q('c9-myt-104', 1, T, 'Quand nous sommes entrés dans la salle, la maîtresse', 'être ou avoir', 'avait', 'déjà affiché une carte du mont Olympe.', '« Déjà » montre une action finie avant « nous sommes entrés » : plus-que-parfait. « Afficher » prend avoir : elle avait.', ['était', 'étais', 'avaient']),
    Q('c9-myt-105', 1, T, 'Mes cousins étaient en avance : ils', 'être ou avoir', 'étaient', 'arrivés au théâtre bien avant le spectacle sur Hercule.', 'Ils sont arrivés avant le moment raconté : plus-que-parfait. « Arriver » prend être : ils étaient arrivés, avec -s.', ['avaient', 'avais', 'était']),
    Q('c9-myt-106', 1, T, 'Quand Zoé ouvrit son cadeau, j\'', 'être ou avoir', 'avais', 'choisi pour elle un livre sur les dieux égyptiens.', 'Le choix a eu lieu avant « ouvrit » : plus-que-parfait. « Choisir » prend avoir ; avec « je », l\'imparfait finit par -ais.', ['étais', 'était', 'avait']),
    Q('c9-myt-107', 1, T, 'Vous étiez prêts pour l\'exposé, car la veille, vous', 'être ou avoir', 'aviez', 'révisé la légende d\'Isis.', '« La veille » place l\'action avant « étiez prêts » : plus-que-parfait. « Réviser » prend avoir ; avec « vous » : aviez.', ['étiez', 'étais', 'avions']),
    Q('c9-myt-108', 1, T, 'Quand le rideau se leva, les élèves', 'être ou avoir', 'étaient', 'déjà montés sur la scène pour jouer les Muses.', '« Déjà » montre une action finie avant « se leva » : plus-que-parfait. « Monter » sans complément prend être : ils étaient montés.', ['avaient', 'avais', 'était']),
    Q('c9-myt-109', 1, T, 'Au musée, Malo reconnut vite Anubis : il', 'être ou avoir', 'avait', 'déjà vu sa tête de chacal.', '« Déjà » montre une action plus ancienne que « reconnut » : plus-que-parfait. « Voir » prend avoir ; avec « il » : avait.', ['était', 'étais', 'avaient']),
    Q('c9-myt-110', 1, T, 'Ce printemps-là, les champs refleurissaient : Perséphone', 'être ou avoir', 'était', 'revenue auprès de sa mère Déméter.', 'Le retour a eu lieu avant « refleurissaient » : plus-que-parfait. « Revenir » prend être : elle était revenue, avec -e.', ['avait', 'avais', 'étaient']),
    // Palier 2 (saisie)
    Q('c9-myt-201', 2, T, 'Le jour du spectacle, nous savions nos rôles : nous', 'être ou avoir', 'avions', 'répété la scène des Argonautes.', 'Les répétitions ont eu lieu avant « savions » : plus-que-parfait. « Répéter » prend avoir ; avec « nous » : avions.'),
    Q('c9-myt-202', 2, T, 'Quand Papa rentra, Inès', 'être ou avoir', 'avait', 'peint un grand soleil pour le dieu Râ.', 'Le dessin était fini avant « rentra » : plus-que-parfait. « Peindre » prend avoir ; avec « Inès » (elle) : avait.'),
    Q('c9-myt-203', 2, T, 'Ce matin-là, Léa était émerveillée : la veille, elle', 'être ou avoir', 'était', 'partie visiter un temple grec en Sicile.', '« La veille » montre une action avant « était émerveillée ». « Partir » prend être : elle était partie, accordé au féminin.'),
    Q('c9-myt-204', 2, T, 'Quand la maîtresse entra, Sacha', 'être ou avoir', 'avait', 'déjà construit une maquette du mont Olympe.', '« Déjà » et « entra » montrent une action plus ancienne : plus-que-parfait. « Construire » prend avoir : il avait construit.'),
    Q('c9-myt-205', 2, T, 'Ce soir-là, mes sœurs étaient ravies : l\'après-midi, elles', 'être ou avoir', 'étaient', 'sorties au cinéma pour un film sur Athéna.', 'La sortie a eu lieu avant « étaient ravies ». « Sortir » sans complément prend être : elles étaient sorties, avec -es.'),
    Q('c9-myt-206', 2, T, 'Vous connaissiez les dieux nordiques, car l\'été précédent, vous', 'être ou avoir', 'aviez', 'écouté les récits de votre grand-père.', '« L\'été précédent » montre une action avant « connaissiez » : plus-que-parfait. Avec avoir et « vous », c\'est aviez.'),
    Q('c9-myt-207', 2, T, 'Quand je suis arrivé à la bibliothèque, Ana', 'être ou avoir', 'avait', 'déjà rendu le livre sur Thor.', '« Déjà » montre une action finie avant « je suis arrivé » : plus-que-parfait. « Rendre » prend avoir : Ana avait rendu.'),
    Q('c9-myt-208', 2, T, 'Le lendemain, Hugo apporta un masque d\'Horus : il', 'être ou avoir', 'avait', 'collé lui-même les plumes de faucon.', 'Le collage a eu lieu avant « apporta » : plus-que-parfait. « Coller » prend avoir ; avec « il », l\'imparfait fait avait.'),
    Q('c9-myt-209', 2, T, 'Quand les invités entrèrent, les enfants', 'être ou avoir', 'étaient', 'descendus au jardin pour jouer aux Argonautes.', '« Entrèrent » vient après la descente : plus-que-parfait. « Descendre » sans complément prend être : ils étaient descendus.'),
    Q('c9-myt-210', 2, T, 'J\'étais content pendant l\'exposé, car la veille, j\'', 'être ou avoir', 'avais', 'fini mes dessins des dieux égyptiens.', '« La veille » place l\'action avant « j\'étais content ». « Finir » prend avoir ; avec « je », c\'est avais, en -ais.'),
    // Palier 3 (saisie) : récits des mythes
    Q('c9-myt-301', 3, T, 'Quand Ulysse retrouva enfin Pénélope, il', 'être ou avoir', 'était', 'resté loin d\'Ithaque pendant vingt ans.', 'Les vingt ans d\'absence précèdent « retrouva » : plus-que-parfait. « Rester » prend être : il était resté.'),
    Q('c9-myt-302', 3, T, 'Hermès était encore un bébé, mais il', 'être ou avoir', 'avait', 'déjà inventé la lyre avec une carapace de tortue.', '« Déjà » montre une action finie avant « était encore un bébé » : plus-que-parfait. « Inventer » prend avoir : il avait.'),
    Q('c9-myt-303', 3, T, 'Quand l\'Argo rentra au port d\'Iolcos, Jason', 'être ou avoir', 'avait', 'conquis la Toison d\'or.', 'La conquête a eu lieu avant « rentra » : plus-que-parfait. « Conquérir » prend avoir ; avec « Jason » (il) : avait.'),
    Q('c9-myt-304', 3, T, 'Les habitants d\'Athènes choisirent Athéna, car elle', 'être ou avoir', 'avait', 'offert à leur ville le premier olivier.', 'Le cadeau a eu lieu avant « choisirent » : plus-que-parfait. « Offrir » prend avoir ; avec « elle », c\'est avait.'),
    Q('c9-myt-305', 3, T, 'Quand les dieux reçurent leurs cadeaux, les nains', 'être ou avoir', 'avaient', 'forgé le marteau de Thor dans leur atelier.', 'Les nains ont forgé avant « reçurent » : plus-que-parfait. « Forger » prend avoir ; avec « ils », c\'est avaient.'),
    Q('c9-myt-306', 3, T, 'Nous étions fiers : la semaine précédente, nous', 'être ou avoir', 'avions', 'mis trois jours à peindre le char d\'Hélios.', '« La semaine précédente » montre une action avant « étions fiers ». « Mettre » prend avoir ; avec « nous » : avions.'),
    Q('c9-myt-307', 3, T, 'Quand ses amis la félicitèrent, Lou', 'être ou avoir', 'était', 'devenue la meilleure conteuse de légendes de l\'école.', 'Lou est devenue conteuse avant « félicitèrent » : plus-que-parfait. « Devenir » prend être : elle était devenue.'),
    Q('c9-myt-308', 3, T, 'Quand le public s\'installa, vous', 'être ou avoir', 'étiez', 'arrivés depuis une heure pour répéter la danse des Muses.', 'Votre arrivée précède « s\'installa » : plus-que-parfait. « Arriver » prend être ; avec « vous », c\'est étiez.'),
    Q('c9-myt-309', 3, T, 'Quand la nuit tomba, le dieu Râ', 'être ou avoir', 'avait', 'traversé tout le ciel sur sa barque solaire.', 'La traversée était finie avant « tomba » : plus-que-parfait. « Traverser » prend avoir ; avec « il », c\'est avait.'),
    Q('c9-myt-310', 3, T, 'Quand les Muses commencèrent à chanter, Apollon', 'être ou avoir', 'avait', 'déjà accordé sa lyre.', '« Déjà » montre une action finie avant « commencèrent » : plus-que-parfait. « Accorder » prend avoir : il avait accordé.'),
    // Palier 4 (saisie) : accords avec être, sujets éloignés, nous et vous
    Q('c9-myt-401', 4, T, 'Quand Ulysse arriva, la princesse Nausicaa et ses amies', 'être ou avoir', 'étaient', 'descendues à la rivière laver le linge.', 'Le sujet est « Nausicaa et ses amies » (elles), avant « arriva ». « Descendre » prend être : elles étaient descendues.'),
    Q('c9-myt-402', 4, T, 'Quand je me réveillai, ma tante et ma mère', 'être ou avoir', 'étaient', 'parties au musée voir les vases grecs.', 'Le départ précède « me réveillai ». Le sujet « ma tante et ma mère » est pluriel : elles étaient parties, avec -es.'),
    Q('c9-myt-403', 4, T, 'Quand le guide nous rejoignit, nous', 'être ou avoir', 'étions', 'déjà entrés dans la salle des dieux égyptiens.', '« Déjà » montre une action avant « rejoignit ». « Entrer » prend être ; avec « nous », l\'imparfait fait étions.'),
    Q('c9-myt-404', 4, T, 'Quand le spectacle commença, vous, les filles, vous', 'être ou avoir', 'étiez', 'déjà montées sur scène avec vos couronnes de laurier.', '« Déjà » et « commença » : plus-que-parfait. « Monter » sans complément prend être ; avec « vous » : étiez montées.'),
    Q('c9-myt-405', 4, T, 'Après la pluie, quand le soleil revint, Iris', 'être ou avoir', 'avait', 'tracé un arc-en-ciel entre le ciel et la terre.','L\'arc-en-ciel était tracé avant « revint » : plus-que-parfait. « Tracer » prend avoir ; avec « Iris » (elle) : avait.'),
    Q('c9-myt-406', 4, T, 'Les Grecs racontaient que les Muses, filles de Zeus,', 'être ou avoir', 'avaient', 'appris le chant aux premiers poètes.', 'Après « racontaient que », l\'action plus ancienne se met au plus-que-parfait. Le sujet est « les Muses » : avaient.'),
    Q('c9-myt-407', 4, T, 'Quand nos parents vinrent nous chercher, nous', 'être ou avoir', 'avions', 'terminé la frise des douze travaux d\'Hercule.', 'La frise était finie avant « vinrent » : plus-que-parfait. « Terminer » prend avoir ; avec « nous » : avions.'),
    Q('c9-myt-408', 4, T, 'Quand ta classe reprit l\'histoire d\'Ulysse, tu', 'être ou avoir', 'étais', 'rentré de vacances avec un livre sur Ithaque.', 'Ton retour précède « reprit » : plus-que-parfait. « Rentrer » prend être ; avec « tu », l\'imparfait fait étais.'),
    Q('c9-myt-409', 4, T, 'Quand Bellérophon trouva Pégase près d\'une source, Athéna lui', 'être ou avoir', 'avait', 'donné une bride en or.', 'Le cadeau d\'Athéna précède « trouva » : plus-que-parfait. « Donner » prend avoir ; le sujet est « Athéna » : avait.'),
    Q('c9-myt-410', 4, T, 'Quand l\'orage éclata, ma cousine et moi, nous', 'être ou avoir', 'étions', 'déjà rentrées du musée des Vikings.', '« Déjà » montre une action avant « éclata ». « Rentrer » prend être ; le sujet est « nous » : étions rentrées.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 (QCM)
    J('c10-myt-101', 1, T, 'Pour bien jouer Athéna, il faut que tu', 'être', 'sois', 'calme et sage comme elle.', 'Après « il faut que », on met le subjonctif. « Être » est irrégulier : que tu sois, avec un s.', ['es', 'soit', 'seras']),
    J('c10-myt-102', 1, T, 'La maîtresse veut que nous', 'chanter', 'chantions', 'l\'hymne aux Muses à la fête de l\'école.', 'Après « veut que », c\'est le subjonctif. Avec « nous », la terminaison est -ions : que nous chantions.', ['chantons', 'chantiez', 'chanterons']),
    J('c10-myt-103', 1, T, 'Il faut que j\'', 'aller', 'aille', 'à la bibliothèque chercher un livre sur Thor.', 'Après « il faut que », c\'est le subjonctif. « Aller » change de radical : que j\'aille, terminé par -e.', ['alle', 'vais', 'aie']),
    J('c10-myt-104', 1, T, 'Mon père veut que je', 'faire', 'fasse', 'un dessin de Pégase pour son bureau.', 'Après « veut que », c\'est le subjonctif. « Faire » devient fass- : que je fasse, avec la terminaison -e.', ['fais', 'fasses', 'ferai']),
    J('c10-myt-105', 1, T, 'Le conteur parle fort pour que tous les enfants', 'pouvoir', 'puissent', 'entendre l\'histoire d\'Hercule.', '« Pour que » est suivi du subjonctif. « Pouvoir » devient puiss- ; avec « les enfants » (ils) : puissent.', ['peuvent', 'puisse', 'pouvaient']),
    J('c10-myt-106', 1, T, 'Il faut que vous', 'prendre', 'preniez', 'vos carnets pour noter les noms des dieux égyptiens.', 'Après « il faut que », c\'est le subjonctif. Avec « vous », la terminaison est -iez : que vous preniez.', ['prenez', 'prenions', 'prendrez']),
    J('c10-myt-107', 1, T, 'Le guide souhaite que tu', 'savoir', 'saches', 'reconnaître la chouette d\'Athéna sur les vases.', 'Après « souhaite que », on met le subjonctif. « Savoir » devient sach- : que tu saches, avec -es.', ['sais', 'sache', 'sauras']),
    J('c10-myt-108', 1, T, 'Dans la pièce, il faut que Lina', 'finir', 'finisse', 'son chant avant l\'entrée d\'Hermès.', 'Après « il faut que », c\'est le subjonctif. « Finir » prend -iss- puis -e : que Lina finisse.', ['finit', 'finira', 'finisses']),
    J('c10-myt-109', 1, T, 'Je veux que mes amis', 'venir', 'viennent', 'voir notre spectacle sur les dieux nordiques.', 'Après « je veux que », c\'est le subjonctif. Avec « mes amis » (ils), « venir » fait viennent.', ['viendront', 'venaient', 'vienne']),
    J('c10-myt-110', 1, T, 'Il faut que tu', 'montrer', 'montres', 'à Papi ton dessin du frêne Yggdrasil.', 'Après « il faut que », c\'est le subjonctif. Avec « tu », un verbe en -er prend -es : que tu montres.', ['montrais', 'montreras', 'montre']),
    // Palier 2 (saisie)
    J('c10-myt-201', 2, T, 'Avant la fête, il faut que nous', 'répéter', 'répétions', 'la danse d\'Apollon et des Muses.', '« Il faut que » appelle le subjonctif. Avec « nous », on ajoute -ions au radical : que nous répétions.'),
    J('c10-myt-202', 2, T, 'Ma sœur veut que je l\'', 'aider', 'aide', 'à coller les ailes de son casque d\'Hermès.', 'Après « veut que », c\'est le subjonctif. Avec « je », un verbe en -er prend -e : que je l\'aide.'),
    J('c10-myt-203', 2, T, 'Pour samedi, il faut qu\'il', 'avoir', 'ait', 'son costume de Thor avec le casque.', 'Après « il faut que », on met le subjonctif. « Avoir » est irrégulier : qu\'il ait, avec un t.'),
    J('c10-myt-204', 2, T, 'Nous lisons lentement pour que tu', 'comprendre', 'comprennes', 'chaque épisode de l\'Odyssée.', '« Pour que » est suivi du subjonctif. « Comprendre » double le n : que tu comprennes, avec -es.'),
    J('c10-myt-205', 2, T, 'La conteuse attend que les enfants', 'faire', 'fassent', 'silence pour commencer l\'histoire d\'Isis.', 'Après « attend que », c\'est le subjonctif. « Faire » devient fass- ; avec « ils », la fin est -ent.'),
    J('c10-myt-206', 2, T, 'Je veux que tu m\'', 'accompagner', 'accompagnes', 'au musée pour voir les statues de Bastet.', 'Après « je veux que », c\'est le subjonctif. Avec « tu », un verbe en -er prend -es : que tu m\'accompagnes.'),
    J('c10-myt-207', 2, T, 'Il faut que vous', 'finir', 'finissiez', 'vos maquettes du temple d\'Athéna avant midi.', 'Après « il faut que », c\'est le subjonctif. « Finir » prend -iss- ; avec « vous », -iez : que vous finissiez.'),
    J('c10-myt-208', 2, T, 'Papa veut que ma sœur', 'choisir', 'choisisse', 'un livre sur les dieux égyptiens.', 'Après « veut que », c\'est le subjonctif. « Choisir » prend -iss- puis -e : que ma sœur choisisse.'),
    J('c10-myt-209', 2, T, 'Il faut qu\'Inès', 'partir', 'parte', 'tôt pour voir le film sur Hercule.', 'Après « il faut que », on met le subjonctif. « Partir » avec « elle » fait qu\'elle parte, terminé par -e.'),
    J('c10-myt-210', 2, T, 'Je souhaite que mon frère', 'écrire', 'écrive', 'un poème sur le dieu Râ.', 'Après « je souhaite que », c\'est le subjonctif. « Écrire » prend un v : que mon frère écrive.'),
    // Palier 3 (saisie)
    J('c10-myt-301', 3, T, 'Le maître éteint la lumière pour que nous', 'voir', 'voyions', 'mieux la constellation de Pégase.', '« Pour que » appelle le subjonctif. Avec « nous », « voir » fait voyions, avec un y puis -ions.'),
    J('c10-myt-302', 3, T, 'Pour la récitation, il faut que je', 'retenir', 'retienne', 'les noms des neuf Muses.', 'Après « il faut que », c\'est le subjonctif. « Retenir » se conjugue comme « venir » : que je retienne.'),
    J('c10-myt-303', 3, T, 'Grand-mère aimerait que nous', 'visiter', 'visitions', 'ensemble le musée de l\'Acropole à Athènes.', 'Après « aimerait que », c\'est le subjonctif. Avec « nous », la terminaison est -ions : que nous visitions.'),
    J('c10-myt-304', 3, T, 'Quand tu joues Athéna, il faut que tu', 'tenir', 'tiennes', 'bien ton bouclier et ta lance.', 'Après « il faut que », c\'est le subjonctif. « Tenir » double le n : que tu tiennes, avec -es.'),
    J('c10-myt-305', 3, T, 'Il faut que les élèves', 'mettre', 'mettent', 'leurs couronnes de laurier avant d\'entrer en scène.', 'Après « il faut que », c\'est le subjonctif. Avec « les élèves » (ils), « mettre » fait mettent.'),
    J('c10-myt-306', 3, T, 'La maîtresse veut que vous', 'dire', 'disiez', 'le nom de chaque dieu nordique sur la frise.', 'Après « veut que », c\'est le subjonctif. Avec « vous », « dire » fait disiez (et non « dites »).'),
    J('c10-myt-307', 3, T, 'Il faut que Léo', 'prendre', 'prenne', 'le rôle d\'Hermès, car il court très vite.', 'Après « il faut que », c\'est le subjonctif. « Prendre » double le n : que Léo prenne, avec -e.'),
    J('c10-myt-308', 3, T, 'Mamie veut que nous', 'appeler', 'appelions', 'notre chaton Bastet, comme la déesse égyptienne.', 'Après « veut que », c\'est le subjonctif. Avec « nous », appeler garde un seul l : que nous appelions.'),
    J('c10-myt-309', 3, T, 'Dans la pièce, il faut que Thor', 'lancer', 'lance', 'son marteau pour faire gronder le tonnerre.', 'Après « il faut que », c\'est le subjonctif. Avec « Thor » (il), un verbe en -er prend -e : qu\'il lance.'),
    J('c10-myt-310', 3, T, 'Mon frère veut que je', 'lire', 'lise', 'avec lui la légende de Perséphone.', 'Après « veut que », c\'est le subjonctif. « Lire » prend un s : que je lise, terminé par -e.'),
    // Palier 4 (saisie) : nous et vous, « bien que », « avant que »
    J('c10-myt-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'prêts avant le lever du rideau.', 'Après « il faut que », c\'est le subjonctif. « Être » avec « nous » fait soyons, sans i après le y.'),
    J('c10-myt-402', 4, T, 'Bien que vous', 'avoir', 'ayez', 'déjà vu ce film sur Hercule, vous riez encore.', '« Bien que » est suivi du subjonctif. « Avoir » avec « vous » fait ayez, sans i après le y.'),
    J('c10-myt-403', 4, T, 'Avant que nous', 'partir', 'partions', 'au musée, la maîtresse montre la carte de l\'Égypte.', '« Avant que » est suivi du subjonctif. Avec « nous », la terminaison est -ions : que nous partions.'),
    J('c10-myt-404', 4, T, 'Il faut que vous', 'aller', 'alliez', 'voir le spectacle de marionnettes sur Ulysse.', 'Après « il faut que », c\'est le subjonctif. Avec « vous », « aller » fait alliez (et non « allez »).'),
    J('c10-myt-405', 4, T, 'Bien que nous', 'savoir', 'sachions', 'déjà la fin, nous adorons l\'histoire de Pénélope.', '« Bien que » appelle le subjonctif. « Savoir » devient sach- ; avec « nous », -ions : sachions.'),
    J('c10-myt-406', 4, T, 'Avant que vous', 'venir', 'veniez', 'chez nous, je range mes livres sur les dieux nordiques.', '« Avant que » est suivi du subjonctif. Avec « vous », « venir » fait veniez, avec -iez.'),
    J('c10-myt-407', 4, T, 'Il faut que nous', 'pouvoir', 'puissions', 'tous voir la scène où Pégase s\'envole.', 'Après « il faut que », c\'est le subjonctif. « Pouvoir » devient puiss- ; avec « nous » : puissions.'),
    J('c10-myt-408', 4, T, 'Bien que vous', 'connaître', 'connaissiez', 'déjà Hermès, ses sandales ailées vous étonnent encore.', '« Bien que » est suivi du subjonctif. Avec « vous », la terminaison est -iez : que vous connaissiez.'),
    J('c10-myt-409', 4, T, 'Avant que nous', 'commencer', 'commencions', 'la pièce, chacun vérifie son masque de dieu égyptien.', '« Avant que » appelle le subjonctif. Devant -ions, pas de cédille : que nous commencions.'),
    J('c10-myt-410', 4, T, 'Pour que vous', 'choisir', 'choisissiez', 'vos rôles, la maîtresse lit chaque mythe à voix haute.', '« Pour que » appelle le subjonctif. « Choisir » prend -iss- ; avec « vous », -iez : que vous choisissiez.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 (QCM)
    A('c11-myt-101', 1, T, 'En', 'écouter', 'écoutant', 'la conteuse, nous imaginons le palais de Zeus.', 'Après « en », c\'est un participe présent (gérondif) : il ne change jamais et finit par -ant.', ['écoutants', 'écoutante', 'écouté']),
    A('c11-myt-102', 1, T, 'Lina lit la légende d\'Isis en', 'sourire', 'souriant', 'à chaque page.', 'Après « en », c\'est le gérondif : un participe présent invariable, terminé par -ant.', ['souriante', 'souriants', 'sourire']),
    A('c11-myt-103', 1, T, 'Le maître nous raconte une histoire', 'passionner', 'passionnante', 'sur le voyage d\'Ulysse.', 'Le mot décrit une qualité de « une histoire » : c\'est un adjectif, accordé au féminin singulier, -ante.', ['passionnant', 'passionnants', 'passionnantes']),
    A('c11-myt-104', 1, T, 'Thor fait gronder le tonnerre en', 'frapper', 'frappant', 'avec son marteau.', 'Après « en », c\'est le gérondif : le participe présent est invariable et finit par -ant.', ['frappants', 'frappante', 'frappé']),
    A('c11-myt-105', 1, T, 'Les Muses chantaient de leurs voix', 'charmer', 'charmantes', 'sur le mont Hélicon.', 'Le mot décrit une qualité des « voix » : adjectif accordé au féminin pluriel, -antes.', ['charmant', 'charmante', 'charmants']),
    A('c11-myt-106', 1, T, 'Hermès traverse le ciel en', 'voler', 'volant', 'grâce à ses sandales ailées.', 'Après « en », c\'est le gérondif : un participe présent qui ne s\'accorde jamais, en -ant.', ['volants', 'volante', 'volé']),
    A('c11-myt-107', 1, T, 'Les spectateurs,', 'applaudir', 'applaudissant', 'les comédiens, réclament encore l\'histoire d\'Hercule.', 'Le mot est suivi d\'un complément, « les comédiens » : c\'est un participe présent, invariable.', ['applaudissants', 'applaudissantes', 'applaudi']),
    A('c11-myt-108', 1, T, 'La déesse Iris porte une écharpe', 'briller', 'brillante', 'aux couleurs de l\'arc-en-ciel.', 'Le mot décrit une qualité de « une écharpe » : c\'est un adjectif accordé au féminin singulier, -ante.', ['brillant', 'brillants', 'brillantes']),
    A('c11-myt-109', 1, T, 'Mon frère trouve très', 'amuser', 'amusantes', 'les aventures de Thor chez les géants.', '« Très » montre une qualité : c\'est un adjectif. Il s\'accorde avec « les aventures » : -antes.', ['amusant', 'amusants', 'amusante']),
    A('c11-myt-110', 1, T, 'Pénélope défaisait sa toile chaque nuit en', 'attendre', 'attendant', 'le retour d\'Ulysse.', 'Après « en », c\'est le gérondif : le participe présent ne change pas et finit par -ant.', ['attendants', 'attendante', 'attendu']),
    // Palier 2 (saisie)
    A('c11-myt-201', 2, T, 'Apollon joue de la lyre en', 'chanter', 'chantant', 'pour les dieux de l\'Olympe.', 'Après « en », c\'est le gérondif : un participe présent invariable, terminé par -ant.'),
    A('c11-myt-202', 2, T, 'Le dieu Râ traversait le ciel en', 'naviguer', 'naviguant', 'sur sa barque solaire.', 'Après « en », c\'est le gérondif : participe présent invariable. Il garde le u du verbe : naviguant.'),
    A('c11-myt-203', 2, T, 'Le conteur nous montre des images', 'étonner', 'étonnantes', 'du palais d\'Asgard.', 'Le mot décrit une qualité des « images » : c\'est un adjectif accordé au féminin pluriel, -antes.'),
    A('c11-myt-204', 2, T, 'Les marionnettistes,', 'tirer', 'tirant', 'sur les fils, font voler Pégase.', 'Le mot est suivi d\'un complément, « sur les fils », et montre une action : participe présent invariable.'),
    A('c11-myt-205', 2, T, 'Ma sœur a lu une légende', 'émouvoir', 'émouvante', 'sur le retour d\'Ulysse auprès de Pénélope.', 'Le mot décrit une qualité de « une légende » : c\'est un adjectif accordé au féminin singulier, -ante.'),
    A('c11-myt-206', 2, T, 'En', 'regarder', 'regardant', 'la fresque, Tom reconnaît Poséidon et son trident.', 'Après « en », c\'est le gérondif : le participe présent ne s\'accorde pas et finit par -ant.'),
    A('c11-myt-207', 2, T, 'Nous admirons les couleurs', 'éclater', 'éclatantes', 'du costume d\'Isis.', 'Le mot décrit une qualité des « couleurs » : c\'est un adjectif accordé au féminin pluriel, -antes.'),
    A('c11-myt-208', 2, T, 'La chouette d\'Athéna observe la ville en', 'tourner', 'tournant', 'la tête.', 'Après « en », c\'est le gérondif : le participe présent est invariable et se termine par -ant.'),
    A('c11-myt-209', 2, T, 'Les élèves,', 'connaître', 'connaissant', 'bien la légende, répondent à toutes les questions.', 'Le mot montre une action et a un complément, « la légende » : participe présent invariable.'),
    A('c11-myt-210', 2, T, 'Les histoires des dieux égyptiens sont vraiment', 'intéresser', 'intéressantes', 'pour notre exposé.', 'Après « sont vraiment », le mot décrit une qualité : adjectif accordé avec « les histoires », -antes.'),
    // Palier 3 (saisie)
    A('c11-myt-301', 3, T, 'Des nymphes', 'cueillir', 'cueillant', 'des fleurs chantent près de la source.', 'Le mot a un complément, « des fleurs » : c\'est un participe présent, invariable même au pluriel.'),
    A('c11-myt-302', 3, T, 'Mes cousines trouvent les récits nordiques', 'captiver', 'captivants', ', surtout ceux sur Thor.', 'Le mot décrit une qualité des « récits » : c\'est un adjectif accordé au masculin pluriel, -ants.'),
    A('c11-myt-303', 3, T, 'Les enfants,', 'découvrir', 'découvrant', 'la statue d\'Horus, poussent un cri d\'admiration.', 'Le mot a un complément, « la statue d\'Horus » : c\'est un participe présent, qui ne change pas.'),
    A('c11-myt-304', 3, T, 'Les Muses,', 'obéir', 'obéissant', 'à Apollon, chantent pour les dieux de l\'Olympe.', 'Le mot montre une action, avec le complément « à Apollon » : participe présent invariable.'),
    A('c11-myt-305', 3, T, 'Les aventures d\'Ulysse sont', 'palpiter', 'palpitantes', 'du début à la fin.', 'Après « sont », le mot décrit une qualité des aventures : adjectif accordé au féminin pluriel, -antes.'),
    A('c11-myt-306', 3, T, 'Hugo et Léa,', 'imiter', 'imitant', 'la voix de Zeus, font rire toute la classe.', 'Le mot a un complément, « la voix de Zeus » : c\'est un participe présent, invariable.'),
    A('c11-myt-307', 3, T, 'Nous écoutons une musique', 'apaiser', 'apaisante', 'pendant le récit sur la déesse Nout.', 'Le mot décrit une qualité de « une musique » : c\'est un adjectif accordé au féminin singulier, -ante.'),
    A('c11-myt-308', 3, T, 'Pégase s\'envole en', 'battre', 'battant', 'des ailes au-dessus de la mer.', 'Après « en », c\'est le gérondif : le participe présent est invariable et finit par -ant.'),
    A('c11-myt-309', 3, T, 'Dans le ciel d\'automne, nous trouvons les étoiles de Pégase très', 'briller', 'brillantes', '.', '« Très » montre une qualité : c\'est un adjectif, accordé avec « les étoiles » au féminin pluriel.'),
    A('c11-myt-310', 3, T, 'Les prêtres,', 'porter', 'portant', 'la barque du dieu Amon, avancent vers le temple.', 'Le mot a un complément, « la barque du dieu Amon » : participe présent invariable, en -ant.'),
    // Palier 4 (saisie) : les paires qui changent d'orthographe
    A('c11-myt-401', 4, T, 'La montée vers le sommet de l\'Olympe est une marche', 'fatiguer', 'fatigante', 'mais magnifique.', 'Le mot décrit une qualité de « une marche » : c\'est l\'adjectif, sans u : fatigante, au féminin.'),
    A('c11-myt-402', 4, T, 'Le jour', 'précéder', 'précédant', 'le spectacle, nous répétons la danse des Muses.', 'Le mot a un complément, « le spectacle » : c\'est le participe présent, en -ant : précédant.'),
    A('c11-myt-403', 4, T, 'Le chapitre', 'précéder', 'précédent', 'racontait le départ des Argonautes.', 'Le mot décrit le chapitre, sans complément : c\'est l\'adjectif, qui s\'écrit avec -ent : précédent.'),
    A('c11-myt-404', 4, T, 'Ton exposé sur Thor était très', 'convaincre', 'convaincant', 'et bien illustré.', '« Très » montre une qualité : c\'est l\'adjectif, qui garde le c : convaincant, au masculin.'),
    A('c11-myt-405', 4, T, 'Lou,', 'convaincre', 'convainquant', 'toute la classe, a fait choisir le mythe de Pégase.', 'Le mot a un complément, « toute la classe » : c\'est le participe présent, avec -qu- : convainquant.'),
    A('c11-myt-406', 4, T, 'Au musée, deux salles', 'communiquer', 'communicantes', 'présentent les dieux grecs et romains.', 'Le mot décrit les salles, reliées entre elles : c\'est l\'adjectif, avec un c et accordé : communicantes.'),
    A('c11-myt-407', 4, T, 'Hermès,', 'communiquer', 'communiquant', 'les messages de Zeus aux autres dieux, voyage sans cesse.', 'Le mot a un complément, « les messages » : c\'est le participe présent, avec -qu- : communiquant.'),
    A('c11-myt-408', 4, T, 'En', 'naviguer', 'naviguant', 'pendant des années, Ulysse découvrit de nombreuses îles.', 'Après « en », c\'est le gérondif : participe présent invariable, qui garde le u : naviguant.'),
    A('c11-myt-409', 4, T, 'Le grand sphinx de Gizeh a un visage', 'intriguer', 'intrigant', 'qui attire des visiteurs du monde entier.', 'Le mot décrit une qualité du visage : c\'est l\'adjectif, sans u : intrigant, au masculin singulier.'),
    A('c11-myt-410', 4, T, 'Apollon,', 'exceller', 'excellant', 'dans la musique, guidait le chœur des neuf Muses.', 'Le mot montre une action, avec « dans la musique » : participe présent en -ant, et non l\'adjectif « excellent ».')
  ]);

  LettresBank.add('conj-12', [
    // Palier 1 (QCM) : toutes les cartes
    P12('c12-myt-101', 1, T, 'En ce moment, au théâtre, nous', 'jouer', 'jouons', 'la rencontre d\'Ulysse et de Nausicaa.', '« En ce moment » montre le présent. Avec « nous », un verbe en -er prend -ons : nous jouons.', ['jouions', 'jouerons', 'jouez']),
    I12('c12-myt-102', 1, T, 'Autrefois, les Égyptiens', 'prier', 'priaient', 'le dieu Râ chaque matin au lever du soleil.', '« Autrefois » montre une habitude passée : c\'est l\'imparfait. Avec « les Égyptiens » (ils), la fin est -aient.', ['prient', 'prieront', 'priait']),
    F12('c12-myt-103', 1, T, 'L\'été prochain, quand nous serons en Grèce, nous', 'visiter', 'visiterons', 'le sanctuaire d\'Apollon à Delphes.', '« L\'été prochain » et « serons » annoncent le futur. Avec « nous », on ajoute -ons à l\'infinitif : visiterons.', ['visiterions', 'visitons', 'visiterez']),
    E12('c12-myt-104', 1, T, 'Demain, nous allons', 'dessiner', 'dessiner', 'le casque ailé d\'Hermès au tableau.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.', ['dessiné', 'dessinions', 'dessinez']),
    C12('c12-myt-105', 1, T, 'Hier, au musée, j\'ai', 'découvrir', 'découvert', 'une statue de la déesse Bastet.', '« Hier » et « j\'ai » forment le passé composé. Le participe de « découvrir » finit par -ert : découvert.', ['découvri', 'découverte', 'découvrais']),
    D12('c12-myt-106', 1, T, 'Si je rencontrais Pégase, je', 'monter', 'monterais', 'sur son dos pour survoler les nuages.', 'Après « si + imparfait », c\'est le conditionnel. Avec « je », la terminaison est -rais : je monterais.', ['monterai', 'monte', 'monterait']),
    O12('c12-myt-107', 1, T, '', 'regarder', 'Regardez', ', les enfants : voici la chouette d\'Athéna !', 'On parle à « les enfants », sans sujet : impératif avec « vous ». La terminaison est -ez : regardez.', ['Regardes', 'Regarder', 'Regardé']),
    S12('c12-myt-108', 1, T, 'Soudain, la déesse Iris', 'déployer', 'déploya', 'son arc-en-ciel au-dessus de la mer.', '« Soudain » annonce une action brève : passé simple. Verbe en -er avec « elle » : -a, sans t.', ['déployait', 'déployat', 'déploie']),
    J12('c12-myt-109', 1, T, 'Il faut que vous', 'être', 'soyez', 'calmes pendant la visite du temple égyptien.', 'Après « il faut que », c\'est le subjonctif. « Être » avec « vous » fait soyez, sans i.', ['êtes', 'soyiez', 'serez']),
    A12('c12-myt-110', 1, T, 'Thor traverse le ciel en', 'conduire', 'conduisant', 'son char tiré par deux boucs.', 'Après « en », c\'est le gérondif : un participe présent invariable, en -ant : conduisant.', ['conduisants', 'conduisante', 'conduit']),
    // Palier 2 (saisie)
    Q12('c12-myt-201', 2, T, 'Quand Ulysse arriva à Ithaque, Pénélope', 'être ou avoir', 'avait', 'longtemps tissé et défait sa toile.', 'Le tissage précède « arriva » : plus-que-parfait. « Tisser » prend avoir ; avec « elle » : avait.'),
    P12('c12-myt-202', 2, T, 'Regarde : sur ce vase, Athéna', 'tenir', 'tient', 'une branche d\'olivier dans sa main.', '« Regarde » montre ce qu\'on voit maintenant : présent. « Tenir » avec « elle » fait tient, avec un t.'),
    I12('c12-myt-203', 2, T, 'Quand j\'étais petit, je', 'croire', 'croyais', 'que Thor faisait vraiment gronder le tonnerre.', '« Quand j\'étais petit » montre un état passé qui durait : imparfait. Avec « je », -ais : croyais.'),
    F12('c12-myt-204', 2, T, 'Dans deux semaines, quand le spectacle commencera, tu', 'devenir', 'deviendras', 'la déesse Athéna pour une soirée.', '« Dans deux semaines » et « commencera » montrent le futur. « Devenir » fait deviendr- : tu deviendras.'),
    C12('c12-myt-205', 2, T, 'Samedi dernier, nous avons', 'lire', 'lu', 'ensemble le mythe de Perséphone et du printemps.', '« Samedi dernier » et « avons » forment le passé composé. Le participe de « lire » est lu, en -u.'),
    D12('c12-myt-206', 2, T, 'À ta place, je', 'choisir', 'choisirais', 'le rôle d\'Hermès, le messager rapide.', '« À ta place » montre une situation imaginée : conditionnel. Avec « je », c\'est -rais : je choisirais.'),
    O12('c12-myt-207', 2, T, '', 'prendre', 'Prends', 'ton bouclier, Léa, tu joues Athéna ce soir !', 'On donne un ordre à Léa : impératif avec « tu ». « Prendre » n\'est pas en -er, il garde son s.'),
    S12('c12-myt-208', 2, T, 'Ce jour-là, les Argonautes', 'partir', 'partirent', 'à bord de l\'Argo pour chercher la Toison d\'or.', '« Ce jour-là » annonce une action terminée : passé simple. « Partir » avec « ils » fait partirent.'),
    J12('c12-myt-209', 2, T, 'La conteuse veut que tu', 'venir', 'viennes', 'écouter la légende de la déesse Nout.', 'Après « veut que », c\'est le subjonctif. « Venir » avec « tu » fait viennes, avec deux n.'),
    A12('c12-myt-210', 2, T, 'Les enfants écoutent des légendes', 'surprendre', 'surprenantes', 'sur les dieux du Nord.', 'Le mot décrit une qualité des « légendes » : c\'est un adjectif accordé au féminin pluriel, -antes.'),
    // Palier 3 (saisie) : phrases plus riches
    E12('c12-myt-301', 3, T, 'Hier, Zoé a', 'colorier', 'colorié', 'le char d\'Hélios, puis elle a montré son dessin à la classe.', 'Après « a », auxiliaire avoir, il faut le participe passé. Remplace par « vendu » : c\'est -é, colorié.'),
    Q12('c12-myt-302', 3, T, 'Quand nous arrivâmes en classe, la maîtresse', 'être ou avoir', 'avait', 'déjà accroché les portraits des neuf Muses.', '« Déjà » montre une action finie avant « arrivâmes » : plus-que-parfait. « Accrocher » prend avoir : avait.'),
    P12('c12-myt-303', 3, T, 'En ce moment, les élèves de CM2', 'peindre', 'peignent', 'une grande fresque du dieu Râ sur sa barque.', '« En ce moment » montre le présent. « Peindre » au pluriel prend -gn- : ils peignent.'),
    I12('c12-myt-304', 3, T, 'Autrefois, les Égyptiens', 'adorer', 'adoraient', 'Bastet, la déesse à tête de chatte, dans la ville de Bubastis.', '« Autrefois » montre une habitude passée : imparfait. Avec « les Égyptiens » (ils), la fin est -aient.'),
    F12('c12-myt-305', 3, T, 'Quand tu auras fini ce livre, tu', 'savoir', 'sauras', 'comment le petit Hermès inventa la lyre.', '« Quand tu auras fini » montre le futur. « Savoir » change de radical : tu sauras, avec -as.'),
    C12('c12-myt-306', 3, T, 'Ce matin, mes deux cousines sont', 'venir', 'venues', 'au musée voir les statues des dieux grecs.', '« Ce matin » et « sont » : passé composé avec être. Le participe s\'accorde avec « mes cousines » : venues.'),
    D12('c12-myt-307', 3, T, 'Si nous pouvions voyager dans le temps, nous', 'aller', 'irions', 'voir les Jeux olympiques antiques, dédiés à Zeus.', 'Après « si + imparfait », c\'est le conditionnel. « Aller » fait ir- ; avec « nous », -ions : irions.'),
    O12('c12-myt-308', 3, T, '', 'finir', 'Finissez', 'vos masques de dieux égyptiens avant la récréation, les enfants.', 'On donne un ordre aux enfants : impératif avec « vous ». « Finir » prend -iss- puis -ez : finissez.'),
    S12('c12-myt-309', 3, T, 'Alors Apollon', 'prendre', 'prit', 'sa lyre et joua pour les dieux de l\'Olympe.', '« Joua » est au passé simple, ce verbe aussi. « Prendre » avec « il » fait prit, terminé par -it.'),
    J12('c12-myt-310', 3, T, 'Bien que nous', 'connaître', 'connaissions', 'déjà l\'histoire, nous relisons avec plaisir les aventures de Thor.', '« Bien que » est suivi du subjonctif. Avec « nous », la terminaison est -ions : connaissions.'),
    // Palier 4 (saisie) : pièges mélangés
    A12('c12-myt-401', 4, T, 'Sur l\'Olympe, les dieux savouraient l\'ambroisie en', 'écouter', 'écoutant', 'les chants des Muses.', 'Après « en », c\'est le gérondif : le participe présent ne s\'accorde jamais et finit par -ant.'),
    Q12('c12-myt-402', 4, T, 'Quand les autres élèves entrèrent, Inès et Lou', 'être ou avoir', 'étaient', 'arrivées depuis longtemps pour se maquiller en Muses.', 'Leur arrivée précède « entrèrent » : plus-que-parfait. « Arriver » prend être : elles étaient arrivées.'),
    S12('c12-myt-403', 4, T, 'Ce jour-là, le nain Brokk', 'tenir', 'tint', 'le soufflet de la forge pendant que son frère travaillait.', '« Ce jour-là » annonce une action terminée : passé simple. « Tenir » fait tint, comme « venir » fait vint.'),
    F12('c12-myt-404', 4, T, 'C\'est promis : quand tu viendras à Paris, nous', 'voir', 'verrons', 'la Victoire de Samothrace au Louvre.', '« Quand tu viendras » montre le futur. « Voir » change de radical : nous verrons, avec -ons.'),
    D12('c12-myt-405', 4, T, 'Si les dieux nordiques m\'invitaient à Asgard, je', 'courir', 'courrais', 'sur le pont arc-en-ciel Bifröst.', 'Après « si + imparfait », conditionnel. « Courir » prend deux r ; avec « je », la fin est -rais : courrais.'),
    O12('c12-myt-406', 4, T, '', 'avoir', 'Ayez', 'confiance, les acteurs : votre pièce sur Pégase sera superbe !', 'On encourage les acteurs : impératif avec « vous ». « Avoir » est irrégulier : ayez, sans i.'),
    P12('c12-myt-407', 4, T, 'En ce moment, mon petit frère se', 'jeter', 'jette', 'sur chaque livre qui parle de Thor.', '« En ce moment » montre le présent. « Jeter » double le t devant un e muet : il se jette.'),
    I12('c12-myt-408', 4, T, 'Quand nous étions en Égypte, chaque soir, nous', 'étudier', 'étudiions', 'les hiéroglyphes du temple.', '« Quand nous étions » et « chaque soir » : imparfait. Avec « nous », étudi- + -ions donne deux i : étudiions.'),
    J12('c12-myt-409', 4, T, 'Avant que vous', 'aller', 'alliez', 'au spectacle, relisez le mythe de Jason.', '« Avant que » est suivi du subjonctif. Avec « vous », « aller » fait alliez, avec -iez.'),
    C12('c12-myt-410', 4, T, 'Ce matin, ma sœur et moi avons', 'peindre', 'peint', 'les ailes d\'Hermès sur nos baskets.', '« Ce matin » et « avons » : passé composé. Le participe de « peindre » finit par -int : peint.')
  ]);
})();
