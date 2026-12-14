/** Thème mythes et héros : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'mythes';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : a / à / as / ah (QCM)
    A('h1-myt-101', 1, T, 'Persée', 'a', 'reçu des sandales ailées pour sa mission.'),
    A('h1-myt-102', 1, T, 'La déesse Athéna', 'a', 'offert un olivier aux habitants d\'Athènes.'),
    A('h1-myt-103', 1, T, 'Orphée', 'a', 'charmé les animaux de la forêt avec sa lyre.'),
    A('h1-myt-104', 1, T, 'Jason et les Argonautes naviguent', 'à', 'bord de l\'Argo.'),
    A('h1-myt-105', 1, T, 'Dans la mythologie nordique, les dieux vivent', 'à', 'Asgard.'),
    A('h1-myt-106', 1, T, 'Le héros Bellérophon s\'envole', 'à', 'dos de Pégase.'),
    A('h1-myt-107', 1, T, 'Tu', 'as', 'résolu l\'énigme du Sphinx, bravo !'),
    A('h1-myt-108', 1, T, 'Comme Hercule, tu', 'as', 'beaucoup de courage !'),
    A('h1-myt-109', 1, T, '', 'Ah', '! Voilà enfin le château du roi Arthur.'),
    // Palier 2 : et / est / es / ai (QCM)
    E('h1-myt-201', 2, T, 'Le phénix, cet oiseau aux plumes flamboyantes,', 'est', 'capable de renaître de ses cendres.'),
    E('h1-myt-202', 2, T, 'Le palais des dieux grecs', 'est', 'perché au sommet de l\'Olympe.'),
    E('h1-myt-203', 2, T, 'Pour les anciens Égyptiens, Râ', 'est', 'le dieu du Soleil.'),
    E('h1-myt-204', 2, T, 'Le trident de Poséidon', 'est', 'une grande fourche à trois dents.'),
    E('h1-myt-205', 2, T, 'Le valeureux Castor', 'et', 'son frère Pollux sont des jumeaux inséparables.'),
    E('h1-myt-206', 2, T, 'La licorne a une corne torsadée', 'et', 'un pelage d\'un blanc éclatant.'),
    E('h1-myt-207', 2, T, 'Les neuf Muses chantent avec grâce', 'et', 'dansent sur les pentes du mont Parnasse.'),
    E('h1-myt-208', 2, T, 'Avec ton casque doré, tu', 'es', 'un vrai héros de légende.'),
    E('h1-myt-209', 2, T, 'Hier soir, j\'', 'ai', 'lu l\'histoire du cheval de Troie, la ruse d\'Ulysse.'),
    // Palier 3 : a / à et et / est mélangés (saisie)
    A('h1-myt-301', 3, T, 'Hermès porte des ailes', 'à', 'ses sandales et à son casque.'),
    E('h1-myt-302', 3, T, 'Pégase, le fidèle compagnon de Bellérophon,', 'est', 'un cheval blanc muni de grandes ailes.'),
    A('h1-myt-303', 3, T, 'Le Titan Atlas, d\'une force colossale,', 'a', 'longtemps porté la voûte céleste sur ses épaules.'),
    E('h1-myt-304', 3, T, 'Odin a un seul œil', 'et', 'deux corbeaux qui lui rapportent les nouvelles.'),
    A('h1-myt-305', 3, T, 'Ariane, la fille du roi Minos,', 'a', 'aidé Thésée à sortir du labyrinthe.'),
    E('h1-myt-306', 3, T, 'Le Sphinx pose une énigme', 'et', 'attend la bonne réponse.'),
    A('h1-myt-307', 3, T, 'Tu', 'as', 'dessiné un griffon avec un corps de lion et des ailes d\'aigle.'),
    E('h1-myt-308', 3, T, 'Dans ma quête, j\'', 'ai', 'traversé sept mers et sept montagnes.'),
    E('h1-myt-309', 3, T, 'Poséidon, que les Romains appelaient Neptune,', 'est', 'le dieu des mers et des océans.'),
    // Palier 4 : pièges (saisie)
    A('h1-myt-401', 4, T, 'Hercule', 'a', 'à accomplir douze travaux très difficiles.'),
    A('h1-myt-402', 4, T, 'Le jeune héros a', 'à', 'franchir trois épreuves avant l\'aube.'),
    E('h1-myt-403', 4, T, 'C\'', 'est', 'Prométhée qui a offert le feu aux humains.'),
    A('h1-myt-404', 4, T, '', 'À', 'Rome, la déesse Athéna s\'appelait Minerve.'),
    A('h1-myt-405', 4, T, 'Le centaure est', 'à', 'la fois homme et cheval.'),
    E('h1-myt-406', 4, T, 'Le dieu Janus a deux visages : l\'un regarde le passé', 'et', 'l\'autre l\'avenir.'),
    E('h1-myt-407', 4, T, 'Avec ses compagnons, Jason', 'est', 'allé chercher la toison d\'or jusqu\'en Colchide.'),
    A('h1-myt-408', 4, T, 'Qui', 'a', 'dompté le cheval ailé Pégase ?'),
    E('h1-myt-409', 4, T, 'Toi qui', 'es', 'si curieux, écoute la légende du roi Arthur.')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : son / sont / on / ont (QCM)
    S('h2-myt-101', 1, T, 'Les nymphes', 'sont', 'liées aux sources, aux arbres et aux montagnes.'),
    S('h2-myt-102', 1, T, 'Les ailes de Pégase', 'sont', 'blanches comme la neige.'),
    S('h2-myt-103', 1, T, 'Dans Le Hobbit, les nains', 'sont', 'treize à frapper à la porte de Bilbon.'),
    S('h2-myt-104', 1, T, 'Hermès enfile', 'son', 'casque ailé avant de partir.'),
    S('h2-myt-105', 1, T, 'L\'enchanteur Merlin agite', 'son', 'bâton magique.'),
    O('h2-myt-106', 1, T, 'Dans l\'Antiquité,', 'on', 'priait Poséidon avant de prendre la mer.'),
    O('h2-myt-107', 1, T, 'Chez les Celtes,', 'on', 'racontait les exploits des héros autour du feu.'),
    O('h2-myt-108', 1, T, 'Les Égyptiens', 'ont', 'construit des temples pour leurs dieux.'),
    O('h2-myt-109', 1, T, 'Les dieux de l\'Olympe', 'ont', 'chacun un pouvoir particulier.'),
    // Palier 2 : son / sont (saisie)
    S('h2-myt-201', 2, T, 'Chaque nuit, Pénélope défait en secret la toile tissée sur', 'son', 'métier pendant la journée.'),
    S('h2-myt-202', 2, T, 'Les pommes d\'or du jardin des Hespérides', 'sont', 'gardées par un dragon.'),
    S('h2-myt-203', 2, T, 'Héphaïstos fabrique des merveilles dans', 'son', 'atelier sous un volcan.'),
    S('h2-myt-204', 2, T, 'Les lutins des légendes irlandaises', 'sont', 'malicieux et pleins d\'humour.'),
    S('h2-myt-205', 2, T, 'La déesse Freyja voyage dans', 'son', 'char tiré par deux chats.'),
    S('h2-myt-206', 2, T, 'Les héros grecs, d\'Achille à Persée,', 'sont', 'souvent aidés par une divinité.'),
    S('h2-myt-207', 2, T, 'Chaque chevalier de la Table ronde a', 'son', 'siège autour du roi Arthur.'),
    S('h2-myt-208', 2, T, 'Les Cyclopes, forgerons de la foudre de Zeus,', 'sont', 'des géants qui n\'ont qu\'un œil.'),
    S('h2-myt-209', 2, T, 'Le phénix déploie lentement', 'son', 'plumage aux reflets de feu.'),
    // Palier 3 : on / ont (saisie)
    O('h2-myt-301', 3, T, 'En Grèce,', 'on', 'célébrait des jeux en l\'honneur de Zeus à Olympie.'),
    O('h2-myt-302', 3, T, 'Les sculpteurs de l\'Antiquité', 'ont', 'souvent représenté Poséidon avec un trident.'),
    O('h2-myt-303', 3, T, 'Les Celtes, grands conteurs,', 'ont', 'imaginé de nombreuses fées et des enchanteurs.'),
    O('h2-myt-304', 3, T, 'Grâce au fil d\'Ariane,', 'on', 'peut retrouver la sortie du labyrinthe.'),
    O('h2-myt-305', 3, T, 'Dans les légendes chinoises,', 'on', 'voit souvent des dragons porter bonheur.'),
    O('h2-myt-306', 3, T, 'Les Argonautes, menés par Jason,', 'ont', 'navigué jusqu\'en Colchide, au bord de la mer Noire.'),
    O('h2-myt-307', 3, T, 'Quand', 'on', 'lit l\'Odyssée, on découvre mille aventures.'),
    O('h2-myt-308', 3, T, 'Les Romains, grands admirateurs des Grecs,', 'ont', 'donné le nom de Neptune au dieu des mers.'),
    O('h2-myt-309', 3, T, 'Hercule et Thésée', 'ont', 'accompli des exploits extraordinaires.'),
    // Palier 4 : pièges (saisie)
    S('h2-myt-401', 4, T, 'Les dragons', 'sont', '-ils cracheurs de feu dans toutes les légendes ?'),
    O('h2-myt-402', 4, T, '', 'Ont', '-ils déjà vu un phénix renaître ?'),
    S('h2-myt-403', 4, T, 'Hermès et Iris', 'sont', 'allés porter un message aux humains.'),
    S('h2-myt-404', 4, T, 'Dans quelle île lointaine', 'sont', 'arrivés les compagnons d\'Ulysse ?'),
    S('h2-myt-405', 4, T, 'Ulysse raconte', 'son', 'incroyable aventure au roi des Phéaciens.'),
    O('h2-myt-406', 4, T, 'À Delphes,', 'on', 'a bâti un grand temple pour Apollon.'),
    O('h2-myt-407', 4, T, 'Mes amis et moi,', 'on', 'adore les légendes des chevaliers.'),
    O('h2-myt-408', 4, T, 'Mon grand-père dit qu\'', 'on', 'peut voir Pégase dans les étoiles.'),
    O('h2-myt-409', 4, T, 'Les dieux nordiques, dit-on,', 'ont', 'un arc-en-ciel pour pont : le Bifröst.')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : ou / où / ce / se (QCM)
    U('h3-myt-101', 1, T, 'Pour ton exposé, préfères-tu Zeus', 'ou', 'Poséidon ?'),
    U('h3-myt-102', 1, T, 'Dans ton dessin, le phénix est-il rouge', 'ou', 'doré ?'),
    U('h3-myt-103', 1, T, 'Voici l\'île', 'où', 'vivait la magicienne Circé.'),
    U('h3-myt-104', 1, T, 'Personne ne sait', 'où', 'se cache l\'Atlantide.'),
    U('h3-myt-105', 1, T, 'Le mont Olympe est le lieu', 'où', 'habitent les dieux grecs.'),
    C('h3-myt-106', 1, T, 'Les nymphes', 'se', 'baignent dans la source.'),
    C('h3-myt-107', 1, T, 'Le dieu Pan', 'se', 'promène dans les forêts en jouant de la flûte.'),
    C('h3-myt-108', 1, T, 'Chaque soir, la déesse Séléné', 'se', 'lève pour éclairer la nuit.'),
    C('h3-myt-109', 1, T, '', 'Ce', 'cheval ailé s\'appelle Pégase.'),
    C('h3-myt-110', 1, T, 'La Dame du Lac offre', 'ce', 'trésor au roi Arthur : une épée magique.'),
    // Palier 2 : ou / où (saisie)
    U('h3-myt-201', 2, T, 'Thésée doit choisir : aller à gauche', 'ou', 'à droite dans le labyrinthe.'),
    U('h3-myt-202', 2, T, 'Veux-tu lire la légende de Thor', 'ou', 'celle d\'Odin ?'),
    U('h3-myt-203', 2, T, 'Voici la grotte du mont Cyllène,', 'où', 'la nymphe Maïa a donné naissance à Hermès.'),
    U('h3-myt-204', 2, T, 'Jason arrive en Colchide,', 'où', 'l\'attend un trésor fabuleux.'),
    U('h3-myt-205', 2, T, 'Avalon est une île magique', 'où', 'poussent des pommes merveilleuses.'),
    U('h3-myt-206', 2, T, 'Un griffon', 'ou', 'une licorne : laquelle préfères-tu ?'),
    U('h3-myt-207', 2, T, 'Sais-tu', 'où', 'les Égyptiens ont bâti le grand temple de Karnak ?'),
    U('h3-myt-208', 2, T, 'Dans la légende, le héros peut prendre la mer', 'ou', 'traverser la montagne.'),
    U('h3-myt-209', 2, T, 'Le jardin des Hespérides se trouvait loin à l\'ouest,', 'où', 'le soleil se couche.'),
    U('h3-myt-210', 2, T, 'Faut-il suivre la chouette d\'Athéna', 'ou', 'les corbeaux d\'Odin ?'),
    // Palier 3 : ce / se (saisie)
    C('h3-myt-301', 3, T, 'Dans les légendes, Zeus', 'se', 'transforme souvent en animal.'),
    C('h3-myt-302', 3, T, 'Le sage centaure Chiron', 'se', 'charge d\'éduquer les jeunes héros.'),
    C('h3-myt-303', 3, T, '', 'Ce', 'navire rapide, construit avec l\'aide d\'Athéna, porte le nom d\'Argo.'),
    C('h3-myt-304', 3, T, 'Les dieux de l\'Olympe, invités par Zeus,', 'se', 'réunissent autour d\'un grand banquet.'),
    C('h3-myt-305', 3, T, 'Le scribe égyptien recopie', 'ce', 'papyrus consacré au dieu Thot.'),
    C('h3-myt-306', 3, T, 'Quand le phénix vieillit, il', 'se', 'construit un nid de plantes parfumées.'),
    C('h3-myt-307', 3, T, 'Sous', 'ce', 'grand chêne, les druides célébraient la nature.'),
    C('h3-myt-308', 3, T, 'Les elfes de la forêt, discrets et rapides,', 'se', 'cachent derrière les arbres au moindre bruit.'),
    C('h3-myt-309', 3, T, 'Dans', 'ce', 'récit nordique, un frêne géant relie tous les mondes.'),
    C('h3-myt-310', 3, T, 'Le dieu Loki', 'se', 'déguise sans cesse pour jouer des tours.'),
    // Palier 4 : pièges (saisie)
    U('h3-myt-401', 4, T, 'Le jour', 'où', 'Arthur a retiré l\'épée de la pierre, il est devenu roi.'),
    U('h3-myt-402', 4, T, '', 'Où', 'Thésée a-t-il rencontré Ariane ?'),
    C('h3-myt-403', 4, T, 'Hercule s\'arrête un instant pour', 'se', 'reposer à l\'ombre.'),
    C('h3-myt-404', 4, T, '', 'Ce', 'que raconte cette légende est incroyable.'),
    C('h3-myt-405', 4, T, 'Les Grecs écoutaient avec attention', 'ce', 'que disait la Pythie.'),
    U('h3-myt-406', 4, T, 'À l\'époque', 'où', 'les dieux vivaient sur l\'Olympe, les humains leur offraient des fruits.'),
    C('h3-myt-407', 4, T, '', 'Ce', 'sont les Argonautes qui ont rapporté la toison d\'or en Grèce.'),
    U('h3-myt-408', 4, T, 'Le jeune héros se demande d\'', 'où', 'vient la voix mystérieuse qui chante dans la grotte.'),
    C('h3-myt-409', 4, T, 'Le Sphinx ne', 'se', 'lasse jamais de poser des énigmes aux voyageurs.'),
    C('h3-myt-410', 4, T, 'Le roi Midas aimait tout', 'ce', 'qui brillait.')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : la / l'a / là / las (QCM)
    L('h4-myt-101', 1, T, 'Le héros traverse', 'la', 'forêt enchantée.'),
    L('h4-myt-102', 1, T, 'Orphée joue de', 'la', 'lyre pour charmer les animaux.'),
    L('h4-myt-103', 1, T, 'Les marins grecs suivent', 'la', 'Grande Ourse pour se guider.'),
    L('h4-myt-104', 1, T, 'Grâce à Perséphone, le printemps revient et', 'la', 'nature refleurit.'),
    L('h4-myt-105', 1, T, 'Le marteau de Thor ? Un nain habile', 'l\'a', 'forgé avec soin.'),
    L('h4-myt-106', 1, T, 'Le cheval de bois ? Ulysse', 'l\'a', 'imaginé pour entrer dans Troie.'),
    L('h4-myt-107', 1, T, 'Ulysse accoste', 'là', 'où vivent les Phéaciens.'),
    L('h4-myt-108', 1, T, 'Regarde', 'là', '-haut : c\'est Pégase qui vole !'),
    L('h4-myt-109', 1, T, 'Le Graal se trouve-t-il', 'là', ', dans ce château ?'),
    L('h4-myt-110', 1, T, 'Après sa longue marche, le héros est si', 'las', 'qu\'il s\'endort aussitôt.'),
    // Palier 2 : la / l'a / là (saisie)
    L('h4-myt-201', 2, T, 'La lampe magique ? Aladdin', 'la', 'frotte et un génie apparaît.'),
    L('h4-myt-202', 2, T, 'Le casque d\'invisibilité ? Persée', 'l\'a', 'reçu pour sa mission.'),
    L('h4-myt-203', 2, T, 'Les fées dansent', 'là', ', près de la cascade.'),
    L('h4-myt-204', 2, T, 'Sur l\'Olympe, la déesse Héra admire', 'la', 'beauté des plumes de son paon.'),
    L('h4-myt-205', 2, T, 'Ce long poème ? Homère', 'l\'a', 'composé il y a très longtemps.'),
    L('h4-myt-206', 2, T, 'Thétis vit dans', 'la', 'mer avec ses sœurs, les Néréides.'),
    L('h4-myt-207', 2, T, 'Le sage Chiron habite', 'là', ', dans une grotte du mont Pélion.'),
    L('h4-myt-208', 2, T, 'Le bouclier brillant ? Athéna', 'l\'a', 'confié à Persée.'),
    L('h4-myt-209', 2, T, 'La déesse Déméter protège', 'la', 'moisson et les champs de blé.'),
    L('h4-myt-210', 2, T, 'Le chemin des héros commence', 'là', ', au pied de la montagne.'),
    // Palier 3 : leur / leurs (saisie)
    R('h4-myt-301', 3, T, 'Les dieux observent les humains et', 'leur', 'envoient parfois des signes.'),
    R('h4-myt-302', 3, T, 'Les héros écoutent Athéna, qui', 'leur', 'donne de sages conseils.'),
    R('h4-myt-303', 3, T, 'Quand les voyageurs ont soif, les nymphes', 'leur', 'offrent de l\'eau fraîche.'),
    R('h4-myt-304', 3, T, 'Les enfants adorent les légendes : je', 'leur', 'raconte celle de Pégase chaque soir.'),
    R('h4-myt-305', 3, T, 'Les dragons chinois déploient', 'leurs', 'longues moustaches dans le vent.'),
    R('h4-myt-306', 3, T, 'Pour obtenir de bonnes récoltes, les Grecs offraient des fruits et du miel à', 'leurs', 'dieux.'),
    R('h4-myt-307', 3, T, 'Les fées celtes cachent', 'leurs', 'trésors au fond des bois.'),
    R('h4-myt-308', 3, T, 'Les habitants d\'Athènes honorent', 'leur', 'protectrice, la déesse Athéna.', 'Devant un nom au singulier (une seule protectrice), « leur » ne prend pas de s.'),
    R('h4-myt-309', 3, T, 'Les dieux grecs tiennent', 'leur', 'assemblée au sommet de l\'Olympe.', 'Devant un nom au singulier (une seule assemblée), « leur » ne prend pas de s.'),
    R('h4-myt-310', 3, T, 'Les chevaliers de la Table ronde poursuivent', 'leur', 'quête du Graal.', 'Devant un nom au singulier (une seule quête), « leur » ne prend pas de s.'),
    // Palier 4 : pièges, la / l'a / là et leur / leurs mélangés (saisie)
    L('h4-myt-401', 4, T, 'Thésée voit Ariane et', 'la', 'remercie pour son aide.'),
    L('h4-myt-402', 4, T, 'La flûte de roseau ? Le dieu Pan', 'l\'a', 'inventée au bord d\'une rivière.'),
    L('h4-myt-403', 4, T, 'L\'enchanteur Merlin vivait', 'là', '-bas, dans la forêt de Brocéliande.'),
    R('h4-myt-404', 4, T, 'Les voyageurs étaient perdus ; Hermès', 'leur', 'a montré le chemin.'),
    L('h4-myt-405', 4, T, 'Ce message, la déesse Iris, messagère des dieux,', 'l\'a', 'porté le long de l\'arc-en-ciel.'),
    L('h4-myt-406', 4, T, 'La princesse Psyché ? Éros', 'la', 'regarde avec tendresse.'),
    R('h4-myt-407', 4, T, 'Les dieux nordiques admirent les trésors des nains, qui les', 'leur', 'offrent volontiers.', 'Devant un verbe, « leur » est un pronom personnel (il veut dire « à eux ») : il ne prend jamais de s, même après « les ».'),
    R('h4-myt-408', 4, T, 'Les héros arrivent : Athéna', 'leur', 'offre des boucliers brillants.'),
    R('h4-myt-409', 4, T, 'Les jumeaux Castor et Pollux brillent côte à côte dans', 'leur', 'constellation.', 'Devant un nom au singulier (une seule constellation), « leur » ne prend pas de s.'),
    L('h4-myt-410', 4, T, 'La toison d\'or ? Jason la découvre', 'là', ', suspendue à la branche d\'un chêne.')
  ]);
})();
