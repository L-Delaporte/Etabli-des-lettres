/** Thème mystere : phrases des terres 9 à 12 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'mystere';
  const Q = LettresBank.form('conj-9', 'plus-que-parfait');
  const J = LettresBank.form('conj-10', 'subjonctif');
  const A = LettresBank.form('conj-11', 'participes');
  const B = 'être ou avoir';

  LettresBank.add('conj-9', [
    // Palier 1 : QCM, l'auxiliaire à l'imparfait
    Q('c9-mys-101', 1, T, 'Quand nous sommes arrivés au musée, le gardien', B, 'avait', 'déjà ouvert la vitrine des montres.', 'Il a ouvert la vitrine avant notre arrivée : plus-que-parfait. « Ouvrir » prend avoir, à l\'imparfait avec « il » : avait.', ['était', 'étais', 'avaient']),
    Q('c9-mys-102', 1, T, 'Les enfants trouvèrent vite la carte, car j\'', B, 'avais', 'tracé des flèches à la craie la veille.', '« La veille » : les flèches ont été tracées avant la découverte. « Tracer » prend avoir, à l\'imparfait avec « je » : j\'avais.', ['étais', 'était', 'avait']),
    Q('c9-mys-103', 1, T, 'Quand Malo ouvrit enfin le coffre, ses amis', B, 'avaient', 'déjà deviné le code secret.', 'Le code a été deviné avant l\'ouverture du coffre : plus-que-parfait. « Deviner » prend avoir : avec « ses amis » (ils), avaient.', ['étaient', 'étais', 'avait']),
    Q('c9-mys-104', 1, T, 'Quand le facteur revint chez nous, vous', B, 'aviez', 'déjà retrouvé le colis égaré.', 'Vous l\'avez retrouvé avant le retour du facteur : plus-que-parfait. « Retrouver » prend avoir, et avec « vous » : aviez.', ['étiez', 'étais', 'avions']),
    Q('c9-mys-105', 1, T, 'Quand nous avons ouvert la boîte, la petite clé', B, 'était', 'tombée tout au fond.', 'La clé est tombée avant l\'ouverture : plus-que-parfait. « Tomber » prend être, à l\'imparfait : était, et tombée s\'accorde avec la clé.', ['avait', 'avais', 'étaient']),
    Q('c9-mys-106', 1, T, 'Lorsque la cloche sonna, les enquêtrices', B, 'étaient', 'déjà parties vers la bibliothèque.', 'Elles sont parties avant la sonnerie : plus-que-parfait. « Partir » prend être : avec « elles », étaient, et parties s\'accorde.', ['avaient', 'avais', 'était']),
    Q('c9-mys-107', 1, T, 'Ce matin-là, Inès raconta qu\'elle', B, 'avait', 'découvert un passage secret la veille.', '« La veille » : la découverte précède le récit d\'Inès. « Découvrir » prend avoir, à l\'imparfait avec « elle » : avait.', ['était', 'étais', 'avaient']),
    Q('c9-mys-108', 1, T, 'Quand Léo est revenu de l\'école, sa sœur', B, 'était', 'montée au grenier chercher la vieille malle.', 'Elle est montée avant le retour de Léo : plus-que-parfait. « Monter » prend ici être : était, et montée s\'accorde avec sa sœur.', ['avait', 'avais', 'étaient']),
    Q('c9-mys-109', 1, T, 'Le gardien découvrit avec plaisir que tu', B, 'avais', 'résolu l\'énigme avant tout le monde.', 'Tu as résolu l\'énigme avant que le gardien le découvre : plus-que-parfait. « Résoudre » prend avoir : tu avais.', ['étais', 'était', 'avait']),
    Q('c9-mys-110', 1, T, 'Lorsque le guide est revenu, vous', B, 'étiez', 'déjà partis vers le labyrinthe.', 'Vous êtes partis avant le retour du guide : plus-que-parfait. « Partir » prend être : avec « vous », étiez, et partis s\'accorde.', ['aviez', 'avais', 'étions']),

    // Palier 2 : saisie, surtout avec avoir
    Q('c9-mys-201', 2, T, 'Quand l\'enquêteur est arrivé, nous', B, 'avions', 'déjà rangé les indices dans une boîte.', 'Le rangement a eu lieu avant son arrivée : plus-que-parfait. « Ranger » prend avoir, à l\'imparfait avec « nous » : avions.'),
    Q('c9-mys-202', 2, T, 'Quand la maîtresse a ouvert la porte, les élèves', B, 'avaient', 'déjà fini de décoder le message.', 'Ils ont fini avant que la porte s\'ouvre : plus-que-parfait. « Finir » prend avoir : avec « les élèves » (ils), avaient.'),
    Q('c9-mys-203', 2, T, 'Ce matin-là, tu étais fier : tu', B, 'avais', 'trouvé la clé du coffre la veille.', '« La veille » place la trouvaille avant ce matin-là : plus-que-parfait. « Trouver » prend avoir : avec « tu », avais.'),
    Q('c9-mys-204', 2, T, 'Quand le docteur Watson alluma la lumière, Sherlock Holmes', B, 'avait', 'déjà repéré les empreintes.', 'Holmes a repéré les empreintes avant que la lumière s\'allume : plus-que-parfait. « Repérer » prend avoir : il avait.'),
    Q('c9-mys-205', 2, T, 'Lorsque grand-père rentra, vous', B, 'aviez', 'déjà déchiffré sa vieille carte au trésor.', 'Le déchiffrage précède le retour de grand-père : plus-que-parfait. « Déchiffrer » prend avoir : avec « vous », aviez.'),
    Q('c9-mys-206', 2, T, 'Quand les invités arrivèrent, j\'', B, 'avais', 'déjà caché les énigmes dans le salon.', 'Les énigmes étaient cachées avant l\'arrivée des invités : plus-que-parfait. « Cacher » prend avoir : j\'avais, en -ais.'),
    Q('c9-mys-207', 2, T, 'Les enquêteurs fêtèrent leur succès : ils', B, 'avaient', 'résolu l\'énigme du phare en une heure.', 'Ils ont résolu l\'énigme avant la fête : plus-que-parfait. « Résoudre » prend avoir : avec « ils », avaient, en -aient.'),
    Q('c9-mys-208', 2, T, 'Quand la bibliothécaire ouvrit le livre, quelqu\'un', B, 'avait', 'glissé une carte entre les pages.', 'La carte a été glissée avant l\'ouverture du livre : plus-que-parfait. « Glisser » prend avoir : avec « quelqu\'un », avait.'),
    Q('c9-mys-209', 2, T, 'Le soir, nous étions contents : nous', B, 'avions', 'suivi les flèches du jeu de piste jusqu\'au bout.', 'Le jeu de piste a eu lieu avant ce soir-là : plus-que-parfait. « Suivre » prend avoir : avec « nous », avions.'),
    Q('c9-mys-210', 2, T, 'Quand tu es arrivé au club, Léna', B, 'avait', 'déjà écrit le code au tableau.', 'Léna a écrit le code avant ton arrivée : plus-que-parfait. « Écrire » prend avoir, à l\'imparfait avec « elle » : avait.'),

    // Palier 3 : saisie, avec être (verbes de mouvement, participe accordé)
    Q('c9-mys-301', 3, T, 'Quand nous sommes entrés dans la salle, la lettre mystérieuse, sans timbre ni adresse,', B, 'était', 'arrivée par un chemin inconnu.', 'Le sujet « la lettre » est séparé du verbe par « sans timbre ni adresse ». « Arriver » prend être : était, et arrivée s\'accorde.'),
    Q('c9-mys-302', 3, T, 'Lorsque l\'enquêtrice est revenue, ses deux assistantes', B, 'étaient', 'sorties chercher une loupe.', 'Elles sont sorties avant son retour : plus-que-parfait. « Sortir » prend être : avec « elles », étaient, et sorties s\'accorde.'),
    Q('c9-mys-303', 3, T, 'Quand Léo frappa enfin à la porte du vieux moulin, nous', B, 'étions', 'déjà descendus jusqu\'à la cave voûtée.', 'Nous sommes descendus avant que Léo frappe : plus-que-parfait. « Descendre » sans complément d\'objet prend être : avec « nous », étions.'),
    Q('c9-mys-304', 3, T, 'Quand le jeu commença, vous', B, 'étiez', 'arrivées les premières au point de départ.', 'Vous êtes arrivées avant le début du jeu : plus-que-parfait. « Arriver » prend être : avec « vous », étiez, et arrivées s\'accorde.'),
    Q('c9-mys-305', 3, T, 'Quand nous avons enfin retrouvé Mina, elle', B, 'était', 'demeurée seule à la bibliothèque toute la matinée.', '« Demeurer », au sens de « rester », prend être : elle était demeurée, accordé au féminin. Elle y est restée avant nos retrouvailles.'),
    Q('c9-mys-306', 3, T, 'Lorsque son père l\'appela pour le dîner, Lucie, impatiente de résoudre l\'énigme,', B, 'était', 'déjà repartie au club.', 'Le sujet « Lucie » est loin du verbe. Elle est repartie avant l\'appel : plus-que-parfait. « Repartir » prend être : était, repartie.'),
    Q('c9-mys-307', 3, T, 'Quand j\'ai ouvert la porte, mes cousins', B, 'étaient', 'montés au grenier pour fouiller la malle.', 'Ils sont montés avant que j\'ouvre : plus-que-parfait. « Monter » prend ici être : avec « mes cousins », étaient, montés.'),
    Q('c9-mys-308', 3, T, 'Lorsque le guide est arrivé, j\'', B, 'étais', 'déjà entrée dans le labyrinthe.', 'Je suis entrée avant l\'arrivée du guide : plus-que-parfait. « Entrer » prend être : j\'étais, et entrée s\'accorde au féminin.'),
    Q('c9-mys-309', 3, T, 'Quand ta sœur est rentrée avec la lettre sans signature, tu', B, 'étais', 'déjà parvenu à deviner son auteur.', '« Parvenir » se conjugue avec être, comme « venir ». Tu y es parvenu avant le retour de ta sœur : tu étais parvenu.'),
    Q('c9-mys-310', 3, T, 'Quand la cloche sonna, les élèves du club, fiers de leur trouvaille,', B, 'étaient', 'revenus en classe sans un bruit.', 'Le sujet « les élèves » est loin du verbe. « Revenir » prend être : avec « ils », étaient, et revenus s\'accorde.'),

    // Palier 4 : saisie, pièges (verbes en « se », sujet éloigné, disparaître avec avoir)
    Q('c9-mys-401', 4, T, 'En ouvrant la malle, nous avons compris que l\'objet disparu', B, 'était', 'resté caché sous la doublure.', 'L\'objet est resté caché avant notre découverte : plus-que-parfait. « Rester » prend être : avec « l\'objet » (il), était resté.'),
    Q('c9-mys-402', 4, T, 'Ce soir-là, les deux amies s\'aperçurent qu\'elles s\'', B, 'étaient', 'trompées de piste la veille.', '« Se tromper » est un verbe en « se » : il prend être. À l\'imparfait avec « elles » : s\'étaient, et trompées s\'accorde.'),
    Q('c9-mys-403', 4, T, 'Quand le jeu a commencé, vous vous', B, 'étiez', 'déjà cachés derrière la haie.', '« Se cacher » est un verbe en « se » : il prend être. Avec « vous », l\'imparfait est étiez : vous vous étiez cachés.'),
    Q('c9-mys-404', 4, T, 'Quand elle atteignit le phare, l\'équipe des jeunes enquêteurs', B, 'avait', 'déjà traversé toute la plage.', 'Le sujet est « l\'équipe », au singulier, pas « enquêteurs ». « Traverser » prend avoir : l\'équipe avait traversé.'),
    Q('c9-mys-405', 4, T, 'Lorsque Nina leva sa loupe, les traces de pas du chat', B, 'avaient', 'déjà disparu sous la pluie.', 'Attention : « disparaître » prend avoir. Le sujet est « les traces » (elles) : avaient, et disparu ne change pas.'),
    Q('c9-mys-406', 4, T, 'Toi et Malo, quand le gardien arriva, vous', B, 'aviez', 'déjà ouvert la porte secrète.', '« Toi et Malo » est repris par « vous ». La porte est ouverte avant l\'arrivée du gardien : vous aviez ouvert.'),
    Q('c9-mys-407', 4, T, 'Le jour de la fête, chacun reçut une loupe : Zoé et moi', B, 'étions', 'allées les acheter la veille.', '« Zoé et moi » égale « nous ». « Aller » prend être : à l\'imparfait, étions, et allées s\'accorde avec deux filles.'),
    Q('c9-mys-408', 4, T, 'Quand le club fêta son premier anniversaire, les jumelles', B, 'étaient', 'devenues de vraies expertes en codes secrets.', '« Devenir » se conjugue avec être, comme « venir ». Avec « les jumelles » (elles) : étaient, et devenues s\'accorde.'),
    Q('c9-mys-409', 4, T, 'Au matin, le gardien du musée comprit que quelqu\'un', B, 'avait', 'sorti la statue de sa vitrine pendant la nuit.', 'Piège : « sortir » suivi d\'un complément (« la statue ») prend avoir : quelqu\'un avait sorti la statue. Sans complément, on dirait « était sorti ».'),
    Q('c9-mys-410', 4, T, 'Lorsque je me suis réveillée, mes parents s\'', B, 'étaient', 'déjà levés pour préparer le jeu de piste.', '« Se lever » est un verbe en « se » : il prend être. Avec « mes parents » (ils), l\'imparfait est étaient : s\'étaient levés.')
  ]);

  LettresBank.add('conj-10', [
    // Palier 1 : QCM, verbes courants au singulier et avec « ils »
    J('c10-mys-101', 1, T, 'Il faut que tu', 'être', 'sois', 'attentif à chaque indice du jardin.', 'Après « il faut que », on met le subjonctif. « Être » est irrégulier : que je sois, que tu sois, avec un s.', ['es', 'seras', 'soit']),
    J('c10-mys-102', 1, T, 'Pour que mon frère', 'pouvoir', 'puisse', 'lire Le Mystère de la chambre jaune, Zoé allume sa lampe.', '« Pour que » exprime un but : subjonctif. « Pouvoir » devient « puiss- » : avec « mon frère » (il), puisse.', ['peut', 'pourra', 'puissent']),
    J('c10-mys-103', 1, T, 'Il faut que j\'', 'aller', 'aille', 'au grenier chercher la loupe de grand-mère.', 'Après « il faut que », subjonctif. « Aller » est irrégulier : que j\'aille, avec la terminaison -e.', ['allais', 'irai', 'ailles']),
    J('c10-mys-104', 1, T, 'Maman veut que je', 'faire', 'fasse', 'le jeu de piste avec mon cousin.', '« Vouloir que » exprime un souhait : subjonctif. « Faire » devient « fass- » : que je fasse, en -e.', ['fais', 'ferai', 'fassent']),
    J('c10-mys-105', 1, T, 'Il faut que tu', 'savoir', 'saches', 'lire ce code secret avant ce soir.', 'Après « il faut que », subjonctif. « Savoir » devient « sach- » : avec « tu », la terminaison est -es, saches.', ['sais', 'sauras', 'sache']),
    J('c10-mys-106', 1, T, 'Le détective attend que les témoins', 'venir', 'viennent', 'raconter ce qu\'ils ont vu.', '« Attendre que » demande le subjonctif. « Venir » devient « vienn- » : avec « les témoins » (ils), viennent.', ['venaient', 'viendront', 'vienne']),
    J('c10-mys-107', 1, T, 'Il faut que Léo', 'finir', 'finisse', 'la grille de mots codés avant le goûter.', 'Après « il faut que », subjonctif. « Finir » prend -iss- puis -e : que Léo finisse.', ['finit', 'finira', 'finissent']),
    J('c10-mys-108', 1, T, 'Je souhaite que tu', 'avoir', 'aies', 'la chance de trouver le trésor caché.', '« Souhaiter que » exprime un souhait : subjonctif. « Avoir » est irrégulier : que tu aies, avec ai puis la terminaison -es.', ['as', 'auras', 'ait']),
    J('c10-mys-109', 1, T, 'Pour ouvrir la porte secrète, il faut que tu', 'tourner', 'tournes', 'la clé deux fois.', 'Après « il faut que », subjonctif. Pour un verbe en -er, avec « tu », la terminaison est -es : que tu tournes.', ['tourneras', 'tournais', 'tourne']),
    J('c10-mys-110', 1, T, 'Il faut que les enquêtrices', 'prendre', 'prennent', 'leurs carnets avant de partir.', 'Après « il faut que », subjonctif. « Prendre » devient « prenn- » : avec « les enquêtrices » (elles), prennent.', ['prendront', 'prenaient', 'prenne']),

    // Palier 2 : saisie, verbes en -er et verbes comme « finir »
    J('c10-mys-201', 2, T, 'Il faut que tu', 'observer', 'observes', 'les traces avec ta loupe.', 'Après « il faut que », subjonctif. Verbe en -er avec « tu » : la terminaison est -es, que tu observes.'),
    J('c10-mys-202', 2, T, 'Ma sœur veut que je', 'chercher', 'cherche', 'la clé sous le tapis du salon.', '« Vouloir que » demande le subjonctif. Verbe en -er avec « je » : la terminaison est -e, que je cherche.'),
    J('c10-mys-203', 2, T, 'Pour que personne ne', 'deviner', 'devine', 'le message, Inès l\'écrit à l\'envers.', '« Pour que » exprime un but : subjonctif. Avec « personne », comme avec « il », un verbe en -er prend -e : devine.'),
    J('c10-mys-204', 2, T, 'Il faut que les enquêteurs', 'réfléchir', 'réfléchissent', 'avant de choisir une piste.', 'Après « il faut que », subjonctif. « Réfléchir » est comme « finir » : avec « ils », -issent, réfléchissent.'),
    J('c10-mys-205', 2, T, 'Je veux que Malo', 'choisir', 'choisisse', 'la prochaine énigme du club.', '« Vouloir que » demande le subjonctif. « Choisir » est comme « finir » : avec « Malo » (il), choisisse.'),
    J('c10-mys-206', 2, T, 'Il faut que tu', 'remplir', 'remplisses', 'la grille avant la fin du jeu.', 'Après « il faut que », subjonctif. « Remplir » est comme « finir » : avec « tu », -isses, que tu remplisses.'),
    J('c10-mys-207', 2, T, 'Grand-mère aimerait que ses petits-enfants', 'trouver', 'trouvent', 'le coffre caché dans le jardin.', '« Aimer que » exprime un souhait : subjonctif. Verbe en -er avec « ses petits-enfants » (ils) : -ent, trouvent.'),
    J('c10-mys-208', 2, T, 'Avant de conclure, il faut que l\'enquêtrice', 'noter', 'note', 'chaque détail dans son carnet.', 'Après « il faut que », subjonctif. Verbe en -er avec « l\'enquêtrice » (elle) : la terminaison est -e, note.'),
    J('c10-mys-209', 2, T, 'Pour que tu', 'réussir', 'réussisses', 'le jeu de piste, je te prête ma boussole.', '« Pour que » exprime un but : subjonctif. « Réussir » est comme « finir » : avec « tu », réussisses.'),
    J('c10-mys-210', 2, T, 'Il est important que je', 'garder', 'garde', 'le code secret pour moi.', '« Il est important que » demande le subjonctif. Verbe en -er avec « je » : la terminaison est -e, garde.'),

    // Palier 3 : saisie, verbes irréguliers
    J('c10-mys-301', 3, T, 'Pour que les enquêteurs', 'avoir', 'aient', 'assez de lumière, on allume les lanternes.', '« Pour que » exprime un but : subjonctif. « Avoir » est irrégulier : avec « les enquêteurs » (ils), qu\'ils aient.'),
    J('c10-mys-302', 3, T, 'Il faudrait que le témoin', 'vouloir', 'veuille', 'bien répéter ce qu\'il a entendu cette nuit-là.', '« Il faudrait que » demande le subjonctif. « Vouloir » devient « veuill- » : avec « le témoin » (il), qu\'il veuille.'),
    J('c10-mys-303', 3, T, 'Quoique la carte', 'paraître', 'paraisse', 'très ancienne, ses indices restent lisibles.', '« Quoique », comme « bien que », demande le subjonctif. « Paraître » devient « paraiss- » : avec « la carte » (elle), paraisse.'),
    J('c10-mys-304', 3, T, 'Le club attend que chaque enquêteur', 'recevoir', 'reçoive', 'sa carte codée avant le départ.', '« Attendre que » demande le subjonctif. « Recevoir » devient « reçoiv- », avec une cédille devant le o : qu\'il reçoive.'),
    J('c10-mys-305', 3, T, 'Je doute que le gardien', 'croire', 'croie', 'notre histoire de passage secret.', '« Douter que » demande le subjonctif. « Croire » fait « croi- » puis -e : qu\'il croie, à ne pas confondre avec « il croit ».'),
    J('c10-mys-306', 3, T, 'Pour que notre longue recherche en', 'valoir', 'vaille', 'la peine, ouvrons enfin le coffre !', '« Pour que » exprime un but : subjonctif. « Valoir » devient « vaill- » : avec « notre recherche » (elle), qu\'elle en vaille la peine.'),
    J('c10-mys-307', 3, T, 'Il est temps que les enquêteurs, après tant d\'efforts,', 'obtenir', 'obtiennent', 'enfin la clé du mystère.', '« Il est temps que » demande le subjonctif. Le sujet est loin du verbe. « Obtenir » se conjugue comme « venir » : qu\'ils obtiennent.'),
    J('c10-mys-308', 3, T, 'Il faut que la gardienne nous', 'dire', 'dise', 'où se trouve la clé de la tour.', 'Après « il faut que », subjonctif. « Dire » devient « dis- » : avec « la gardienne » (elle), la terminaison est -e.'),
    J('c10-mys-309', 3, T, 'Le capitaine du jeu demande que chaque équipe', 'écrire', 'écrive', 'sa réponse sur un papier plié.', '« Demander que » demande le subjonctif. « Écrire » devient « écriv- » : avec « chaque équipe » (elle), écrive.'),
    J('c10-mys-310', 3, T, 'Il faut que les enfants', 'mettre', 'mettent', 'les indices dans la boîte rouge.', 'Après « il faut que », subjonctif. « Mettre » garde « mett- » : avec « les enfants » (ils), la terminaison est -ent.'),

    // Palier 4 : saisie, « nous » et « vous », « bien que », « avant que »
    J('c10-mys-401', 4, T, 'Il faut que nous', 'être', 'soyons', 'discrets pour ne pas gâcher la surprise.', 'Après « il faut que », subjonctif. « Être » est irrégulier : que nous soyons, sans i après le y.'),
    J('c10-mys-402', 4, T, 'Avant que vous', 'partir', 'partiez', 'sur la piste, vérifiez vos boussoles.', '« Avant que » demande le subjonctif. Avec « vous », la terminaison est -iez : que vous partiez.'),
    J('c10-mys-403', 4, T, 'Bien que nous', 'lire', 'lisions', 'et relisions le message, son sens reste un mystère.', '« Bien que » demande le subjonctif. « Lire » devient « lis- » : avec « nous », la terminaison est -ions, lisions.'),
    J('c10-mys-404', 4, T, 'Il faut que vous', 'voir', 'voyiez', 'ces empreintes de près avec la loupe.', 'Après « il faut que », subjonctif. « Voir » fait « voy- » avec « vous », puis -iez : que vous voyiez, avec y et i.'),
    J('c10-mys-405', 4, T, 'Le professeur veut que vous', 'étudier', 'étudiiez', 'le vieux plan du collège.', '« Vouloir que » demande le subjonctif. Radical « étudi- » et terminaison -iez : deux i se suivent, étudiiez.'),
    J('c10-mys-406', 4, T, 'Avant que nous', 'revenir', 'revenions', 'au club, cachez bien le dernier indice.', '« Avant que » demande le subjonctif. Avec « nous », « revenir » garde « reven- » et prend -ions : revenions.'),
    J('c10-mys-407', 4, T, 'Bien que vous', 'craindre', 'craigniez', 'un peu le noir, vous descendez courageusement à la cave.', '« Bien que » demande le subjonctif. « Craindre » fait « craign- », puis -iez avec « vous » : n\'oublie pas le i après gn, craigniez.'),
    J('c10-mys-408', 4, T, 'Il faut que nous', 'réunir', 'réunissions', 'les indices du jour sur la grande table.', 'Après « il faut que », subjonctif. « Réunir » est comme « finir » : avec « nous », -issions, réunissions.'),
    J('c10-mys-409', 4, T, 'Avant que vous', 'ouvrir', 'ouvriez', 'le coffre, devinez ce qu\'il contient.', '« Avant que » demande le subjonctif. « Ouvrir » se conjugue comme un verbe en -er : avec « vous », -iez, ouvriez.'),
    J('c10-mys-410', 4, T, 'Bien que nous', 'connaître', 'connaissions', 'ce parc, ce jeu de piste nous surprend.', '« Bien que » demande le subjonctif. « Connaître » devient « connaiss- » : avec « nous », -ions, connaissions.')
  ]);

  LettresBank.add('conj-11', [
    // Palier 1 : QCM, participe présent invariable ou adjectif accordé
    A('c11-mys-101', 1, T, 'En', 'observer', 'observant', 'la serrure, Zoé a trouvé une petite rayure.', 'Après « en », c\'est un participe présent (un gérondif) : il ne change jamais et finit par -ant, observant.', ['observants', 'observante', 'observé']),
    A('c11-mys-102', 1, T, 'Grand-père nous a raconté une énigme', 'amuser', 'amusante', 'sur un vieux phare.', 'Le mot décrit une qualité de « une énigme » : c\'est un adjectif, accordé au féminin singulier, amusante.', ['amusant', 'amusantes', 'amusants']),
    A('c11-mys-103', 1, T, 'Les enquêteurs,', 'suivre', 'suivant', 'les traces dans la neige, arrivent au chalet.', 'Le mot est suivi d\'un complément (« les traces ») : c\'est un participe présent, invariable, suivant.', ['suivants', 'suivante', 'suivantes']),
    A('c11-mys-104', 1, T, 'Inès a découvert des indices', 'surprendre', 'surprenants', 'dans le grenier.', 'Le mot dit comment sont « des indices » : c\'est un adjectif, accordé au masculin pluriel, surprenants.', ['surprenant', 'surprenante', 'surprenantes']),
    A('c11-mys-105', 1, T, 'Malo a retrouvé la clé en', 'chercher', 'cherchant', 'sous le vieux tapis.', 'Après « en », c\'est un participe présent : il reste invariable et finit par -ant, cherchant.', ['cherchants', 'cherchante', 'cherché']),
    A('c11-mys-106', 1, T, 'Le détective garde une loupe', 'briller', 'brillante', 'dans sa poche.', 'Le mot décrit « une loupe » : c\'est un adjectif, accordé au féminin singulier, brillante.', ['brillant', 'brillants', 'brillantes']),
    A('c11-mys-107', 1, T, 'Les jumelles,', 'tenir', 'tenant', 'chacune une lampe, descendent à la cave.', 'Le mot est suivi d\'un complément (« une lampe ») : participe présent, invariable même avec « les jumelles ».', ['tenantes', 'tenante', 'tenants']),
    A('c11-mys-108', 1, T, 'Ces codes secrets sont vraiment', 'intéresser', 'intéressants', '!', 'Le mot dit comment sont « ces codes » : c\'est un adjectif, accordé au masculin pluriel, intéressants.', ['intéressant', 'intéressante', 'intéressantes']),
    A('c11-mys-109', 1, T, 'Nous avons trouvé la sortie du labyrinthe en', 'lire', 'lisant', 'attentivement la carte.', 'Après « en », c\'est un participe présent : il ne change pas et finit par -ant, lisant.', ['lisants', 'lisante', 'lu']),
    A('c11-mys-110', 1, T, 'La bibliothécaire nous a montré deux cartes', 'étonner', 'étonnantes', 'du vieux port.', 'Le mot décrit « deux cartes » : c\'est un adjectif, accordé au féminin pluriel, étonnantes.', ['étonnant', 'étonnante', 'étonnants']),

    // Palier 2 : saisie
    A('c11-mys-201', 2, T, 'En', 'ouvrir', 'ouvrant', 'la malle, Léo a découvert un vieux carnet.', 'Après « en », participe présent : il est invariable. On part de « nous ouvrons » et on écrit -ant : ouvrant.'),
    A('c11-mys-202', 2, T, 'Ce club propose des enquêtes', 'captiver', 'captivantes', 'chaque mercredi.', 'Le mot décrit une qualité des « enquêtes » : c\'est un adjectif, accordé au féminin pluriel, captivantes.'),
    A('c11-mys-203', 2, T, 'Les enquêteurs avancent dans le couloir en', 'chuchoter', 'chuchotant', 'pour garder la surprise.', 'Après « en », participe présent : il reste invariable, même avec « les enquêteurs ». On écrit chuchotant.'),
    A('c11-mys-204', 2, T, 'Une lumière', 'scintiller', 'scintillante', 'guide les enfants vers le coffre.', 'Le mot décrit « une lumière » : c\'est un adjectif, accordé au féminin singulier, scintillante.'),
    A('c11-mys-205', 2, T, 'Les jeunes détectives,', 'connaître', 'connaissant', 'bien le quartier, trouvent vite le passage secret.', 'Le mot est suivi d\'un complément (« le quartier ») : participe présent, invariable. Radical de « nous connaissons ».'),
    A('c11-mys-206', 2, T, 'Mina a gagné le concours d\'énigmes en', 'répondre', 'répondant', 'à chaque question.', 'Après « en », participe présent, invariable. On part de « nous répondons » et on écrit -ant : répondant.'),
    A('c11-mys-207', 2, T, 'Les premiers résultats de l\'enquête sont', 'encourager', 'encourageants', '.', 'Le mot dit comment sont « les résultats » : adjectif, au masculin pluriel. On garde le e après le g : encourageants.'),
    A('c11-mys-208', 2, T, 'Les gardiennes,', 'sourire', 'souriant', 'aux visiteurs, ouvrent la salle des cartes.', 'Le mot est suivi d\'un complément (« aux visiteurs ») : participe présent, invariable même au féminin pluriel.'),
    A('c11-mys-209', 2, T, 'Ma tante écrit des histoires', 'passionner', 'passionnantes', 'sur des objets disparus.', 'Le mot décrit une qualité des « histoires » : c\'est un adjectif, accordé au féminin pluriel, passionnantes.'),
    A('c11-mys-210', 2, T, 'Les enfants,', 'dessiner', 'dessinant', 'le plan du jardin, repèrent une cachette.', 'Le mot est suivi d\'un complément (« le plan ») : c\'est un participe présent, invariable, dessinant.'),

    // Palier 3 : saisie, participe ou adjectif avec des sujets au pluriel
    A('c11-mys-301', 3, T, 'Les équipes', 'respecter', 'respectant', 'les règles du jeu gagnent un badge doré.', 'Le mot est suivi d\'un complément (« les règles ») : participe présent, invariable même après « les équipes ».'),
    A('c11-mys-302', 3, T, 'Les loupes', 'grossir', 'grossissantes', 'du club sont rangées dans un tiroir.', 'Le mot décrit une qualité des « loupes » : c\'est un adjectif, accordé au féminin pluriel, grossissantes.'),
    A('c11-mys-303', 3, T, 'Les deux amies,', 'croire', 'croyant', 'avoir trouvé la clé, sautent de joie.', 'Le mot est suivi d\'un complément (« avoir trouvé la clé ») : participe présent, invariable. Radical de « nous croyons ».'),
    A('c11-mys-304', 3, T, 'Les dernières énigmes du livre sont', 'dérouter', 'déroutantes', 'pour les plus jeunes.', 'Le mot dit comment sont « les énigmes » : c\'est un adjectif, accordé au féminin pluriel, déroutantes.'),
    A('c11-mys-305', 3, T, 'Les détectives,', 'voir', 'voyant', 'la porte entrouverte, entrent sans bruit.', 'Le mot est suivi d\'un complément (« la porte ») : participe présent, invariable. Radical de « nous voyons » : voyant.'),
    A('c11-mys-306', 3, T, 'Une carte aux couleurs', 'éclater', 'éclatantes', 'était cachée sous le plancher.', 'Le mot décrit « les couleurs » : c\'est un adjectif, accordé au féminin pluriel avec couleurs, éclatantes.'),
    A('c11-mys-307', 3, T, 'Les filles du club,', 'espérer', 'espérant', 'trouver un nouvel indice, fouillent la bibliothèque.', 'Le mot est suivi d\'un complément (« trouver un nouvel indice ») : participe présent, invariable, espérant.'),
    A('c11-mys-308', 3, T, 'Des lanternes', 'clignoter', 'clignotantes', 'balisent le parcours du jeu de piste.', 'Le mot décrit une qualité des « lanternes » : c\'est un adjectif, accordé au féminin pluriel, clignotantes.'),
    A('c11-mys-309', 3, T, 'Les traces de pas,', 'mener', 'menant', 'toutes vers le vieux puits, ont guidé les enquêtrices jusqu\'au trésor.', 'Le mot est suivi d\'un complément (« vers le vieux puits ») : participe présent, invariable, même après « les traces ».'),
    A('c11-mys-310', 3, T, 'Mes cousines sont des enquêtrices très', 'exiger', 'exigeantes', 'avec les indices.', '« Très » montre une qualité : adjectif, accordé avec « enquêtrices ». On garde le e après le g : exigeantes.'),

    // Palier 4 : saisie, les paires qui changent d'orthographe
    A('c11-mys-401', 4, T, 'Cette longue marche dans les collines était vraiment', 'fatiguer', 'fatigante', 'pour nos jambes.', 'Le mot décrit une qualité de « cette marche » : adjectif, accordé. L\'adjectif s\'écrit sans u : fatigante.'),
    A('c11-mys-402', 4, T, 'Les enfants montaient vite,', 'fatiguer', 'fatiguant', 'leurs parents sur le chemin du phare.', 'Le mot est suivi d\'un complément (« leurs parents ») : participe présent, invariable, avec le u du verbe : fatiguant.'),
    A('c11-mys-403', 4, T, 'Le jour', 'précéder', 'précédant', 'la chasse au trésor, nous avons préparé les énigmes.', 'Suivi d\'un complément (« la chasse au trésor »), c\'est un participe présent, invariable, en -ant : précédant.'),
    A('c11-mys-404', 4, T, 'Nous avons relu les indices de la semaine', 'précéder', 'précédente', 'pour retrouver la piste.', 'Le mot décrit « la semaine » : c\'est un adjectif, accordé au féminin. L\'adjectif s\'écrit en -ent : précédente.'),
    A('c11-mys-405', 4, T, 'Son explication était tout à fait', 'convaincre', 'convaincante', ': le mystère était résolu.', 'Le mot décrit « son explication » : adjectif, accordé au féminin. L\'adjectif garde le c : convaincante.'),
    A('c11-mys-406', 4, T, 'En', 'convaincre', 'convainquant', 'le gardien, nous avons pu visiter la tour.', 'Après « en », participe présent, invariable. Il s\'écrit avec qu, comme « nous convainquons » : convainquant.'),
    A('c11-mys-407', 4, T, 'Les deux pièces', 'communiquer', 'communicantes', 'du manoir cachaient un passage secret.', 'Le mot décrit une qualité des « pièces » : adjectif, accordé au féminin pluriel. Il s\'écrit avec c : communicantes.'),
    A('c11-mys-408', 4, T, 'Les enquêteurs,', 'communiquer', 'communiquant', 'par messages codés, échangent leurs indices.', 'Le mot montre une action avec un complément (« par messages codés ») : participe présent, invariable, avec qu.'),
    A('c11-mys-409', 4, T, 'Ce message à l\'encre invisible est vraiment', 'intriguer', 'intrigant', '!', 'Le mot décrit une qualité du « message » : c\'est un adjectif. L\'adjectif s\'écrit sans u : intrigant.'),
    A('c11-mys-410', 4, T, 'Les détectives,', 'naviguer', 'naviguant', 'd\'île en île, cherchent le phare dessiné sur la carte.', 'Le mot montre une action avec un complément (« d\'île en île ») : participe présent, invariable, avec le u : naviguant.')
  ]);

  // Terre 12 : toutes les cartes mélangées
  const P = LettresBank.form('conj-12', 'conj-present');
  const I = LettresBank.form('conj-12', 'conj-imparfait');
  const F = LettresBank.form('conj-12', 'conj-futur');
  const E = LettresBank.form('conj-12', 'e-er');
  const C = LettresBank.form('conj-12', 'passe-compose');
  const D = LettresBank.form('conj-12', 'conditionnel');
  const O = LettresBank.form('conj-12', 'imperatif');
  const S = LettresBank.form('conj-12', 'passe-simple');
  const Q2 = LettresBank.form('conj-12', 'plus-que-parfait');
  const J2 = LettresBank.form('conj-12', 'subjonctif');
  const A2 = LettresBank.form('conj-12', 'participes');

  LettresBank.add('conj-12', [
    // Palier 1 : QCM
    P('c12-mys-101', 1, T, 'En ce moment, les enquêteurs', 'interroger', 'interrogent', 'le boulanger sur le vélo égaré, et il répond volontiers.', '« En ce moment » et « il répond » indiquent le présent. Avec « les enquêteurs » (ils), la terminaison est -ent.', ['interrogeaient', 'interrogeront', 'interroge']),
    I('c12-mys-102', 1, T, 'Autrefois, dans ce manoir, les enfants', 'jouer', 'jouaient', 'au Fantôme de Canterville chaque dimanche.', '« Autrefois » et « chaque dimanche » : une habitude passée, donc l\'imparfait. Avec « les enfants » (ils), -aient.', ['jouent', 'joueront', 'jouait']),
    F('c12-mys-103', 1, T, 'Demain, quand tu arriveras, je te', 'montrer', 'montrerai', 'la carte au trésor.', '« Demain » et « quand tu arriveras » annoncent le futur. Avec « je », c\'est -rai, sans s : je montrerai.', ['montrerais', 'montre', 'montreras']),
    E('c12-mys-104', 1, T, 'Pour', 'décoder', 'décoder', 'ce message, Zoé utilise une grille.', 'Après la préposition « pour », le verbe reste à l\'infinitif. Remplace par « vendre » : on écrit -er, décoder.', ['décodé', 'décodait', 'décodez']),
    C('c12-mys-105', 1, T, 'Hier, Malo a', 'découvrir', 'découvert', 'une trappe sous le tapis du salon.', '« Hier » et l\'auxiliaire « a » forment le passé composé. Au féminin on dit « découverte » : le participe est découvert.', ['découvri', 'découvrit', 'découvrir']),
    D('c12-mys-106', 1, T, 'Si j\'avais une loupe magique, je', 'lire', 'lirais', 'les messages invisibles.', '« Si j\'avais » appelle le conditionnel. « Lire » perd son e final, puis prend -ais avec « je » : je lirais.', ['lirai', 'lis', 'lirait']),
    O('c12-mys-107', 1, T, '', 'prendre', 'Prends', 'ta lampe et suis-moi au grenier !', 'On parle à une personne (« ta lampe ») : impératif avec « tu ». « Prendre » n\'est pas en -er : il garde son s, prends.', ['Prend', 'Prendre', 'Prendras']),
    S('c12-mys-108', 1, T, 'Soudain, l\'enquêtrice', 'ouvrir', 'ouvrit', 'la boîte et poussa un cri de joie.', '« Soudain » et « poussa » racontent une action brève : passé simple. « Ouvrir » fait -it avec « elle » : ouvrit.', ['ouvrait', 'ouvre', 'ouvrira']),
    Q2('c12-mys-109', 1, T, 'Le matin du rallye, Inès découvrit que son frère', 'être ou avoir', 'avait', 'emprunté sa boussole la veille.', '« La veille » : l\'emprunt précède la découverte, c\'est le plus-que-parfait. « Emprunter » prend avoir : avait.', ['était', 'étais', 'avaient']),
    J2('c12-mys-110', 1, T, 'Il faut que vous', 'venir', 'veniez', 'voir cette drôle d\'empreinte.', 'Après « il faut que », subjonctif. Avec « vous », « venir » garde « ven- » et prend -iez : que vous veniez.', ['venez', 'viendrez', 'viennent']),

    // Palier 2 : saisie
    A2('c12-mys-201', 2, T, 'En', 'traverser', 'traversant', 'le jardin, nous avons trouvé une plume dorée.', 'Après « en », c\'est un participe présent : il ne change jamais et finit par -ant, traversant.'),
    P('c12-mys-202', 2, T, 'Ce mois-ci, tu', 'remplir', 'remplis', 'ton carnet d\'indices, et il est presque plein.', '« Ce mois-ci » et « il est » indiquent le présent. « Remplir » est comme « finir » : avec « tu », remplis.'),
    I('c12-mys-203', 2, T, 'Quand il était petit, mon grand-père', 'collectionner', 'collectionnait', 'les énigmes des journaux.', '« Quand il était petit » décrit une habitude passée : imparfait. Avec « mon grand-père » (il), -ait.'),
    F('c12-mys-204', 2, T, 'L\'été prochain, quand nous irons au phare, nous', 'chercher', 'chercherons', 'le trésor du gardien.', '« L\'été prochain » et « nous irons » annoncent le futur. Avec « nous », l\'infinitif prend -ons : chercherons.'),
    E('c12-mys-205', 2, T, 'Les enfants ont', 'fouiller', 'fouillé', 'le grenier pendant une heure.', 'Après l\'auxiliaire « ont », c\'est un participe passé. Remplace par « vendu » : on écrit -é, fouillé.'),
    C('c12-mys-206', 2, T, 'Ce matin, les enquêtrices sont', 'venir', 'venues', 'au club avec une surprise.', '« Sont » forme le passé composé avec être : le participe s\'accorde avec « les enquêtrices », au féminin pluriel.'),
    D('c12-mys-207', 2, T, 'Si nous trouvions la bonne clé, nous', 'ouvrir', 'ouvririons', 'enfin le vieux coffre.', '« Si nous trouvions » appelle le conditionnel. Infinitif « ouvrir » et terminaison -ions : nous ouvririons.'),
    O('c12-mys-208', 2, T, 'Les enfants,', 'regarder', 'regardez', 'bien ces traces avec vos loupes !', 'On parle à plusieurs enfants (« vos loupes ») : impératif avec « vous », sans sujet : regardez, en -ez.'),
    S('c12-mys-209', 2, T, 'Ce jour-là, les deux amis', 'trouver', 'trouvèrent', 'une clé dorée au fond de la fontaine et la montrèrent au club.', '« Ce jour-là » et « montrèrent » : passé simple. Verbe en -er avec « ils » : -èrent, trouvèrent.'),
    J2('c12-mys-210', 2, T, 'Pour que tu', 'comprendre', 'comprennes', 'le code, je vais te donner un indice.', '« Pour que » exprime un but : subjonctif. « Comprendre » devient « comprenn- » : avec « tu », comprennes.'),

    // Palier 3 : saisie
    Q2('c12-mys-301', 3, T, 'Quand le gardien est revenu, les visiteuses', 'être ou avoir', 'étaient', 'déjà reparties vers la salle des cartes.', '« Déjà » : elles sont reparties avant son retour, c\'est le plus-que-parfait. « Repartir » prend être : étaient, et reparties s\'accorde.'),
    A2('c12-mys-302', 3, T, 'Les lanternes,', 'éclairer', 'éclairant', 'le chemin, guident les enquêteurs.', 'Le mot est suivi d\'un complément (« le chemin ») : participe présent, invariable même après « les lanternes ».'),
    P('c12-mys-303', 3, T, 'En ce moment, vous', 'faire', 'faites', 'un plan du manoir, et nous vous aidons.', '« En ce moment » et « nous vous aidons » indiquent le présent. « Faire » est irrégulier : vous faites, et non vous faisez.'),
    I('c12-mys-304', 3, T, 'À cette époque, nous', 'commencer', 'commencions', 'chaque partie par une énigme.', '« À cette époque » décrit une habitude passée : imparfait. Avec « nous », -ions ; devant le i, pas de cédille.'),
    F('c12-mys-305', 3, T, 'Quand tu seras grande, tu', 'devenir', 'deviendras', 'une enquêtrice célèbre.', '« Quand tu seras grande » annonce le futur. « Devenir » change de radical, « deviendr- » : tu deviendras.'),
    E('c12-mys-306', 3, T, 'Vous', 'cacher', 'cachez', 'le message, puis vous effacez vos traces.', '« Vous effacez » est au présent : « vous » demande la terminaison -ez. Comme « vous prenez » : cachez.'),
    D('c12-mys-307', 3, T, 'À ta place, je', 'courir', 'courrais', 'vite montrer cet indice à la bibliothécaire.', '« À ta place » imagine une situation : conditionnel. « Courir » prend deux r, celui du radical et celui de -rais : je courrais.'),
    O('c12-mys-308', 3, T, '', 'être', 'Soyez', 'attentifs, les enfants : votre indice est tout près !', 'On parle à plusieurs enfants (« votre indice ») : impératif avec « vous ». « Être » est irrégulier : soyez.'),
    S('c12-mys-309', 3, T, 'Tout à coup, nous', 'entendre', 'entendîmes', 'une petite clochette et courûmes au jardin.', '« Tout à coup » et « courûmes » : passé simple. Avec « nous », « entendre » prend -îmes, avec un accent.'),
    C('c12-mys-310', 3, T, 'Hier, mes cousins ont', 'peindre', 'peint', 'des flèches pour le jeu de piste.', '« Hier » et « ont » forment le passé composé. Au féminin on dit « peinte » : le participe est peint, en -int.'),

    // Palier 4 : saisie, pièges
    J2('c12-mys-401', 4, T, 'Bien que nous', 'avoir', 'ayons', 'peu d\'indices, nous gardons le sourire.', '« Bien que » demande le subjonctif. « Avoir » est irrégulier : que nous ayons, sans i après le y.'),
    A2('c12-mys-402', 4, T, 'Les deux empreintes sont', 'différer', 'différentes', ': elles viennent de deux bottes.', 'Le mot décrit les empreintes : c\'est un adjectif, accordé au féminin pluriel. L\'adjectif s\'écrit en -ent : différentes.'),
    Q2('c12-mys-403', 4, T, 'Les jumelles racontèrent qu\'elles s\'', 'être ou avoir', 'étaient', 'cachées derrière le rideau la veille.', '« La veille » : plus-que-parfait. « Se cacher » est un verbe en « se » : il prend être, à l\'imparfait, s\'étaient.'),
    F('c12-mys-404', 4, T, 'Demain, c\'est promis, je', 'revenir', 'reviendrai', 'avec la clé du grenier et nous ouvrirons enfin la malle.', '« Demain, c\'est promis » et « ouvrirons » : un futur certain. Avec « je », la terminaison est -rai, sans s : je reviendrai.'),
    D('c12-mys-405', 4, T, 'Si j\'étais détective, je', 'résoudre', 'résoudrais', 'les énigmes du quartier.', '« Si j\'étais » appelle le conditionnel, avec -rais : je résoudrais. Remplace par « nous » : nous résoudrions.'),
    E('c12-mys-406', 4, T, 'Voici tous les indices qu\'il nous a fallu', 'rassembler', 'rassembler', 'pour résoudre l\'énigme.', 'Piège : « a fallu » n\'est pas suivi d\'un participe, il sous-entend « rassembler les indices ». Remplace par « prendre » : il nous a fallu prendre, donc rassembler.'),
    I('c12-mys-407', 4, T, 'Chaque été, il y a longtemps, nous', 'envoyer', 'envoyions', 'des messages codés à nos cousins du village.', '« Chaque été, il y a longtemps » : habitude passée, imparfait. Radical « envoy- » plus -ions : le y est suivi d\'un i, envoyions.'),
    S('c12-mys-408', 4, T, 'Ce jour-là, les enfants', 'venir', 'vinrent', 'au musée et découvrirent la salle secrète.', '« Ce jour-là » et « découvrirent » : passé simple. « Venir » fait « vin- » : avec « ils », vinrent.'),
    P('c12-mys-409', 4, T, 'Ces jours-ci, ma sœur', 'appeler', 'appelle', 'son amie chaque soir, et elles comparent leurs indices.', '« Ces jours-ci » et « elles comparent » indiquent le présent. « Appeler » double son l devant -e : appelle.'),
    O('c12-mys-410', 4, T, 'Le coffre est dans le grenier, Malo :', 'aller', 'vas', '-y avec ta lampe !', 'On parle à Malo : impératif avec « tu ». Devant « y », « va » prend un s pour la liaison : vas-y.')
  ]);
})();
