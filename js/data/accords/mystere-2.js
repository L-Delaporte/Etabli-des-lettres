/** Thème mystere : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mystere';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-mys-101', 1, T, 'Les deux enquêtrices sont', 'arriver', 'arrivées', 'devant la vieille bibliothèque du village.', 'Avec « être », le participe s\'accorde avec le sujet « les deux enquêtrices », féminin pluriel : arrivées.', ['arrivé', 'arrivés', 'arriver']),
    E('a5-mys-102', 1, T, 'Le petit détective est', 'monter', 'monté', 'au grenier avec sa lampe de poche.', 'Le sujet « le petit détective » est masculin singulier : avec « être », le participe reste « monté », sans e ni s.', ['montée', 'montés', 'monter']),
    E('a5-mys-103', 1, T, 'La clé du coffre est', 'tomber', 'tombée', 'derrière le grand buffet du salon.', 'Qui est-ce qui est tombé ? « La clé », féminin singulier : avec « être », le participe prend un e, tombée.', ['tombé', 'tombés', 'tomber']),
    E('a5-mys-104', 1, T, 'Les indices sont', 'rester', 'restés', 'bien à l\'abri sous le tapis du salon.', 'Le sujet « les indices » est masculin pluriel : avec « être », le participe prend un s, restés.', ['resté', 'restées', 'rester']),
    E('a5-mys-105', 1, T, 'Ma cousine Zoé est', 'devenir', 'devenue', 'la championne des énigmes de l\'école.', 'Le sujet « ma cousine Zoé » est féminin singulier : avec « être », on ajoute un e au participe, devenue.', ['devenu', 'devenues', 'devenir']),
    E('a5-mys-106', 1, T, 'Les jumeaux sont', 'sortir', 'sortis', 'du musée avec un plan très mystérieux.', 'Qui est-ce qui est sorti ? « Les jumeaux », masculin pluriel : avec « être », le participe prend un s, sortis.', ['sorti', 'sorties', 'sortir']),
    E('a5-mys-107', 1, T, 'La solution de l\'énigme est', 'venir', 'venue', 'd\'une élève de CM2.', 'Le sujet est « la solution », féminin singulier : avec « être », le participe de « venir » prend un e, venue.', ['venu', 'venues', 'venir']),
    E('a5-mys-108', 1, T, 'Le chat disparu est', 'revenir', 'revenu', 'tout seul à la maison ce matin.', 'Le sujet « le chat disparu » est masculin singulier : avec « être », le participe s\'écrit « revenu ».', ['revenue', 'revenus', 'revenir']),
    E('a5-mys-109', 1, T, 'Les deux sœurs sont', 'descendre', 'descendues', 'à la cave pour suivre le jeu de piste.', 'Le sujet « les deux sœurs » est féminin pluriel : avec « être », le participe prend -es, descendues.', ['descendu', 'descendus', 'descendre']),
    E('a5-mys-110', 1, T, 'Les filles sont', 'partir', 'parties', 'les premières sur la piste.', 'Qui est-ce qui est parti ? « Les filles », féminin pluriel : avec « être », on ajoute -es au participe, parties.', ['parti', 'partis', 'partir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-mys-201', 2, T, 'Hier, Capucine est', 'aller', 'allée', 'à la mairie pour un grand jeu de piste.', 'Le sujet « Capucine » est une fille, féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-mys-202', 2, T, 'Toute la nuit, les loupes de la détective sont', 'rester', 'restées', 'sur la table du bureau.', 'Qui est-ce qui est resté ? « Les loupes » (de la détective), féminin pluriel : avec « être », on écrit restées.'),
    E('a5-mys-203', 2, T, 'Le détective Hugo est', 'retourner', 'retourné', 'sur les lieux de l\'énigme.', 'Le sujet « le détective Hugo » est masculin singulier : avec « être », le participe reste « retourné ».'),
    E('a5-mys-204', 2, T, 'La petite boîte à secrets est', 'tomber', 'tombée', 'du haut de l\'étagère.', 'Qui est-ce qui est tombé ? « La petite boîte », féminin singulier : avec « être », on ajoute un e, tombée.'),
    E('a5-mys-205', 2, T, 'Sans faire de bruit, les jeunes enquêteurs sont', 'entrer', 'entrés', 'dans la salle des archives.', 'Le sujet « les jeunes enquêteurs » est masculin pluriel : avec « être », le participe prend un s, entrés.'),
    E('a5-mys-206', 2, T, 'Mes deux amies d\'enfance sont', 'venir', 'venues', 'm\'aider à déchiffrer le code secret.', 'Le chef du sujet est « mes deux amies », féminin pluriel : avec « être », le participe de « venir » devient venues.'),
    E('a5-mys-207', 2, T, 'Le mystère du collier est', 'devenir', 'devenu', 'le sujet préféré de toute la classe.', 'Le chef est « le mystère », masculin singulier : avec « être », le participe reste « devenu », sans e ni s.'),
    E('a5-mys-208', 2, T, 'Ce matin, Inès est', 'partir', 'partie', 'à la recherche du trésor caché.', 'Qui est-ce qui est parti ? « Inès », une fille, féminin singulier : avec « être », le participe prend un e.'),
    E('a5-mys-209', 2, T, 'Les cartes au trésor sont', 'arriver', 'arrivées', 'par la poste dans une enveloppe dorée.', 'Le sujet « les cartes au trésor » est féminin pluriel : avec « être », le participe prend -es, arrivées.'),
    E('a5-mys-210', 2, T, 'Le gardien du musée est', 'monter', 'monté', 'vérifier la vitrine du dernier étage.', 'Le sujet « le gardien du musée » est masculin singulier : avec « être », le participe s\'écrit « monté ».'),

    // Palier 3 : saisie, nous, vous, je, elles, naître, sujet avec un complément
    E('a5-mys-301', 3, T, 'Léa et moi, nous sommes', 'arriver', 'arrivées', 'les premières au rendez-vous des détectives.', '« Les premières » montre que « nous » désigne deux filles, féminin pluriel : avec « être », on écrit arrivées.'),
    E('a5-mys-302', 3, T, 'Clara et Mila, vous êtes', 'venir', 'venues', 'résoudre l\'énigme du phare ?', '« Vous » désigne Clara et Mila, deux filles, féminin pluriel : avec « être », le participe devient venues.'),
    E('a5-mys-303', 3, T, '« Je suis', 'aller', 'allée', 'jusqu\'au vieux puits », raconte fièrement Louise.', 'Ici, « je », c\'est Louise, une fille, féminin singulier : avec « être », le participe prend un e, allée.'),
    E('a5-mys-304', 3, T, 'Notre club des enquêteurs est', 'naître', 'né', 'un mercredi de pluie, dans la cabane du jardin.', 'Le chef est « notre club », masculin singulier : le participe de « naître » est « né », sans e ni s.'),
    E('a5-mys-305', 3, T, 'Les pages du vieux carnet sont', 'tomber', 'tombées', 'une à une sur le parquet.', 'Qui est-ce qui est tombé ? « Les pages » (du carnet), féminin pluriel : avec « être », on écrit tombées.'),
    E('a5-mys-306', 3, T, 'La bande des quatre enquêteurs est', 'partir', 'partie', 'tôt sur la piste du trésor.', 'Le chef du sujet est « la bande », féminin singulier, pas « enquêteurs » : avec « être », on écrit partie.'),
    E('a5-mys-307', 3, T, 'Nous sommes', 'sortir', 'sortis', ', Tom et moi, avec une loupe et un carnet.', '« Nous », c\'est Tom et moi : avec un garçon dans le groupe, on accorde au masculin pluriel, sortis.'),
    E('a5-mys-308', 3, T, 'Les invitations au jeu de piste sont', 'parvenir', 'parvenues', 'à toute la classe.', 'Le chef du sujet est « les invitations », féminin pluriel : avec « être », le participe devient parvenues.'),
    E('a5-mys-309', 3, T, 'Après une longue promenade, elles sont enfin', 'revenir', 'revenues', 'du parc avec trois nouveaux indices.', 'Le sujet « elles » est féminin pluriel. « Enfin » se glisse entre « sont » et le participe, mais on accorde : revenues.'),
    E('a5-mys-310', 3, T, 'Grâce à ce jeu, mes deux cousines sont', 'devenir', 'devenues', 'expertes en codes secrets.', 'Le sujet « mes deux cousines » est féminin pluriel : avec « être », on ajoute -es au participe, devenues.'),

    // Palier 4 : saisie, pièges (inversion, masculin et féminin, « qui », complément trompeur, vous de politesse)
    E('a5-mys-401', 4, T, 'Dans le grenier sont', 'rester', 'restées', 'deux malles fermées à clé.', 'Le sujet est après le verbe : qui est-ce qui est resté ? « Deux malles », féminin pluriel : restées.'),
    E('a5-mys-402', 4, T, 'La détective et son assistant sont', 'arriver', 'arrivés', 'juste à temps pour ouvrir le coffre.', 'Le sujet réunit un nom féminin et un nom masculin : le participe se met au masculin pluriel, arrivés.'),
    E('a5-mys-403', 4, T, 'Les enquêtrices qui sont', 'venir', 'venues', 'ce matin ont trouvé la clé.', '« Qui » remplace « les enquêtrices », féminin pluriel : avec « être », le participe s\'écrit venues.'),
    E('a5-mys-404', 4, T, 'Le chapeau du détective et sa loupe sont', 'tomber', 'tombés', 'dans la fontaine du parc.', 'Deux sujets, « le chapeau » (masculin) et « sa loupe » (féminin) : on accorde au masculin pluriel, tombés.'),
    E('a5-mys-405', 4, T, 'Hier soir, la loupe de mes cousins était', 'rester', 'restée', 'sur la table.', 'Piège : le chef du sujet est « la loupe », féminin singulier, pas « mes cousins » : on écrit restée.'),
    E('a5-mys-406', 4, T, 'À midi, mes deux grands frères seront déjà', 'partir', 'partis', 'sur la piste du trésor.', 'Le temps change, mais la règle reste : avec « être », on accorde avec « mes deux grands frères », partis.'),
    E('a5-mys-407', 4, T, 'Où sont', 'passer', 'passées', 'les pièces du puzzle ? se demande Noé.', 'Le sujet est après le verbe : qui est-ce qui est passé ? « Les pièces », féminin pluriel : passées.'),
    E('a5-mys-408', 4, T, 'Chaque enquêtrice est', 'entrer', 'entrée', 'dans la salle avec son propre indice.', 'Après « chaque », le sujet est au singulier : « chaque enquêtrice » est féminin singulier, donc entrée.'),
    E('a5-mys-409', 4, T, 'Vous êtes', 'arriver', 'arrivé', ', monsieur le détective, juste avant la pluie.', 'Piège : ce « vous » de politesse parle à un seul monsieur, masculin singulier : on écrit arrivé, sans s.'),
    E('a5-mys-410', 4, T, 'C\'est par ce passage secret que les deux chattes sont', 'sortir', 'sorties', 'du jardin.', 'Le sujet est « les deux chattes », féminin pluriel : avec « être », le participe prend -es, sorties.')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, la réponse à « quoi ? » est après le verbe, ou il n'y en a pas : pas d'accord
    H('a6-mys-101', 1, T, 'Comme Sherlock Holmes, la détective a', 'examiner', 'examiné', 'les traces.', 'Elle a examiné quoi ? « les traces », placées après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['examinée', 'examinés', 'examiner']),
    H('a6-mys-102', 1, T, 'Les élèves ont', 'résoudre', 'résolu', 'l\'énigme du sphinx en dix minutes.', 'Ils ont résolu quoi ? « l\'énigme », placée après : avec « avoir », pas d\'accord, on écrit « résolu ».', ['résolus', 'résolue', 'résoudre']),
    H('a6-mys-103', 1, T, 'Mon frère a', 'cacher', 'caché', 'un message codé dans le pot de fleurs.', 'Il a caché quoi ? « un message codé », placé après le verbe : avec « avoir », le participe reste « caché ».', ['cachée', 'cachés', 'cacher']),
    H('a6-mys-104', 1, T, 'Nos voisines ont', 'retrouver', 'retrouvé', 'le vélo disparu derrière la haie.', 'Avec « avoir », on n\'accorde pas avec le sujet « nos voisines ». Le vélo est placé après : retrouvé.', ['retrouvées', 'retrouvés', 'retrouver']),
    H('a6-mys-105', 1, T, 'Sami a', 'déchiffrer', 'déchiffré', 'la carte au trésor avant tout le monde.', 'Il a déchiffré quoi ? « la carte au trésor », placée après le verbe : avec « avoir », pas d\'accord.', ['déchiffrée', 'déchiffrés', 'déchiffrer']),
    H('a6-mys-106', 1, T, 'Les enquêteurs ont', 'interroger', 'interrogé', 'le jardinier au sujet de la clé perdue.', 'Ils ont interrogé qui ? « le jardinier », placé après le verbe : avec « avoir », le participe ne change pas.', ['interrogés', 'interrogée', 'interroger']),
    H('a6-mys-107', 1, T, 'L\'équipe bleue a', 'gagner', 'gagné', 'le grand jeu de piste de l\'été.', 'Elle a gagné quoi ? « le grand jeu de piste », placé après : avec « avoir », le participe reste « gagné ».', ['gagnée', 'gagnés', 'gagner']),
    H('a6-mys-108', 1, T, 'Hier, Margot a', 'écrire', 'écrit', 'une lettre à l\'encre invisible.', 'Elle a écrit quoi ? « une lettre », placée après le verbe : avec « avoir », le participe reste « écrit ».', ['écrite', 'écrits', 'écrire']),
    H('a6-mys-109', 1, T, 'Les filles du club ont', 'chercher', 'cherché', 'le Fantôme de Canterville partout.', 'Elles ont cherché quoi ? « le Fantôme », placé après : avec « avoir », pas d\'accord avec le sujet, cherché.', ['cherchées', 'cherchés', 'chercher']),
    H('a6-mys-110', 1, T, 'Tu as', 'ouvrir', 'ouvert', 'le coffre grâce au code secret.', 'Tu as ouvert quoi ? « le coffre », placé après le verbe : avec « avoir », le participe reste « ouvert ».', ['ouverte', 'ouverts', 'ouvrir']),

    // Palier 2 : saisie, pas d'accord, participes plus difficiles
    H('a6-mys-201', 2, T, 'Les détectives ont', 'suivre', 'suivi', 'les empreintes jusqu\'au vieux puits.', 'Ils ont suivi quoi ? « les empreintes », placées après le verbe : avec « avoir », pas d\'accord, suivi.'),
    H('a6-mys-202', 2, T, 'Ma tante a', 'découvrir', 'découvert', 'une porte secrète derrière la bibliothèque.', 'Elle a découvert quoi ? « une porte secrète », placée après : avec « avoir », le participe ne change pas.'),
    H('a6-mys-203', 2, T, 'Nous avons', 'comprendre', 'compris', 'le message grâce à un petit miroir.', 'Nous avons compris quoi ? « le message », placé après le verbe : avec « avoir », le participe reste « compris ».'),
    H('a6-mys-204', 2, T, 'Les petites enquêtrices ont', 'prendre', 'pris', 'des photos de chaque indice.', 'Avec « avoir », pas d\'accord avec le sujet. Elles ont pris quoi ? « des photos », placées après : pris.'),
    H('a6-mys-205', 2, T, 'Julie a', 'mettre', 'mis', 'des gants pour ne laisser aucune empreinte.', 'Elle a mis quoi ? « des gants », placés après le verbe : avec « avoir », le participe reste « mis ».'),
    H('a6-mys-206', 2, T, 'Les jumelles ont', 'lire', 'lu', 'tous les romans policiers de la bibliothèque.', 'Elles ont lu quoi ? « tous les romans », placés après : avec « avoir », pas d\'accord avec le sujet, lu.'),
    H('a6-mys-207', 2, T, 'Le maître a', 'préparer', 'préparé', 'une chasse au trésor dans toute l\'école.', 'Il a préparé quoi ? « une chasse au trésor », placée après le verbe : avec « avoir », pas d\'accord.'),
    H('a6-mys-208', 2, T, 'Elles ont', 'rire', 'ri', 'en découvrant la solution de la devinette.', 'Le verbe « rire » n\'a pas de réponse à « quoi ? » : avec « avoir », le participe reste « ri », sans e ni s.'),
    H('a6-mys-209', 2, T, 'Lisa a', 'faire', 'fait', 'une découverte étonnante sous le vieux tapis.', 'Elle a fait quoi ? « une découverte », placée après le verbe : avec « avoir », le participe reste « fait ».'),
    H('a6-mys-210', 2, T, 'Mes parents ont', 'dire', 'dit', 'le mot de passe à voix basse.', 'Ils ont dit quoi ? « le mot de passe », placé après le verbe : avec « avoir », le participe reste « dit ».'),

    // Palier 3 : saisie, la réponse à « quoi ? » est placée avant (que, la, l', les) : accord
    H('a6-mys-301', 3, T, 'La clé que Léon a', 'trouver', 'trouvée', 'ouvre le vieux coffre du grenier.', 'Léon a trouvé quoi ? « que », qui remplace « la clé », placé avant : accord au féminin singulier, trouvée.'),
    H('a6-mys-302', 3, T, 'Les indices que nous avons', 'rassembler', 'rassemblés', 'tiennent dans une petite boîte.', 'Nous avons rassemblé quoi ? « que », c\'est-à-dire « les indices », placé avant : masculin pluriel.'),
    H('a6-mys-303', 3, T, 'Cette énigme, Chloé l\'a', 'résoudre', 'résolue', 'en un clin d\'œil.', 'Chloé a résolu quoi ? « l\' », qui remplace « cette énigme », placé avant : accord au féminin singulier.'),
    H('a6-mys-304', 3, T, 'Les cartes au trésor, le maître les a', 'cacher', 'cachées', 'dans la cour.', 'Il a caché quoi ? « les », qui remplace « les cartes », placé avant : accord au féminin pluriel, cachées.'),
    H('a6-mys-305', 3, T, 'Le code secret que tu as', 'inventer', 'inventé', 'est vraiment malin.', 'Tu as inventé quoi ? « que », c\'est-à-dire « le code secret », masculin singulier : le participe reste « inventé ».'),
    H('a6-mys-306', 3, T, 'Les traces de pas que la détective a', 'photographier', 'photographiées', 'mènent au jardin.', 'Elle a photographié quoi ? « que », qui remplace « les traces », placé avant : accord au féminin pluriel.'),
    H('a6-mys-307', 3, T, 'Ces deux loupes, je les ai', 'recevoir', 'reçues', 'pour mon anniversaire.', 'J\'ai reçu quoi ? « les », qui remplace « ces deux loupes », placé avant : accord au féminin pluriel, reçues.'),
    H('a6-mys-308', 3, T, 'La lettre mystérieuse que Paul a', 'écrire', 'écrite', 'est signée d\'une chouette.', 'Paul a écrit quoi ? « que », c\'est-à-dire « la lettre », placé avant : accord au féminin singulier, écrite.'),
    H('a6-mys-309', 3, T, 'Les objets disparus, la gardienne les a', 'ranger', 'rangés', 'dans une vitrine.', 'Elle a rangé quoi ? « les », qui remplace « les objets », placé avant : accord au masculin pluriel, rangés.'),
    H('a6-mys-310', 3, T, 'La porte secrète, nous l\'avons', 'ouvrir', 'ouverte', 'avec une petite clé dorée.', 'Nous avons ouvert quoi ? « l\' », qui remplace « la porte secrète », placé avant : accord au féminin, ouverte.'),

    // Palier 4 : saisie, accord avec la réponse placée avant, dans des phrases trompeuses
    H('a6-mys-401', 4, T, 'Les énigmes que Lina nous a', 'proposer', 'proposées', 'étaient très drôles.', '« Nous » ne répond pas à « quoi ? ». Lina a proposé quoi ? « que », c\'est-à-dire « les énigmes » : proposées.'),
    H('a6-mys-402', 4, T, 'Le carnet des enquêtrices, Hugo l\'a', 'oublier', 'oublié', 'sur un banc du parc.', 'Hugo a oublié quoi ? « l\' », qui remplace « le carnet », masculin singulier : le participe reste « oublié ».'),
    H('a6-mys-403', 4, T, 'Combien d\'énigmes as-tu', 'résoudre', 'résolues', 'depuis le début du jeu de piste ?', 'Tu as résolu quoi ? « combien d\'énigmes », placées avant le verbe : accord au féminin pluriel, résolues.'),
    H('a6-mys-404', 4, T, 'Le stylo et la règle que la détective a', 'examiner', 'examinés', 'portent les mêmes empreintes.', '« Que » remplace un nom masculin et un nom féminin, placés avant : accord au masculin pluriel, examinés.'),
    H('a6-mys-405', 4, T, 'Des indices, la détective en a', 'trouver', 'trouvé', 'trois sous le vieux tapis.', 'Piège : « en » est placé avant, mais il ne fait pas accorder le participe. Avec « avoir », on écrit trouvé.'),
    H('a6-mys-406', 4, T, 'Toutes ces devinettes, c\'est mon oncle qui les a', 'inventer', 'inventées', '.', 'Mon oncle a inventé quoi ? « les », qui remplace « ces devinettes », placé avant : accord au féminin pluriel.'),
    H('a6-mys-407', 4, T, 'La solution, personne ne l\'avait', 'deviner', 'devinée', 'avant Clara.', 'Personne n\'avait deviné quoi ? « l\' », qui remplace « la solution », placé avant : accord au féminin, devinée.'),
    H('a6-mys-408', 4, T, 'Les photos du vieux manoir que les enquêteurs ont', 'prendre', 'prises', 'sont un peu floues.', 'Ils ont pris quoi ? « que », c\'est-à-dire « les photos », et non « le manoir » : accord au féminin pluriel, prises.'),
    H('a6-mys-409', 4, T, 'Les messages codés que mes amis et moi avons', 'envoyer', 'envoyés', 'restent un mystère pour nos parents.', 'Nous avons envoyé quoi ? « que », c\'est-à-dire « les messages codés », placé avant : masculin pluriel.'),
    H('a6-mys-410', 4, T, 'Quelle énigme as-tu', 'préférer', 'préférée', 'pendant le jeu de piste ?', 'Tu as préféré quoi ? « quelle énigme », placée avant le verbe : accord au féminin singulier, préférée.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples qui s'accordent et quelques couleurs venant d'un nom
    K('a7-mys-101', 1, T, 'Arsène Lupin porte un chapeau', 'noir', 'noir', 'et un costume élégant.', '« Noir » est une couleur simple : elle s\'accorde avec « un chapeau », masculin singulier, et ne change pas.', ['noire', 'noirs', 'noires']),
    K('a7-mys-102', 1, T, 'Sur la carte du jeu de piste, des croix', 'vert', 'vertes', 'marquent les cachettes.', '« Vert » est une couleur simple : elle s\'accorde avec « des croix », féminin pluriel, et prend -es.', ['vert', 'verts', 'verte']),
    K('a7-mys-103', 1, T, 'L\'enquêtrice note tout dans un carnet aux pages', 'blanc', 'blanches', '.', '« Blanc » s\'accorde avec « les pages », féminin pluriel : au féminin, il devient « blanche », ici blanches.', ['blancs', 'blanche', 'blanc']),
    K('a7-mys-104', 1, T, 'Le code secret est écrit sur des enveloppes', 'orange', 'orange', 'collées sous la table.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des enveloppes ».', ['oranges', 'orangent', 'orangs']),
    K('a7-mys-105', 1, T, 'Les loupes du club ont des manches', 'marron', 'marron', 'en bois verni.', '« Marron » est d\'abord un fruit, la châtaigne : cette couleur vient d\'un nom et reste invariable.', ['marrons', 'marronnes', 'marronne']),
    K('a7-mys-106', 1, T, 'Une plume', 'violet', 'violette', 'dépasse du vieux livre de la bibliothèque.', '« Violet » s\'accorde avec « une plume », féminin singulier : il double son t et prend un e, violette.', ['violet', 'violets', 'violettes']),
    K('a7-mys-107', 1, T, 'Les indices sont rangés dans des boîtes', 'bleu', 'bleues', 'numérotées.', '« Bleu » est une couleur simple : elle s\'accorde avec « des boîtes », féminin pluriel, et prend -es.', ['bleu', 'bleus', 'bleue']),
    K('a7-mys-108', 1, T, 'Les deux enquêteurs portent des imperméables', 'vert', 'verts', 'les jours de pluie.', '« Vert » est une couleur simple : elle s\'accorde avec « des imperméables », masculin pluriel, et prend un s.', ['vert', 'verte', 'vertes']),
    K('a7-mys-109', 1, T, 'Le coffre du jeu de piste a des boutons', 'blanc', 'blancs', 'qui brillent.', '« Blanc » est une couleur simple : elle s\'accorde avec « des boutons », masculin pluriel, et prend un s.', ['blanc', 'blanche', 'blanches']),
    K('a7-mys-110', 1, T, 'Le hibou en peluche du club a de grandes ailes', 'brun', 'brunes', '.', '« Brun » est une couleur simple : elle s\'accorde avec « des ailes », féminin pluriel, et prend -es.', ['brun', 'bruns', 'brune']),

    // Palier 2 : saisie, couleurs simples
    K('a7-mys-201', 2, T, 'Les enquêtrices suivent des flèches', 'bleu', 'bleues', 'peintes sur les arbres du parc.', '« Bleu » est une couleur simple : elle s\'accorde avec « des flèches », féminin pluriel, et prend -es.'),
    K('a7-mys-202', 2, T, 'Devant la maison aux volets clos, on aperçoit une camionnette', 'blanc', 'blanche', 'garée sous le tilleul.', '« Blanc » s\'accorde avec « une camionnette », féminin singulier : au féminin, il devient « blanche ».'),
    K('a7-mys-203', 2, T, 'Le message est caché sous une pierre', 'noir', 'noire', 'au bord du chemin.', '« Noir » est une couleur simple : elle s\'accorde avec « une pierre », féminin singulier, et prend un e.'),
    K('a7-mys-204', 2, T, 'Les deux détectives portent des écharpes', 'violet', 'violettes', 'pour se reconnaître.', '« Violet » s\'accorde avec « des écharpes », féminin pluriel : il double son t et prend -es, violettes.'),
    K('a7-mys-205', 2, T, 'L\'indice suivant est écrit à l\'encre', 'vert', 'verte', 'sur le mur de la cabane.', '« Vert » est une couleur simple : elle s\'accorde avec « l\'encre », féminin singulier, et prend un e.'),
    K('a7-mys-206', 2, T, 'Deux chatons', 'gris', 'gris', 'jouent avec la pelote disparue.', '« Gris » s\'accorde avec « deux chatons », masculin pluriel : il finit déjà par s, donc il ne change pas.'),
    K('a7-mys-207', 2, T, 'Mila découvre des empreintes', 'rouge', 'rouges', 'de peinture sur le carrelage.', '« Rouge » est une couleur simple : elle s\'accorde avec « des empreintes », féminin pluriel, et prend un s.'),
    K('a7-mys-208', 2, T, 'Les capes', 'jaune', 'jaunes', 'de l\'équipe des enquêteurs se voient de loin.', '« Jaune » est une couleur simple : elle s\'accorde avec « les capes », féminin pluriel, et prend un s.'),
    K('a7-mys-209', 2, T, 'Sous le banc, Théo ramasse des gants de laine', 'brun', 'bruns', 'oubliés.', '« Brun » s\'accorde avec « des gants », masculin pluriel, et non avec « laine » : il prend un s, bruns.'),
    K('a7-mys-210', 2, T, 'Les cartes du jeu portent des chiffres', 'blanc', 'blancs', 'sur un fond sombre.', '« Blanc » s\'accorde avec « des chiffres », masculin pluriel : il prend simplement un s, blancs.'),

    // Palier 3 : saisie, couleurs venant d'un nom (invariables) et rose, mauve, fauve, écarlate (qui s'accordent)
    K('a7-mys-301', 3, T, 'La détective range ses notes dans des pochettes', 'orange', 'orange', 'bien rangées.', '« Orange » vient du nom d\'un fruit : cette couleur ne s\'accorde pas, même avec « des pochettes ».'),
    K('a7-mys-302', 3, T, 'Les enquêteurs du club portent des casquettes', 'marron', 'marron', 'toutes pareilles.', '« Marron » vient du nom d\'un fruit, la châtaigne : cette couleur ne prend ni e ni s.'),
    K('a7-mys-303', 3, T, 'Les indices sont notés sur des fiches', 'citron', 'citron', 'faciles à repérer.', '« Citron » est le nom d\'un fruit : la couleur qui en vient ne s\'accorde pas avec « des fiches ».'),
    K('a7-mys-304', 3, T, 'Les pages du vieux livre des énigmes sont', 'crème', 'crème', '.', '« Crème » est d\'abord un nom (la crème du lait) : cette couleur reste invariable, même après « sont ».'),
    K('a7-mys-305', 3, T, 'Les volets', 'turquoise', 'turquoise', 'de la maison cachent un indice.', '« Turquoise » est le nom d\'une pierre : la couleur qui en vient ne prend pas de s avec « les volets ».'),
    K('a7-mys-306', 3, T, 'La clé ouvre une boîte remplie de rubans', 'rose', 'roses', '.', '« Rose » vient d\'une fleur, mais c\'est une exception : il s\'accorde avec « des rubans » et prend un s.'),
    K('a7-mys-307', 3, T, 'Le magicien du jeu de piste porte des gants', 'mauve', 'mauves', 'et un chapeau pointu.', '« Mauve » vient d\'une fleur, mais il fait partie des exceptions : il s\'accorde avec « des gants ».'),
    K('a7-mys-308', 3, T, 'Le chien de la détective a de longues oreilles', 'fauve', 'fauves', '.', '« Fauve » fait partie des couleurs qui s\'accordent : il prend un s avec « des oreilles », au pluriel.'),
    K('a7-mys-309', 3, T, 'Les rideaux', 'émeraude', 'émeraude', 'du salon cachent une porte secrète.', '« Émeraude » est le nom d\'une pierre précieuse : cette couleur reste invariable avec « les rideaux ».'),
    K('a7-mys-310', 3, T, 'Les deux enveloppes sont fermées par des cachets', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : il prend un s avec « des cachets », au pluriel.'),

    // Palier 4 : saisie, couleurs composées (invariables) et pièges
    K('a7-mys-401', 4, T, 'Le club offre aux gagnants des badges', 'bleu clair', 'bleu clair', 'en forme de loupe.', '« Bleu clair » est une couleur faite de deux mots : elle reste invariable, même avec « des badges ».'),
    K('a7-mys-402', 4, T, 'La détective a des yeux', 'vert foncé', 'vert foncé', 'et un sourire malin.', 'Avec deux mots, « vert foncé », la couleur ne s\'accorde pas avec « des yeux » : ni s, ni e.'),
    K('a7-mys-403', 4, T, 'Les flèches', 'rouge vif', 'rouge vif', 'mènent tout droit au trésor caché.', '« Rouge vif » est une couleur composée de deux mots : elle reste invariable, même avec « les flèches ».'),
    K('a7-mys-404', 4, T, 'Les lettres anciennes sont rangées dans des enveloppes', 'gris perle', 'gris perle', '.', '« Gris perle » est une couleur composée : invariable, elle ne prend pas de e malgré « des enveloppes ».'),
    K('a7-mys-405', 4, T, 'Les maillots de l\'équipe ont des rayures', 'bleu', 'bleues', 'et jaunes.', 'Chaque rayure a une seule couleur : « bleu » est simple et s\'accorde avec « des rayures », bleues.'),
    K('a7-mys-406', 4, T, 'Les membres du club agitent des fanions', 'bleu', 'bleu', 'et blanc, deux couleurs sur chaque fanion.', 'Piège : chaque fanion est à la fois bleu et blanc. Les deux couleurs vont ensemble : « bleu » reste invariable.'),
    K('a7-mys-407', 4, T, 'Les deux détectives ont les cheveux', 'châtain', 'châtains', 'et les yeux noisette.', 'Piège : « châtain » fait penser à la châtaigne, mais c\'est un vrai adjectif de couleur : il s\'accorde, châtains.'),
    K('a7-mys-408', 4, T, 'Après la course au trésor, les joues de Jade sont toutes', 'rose', 'roses', '.', '« Rose » vient d\'une fleur, mais c\'est une exception qui s\'accorde : avec « les joues », on écrit roses.'),
    K('a7-mys-409', 4, T, 'Les deux comédiennes du jeu de piste portent des perruques', 'vert pomme', 'vert pomme', '.', '« Vert pomme » est une couleur composée de deux mots : elle reste invariable avec « des perruques ».'),
    K('a7-mys-410', 4, T, 'Sous la loupe, les fils trouvés sur la porte sont', 'bleu marine', 'bleu marine', '.', '« Bleu marine » est une couleur composée : elle reste invariable, même avec « les fils » au pluriel.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-mys-101', 1, T, 'Le livre de l\'énigme compte', '80', 'quatre-vingts', 'pages.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingt']),
    N('a8-mys-102', 1, T, 'Le jeu de piste réunit', '300', 'trois cents', 'enfants du quartier.', '« Cent » est multiplié par trois et termine le nombre : il prend un s, trois cents.', ['trois cent', 'trois cens', 'trois centes']),
    N('a8-mys-103', 1, T, 'Le détective relève', '90', 'quatre-vingt-dix', 'empreintes dans le grand hall.', '« Vingt » est suivi de « dix » : il ne termine pas le nombre, donc pas de s, quatre-vingt-dix.', ['quatre-vingts-dix', 'quatre-vingt dix', 'quatre-vingts dix']),
    N('a8-mys-104', 1, T, 'Le trésor est caché à', '500', 'cinq cents', 'pas du vieux chêne.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinqs cents', 'cinq cens']),
    N('a8-mys-105', 1, T, 'Le château mystérieux a plus de', '1 000', 'mille', 'ans.', '« Mille » ne prend jamais de s, et on n\'écrit pas « un » devant : plus de mille ans.', ['milles', 'un mille', 'mile']),
    N('a8-mys-106', 1, T, 'La salle des archives contient', '800', 'huit cents', 'dossiers secrets.', '« Cent » est multiplié par huit et termine le nombre : il prend un s, huit cents.', ['huit cent', 'huits cents', 'huit cens']),
    N('a8-mys-107', 1, T, 'Le puzzle de l\'énigme compte', '700', 'sept cents', 'pièces.', '« Cent » est multiplié par sept et termine le nombre : il prend un s, sept cents.', ['sept cent', 'septs cents', 'sept cens']),
    N('a8-mys-108', 1, T, 'Le grand jeu de piste de la ville attire', '4 000', 'quatre mille', 'visiteurs chaque été.', '« Mille » ne prend jamais de s, même multiplié par quatre : on écrit « quatre mille ».', ['quatre milles', 'quatres mille', 'quatre-milles']),
    N('a8-mys-109', 1, T, 'Notre club d\'enquêteurs a résolu', '102', 'cent deux', 'énigmes depuis sa création.', 'On n\'écrit pas « un » devant « cent ». « Cent » est suivi de « deux » : il ne prend pas de s.', ['cents deux', 'un cent deux', 'cent deuxs']),
    N('a8-mys-110', 1, T, 'Le carnet du détective a', '120', 'cent vingt', 'pages remplies d\'indices.', '« Vingt » n\'est pas multiplié ici, et « cent » est suivi d\'un nombre : aucun s, cent vingt.', ['cent vingts', 'cents vingt', 'cent-vingts']),

    // Palier 2 : saisie, vingt et cent seuls ou suivis d'un nombre, mille
    N('a8-mys-201', 2, T, 'Le vieux coffre du grenier pèse près de', '200', 'deux cents', 'kilos.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.'),
    N('a8-mys-202', 2, T, 'La maison au passage secret porte le numéro', '83', 'quatre-vingt-trois', '.', '« Vingt » est suivi de « trois » : il ne termine pas le nombre, donc pas de s, quatre-vingt-trois.'),
    N('a8-mys-203', 2, T, 'Le jeu de piste fait', '600', 'six cents', 'mètres de long.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.'),
    N('a8-mys-204', 2, T, 'La bibliothèque de la ville possède', '2 000', 'deux mille', 'romans policiers.', '« Mille » ne prend jamais de s, même quand il est multiplié par deux : deux mille.'),
    N('a8-mys-205', 2, T, 'L\'énigme du jour tient en', '160', 'cent soixante', 'mots seulement.', 'On n\'écrit pas « un » devant « cent ». Suivi de « soixante », « cent » ne termine pas le nombre : pas de s.'),
    N('a8-mys-206', 2, T, 'Il faut monter', '180', 'cent quatre-vingts', 'marches pour atteindre le sommet du phare.', '« Cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : il prend un s.'),
    N('a8-mys-207', 2, T, 'La carte au trésor indique', '310', 'trois cent dix', 'pas vers le nord.', '« Cent » est suivi de « dix » : il ne termine pas le nombre et ne prend donc pas de s.'),
    N('a8-mys-208', 2, T, 'Le vieux recueil compte', '99', 'quatre-vingt-dix-neuf', 'énigmes à résoudre.', '« Vingt » est suivi de « dix-neuf » : pas de s, et des traits d\'union entre tous les mots.'),
    N('a8-mys-209', 2, T, 'Le collier disparu vaut plus de', '5 000', 'cinq mille', 'euros.', '« Mille » ne prend jamais de s : on écrit « cinq mille », sans s à la fin.'),
    N('a8-mys-210', 2, T, 'Le jeu de piste cache', '21', 'vingt et un', 'indices dans le parc.', 'Pour 21, on écrit « vingt et un » avec « et », sans trait d\'union (ou vingt-et-un depuis 1990). « Un » va avec « indices », masculin.'),

    // Palier 3 : saisie, nombres plus longs et dates
    N('a8-mys-301', 3, T, 'Le livre des énigmes contient', '480', 'quatre cent quatre-vingts', 'devinettes.', '« Cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-mys-302', 3, T, 'La course d\'orientation du collège mesure', '1 300', 'mille trois cents', 'mètres.', 'Pas de « un » devant « mille ». « Cent », multiplié par trois, termine le nombre : trois cents.', { variants: ['treize cents', 'treize-cents'] }),
    N('a8-mys-303', 3, T, 'Le premier roman de Sherlock Holmes paraît en', '1887', 'mille huit cent quatre-vingt-sept', '.', '« Mille » ne change pas, et « cent » et « vingt » sont suivis d\'autres nombres : aucun s.', { variants: ['dix-huit cent quatre-vingt-sept', 'dix-huit-cent-quatre-vingt-sept'] }),
    N('a8-mys-304', 3, T, 'Le labyrinthe du parc mesure', '220', 'deux cent vingt', 'mètres de long.', '« Cent » est multiplié par deux mais suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié.'),
    N('a8-mys-305', 3, T, 'Le musée des objets retrouvés expose', '3 200', 'trois mille deux cents', 'trouvailles.', '« Mille » reste invariable. « Cent », multiplié par deux, termine le nombre : il prend un s.'),
    N('a8-mys-306', 3, T, 'L\'enquête du collier dure', '280', 'deux cent quatre-vingts', 'jours.', '« Cent » est suivi d\'un nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-mys-307', 3, T, 'La salle des coffres contient', '405', 'quatre cent cinq', 'clés différentes.', '« Cent » est multiplié par quatre, mais suivi de « cinq » : il ne prend pas de s.'),
    N('a8-mys-308', 3, T, 'Le grand concours d\'énigmes réunit', '9 280', 'neuf mille deux cent quatre-vingts', 'joueurs.', '« Mille » est invariable, « cent » est suivi d\'un nombre : pas de s. « Quatre-vingts » termine le nombre : s.'),
    N('a8-mys-309', 3, T, 'Le premier roman d\'Agatha Christie paraît en', '1920', 'mille neuf cent vingt', '.', '« Mille » reste invariable. « Cent » est suivi de « vingt », et « vingt » n\'est pas multiplié : aucun s.', { variants: ['dix-neuf cent vingt', 'dix-neuf-cent-vingt'] }),
    N('a8-mys-310', 3, T, 'Le coffre du jeu de piste contient', '760', 'sept cent soixante', 'pièces en chocolat.', '« Cent » est suivi de « soixante » : il ne termine pas le nombre et ne prend pas de s.'),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, et un, et une, cent un)
    N('a8-mys-401', 4, T, 'Le concours d\'énigmes du journal reçoit', '80 000', 'quatre-vingt mille', 'réponses par an.', 'Piège : devant « mille », « vingt » ne termine pas le nombre. Il ne prend donc pas de s, quatre-vingt mille.'),
    N('a8-mys-402', 4, T, 'Plus de', '200 000', 'deux cent mille', 'personnes jouent chaque année à ce jeu d\'énigmes.', 'Piège : « cent » est suivi de « mille », il ne termine pas le nombre. Pas de s, et « mille » reste invariable.'),
    N('a8-mys-403', 4, T, 'Le grand puzzle de la carte au trésor compte', '1800', 'mille huit cents', 'pièces.', '« Cent » est multiplié par huit et termine le nombre : il prend un s, mille huit cents.', { variants: ['dix-huit cents', 'dix-huit-cents'] }),
    N('a8-mys-404', 4, T, 'Le carnet secret de Margot compte', '71', 'soixante et onze', 'pages.', 'Comme « vingt et un », on écrit « soixante et onze » avec « et », sans trait d\'union. Depuis 1990, on peut aussi écrire soixante-et-onze.'),
    N('a8-mys-405', 4, T, 'La grande carte au trésor compte', '2 080', 'deux mille quatre-vingts', 'cases.', '« Mille » est invariable. « Vingt », multiplié par quatre, termine le nombre : il prend un s.'),
    N('a8-mys-406', 4, T, 'Le dernier indice est caché dans la chambre', '101', 'cent un', 'de l\'hôtel.', 'Pas de « un » devant « cent », et pas de « et » : on écrit « cent un », sans s. L\'écriture traditionnelle ne met pas de trait d\'union ; depuis 1990, on peut aussi écrire cent-un.'),
    N('a8-mys-407', 4, T, 'Les romans d\'Agatha Christie se sont vendus à plus de', '2 000 000 000', 'deux milliards', 'd\'exemplaires.', 'Piège : « milliard » n\'est pas un nombre comme « mille », c\'est un nom : il prend un s, deux milliards.'),
    N('a8-mys-408', 4, T, 'Le vieux registre du château contient', '581', 'cinq cent quatre-vingt-un', 'noms.', '« Cent » et « vingt » sont suivis d\'autres nombres : aucun s. Pas de « et » après quatre-vingt.'),
    N('a8-mys-409', 4, T, 'Le jeu de piste dure exactement', '41', 'quarante et une', 'minutes.', 'Piège : « minutes » est un nom féminin, alors « un » devient « une » : quarante et une minutes.'),
    N('a8-mys-410', 4, T, 'La réponse de l\'énigme se trouve à la page', '200', 'deux cent', 'du vieux grimoire.', 'Piège : ici, le nombre indique un rang, la deux-centième page. Employé ainsi, « cent » ne prend pas de s.')
  ]);
})();
