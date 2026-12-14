/** Thème mythes : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'mythes';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-myt-101', 1, T, 'Selon le Ramayana, Sita est', 'naître', 'née', 'd\'un sillon de la terre.', 'Le sujet « Sita » est une princesse, féminin singulier : avec « être », le participe prend un e, née.', ['né', 'nées', 'naître']),
    E('a5-myt-102', 1, T, 'Le jeune Thésée est', 'arriver', 'arrivé', 'à Athènes pour retrouver son père Égée.', 'Qui est-ce qui est arrivé ? « Le jeune Thésée », masculin singulier : avec « être », le participe reste « arrivé ».', ['arrivée', 'arrivés', 'arriver']),
    E('a5-myt-103', 1, T, 'Au printemps, Perséphone est', 'retourner', 'retournée', 'auprès de sa mère Déméter.', 'Le sujet « Perséphone » est féminin singulier : avec « être », le participe s\'accorde et prend un e, retournée.', ['retourné', 'retournés', 'retourner']),
    E('a5-myt-104', 1, T, 'Les Argonautes sont', 'partir', 'partis', 'chercher la Toison d\'or à bord de l\'Argo.', 'Le sujet « les Argonautes » est masculin pluriel : avec « être », le participe prend un s, partis.', ['parti', 'parties', 'partir']),
    E('a5-myt-105', 1, T, 'Les Muses sont', 'venir', 'venues', 'chanter au mariage de Cadmos et d\'Harmonie.', 'Qui est-ce qui est venu ? « Les Muses », féminin pluriel : avec « être », le participe prend -es, venues.', ['venu', 'venus', 'venir']),
    E('a5-myt-106', 1, T, 'Le dieu Odin est', 'monter', 'monté', 'sur Sleipnir, son cheval à huit pattes.', 'Le sujet « le dieu Odin » est masculin singulier : avec « être », le participe reste « monté », sans e ni s.', ['montée', 'montés', 'monter']),
    E('a5-myt-107', 1, T, 'La messagère Iris est', 'descendre', 'descendue', 'de l\'Olympe en glissant sur l\'arc-en-ciel.', 'Le sujet « la messagère Iris » est féminin singulier : avec « être », on ajoute un e au participe, descendue.', ['descendu', 'descendues', 'descendre']),
    E('a5-myt-108', 1, T, 'Les corbeaux d\'Odin sont', 'revenir', 'revenus', 'à Asgard avant la nuit.', 'Le sujet « les corbeaux d\'Odin » est masculin pluriel : avec « être », le participe prend un s, revenus.', ['revenu', 'revenues', 'revenir']),
    E('a5-myt-109', 1, T, 'Les Néréides sont', 'rester', 'restées', 'près du navire Argo pour le guider entre les rochers.', 'Qui est-ce qui est resté ? « Les Néréides », des nymphes de la mer, féminin pluriel : le participe prend -es.', ['resté', 'restés', 'rester']),
    E('a5-myt-110', 1, T, 'Le petit Hermès est', 'sortir', 'sorti', 'de son berceau le jour même de sa naissance.', 'Le sujet « le petit Hermès » est masculin singulier : avec « être », le participe s\'écrit « sorti ».', ['sortie', 'sortis', 'sortir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-myt-201', 2, T, 'Le cheval ailé Pégase est', 'devenir', 'devenu', 'une constellation du ciel d\'automne.', 'Le sujet « le cheval ailé Pégase » est masculin singulier : avec « être », le participe reste « devenu ».'),
    E('a5-myt-202', 2, T, 'Pour les Égyptiens, la première colline est', 'sortir', 'sortie', 'des eaux immenses du Noun.', 'Qui est-ce qui est sorti ? « La première colline », féminin singulier : avec « être », le participe prend un e.'),
    E('a5-myt-203', 2, T, 'Grâce à Loki, la déesse Idunn est', 'revenir', 'revenue', 'à Asgard avec ses pommes de jeunesse.', 'Le sujet est « la déesse Idunn », pas « Loki » : il est féminin singulier, donc le participe s\'écrit « revenue ».'),
    E('a5-myt-204', 2, T, 'Après son long voyage, Ulysse est', 'retourner', 'retourné', 'dans son île d\'Ithaque.', 'Le sujet « Ulysse » est masculin singulier : avec « être », le participe reste « retourné », sans e ni s.'),
    E('a5-myt-205', 2, T, 'La déesse Aphrodite est', 'naître', 'née', 'de l\'écume de la mer, près de l\'île de Chypre.', 'Le sujet « la déesse Aphrodite » est féminin singulier : le participe de « naître » est « né », ici avec un e, née.'),
    E('a5-myt-206', 2, T, 'Les nymphes de Crète sont', 'venir', 'venues', 'nourrir le petit Zeus de lait et de miel.', 'Le sujet « les nymphes de Crète » est féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-myt-207', 2, T, 'Les Hespérides sont', 'rester', 'restées', 'dans leur jardin pour veiller sur les pommes d\'or.', 'Qui est-ce qui est resté ? « Les Hespérides », des nymphes, féminin pluriel : avec « être », on ajoute -es.'),
    E('a5-myt-208', 2, T, 'Au lever du jour, le dieu Râ est', 'monter', 'monté', 'dans sa barque pour traverser le ciel.', 'Le sujet « le dieu Râ » est masculin singulier : avec « être », le participe reste « monté ».'),
    E('a5-myt-209', 2, T, 'Le dieu Hermès est', 'aller', 'allé', 'chez la nymphe Calypso avec un message de Zeus.', 'Le sujet est « le dieu Hermès », pas « Calypso » : il est masculin singulier, donc le participe s\'écrit « allé ».'),
    E('a5-myt-210', 2, T, 'La déesse Freyja est', 'partir', 'partie', 'dans un char tiré par deux grands chats.', 'Le sujet « la déesse Freyja » est féminin singulier : avec « être », le participe prend un e, partie.'),

    // Palier 3 : saisie, sujet plus loin, « je », « nous », « vous », masculin et féminin ensemble
    E('a5-myt-301', 3, T, '« Je suis', 'venir', 'venue', 'vous apporter un message de Zeus », annonce la déesse Iris.', '« Je », c\'est la déesse Iris : avec « être », le participe se met au féminin singulier, venue.'),
    E('a5-myt-302', 3, T, 'Les chevaux du char d\'Hélios sont', 'sortir', 'sortis', 'de leur écurie dès l\'aube.', 'Le sujet est « les chevaux », pas « le char » : il est masculin pluriel, donc le participe prend un s, sortis.'),
    E('a5-myt-303', 3, T, 'Hermès et Iris sont', 'descendre', 'descendus', 'de l\'Olympe pour porter les messages des dieux.', 'Le sujet réunit un dieu et une déesse : avec un masculin et un féminin, le participe va au masculin pluriel.'),
    E('a5-myt-304', 3, T, '« Nous, les neuf Muses, nous sommes', 'descendre', 'descendues', 'du mont Hélicon pour chanter ! »', '« Nous » désigne les neuf Muses, féminin pluriel : avec « être », le participe prend -es, descendues.'),
    E('a5-myt-305', 3, T, '« Ô reine Pénélope, vous êtes', 'rester', 'restée', 'fidèle à Ulysse pendant vingt ans ! »', 'Ici, « vous » désigne une seule personne, la reine Pénélope : le participe est au féminin singulier, restée.'),
    E('a5-myt-306', 3, T, 'Un jour, Thor et Loki, avec la jeune Röskva et son frère Thialfi, sont', 'partir', 'partis', 'au pays des géants.', 'Qui est-ce qui est parti ? Thor, Loki et leurs deux jeunes compagnons : une fille et des garçons ensemble donnent le masculin pluriel, partis.'),
    E('a5-myt-307', 3, T, 'Grâce à Aphrodite, la statue du sculpteur Pygmalion est', 'devenir', 'devenue', 'une vraie jeune femme.', 'Le sujet est « la statue », pas « Pygmalion » : il est féminin singulier, donc le participe s\'écrit « devenue ».'),
    E('a5-myt-308', 3, T, '« Nous sommes', 'arriver', 'arrivés', 'en Colchide ! » s\'écrient Jason et ses compagnons.', '« Nous » désigne Jason et ses compagnons, masculin pluriel : avec « être », le participe prend un s, arrivés.'),
    E('a5-myt-309', 3, T, 'Les cygnes qui tirent le char d\'Apollon sont', 'partir', 'partis', 'vers le pays des Hyperboréens.', 'Qui est-ce qui est parti ? « Les cygnes », pas « Apollon » : le sujet est masculin pluriel, partis.'),
    E('a5-myt-310', 3, T, '« Je suis', 'naître', 'née', 'la première, avant mon frère Apollon », raconte Artémis.', '« Je », c\'est la déesse Artémis : avec « être », le participe de « naître » se met au féminin, née.'),

    // Palier 4 : saisie, pièges (sujet inversé, sujet éloigné, masculin et féminin ensemble)
    E('a5-myt-401', 4, T, 'Par le pont Bifröst sont', 'arriver', 'arrivés', 'les dieux et les déesses, en route vers la source d\'Urd.', 'Le sujet est placé après : « les dieux et les déesses ». Masculin et féminin ensemble donnent le masculin pluriel.'),
    E('a5-myt-402', 4, T, '« Artémis et moi, nous sommes', 'partir', 'parties', 'chasser dans les bois d\'Arcadie », raconte la nymphe Callisto.', '« Nous » réunit Artémis et Callisto, qui parle : deux femmes, donc le participe se met au féminin pluriel, parties.'),
    E('a5-myt-403', 4, T, 'Les Muses, filles de Zeus et de Mnémosyne, sont', 'naître', 'nées', 'en Piérie.', 'Le sujet est « les Muses », pas « Zeus » : il est féminin pluriel, donc le participe de « naître » devient « nées ».'),
    E('a5-myt-404', 4, T, '« Vous êtes', 'arriver', 'arrivées', 'juste à temps pour le banquet », dit Zeus aux trois Grâces.', '« Vous » désigne les trois Grâces, à qui Zeus parle : le participe est au féminin pluriel, arrivées.'),
    E('a5-myt-405', 4, T, 'Des larmes du dieu Râ sont', 'naître', 'nées', 'les premières abeilles, racontent les Égyptiens.', 'Le sujet est placé après le verbe : « les premières abeilles », féminin pluriel. Le participe devient « nées ».'),
    E('a5-myt-406', 4, T, '« Je suis', 'retourner', 'retournée', 'en Égypte grâce aux belles paroles de Thot », dit la déesse Tefnout.', '« Je », c\'est la déesse Tefnout, pas Thot : le participe se met au féminin singulier, retournée.'),
    E('a5-myt-407', 4, T, 'Le soir, le char de la déesse Séléné est', 'partir', 'parti', 'à travers le ciel.', 'Le sujet est « le char », pas « la déesse Séléné » : il est masculin singulier, donc le participe reste « parti ».'),
    E('a5-myt-408', 4, T, 'Les filles du géant Atlas, les Pléiades, sont', 'devenir', 'devenues', 'des étoiles du ciel d\'hiver.', 'Le sujet est « les filles », pas « Atlas » : il est féminin pluriel, donc le participe prend -es, devenues.'),
    E('a5-myt-409', 4, T, 'Pénélope et son fils Télémaque sont', 'rester', 'restés', 'à Ithaque en attendant Ulysse.', 'Le sujet réunit Pénélope et Télémaque : avec un féminin et un masculin, le participe va au masculin pluriel.'),
    E('a5-myt-410', 4, T, 'Castor et Pollux ? Ce sont eux qui, selon la légende, sont', 'devenir', 'devenus', 'la constellation des Gémeaux.', 'Le sujet de « sont » est « qui », mis pour « eux », Castor et Pollux : masculin pluriel, devenus. On n\'accorde pas avec « la constellation ».')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, réponse à « quoi ? » après le verbe ou absente : pas d'accord
    H('a6-myt-101', 1, T, 'Le dieu Héphaïstos a', 'forger', 'forgé', 'une armure magnifique pour Achille.', 'Il a forgé quoi ? « une armure », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['forgée', 'forgés', 'forger']),
    H('a6-myt-102', 1, T, 'Les Égyptiens ont', 'dessiner', 'dessiné', 'le dieu Thot avec une tête d\'ibis.', 'Ils ont dessiné quoi ? « le dieu Thot », placé après : avec « avoir », le participe reste « dessiné ».', ['dessinés', 'dessinée', 'dessiner']),
    H('a6-myt-103', 1, T, 'La déesse Athéna a', 'offrir', 'offert', 'un olivier à la ville d\'Athènes.', 'Avec « avoir », on ne regarde pas le sujet. Elle a offert quoi ? « un olivier », placé après : pas d\'accord.', ['offerte', 'offerts', 'offrir']),
    H('a6-myt-104', 1, T, 'Deux nains ont', 'fabriquer', 'fabriqué', 'le marteau de Thor, Mjöllnir.', 'Ils ont fabriqué quoi ? « le marteau », placé après le verbe : avec « avoir », le participe ne change pas.', ['fabriqués', 'fabriquée', 'fabriquer']),
    H('a6-myt-105', 1, T, 'Selon un historien grec, la déesse Isis a', 'découvrir', 'découvert', 'le blé et l\'orge.', 'Elle a découvert quoi ? « le blé et l\'orge », placés après : avec « avoir », le participe reste « découvert ».', ['découverte', 'découverts', 'découvrir']),
    H('a6-myt-106', 1, T, 'Le dieu Apollon a', 'jouer', 'joué', 'de la lyre pour les dieux de l\'Olympe.', 'Avec « avoir », le participe ne s\'accorde pas avec le sujet « Apollon », et rien ne vient avant : on écrit « joué ».', ['jouée', 'joués', 'jouer']),
    H('a6-myt-107', 1, T, 'Le Titan Prométhée a', 'donner', 'donné', 'le feu aux humains.', 'Il a donné quoi ? « le feu », placé après le verbe : avec « avoir », le participe ne s\'accorde pas, donné.', ['donnée', 'donnés', 'donner']),
    H('a6-myt-108', 1, T, 'Le poète Homère a', 'raconter', 'raconté', 'les voyages d\'Ulysse dans l\'Odyssée.', 'Il a raconté quoi ? « les voyages », placés après le verbe : avec « avoir », le participe ne prend pas de s.', ['racontés', 'racontée', 'raconter']),
    H('a6-myt-109', 1, T, 'Le héros Thésée a', 'suivre', 'suivi', 'le fil d\'Ariane pour sortir du labyrinthe.', 'Il a suivi quoi ? « le fil d\'Ariane », placé après le verbe : avec « avoir », le participe reste « suivi ».', ['suivie', 'suivis', 'suivre']),
    H('a6-myt-110', 1, T, 'La déesse Rhéa a', 'cacher', 'caché', 'le petit Zeus dans une grotte de Crète.', 'Avec « avoir », on n\'accorde pas avec le sujet « Rhéa ». Elle a caché qui ? « le petit Zeus », placé après.', ['cachée', 'cachés', 'cacher']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-myt-201', 2, T, 'Les trois Nornes ont', 'arroser', 'arrosé', 'les racines du grand frêne Yggdrasil.', 'Elles ont arrosé quoi ? « les racines », placées après : avec « avoir », pas d\'accord avec le sujet ni avec elles.'),
    H('a6-myt-202', 2, T, 'La déesse Héra a', 'placer', 'placé', 'les cent yeux d\'Argos sur la queue du paon.', 'Elle a placé quoi ? « les cent yeux », placés après le verbe : avec « avoir », le participe reste « placé ».'),
    H('a6-myt-203', 2, T, 'Pendant le banquet, les dieux de l\'Olympe ont', 'manger', 'mangé', 'de l\'ambroisie.', 'Ils ont mangé quoi ? « de l\'ambroisie », placée après : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-myt-204', 2, T, 'La nymphe Calypso a', 'aider', 'aidé', 'Ulysse à construire un radeau.', 'Elle a aidé qui ? « Ulysse », placé après le verbe : avec « avoir », le participe ne s\'accorde pas avec Calypso.'),
    H('a6-myt-205', 2, T, 'Selon les Égyptiens, le dieu Thot a', 'inventer', 'inventé', 'l\'écriture.', 'Il a inventé quoi ? « l\'écriture », placée après le verbe : avec « avoir », le participe reste « inventé ».'),
    H('a6-myt-206', 2, T, 'Odin a', 'boire', 'bu', 'à la source de Mimir pour devenir très sage.', 'Il n\'y a pas de réponse à « quoi ? » placée avant : avec « avoir », le participe de « boire » reste « bu ».'),
    H('a6-myt-207', 2, T, 'Guanyin, la déesse de la Miséricorde, a', 'protéger', 'protégé', 'le moine Tripitaka pendant son voyage.', 'Elle a protégé qui ? « le moine », placé après : avec « avoir », pas d\'accord.'),
    H('a6-myt-208', 2, T, 'Les Égyptiens disent que le dieu Ptah a', 'créer', 'créé', 'le monde par sa parole.', 'Il a créé quoi ? « le monde », placé après le verbe : avec « avoir », le participe reste « créé », avec deux é.'),
    H('a6-myt-209', 2, T, 'Les compagnes d\'Artémis ont', 'courir', 'couru', 'dans les forêts toute la journée.', 'Il n\'y a pas de réponse à « quoi ? », et avec « avoir » on n\'accorde jamais avec le sujet : on écrit « couru ».'),
    H('a6-myt-210', 2, T, 'Persée et Andromède ont', 'avoir', 'eu', 'plusieurs enfants.', 'Ils ont eu quoi ? « plusieurs enfants », placés après le verbe : avec « avoir », le participe reste « eu ».'),

    // Palier 3 : saisie, réponse à « quoi ? » placée avant (que, la, l', les) : accord
    H('a6-myt-301', 3, T, 'La flûte que le dieu Pan a', 'fabriquer', 'fabriquée', 'porte le nom de la nymphe Syrinx.', 'Pan a fabriqué quoi ? « que », c\'est-à-dire « la flûte », placé avant : le participe prend un e.'),
    H('a6-myt-302', 3, T, 'Les pommes que la déesse Idunn a', 'garder', 'gardées', 'dans son coffret rendent les dieux jeunes.', 'Idunn a gardé quoi ? « que », c\'est-à-dire « les pommes », placé avant : accord au féminin pluriel, gardées.'),
    H('a6-myt-303', 3, T, 'La toile que Pénélope a', 'tisser', 'tissée', 'le jour est défaite chaque nuit.', 'Pénélope a tissé quoi ? « que », c\'est-à-dire « la toile », placé avant : le participe prend un e, tissée.'),
    H('a6-myt-304', 3, T, 'Les sandales ailées, Persée les a', 'recevoir', 'reçues', 'des nymphes.', 'Persée a reçu quoi ? « les », qui remplace « les sandales », placé avant : reçu devient « reçues ».'),
    H('a6-myt-305', 3, T, 'Les hiéroglyphes que Thot a', 'inventer', 'inventés', 'servent à écrire les mots sacrés.', 'Thot a inventé quoi ? « que », c\'est-à-dire « les hiéroglyphes », placé avant : accord au masculin pluriel.'),
    H('a6-myt-306', 3, T, 'La chèvre Amalthée, Zeus l\'a', 'remercier', 'remerciée', 'en la plaçant parmi les étoiles.', 'Zeus a remercié qui ? « l\' », qui remplace « la chèvre Amalthée », placé avant : accord au féminin.'),
    H('a6-myt-307', 3, T, 'Le marteau que les nains ont', 'forger', 'forgé', 'revient toujours dans la main de Thor.', 'Ils ont forgé quoi ? « que », c\'est-à-dire « le marteau », masculin singulier : l\'accord ne change rien, forgé.'),
    H('a6-myt-308', 3, T, 'La couronne d\'Ariane, Dionysos l\'a', 'lancer', 'lancée', 'dans le ciel, où elle brille encore.', 'Dionysos a lancé quoi ? « l\' », qui remplace « la couronne », placé avant : le participe prend un e.'),
    H('a6-myt-309', 3, T, 'Les yeux qu\'Héra a', 'placer', 'placés', 'sur la queue du paon brillent au soleil.', 'Héra a placé quoi ? « que », c\'est-à-dire « les yeux », placé avant : accord au masculin pluriel, placés.'),
    H('a6-myt-310', 3, T, 'La médecine, c\'est le centaure Chiron qui l\'a', 'enseigner', 'enseignée', 'au jeune Asclépios.', 'Chiron a enseigné quoi ? « l\' », qui remplace « la médecine », placé avant : le participe prend un e.'),

    // Palier 4 : saisie, pièges (sujet tentant, nom proche du mauvais genre, quel, masculin et féminin)
    H('a6-myt-401', 4, T, 'La lyre d\'Apollon, c\'est le petit Hermès qui l\'a', 'fabriquer', 'fabriquée', 'avec une carapace de tortue.', '« L\' » remplace « la lyre », pas « Apollon » ni « Hermès » : placé avant, il donne l\'accord au féminin.'),
    H('a6-myt-402', 4, T, 'L\'olivier et la chouette, les Athéniens les ont', 'choisir', 'choisis', 'comme symboles d\'Athéna.', '« Les » remplace un nom masculin et un nom féminin : placé avant, il donne l\'accord au masculin pluriel.'),
    H('a6-myt-403', 4, T, 'La Toison d\'or que Jason et ses compagnons ont', 'rapporter', 'rapportée', 'brille comme le soleil.', 'Avec « avoir », on oublie le sujet. Ils ont rapporté quoi ? « que », c\'est-à-dire « la Toison », placé avant.'),
    H('a6-myt-404', 4, T, 'Quels beaux cadeaux les dieux ont', 'offrir', 'offerts', 'aux mariés Cadmos et Harmonie !', 'Ils ont offert quoi ? « quels beaux cadeaux », placés avant le verbe : accord au masculin pluriel, offerts.'),
    H('a6-myt-405', 4, T, 'Des pommes d\'or des Hespérides, Héraclès en a', 'rapporter', 'rapporté', 'trois au roi Eurysthée.', 'Piège : le petit mot placé avant est « en », pas « les ». « En » ne commande pas l\'accord : le participe reste « rapporté ».'),
    H('a6-myt-406', 4, T, 'Ces belles histoires de dieux, les Égyptiens les ont', 'graver', 'gravées', 'sur les murs des temples.', '« Les » remplace « ces belles histoires », pas « dieux » : placé avant, il donne l\'accord au féminin pluriel.'),
    H('a6-myt-407', 4, T, 'Les noms que les Grecs ont', 'donner', 'donnés', 'aux constellations viennent souvent des mythes.', 'Ils ont donné quoi ? « que », c\'est-à-dire « les noms », placé avant : accord au masculin pluriel, donnés.'),
    H('a6-myt-408', 4, T, 'Quelle déesse les Athéniens ont-ils', 'choisir', 'choisie', 'pour protéger leur ville ?', 'Ils ont choisi qui ? « quelle déesse », placée avant le verbe : le participe s\'accorde au féminin singulier.'),
    H('a6-myt-409', 4, T, 'Les douze travaux qu\'Héraclès a', 'devoir', 'dû', 'accomplir le rendent célèbre dans toute la Grèce.', 'Piège : « que » répond à « accomplir quoi ? », pas à « dû ». Il a dû accomplir les travaux : le participe reste « dû ».'),
    H('a6-myt-410', 4, T, 'Le cheval Pégase, Bellérophon l\'a', 'apprivoiser', 'apprivoisé', 'avec une bride d\'or offerte par Athéna.', '« L\' » remplace « le cheval Pégase », masculin singulier, placé avant : l\'accord ne change rien, apprivoisé.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs qui viennent d'un nom
    K('a7-myt-101', 1, T, 'Sur les murs des temples, le dieu Ptah a une peau', 'vert', 'verte', '.', '« Vert » est une couleur simple : elle s\'accorde avec « une peau », féminin singulier, et prend un e.', ['vert', 'verts', 'vertes']),
    K('a7-myt-102', 1, T, 'Le héros Bellérophon chevauche un cheval', 'blanc', 'blanc', 'aux grandes ailes, Pégase.', '« Blanc » est une couleur simple : avec « un cheval », masculin singulier, elle garde sa forme de départ.', ['blanche', 'blancs', 'blanches']),
    K('a7-myt-103', 1, T, 'Le dieu Thor porte une grande barbe', 'roux', 'rousse', 'et un marteau magique.', '« Roux » est une couleur simple : avec « une barbe », féminin singulier, elle devient « rousse ».', ['roux', 'rousses', 'rouse']),
    K('a7-myt-104', 1, T, 'Les chouettes d\'Athéna ont souvent des plumes', 'marron', 'marron', 'et blanches.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des plumes ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-myt-105', 1, T, 'Le dieu égyptien Horus porte une couronne', 'rouge', 'rouge', 'et blanche.', '« Rouge » est une couleur simple : elle s\'accorde avec « une couronne », féminin singulier, et finit déjà par e.', ['rouges', 'rougent', 'rouje']),
    K('a7-myt-106', 1, T, 'La déesse Déméter a des cheveux', 'blond', 'blonds', 'comme les épis de blé.', '« Blond » est une couleur simple : elle s\'accorde avec « des cheveux », masculin pluriel, et prend un s.', ['blond', 'blondes', 'blonde']),
    K('a7-myt-107', 1, T, 'Éos, la déesse de l\'aurore, colore la mer d\'une lumière', 'violet', 'violette', '.', '« Violet » est une couleur simple : avec « une lumière », féminin singulier, il devient « violette ».', ['violet', 'violets', 'violettes']),
    K('a7-myt-108', 1, T, 'L\'arc-en-ciel de la déesse Iris a des bandes', 'jaune', 'jaunes', 'entre le vert et l\'orange.', '« Jaune » est une couleur simple : elle s\'accorde avec « des bandes », féminin pluriel, et prend un s.', ['jaune', 'jaunent', 'jaunâtre']),
    K('a7-myt-109', 1, T, 'Le soir, la barque du dieu Râ colore le ciel de nuages', 'orange', 'orange', '.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des nuages ».', ['oranges', 'orangent', 'orangeux']),
    K('a7-myt-110', 1, T, 'Le poète Homère donne à la déesse Athéna des yeux', 'gris', 'gris', '.', '« Gris » est une couleur simple : avec « des yeux », masculin pluriel, il ne change pas car il finit déjà par s.', ['grise', 'grises', 'grix']),

    // Palier 2 : saisie, couleurs simples et couleurs qui viennent d'un nom
    K('a7-myt-201', 2, T, 'Grâce au dieu Hapi, la crue du Nil laisse une terre', 'noir', 'noire', 'sur les champs.', '« Noir » est une couleur simple : elle s\'accorde avec « une terre », féminin singulier, et prend un e.'),
    K('a7-myt-202', 2, T, 'Gullinkambi, le coq des dieux nordiques, a une crête', 'or', 'or', 'qui brille au soleil.', '« Or » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « une crête ».'),
    K('a7-myt-203', 2, T, 'Les colombes, oiseaux de la déesse Aphrodite, sont souvent', 'blanc', 'blanches', '.', '« Blanc » s\'accorde avec « les colombes », féminin pluriel : au féminin, il devient « blanche », ici blanches.'),
    K('a7-myt-204', 2, T, 'Les Égyptiens taillent des scarabées, symboles du dieu Khépri, dans des pierres', 'vert', 'vertes', '.', '« Vert » est une couleur simple : elle s\'accorde avec « des pierres », féminin pluriel, et prend -es.'),
    K('a7-myt-205', 2, T, 'Sur les peintures égyptiennes, les dieux ont des yeux soulignés de traits', 'noir', 'noirs', '.', '« Noir » est une couleur simple : elle s\'accorde avec « des traits », masculin pluriel, et prend un s.'),
    K('a7-myt-206', 2, T, 'Les peintres égyptiens utilisent des couleurs', 'ocre', 'ocre', 'pour la peau des dieux.', '« Ocre » est le nom d\'une terre colorée : cette couleur vient d\'un nom et ne s\'accorde pas avec « des couleurs ».'),
    K('a7-myt-207', 2, T, 'La déesse Nout, qui forme le ciel, a un corps', 'bleu', 'bleu', 'couvert d\'étoiles.', '« Bleu » est une couleur simple : avec « un corps », masculin singulier, il garde sa forme de départ.'),
    K('a7-myt-208', 2, T, 'Quand Thor lance son marteau, l\'orage gronde sous des nuages', 'gris', 'gris', '.', '« Gris » s\'accorde avec « des nuages », masculin pluriel : il finit déjà par s, donc il ne change pas.'),
    K('a7-myt-209', 2, T, 'Les graines de grenade que goûte Perséphone sont', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les graines », au pluriel, il prend un s.'),
    K('a7-myt-210', 2, T, 'Les cygnes qui tirent le char d\'Apollon ont des becs', 'orange', 'orange', '.', '« Orange » vient du nom d\'un fruit : cette couleur reste invariable, même avec « des becs ».'),

    // Palier 3 : saisie, couleurs composées, couleurs qui viennent d'un nom, et quelques simples
    K('a7-myt-301', 3, T, 'Sur les statues, le dieu Amon a souvent une peau', 'bleu foncé', 'bleu foncé', '.', '« Bleu foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « une peau ».'),
    K('a7-myt-302', 3, T, 'Les yeux de la chouette, l\'oiseau d\'Athéna, sont', 'jaune vif', 'jaune vif', '.', '« Jaune vif » est fait de deux mots : cette couleur reste invariable, même avec « les yeux » au pluriel.'),
    K('a7-myt-303', 3, T, 'Sur les vieux vases grecs, les héros sont des figures', 'noir', 'noires', 'sur un fond orange.', '« Noir » est une couleur simple : elle s\'accorde avec « des figures », féminin pluriel, et prend -es.'),
    K('a7-myt-304', 3, T, 'Les amulettes de l\'œil d\'Horus sont souvent', 'turquoise', 'turquoise', '.', '« Turquoise » est le nom d\'une pierre : cette couleur vient d\'un nom et ne s\'accorde pas avec « les amulettes ».'),
    K('a7-myt-305', 3, T, 'Sur ce vase, Ulysse et ses compagnons portent tous des barbes', 'roux', 'rousses', '.', '« Roux » parle des barbes, pas d\'Ulysse ni de ses compagnons : au féminin pluriel, il devient « rousses ».'),
    K('a7-myt-306', 3, T, 'Aphrodite naît de l\'écume, au milieu de vagues', 'bleu clair', 'bleu clair', '.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des vagues ».'),
    K('a7-myt-307', 3, T, 'Les éclairs de Zeus remplissent le ciel de reflets', 'argent', 'argent', '.', '« Argent » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des reflets ».'),
    K('a7-myt-308', 3, T, 'Les prêtres de la déesse Isis portent des tuniques', 'blanc', 'blanches', 'en lin.', '« Blanc » s\'accorde avec « des tuniques », féminin pluriel : au féminin, il devient « blanche », ici blanches.'),
    K('a7-myt-309', 3, T, 'Selon Hérodote, le phénix a des plumes', 'rouge', 'rouges', 'et d\'autres dorées.', '« Rouge » est une couleur simple : elle s\'accorde avec « des plumes », féminin pluriel, et prend un s.'),
    K('a7-myt-310', 3, T, 'Les nains fabriquent pour la déesse Sif des cheveux', 'or', 'or', 'qui poussent comme de vrais cheveux.', '« Or » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des cheveux ».'),

    // Palier 4 : saisie, pièges (chef éloigné, deux noms, couleur composée après « sont » ou « semblent »)
    K('a7-myt-401', 4, T, 'La crinière et la queue du cheval Pégase sont', 'blanc', 'blanches', '.', 'Le chef est « la crinière et la queue », deux noms féminins, pas « cheval » : blanc devient « blanches ».'),
    K('a7-myt-402', 4, T, 'Les pattes des cygnes d\'Apollon sont', 'noir', 'noires', '.', 'Le chef est « les pattes », pas « les cygnes » : la couleur simple se met au féminin pluriel, noires.'),
    K('a7-myt-403', 4, T, 'Pendant la crue, les eaux du Nil semblent', 'brun foncé', 'brun foncé', '.', '« Brun foncé » est fait de deux mots : cette couleur reste invariable, même avec « les eaux » au pluriel.'),
    K('a7-myt-404', 4, T, 'Les Égyptiens racontent que les cheveux du dieu Râ sont', 'bleu nuit', 'bleu nuit', 'comme le lapis-lazuli.', '« Bleu nuit » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les cheveux ».'),
    K('a7-myt-405', 4, T, 'La tête et le cou de l\'ibis, l\'oiseau du dieu Thot, sont', 'noir', 'noirs', '.', 'Le chef réunit « la tête » et « le cou » : avec un féminin et un masculin, la couleur va au masculin pluriel.'),
    K('a7-myt-406', 4, T, 'Les feuilles du laurier d\'Apollon restent', 'vert foncé', 'vert foncé', 'toute l\'année.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les feuilles ».'),
    K('a7-myt-407', 4, T, 'Dans l\'eau du Nil, les écailles des crocodiles de Sobek semblent', 'kaki', 'kaki', '.', '« Kaki » vient d\'un nom : cette couleur reste invariable, même après « semblent » et avec « les écailles ».'),
    K('a7-myt-408', 4, T, 'Au lever du jour, les montagnes autour de l\'Olympe deviennent', 'rose', 'roses', '.', 'Après « deviennent », la couleur parle de « les montagnes » : « rose » fait partie des couleurs qui s\'accordent.'),
    K('a7-myt-409', 4, T, 'Les fleurs de lotus qui s\'ouvrent au lever de Râ sont', 'bleu pâle', 'bleu pâle', '.', '« Bleu pâle » est fait de deux mots : cette couleur reste invariable, même avec « les fleurs ».'),
    K('a7-myt-410', 4, T, 'Sur les peintures, le visage et les mains du dieu Osiris sont', 'vert', 'verts', '.', 'Le chef réunit « le visage » et « les mains » : masculin et féminin ensemble donnent le masculin pluriel, verts.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-myt-101', 1, T, 'Selon un papyrus, le procès entre Horus et Seth dure', '80', 'quatre-vingts', 'ans.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingts']),
    N('a8-myt-102', 1, T, 'Selon Hérodote, le phénix revient en Égypte tous les', '500', 'cinq cents', 'ans.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinq cens', 'cinqs cents']),
    N('a8-myt-103', 1, T, 'Le poète Hésiode compte', '3 000', 'trois mille', 'Océanides, les filles du dieu Océan.', '« Mille » ne prend jamais de s, même quand il est multiplié : on écrit « trois mille ».', ['trois milles', 'trois mile', 'troi mille']),
    N('a8-myt-104', 1, T, 'Le géant Argos surveille la vache Io avec ses', '100', 'cent', 'yeux.', '« Cent » n\'est pas multiplié ici : il ne prend pas de s, même devant « yeux » au pluriel.', ['cents', 'cens', 'sent']),
    N('a8-myt-105', 1, T, 'Le jour de sa naissance, le petit Hermès emmène', '50', 'cinquante', 'vaches d\'Apollon.', '« Cinquante » ne change jamais : il ne prend pas de s, même devant un nom au pluriel.', ['cinquantes', 'cinquente', 'cinqante']),
    N('a8-myt-106', 1, T, 'Notre livre de mythes nordiques compte', '200', 'deux cents', 'pages illustrées.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux-cent', 'deux cens']),
    N('a8-myt-107', 1, T, 'Au musée, la salle des dieux égyptiens expose', '82', 'quatre-vingt-deux', 'statues.', '« Vingt » est suivi d\'un autre nombre, « deux » : il ne prend pas de s, quatre-vingt-deux.', ['quatre-vingts-deux', 'quatre-vingt deux', 'quatres-vingt-deux']),
    N('a8-myt-108', 1, T, 'L\'Odyssée, qui raconte le voyage d\'Ulysse, compte', '24', 'vingt-quatre', 'chants.', 'Un trait d\'union relie les nombres plus petits que cent, et « vingt » n\'est pas multiplié : vingt-quatre.', ['vingt quatre', 'vingts-quatre', 'vint-quatre']),
    N('a8-myt-109', 1, T, 'Selon la légende, le stade d\'Olympie mesure', '600', 'six cents', 'pieds d\'Héraclès.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', ['six cent', 'six cens', 'sis cents']),
    N('a8-myt-110', 1, T, 'La Théogonie d\'Hésiode compte un peu plus de', '1 000', 'mille', 'vers.', 'On n\'écrit pas « un » devant « mille », et « mille » ne prend jamais de s : un peu plus de mille vers.', ['milles', 'un mille', 'mile']),

    // Palier 2 : saisie, nombres moyens
    N('a8-myt-201', 2, T, 'Au début, l\'année égyptienne ne compte que', '360', 'trois cent soixante', 'jours.', '« Cent » est multiplié par trois, mais il est suivi de « soixante » : il ne prend pas de s.'),
    N('a8-myt-202', 2, T, 'Le Valhalla, la grande salle d\'Odin, possède', '540', 'cinq cent quarante', 'portes.', '« Cent » est suivi de « quarante » : il ne termine pas le nombre et ne prend donc pas de s.'),
    N('a8-myt-203', 2, T, 'La bibliothèque de l\'école prête', '180', 'cent quatre-vingts', 'livres de mythes chaque mois.', '« Cent » n\'est pas multiplié : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-myt-204', 2, T, 'L\'Iliade et l\'Odyssée comptent ensemble', '48', 'quarante-huit', 'chants.', 'Un trait d\'union relie « quarante » et « huit », et « quarante » ne prend jamais de s.'),
    N('a8-myt-205', 2, T, 'Ce musée présente', '420', 'quatre cent vingt', 'objets consacrés aux dieux égyptiens.', '« Cent » est multiplié, mais suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.'),
    N('a8-myt-206', 2, T, 'Le grand Sphinx de Gizeh mesure environ', '73', 'soixante-treize', 'mètres de long.', 'On met un trait d\'union entre les nombres plus petits que cent : soixante et treize s\'écrivent soixante-treize.'),
    N('a8-myt-207', 2, T, 'Dans un poème viking, Odin connaît', '18', 'dix-huit', 'chants magiques.', 'Les nombres plus petits que cent prennent un trait d\'union entre leurs morceaux : dix et huit donnent dix-huit.'),
    N('a8-myt-208', 2, T, 'La grande salle du temple d\'Amon, à Karnak, compte', '134', 'cent trente-quatre', 'colonnes.', '« Cent » n\'est pas multiplié : pas de s. Un trait d\'union relie « trente » et « quatre ».'),
    N('a8-myt-209', 2, T, 'Les Égyptiens honorent plus de', '1 500', 'mille cinq cents', 'dieux et déesses.', 'Pas de « un » devant « mille », qui reste invariable. « Cent », multiplié par cinq, termine le nombre : cinq cents.', { variants: ['quinze cents', 'quinze-cents'] }),
    N('a8-myt-210', 2, T, 'Le poète Hésiode dit aussi que le dieu Océan a', '3 000', 'trois mille', 'fils, les rivières.', '« Mille » ne prend jamais de s, même quand il est multiplié par trois : on écrit « trois mille ».'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-myt-301', 3, T, 'Grâce au dieu Thot, l\'année égyptienne passe à', '365', 'trois cent soixante-cinq', 'jours.', '« Cent » est suivi de « soixante-cinq » : il ne prend pas de s. Un trait d\'union relie « soixante » et « cinq ».'),
    N('a8-myt-302', 3, T, 'Le dieu Hélios possède', '350', 'trois cent cinquante', 'vaches, réparties en sept troupeaux.', '« Cent » est multiplié par trois, mais suivi de « cinquante » : il ne termine pas le nombre, donc pas de s.'),
    N('a8-myt-303', 3, T, 'Le mont Olympe, demeure des dieux grecs, s\'élève à', '2 918', 'deux mille neuf cent dix-huit', 'mètres.', '« Mille » ne prend jamais de s, et « cent » est suivi de « dix-huit » : il ne prend pas de s non plus.'),
    N('a8-myt-304', 3, T, 'Les Égyptiens ont commencé à honorer le dieu Râ il y a plus de', '4 500', 'quatre mille cinq cents', 'ans.', '« Mille » reste invariable. « Cent », multiplié par cinq et à la fin du nombre, prend un s : cinq cents.'),
    N('a8-myt-305', 3, T, 'L\'allée des sphinx relie les temples de Louxor et de Karnak sur', '2 700', 'deux mille sept cents', 'mètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par sept, termine le nombre : il prend un s.'),
    N('a8-myt-306', 3, T, 'Selon un poème viking, Odin réunit au Valhalla', '432 000', 'quatre cent trente-deux mille', 'guerriers.', '« Cent » est suivi de « trente-deux » : pas de s. « Mille » reste invariable, et un trait d\'union relie « trente » et « deux ».'),
    N('a8-myt-307', 3, T, 'Ce grand livre de légendes égyptiennes fait', '280', 'deux cent quatre-vingts', 'pages.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-myt-308', 3, T, 'L\'Odyssée d\'Homère compte environ', '12 100', 'douze mille cent', 'vers.', '« Mille » reste invariable, et « cent » n\'est pas multiplié : aucun des deux ne prend de s.'),
    N('a8-myt-309', 3, T, 'Homère raconte les aventures d\'Ulysse il y a près de', '2 800', 'deux mille huit cents', 'ans.', '« Mille » ne prend jamais de s. « Cent », multiplié par huit et à la fin du nombre, prend un s.'),
    N('a8-myt-310', 3, T, 'Le jeu de piste du musée propose', '99', 'quatre-vingt-dix-neuf', 'énigmes sur les héros grecs.', '« Vingt » est suivi de « dix-neuf » : il ne termine pas le nombre, donc pas de s. Tout est relié par des traits d\'union.'),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, et un, grands nombres)
    N('a8-myt-401', 4, T, 'D\'autres auteurs disent que le phénix revient tous les', '1 461', 'mille quatre cent soixante et un', 'ans.', '« Mille » reste invariable, « cent » est suivi d\'un nombre, et l\'on écrit « soixante et un » avec « et ».', { variants: ['quatorze cent soixante et un', 'quatorze-cent-soixante-et-un'] }),
    N('a8-myt-402', 4, T, 'Le long poème de l\'Iliade compte', '15 693', 'quinze mille six cent quatre-vingt-treize', 'vers.', '« Cent » et « vingt » sont suivis d\'autres nombres : aucun des deux ne prend de s. « Mille » reste invariable.'),
    N('a8-myt-403', 4, T, 'Le nouveau jeu sur les dieux égyptiens compte déjà', '80 000', 'quatre-vingt mille', 'joueurs.', 'Piège : devant « mille », « vingt » ne termine pas le nombre. Il ne prend donc pas de s, quatre-vingt mille.'),
    N('a8-myt-404', 4, T, 'Chaque année, ce musée accueille', '200 000', 'deux cent mille', 'visiteurs dans ses salles des dieux grecs.', 'Piège : devant « mille », « cent » ne termine pas le nombre. Il ne prend donc pas de s, deux cent mille.'),
    N('a8-myt-405', 4, T, 'Ce recueil réunit', '81', 'quatre-vingt-un', 'contes nordiques.', 'Piège : on dit « vingt et un », mais « quatre-vingt-un » s\'écrit sans « et », avec des traits d\'union et sans s.'),
    N('a8-myt-406', 4, T, 'Mon frère a lu', '381', 'trois cent quatre-vingt-une', 'pages sur les dieux de l\'Égypte.', '« Cent » et « vingt » sont suivis d\'un nombre : pas de s. Pas de « et », et devant « pages », « un » devient « une ».'),
    N('a8-myt-407', 4, T, 'L\'allée de Louxor était bordée d\'environ', '1 050', 'mille cinquante', 'sphinx.', 'On n\'écrit pas « un » devant « mille », qui ne prend jamais de s, et « cinquante » ne change pas.'),
    N('a8-myt-408', 4, T, 'Ouvre ton livre de mythes à la page', '200', 'deux cent', ': elle raconte le voyage de Thor chez les géants.', 'Piège : « la page deux cent », c\'est la deux-centième page. Le nombre donne un rang : « cent » ne prend pas de s.'),
    N('a8-myt-409', 4, T, 'Le chapitre', '80', 'quatre-vingt', 'de notre recueil raconte la naissance du cheval Sleipnir.', 'Piège : « le chapitre quatre-vingt », c\'est le quatre-vingtième. Le nombre donne un rang : « vingt » ne prend pas de s.'),
    N('a8-myt-410', 4, T, 'L\'Islandais Snorri Sturluson met par écrit les aventures de Thor vers l\'an', '1 220', 'mille deux cent vingt', '.', 'Dans une date, « mille » reste invariable. « Cent » est suivi de « vingt », et « vingt » n\'est pas multiplié : aucun s.', { variants: ['mil deux cent vingt', 'mil-deux-cent-vingt', 'douze cent vingt', 'douze-cent-vingt'] })
  ]);
})();
