/** Thème histoire : phrases des terres 5 à 8 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'histoire';
  const E = LettresBank.form('acc-5', 'pp-etre');
  const H = LettresBank.form('acc-6', 'pp-avoir');
  const K = LettresBank.form('acc-7', 'couleurs');
  const N = LettresBank.form('acc-8', 'nombres');

  LettresBank.add('acc-5', [
    // Palier 1 : QCM, sujet simple juste avant « être »
    E('a5-his-101', 1, T, 'En 1867, Marie Curie est', 'naître', 'née', 'à Varsovie, en Pologne.', 'Le sujet « Marie Curie » est féminin singulier : avec « être », le participe prend un e, née.', ['né', 'nées', 'naître']),
    E('a5-his-102', 1, T, 'Le peintre Léonard de Vinci est', 'arriver', 'arrivé', 'en France à l\'invitation du roi François Ier.', 'Qui est-ce qui est arrivé ? « Le peintre Léonard de Vinci », masculin singulier : le participe reste « arrivé ».', ['arrivée', 'arrivés', 'arriver']),
    E('a5-his-103', 1, T, 'La jeune institutrice est', 'retourner', 'retournée', 'dans son village pour ouvrir une école.', 'Le sujet « la jeune institutrice » est féminin singulier : avec « être », le participe prend un e, retournée.', ['retourné', 'retournés', 'retourner']),
    E('a5-his-104', 1, T, 'Les marchands sont', 'partir', 'partis', 'vers les foires de Champagne avec leurs draps.', 'Le sujet « les marchands » est masculin pluriel : avec « être », le participe prend un s, partis.', ['parti', 'parties', 'partir']),
    E('a5-his-105', 1, T, 'Les dames de la cour sont', 'venir', 'venues', 'applaudir Le Bourgeois gentilhomme.', 'Qui est-ce qui est venu ? « Les dames de la cour », féminin pluriel : avec « être », le participe prend -es, venues.', ['venu', 'venus', 'venir']),
    E('a5-his-106', 1, T, 'En 1783, Pilâtre de Rozier est', 'monter', 'monté', 'dans une montgolfière.', 'Le sujet « Pilâtre de Rozier » est masculin singulier : avec « être », le participe reste « monté », sans e ni s.', ['montée', 'montés', 'monter']),
    E('a5-his-107', 1, T, 'La petite apprentie est', 'descendre', 'descendue', 'dans l\'atelier du maître verrier.', 'Le sujet « la petite apprentie » est féminin singulier : avec « être », on ajoute un e au participe, descendue.', ['descendu', 'descendues', 'descendre']),
    E('a5-his-108', 1, T, 'Les marchands vikings sont', 'revenir', 'revenus', 'de leur long voyage avec des fourrures.', 'Le sujet « les marchands vikings » est masculin pluriel : avec « être », le participe prend un s, revenus.', ['revenu', 'revenues', 'revenir']),
    E('a5-his-109', 1, T, 'Les enluminures du vieux livre sont', 'rester', 'restées', 'très belles pendant des siècles.', 'Qui est-ce qui est resté ? « Les enluminures », des peintures de livre, féminin pluriel : le participe prend -es.', ['resté', 'restés', 'rester']),
    E('a5-his-110', 1, T, 'Le premier livre de l\'atelier est', 'sortir', 'sorti', 'de la presse d\'imprimerie.', 'Le sujet « le premier livre » est masculin singulier : avec « être », le participe s\'écrit « sorti ».', ['sortie', 'sortis', 'sortir']),

    // Palier 2 : saisie, sujet clair, verbes de mouvement et d'état
    E('a5-his-201', 2, T, 'En 1682, le château de Versailles est', 'devenir', 'devenu', 'la résidence du roi Louis XIV et de sa cour.', 'Le sujet « le château de Versailles » est masculin singulier : avec « être », le participe reste « devenu ».'),
    E('a5-his-202', 2, T, 'Au printemps, la jeune verrière est', 'sortir', 'sortie', 'de l\'atelier avec son premier vitrail.', 'Qui est-ce qui est sorti ? « La jeune verrière », féminin singulier : avec « être », le participe prend un e.'),
    E('a5-his-203', 2, T, 'Grâce au capitaine du navire, la voyageuse est', 'revenir', 'revenue', 'de Chine avec des rouleaux de soie.', 'Le sujet est « la voyageuse », pas « le capitaine » : il est féminin singulier, donc le participe s\'écrit « revenue ».'),
    E('a5-his-204', 2, T, 'Après plusieurs années passées en France, le savant Benjamin Franklin est', 'retourner', 'retourné', 'en Amérique.', 'Le sujet « le savant Benjamin Franklin » est masculin singulier : avec « être », le participe reste « retourné ».'),
    E('a5-his-205', 2, T, 'La savante Émilie du Châtelet est', 'naître', 'née', 'à Paris en 1706.', 'Le sujet « la savante Émilie du Châtelet » est féminin singulier : le participe de « naître » est « né », ici avec un e, née.'),
    E('a5-his-206', 2, T, 'En 1889, des familles de toute la France sont', 'venir', 'venues', 'admirer la tour Eiffel toute neuve.', 'Le sujet « des familles de toute la France » est féminin pluriel : avec « être », le participe prend -es, venues.'),
    E('a5-his-207', 2, T, 'Les portes de l\'école de Jules Ferry sont', 'rester', 'restées', 'ouvertes à tous les enfants, gratuitement.', 'Qui est-ce qui est resté ? « Les portes », féminin pluriel : avec « être », on ajoute -es au participe.'),
    E('a5-his-208', 2, T, 'En 1909, l\'aviateur Louis Blériot est', 'monter', 'monté', 'dans son petit avion pour traverser la Manche.', 'Le sujet « l\'aviateur Louis Blériot » est masculin singulier : avec « être », le participe reste « monté ».'),
    E('a5-his-209', 2, T, 'Avec son père et son oncle, le jeune Marco Polo est', 'aller', 'allé', 'jusqu\'en Chine.', 'Le sujet est « le jeune Marco Polo », pas « son père et son oncle » : il est masculin singulier, donc on écrit « allé ».'),
    E('a5-his-210', 2, T, 'En 1903, la première course du Tour de France est', 'partir', 'partie', 'de Montgeron, près de Paris.', 'Le sujet « la première course » est féminin singulier : avec « être », le participe prend un e, partie.'),

    // Palier 3 : saisie, sujet plus loin, « je », « nous », « vous », masculin et féminin ensemble
    E('a5-his-301', 3, T, '« Je suis', 'venir', 'venue', 'vous présenter mes recherches », annonce Marie Curie aux savants.', '« Je », c\'est Marie Curie : avec « être », le participe se met au féminin singulier, venue.'),
    E('a5-his-302', 3, T, 'Les apprentis du maître verrier sont', 'sortir', 'sortis', 'dans la cour pour admirer le vitrail.', 'Le sujet est « les apprentis », pas « le maître verrier » : il est masculin pluriel, donc le participe prend un s.'),
    E('a5-his-303', 3, T, 'Le roi Louis XIV et toute sa cour sont', 'descendre', 'descendus', 'dans les jardins dessinés par Le Nôtre.', 'Le sujet réunit « le roi » et « sa cour » : avec un masculin et un féminin, le participe va au masculin pluriel.'),
    E('a5-his-304', 3, T, '« Nous, les dentellières d\'Alençon, nous sommes', 'descendre', 'descendues', 'au marché pour vendre nos dentelles ! »', '« Nous » désigne les dentellières, féminin pluriel : avec « être », le participe prend -es, descendues.'),
    E('a5-his-305', 3, T, '« Madame de Sévigné, vous êtes', 'rester', 'restée', 'célèbre grâce à vos lettres pleines d\'esprit ! »', 'Ici, « vous » désigne une seule personne, Madame de Sévigné : le participe est au féminin singulier, restée.'),
    E('a5-his-306', 3, T, 'Un jour de foire, la jeune drapière, son père et ses deux frères sont', 'partir', 'partis', 'pour la ville de Troyes.', 'Qui est-ce qui est parti ? La drapière, son père et ses frères : une fille et des garçons ensemble donnent le masculin pluriel.'),
    E('a5-his-307', 3, T, 'Grâce à Louis Braille, l\'écriture en points saillants est', 'devenir', 'devenue', 'un alphabet lu dans le monde entier.', 'Le sujet est « l\'écriture », pas « Louis Braille » : il est féminin singulier, donc le participe s\'écrit « devenue ».'),
    E('a5-his-308', 3, T, '« Nous sommes', 'arriver', 'arrivés', 'au Machu Picchu, la cité des Incas ! » s\'écrient Hugo et Léo.', '« Nous » désigne Hugo et Léo, masculin pluriel : avec « être », le participe prend un s, arrivés.'),
    E('a5-his-309', 3, T, 'Les moines qui copient les livres de l\'abbaye sont', 'partir', 'partis', 'chercher de l\'encre et du parchemin.', 'Qui est-ce qui est parti ? « Les moines », pas « l\'abbaye » : le sujet est masculin pluriel, partis.'),
    E('a5-his-310', 3, T, '« Je suis', 'naître', 'née', 'à Chartres, au pied de la cathédrale », raconte la petite verrière.', '« Je », c\'est la petite verrière : avec « être », le participe de « naître » se met au féminin, née.'),

    // Palier 4 : saisie, pièges (sujet inversé, sujet éloigné, masculin et féminin ensemble)
    E('a5-his-401', 4, T, 'À la foire de Troyes sont', 'arriver', 'arrivés', 'les marchands et les marchandes venus d\'Italie.', 'Le sujet est placé après : « les marchands et les marchandes ». Masculin et féminin ensemble donnent le masculin pluriel.'),
    E('a5-his-402', 4, T, '« Ma sœur et moi, nous sommes', 'partir', 'parties', 'voir le cinéma des frères Lumière », raconte une jeune Parisienne de 1895.', '« Nous » réunit la sœur et la jeune fille qui parle : deux filles, donc le participe se met au féminin pluriel, parties.'),
    E('a5-his-403', 4, T, 'Les montgolfières, inventions des frères Montgolfier, sont', 'naître', 'nées', 'à Annonay, en Ardèche.', 'Le sujet est « les montgolfières », pas « les frères » : il est féminin pluriel, donc le participe de « naître » devient « nées ».'),
    E('a5-his-404', 4, T, '« Vous êtes', 'arriver', 'arrivées', 'juste à temps pour la leçon », dit l\'institutrice à ses deux nouvelles élèves.', '« Vous » désigne les deux nouvelles élèves, à qui la maîtresse parle : le participe est au féminin pluriel, arrivées.'),
    E('a5-his-405', 4, T, 'De l\'atelier de Gutenberg sont', 'naître', 'nées', 'les premières pages d\'Europe imprimées avec des caractères mobiles.', 'Le sujet est placé après le verbe : « les premières pages », féminin pluriel. Le participe devient « nées ».'),
    E('a5-his-406', 4, T, '« Je suis', 'retourner', 'retournée', 'à Kyoto grâce aux conseils de mon vieux maître », dit une jeune poétesse japonaise.', '« Je », c\'est la jeune poétesse, pas le vieux maître : le participe se met au féminin singulier, retournée.'),
    E('a5-his-407', 4, T, 'Au petit matin, le carrosse de la princesse est', 'partir', 'parti', 'vers le château de Fontainebleau.', 'Le sujet est « le carrosse », pas « la princesse » : il est masculin singulier, donc le participe reste « parti ».'),
    E('a5-his-408', 4, T, 'Les toiles du peintre Claude Monet, les Nymphéas, sont', 'devenir', 'devenues', 'célèbres dans le monde entier.', 'Le sujet est « les toiles », pas « le peintre » : il est féminin pluriel, donc le participe prend -es, devenues.'),
    E('a5-his-409', 4, T, 'Marie Curie et son mari Pierre sont', 'rester', 'restés', 'des heures entières dans leur laboratoire.', 'Le sujet réunit Marie et Pierre Curie : avec un féminin et un masculin, le participe va au masculin pluriel.'),
    E('a5-his-410', 4, T, 'Les frères Montgolfier ? Ce sont eux qui sont', 'devenir', 'devenus', 'la grande fierté de la ville d\'Annonay.', 'Le sujet de « sont » est « qui », mis pour « eux », les frères Montgolfier : masculin pluriel, devenus. On n\'accorde pas avec « la fierté ».')
  ]);

  LettresBank.add('acc-6', [
    // Palier 1 : QCM, réponse à « quoi ? » après le verbe ou absente : pas d'accord
    H('a6-his-101', 1, T, 'Le forgeron gaulois a', 'forger', 'forgé', 'un cercle de fer pour la roue du chariot.', 'Il a forgé quoi ? « un cercle de fer », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['forgée', 'forgés', 'forger']),
    H('a6-his-102', 1, T, 'Les artistes de la préhistoire ont', 'dessiner', 'dessiné', 'des chevaux sur les murs de Lascaux.', 'Ils ont dessiné quoi ? « des chevaux », placés après : avec « avoir », le participe reste « dessiné ».', ['dessinés', 'dessinée', 'dessiner']),
    H('a6-his-103', 1, T, 'Au XIXe siècle, la France a', 'offrir', 'offert', 'la statue de la Liberté aux États-Unis.', 'Avec « avoir », on ne regarde pas le sujet. Elle a offert quoi ? « la statue », placée après : pas d\'accord.', ['offerte', 'offerts', 'offrir']),
    H('a6-his-104', 1, T, 'Les frères Joseph et Étienne ont', 'fabriquer', 'fabriqué', 'le premier ballon à air chaud.', 'Ils ont fabriqué quoi ? « le premier ballon », placé après le verbe : avec « avoir », le participe ne change pas.', ['fabriqués', 'fabriquée', 'fabriquer']),
    H('a6-his-105', 1, T, 'Avec son mari Pierre, Marie Curie a', 'découvrir', 'découvert', 'le polonium et le radium.', 'Elle a découvert quoi ? « le polonium et le radium », placés après : avec « avoir », le participe reste « découvert ».', ['découverte', 'découverts', 'découvrir']),
    H('a6-his-106', 1, T, 'À sept ans, le petit Mozart a', 'jouer', 'joué', 'devant la cour de Versailles.', 'Avec « avoir », le participe ne s\'accorde pas avec le sujet « Mozart », et rien ne vient avant : on écrit « joué ».', ['jouée', 'joués', 'jouer']),
    H('a6-his-107', 1, T, 'Le ministre Jules Ferry a', 'donner', 'donné', 'l\'école gratuite aux enfants de France.', 'Il a donné quoi ? « l\'école gratuite », placée après le verbe : avec « avoir », le participe ne s\'accorde pas.', ['donnée', 'donnés', 'donner']),
    H('a6-his-108', 1, T, 'L\'écrivain Jules Verne a', 'raconter', 'raconté', 'les voyages de Phileas Fogg autour du monde.', 'Il a raconté quoi ? « les voyages », placés après le verbe : avec « avoir », le participe ne prend pas de s.', ['racontés', 'racontée', 'raconter']),
    H('a6-his-109', 1, T, 'Le jeune moine a', 'suivre', 'suivi', 'les conseils du maître copiste.', 'Il a suivi quoi ? « les conseils », placés après le verbe : avec « avoir », le participe reste « suivi ».', ['suivie', 'suivis', 'suivre']),
    H('a6-his-110', 1, T, 'La copiste a', 'cacher', 'caché', 'un petit chat dans la marge de son livre.', 'Avec « avoir », on n\'accorde pas avec le sujet « la copiste ». Elle a caché quoi ? « un petit chat », placé après.', ['cachée', 'cachés', 'cacher']),

    // Palier 2 : saisie, toujours sans accord
    H('a6-his-201', 2, T, 'Les jardiniers de Le Nôtre ont', 'arroser', 'arrosé', 'les orangers du château de Versailles.', 'Ils ont arrosé quoi ? « les orangers », placés après : avec « avoir », pas d\'accord avec le sujet ni avec eux.'),
    H('a6-his-202', 2, T, 'Les bâtisseurs de la cathédrale ont', 'placer', 'placé', 'les vitraux dans les hautes fenêtres.', 'Ils ont placé quoi ? « les vitraux », placés après le verbe : avec « avoir », le participe reste « placé ».'),
    H('a6-his-203', 2, T, 'Pendant le banquet, les Gaulois ont', 'manger', 'mangé', 'du porc rôti et des galettes.', 'Ils ont mangé quoi ? « du porc rôti et des galettes », placés après : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-his-204', 2, T, 'L\'ingénieur Gustave Eiffel a', 'aider', 'aidé', 'le sculpteur Bartholdi à construire la statue de la Liberté.', 'Il a aidé qui ? « le sculpteur Bartholdi », placé après le verbe : avec « avoir », le participe ne s\'accorde pas.'),
    H('a6-his-205', 2, T, 'Il y a plus de deux mille ans, les Chinois ont', 'inventer', 'inventé', 'le papier.', 'Ils ont inventé quoi ? « le papier », placé après le verbe : avec « avoir », le participe reste « inventé ».'),
    H('a6-his-206', 2, T, 'À la cour de Louis XIV, la reine a', 'boire', 'bu', 'du chocolat chaud venu d\'Espagne.', 'Il n\'y a pas de réponse à « quoi ? » placée avant : avec « avoir », le participe de « boire » reste « bu ».'),
    H('a6-his-207', 2, T, 'Dans leurs bibliothèques, les moines ont', 'protéger', 'protégé', 'les livres anciens et les manuscrits.', 'Ils ont protégé quoi ? « les livres anciens et les manuscrits », placés après : avec « avoir », pas d\'accord.'),
    H('a6-his-208', 2, T, 'Pour la cour du roi, Molière a', 'créer', 'créé', 'de nombreuses comédies.', 'Il a créé quoi ? « de nombreuses comédies », placées après le verbe : avec « avoir », le participe reste « créé », avec deux é.'),
    H('a6-his-209', 2, T, 'Dans l\'Antiquité, les athlètes grecs ont', 'courir', 'couru', 'dans le stade d\'Olympie.', 'Il n\'y a pas de réponse à « quoi ? », et avec « avoir » on n\'accorde jamais avec le sujet : on écrit « couru ».'),
    H('a6-his-210', 2, T, 'Pierre et Marie Curie ont', 'avoir', 'eu', 'deux filles, Irène et Ève.', 'Ils ont eu quoi ? « deux filles », placées après le verbe : avec « avoir », le participe reste « eu ».'),

    // Palier 3 : saisie, réponse à « quoi ? » placée avant (que, la, l', les) : accord
    H('a6-his-301', 3, T, 'La lunette que le savant Galilée a', 'fabriquer', 'fabriquée', 'lui montre les lunes de Jupiter.', 'Galilée a fabriqué quoi ? « que », c\'est-à-dire « la lunette », placé avant : le participe prend un e.'),
    H('a6-his-302', 3, T, 'Les lettres que la marquise a', 'garder', 'gardées', 'dans son coffret racontent la vie à la cour.', 'La marquise a gardé quoi ? « que », c\'est-à-dire « les lettres », placé avant : accord au féminin pluriel, gardées.'),
    H('a6-his-303', 3, T, 'La tapisserie que l\'atelier a', 'tisser', 'tissée', 'orne la grande salle du château.', 'L\'atelier a tissé quoi ? « que », c\'est-à-dire « la tapisserie », placé avant : le participe prend un e, tissée.'),
    H('a6-his-304', 3, T, 'Les médailles du prix Nobel, Marie Curie les a', 'recevoir', 'reçues', 'en 1903 et en 1911.', 'Marie Curie a reçu quoi ? « les », qui remplace « les médailles », placé avant : reçu devient « reçues ».'),
    H('a6-his-305', 3, T, 'Les caractères mobiles en métal que Gutenberg a', 'inventer', 'inventés', 'en Europe permettent d\'imprimer des livres plus vite.', 'Gutenberg a inventé quoi ? « que », c\'est-à-dire « les caractères », placé avant : accord au masculin pluriel.'),
    H('a6-his-306', 3, T, 'L\'institutrice, les élèves l\'ont', 'remercier', 'remerciée', 'avec un bouquet de fleurs des champs.', 'Les élèves ont remercié qui ? « l\' », qui remplace « l\'institutrice », placé avant : accord au féminin.'),
    H('a6-his-307', 3, T, 'Le portail doré que les ferronniers ont', 'forger', 'forgé', 'brille à l\'entrée de Versailles.', 'Ils ont forgé quoi ? « que », c\'est-à-dire « le portail », masculin singulier : l\'accord ne change rien, forgé.'),
    H('a6-his-308', 3, T, 'La montgolfière, les frères Montgolfier l\'ont', 'lancer', 'lancée', 'devant les habitants d\'Annonay.', 'Ils ont lancé quoi ? « l\' », qui remplace « la montgolfière », placé avant : le participe prend un e.'),
    H('a6-his-309', 3, T, 'Les vitraux que les verriers ont', 'placer', 'placés', 'dans la cathédrale de Chartres brillent de bleu.', 'Les verriers ont placé quoi ? « que », c\'est-à-dire « les vitraux », placé avant : accord au masculin pluriel, placés.'),
    H('a6-his-310', 3, T, 'La lecture du bout des doigts, c\'est Louis Braille qui l\'a', 'enseigner', 'enseignée', 'à ses camarades.', 'Louis Braille a enseigné quoi ? « l\' », qui remplace « la lecture », placé avant : le participe prend un e.'),

    // Palier 4 : saisie, pièges (sujet tentant, nom proche du mauvais genre, quel, masculin et féminin)
    H('a6-his-401', 4, T, 'La boussole des marins, ce sont les Chinois qui l\'ont', 'fabriquer', 'fabriquée', 'les premiers.', '« L\' » remplace « la boussole », pas « les marins » ni « les Chinois » : placé avant, il donne l\'accord au féminin.'),
    H('a6-his-402', 4, T, 'Le coq et la Marianne, les Français les ont', 'choisir', 'choisis', 'comme symboles de leur pays.', '« Les » remplace un nom masculin et un nom féminin : placé avant, il donne l\'accord au masculin pluriel.'),
    H('a6-his-403', 4, T, 'La carte que Bougainville et ses marins ont', 'rapporter', 'rapportée', 'montre des îles du Pacifique.', 'Avec « avoir », on oublie le sujet. Ils ont rapporté quoi ? « que », c\'est-à-dire « la carte », placé avant.'),
    H('a6-his-404', 4, T, 'Quels beaux cadeaux les ambassadeurs du Siam ont', 'offrir', 'offerts', 'au roi Louis XIV !', 'Ils ont offert quoi ? « quels beaux cadeaux », placés avant le verbe : accord au masculin pluriel, offerts.'),
    H('a6-his-405', 4, T, 'Des graines venues de Chine, le voyageur en a', 'rapporter', 'rapporté', 'plusieurs sacs pour le jardin du roi.', 'Piège : le petit mot placé avant est « en », pas « les ». « En » ne commande pas l\'accord : le participe reste « rapporté ».'),
    H('a6-his-406', 4, T, 'Ces belles cartes de pays lointains, les géographes les ont', 'graver', 'gravées', 'sur des plaques de cuivre.', '« Les » remplace « ces belles cartes », pas « pays » : placé avant, il donne l\'accord au féminin pluriel.'),
    H('a6-his-407', 4, T, 'Les noms que les savants ont', 'donner', 'donnés', 'au mètre et au gramme viennent du grec.', 'Ils ont donné quoi ? « que », c\'est-à-dire « les noms », placé avant : accord au masculin pluriel, donnés.'),
    H('a6-his-408', 4, T, 'Quelle devise la République a-t-elle', 'choisir', 'choisie', 'pour ses mairies et ses écoles ?', 'Elle a choisi quoi ? « quelle devise », placée avant le verbe : le participe s\'accorde au féminin singulier.'),
    H('a6-his-409', 4, T, 'Les pierres que les bâtisseurs ont', 'devoir', 'dû', 'tailler font la beauté de Notre-Dame.', 'Piège : « que » répond à « tailler quoi ? », pas à « dû ». Ils ont dû tailler les pierres : le participe reste « dû ».'),
    H('a6-his-410', 4, T, 'Le vent du large, les marins vikings l\'ont', 'apprivoiser', 'apprivoisé', 'avec leurs grandes voiles carrées.', '« L\' » remplace « le vent du large », masculin singulier, placé avant : l\'accord ne change rien, apprivoisé.')
  ]);

  LettresBank.add('acc-7', [
    // Palier 1 : QCM, couleurs simples et couleurs qui viennent d'un nom
    K('a7-his-101', 1, T, 'Dans la forêt de Sherwood, Robin des Bois porte une tunique', 'vert', 'verte', '.', '« Vert » est une couleur simple : elle s\'accorde avec « une tunique », féminin singulier, et prend un e.', ['vert', 'verts', 'vertes']),
    K('a7-his-102', 1, T, 'Le Concorde est un avion', 'blanc', 'blanc', 'au long nez pointu.', '« Blanc » est une couleur simple : avec « un avion », masculin singulier, elle garde sa forme de départ.', ['blanche', 'blancs', 'blanches']),
    K('a7-his-103', 1, T, 'Le peintre Van Gogh a une barbe', 'roux', 'rousse', 'et un chapeau de paille.', '« Roux » est une couleur simple : avec « une barbe », féminin singulier, elle devient « rousse ».', ['roux', 'rousses', 'rouse']),
    K('a7-his-104', 1, T, 'Au Moyen Âge, certains moines portent des robes', 'marron', 'marron', 'serrées par une corde.', '« Marron » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des robes ».', ['marrons', 'marronnes', 'marronne']),
    K('a7-his-105', 1, T, 'Marianne porte souvent une coiffe', 'rouge', 'rouge', 'appelée bonnet phrygien.', '« Rouge » est une couleur simple : elle s\'accorde avec « une coiffe », féminin singulier, et finit déjà par e.', ['rouges', 'rougent', 'rouje']),
    K('a7-his-106', 1, T, 'Dans les tableaux de la Renaissance, les anges ont des cheveux', 'blond', 'blonds', 'et bouclés.', '« Blond » est une couleur simple : elle s\'accorde avec « des cheveux », masculin pluriel, et prend un s.', ['blond', 'blondes', 'blonde']),
    K('a7-his-107', 1, T, 'Le soir, les vitraux colorent les dalles d\'une lumière', 'violet', 'violette', '.', '« Violet » est une couleur simple : avec « une lumière », féminin singulier, il devient « violette ».', ['violet', 'violets', 'violettes']),
    K('a7-his-108', 1, T, 'Les empereurs de Chine portent des robes', 'jaune', 'jaunes', 'brodées de dragons.', '« Jaune » est une couleur simple : elle s\'accorde avec « des robes », féminin pluriel, et prend un s.', ['jaune', 'jaunent', 'jaunâtre']),
    K('a7-his-109', 1, T, 'Au coucher du soleil, la tour Eiffel se couvre de reflets', 'orange', 'orange', '.', '« Orange » est d\'abord un fruit : cette couleur vient d\'un nom et ne s\'accorde pas avec « des reflets ».', ['oranges', 'orangent', 'orangeux']),
    K('a7-his-110', 1, T, 'Le vieux château fort a des murs', 'gris', 'gris', '.', '« Gris » est une couleur simple : avec « des murs », masculin pluriel, il ne change pas car il finit déjà par s.', ['grise', 'grises', 'grix']),

    // Palier 2 : saisie, couleurs simples et couleurs qui viennent d'un nom
    K('a7-his-201', 2, T, 'Dans la vallée, les paysans gaulois cultivent une terre', 'noir', 'noire', 'et riche.', '« Noir » est une couleur simple : elle s\'accorde avec « une terre », féminin singulier, et prend un e.'),
    K('a7-his-202', 2, T, 'À Kyoto, le Pavillon d\'or a une façade', 'or', 'or', 'qui se reflète dans l\'étang.', '« Or » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « une façade ».'),
    K('a7-his-203', 2, T, 'Les falaises d\'Étretat, peintes par Claude Monet, sont', 'blanc', 'blanches', '.', '« Blanc » s\'accorde avec « les falaises », féminin pluriel : au féminin, il devient « blanche », ici blanches.'),
    K('a7-his-204', 2, T, 'Les artisans mayas taillent des bijoux dans des pierres', 'vert', 'vertes', 'comme le jade.', '« Vert » est une couleur simple : elle s\'accorde avec « des pierres », féminin pluriel, et prend -es.'),
    K('a7-his-205', 2, T, 'Avec leur plume, les écoliers d\'autrefois tracent des traits', 'noir', 'noirs', '.', '« Noir » est une couleur simple : elle s\'accorde avec « des traits », masculin pluriel, et prend un s.'),
    K('a7-his-206', 2, T, 'À Lascaux, les artistes utilisent des couleurs', 'ocre', 'ocre', 'pour peindre les animaux.', '« Ocre » est le nom d\'une terre colorée : cette couleur vient d\'un nom et ne s\'accorde pas avec « des couleurs ».'),
    K('a7-his-207', 2, T, 'Sur son portrait, Louis XIV porte un grand manteau', 'bleu', 'bleu', 'semé de fleurs de lis.', '« Bleu » est une couleur simple : avec « un manteau », masculin singulier, il garde sa forme de départ.'),
    K('a7-his-208', 2, T, 'La première locomotive à vapeur avance sous des nuages', 'gris', 'gris', '.', '« Gris » s\'accorde avec « des nuages », masculin pluriel : il finit déjà par s, donc il ne change pas.'),
    K('a7-his-209', 2, T, 'Les grandes robes des cardinaux sont', 'écarlate', 'écarlates', '.', '« Écarlate » fait partie des couleurs qui s\'accordent : avec « les robes », au pluriel, il prend un s.'),
    K('a7-his-210', 2, T, 'Dans les jardins japonais, les carpes ont des écailles', 'orange', 'orange', '.', '« Orange » vient du nom d\'un fruit : cette couleur reste invariable, même avec « des écailles ».'),

    // Palier 3 : saisie, couleurs composées, couleurs qui viennent d'un nom, et quelques simples
    K('a7-his-301', 3, T, 'Sur les cartes anciennes, la mer a une couleur', 'bleu foncé', 'bleu foncé', '.', '« Bleu foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « une couleur ».'),
    K('a7-his-302', 3, T, 'Les maillots des leaders du Tour de France sont', 'jaune vif', 'jaune vif', '.', '« Jaune vif » est fait de deux mots : cette couleur reste invariable, même avec « les maillots » au pluriel.'),
    K('a7-his-303', 3, T, 'Dans les manuscrits, les moines tracent des lettres', 'noir', 'noires', 'et des titres rouges.', '« Noir » est une couleur simple : elle s\'accorde avec « des lettres », féminin pluriel, et prend -es.'),
    K('a7-his-304', 3, T, 'Les petites pierres des masques aztèques sont souvent', 'turquoise', 'turquoise', '.', '« Turquoise » est le nom d\'une pierre : cette couleur vient d\'un nom et ne s\'accorde pas avec « les pierres ».'),
    K('a7-his-305', 3, T, 'Sur ce dessin d\'élève, les Gaulois et leurs enfants ont tous des tresses', 'roux', 'rousses', '.', '« Roux » parle des tresses, pas des Gaulois ni des enfants : au féminin pluriel, il devient « rousses ».'),
    K('a7-his-306', 3, T, 'Dans le jardin du château, les jardiniers plantent des fleurs', 'bleu clair', 'bleu clair', '.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas avec « des fleurs ».'),
    K('a7-his-307', 3, T, 'Les miroirs de la galerie des Glaces brillent de reflets', 'argent', 'argent', '.', '« Argent » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des reflets ».'),
    K('a7-his-308', 3, T, 'Les dentellières d\'Alençon fabriquent des dentelles', 'blanc', 'blanches', 'très fines.', '« Blanc » s\'accorde avec « des dentelles », féminin pluriel : au féminin, il devient « blanche », ici blanches.'),
    K('a7-his-309', 3, T, 'Pour le Nouvel An, les Chinois accrochent des lanternes', 'rouge', 'rouges', 'devant les maisons.', '« Rouge » est une couleur simple : elle s\'accorde avec « des lanternes », féminin pluriel, et prend un s.'),
    K('a7-his-310', 3, T, 'Au soleil, les statues du bassin d\'Apollon, à Versailles, lancent des reflets', 'or', 'or', '.', '« Or » est le nom d\'un métal : cette couleur vient d\'un nom et ne s\'accorde pas avec « des reflets ».'),

    // Palier 4 : saisie, pièges (chef éloigné, deux noms, couleur composée après « sont » ou « semblent »)
    K('a7-his-401', 4, T, 'La façade et la coupole de la basilique du Sacré-Cœur sont', 'blanc', 'blanches', '.', 'Le chef est « la façade et la coupole », deux noms féminins, pas « Sacré-Cœur » : blanc devient « blanches ».'),
    K('a7-his-402', 4, T, 'Les lettres des premiers livres de Gutenberg sont', 'noir', 'noires', '.', 'Le chef est « les lettres », pas « les livres » : la couleur simple se met au féminin pluriel, noires.'),
    K('a7-his-403', 4, T, 'Après les grandes pluies, les eaux de la Seine semblent', 'brun foncé', 'brun foncé', '.', '« Brun foncé » est fait de deux mots : cette couleur reste invariable, même avec « les eaux » au pluriel.'),
    K('a7-his-404', 4, T, 'Au planétarium, les plafonds qui imitent le ciel sont', 'bleu nuit', 'bleu nuit', 'et semés d\'étoiles.', '« Bleu nuit » est une couleur faite de deux mots : elle ne s\'accorde pas avec « les plafonds ».'),
    K('a7-his-405', 4, T, 'La plume et l\'encrier du petit copiste sont', 'noir', 'noirs', '.', 'Le chef réunit « la plume » et « l\'encrier » : avec un féminin et un masculin, la couleur va au masculin pluriel.'),
    K('a7-his-406', 4, T, 'Les feuilles des orangers de Versailles restent', 'vert foncé', 'vert foncé', 'toute l\'année.', '« Vert foncé » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les feuilles ».'),
    K('a7-his-407', 4, T, 'Sous la mousse de la forêt, les murs de la cité maya de Tikal semblent', 'kaki', 'kaki', '.', '« Kaki » vient d\'un nom : cette couleur reste invariable, même après « semblent » et avec « les murs ».'),
    K('a7-his-408', 4, T, 'Au coucher du soleil, les briques de Toulouse, la ville rose, deviennent', 'rose', 'roses', '.', 'Après « deviennent », la couleur parle des « briques » : « rose » fait partie des couleurs qui s\'accordent, roses.'),
    K('a7-his-409', 4, T, 'Les fleurs du lin que cultivent les paysans du Moyen Âge sont', 'bleu pâle', 'bleu pâle', '.', '« Bleu pâle » est fait de deux mots : cette couleur reste invariable, même avec « les fleurs ».'),
    K('a7-his-410', 4, T, 'Sur les vieilles cartes de France, les champs et les forêts sont', 'vert', 'verts', '.', 'Le chef réunit « les champs » et « les forêts » : masculin et féminin ensemble donnent le masculin pluriel, verts.')
  ]);

  LettresBank.add('acc-8', [
    // Palier 1 : QCM, vingt, cent et mille
    N('a8-his-101', 1, T, 'Pour arriver au sommet de ce vieux donjon, on monte', '80', 'quatre-vingts', 'marches.', '« Vingt » est multiplié par quatre et termine le nombre : il prend un s, quatre-vingts.', ['quatre-vingt', 'quatres-vingts', 'quatre vingts']),
    N('a8-his-102', 1, T, 'Les premiers livres imprimés en Europe ont plus de', '500', 'cinq cents', 'ans.', '« Cent » est multiplié par cinq et termine le nombre : il prend un s, cinq cents.', ['cinq cent', 'cinq cens', 'cinqs cents']),
    N('a8-his-103', 1, T, 'À Carnac, en Bretagne, on compte environ', '3 000', 'trois mille', 'menhirs alignés.', '« Mille » ne prend jamais de s, même quand il est multiplié : on écrit « trois mille ».', ['trois milles', 'trois mile', 'troi mille']),
    N('a8-his-104', 1, T, 'Depuis la Révolution, le mètre se partage en', '100', 'cent', 'centimètres.', '« Cent » n\'est pas multiplié ici : il ne prend pas de s, même devant « centimètres » au pluriel.', ['cents', 'cens', 'sent']),
    N('a8-his-105', 1, T, 'Le drapeau des États-Unis porte', '50', 'cinquante', 'étoiles blanches.', '« Cinquante » ne change jamais : il ne prend pas de s, même devant un nom au pluriel.', ['cinquantes', 'cinquente', 'cinqante']),
    N('a8-his-106', 1, T, 'Notre édition du Roi Arthur et ses chevaliers compte', '200', 'deux cents', 'pages illustrées.', '« Cent » est multiplié par deux et termine le nombre : il prend un s, deux cents.', ['deux cent', 'deux-cent', 'deux cens']),
    N('a8-his-107', 1, T, 'Au musée, la salle des grandes inventions expose', '82', 'quatre-vingt-deux', 'objets.', '« Vingt » est suivi d\'un autre nombre, « deux » : il ne prend pas de s, quatre-vingt-deux.', ['quatre-vingts-deux', 'quatre-vingt deux', 'quatres-vingt-deux']),
    N('a8-his-108', 1, T, 'L\'alphabet des Grecs de l\'Antiquité compte', '24', 'vingt-quatre', 'lettres.', 'Un trait d\'union relie les nombres plus petits que cent, et « vingt » n\'est pas multiplié : vingt-quatre.', ['vingt quatre', 'vingts-quatre', 'vint-quatre']),
    N('a8-his-109', 1, T, 'Cette grande Bible copiée par un moine compte près de', '600', 'six cents', 'pages.', '« Cent » est multiplié par six et termine le nombre : il prend un s, six cents.', ['six cent', 'six cens', 'sis cents']),
    N('a8-his-110', 1, T, 'Les Vikings ont atteint l\'Amérique il y a un peu plus de', '1 000', 'mille', 'ans.', 'On n\'écrit pas « un » devant « mille », et « mille » ne prend jamais de s : un peu plus de mille ans.', ['milles', 'un mille', 'mile']),

    // Palier 2 : saisie, nombres moyens
    N('a8-his-201', 2, T, 'Le cadran de la boussole du navigateur compte', '360', 'trois cent soixante', 'degrés.', '« Cent » est multiplié par trois, mais il est suivi de « soixante » : il ne prend pas de s.'),
    N('a8-his-202', 2, T, 'Pour la grande fête du château, le roi reçoit', '540', 'cinq cent quarante', 'invités.', '« Cent » est suivi de « quarante » : il ne termine pas le nombre et ne prend donc pas de s.'),
    N('a8-his-203', 2, T, 'La bibliothèque de l\'école prête', '180', 'cent quatre-vingts', 'livres d\'histoire chaque mois.', '« Cent » n\'est pas multiplié : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-his-204', 2, T, 'Ce livre de recettes du Moyen Âge propose', '48', 'quarante-huit', 'plats de fête.', 'Un trait d\'union relie « quarante » et « huit », et « quarante » ne prend jamais de s.'),
    N('a8-his-205', 2, T, 'Ce musée de la préhistoire présente', '420', 'quatre cent vingt', 'outils taillés dans la pierre.', '« Cent » est multiplié, mais suivi de « vingt » : pas de s. « Vingt » n\'est pas multiplié : pas de s non plus.'),
    N('a8-his-206', 2, T, 'Cette carte ancienne de la Provence montre', '73', 'soixante-treize', 'villages.', 'On met un trait d\'union entre les nombres plus petits que cent : soixante et treize s\'écrivent soixante-treize.'),
    N('a8-his-207', 2, T, 'Sur la maquette de l\'école, le château fort compte', '18', 'dix-huit', 'tours.', 'Les nombres plus petits que cent prennent un trait d\'union entre leurs morceaux : dix et huit donnent dix-huit.'),
    N('a8-his-208', 2, T, 'Le cloître de cette abbaye compte', '134', 'cent trente-quatre', 'colonnes sculptées.', '« Cent » n\'est pas multiplié : pas de s. Un trait d\'union relie « trente » et « quatre ».'),
    N('a8-his-209', 2, T, 'La bibliothèque de ce monastère garde plus de', '1 500', 'mille cinq cents', 'manuscrits.', 'Pas de « un » devant « mille », qui reste invariable. « Cent », multiplié par cinq, termine le nombre : cinq cents.', { variants: ['quinze cents', 'quinze-cents'] }),
    N('a8-his-210', 2, T, 'Pour lire le journal, un Chinois connaît environ', '3 000', 'trois mille', 'caractères d\'écriture.', '« Mille » ne prend jamais de s, même quand il est multiplié par trois : on écrit « trois mille ».'),

    // Palier 3 : saisie, nombres plus longs
    N('a8-his-301', 3, T, 'Le calendrier solaire des Mayas compte', '365', 'trois cent soixante-cinq', 'jours.', '« Cent » est suivi de « soixante-cinq » : il ne prend pas de s. Un trait d\'union relie « soixante » et « cinq ».'),
    N('a8-his-302', 3, T, 'Chaque semaine, le moulin du village produit', '350', 'trois cent cinquante', 'sacs de farine.', '« Cent » est multiplié par trois, mais suivi de « cinquante » : il ne termine pas le nombre, donc pas de s.'),
    N('a8-his-303', 3, T, 'La bibliothèque du collège possède', '2 918', 'deux mille neuf cent dix-huit', 'livres sur les grandes inventions.', '« Mille » ne prend jamais de s, et « cent » est suivi de « dix-huit » : il ne prend pas de s non plus.'),
    N('a8-his-304', 3, T, 'Dans cette vitrine, les outils de pierre ont plus de', '4 500', 'quatre mille cinq cents', 'ans.', '« Mille » reste invariable. « Cent », multiplié par cinq et à la fin du nombre, prend un s : cinq cents.'),
    N('a8-his-305', 3, T, 'Le chemin des pèlerins jusqu\'à l\'abbaye mesure', '2 700', 'deux mille sept cents', 'mètres.', '« Mille » ne prend jamais de s. « Cent », multiplié par sept, termine le nombre : il prend un s.'),
    N('a8-his-306', 3, T, 'Ce jeu de société sur les inventeurs s\'est vendu à', '432 000', 'quatre cent trente-deux mille', 'exemplaires.', '« Cent » est suivi de « trente-deux » : pas de s. « Mille » reste invariable, et un trait d\'union relie « trente » et « deux ».'),
    N('a8-his-307', 3, T, 'Ce grand livre sur les cathédrales fait', '280', 'deux cent quatre-vingts', 'pages.', '« Cent » est suivi d\'un autre nombre : pas de s. « Vingt », multiplié par quatre, termine le nombre : quatre-vingts.'),
    N('a8-his-308', 3, T, 'Le jour de son ouverture, l\'exposition a reçu', '12 100', 'douze mille cent', 'visiteurs.', '« Mille » reste invariable, et « cent » n\'est pas multiplié : aucun des deux ne prend de s.'),
    N('a8-his-309', 3, T, 'Selon la tradition, les Grecs ont organisé les premiers Jeux olympiques il y a environ', '2 800', 'deux mille huit cents', 'ans.', '« Mille » ne prend jamais de s. « Cent », multiplié par huit et à la fin du nombre, prend un s.'),
    N('a8-his-310', 3, T, 'Le jeu de piste du château propose', '99', 'quatre-vingt-dix-neuf', 'énigmes sur la vie au Moyen Âge.', '« Vingt » est suivi de « dix-neuf » : il ne termine pas le nombre, donc pas de s. Tout est relié par des traits d\'union.'),

    // Palier 4 : saisie, pièges (vingt et cent devant mille, et un, grands nombres)
    N('a8-his-401', 4, T, 'Le grand vitrail de l\'église est fait de', '1 461', 'mille quatre cent soixante et un', 'morceaux de verre.', '« Mille » reste invariable, « cent » est suivi d\'un nombre, et l\'on écrit « soixante et un » avec « et ».', { variants: ['quatorze cent soixante et un', 'quatorze-cent-soixante-et-un'] }),
    N('a8-his-402', 4, T, 'Le vieux dictionnaire de l\'école compte', '15 693', 'quinze mille six cent quatre-vingt-treize', 'mots.', '« Cent » et « vingt » sont suivis d\'autres nombres : aucun des deux ne prend de s. « Mille » reste invariable.'),
    N('a8-his-403', 4, T, 'Le nouveau jeu sur les grands explorateurs compte déjà', '80 000', 'quatre-vingt mille', 'joueurs.', 'Piège : devant « mille », « vingt » ne termine pas le nombre. Il ne prend donc pas de s, quatre-vingt mille.'),
    N('a8-his-404', 4, T, 'Chaque été, ce château de la Loire accueille', '200 000', 'deux cent mille', 'visiteurs venus admirer ses jardins.', 'Piège : devant « mille », « cent » ne termine pas le nombre. Il ne prend donc pas de s, deux cent mille.'),
    N('a8-his-405', 4, T, 'Ce recueil réunit', '81', 'quatre-vingt-un', 'contes du temps des châteaux forts.', 'Piège : on dit « vingt et un », mais « quatre-vingt-un » s\'écrit sans « et », avec des traits d\'union et sans s.'),
    N('a8-his-406', 4, T, 'Ma cousine a lu', '381', 'trois cent quatre-vingt-une', 'pages sur les bâtisseurs de cathédrales.', '« Cent » et « vingt » sont suivis d\'un nombre : pas de s. Pas de « et », et devant « pages », « un » devient « une ».'),
    N('a8-his-407', 4, T, 'Sur le chantier de la cathédrale travaillent environ', '1 050', 'mille cinquante', 'ouvriers.', 'On n\'écrit pas « un » devant « mille », qui ne prend jamais de s, et « cinquante » ne change pas.'),
    N('a8-his-408', 4, T, 'Ouvre ton livre d\'histoire à la page', '200', 'deux cent', ': elle raconte l\'invention de l\'imprimerie.', 'Piège : « la page deux cent », c\'est la deux-centième page. Le nombre donne un rang : « cent » ne prend pas de s.'),
    N('a8-his-409', 4, T, 'Le chapitre', '80', 'quatre-vingt', 'de notre recueil raconte le voyage de Marco Polo.', 'Piège : « le chapitre quatre-vingt », c\'est le quatre-vingtième. Le nombre donne un rang : « vingt » ne prend pas de s.'),
    N('a8-his-410', 4, T, 'La construction de la cathédrale d\'Amiens commence en l\'an', '1 220', 'mille deux cent vingt', '.', 'Dans une date, « mille » reste invariable. « Cent » est suivi de « vingt », et « vingt » n\'est pas multiplié : aucun s.', { variants: ['douze cent vingt', 'douze-cent-vingt', 'mil deux cent vingt'] })
  ]);
})();
