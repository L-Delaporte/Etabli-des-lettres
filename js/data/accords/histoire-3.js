/** Thème histoire : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'histoire';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const D = LettresBank.form('acc-11', 'mots-composes');
  const P12 = LettresBank.form('acc-12', 'pluriel-nom');
  const A12 = LettresBank.form('acc-12', 'accord-adj');
  const V12 = LettresBank.form('acc-12', 'sujet-verbe');
  const C12 = LettresBank.form('acc-12', 'chaine');
  const E12 = LettresBank.form('acc-12', 'pp-etre');
  const H12 = LettresBank.form('acc-12', 'pp-avoir');
  const K12 = LettresBank.form('acc-12', 'couleurs');
  const N12 = LettresBank.form('acc-12', 'nombres');
  const M12 = LettresBank.form('acc-12', 'tout-meme');
  const R12 = LettresBank.form('acc-12', 'pronominaux');
  const D12 = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 (QCM) : tout devant un nom ou un adjectif, même « pareil » ou « aussi »
    M('a9-his-101', 1, T, 'À Camelot, les musiciens du roi Arthur jouent', 'tout', 'toute', 'la soirée pour le banquet.', '« Tout » accompagne « la soirée », un nom féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-his-102', 1, T, 'Les deux bâtisseurs n\'ont pas les', 'même', 'mêmes', 'outils : l\'un taille la pierre, l\'autre le bois.', 'Ici « mêmes » veut dire « pareils » et parle du nom « outils », au pluriel : il prend un s.', ['même', 'mèmes', 'memes']),
    M('a9-his-103', 1, T, '', 'tout', 'Tous', 'les enfants de France vont à l\'école grâce aux lois de Jules Ferry.', '« Tous » accompagne « les enfants », un nom masculin pluriel annoncé par « les » : il s\'écrit avec un s.', ['Tout', 'Toute', 'Toutes']),
    M('a9-his-104', 1, T, '', 'même', 'Même', 'les petits Romains apprennent à écrire sur des tablettes de cire.', 'Ici « même » veut dire « aussi » : placé devant « les petits Romains », il ne change pas et ne prend pas de s.', ['Mêmes', 'Mème', 'Mèmes']),
    M('a9-his-105', 1, T, 'Dans les salons du XVIIIe siècle, on discute de', 'tout', 'toutes', 'les idées nouvelles.', '« Toutes » accompagne « les idées », un nom féminin pluriel : on ajoute -es à « tout », toutes.', ['tout', 'tous', 'toute']),
    M('a9-his-106', 1, T, 'Le petit apprenti forgeron est', 'tout', 'tout', 'fier de sa première faucille.', 'Devant l\'adjectif « fier », « tout » veut dire « très » : avec « le petit apprenti », masculin singulier, il reste « tout ».', ['toute', 'tous', 'toutes']),
    M('a9-his-107', 1, T, 'Molière et Louis XIV vivent à la', 'même', 'même', 'époque : le XVIIe siècle.', 'Ici « même » veut dire « pareille » et parle du nom « époque », au singulier : il ne prend pas de s.', ['mêmes', 'mème', 'mèmes']),
    M('a9-his-108', 1, T, 'Avec l\'Encyclopédie, Diderot veut expliquer', 'tout', 'tout', ': les sciences, les arts et les métiers.', 'Ici « tout » veut dire « toutes les choses » et n\'accompagne aucun nom : il reste « tout », sans e ni s.', ['tous', 'toute', 'toutes']),
    M('a9-his-109', 1, T, 'Les Mayas observent le ciel', 'tout', 'tous', 'les soirs pour mesurer le temps.', '« Tous » accompagne « les soirs », un nom masculin pluriel : on écrit « tous », avec un s.', ['tout', 'toute', 'toutes']),
    M('a9-his-110', 1, T, 'La petite apprentie est', 'tout', 'toute', 'surprise devant les vitraux de Chartres.', 'Devant « surprise », un adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute surprise.', ['tout', 'tous', 'toutes']),

    // Palier 2 (saisie) : tout et même devant un nom
    M('a9-his-201', 2, T, 'Sur le chantier de la cathédrale, les tailleurs de pierre travaillent', 'tout', 'toute', 'la journée.', '« Tout » accompagne « la journée », un nom féminin singulier : il prend un e et s\'écrit « toute ».'),
    M('a9-his-202', 2, T, 'Les deux clochers de Chartres n\'ont pas les', 'même', 'mêmes', 'formes : l\'un est roman, l\'autre gothique.', '« Mêmes » veut dire « pareilles » et parle du nom « formes », au pluriel : il prend un s.'),
    M('a9-his-203', 2, T, '', 'même', 'Même', 'le roi Louis XIV danse dans les ballets de la cour.', 'Ici « même » veut dire « aussi », devant le nom « le roi » : dans ce sens, il ne change jamais.'),
    M('a9-his-204', 2, T, 'Les coureurs du Tour de France traversent le pays', 'tout', 'tous', 'les étés, au mois de juillet.', '« Tous » accompagne « les étés », un nom masculin pluriel : il s\'écrit avec un s.'),
    M('a9-his-205', 2, T, 'Les jardiniers de Le Nôtre taillent avec soin', 'tout', 'toutes', 'les haies de Versailles.', '« Toutes » accompagne « les haies », un nom féminin pluriel : « tout » prend -es.'),
    M('a9-his-206', 2, T, 'Dans la Chine ancienne, les artisans connaissent', 'tout', 'tous', 'les secrets de la fabrication du papier.', '« Tous » accompagne « les secrets », un nom masculin pluriel : on écrit « tous », avec un s.'),
    M('a9-his-207', 2, T, 'Auguste et Louis Lumière partagent les', 'même', 'mêmes', 'rêves : faire bouger les images.', '« Mêmes » veut dire « pareils » et parle du nom pluriel « rêves » : il prend un s.'),
    M('a9-his-208', 2, T, 'Dans la grotte de Lascaux, les peintres travaillent à la lueur des lampes, car il fait noir', 'tout', 'tout', 'le temps.', '« Tout » accompagne « le temps », un nom masculin singulier : il reste « tout », sans s.'),
    M('a9-his-209', 2, T, 'La troupe de Molière joue longtemps dans le', 'même', 'même', 'théâtre, celui du Palais-Royal.', '« Même » veut dire « pareil » et parle du nom « théâtre », au singulier après « le » : pas de s.'),
    M('a9-his-210', 2, T, 'Ces courts poèmes japonais, les haïkus, émeuvent', 'même', 'même', 'les lecteurs d\'aujourd\'hui.', 'Ici « même » veut dire « aussi » devant « les lecteurs » : dans ce sens, il reste invariable, sans s.'),

    // Palier 3 (saisie) : tout devant un adjectif, même dans des phrases plus longues
    M('a9-his-301', 3, T, 'Le jour de la foire, à Troyes, la jeune marchande est', 'tout', 'toute', 'contente de vendre ses draps de laine.', 'Devant « contente », un adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute contente.'),
    M('a9-his-302', 3, T, 'En 1898, Marie Curie est', 'tout', 'tout', 'heureuse : avec Pierre, elle vient de découvrir le polonium.', 'Devant « heureuse », qui commence par un h muet, « tout » veut dire « très » et ne change pas : tout heureuse.'),
    M('a9-his-303', 3, T, 'Quand il imagine, vers 1824, son alphabet de points pour les aveugles, Louis Braille est encore', 'tout', 'tout', 'jeune.', 'Devant l\'adjectif « jeune », « tout » veut dire « très » : il parle de Louis Braille, masculin singulier, et reste « tout ».'),
    M('a9-his-304', 3, T, 'À l\'école de Jules Ferry, après leur première leçon de lecture, les écolières sont', 'tout', 'toutes', 'fières de déchiffrer leur nom.', 'Devant « fières », adjectif féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes fières.'),
    M('a9-his-305', 3, T, 'En découvrant la galerie des Glaces, la jeune visiteuse reste', 'tout', 'tout', 'émue devant les miroirs et les lustres.', 'Devant « émue », qui commence par une voyelle, « tout » veut dire « très » et reste « tout », même au féminin.'),
    M('a9-his-306', 3, T, 'Sous les mains des tisserandes de la Chine ancienne, l\'étoffe de soie devient', 'tout', 'toute', 'douce et brillante.', 'Devant « douce », un adjectif féminin qui commence par une consonne, « tout » s\'accorde avec « l\'étoffe » : toute douce.'),
    M('a9-his-307', 3, T, 'En 1895, devant le premier film des frères Lumière, les spectatrices restent', 'tout', 'tout', 'étonnées.', 'Devant « étonnées », qui commence par une voyelle, « tout » veut dire « très » et ne change pas, même au féminin pluriel.'),
    M('a9-his-308', 3, T, 'À des milliers de kilomètres les uns des autres, Mayas et Grecs observent les', 'même', 'mêmes', 'étoiles et les mêmes planètes.', '« Mêmes » veut dire « pareilles » et parle du nom « étoiles », au pluriel : il prend un s.'),
    M('a9-his-309', 3, T, 'Après des années de restauration, la grande rosace de Notre-Dame reparaît', 'tout', 'toute', 'brillante sous le soleil.', 'Devant « brillante », adjectif féminin qui commence par une consonne, « tout » s\'accorde avec « la grande rosace » : toute brillante.'),
    M('a9-his-310', 3, T, 'En 1945, pour leur premier vote, les Françaises sont', 'tout', 'tout', 'heureuses de glisser leur bulletin dans l\'urne.', 'Devant « heureuses », qui commence par un h muet, « tout » veut dire « très » et ne change pas : tout heureuses.'),

    // Palier 4 (saisie) : pièges (tout pronom, tout devant un nombre, même pronom, tout sans petit mot)
    M('a9-his-401', 4, T, 'Niépce, Daguerre et les frères Lumière ont travaillé sur l\'image, et', 'tout', 'tous', 'restent célèbres aujourd\'hui.', 'Ici « tous » remplace ces inventeurs, un groupe masculin pluriel : c\'est un pronom, il prend un s (et on prononce le s).'),
    M('a9-his-402', 4, T, 'Pour l\'Exposition universelle de 1889, Paris inaugure une tour', 'tout', 'toute', 'neuve.', 'Devant « neuve », adjectif féminin qui commence par une consonne, « tout » s\'accorde avec « tour » : toute neuve.'),
    M('a9-his-403', 4, T, 'Lascaux, Chauvet et Niaux sont des grottes ornées, et', 'tout', 'toutes', 'trois gardent des peintures de la préhistoire.', '« Toutes » accompagne « trois », qui désigne trois grottes : féminin pluriel, il s\'écrit « toutes ».'),
    M('a9-his-404', 4, T, 'Les siècles passent, mais les règles du haïku japonais restent les', 'même', 'mêmes', ': trois vers très courts.', '« Les mêmes » veut dire « les mêmes règles » : il parle d\'un nom féminin pluriel et prend un s.'),
    M('a9-his-405', 4, T, 'Admirés et', 'même', 'même', 'copiés dans toute l\'Europe, les jardins à la française font la gloire de Le Nôtre.', 'Ici « même » veut dire « et aussi » devant le participe « copiés » : c\'est un adverbe, il ne change pas, malgré le pluriel.'),
    M('a9-his-406', 4, T, 'En 1903, Pierre et Marie Curie reçoivent', 'tout', 'tous', 'deux le prix Nobel de physique.', '« Tous » accompagne « deux », qui désigne Pierre et Marie : un homme et une femme, donc masculin pluriel, tous deux.'),
    M('a9-his-407', 4, T, 'Pour les encyclopédistes, le savoir doit circuler en', 'tout', 'toute', 'liberté.', '« Toute » accompagne directement le nom féminin « liberté », sans petit mot devant : il s\'accorde et prend un e.'),
    M('a9-his-408', 4, T, 'Après son vol en ballon, la jeune voyageuse redescend la chevelure', 'tout', 'toute', 'hérissée par le vent, mais ravie.', '« Hérissée » commence par un h aspiré (on dit « le hérisson », sans liaison) : il compte comme une consonne, donc toute hérissée.'),
    M('a9-his-409', 4, T, 'Après l\'averse, les tuiles colorées des Hospices de Beaune sont', 'tout', 'toutes', 'luisantes sous le soleil.', 'Devant « luisantes », adjectif féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes luisantes.'),
    M('a9-his-410', 4, T, 'Dans le bois de Vincennes, les guides racontent que Saint Louis rendait la justice sous un chêne ici', 'même', 'même', ', selon la tradition.', 'Placé après l\'adverbe « ici », « même » veut dire « exactement » : c\'est un adverbe, il reste invariable.')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 (QCM) : accord avec le sujet
    R('a10-his-101', 1, T, 'Au château, la dame s\'est', 'lever', 'levée', 'tôt pour préparer la fête de mai.', 'Qui s\'est levé ? « La dame », féminin singulier : le participe s\'accorde avec le sujet, levée.', ['levé', 'levés', 'lever']),
    R('a10-his-102', 1, T, 'Les savants de l\'Encyclopédie se sont', 'réunir', 'réunis', 'autour de Diderot.', 'Le sujet « les savants » est masculin pluriel : avec un verbe en « se », le participe s\'accorde, réunis.', ['réuni', 'réunies', 'réunir']),
    R('a10-his-103', 1, T, 'Le petit page s\'est', 'cacher', 'caché', 'derrière une tapisserie du château.', 'Le sujet « le petit page » est masculin singulier : le participe reste « caché », sans e ni s.', ['cachée', 'cachés', 'cacher']),
    R('a10-his-104', 1, T, 'Les premières montgolfières se sont', 'envoler', 'envolées', 'au-dessus de la foule.', 'Qui s\'est envolé ? « Les montgolfières », féminin pluriel : le participe s\'accorde et prend -es, envolées.', ['envolé', 'envolés', 'envoler']),
    R('a10-his-105', 1, T, 'Les jeunes princesses se sont', 'amuser', 'amusées', 'dans les jardins de Versailles.', 'Le sujet « les jeunes princesses » est féminin pluriel : le participe du verbe « s\'amuser » prend -es, amusées.', ['amusé', 'amusés', 'amuser']),
    R('a10-his-106', 1, T, 'Un matin, le moine copiste s\'est', 'réveiller', 'réveillé', 'avant l\'aube pour finir sa page.', 'Le sujet « le moine copiste » est masculin singulier : le participe reste « réveillé », sans e ni s.', ['réveillée', 'réveillés', 'réveiller']),
    R('a10-his-107', 1, T, 'En 1785, le ballon de Blanchard s\'est', 'poser', 'posé', 'près de Calais.', 'Qui s\'est posé ? « Le ballon », masculin singulier : le participe s\'écrit « posé ».', ['posée', 'posés', 'poser']),
    R('a10-his-108', 1, T, 'Les Romaines se sont', 'baigner', 'baignées', 'dans les thermes de la ville.', 'Le sujet « les Romaines » est féminin pluriel : le participe s\'accorde avec lui et prend -es, baignées.', ['baigné', 'baignés', 'baigner']),
    R('a10-his-109', 1, T, 'La jeune verrière s\'est', 'pencher', 'penchée', 'sur son vitrail pour le peindre.', 'Le sujet « la jeune verrière » est féminin singulier : le participe prend un e, penchée.', ['penché', 'penchées', 'pencher']),
    R('a10-his-110', 1, T, 'Vers l\'an mille, des explorateurs vikings se sont', 'installer', 'installés', 'quelque temps en Amérique du Nord.', 'Qui s\'est installé ? « Des explorateurs », masculin pluriel : le participe prend un s, installés.', ['installé', 'installées', 'installer']),

    // Palier 2 (saisie) : accord avec le sujet, verbes en -er
    R('a10-his-201', 2, T, 'Après la cérémonie du thé, la jeune Japonaise s\'est', 'reposer', 'reposée', 'dans le jardin du château.', 'Le sujet « la jeune Japonaise » est féminin singulier : le participe s\'accorde et prend un e, reposée.'),
    R('a10-his-202', 2, T, 'En 1783, Pilâtre de Rozier et le marquis d\'Arlandes se sont', 'envoler', 'envolés', 'de Paris à bord d\'une montgolfière.', 'Le sujet « Pilâtre de Rozier et le marquis d\'Arlandes » est masculin pluriel : le participe prend un s.'),
    R('a10-his-203', 2, T, 'La dame du château s\'est', 'promener', 'promenée', 'dans le jardin des plantes médicinales.', 'Qui s\'est promené ? « La dame du château », féminin singulier : le participe prend un e, promenée.'),
    R('a10-his-204', 2, T, 'Au XIXe siècle, les vieilles rues de Paris se sont', 'transformer', 'transformées', 'en larges boulevards.', 'Le sujet « les vieilles rues » est féminin pluriel : le participe prend -es, transformées.'),
    R('a10-his-205', 2, T, 'Avant de traverser la Manche en avion, Louis Blériot s\'est', 'préparer', 'préparé', 'avec soin.', 'Le sujet « Louis Blériot » est masculin singulier : le participe reste « préparé », sans e ni s.'),
    R('a10-his-206', 2, T, 'Les marchands se sont', 'rassembler', 'rassemblés', 'à Provins pour la grande foire de mai.', 'Qui s\'est rassemblé ? « Les marchands », masculin pluriel : le participe prend un s.'),
    R('a10-his-207', 2, T, 'Dans le Ballet royal de la Nuit, en 1653, le jeune Louis XIV s\'est', 'montrer', 'montré', 'en costume de soleil.', 'Le sujet « le jeune Louis XIV » est masculin singulier : le participe reste « montré », sans e ni s.'),
    R('a10-his-208', 2, T, 'Les jonques chinoises se sont', 'approcher', 'approchées', 'du port, chargées de soie.', 'Le sujet « les jonques », des bateaux chinois, est féminin pluriel : le participe prend -es.'),
    R('a10-his-209', 2, T, 'Pierre et Marie Curie se sont', 'marier', 'mariés', 'en 1895, à Sceaux.', 'Le sujet réunit un homme et une femme : le participe se met au masculin pluriel, mariés.'),
    R('a10-his-210', 2, T, 'L\'hirondelle s\'est', 'percher', 'perchée', 'sur une gargouille de Notre-Dame.', 'Le sujet « l\'hirondelle » est féminin singulier : le participe s\'accorde avec lui et prend un e.'),

    // Palier 3 (saisie) : sujet éloigné, participes en -i, -is, -int, sujets à bien lire
    R('a10-his-301', 3, T, 'Bercé par le chant des moines, le petit novice s\'est', 'endormir', 'endormi', 'dans la bibliothèque de l\'abbaye.', 'Le sujet « le petit novice » est masculin singulier : le participe de « s\'endormir » s\'écrit « endormi ».'),
    R('a10-his-302', 3, T, 'Après une longue montée vers le Machu Picchu, la voyageuse s\'est', 'asseoir', 'assise', 'pour admirer la cité des Incas.', 'Le sujet « la voyageuse » est féminin singulier : « assis » prend un e et devient « assise ».'),
    R('a10-his-303', 3, T, 'Léonard de Vinci, le savant aux mille idées, s\'est', 'mettre', 'mis', 'en route vers Amboise en 1516.', 'Le sujet est « Léonard de Vinci », masculin singulier, pas « les idées » : le participe s\'écrit « mis ».'),
    R('a10-his-304', 3, T, 'Dans la Chine ancienne, les fileuses de soie du village se sont', 'joindre', 'jointes', 'aux fêtes du printemps.', 'Le sujet « les fileuses » est féminin pluriel : « joint » prend -es et devient « jointes ».'),
    R('a10-his-305', 3, T, 'Ma grand-mère et ma tante se sont', 'souvenir', 'souvenues', 'de leur première montée à la tour Eiffel.', 'Le sujet « ma grand-mère et ma tante » est féminin pluriel : le participe « souvenu » prend -es.'),
    R('a10-his-306', 3, T, 'En juillet, la petite ville tout entière s\'est', 'réjouir', 'réjouie', 'du passage du Tour de France.', 'Qui s\'est réjoui ? « La petite ville », féminin singulier : le participe prend un e, réjouie.'),
    R('a10-his-307', 3, T, 'Pour la fête médiévale, Hugo et son cousin Malo se sont', 'déguiser', 'déguisés', 'en bâtisseurs de cathédrales.', 'Le sujet « Hugo et son cousin Malo » est masculin pluriel : le participe prend un s, déguisés.'),
    R('a10-his-308', 3, T, 'La gare d\'Orsay, construite pour l\'Exposition de 1900, s\'est', 'transformer', 'transformée', 'en musée.', 'Le sujet est « la gare », féminin singulier, et non « musée » : le participe prend un e, transformée.'),
    R('a10-his-309', 3, T, 'Hier, mon cousin et moi, nous nous sommes', 'plonger', 'plongés', 'dans Les Trois Mousquetaires.', '« Nous » désigne « mon cousin et moi » : avec un garçon dans le groupe, le participe est au masculin pluriel.'),
    R('a10-his-310', 3, T, 'Grâce à l\'imprimerie, les idées nouvelles de la Renaissance se sont', 'répandre', 'répandues', 'dans toute l\'Europe.', 'Le sujet « les idées » est féminin pluriel : le participe « répandu » prend -es, répandues.'),

    // Palier 4 (saisie) : les pièges de la carte
    R('a10-his-401', 4, T, 'Avant de pétrir le pain, la boulangère s\'est', 'laver', 'lavé', 'les mains à la fontaine du village.', 'Elle a lavé quoi ? « les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-his-402', 4, T, 'Devant le vitrail enfin terminé, les deux jeunes apprenties se sont', 'sourire', 'souri', 'avec fierté.', 'On sourit À quelqu\'un : « se » ne répond pas à la question « qui ? ». Pas d\'accord, souri.'),
    R('a10-his-403', 4, T, 'Aux foires de Champagne, les marchands italiens et flamands se sont', 'parler', 'parlé', 'de leurs étoffes.', 'On parle À quelqu\'un : « se » veut dire « l\'un à l\'autre ». Il ne répond pas à « qui ? » : pas d\'accord, parlé.'),
    R('a10-his-404', 4, T, 'Pendant des générations, les bâtisseurs se sont', 'succéder', 'succédé', 'sur le chantier de la cathédrale de Strasbourg.', 'On succède À quelqu\'un : « se » ne répond pas à « qui ? ». Le participe ne s\'accorde pas, succédé.'),
    R('a10-his-405', 4, T, 'Pour la fête de la Lune, la jeune Chinoise s\'est', 'mettre', 'mis', 'dans les cheveux une épingle de jade.', 'Elle a mis quoi ? « une épingle », placée après le verbe : le participe ne s\'accorde pas, mis.'),
    R('a10-his-406', 4, T, 'La lunette que Galilée s\'est', 'fabriquer', 'fabriquée', 'lui permet d\'observer les lunes de Jupiter.', 'Il a fabriqué quoi ? « que », mis pour « la lunette », placé avant : le participe s\'accorde, fabriquée.'),
    R('a10-his-407', 4, T, 'Les visiteuses se sont', 'apercevoir', 'aperçues', 'de la beauté des vitraux de la Sainte-Chapelle.', '« S\'apercevoir de » s\'emploie toujours avec « se » : le participe s\'accorde avec « les visiteuses », aperçues.'),
    R('a10-his-408', 4, T, 'Pasteur et ses collaborateurs se sont', 'rendre', 'rendu', 'compte que de minuscules êtres vivants font fermenter le jus de raisin.', 'Ils ont rendu quoi ? « compte », placé après le verbe : le participe ne s\'accorde pas, rendu.'),
    R('a10-his-409', 4, T, 'Les épices que les marchands des foires se sont', 'procurer', 'procurées', 'viennent de très loin.', 'Ils ont procuré quoi ? « que », mis pour « les épices », placé avant : le participe s\'accorde, procurées.'),
    R('a10-his-410', 4, T, 'Les deux amies se sont', 'promettre', 'promis', 'de lire ensemble Cyrano de Bergerac.', 'On promet À quelqu\'un : « se » ne répond pas à « quoi ? », la promesse vient après. Pas d\'accord, promis.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 (QCM) : noms composés courants
    D('a11-his-101', 1, T, 'Au soleil, les vitraux de la Sainte-Chapelle dessinent de petits', 'arc-en-ciel', 'arcs-en-ciel', 'sur le sol.', 'Seul « arc » est un nom qui peut se compter : il prend un s. Il n\'y a qu\'un ciel, donc « ciel » ne change pas.', ['arc-en-ciels', 'arcs-en-ciels', 'arc-en-ciel']),
    D('a11-his-102', 1, T, 'Au théâtre grec, les acteurs jouent les aventures des', 'demi-dieu', 'demi-dieux', 'comme Héraclès.', '« Demi » placé devant le nom ne change jamais ; seul le nom « dieu » prend la marque du pluriel, un x.', ['demis-dieux', 'demi-dieus', 'demi-dieu']),
    D('a11-his-103', 1, T, 'Au Louvre, nous admirons les', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de la Renaissance.', 'Ce sont des chefs qui sont « d\'œuvre » : seul le premier nom, « chef », prend un s. « D\'œuvre » ne change pas.', ['chef-d\'œuvres', 'chefs-d\'œuvres', 'chef-d\'œuvre']),
    D('a11-his-104', 1, T, 'Les', 'bas-relief', 'bas-reliefs', 'de la cathédrale d\'Amiens montrent les travaux des mois.', '« Bas » finit déjà par s, et le nom « relief » prend un s au pluriel, après « les » : des bas-reliefs.', ['bas-relief', 'bas-reliefes', 'bass-reliefs']),
    D('a11-his-105', 1, T, 'Mes deux', 'grand-père', 'grands-pères', 'se souviennent du premier vol du Concorde.', 'Dans « grand-père », « grand » est un adjectif et « père » un nom : les deux prennent un s, grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    D('a11-his-106', 1, T, 'Le duc de Bourgogne et Philippe V d\'Espagne sont des', 'petit-fils', 'petits-fils', 'de Louis XIV.', '« Petit » est un adjectif qui prend un s ; « fils » finit déjà par s et ne change pas : des petits-fils.', ['petit-fils', 'petits-fil', 'petit-fil']),
    D('a11-his-107', 1, T, 'Ces deux apprenties sont des', 'demi-sœur', 'demi-sœurs', ': elles ont le même père, le maître verrier.', '« Demi » devant le nom ne change jamais ; seul le nom « sœur » prend un s au pluriel : des demi-sœurs.', ['demis-sœurs', 'demi-sœur', 'demies-sœurs']),
    D('a11-his-108', 1, T, 'Sur les vases grecs, les centaures sont des', 'homme-cheval', 'hommes-chevaux', 'peints en noir.', 'Les deux morceaux sont des noms : « homme » prend un s et « cheval » devient « chevaux », des hommes-chevaux.', ['homme-chevaux', 'hommes-chevals', 'hommes-cheval']),
    D('a11-his-109', 1, T, 'Pour la fête de la Saint-Jean, les villageois forment deux', 'demi-cercle', 'demi-cercles', 'autour du feu.', '« Demi » placé devant le nom ne change jamais ; seul le nom « cercle » prend un s : deux demi-cercles.', ['demis-cercles', 'demi-cercle', 'demis-cercle']),
    D('a11-his-110', 1, T, 'Au Moyen Âge, le hennin et le chaperon sont des', 'couvre-chef', 'couvre-chefs', 'à la mode.', '« Couvre » vient du verbe « couvrir » et ne change pas ; le nom « chef » prend un s : des couvre-chefs.', ['couvres-chefs', 'couvre-chef', 'couvres-chef']),

    // Palier 2 (saisie)
    D('a11-his-201', 2, T, 'Au Moyen Âge, dans la grande salle de la ferme, les deux', 'grand-mère', 'grands-mères', 'filent la laine au coin du feu.', '« Grand » est un adjectif et « mère » un nom : les deux prennent un s au pluriel, des grands-mères.', { variants: ['grand-mères'] }),
    D('a11-his-202', 2, T, 'Victor Hugo écrit L\'Art d\'être grand-père pour ses', 'petit-enfant', 'petits-enfants', ', Georges et Jeanne.', '« Petit » est un adjectif et « enfant » un nom : les deux prennent un s, des petits-enfants.'),
    D('a11-his-203', 2, T, 'Les premiers', 'timbre-poste', 'timbres-poste', 'français paraissent en 1849, avec le visage de Cérès.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, « poste » ne change pas.'),
    D('a11-his-204', 2, T, 'Ces deux jeunes compagnons bâtisseurs sont des', 'demi-frère', 'demi-frères', 'qui taillent la pierre ensemble.', '« Demi » placé devant le nom ne change jamais ; seul le nom « frère » prend un s : des demi-frères.'),
    D('a11-his-205', 2, T, 'Pour les Chinois, les lanternes rouges du Nouvel An sont des', 'porte-bonheur', 'porte-bonheur', 'très appréciés.', '« Porte » vient du verbe « porter » et ne change pas, et le bonheur reste au singulier. On admet aussi porte-bonheurs.', { variants: ['porte-bonheurs'] }),
    D('a11-his-206', 2, T, 'Au Moyen Âge, les hérauts sont les', 'porte-parole', 'porte-parole', 'qui annoncent les nouvelles du roi dans les villes.', '« Porte » vient du verbe « porter » et ne change pas ; « parole » reste au singulier. On admet aussi porte-paroles.', { variants: ['porte-paroles'] }),
    D('a11-his-207', 2, T, 'Au XVIIIe siècle, les', 'sage-femme', 'sages-femmes', 'apprennent leur métier grâce aux leçons de Madame du Coudray.', '« Sage » est un adjectif et « femme » un nom : les deux prennent un s au pluriel, des sages-femmes.'),
    D('a11-his-208', 2, T, 'Au printemps, de petits', 'rouge-gorge', 'rouges-gorges', 'chantent dans les bosquets de Versailles.', '« Rouge » est un adjectif et « gorge » un nom : les deux prennent un s au pluriel, des rouges-gorges.'),
    D('a11-his-209', 2, T, 'Notre classe passe deux', 'après-midi', 'après-midi', 'à visiter le château de Chambord et son grand escalier.', '« Après » est un petit mot qui ne change pas, et « midi » reste « midi ». On admet aussi « après-midis ».', { variants: ['après-midis'] }),
    D('a11-his-210', 2, T, 'Les jardiniers de Le Nôtre dessinent des', 'plate-bande', 'plates-bandes', 'en forme d\'arabesques.', '« Plate » est un adjectif et « bande » un nom : les deux prennent un s au pluriel, des plates-bandes.'),

    // Palier 3 (saisie)
    D('a11-his-301', 3, T, 'Les Gauloises portent des bracelets de bronze sur les', 'avant-bras', 'avant-bras', 'et parfois un torque autour du cou.', '« Avant » est un petit mot qui ne change pas, et « bras » finit déjà par s : des avant-bras, sans changement.'),
    D('a11-his-302', 3, T, 'À la foire de Troyes, le vieux marchand de drap devine toujours les', 'arrière-pensée', 'arrière-pensées', 'de ses clients.', '« Arrière » est un mot invariable qui ne change jamais ; seul le nom « pensée » prend un s : des arrière-pensées.'),
    D('a11-his-303', 3, T, 'Dans une ferme du Moyen Âge, la fermière file la laine avec ses deux', 'belle-sœur', 'belles-sœurs', ', venues du village voisin.', '« Belle » est un adjectif et « sœur » un nom : les deux prennent un s au pluriel, des belles-sœurs.'),
    D('a11-his-304', 3, T, 'Avec leur coque presque plate, les drakkars vikings passent sans peine au-dessus des', 'haut-fond', 'hauts-fonds', 'des rivières.', '« Haut » est un adjectif et « fond » un nom : les deux prennent un s au pluriel, des hauts-fonds.'),
    D('a11-his-305', 3, T, 'Le Dauphin Louis est le fils de Louis XV : ses filles Clotilde et Élisabeth sont donc des', 'petite-fille', 'petites-filles', 'du roi.', '« Petite » est un adjectif et « fille » un nom : les deux prennent un s au pluriel, des petites-filles.'),
    D('a11-his-306', 3, T, 'Au Muséum d\'histoire naturelle de Paris, les savants étudient des', 'oiseau-lyre', 'oiseaux-lyres', 'venus d\'Australie, à la queue en forme de lyre.', '« Oiseau » et « lyre » sont deux noms : les deux prennent la marque du pluriel, un x pour « oiseaux », un s pour « lyres ».'),
    D('a11-his-307', 3, T, 'Dans les', 'basse-cour', 'basses-cours', 'des châteaux forts, on élève des poules, des oies et des canards.', '« Basse » est un adjectif et « cour » un nom : les deux prennent un s au pluriel, des basses-cours.'),
    D('a11-his-308', 3, T, 'Les', 'garde-manger', 'garde-manger', 'des fermes d\'autrefois contiennent du fromage, du lard et des pommes.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. On admet aussi garde-mangers.', { variants: ['garde-mangers'] }),
    D('a11-his-309', 3, T, 'Les druides cueillent des plantes pour leurs remèdes dans les', 'sous-bois', 'sous-bois', 'de la forêt gauloise.', '« Sous » est un petit mot qui ne change pas, et « bois » finit déjà par s : sous-bois reste invariable.'),
    D('a11-his-310', 3, T, 'Pour ton exposé sur la Renaissance, tape les', 'mot-clé', 'mots-clés', '« Léonard de Vinci » et « Amboise ».', '« Mot » et « clé » sont deux noms : les deux prennent un s au pluriel, des mots-clés.', { variants: ['mots-clefs'] }),

    // Palier 4 (saisie) : pièges
    D('a11-his-401', 4, T, 'Mes', 'arrière-grand-parent', 'arrière-grands-parents', 'ont découvert la télévision en couleur en 1967.', '« Arrière » est un petit mot qui ne change pas ; « grand » et « parent » prennent un s : arrière-grands-parents.'),
    D('a11-his-402', 4, T, 'Dans les villages d\'autrefois, on fête le baptême des', 'nouveau-né', 'nouveau-nés', 'par un grand repas.', '« Nouveau » veut dire ici « nouvellement » (nés depuis peu) : il ne change pas. Seul « né » prend un s : des nouveau-nés.'),
    D('a11-his-403', 4, T, 'Offerte par la France en 1886, la statue de la Liberté de Bartholdi se dresse non loin des', 'gratte-ciel', 'gratte-ciel', 'de New York.', '« Gratte » vient du verbe « gratter » et il n\'y a qu\'un ciel : rien ne change. On admet aussi gratte-ciels.', { variants: ['gratte-ciels'] }),
    D('a11-his-404', 4, T, 'Au Moyen Âge, les marchands rangent leurs pièces dans des aumônières, les ancêtres de nos', 'porte-monnaie', 'porte-monnaie', '.', '« Porte » vient du verbe « porter » et ne change pas ; « monnaie » reste au singulier. On admet aussi porte-monnaies.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    D('a11-his-405', 4, T, 'Dans leurs chansons, les troubadours célèbrent leurs', 'bien-aimé', 'bien-aimées', ', les dames de leur cœur.', '« Bien » est un adverbe qui ne change jamais ; « aimé » s\'accorde avec « les dames », féminin pluriel : bien-aimées.'),
    D('a11-his-406', 4, T, 'Les Chinois inventent les', 'cerf-volant', 'cerfs-volants', 'il y a plus de deux mille ans.', '« Cerf » est un nom et « volant » un adjectif : les deux prennent un s au pluriel, des cerfs-volants.'),
    D('a11-his-407', 4, T, 'Dans cette famille de verriers, les jumeaux Jeanne et Pierre sont les', 'premier-né', 'premiers-nés', 'du maître de l\'atelier.', 'Contrairement à « nouveau » dans nouveau-nés, « premier » est un adjectif qui s\'accorde : une fille et un garçon, masculin pluriel, premiers-nés.'),
    D('a11-his-408', 4, T, 'Dans les forêts royales, comme celle de Fontainebleau, les', 'garde-chasse', 'gardes-chasse', 'veillent sur les cerfs et les biches.', 'Ici « garde » est une personne, donc un nom : il prend un s, au contraire de garde-manger. On admet aussi gardes-chasses.', { variants: ['gardes-chasses'] }),
    D('a11-his-409', 4, T, 'Pendant les Grandes Eaux de Versailles, des', 'haut-parleur', 'haut-parleurs', 'diffusent la musique de Lully.', 'Ici « haut » veut dire « fort, à voix haute » et ne change pas ; seul « parleur » prend un s : des haut-parleurs.', { variants: ['hautparleurs'] }),
    D('a11-his-410', 4, T, 'Dans certaines grottes ornées de la préhistoire vivent aujourd\'hui des', 'chauve-souris', 'chauves-souris', 'paisibles.', '« Chauve » est un adjectif qui prend un s ; « souris » finit déjà par s et ne change pas : des chauves-souris.')
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 (QCM) : toutes les cartes mélangées
    P12('a12-his-101', 1, T, 'Les grands voyageurs de la Renaissance décrivent des', 'monde', 'mondes', 'lointains et merveilleux.', 'Le petit mot « des » annonce plusieurs mondes : le nom prend un s, des mondes.', ['monde', 'mondex', 'mondent']),
    A12('a12-his-102', 1, T, 'Les bâtisseurs du Moyen Âge élèvent des clochers', 'haut', 'hauts', 'et solides.', 'L\'adjectif parle des « clochers », masculin pluriel : on ajoute seulement un s, hauts.', ['haut', 'haute', 'hautes']),
    V12('a12-his-103', 1, T, 'Les chevaux de la diligence', 'tirer', 'tirent', 'la lourde voiture vers Lyon.', 'Qui est-ce qui tire ? « Les chevaux », on peut dire « ils » : au présent, le verbe prend -ent.', ['tire', 'tires', 'tirer']),
    C12('a12-his-104', 1, T, 'Les enfants du village', 'lire', 'lisent', 'leurs premiers mots sur l\'ardoise.', 'Le chef de la phrase est « les enfants », pas « le village » : avec « ils », le verbe s\'écrit « lisent ».', ['lit', 'lis', 'lire']),
    E12('a12-his-105', 1, T, 'Les frères Lumière sont', 'devenir', 'devenus', 'célèbres grâce au cinéma.', 'Avec « être », le participe s\'accorde avec le sujet « les frères », masculin pluriel : devenus.', ['devenu', 'devenues', 'devenir']),
    H12('a12-his-106', 1, T, 'Les rois de France ont', 'choisir', 'choisi', 'la ville de Reims pour leur sacre.', 'Avec « avoir », la réponse à « quoi ? », « la ville de Reims », vient après : le participe ne s\'accorde pas.', ['choisis', 'choisir', 'choisit']),
    K12('a12-his-107', 1, T, 'Au Japon, le toit de cuivre du vieux temple a pris une couleur', 'vert', 'verte', '.', '« Vert » est une couleur simple : elle s\'accorde avec « une couleur », féminin singulier, verte.', ['vert', 'verts', 'vertes']),
    N12('a12-his-108', 1, T, 'Dans la bibliothèque de l\'abbaye, le moine a compté', '540', 'cinq cent quarante', 'manuscrits.', '« Cent » est multiplié par cinq, mais il ne finit pas le nombre : suivi de « quarante », il ne prend pas de s.', ['cinq cents quarante', 'cinq cent quarantes', 'cinq-cents-quarante']),
    M12('a12-his-109', 1, T, 'Le maître verrier vérifie ses couleurs avant', 'tout', 'toute', 'cuisson.', '« Tout » accompagne directement « cuisson », un nom féminin singulier : il prend un e, toute.', ['tout', 'tous', 'toutes']),
    R12('a12-his-110', 1, T, 'Les dentellières du village se sont', 'rassembler', 'rassemblées', 'devant l\'église.', 'Le sujet « les dentellières » est féminin pluriel : avec un verbe en « se », le participe prend -es.', ['rassemblé', 'rassemblés', 'rassembler']),

    // Palier 2 (saisie)
    D12('a12-his-201', 2, T, 'Au musée du Louvre, les statues grecques représentent souvent des', 'demi-dieu', 'demi-dieux', 'comme Héraclès.', '« Demi » placé devant le nom ne change jamais ; seul « dieu » prend la marque du pluriel, un x.'),
    P12('a12-his-202', 2, T, 'Les scribes mayas gravent des', 'hiéroglyphe', 'hiéroglyphes', 'sur de grandes stèles de pierre.', 'Le petit mot « des » annonce plusieurs hiéroglyphes : le nom prend un s au pluriel.'),
    A12('a12-his-203', 2, T, 'Au XIXe siècle, la locomotive à vapeur est une machine très', 'puissant', 'puissante', 'qui tire de longs trains.', 'L\'adjectif parle d\'« une machine », féminin singulier : on ajoute un e, puissante.'),
    V12('a12-his-204', 2, T, 'Vous', 'connaître', 'connaissez', 'peut-être le pont du Gard, un aqueduc romain à trois étages.', 'Le sujet est « vous » : au présent, le verbe « connaître » se termine par -ez, vous connaissez.'),
    E12('a12-his-205', 2, T, 'Ce matin, Hugo et Jade sont', 'aller', 'allés', 'au château de Chambord.', 'Avec « être », on accorde avec le sujet : un garçon et une fille, cela donne le masculin pluriel, allés.'),
    H12('a12-his-206', 2, T, 'À Bibracte, les archéologues ont', 'retrouver', 'retrouvé', 'les ateliers des forgerons gaulois.', 'Avec « avoir », la réponse à « quoi ? », « les ateliers », vient après : le participe ne s\'accorde pas.'),
    K12('a12-his-207', 2, T, 'Pour la fête au château, les dames portent des robes', 'turquoise', 'turquoise', 'brodées d\'or.', '« Turquoise » est le nom d\'une pierre devenu couleur : il ne s\'accorde pas, des robes turquoise.'),
    N12('a12-his-208', 2, T, 'Selon la tradition, les Grecs organisent les premiers Jeux d\'Olympie en', '776', 'sept cent soixante-seize', 'avant notre ère.', '« Cent » est suivi d\'autres nombres, il ne prend pas de s ; « soixante-seize » prend un trait d\'union.'),
    M12('a12-his-209', 2, T, 'À l\'école de Jules Ferry, les élèves récitent', 'tout', 'toutes', 'les règles de grammaire.', '« Toutes » accompagne « les règles », un nom féminin pluriel : « tout » prend -es.'),
    R12('a12-his-210', 2, T, 'Invité par François Ier, Léonard de Vinci s\'est', 'installer', 'installé', 'au Clos Lucé, près d\'Amboise.', 'Avec un verbe en « se », on accorde avec le sujet « Léonard de Vinci », masculin singulier : installé.'),

    // Palier 3 (saisie)
    C12('a12-his-301', 3, T, 'Les vieilles colonnes', 'grec', 'grecques', 'inspirent les architectes de la Renaissance.', 'L\'adjectif parle des « colonnes », féminin pluriel : « grec » devient « grecque », puis prend un s.'),
    E12('a12-his-302', 3, T, 'Les jumelles du maître verrier sont', 'naître', 'nées', 'à Chartres, au pied de la cathédrale.', 'Avec « être », le participe s\'accorde avec « les jumelles », féminin pluriel : « né » devient « nées ».'),
    H12('a12-his-303', 3, T, 'Les lettres que Voltaire a', 'recevoir', 'reçues', 'remplissent des volumes entiers.', 'Il a reçu quoi ? « que », mis pour « les lettres », placé avant « avoir » : le participe s\'accorde, reçues.'),
    K12('a12-his-304', 3, T, 'Sur les vitraux de la Sainte-Chapelle, certaines robes sont', 'bleu clair', 'bleu clair', 'et brillent au soleil.', '« Bleu clair » est une couleur faite de deux mots : elle ne s\'accorde pas, même avec « les robes ».'),
    N12('a12-his-305', 3, T, 'Dans un roman de Jules Verne, Phileas Fogg fait le tour du monde en', '80', 'quatre-vingts', 'jours.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s, quatre-vingts.'),
    M12('a12-his-306', 3, T, 'En écoutant les poèmes de Ronsard, les dames de la cour restent', 'tout', 'tout', 'émues.', 'Devant « émues », qui commence par une voyelle, « tout » veut dire « très » et reste « tout », même au féminin pluriel.'),
    R12('a12-his-307', 3, T, 'Pour le carnaval de l\'école, le petit Paul s\'est', 'habiller', 'habillé', 'en princesse de la Renaissance.', 'Le sujet est « Paul », masculin singulier, et non « princesse » : le participe s\'écrit « habillé ».'),
    V12('a12-his-308', 3, T, 'À la cour de Louis XIV, les nobles', 'boire', 'boivent', 'du chocolat chaud, une boisson encore nouvelle.', 'Le sujet « les nobles » est au pluriel : au présent, « boire » devient « ils boivent ».'),
    D12('a12-his-309', 3, T, 'Les moines copistes glissent des', 'marque-page', 'marque-pages', 'en tissu dans leurs gros livres.', '« Marque » vient du verbe « marquer » et ne change pas ; « page » est un nom qui prend un s.'),
    A12('a12-his-310', 3, T, 'Au Japon, les maîtresses de la cérémonie du thé sont des hôtesses', 'gentil', 'gentilles', 'et attentives.', 'L\'adjectif parle des « hôtesses », féminin pluriel : « gentil » double son l, gentilles.'),

    // Palier 4 (saisie) : pièges de toutes les cartes
    H12('a12-his-401', 4, T, 'Les vitraux de la cathédrale ? Les maîtres verriers les ont', 'installer', 'installés', 'un à un dans les fenêtres.', 'Ils ont installé quoi ? « les », mis pour « les vitraux », placé avant « avoir » : le participe s\'accorde, installés.'),
    E12('a12-his-402', 4, T, 'Après la foire, le marchand et sa fille sont', 'retourner', 'retournés', 'ensemble à Troyes.', 'Avec « être », le sujet réunit un homme et une femme : le participe se met au masculin pluriel, retournés.'),
    C12('a12-his-403', 4, T, 'Au château de Versailles, sous Louis XIV,', 'vivre', 'vivent', 'des milliers de courtisans et de serviteurs.', 'Qui est-ce qui vit ? « Des milliers de courtisans », placés après le verbe : il est au pluriel, vivent.'),
    N12('a12-his-404', 4, T, 'Les menhirs de Carnac sont dressés depuis plus de', '4 000', 'quatre mille', 'ans.', 'Contrairement à « cent » et « vingt », « mille » ne prend jamais de s, même multiplié par quatre : quatre mille.'),
    K12('a12-his-405', 4, T, 'Sur cette enluminure, le moine peint un ciel bleu et des étoiles', 'or', 'or', 'qui scintillent.', '« Or » est le nom d\'un métal devenu couleur : il ne s\'accorde pas, même avec « des étoiles ».'),
    R12('a12-his-406', 4, T, 'Au siècle des Lumières, les savants se sont', 'échanger', 'échangé', 'des milliers de lettres à travers l\'Europe.', 'Ils ont échangé quoi ? « des milliers de lettres », placés après le verbe : pas d\'accord, échangé.'),
    M12('a12-his-407', 4, T, 'Peinte par Léonard de Vinci, la Joconde semble', 'tout', 'toute', 'souriante quand on la regarde.', 'Devant « souriante », adjectif féminin qui commence par une consonne, « tout » s\'accorde : toute souriante.'),
    D12('a12-his-408', 4, T, 'Les sculpteurs romans créent des', 'haut-relief', 'hauts-reliefs', 'sur les tympans des églises.', 'Ici « haut » est un adjectif qui décrit le relief : les deux mots prennent un s, des hauts-reliefs.'),
    A12('a12-his-409', 4, T, 'Le forgeron gaulois et sa fille sont très', 'adroit', 'adroits', 'pour travailler le fer.', 'L\'adjectif parle d\'un homme et d\'une fille : un masculin et un féminin ensemble donnent le masculin pluriel.'),
    P12('a12-his-410', 4, T, 'À Venise comme à Nice, les', 'carnaval', 'carnavals', 'remplissent les rues de masques et de couleurs.', 'Piège : la plupart des noms en -al font -aux, mais « carnaval » fait partie des exceptions, comme bal ou festival : des carnavals.')
  ]);
})();
