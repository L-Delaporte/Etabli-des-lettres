/** Thème animaux : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'animaux';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-ani-101', 1, T, 'Hier matin, le vétérinaire a', 'vacciner', 'vacciné', 'les six chiots de la ferme.', '« Hier matin » et l\'auxiliaire « a » annoncent le passé composé. Verbe en -er : le participe passé finit par -é.', ['vacciner', 'vaccinait', 'vaccinez']),
    C('c5-ani-102', 1, T, 'La semaine dernière, nous avons', 'observer', 'observé', 'un couple de cigognes sur le clocher.', '« La semaine dernière » et « avons » forment le passé composé. Remplace par « vendu » : c\'est le participe en -é.', ['observer', 'observions', 'observez']),
    C('c5-ani-103', 1, T, 'Ce matin, j\'ai', 'nourrir', 'nourri', 'les lapins avec des fanes de carottes.', 'Après « j\'ai », il faut le participe passé. Au féminin, « nourrie » : rien ne s\'entend après le i, donc nourri.', ['nourris', 'nourrit', 'nourrir']),
    C('c5-ani-104', 1, T, 'Hier, les soigneurs ont', 'laver', 'lavé', 'l\'éléphant avec un gros tuyau d\'arrosage.', '« Hier » et l\'auxiliaire « ont » annoncent le passé composé. Verbe en -er : le participe passé se termine par -é.', ['laver', 'lavaient', 'lavez']),
    C('c5-ani-105', 1, T, 'Samedi dernier, tu as', 'caresser', 'caressé', 'les chèvres de la ferme pédagogique.', 'Après « tu as », on écrit le participe passé. Remplace par « vendu » : pour un verbe en -er, c\'est -é, caressé.', ['caresser', 'caressais', 'caressez']),
    C('c5-ani-106', 1, T, 'L\'an dernier, le castor a', 'bâtir', 'bâti', 'un barrage de branches sur la rivière.', '« L\'an dernier » et « a » forment le passé composé. « Bâtir » est comme « finir » : son participe finit par -i.', ['bâtis', 'bâtit', 'bâtir']),
    C('c5-ani-107', 1, T, 'Cet après-midi, vous avez', 'choisir', 'choisi', 'un nom pour le nouveau poulain.', 'Après « vous avez », c\'est le participe passé. Au féminin, « choisie » : on n\'entend rien après le i, donc choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-ani-108', 1, T, 'Au printemps dernier, deux mésanges ont', 'installer', 'installé', 'leur nid dans notre nichoir.', '« Au printemps dernier » et l\'auxiliaire « ont » forment le passé composé. Verbe en -er : participe en -é.', ['installer', 'installaient', 'installez']),
    C('c5-ani-109', 1, T, 'Hier soir, le hibou a', 'hululer', 'hululé', 'longtemps dans le grand chêne.', '« Hier soir » et l\'auxiliaire « a » annoncent le passé composé. Le participe d\'un verbe en -er finit par -é.', ['hululer', 'hululait', 'hululez']),
    C('c5-ani-110', 1, T, 'Ce matin, nous avons', 'remplir', 'rempli', 'la mangeoire des oiseaux de graines de tournesol.', 'Après « nous avons », il faut le participe passé. « Remplir » se conjugue comme « finir » : rempli, en -i.', ['remplis', 'remplit', 'remplir']),

    // Palier 2 : saisie, participes en -é, -i et -u
    C('c5-ani-201', 2, T, 'Hier, Winnie l\'ourson a', 'voir', 'vu', 'des abeilles dans un chêne.', '« Hier » et l\'auxiliaire « a » annoncent le passé composé. Le participe passé de « voir » est « vu », en -u.'),
    C('c5-ani-202', 2, T, 'La semaine dernière, le soigneur a', 'peser', 'pesé', 'le bébé panda sur une grande balance.', '« La semaine dernière » et « a » forment le passé composé. Verbe en -er : le participe passé finit par -é.'),
    C('c5-ani-203', 2, T, 'Ce matin, les vaches ont', 'boire', 'bu', 'l\'eau fraîche de l\'abreuvoir.', 'Après l\'auxiliaire « ont », on écrit le participe passé. Celui de « boire » est très court : bu, en -u.'),
    C('c5-ani-204', 2, T, 'Hier soir, tu as', 'lire', 'lu', 'un livre passionnant sur les manchots.', '« Hier soir » et « tu as » demandent le participe passé. Le participe de « lire » est « lu », sans lettre muette.'),
    C('c5-ani-205', 2, T, 'Cette semaine, les poussins ont', 'grandir', 'grandi', 'très vite sous la lampe chauffante.', 'Après « ont », c\'est le participe passé. « Grandir » se conjugue comme « finir » : le participe finit par -i.'),
    C('c5-ani-206', 2, T, 'Ce matin, le berger a', 'rassembler', 'rassemblé', 'ses moutons avant de descendre de l\'alpage.', '« Ce matin » et l\'auxiliaire « a » forment le passé composé. Remplace par « vendu » : participe en -é.'),
    C('c5-ani-207', 2, T, 'L\'été dernier, j\'ai', 'entendre', 'entendu', 'le chant du coucou dans la forêt.', '« L\'été dernier » et « j\'ai » annoncent le passé composé. Le participe d\'« entendre » finit par -u : entendu.'),
    C('c5-ani-208', 2, T, 'Hier, la petite jument a', 'obéir', 'obéi', 'à toutes les consignes de sa cavalière.', 'Après l\'auxiliaire « a », il faut le participe passé. « Obéir » est comme « finir » : il finit par -i, obéi.'),
    C('c5-ani-209', 2, T, 'Ce matin, vous avez', 'brosser', 'brossé', 'la crinière du poney, puis vous avez nettoyé ses sabots.', '« Vous avez nettoyé » est au passé composé, ce verbe aussi : après « avez », participe en -é.'),
    C('c5-ani-210', 2, T, 'Cette nuit, nous avons', 'attendre', 'attendu', 'le passage des hérissons dans le jardin.', '« Cette nuit » et « nous avons » forment le passé composé. Le participe d\'« attendre » finit par -u : attendu.'),

    // Palier 3 : saisie, participes en -is, -it, -ert, -int, et être avec un verbe de mouvement
    C('c5-ani-301', 3, T, 'Hier, le vétérinaire a', 'prendre', 'pris', 'la température du petit veau.', 'Après « a », c\'est le participe passé. Mets-le au féminin : « prise » fait entendre le s, donc pris.'),
    C('c5-ani-302', 3, T, 'Ce matin, la soigneuse a', 'ouvrir', 'ouvert', 'la porte de l\'enclos des kangourous.', '« Ce matin » et l\'auxiliaire « a » forment le passé composé. Le participe d\'« ouvrir » est « ouvert », en -ert.'),
    C('c5-ani-303', 3, T, 'L\'an dernier, mon grand-père a', 'peindre', 'peint', 'des renards sur le mur de la grange.', 'Après « a », c\'est le participe passé. Au féminin, « peinte » fait entendre le t : le participe est peint.'),
    C('c5-ani-304', 3, T, 'Hier, dans son carnet, Zoé a', 'écrire', 'écrit', 'le nom de chaque oiseau observé.', '« Hier » et « a » forment le passé composé. Au féminin, « écrite » fait entendre le t : le participe est écrit.'),
    C('c5-ani-305', 3, T, 'Hier, le fermier a', 'mettre', 'mis', 'de la paille fraîche dans l\'écurie.', 'Après l\'auxiliaire « a », c\'est le participe passé. Au féminin, « mise » fait entendre le s : donc mis.'),
    C('c5-ani-306', 3, T, 'Ce matin, j\'ai', 'découvrir', 'découvert', 'un nid de merle dans la haie du jardin.', '« Ce matin » et « j\'ai » annoncent le passé composé. « Découvrir » se conjugue comme « ouvrir » : découvert.'),
    C('c5-ani-307', 3, T, 'Hier, la guide a', 'dire', 'dit', 'aux visiteurs que les manchots nagent très vite.', 'Après « a », il faut le participe passé. Au féminin, « dite » fait entendre le t : le participe est dit.'),
    C('c5-ani-308', 3, T, 'Ce printemps, les cigognes sont', 'arriver', 'arrivées', 'd\'Afrique sur le toit de la ferme.', 'Avec l\'auxiliaire être, le participe s\'accorde avec le sujet : « les cigognes » est féminin pluriel, donc -ées.'),
    C('c5-ani-309', 3, T, 'Hier soir, la chatte est', 'sortir', 'sortie', 'dans le jardin pour jouer au clair de lune.', 'Avec être, le participe s\'accorde avec le sujet. « La chatte » est féminin singulier : on ajoute un e, sortie.'),
    C('c5-ani-310', 3, T, 'L\'été dernier, les soigneurs ont', 'conduire', 'conduit', 'les zèbres vers leur nouvel enclos.', 'Après « ont », c\'est le participe passé. Au féminin, « conduite » fait entendre le t : le participe est conduit.'),

    // Palier 4 : saisie, accords avec être, participes en -ert, -int, -u
    C('c5-ani-401', 4, T, 'Au mois de mars, les hirondelles sont', 'revenir', 'revenues', 'sous le toit de notre grange.', 'Avec être, le participe s\'accorde avec le sujet : « les hirondelles » est féminin pluriel, donc revenues, en -ues.'),
    C('c5-ani-402', 4, T, 'Les marmottes du vallon, après un long hiver sous la neige, sont', 'sortir', 'sorties', 'de leur terrier.', 'Le sujet est loin de « sont » : ce sont « les marmottes », féminin pluriel. Avec être, on accorde : sorties.'),
    C('c5-ani-403', 4, T, 'Hier, mes cousines ont', 'peindre', 'peint', 'une immense girafe sur une feuille.', 'Avec avoir, le participe ne s\'accorde pas avec le sujet « mes cousines ». « Peinte » au féminin : on écrit peint.'),
    C('c5-ani-404', 4, T, 'Par la lucarne de la grange est', 'entrer', 'entrée', 'sans bruit une chouette effraie.', 'Le sujet est placé après le verbe : c\'est « une chouette effraie », féminin singulier. Avec être, on accorde : entrée.'),
    C('c5-ani-405', 4, T, 'Ce matin, la fermière a', 'sortir', 'sorti', 'les vaches de l\'étable.', 'Ici, « sortir » a un complément (les vaches) et prend avoir : pas d\'accord avec « la fermière », on écrit sorti.'),
    C('c5-ani-406', 4, T, 'Hier, les oies sauvages sont', 'partir', 'parties', 'vers le sud en formant un grand V dans le ciel.', 'Avec être, le participe s\'accorde avec le sujet : « les oies sauvages » est féminin pluriel, donc parties.'),
    C('c5-ani-407', 4, T, 'Ce matin, les bénévoles du refuge, toutes ravies, ont', 'recevoir', 'reçu', 'trois chatons à adopter.', 'Avec avoir, pas d\'accord avec le sujet, même féminin pluriel : reçu. La cédille garde le son [s] devant le u.'),
    C('c5-ani-408', 4, T, 'Les oies sauvages que nous attendions sont enfin', 'arriver', 'arrivées', 'au bord de l\'étang.', 'Le sujet de « sont » est « les oies sauvages », pas « nous » : féminin pluriel avec être, donc arrivées.'),
    C('c5-ani-409', 4, T, 'Ce soir, la fermière a', 'éteindre', 'éteint', 'la lampe de l\'étable pour la nuit.', 'Avec avoir, pas d\'accord avec « la fermière ». Au féminin, « éteinte » fait entendre le t : le participe est éteint.'),
    C('c5-ani-410', 4, T, 'Hier, Paul et Léa sont', 'venir', 'venus', 'à la ferme pour voir les agneaux.', 'Avec être, le participe s\'accorde avec le sujet. Un garçon et une fille ensemble, c\'est le masculin pluriel : venus.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er après « si + imparfait » ou « à ta place »
    D('c6-ani-101', 1, T, 'Si j\'avais un poney, je', 'brosser', 'brosserais', 'sa crinière tous les jours.', '« Si j\'avais » est à l\'imparfait : la suite est au conditionnel. Avec « je », la terminaison est -rais.', ['brosserai', 'brosse', 'brosserait']),
    D('c6-ani-102', 1, T, 'Si nous habitions à la ferme, nous', 'ramasser', 'ramasserions', 'les œufs chaque matin.', 'Après « si nous habitions » (imparfait), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['ramasserons', 'ramassons', 'ramasseriez']),
    D('c6-ani-103', 1, T, 'Si tu allais en Inde, tu', 'admirer', 'admirerais', 'la jungle de Mowgli.', '« Si tu allais » : la condition est à l\'imparfait, la suite au conditionnel. Avec « tu », c\'est -rais.', ['admireras', 'admirais', 'admirerait']),
    D('c6-ani-104', 1, T, 'À ta place, j\'', 'adopter', 'adopterais', 'ce petit chat tigré du refuge.', '« À ta place » imagine ce qu\'on ferait : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['adopterai', 'adoptais', 'adopteraient']),
    D('c6-ani-105', 1, T, 'Si les écureuils trouvaient des noisettes, ils les', 'cacher', 'cacheraient', 'sous la mousse.', '« Si les écureuils trouvaient » est à l\'imparfait : conditionnel ensuite. Avec « ils », la terminaison est -raient.', ['cacheront', 'cachent', 'cacherait']),
    D('c6-ani-106', 1, T, 'Si vous visitiez le zoo, vous', 'photographier', 'photographieriez', 'les pandas roux.', 'Après « si vous visitiez » (imparfait), on met le conditionnel. On garde l\'infinitif entier, puis -iez.', ['photographierez', 'photographiez', 'photographierions']),
    D('c6-ani-107', 1, T, 'Si Emma gagnait le concours, elle', 'monter', 'monterait', 'à cheval tout l\'été.', '« Si Emma gagnait » est à l\'imparfait : la suite est au conditionnel. Avec « elle », la terminaison est -rait.', ['montera', 'monte', 'monterais']),
    D('c6-ani-108', 1, T, 'Si le soigneur nous invitait, nous', 'donner', 'donnerions', 'le biberon aux bébés chèvres.', '« Si le soigneur nous invitait » : condition à l\'imparfait, donc conditionnel. Avec « nous », c\'est -rions.', ['donnerons', 'donnons', 'donneriez']),
    D('c6-ani-109', 1, T, 'Si tu avais des jumelles, tu', 'compter', 'compterais', 'les flamants roses du lac.', '« Si tu avais » est à l\'imparfait : la suite est au conditionnel. Avec « tu », la terminaison est -rais.', ['compteras', 'comptes', 'compterait']),
    D('c6-ani-110', 1, T, 'Si mes parents acceptaient, j\'', 'installer', 'installerais', 'un nichoir dans le jardin.', '« Si mes parents acceptaient » est à l\'imparfait : conditionnel. Avec « je », la terminaison est -rais.', ['installerai', 'installe', 'installerait']),

    // Palier 2 : saisie, verbes en -ir et en -re
    D('c6-ani-201', 2, T, 'Si j\'étais une hirondelle, je', 'partir', 'partirais', 'en Afrique chaque automne.', '« Si j\'étais » est à l\'imparfait : la suite est au conditionnel. Infinitif « partir » + -ais : je partirais.'),
    D('c6-ani-202', 2, T, 'Si tu semais des fleurs, les papillons', 'choisir', 'choisiraient', 'ton jardin pour butiner.', '« Si tu semais » est à l\'imparfait : conditionnel. Avec « les papillons » (ils), infinitif + -aient : choisiraient.'),
    D('c6-ani-203', 2, T, 'À ta place, je', 'prendre', 'prendrais', 'des bottes pour aller à la ferme.', '« À ta place » imagine ce qu\'on ferait : conditionnel. On enlève le e de « prendre », puis -ais : je prendrais.'),
    D('c6-ani-204', 2, T, 'Si nous avions un grand jardin, nous', 'nourrir', 'nourririons', 'les hérissons chaque soir.', 'Après « si nous avions » (imparfait), c\'est le conditionnel. Infinitif « nourrir » + -ions : nourririons.'),
    D('c6-ani-205', 2, T, 'Si vous partiez en Australie, vous', 'découvrir', 'découvririez', 'des kangourous et des koalas.', '« Si vous partiez » est à l\'imparfait : conditionnel. Infinitif « découvrir » + -iez : vous découvririez.'),
    D('c6-ani-206', 2, T, 'Si le lapin avait plus de place, il', 'bondir', 'bondirait', 'joyeusement dans l\'herbe.', '« Si le lapin avait » est à l\'imparfait : la suite est au conditionnel. Infinitif « bondir » + -ait : il bondirait.'),
    D('c6-ani-207', 2, T, 'Si les élèves écrivaient au soigneur, il', 'répondre', 'répondrait', 'à toutes les questions de la classe.', '« Si les élèves écrivaient » : imparfait, donc conditionnel ensuite. On enlève le e de « répondre », puis -ait.'),
    D('c6-ani-208', 2, T, 'Si tu étais vétérinaire, tu', 'soigner', 'soignerais', 'les chiens, les chats et les lapins.', '« Si tu étais » est à l\'imparfait : la suite est au conditionnel. Avec « tu », la terminaison est -rais.'),
    D('c6-ani-209', 2, T, 'Si la fermière les appelait, les poules', 'rejoindre', 'rejoindraient', 'vite le poulailler.', '« Si la fermière les appelait » est à l\'imparfait : conditionnel. On enlève le e de l\'infinitif, puis -aient.'),
    D('c6-ani-210', 2, T, 'Si nous ouvrions le portail, les moutons', 'sortir', 'sortiraient', 'aussitôt dans le pré.', '« Si nous ouvrions » est à l\'imparfait : conditionnel. Avec « les moutons » (ils), infinitif + -aient.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-ani-301', 3, T, 'Si j\'avais un cheval, j\'', 'aller', 'irais', 'me promener dans la forêt chaque dimanche.', '« Si j\'avais » est à l\'imparfait : conditionnel. « Aller » change de radical (ir-) : avec « je », j\'irais.'),
    D('c6-ani-302', 3, T, 'Si tu étais un guépard, tu', 'courir', 'courrais', 'plus vite que tous les animaux de la savane.', '« Si tu étais » est à l\'imparfait : conditionnel. « Courir » prend deux r au conditionnel : tu courrais.'),
    D('c6-ani-303', 3, T, 'Si nous avions des ailes, nous', 'être', 'serions', 'aussi légers que des moineaux.', '« Si nous avions » est à l\'imparfait : conditionnel. « Être » a le radical ser- : avec « nous », nous serions.'),
    D('c6-ani-304', 3, T, 'Si tu laissais du miel dehors, les fourmis', 'venir', 'viendraient', 'en longue file.', '« Si tu laissais » est à l\'imparfait : conditionnel. « Venir » a le radical viendr- : avec « elles », viendraient.'),
    D('c6-ani-305', 3, T, 'Si tu le demandais gentiment, le soigneur te', 'faire', 'ferait', 'visiter la nurserie des bébés singes.', '« Si tu le demandais » est à l\'imparfait : conditionnel. « Faire » a le radical fer- : avec « il », il ferait.'),
    D('c6-ani-306', 3, T, 'Si nous allions au marais, nous', 'voir', 'verrions', 'des hérons et des aigrettes.', '« Si nous allions » est à l\'imparfait : conditionnel. « Voir » a le radical verr- : avec « nous », verrions.'),
    D('c6-ani-307', 3, T, 'Si vous écoutiez bien, vous', 'savoir', 'sauriez', 'reconnaître le chant du merle.', '« Si vous écoutiez » est à l\'imparfait : conditionnel. « Savoir » a le radical saur- : vous sauriez.'),
    D('c6-ani-308', 3, T, 'Si elle trouvait une plume rare, Chloé l\'', 'envoyer', 'enverrait', 'au musée d\'histoire naturelle.', '« Si elle trouvait » est à l\'imparfait : conditionnel. « Envoyer » a le radical enverr- : elle enverrait.'),
    D('c6-ani-309', 3, T, 'Si j\'adoptais un chien, j\'', 'avoir', 'aurais', 'un compagnon pour mes balades.', '« Si j\'adoptais » est à l\'imparfait : conditionnel. « Avoir » a le radical aur- : avec « je », j\'aurais.'),
    D('c6-ani-310', 3, T, 'Si les abeilles avaient plus de fleurs, elles', 'produire', 'produiraient', 'davantage de miel.', '« Si les abeilles avaient » : imparfait, donc conditionnel. On enlève le e de « produire », puis -aient.'),

    // Palier 4 : saisie, pièges -rai (futur) ou -rais (conditionnel) avec « je »
    D('c6-ani-401', 4, T, 'Quand tu viendras à la ferme, je te', 'présenter', 'présenterai', 'mes trois lapins nains.', '« Quand tu viendras » est au futur : c\'est sûr, donc futur aussi. Avec « je », le futur finit par -rai, sans s.'),
    D('c6-ani-402', 4, T, 'Je', 'récolter', 'récolterais', 'mon propre miel si j\'avais une ruche au fond du jardin.', 'La condition « si j\'avais » vient après le verbe : c\'est imaginé, donc conditionnel. Avec « je » : -rais.'),
    D('c6-ani-403', 4, T, 'Demain, c\'est promis, je', 'nettoyer', 'nettoierai', 'la cage, et mon hamster sera content.', '« Demain, c\'est promis » et « sera » annoncent un futur certain. Le y devient i, et « je » prend -rai : nettoierai.'),
    D('c6-ani-404', 4, T, 'Hier, j\'ai promis au soigneur que je', 'revenir', 'reviendrais', 'nourrir les phoques.', 'La phrase est au passé (« j\'ai promis ») : le futur vu du passé se met au conditionnel, je reviendrais, avec un s.'),
    D('c6-ani-405', 4, T, 'Lorsque je serai soigneur, je', 'laver', 'laverai', 'les éléphants chaque matin.', '« Lorsque je serai » est au futur : c\'est un projet certain. Futur avec « je » : -rai, sans s, je laverai.'),
    D('c6-ani-406', 4, T, 'Si demain je trouvais un oisillon tombé du nid, je l\'', 'apporter', 'apporterais', 'aussitôt au centre de soins.', '« Demain » fait penser au futur, mais « si je trouvais » est à l\'imparfait : c\'est imaginé, donc conditionnel, -rais.'),
    D('c6-ani-407', 4, T, 'Dès que les cigognes reviendront, j\'', 'aller', 'irai', 'les observer au bord du marais.', '« Dès que les cigognes reviendront » est au futur : c\'est sûr. Futur d\'« aller » avec « je » : irai, sans s.'),
    D('c6-ani-408', 4, T, 'Si j\'étais un castor, je', 'construire', 'construirais', 'une hutte au milieu de la rivière.', '« Si j\'étais » est à l\'imparfait : conditionnel. Infinitif sans son e, puis -ais : je construirais.'),
    D('c6-ani-409', 4, T, 'L\'été prochain, quand nous serons en Camargue, je', 'photographier', 'photographierai', 'les chevaux blancs.', '« L\'été prochain » et « quand nous serons » annoncent un futur certain. Avec « je », le futur finit par -rai.'),
    D('c6-ani-410', 4, T, 'Je', 'vouloir', 'voudrais', 'bien caresser votre chien, madame : est-ce possible ?', 'Pas de « si » ici : c\'est une demande polie, qui se met au conditionnel. « Vouloir » a le radical voudr- : je voudrais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-ani-101', 1, T, '', 'caresser', 'Caresse', 'doucement le chaton, Inès : il adore ça !', 'On parle à Inès : impératif avec « tu ». Les verbes en -er n\'ont pas de s à l\'impératif : caresse.', ['Caresses', 'Caressez', 'Caresser']),
    O('c7-ani-102', 1, T, '', 'donner', 'Donnez', 'du foin aux chevaux, les enfants.', 'On parle à plusieurs enfants : impératif avec « vous ». La terminaison est -ez : donnez.', ['Donné', 'Donner', 'Donne']),
    O('c7-ani-103', 1, T, '', 'marcher', 'Marchons', 'tous ensemble sans bruit pour voir les chevreuils.', '« Tous ensemble » : celui qui parle se compte dans le groupe. Impératif avec « nous » : -ons, sans sujet.', ['Marchont', 'Marcher', 'Marchions']),
    O('c7-ani-104', 1, T, 'Pour attirer les mésanges,', 'accrocher', 'accroche', 'ta boule de graines à une branche.', 'C\'est un conseil à une personne (« ta boule ») : impératif avec « tu », sans s pour un verbe en -er.', ['accroches', 'accrochez', 'accrocher']),
    O('c7-ani-105', 1, T, '', 'écouter', 'Écoutez', 'le chant du rossignol, mes amis : quelle mélodie !', 'On parle à plusieurs amis : impératif avec « vous ». Les verbes en -er prennent la terminaison -ez.', ['Écouter', 'Écouté', 'Écoute']),
    O('c7-ani-106', 1, T, 'Lucas, s\'il te plaît,', 'fermer', 'ferme', 'bien la porte du poulailler ce soir.', '« S\'il te plaît » montre qu\'on parle à une seule personne : impératif avec « tu », sans s : ferme.', ['fermes', 'fermez', 'fermer']),
    O('c7-ani-107', 1, T, '', 'chercher', 'Cherchons', 'ensemble les traces du blaireau dans la boue.', '« Ensemble » : on s\'inclut dans le groupe. Impératif avec « nous », terminaison -ons : cherchons.', ['Cherchont', 'Chercher', 'Cherchions']),
    O('c7-ani-108', 1, T, 'Les enfants,', 'regarder', 'regardez', 'les petits canards qui nagent derrière la cane !', 'On parle aux enfants : impératif avec « vous ». Les verbes en -er prennent -ez : regardez.', ['regarder', 'regardé', 'regardes']),
    O('c7-ani-109', 1, T, '', 'ramasser', 'Ramasse', 'les œufs, Léo, et pose-les dans le panier.', 'On parle à Léo : impératif avec « tu ». Verbe en -er : pas de s, ramasse, comme « pose » juste après.', ['Ramasses', 'Ramasser', 'Ramassez']),
    O('c7-ani-110', 1, T, '', 'rentrer', 'Rentrons', 'les moutons à la bergerie avant la nuit, toi et moi.', '« Toi et moi », c\'est « nous » : impératif avec « nous », terminaison -ons, sans sujet : rentrons.', ['Rentront', 'Rentrer', 'Rentrions']),

    // Palier 2 : saisie, -er sans s, autres verbes avec s
    O('c7-ani-201', 2, T, '', 'finir', 'Finis', 'ton bol, Jules, les chevaux nous attendent !', 'On parle à Jules : impératif avec « tu ». « Finir » n\'est pas en -er : il garde son s, finis.'),
    O('c7-ani-202', 2, T, '', 'prendre', 'Prends', 'ta loupe, Alice, pour observer cette coccinelle.', 'On parle à Alice (« ta loupe ») : impératif avec « tu ». « Prendre » garde le s : prends.'),
    O('c7-ani-203', 2, T, '', 'choisir', 'Choisissez', 'un nom pour le poulain, les enfants.', 'On parle à plusieurs enfants : impératif avec « vous ». « Choisir » est comme « finir » : choisissez.'),
    O('c7-ani-204', 2, T, '', 'brosser', 'Brosse', 'le poil de ton chien, Nora, il sera tout doux.', 'On parle à Nora (« ton chien ») : impératif avec « tu ». Verbe en -er : pas de s, brosse.'),
    O('c7-ani-205', 2, T, '', 'partir', 'Partons', 'ensemble à l\'aube, toi et moi, pour voir les oiseaux du marais.', '« Toi et moi », c\'est « nous » : impératif avec « nous », terminaison -ons : partons.'),
    O('c7-ani-206', 2, T, '', 'mettre', 'Mets', 'tes bottes, Sam, nous allons nettoyer l\'écurie.', 'On parle à Sam (« tes bottes ») : impératif avec « tu ». « Mettre » garde son s : mets.'),
    O('c7-ani-207', 2, T, 'Les garçons,', 'remplir', 'remplissez', 'l\'abreuvoir des vaches, s\'il vous plaît.', 'On parle aux garçons (« s\'il vous plaît ») : impératif avec « vous ». Comme « finir » : remplissez.'),
    O('c7-ani-208', 2, T, 'Emma,', 'descendre', 'descends', 'doucement de ton poney.', 'On parle à Emma (« ton poney ») : impératif avec « tu ». « Descendre » n\'est pas en -er : il garde le s.'),
    O('c7-ani-209', 2, T, '', 'suivre', 'Suivons', 'ensemble le sentier des écureuils jusqu\'au vieux chêne, toi et moi.', '« Toi et moi », c\'est « nous » : impératif avec « nous » : suivons, terminaison -ons.'),
    O('c7-ani-210', 2, T, '', 'lancer', 'Lance', 'la balle à ton chien, Malo : il adore courir !', 'On parle à Malo (« ton chien ») : impératif avec « tu ». Verbe en -er : pas de s, lance.'),

    // Palier 3 : saisie, être, avoir, aller, faire, venir, dire
    O('c7-ani-301', 3, T, '', 'être', 'Sois', 'patient, Noé : le hérisson va bientôt sortir de sa cachette.', 'On parle à Noé : impératif avec « tu ». « Être » est irrégulier à l\'impératif : sois, avec un s.'),
    O('c7-ani-302', 3, T, '', 'avoir', 'Ayez', 'confiance, les enfants : ce gros chien est très gentil.', 'On parle aux enfants : impératif avec « vous ». « Avoir » est irrégulier : ayez, sans i après le y.'),
    O('c7-ani-303', 3, T, '', 'faire', 'Faites', 'moins de bruit, les amis, la biche nous regarde.', 'On parle à plusieurs amis : impératif avec « vous ». « Faire » est irrégulier : faites, et non « faisez ».'),
    O('c7-ani-304', 3, T, '', 'venir', 'Viens', 'voir les têtards dans la mare, Romane !', 'On parle à Romane : impératif avec « tu ». « Venir » change de radical et garde le s : viens.'),
    O('c7-ani-305', 3, T, '', 'aller', 'Allons', 'ensemble voir les agneaux nés cette nuit, toi et moi.', '« Toi et moi », c\'est « nous ». Impératif d\'« aller » avec « nous » : allons.'),
    O('c7-ani-306', 3, T, '', 'être', 'Soyez', 'gentils avec les poneys, les enfants.', 'On parle aux enfants : impératif avec « vous ». « Être » fait soyez, sans i après le y.'),
    O('c7-ani-307', 3, T, '', 'dire', 'Dis', 'bonjour au perroquet, Lou, il va te répondre !', 'On parle à Lou : impératif avec « tu ». « Dire » n\'est pas en -er : il garde son s, dis.'),
    O('c7-ani-308', 3, T, '', 'avoir', 'Aie', 'toujours de l\'eau fraîche pour ton lapin, Tom.', 'On parle à Tom (« ton lapin ») : impératif avec « tu ». « Avoir » est irrégulier : aie, sans s.'),
    O('c7-ani-309', 3, T, '', 'savoir', 'Sachez', 'que le hérisson mange des limaces, les enfants : c\'est l\'ami du jardinier !', 'On parle aux enfants : impératif avec « vous ». « Savoir » est irrégulier : sachez, et non « savez ».'),
    O('c7-ani-310', 3, T, '', 'faire', 'Faisons', 'ensemble un hôtel à insectes pour le jardin, toi et moi.', '« Toi et moi », c\'est « nous ». Impératif de « faire » avec « nous » : faisons.'),

    // Palier 4 : saisie, pièges : vas-y, donnes-en, prends-en, -vrir, -ir comme -er, appeler, jeter
    O('c7-ani-401', 4, T, '', 'aller', 'Vas', '-y, Julie, le poney t\'attend dans le pré !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-ani-402', 4, T, 'Ces carottes sont pour l\'âne :', 'donner', 'donnes', '-en deux à Caramel, Max !', 'Devant « en », un verbe en -er prend un s pour la liaison : donnes-en. Sans « en », on écrit « donne ».'),
    O('c7-ani-403', 4, T, '', 'ouvrir', 'Ouvre', 'doucement la boîte, Yanis : la coccinelle va s\'envoler !', 'Impératif avec « tu ». « Ouvrir » se conjugue comme un verbe en -er (tu ouvres) : pas de s, ouvre.'),
    O('c7-ani-404', 4, T, '', 'appeler', 'Appelle', 'ton chat, Sacha, ses croquettes sont prêtes.', 'On parle à Sacha : impératif avec « tu ». « Appeler » double son l devant le e muet : appelle, sans s.'),
    O('c7-ani-405', 4, T, '', 'penser', 'Penses', '-y, Léna : les oiseaux ont besoin d\'eau quand il fait chaud.', 'Devant « y », un verbe en -er prend un s pour la liaison : penses-y. Sans « y », on écrit « pense ».'),
    O('c7-ani-406', 4, T, '', 'jeter', 'Jette', 'des graines aux poules, Zoé, elles ont faim !', 'On parle à Zoé : impératif avec « tu ». « Jeter » double son t devant le e muet : jette, sans s.'),
    O('c7-ani-407', 4, T, '', 'cueillir', 'Cueille', 'du trèfle pour les lapins, Arthur.', 'Impératif avec « tu ». « Cueillir » se conjugue comme un verbe en -er (tu cueilles) : pas de s, cueille.'),
    O('c7-ani-408', 4, T, '', 'acheter', 'Achetons', 'ensemble un nichoir pour les mésanges du jardin, toi et moi.', '« Toi et moi », c\'est « nous » : impératif avec « nous ». Pas d\'accent grave ici : la syllabe -tons n\'a pas de e muet, achetons.'),
    O('c7-ani-409', 4, T, '', 'vouloir', 'Veuillez', 'ne pas donner de pain aux canards du parc, s\'il vous plaît.', 'Demande polie avec « vous ». « Vouloir » a un impératif particulier, tiré de « veuill- » : veuillez, et non « voulez ».'),
    O('c7-ani-410', 4, T, 'Il reste du foin dans la grange :', 'prendre', 'prends', '-en une botte pour les chevaux, Hugo.', 'Impératif avec « tu » : « prendre » a déjà un s, prends. Devant « en », on garde ce s : prends-en.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er au passé simple
    S('c8-ani-101', 1, T, 'Soudain, le chevreuil', 'sauter', 'sauta', 'par-dessus le ruisseau.', '« Soudain » annonce une action brève et terminée : passé simple. Verbe en -er avec « il » : -a, sans t.', ['sautait', 'sautat', 'sautèrent']),
    S('c8-ani-102', 1, T, 'Tout à coup, les canetons', 'plonger', 'plongèrent', 'dans l\'eau derrière la cane.', '« Tout à coup » annonce le passé simple. Avec « ils », un verbe en -er prend -èrent, avec un accent grave.', ['plongeaient', 'plongea', 'plongérent']),
    S('c8-ani-103', 1, T, 'Ce jour-là, la jument', 'donner', 'donna', 'naissance à un joli poulain.', '« Ce jour-là » annonce une action terminée : passé simple. Avec « elle », un verbe en -er prend -a.', ['donnas', 'donnat', 'donnèrent']),
    S('c8-ani-104', 1, T, 'Alors Renart', 'quitter', 'quitta', 'son château de Maupertuis pour jouer un tour à Ysengrin.', '« Alors » lance une nouvelle action du récit : passé simple. Avec « il », verbe en -er : -a, sans t.', ['quittas', 'quittat', 'quittèrent']),
    S('c8-ani-105', 1, T, 'Soudain, les étourneaux', 'former', 'formèrent', 'un immense nuage dans le ciel.', '« Soudain » montre une action brève : passé simple. Avec « ils », on écrit -èrent, avec un accent grave.', ['formaient', 'forma', 'formérent']),
    S('c8-ani-106', 1, T, 'Ce matin-là, le berger', 'compter', 'compta', 'ses moutons : il n\'en manquait aucun.', '« Ce matin-là » marque une action terminée du récit : passé simple. Verbe en -er avec « il » : -a.', ['comptas', 'comptat', 'comptèrent']),
    S('c8-ani-107', 1, T, 'Tout à coup, un écureuil', 'traverser', 'traversa', 'la clairière avec une noisette.', '« Tout à coup » annonce une action brève et terminée : passé simple. Avec « il », verbe en -er : -a.', ['traversait', 'traversat', 'traversèrent']),
    S('c8-ani-108', 1, T, 'Ce jour-là, nous', 'observer', 'observâmes', 'un aigle royal au-dessus de la montagne.', '« Ce jour-là » : action terminée, passé simple. Avec « nous », un verbe en -er prend -âmes, avec un accent.', ['observâtes', 'observames', 'observèrent']),
    S('c8-ani-109', 1, T, 'Alors je', 'caresser', 'caressai', 'le museau du cheval et je lui donnai une pomme.', '« Donnai » est au passé simple, ce verbe aussi. Avec « je », un verbe en -er prend -ai, sans s.', ['caressais', 'caressa', 'caressait']),
    S('c8-ani-110', 1, T, 'Ce printemps-là, les hirondelles', 'retrouver', 'retrouvèrent', 'le vieux nid sous le toit de la grange.', '« Ce printemps-là » : un moment précis et terminé, passé simple. Avec « elles », un verbe en -er : -èrent.', ['retrouvâmes', 'retrouva', 'retrouvérent']),

    // Palier 2 : saisie, verbes en -er, en -ir et en -re
    S('c8-ani-201', 2, T, 'Soudain, le chaton', 'bondir', 'bondit', 'sur la pelote de laine et la fit rouler.', '« Soudain » et « fit » montrent le passé simple. « Bondir » est comme « finir » : avec « il », bondit.'),
    S('c8-ani-202', 2, T, 'Tout à coup, les abeilles', 'sortir', 'sortirent', 'de la ruche en bourdonnant.', '« Tout à coup » annonce le passé simple. « Sortir » avec « elles » fait sortirent, en -irent.'),
    S('c8-ani-203', 2, T, 'Ce jour-là, le jeune aigle', 'réussir', 'réussit', 'son premier vol au-dessus de la vallée.', '« Ce jour-là » : action terminée, passé simple. « Réussir » avec « il » fait réussit, en -it.'),
    S('c8-ani-204', 2, T, 'Alors la vétérinaire', 'répondre', 'répondit', 'à toutes les questions des enfants.', '« Alors » lance une action du récit : passé simple. « Répondre » avec « elle » fait répondit, en -it.'),
    S('c8-ani-205', 2, T, 'Ce matin-là, les cigognes', 'partir', 'partirent', 'pour un long voyage vers l\'Afrique.', '« Ce matin-là » : un moment précis et terminé, passé simple. « Partir » avec « elles » : partirent.'),
    S('c8-ani-206', 2, T, 'Soudain, la chouette', 'ouvrir', 'ouvrit', 'ses grands yeux jaunes et nous regarda.', '« Soudain » et « regarda » montrent le passé simple. « Ouvrir » avec « elle » fait ouvrit, en -it.'),
    S('c8-ani-207', 2, T, 'Ce soir-là, nous', 'nourrir', 'nourrîmes', 'les agneaux au biberon.', '« Ce soir-là » : action terminée, passé simple. « Nourrir » avec « nous » fait nourrîmes, avec un î.'),
    S('c8-ani-208', 2, T, 'Tout à coup, une coccinelle', 'atterrir', 'atterrit', 'sur mon cahier, puis elle repartit.', '« Tout à coup » et « repartit » montrent le passé simple. « Atterrir » avec « elle » fait atterrit.'),
    S('c8-ani-209', 2, T, 'Ce jour-là, les fermiers', 'rentrer', 'rentrèrent', 'le foin avant la pluie.', '« Ce jour-là » annonce une action terminée : passé simple. Avec « ils », un verbe en -er : -èrent.'),
    S('c8-ani-210', 2, T, 'Alors le vieux chien', 'remuer', 'remua', 'la queue et nous suivit.', '« Alors » et « suivit » montrent le passé simple. Verbe en -er avec « il » : -a, sans t, remua.'),

    // Palier 3 : saisie, passés simples en -it et en -ut
    S('c8-ani-301', 3, T, 'Soudain, le jeune renard', 'apercevoir', 'aperçut', 'un papillon et le suivit en sautillant.', '« Soudain » annonce le passé simple. « Apercevoir » avec « il » fait aperçut : -ut, et une cédille devant le u.'),
    S('c8-ani-302', 3, T, 'Ce jour-là, les enfants', 'voir', 'virent', 'un troupeau de bisons dans la plaine.', '« Ce jour-là » : action terminée, passé simple. « Voir » avec « ils » fait virent, en -irent.'),
    S('c8-ani-303', 3, T, 'Alors la soigneuse', 'prendre', 'prit', 'le bébé koala dans ses bras.', '« Alors » lance une action du récit : passé simple. « Prendre » avec « elle » fait prit, en -it.'),
    S('c8-ani-304', 3, T, 'Tout à coup, le guépard', 'courir', 'courut', 'à toute vitesse dans la savane.', '« Tout à coup » annonce une action brève : passé simple. « Courir » avec « il » fait courut, en -ut.'),
    S('c8-ani-305', 3, T, 'Ce matin-là, je', 'lire', 'lus', 'un livre sur les fourmis, puis j\'en parlai à ma classe.', '« Parlai » est au passé simple, ce verbe aussi. « Lire » avec « je » fait lus, en -us.'),
    S('c8-ani-306', 3, T, 'Soudain, l\'éléphant', 'boire', 'but', 'longuement à la rivière avec sa trompe.', '« Soudain » annonce une action qui commence d\'un coup, au premier plan du récit : passé simple. « Boire » avec « il » fait but, en -ut.'),
    S('c8-ani-307', 3, T, 'Alors nous', 'mettre', 'mîmes', 'des graines dans la mangeoire des oiseaux.', '« Alors » lance une action du récit : passé simple. « Mettre » avec « nous » fait mîmes, avec un î.'),
    S('c8-ani-308', 3, T, 'Ce soir-là, le berger', 'dire', 'dit', 'aux enfants le nom de chaque brebis.', '« Ce soir-là » : un moment précis et terminé, passé simple. « Dire » avec « il » fait dit, en -it.'),
    S('c8-ani-309', 3, T, 'Ce jour-là, le chiot', 'pouvoir', 'put', 'enfin sortir dans le jardin.', '« Ce jour-là » annonce une action terminée : passé simple. « Pouvoir » avec « il » fait put, en -ut.'),
    S('c8-ani-310', 3, T, 'Soudain, les biches', 'disparaître', 'disparurent', 'dans les hautes fougères.', '« Soudain » annonce une action brève : passé simple. « Disparaître » avec « elles » fait disparurent.'),

    // Palier 4 : saisie, venir, tenir, être, avoir, faire
    S('c8-ani-401', 4, T, 'Au petit matin, dans la paille de l\'étable,', 'naître', 'naquit', 'un veau tout tacheté.', 'Le sujet « un veau » est placé après le verbe. « Naître » est très irrégulier au passé simple : il naquit.'),
    S('c8-ani-402', 4, T, 'Tout à coup, les hirondelles', 'revenir', 'revinrent', 'et se posèrent sur le fil.', '« Se posèrent » est au passé simple, ce verbe aussi. « Revenir » est comme « venir » : elles revinrent.'),
    S('c8-ani-403', 4, T, 'Alors la petite fille', 'tenir', 'tint', 'le lapin contre elle et le caressa.', '« Alors » et « caressa » montrent le passé simple. « Tenir » avec « elle » fait tint, comme « vint ».'),
    S('c8-ani-404', 4, T, 'Ce printemps-là, la chatte de la ferme, cachée au fond du grenier,', 'avoir', 'eut', 'cinq chatons tout ronds.', 'Le sujet « la chatte » est loin du verbe. « Avoir » au passé simple avec « elle » fait eut, sans accent circonflexe.'),
    S('c8-ani-405', 4, T, 'Soudain, nous', 'être', 'fûmes', 'entourés de papillons multicolores.', '« Soudain » annonce une action brève : passé simple. « Être » avec « nous » fait fûmes, avec un û.'),
    S('c8-ani-406', 4, T, 'Ce jour-là, les castors, à force de patience,', 'construire', 'construisirent', 'un barrage solide sur la rivière.', '« Construire » prend le radical construis- au passé simple : avec « ils », construisirent, en -irent.'),
    S('c8-ani-407', 4, T, 'Ce soir-là, j\'', 'accueillir', 'accueillis', 'un hérisson blessé dans un carton garni de paille.', 'Au présent, « accueillir » ressemble à un verbe en -er (j\'accueille), mais au passé simple il fait -is : j\'accueillis.'),
    S('c8-ani-408', 4, T, 'Tout à coup, les élèves', 'avoir', 'eurent', 'une surprise : un hérisson traversait la cour.', '« Tout à coup » annonce une action brève : passé simple. « Avoir » avec « ils » fait eurent, en -urent.'),
    S('c8-ani-409', 4, T, 'Ce matin-là, le soigneur', 'être', 'fut', 'ravi : le bébé girafe tenait debout.', '« Ce matin-là » : un moment précis et terminé, passé simple. « Être » avec « il » fait fut, en -ut.', { variants: ['était'] }),
    S('c8-ani-410', 4, T, 'Ce jour-là, les randonneurs', 'parvenir', 'parvinrent', 'jusqu\'au lac des flamants roses.', '« Ce jour-là » : action terminée, passé simple. « Parvenir » est comme « venir » : ils parvinrent.')
  ]);
})();
