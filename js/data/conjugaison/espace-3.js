/** Thème espace : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'espace';
  const A = LettresBank.form('conj-9', 'plus-que-parfait');
  const B = LettresBank.form('conj-10', 'subjonctif');
  const G = LettresBank.form('conj-11', 'participes');
  const AUX = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait
    A('c9-esp-101', 1, T, 'Quand nous sommes arrivés sur la plage, la fusée', AUX, 'avait', 'déjà décollé.', '« Quand nous sommes arrivés » : le décollage a eu lieu avant, c\'est le plus-que-parfait. « Décoller » prend avoir : avait.', ['était', 'étais', 'avaient']),
    A('c9-esp-102', 1, T, 'Quand le guide est venu nous chercher, nous', AUX, 'étions', 'déjà entrés dans la coupole.', 'L\'entrée a eu lieu avant l\'arrivée du guide : plus-que-parfait. « Entrer » prend être, à l\'imparfait avec « nous » : étions.', ['avions', 'avais', 'étiez']),
    A('c9-esp-103', 1, T, 'Ce lundi-là, Léa racontait qu\'elle', AUX, 'avait', 'lu Le Petit Prince la veille.', '« Racontait » est au passé et « la veille » montre une action encore avant : plus-que-parfait. « Lire » prend avoir : avait.', ['était', 'étais', 'avais']),
    A('c9-esp-104', 1, T, 'Quand l\'astronaute est sortie de la station, ses collègues', AUX, 'avaient', 'vérifié sa combinaison.', 'La vérification s\'est faite avant la sortie : plus-que-parfait. « Vérifier » prend avoir ; avec « ils », c\'est avaient.', ['étaient', 'étais', 'avait']),
    A('c9-esp-105', 1, T, 'L\'astronaute a raconté qu\'il', AUX, 'était', 'resté six mois dans la station.', 'Le séjour a eu lieu avant le récit, déjà passé : plus-que-parfait. « Rester » prend être, avec « il » : était.', ['avait', 'avais', 'étais']),
    A('c9-esp-106', 1, T, 'Quand tu as allumé le télescope, les nuages', AUX, 'avaient', 'déjà caché la Lune.', '« Quand tu as allumé » et « déjà » : les nuages sont venus avant, c\'est le plus-que-parfait. Avoir avec « ils » : avaient.', ['étaient', 'étais', 'avais']),
    A('c9-esp-107', 1, T, 'Quand la comète est apparue, vous', AUX, 'étiez', 'déjà arrivés sur la colline.', 'Vous êtes arrivés avant l\'apparition de la comète : plus-que-parfait. « Arriver » prend être ; avec « vous » : étiez.', ['aviez', 'avais', 'étions']),
    A('c9-esp-108', 1, T, 'Quand je suis entré dans le planétarium, le spectacle', AUX, 'avait', 'déjà commencé.', '« Quand je suis entré » et « déjà » : le spectacle a commencé avant. « Commencer » prend avoir ; avec « il » : avait.', ['était', 'étais', 'avais']),
    A('c9-esp-109', 1, T, 'Quand mes parents sont rentrés, j\'', AUX, 'avais', 'déjà fini ma maquette de fusée.', 'La maquette était finie avant leur retour : plus-que-parfait. « Finir » prend avoir ; avec « je », c\'est avais.', ['étais', 'était', 'avait']),
    A('c9-esp-110', 1, T, 'Quand nous avons rejoint le club, Inès et Lou', AUX, 'étaient', 'déjà parties à l\'observatoire.', 'Elles sont parties avant notre arrivée : plus-que-parfait. « Partir » prend être, d\'où « parties » accordé : étaient.', ['avaient', 'avais', 'était']),
    // Palier 2 : saisie, avoir et quelques verbes de mouvement
    A('c9-esp-201', 2, T, 'Avant le départ de la fusée, les ingénieurs ont assuré qu\'ils', AUX, 'avaient', 'minutieusement contrôlé chaque moteur.', 'Le contrôle a eu lieu avant qu\'ils l\'assurent : plus-que-parfait. « Contrôler » prend avoir ; avec « ils » : avaient.'),
    A('c9-esp-202', 2, T, 'Quand le Soleil s\'est enfin levé derrière la colline, nous', AUX, 'avions', 'compté vingt-trois étoiles filantes.', 'On a compté les étoiles avant le lever du Soleil : plus-que-parfait. Avoir à l\'imparfait avec « nous » : avions.'),
    A('c9-esp-203', 2, T, 'Quand je suis arrivée au club d\'astronomie, mon ami Hugo', AUX, 'était', 'malheureusement reparti chez lui.', 'Hugo est reparti avant mon arrivée : plus-que-parfait. « Repartir » prend être, comme partir : était.'),
    A('c9-esp-204', 2, T, 'Quand les élèves sont rentrés de la récréation, le professeur', AUX, 'avait', 'préparé un quiz sur les planètes.', 'Le quiz était prêt avant le retour des élèves : plus-que-parfait. « Préparer » prend avoir ; avec « il » : avait.'),
    A('c9-esp-205', 2, T, 'Quand la fusée a décollé, les familles des astronautes', AUX, 'étaient', 'arrivées depuis deux jours.', 'Les familles sont arrivées avant le décollage : plus-que-parfait. « Arriver » prend être, d\'où « arrivées » : étaient.'),
    A('c9-esp-206', 2, T, 'Quand vous avez frappé à la porte de l\'observatoire, l\'astronome', AUX, 'avait', 'déjà fermé la coupole.', '« Quand vous avez frappé » et « déjà » : la coupole était fermée avant. « Fermer » prend avoir ; avec « il » : avait.'),
    A('c9-esp-207', 2, T, 'Quand j\'ai enfin retrouvé mes jumelles sous le canapé, j\'', AUX, 'avais', 'fouillé toute la maison.', 'J\'ai fouillé avant de retrouver les jumelles : plus-que-parfait. « Fouiller » prend avoir ; avec « je » : avais.'),
    A('c9-esp-208', 2, T, 'Quand l\'éclipse a commencé, vous', AUX, 'aviez', 'déjà mis vos lunettes spéciales.', '« Déjà » et « quand l\'éclipse a commencé » : les lunettes étaient mises avant. « Mettre » prend avoir ; avec « vous » : aviez.'),
    A('c9-esp-209', 2, T, 'Quand le robot a atteint le bord du cratère, il', AUX, 'avait', 'parcouru plusieurs kilomètres de sable rouge.', 'Le robot a parcouru ce trajet avant d\'atteindre le cratère : plus-que-parfait. « Parcourir » prend avoir ; avec « il » : avait.'),
    A('c9-esp-210', 2, T, 'Quand mes amis ont sonné à la porte, nous', AUX, 'avions', 'déjà orienté le télescope vers Jupiter.', 'Le télescope était orienté avant leur arrivée : plus-que-parfait. « Orienter » prend avoir ; avec « nous » : avions.'),
    // Palier 3 : saisie, sujets variés et accords avec être
    A('c9-esp-301', 3, T, 'Quand la capsule a touché l\'océan, les deux astronautes, épuisés mais ravis,', AUX, 'étaient', 'restés quatre mois dans l\'espace.', 'Le sujet « les deux astronautes » est séparé du trou. Le séjour a précédé l\'arrivée : plus-que-parfait, avec être (restés) : étaient.'),
    A('c9-esp-302', 3, T, 'Nina', AUX, 'était', 'venue spécialement de Lyon la veille, nous expliqua-t-elle le matin de l\'éclipse.', 'L\'indice arrive après le trou : « expliqua » est au passé simple, et Nina est venue avant (« la veille ») : c\'est le plus-que-parfait. « Venir » prend être, d\'où « venue » au féminin : était.'),
    A('c9-esp-303', 3, T, 'Vous', AUX, 'aviez', 'déjà réglé tous les télescopes de la terrasse quand le directeur a éteint les lumières.', 'L\'indice « quand le directeur a éteint » est à la fin : les réglages ont eu lieu avant. Plus-que-parfait, avoir avec « vous » : aviez.'),
    A('c9-esp-304', 3, T, 'Quand les premières étoiles ont brillé au-dessus des sapins, tu', AUX, 'avais', 'déjà planté ta tente et allumé ta lampe frontale.', 'Tout était prêt avant que les étoiles brillent : plus-que-parfait. « Planter » et « allumer » prennent avoir ; avec « tu » : avais.'),
    A('c9-esp-305', 3, T, 'Quand la navette s\'est amarrée à la station, les passagers, serrés dans leur cabine,', AUX, 'avaient', 'voyagé pendant deux longs jours.', 'Le voyage a eu lieu avant l\'arrivée à la station : plus-que-parfait. « Voyager » prend avoir ; avec « ils » : avaient.'),
    A('c9-esp-306', 3, T, 'Quand je suis descendu au salon, mes cousines, encore tout excitées,', AUX, 'étaient', 'revenues de la nuit des étoiles.', 'Elles sont revenues avant que je descende : plus-que-parfait. « Revenir » prend être, d\'où « revenues » : étaient.'),
    A('c9-esp-307', 3, T, 'Le jour où elle est montée dans la fusée, l\'astronaute', AUX, 'avait', 'suivi trois années d\'entraînement intensif.', 'L\'entraînement a eu lieu avant le départ : plus-que-parfait. « Suivre » prend avoir ; avec « elle » : avait.'),
    A('c9-esp-308', 3, T, 'Quand Lucas a enfin collé son œil à la lunette, la planète rouge', AUX, 'avait', 'quitté le champ de vision.', '« La planète rouge », c\'est Mars : elle est sortie du champ avant que Lucas regarde : plus-que-parfait. « Quitter » prend avoir ; avec « elle » : avait.'),
    A('c9-esp-309', 3, T, 'Ce matin-là, la photo arriva enfin : nous', AUX, 'avions', 'attendu le passage de la comète pendant des semaines.', 'Pas de « quand » ici : « arriva enfin » est au passé simple, et l\'attente a eu lieu avant. Plus-que-parfait. « Attendre » prend avoir ; avec « nous » : avions.'),
    A('c9-esp-310', 3, T, 'Les CM1', AUX, 'étaient', 'déjà entrés dans la grande salle lorsque les CM2 sont arrivés au planétarium.', 'L\'indice « lorsque les CM2 sont arrivés » est à la fin : les CM1 sont entrés avant. Plus-que-parfait. « Entrer » prend être, d\'où « entrés » : étaient.'),
    // Palier 4 : saisie, pièges (sujets doubles, nous et vous, passé simple, accords)
    A('c9-esp-401', 4, T, 'Quand le compte à rebours a commencé, Maé et sa mère', AUX, 'étaient', 'allées tout près de la barrière.', 'Elles y sont allées avant le compte à rebours : plus-que-parfait. « Aller » prend être, d\'où « allées » : étaient.'),
    A('c9-esp-402', 4, T, 'Au petit déjeuner, Lou annonça fièrement qu\'elle', AUX, 'avait', 'dormi sous les étoiles.', '« Annonça » est au passé simple, et la nuit dehors a eu lieu avant : plus-que-parfait. « Dormir » prend avoir : avait.'),
    A('c9-esp-403', 4, T, 'Lorsque vous êtes rentrés de l\'observatoire, vous', AUX, 'aviez', 'photographié plus de cent étoiles.', 'Les photos ont été prises avant le retour : plus-que-parfait. « Photographier » prend avoir ; avec « vous » : aviez.'),
    A('c9-esp-404', 4, T, 'Quand le professeur nous a appelées, Léa et moi, nous', AUX, 'étions', 'déjà parties chercher les jumelles.', '« Léa et moi », c\'est « nous ». Le départ a eu lieu avant l\'appel : plus-que-parfait, avec être (parties) : étions.'),
    A('c9-esp-405', 4, T, 'Quand les savants ont reçu les images, les robots, après un long voyage,', AUX, 'étaient', 'parvenus sur Mars.', 'Le sujet est « les robots », loin du trou. Arrivés avant les images : plus-que-parfait, avec être (parvenus) : étaient.'),
    A('c9-esp-406', 4, T, 'Quand la nuit est tombée, les techniciens', AUX, 'avaient', 'sorti la fusée du hangar.', '« Sortir » prend être pour un déplacement, mais avoir quand il a un complément : sortir la fusée. Avec « ils » : avaient.'),
    A('c9-esp-407', 4, T, 'Quand nous vous avons appelées, Zoé et toi, vous', AUX, 'étiez', 'déjà allées vous coucher.', '« Zoé et toi », c\'est « vous ». Vous êtes allées au lit avant l\'appel : plus-que-parfait, avec être (allées) : étiez.'),
    A('c9-esp-408', 4, T, 'Quand les astronautes ont ouvert la trappe, leurs collègues de la station', AUX, 'avaient', 'préparé un repas de fête.', 'Le sujet est « leurs collègues » (ils). Le repas était prêt avant l\'ouverture : plus-que-parfait. Avoir : avaient.'),
    A('c9-esp-409', 4, T, 'Quand le ciel s\'est dégagé, toi et moi, nous', AUX, 'avions', 'déjà attendu deux heures.', '« Toi et moi », c\'est « nous ». L\'attente a eu lieu avant l\'éclaircie : plus-que-parfait. Avoir avec « nous » : avions.'),
    A('c9-esp-410', 4, T, 'Quand la sonde a envoyé sa première photo de Jupiter, les savants s\'', AUX, 'étaient', 'réunis devant l\'écran.', '« Se réunir » est un verbe pronominal : au plus-que-parfait, il prend toujours être. Avec « ils » : s\'étaient réunis.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes courants au subjonctif
    B('c10-esp-101', 1, T, 'Pour voir les anneaux de Saturne, il faut que tu', 'prendre', 'prennes', 'le grand télescope.', 'Après « il faut que », on met le subjonctif. Avec « tu », « prendre » double le n : que tu prennes.', ['prends', 'prendras', 'prenne']),
    B('c10-esp-102', 1, T, 'Le guide veut que nous', 'être', 'soyons', 'silencieux pendant l\'observation.', 'Après « veut que », c\'est le subjonctif. « Être » est irrégulier : que nous soyons, sans i après le y.', ['sommes', 'serons', 'soyez']),
    B('c10-esp-103', 1, T, 'Il faut que l\'astronaute', 'faire', 'fasse', 'du sport chaque jour dans la station.', 'Après « il faut que », on emploie le subjonctif. « Faire » devient « fasse » : qu\'il fasse.', ['fait', 'fera', 'fasses']),
    B('c10-esp-104', 1, T, 'Maman veut que j\'', 'aller', 'aille', 'au planétarium avec ma classe.', '« Veut que » demande le subjonctif. « Aller » est irrégulier : que j\'aille, avec la terminaison -e.', ['allais', 'irai', 'ailles']),
    B('c10-esp-105', 1, T, 'Il faut que vous', 'avoir', 'ayez', 'vos lunettes spéciales pour regarder l\'éclipse.', 'Après « il faut que », c\'est le subjonctif. « Avoir » donne « que vous ayez », sans i après le y.', ['avez', 'aurez', 'ayons']),
    B('c10-esp-106', 1, T, 'Le professeur parle lentement pour que les élèves', 'pouvoir', 'puissent', 'noter le nom des planètes.', '« Pour que » exprime un but : subjonctif. « Pouvoir » devient « puiss- » ; avec « ils », c\'est -ent : puissent.', ['peuvent', 'pourront', 'puisse']),
    B('c10-esp-107', 1, T, 'Il faut qu\'un pilote de fusée', 'savoir', 'sache', 'garder son calme.', 'Après « il faut que », c\'est le subjonctif. « Savoir » est irrégulier : qu\'il sache, terminaison -e.', ['sait', 'saura', 'saches']),
    B('c10-esp-108', 1, T, 'J\'aimerais que tu', 'venir', 'viennes', 'voir la comète avec moi ce soir.', '« J\'aimerais que » exprime un souhait : subjonctif. Avec « tu », « venir » fait « que tu viennes », -es.', ['viens', 'viendras', 'vienne']),
    B('c10-esp-109', 1, T, 'Il faut que nous', 'finir', 'finissions', 'la maquette de la fusée avant vendredi.', 'Après « il faut que », c\'est le subjonctif. « Finir » avec « nous » : -issions, avec un i de plus qu\'au présent.', ['finissons', 'finirons', 'finissiez']),
    B('c10-esp-110', 1, T, 'Le directeur souhaite que vous', 'regarder', 'regardiez', 'le film sur la Lune.', '« Souhaite que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous regardiez.', ['regardez', 'regarderez', 'regardions']),
    // Palier 2 : saisie, verbes en -er et verbes courants
    B('c10-esp-201', 2, T, 'Avant de partir, il faut vraiment que tu', 'ranger', 'ranges', 'tes cartes du ciel dans la boîte.', 'Après « il faut que », c\'est le subjonctif. Pour un verbe en -er avec « tu », la terminaison est -es.'),
    B('c10-esp-202', 2, T, 'Je voudrais que mon frère', 'observer', 'observe', 'la Lune, comme le Gun-Club.', '« Je voudrais que » exprime un souhait : subjonctif. « Mon frère » devient « il » : terminaison -e.'),
    B('c10-esp-203', 2, T, 'Dans la station, il faut que les astronautes', 'dormir', 'dorment', 'attachés dans leur sac.', 'Après « il faut que », c\'est le subjonctif. Avec « ils », la terminaison est -ent : qu\'ils dorment.'),
    B('c10-esp-204', 2, T, 'Pour que la fusée', 'décoller', 'décolle', 'ce matin, le vent doit rester faible.', '« Pour que » exprime un but : subjonctif. « La fusée » devient « elle » : la terminaison est -e.'),
    B('c10-esp-205', 2, T, 'Le guide attend que chacun', 'choisir', 'choisisse', 'une étoile à observer.', '« Attend que » demande le subjonctif. « Choisir » est comme « finir » : qu\'il choisisse, avec -isse.'),
    B('c10-esp-206', 2, T, 'Avant la sortie, il faut absolument que nous', 'écouter', 'écoutions', 'les consignes de sécurité.', 'Après « il faut absolument que », on met le subjonctif. Avec « nous », la terminaison est -ions : que nous écoutions.'),
    B('c10-esp-207', 2, T, 'Le pilote demande que chaque passager', 'attacher', 'attache', 'sa ceinture avant le décollage.', '« Demande que » exprime un ordre : subjonctif. « Chaque passager » devient « il » : terminaison -e.'),
    B('c10-esp-208', 2, T, 'Il est temps que tu', 'partir', 'partes', 'au club d\'astronomie.', '« Il est temps que » demande le subjonctif. Avec « tu », « partir » fait « que tu partes », en -es.'),
    B('c10-esp-209', 2, T, 'Il faut que je', 'mettre', 'mette', 'mon bonnet pour la nuit des étoiles.', 'Après « il faut que », c\'est le subjonctif. « Mettre » avec « je » : que je mette, terminaison -e.'),
    B('c10-esp-210', 2, T, 'Le professeur veut que nous', 'lancer', 'lancions', 'la fusée à eau dans la cour.', '« Veut que » demande le subjonctif, en -ions avec « nous ». Devant le i, le c fait déjà [s] : pas de cédille.'),
    // Palier 3 : saisie, verbes irréguliers
    B('c10-esp-301', 3, T, 'Il faut que tu', 'voir', 'voies', 'cette comète avant qu\'elle s\'éloigne.', 'Après « il faut que », c\'est le subjonctif. « Voir » avec « tu » : que tu voies, avec un i et un e muet.'),
    B('c10-esp-302', 3, T, 'Pour que la station', 'pouvoir', 'puisse', 'fonctionner, ses panneaux captent la lumière du Soleil.', '« Pour que » exprime un but : subjonctif. « Pouvoir » devient « puisse » avec « elle ».'),
    B('c10-esp-303', 3, T, 'Il faut que l\'astronome', 'écrire', 'écrive', 'ses observations dans son carnet.', 'Après « il faut que », c\'est le subjonctif. « Écrire » prend un v : qu\'il écrive, terminaison -e.'),
    B('c10-esp-304', 3, T, 'Dans la station, il faut que les astronautes', 'boire', 'boivent', 'leur eau avec une paille.', 'Après « il faut que », c\'est le subjonctif. « Boire » change de radical : qu\'ils boivent, terminaison -ent.'),
    B('c10-esp-305', 3, T, 'Il est important que nous', 'recevoir', 'recevions', 'les photos de la sonde avant l\'exposé.', '« Il est important que » demande le subjonctif. Avec « nous », « recevoir » reprend le radical « recev- » : recevions.'),
    B('c10-esp-306', 3, T, 'Le guide veut que vous', 'comprendre', 'compreniez', 'comment tourne la Terre.', '« Veut que » demande le subjonctif. Avec « vous », « comprendre » fait « compren- » + -iez : compreniez.'),
    B('c10-esp-307', 3, T, 'Il faut que les élèves', 'lire', 'lisent', 'la fiche sur Mars avant la visite.', 'Après « il faut que », c\'est le subjonctif. « Lire » prend un s : qu\'ils lisent, terminaison -ent.'),
    B('c10-esp-308', 3, T, 'Ma sœur veut que je', 'faire', 'fasse', 'une maquette du système solaire avec elle.', '« Veut que » demande le subjonctif. « Faire » est irrégulier : que je fasse, terminaison -e.'),
    B('c10-esp-309', 3, T, 'Il faut que tu', 'savoir', 'saches', 'le nom des huit planètes pour le quiz.', 'Après « il faut que », c\'est le subjonctif. « Savoir » devient « sach- » ; avec « tu » : saches.'),
    B('c10-esp-310', 3, T, 'Le commandant veut que l\'équipage', 'aller', 'aille', 'se reposer avant la sortie dans l\'espace.', '« Veut que » demande le subjonctif. « Aller » est irrégulier : qu\'il aille, avec la terminaison -e.'),
    // Palier 4 : saisie, nous et vous, « bien que », « avant que »
    B('c10-esp-401', 4, T, 'Le commandant exige que, pendant le lancement, vous', 'être', 'soyez', 'tous attachés à votre siège.', '« Exige que » demande le subjonctif, même séparé du verbe par « pendant le lancement ». « Être » avec « vous » : soyez, sans i.'),
    B('c10-esp-402', 4, T, 'Bien que nous', 'avoir', 'ayons', 'un petit télescope, nous voyons les cratères de la Lune.', '« Bien que » est toujours suivi du subjonctif. « Avoir » avec « nous » : que nous ayons, sans i après le y.'),
    B('c10-esp-403', 4, T, 'Rentrons avant que vous', 'prendre', 'preniez', 'froid sur la colline.', '« Avant que » demande le subjonctif. Avec « vous », « prendre » fait « pren- » + -iez : preniez.'),
    B('c10-esp-404', 4, T, 'Le guide attendra que vous', 'venir', 'veniez', 'tous près du télescope.', '« Attendra que » demande le subjonctif. Avec « vous », « venir » fait « ven- » + -iez : veniez.'),
    B('c10-esp-405', 4, T, 'Bien que, ce soir, la pleine Lune et Vénus', 'briller', 'brillent', 'très fort, on voit encore quelques étoiles.', '« Bien que » demande le subjonctif. Le sujet est double, « la pleine Lune et Vénus » (elles) : terminaison -ent.'),
    B('c10-esp-406', 4, T, 'Il faut que nous', 'étudier', 'étudiions', 'la carte du ciel avant la soirée.', 'Subjonctif après « il faut que ». Radical « étudi- » + -ions : deux i de suite, que nous étudiions.'),
    B('c10-esp-407', 4, T, 'Il est possible que vous', 'croire', 'croyiez', 'voir bouger les étoiles : en réalité, c\'est la Terre qui tourne.', '« Il est possible que » demande le subjonctif. Avec « vous », « croire » garde le y puis prend -iez : croyiez.'),
    B('c10-esp-408', 4, T, 'Je voudrais que vous', 'envoyer', 'envoyiez', 'vos dessins à la station spatiale.', '« Je voudrais que » demande le subjonctif. Avec « vous », on garde le y et on ajoute -iez : envoyiez.'),
    B('c10-esp-409', 4, T, 'Bien que vous', 'finir', 'finissiez', 'vos devoirs tard, vous pourrez encore voir Saturne.', '« Bien que » est suivi du subjonctif. « Finir » avec « vous » : -issiez, que vous finissiez.'),
    B('c10-esp-410', 4, T, 'Le guide propose que nous', 'essayer', 'essayions', 'de repérer la Grande Ourse sans carte.', '« Propose que » demande le subjonctif. Avec « nous », on garde le y et on ajoute -ions : essayions, et non « essayons ».')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent (invariable) ou adjectif (accordé)
    G('c11-esp-101', 1, T, 'En', 'regarder', 'regardant', 'dans le télescope, Léo a découvert un cratère.', 'Après « en », c\'est un participe présent (un gérondif) : il ne change jamais et finit par -ant.', ['regardants', 'regardent', 'regardante']),
    G('c11-esp-102', 1, T, 'Ce documentaire sur les planètes est vraiment', 'passionner', 'passionnant', '!', 'Le mot décrit une qualité du documentaire : c\'est un adjectif. Il s\'accorde au masculin singulier : passionnant.', ['passionnante', 'passionnants', 'passionnent']),
    G('c11-esp-103', 1, T, 'Les étoiles sont très', 'briller', 'brillantes', 'cette nuit au-dessus du désert.', '« Très » montre une qualité : c\'est un adjectif, accordé avec « les étoiles », féminin pluriel : brillantes.', ['brillant', 'brillants', 'brillent']),
    G('c11-esp-104', 1, T, 'Sur la vidéo, on voit des astronautes', 'réparer', 'réparant', 'un panneau solaire.', 'Le mot est suivi d\'un complément (« un panneau solaire ») : c\'est un participe présent, invariable en -ant.', ['réparants', 'réparent', 'réparante']),
    G('c11-esp-105', 1, T, 'Ces histoires d\'extraterrestres sont', 'amuser', 'amusantes', 'et pleines d\'humour.', 'Le mot décrit une qualité des histoires : adjectif. Il s\'accorde au féminin pluriel, comme « pleines » : amusantes.', ['amusant', 'amusants', 'amusent']),
    G('c11-esp-106', 1, T, 'Les élèves ont accueilli l\'astronaute en', 'chanter', 'chantant', 'une chanson sur les étoiles.', 'Après « en », c\'est un gérondif : le participe présent reste invariable et finit par -ant.', ['chantants', 'chantent', 'chantante']),
    G('c11-esp-107', 1, T, 'La queue de la comète était', 'éblouir', 'éblouissante', 'dans le ciel noir.', 'Après « était », le mot décrit la queue : c\'est un adjectif, accordé au féminin singulier : éblouissante.', ['éblouissant', 'éblouissants', 'éblouissent']),
    G('c11-esp-108', 1, T, 'Les sondes', 'envoyer', 'envoyant', 'des images vers la Terre travaillent sans arrêt.', 'Le mot est suivi d\'un complément (« des images ») : participe présent, toujours invariable en -ant.', ['envoyants', 'envoient', 'envoyante']),
    G('c11-esp-109', 1, T, 'Les questions du quiz sur l\'espace étaient très', 'intéresser', 'intéressantes', 'pour toute la classe.', '« Très » montre une qualité : c\'est un adjectif, accordé avec « les questions », féminin pluriel : intéressantes.', ['intéressant', 'intéressants', 'intéressent']),
    G('c11-esp-110', 1, T, 'En', 'arriver', 'arrivant', 'à l\'observatoire, nous avons vu la coupole s\'ouvrir.', 'Après « en », c\'est un gérondif : le participe présent ne s\'accorde jamais et finit par -ant.', ['arrivants', 'arrivent', 'arrivante']),
    // Palier 2 : saisie
    G('c11-esp-201', 2, T, 'Prudent, le robot avance sur Mars en', 'éviter', 'évitant', 'soigneusement les gros rochers.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant.'),
    G('c11-esp-202', 2, T, 'Ces images du télescope sont si', 'étonner', 'étonnantes', 'que tout le monde applaudit.', '« Si » montre une qualité : c\'est un adjectif, accordé avec « ces images », féminin pluriel : étonnantes.'),
    G('c11-esp-203', 2, T, 'L\'astronaute nous salue en', 'sourire', 'souriant', 'derrière le hublot.', 'Après « en », c\'est un gérondif : le participe présent ne change pas. « Sourire » donne souriant.'),
    G('c11-esp-204', 2, T, 'Les spectateurs,', 'applaudir', 'applaudissant', 'la fusée, crient de joie.', 'Le mot a un complément (« la fusée ») : c\'est un participe présent, invariable. On écrit applaudissant.'),
    G('c11-esp-205', 2, T, 'Les lumières de la ville voisine sont', 'gêner', 'gênantes', 'pour observer les étoiles.', 'Après « sont », le mot décrit les lumières : adjectif, accordé au féminin pluriel : gênantes.'),
    G('c11-esp-206', 2, T, 'Tu trouveras Vénus en', 'pointer', 'pointant', 'ta lunette vers l\'ouest, juste après le coucher du Soleil.', 'Après « en », c\'est un gérondif : le participe présent est invariable et se termine par -ant.'),
    G('c11-esp-207', 2, T, 'Nous avons vu un satellite', 'traverser', 'traversant', 'le ciel à toute vitesse.', 'Le mot a un complément (« le ciel ») : c\'est un participe présent. Il reste invariable : traversant.'),
    G('c11-esp-208', 2, T, 'Cette mission vers la Lune est une aventure très', 'captiver', 'captivante', 'pour les enfants.', '« Très » montre une qualité : adjectif. Il s\'accorde avec « une aventure », féminin singulier : captivante.'),
    G('c11-esp-209', 2, T, 'Les comètes, en', 'approcher', 'approchant', 'du Soleil, forment une longue queue.', 'Après « en », c\'est un gérondif : même avec « les comètes », le participe présent reste invariable.'),
    G('c11-esp-210', 2, T, 'Les conseils de l\'instructeur sont très', 'rassurer', 'rassurants', 'pour les jeunes pilotes.', '« Très » montre une qualité : adjectif, accordé avec « les conseils », masculin pluriel : rassurants.'),
    // Palier 3 : saisie, -geant, -çant, ne… pas, adjectifs variés
    G('c11-esp-301', 3, T, 'En', 'plonger', 'plongeant', 'dans une grande piscine, les astronautes s\'entraînent à flotter.', 'Après « en », c\'est un gérondif, invariable. On garde le e après le g pour le son [ʒ] : plongeant.'),
    G('c11-esp-302', 3, T, 'Le guide, en', 'commencer', 'commençant', 'la visite, nous a montré la Lune.', 'Après « en », c\'est un gérondif, invariable. Une cédille garde le son [s] devant le a : commençant.'),
    G('c11-esp-303', 3, T, 'Les astronautes, ne', 'pouvoir', 'pouvant', 'pas marcher dans la station, flottent d\'un module à l\'autre.', 'Avec « ne… pas » et un complément, c\'est un participe présent : il reste invariable, pouvant.'),
    G('c11-esp-304', 3, T, 'Les découvertes de ce télescope sont vraiment', 'surprendre', 'surprenantes', 'pour les savants.', '« Vraiment » montre une qualité : adjectif, accordé avec « les découvertes », féminin pluriel : surprenantes.'),
    G('c11-esp-305', 3, T, 'Les jeunes astronomes,', 'connaître', 'connaissant', 'bien le ciel, ont trouvé la comète.', 'Le mot a un complément (« le ciel ») : participe présent, invariable même au pluriel : connaissant.'),
    G('c11-esp-306', 3, T, 'Ces petits robots sont très', 'obéir', 'obéissants', ': ils suivent chaque ordre.', '« Très » montre une qualité : adjectif. Il s\'accorde avec « ces petits robots », masculin pluriel : obéissants.'),
    G('c11-esp-307', 3, T, 'Les couleurs de la nébuleuse sont', 'éclater', 'éclatantes', 'sur cette photo.', 'Après « sont », le mot décrit les couleurs : adjectif, accordé au féminin pluriel : éclatantes.'),
    G('c11-esp-308', 3, T, 'La station,', 'faire', 'faisant', 'le tour de la Terre en une heure et demie, va très vite.', 'Le mot a un complément (« le tour de la Terre ») : participe présent, invariable. « Faire » donne faisant.'),
    G('c11-esp-309', 3, T, 'Les lumières de la fusée étaient', 'clignoter', 'clignotantes', 'sur la rampe de lancement.', 'Après « étaient », le mot décrit les lumières : adjectif, accordé au féminin pluriel : clignotantes.'),
    G('c11-esp-310', 3, T, 'En', 'voyager', 'voyageant', 'vers la Lune, les astronautes ont pris de belles photos.', 'Après « en », c\'est un gérondif, invariable. On garde le e après le g pour le son [ʒ] : voyageant.'),
    // Palier 4 : saisie, les paires qui changent d'orthographe
    G('c11-esp-401', 4, T, 'L\'entraînement des astronautes est très', 'fatiguer', 'fatigant', ', mais ils l\'adorent.', '« Très » montre une qualité : c\'est l\'adjectif. Attention, l\'adjectif s\'écrit sans u : fatigant.'),
    G('c11-esp-402', 4, T, 'Le vélo de la station,', 'fatiguer', 'fatiguant', 'les jambes des astronautes, les garde en forme.', 'Le mot a un complément (« les jambes ») : c\'est le participe présent, qui garde le u du verbe : fatiguant.'),
    G('c11-esp-403', 4, T, 'Le jour', 'précéder', 'précédant', 'le lancement, les astronautes se reposent.', 'Le mot a un complément (« le lancement ») : c\'est le participe présent, en -ant : précédant.'),
    G('c11-esp-404', 4, T, 'Au cours des mois', 'précéder', 'précédents', ', les ingénieurs ont testé la fusée.', 'Sans complément, le mot décrit les mois : c\'est l\'adjectif, écrit -ent et accordé au masculin pluriel : précédents.'),
    G('c11-esp-405', 4, T, 'Les arguments de Léa pour aller à l\'observatoire étaient', 'convaincre', 'convaincants', ': ses parents ont dit oui !', 'Après « étaient », c\'est l\'adjectif : il s\'écrit avec un c et s\'accorde avec « les arguments » : convaincants.'),
    G('c11-esp-406', 4, T, 'En', 'convaincre', 'convainquant', 'ses parents, Léo a obtenu un télescope.', 'Après « en », c\'est le participe présent : il garde « qu », comme « nous convainquons » : convainquant.'),
    G('c11-esp-407', 4, T, 'Les satellites,', 'communiquer', 'communiquant', 'les images à la Terre, travaillent jour et nuit.', 'Le mot a un complément (« les images ») : participe présent, invariable, qui garde « qu » : communiquant.'),
    G('c11-esp-408', 4, T, 'Au musée des sciences, Tom a observé des vases', 'communiquer', 'communicants', 'remplis d\'eau.', '« Des vases communicants » : sans complément, c\'est l\'adjectif, écrit avec un c et accordé au pluriel.'),
    G('c11-esp-409', 4, T, 'Le personnel', 'naviguer', 'navigant', 'des vols spatiaux suit un long entraînement.', '« Le personnel navigant » : le mot décrit le personnel, c\'est l\'adjectif. Il s\'écrit sans u : navigant.'),
    G('c11-esp-410', 4, T, 'Les deux planètes ont des couleurs', 'différer', 'différentes', ': Mars est rouge, Neptune est bleue.', 'Sans complément, le mot décrit les couleurs : adjectif en -ent, accordé au féminin pluriel : différentes.')
  ]);

  // Terre 12 : toutes les cartes de conjugaison mélangées
  const P = LettresBank.form('conj-12', 'conj-present');
  const I = LettresBank.form('conj-12', 'conj-imparfait');
  const F = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const Q = LettresBank.form('conj-12', 'plus-que-parfait');
  const J = LettresBank.form('conj-12', 'subjonctif');
  const N = LettresBank.form('conj-12', 'participes');

  LettresBank.add('conj-12', [
    // Palier 1 : QCM
    P('c12-esp-101', 1, T, 'En ce moment, les astronautes de la station', 'dormir', 'dorment', 'pendant que la Terre tourne sous eux.', '« En ce moment » et « tourne » indiquent le présent. Avec « ils », « dormir » fait -ent : ils dorment.', ['dorme', 'dormaient', 'dormiront']),
    I('c12-esp-102', 1, T, 'Autrefois, les marins', 'observer', 'observaient', 'les étoiles pour trouver leur route sur la mer.', '« Autrefois » indique une habitude passée : c\'est l\'imparfait. Avec « ils », la terminaison est -aient.', ['observent', 'observeront', 'observait']),
    F('c12-esp-103', 1, T, 'L\'été prochain, nous', 'visiter', 'visiterons', 'un observatoire, et nous dormirons sous les étoiles.', '« L\'été prochain » et « dormirons » indiquent le futur. Avec « nous », on ajoute -ons à l\'infinitif.', ['visiterions', 'visiteront', 'visiterez']),
    C('c12-esp-104', 1, T, 'Hier soir, en lisant Micromégas au jardin, Mila a', 'apercevoir', 'aperçu', 'une étoile filante.', 'Après l\'auxiliaire « a », il faut le participe passé : aperçu, avec une cédille pour garder le son [s].', ['aperçue', 'aperçut', 'apercevoir']),
    D('c12-esp-105', 1, T, 'Si j\'avais une fusée, je', 'voler', 'volerais', 'jusqu\'aux anneaux de Saturne.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['volerai', 'vole', 'volerait']),
    O('c12-esp-106', 1, T, '', 'éteindre', 'Éteignez', 'vos lampes, les enfants : la Voie lactée va apparaître.', 'On donne un ordre aux enfants (« vos lampes ») : impératif avec « vous ». La terminaison est -ez : éteignez.', ['Éteindrez', 'Éteins', 'Éteigniez']),
    S('c12-esp-107', 1, T, 'Soudain, la fusée', 'quitter', 'quitta', 'la rampe dans un nuage de fumée blanche.', '« Soudain » annonce une action brève du récit : passé simple. Verbe en -er avec « elle » : -a, sans t.', ['quittat', 'quittai', 'quittèrent']),
    Q('c12-esp-108', 1, T, 'Quand nous avons ouvert la coupole, les nuages', 'être ou avoir', 'avaient', 'déjà laissé place aux étoiles.', 'Les nuages sont partis avant l\'ouverture : plus-que-parfait. « Laisser » prend avoir ; avec « ils » : avaient.', ['étaient', 'étais', 'avait']),
    J('c12-esp-109', 1, T, 'Il faut que tu', 'mettre', 'mettes', 'des gants chauds pour observer la comète cette nuit.', 'Après « il faut que », on met le subjonctif. « Mettre » avec « tu » : que tu mettes, terminaison -es.', ['mets', 'mettras', 'mette']),
    N('c12-esp-110', 1, T, 'Les astronautes saluent la Terre en', 'agiter', 'agitant', 'la main devant la caméra.', 'Après « en », c\'est un gérondif : le participe présent reste invariable et finit par -ant.', ['agitants', 'agitent', 'agitante']),
    // Palier 2 : saisie
    E('c12-esp-201', 2, T, 'Ce soir, nous allons', 'compter', 'compter', 'les étoiles filantes depuis le jardin.', 'Après le verbe « aller », le second verbe reste à l\'infinitif : remplace par « vendre », c\'est -er.'),
    P('c12-esp-202', 2, T, 'Ce mois-ci, Vénus', 'briller', 'brille', 'si fort qu\'on la voit même avant la nuit.', '« Ce mois-ci » et « on la voit » indiquent le présent. « Vénus » devient « elle » : terminaison -e.'),
    F('c12-esp-203', 2, T, 'Dans quelques années, des astronautes', 'retourner', 'retourneront', 'sur la Lune et ils y construiront une base.', '« Dans quelques années » et « construiront » annoncent le futur. Avec « ils », on ajoute -ont à l\'infinitif.'),
    C('c12-esp-204', 2, T, 'Ce matin, l\'équipage a', 'ouvrir', 'ouvert', 'la trappe vers le nouveau module.', 'Après l\'auxiliaire « a », c\'est le participe passé. « Ouvrir » fait « ouverte » au féminin : ouvert, avec un t.'),
    D('c12-esp-205', 2, T, 'À ta place, je', 'prendre', 'prendrais', 'des jumelles pour voir les cratères de la Lune.', '« À ta place » donne un conseil : conditionnel. Avec « je », la terminaison est -rais : je prendrais.'),
    O('c12-esp-206', 2, T, '', 'choisir', 'Choisis', 'une étoile, Léo, et donne-lui un nom amusant !', 'On parle à Léo : impératif avec « tu ». « Choisir » n\'est pas en -er, il garde son s : choisis.'),
    S('c12-esp-207', 2, T, 'Ce jour-là, les deux astronautes', 'sortir', 'sortirent', 'de la station et réparèrent une antenne.', '« Ce jour-là » et « réparèrent » racontent des actions terminées : passé simple. Avec « ils », « sortir » fait -irent.'),
    Q('c12-esp-208', 2, T, 'Quand la séance a commencé, mes amies', 'être ou avoir', 'étaient', 'déjà arrivées au planétarium.', 'Elles sont arrivées avant le début : plus-que-parfait. « Arriver » prend être, d\'où « arrivées » : étaient.'),
    J('c12-esp-209', 2, T, 'Le guide éteint les lumières pour que nous', 'voir', 'voyions', 'mieux la Voie lactée.', '« Pour que » demande le subjonctif. Avec « nous », « voir » fait « voy- » + -ions : que nous voyions.'),
    I('c12-esp-210', 2, T, 'Quand j\'étais petit, je', 'croire', 'croyais', 'que la Lune me suivait partout.', '« Quand j\'étais petit » indique un passé qui durait : imparfait. Avec « je », la terminaison est -ais.'),
    // Palier 3 : saisie
    N('c12-esp-301', 3, T, 'Les vidéos de la station spatiale sont vraiment', 'fasciner', 'fascinantes', 'pour les élèves.', '« Vraiment » montre une qualité : adjectif, accordé avec « les vidéos », féminin pluriel : fascinantes.'),
    E('c12-esp-302', 3, T, 'Les pilotes, avant de faire', 'décoller', 'décoller', 'la fusée, vérifient chaque bouton.', 'Après « faire », le second verbe reste à l\'infinitif : remplace par « vendre » (faire vendre), c\'est -er.'),
    F('c12-esp-303', 3, T, 'Quand tu seras grande, tu', 'devenir', 'deviendras', 'peut-être astronaute.', '« Quand tu seras grande » annonce le futur. « Devenir » change de radical : tu deviendras, -as.'),
    D('c12-esp-304', 3, T, 'Si nous habitions sur Mars, nous', 'voir', 'verrions', 'deux petites lunes dans le ciel.', '« Si nous habitions » est à l\'imparfait : conditionnel. « Voir » devient « verr- » ; avec « nous » : -ions.'),
    C('c12-esp-305', 3, T, 'La semaine dernière, notre classe a', 'peindre', 'peint', 'une fresque des planètes sur le mur.', 'Après l\'auxiliaire « a », c\'est le participe passé. « Peindre » fait « peinte » au féminin : peint.'),
    S('c12-esp-306', 3, T, 'Tout à coup, une comète', 'apparaître', 'apparut', 'au-dessus des montagnes.', '« Tout à coup » annonce une action brève : passé simple. « Apparaître » fait « il apparut », en -ut.'),
    J('c12-esp-307', 3, T, 'Bien que la nuit', 'être', 'soit', 'froide, nous restons dehors pour voir Saturne.', '« Bien que » est toujours suivi du subjonctif. « Être » avec « elle » : qu\'elle soit.'),
    P('c12-esp-308', 3, T, 'Vous', 'dire', 'dites', 'toujours « Waouh ! » quand une étoile filante passe.', '« Passe » est au présent, ce verbe aussi. « Dire » est irrégulier avec « vous » : vous dites.'),
    O('c12-esp-309', 3, T, '', 'être', 'Soyez', 'patients, les amis : vous verrez bientôt la comète.', 'On parle aux amis (« vous verrez ») : impératif avec « vous ». « Être » est irrégulier : soyez, sans i après le y.'),
    Q('c12-esp-310', 3, T, 'Lou a raconté à sa classe qu\'elle', 'être ou avoir', 'avait', 'vu la station spatiale la veille.', '« La veille » : Lou a vu la station avant de le raconter. C\'est le plus-que-parfait, avec avoir : avait.'),
    // Palier 4 : saisie, pièges
    F('c12-esp-401', 4, T, 'Demain, c\'est promis, je', 'réparer', 'réparerai', 'ton télescope et nous regarderons Mars.', '« Demain, c\'est promis » : un futur certain, sans condition. Avec « je », le futur finit par -rai, sans s.'),
    D('c12-esp-402', 4, T, 'Je', 'photographier', 'photographierais', 'volontiers la nébuleuse d\'Orion si le ciel était clair ce soir.', 'La condition « si le ciel était clair » arrive à la fin : c\'est bien le conditionnel. Avec « je » : -rais, avec un s.'),
    O('c12-esp-403', 4, T, '', 'aller', 'Vas', '-y, Sami, regarde dans la lunette : Saturne est là !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    S('c12-esp-404', 4, T, 'Ce jour-là, l\'astronaute', 'tenir', 'tint', 'le drapeau devant la caméra, puis il salua.', '« Ce jour-là » et « salua » : passé simple. « Tenir » fait comme « venir » : il tint, en -int.'),
    N('c12-esp-405', 4, T, 'Cette lumière dans le ciel est', 'intriguer', 'intrigante', ': est-ce un avion ou une étoile ?', 'Après « est », le mot décrit la lumière : adjectif, sans u, accordé au féminin : intrigante.'),
    J('c12-esp-406', 4, T, 'Avant que vous', 'aller', 'alliez', 'vous coucher, regardez encore une fois la Lune.', '« Avant que » demande le subjonctif. Avec « vous », « aller » fait « all- » + -iez : que vous alliez.'),
    C('c12-esp-407', 4, T, 'Ce matin, Anna et Léa sont', 'revenir', 'revenues', 'de la station spatiale.', 'Passé composé avec être : le participe s\'accorde avec « Anna et Léa », féminin pluriel : revenues.'),
    I('c12-esp-408', 4, T, 'À cette époque, nous', 'étudier', 'étudiions', 'les planètes chaque mardi au club.', '« À cette époque » et « chaque mardi » : imparfait. Radical « étudi- » + -ions : deux i, nous étudiions.'),
    E('c12-esp-409', 4, T, 'En ce moment, vous', 'pointer', 'pointez', 'la lunette vers Vénus, la plus brillante des planètes.', '« En ce moment » : présent. Avec « vous », c\'est -ez ; remplace par « vous prenez » pour vérifier.'),
    E('c12-esp-410', 4, T, 'Autrefois, mon grand-père', 'dessiner', 'dessinait', 'les constellations sur un grand cahier.', '« Autrefois » indique une habitude passée : imparfait. Remplace par « vendait » : c\'est -ait.')
  ]);
})();
