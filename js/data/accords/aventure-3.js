/** Thème aventure : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'aventure';
  const M = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const Z = LettresBank.form('acc-11', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom ou un adjectif simple, « même » pareil ou aussi
    M('a9-ave-101', 1, T, 'Nous marchons', 'tout', 'toute', 'la matinée vers le pied de la montagne.', '« Tout » est devant « la matinée », un nom féminin singulier : il s\'accorde avec lui et devient « toute ».', ['tout', 'tous', 'toutes']),
    M('a9-ave-102', 1, T, 'L\'explorateur vérifie sa boussole', 'tout', 'tous', 'les matins avant de partir.', '« Tout » est devant « les matins », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-ave-103', 1, T, '', 'tout', 'Toutes', 'les cartes au trésor dorment dans un coffre en bois.', '« Tout » est devant « les cartes », un nom féminin pluriel : il s\'accorde avec lui et s\'écrit « toutes ».', ['Tout', 'Toute', 'Tous']),
    M('a9-ave-104', 1, T, 'Les deux guides portent les', 'même', 'mêmes', 'chapeaux de paille.', 'Ici, « même » veut dire « pareil » et va avec « les chapeaux », au pluriel : il prend un s, les mêmes chapeaux.', ['même', 'memes', 'mêmme']),
    M('a9-ave-105', 1, T, '', 'même', 'Même', 'les plus petits du groupe grimpent jusqu\'au sommet.', 'Ici, « même » veut dire « aussi » : même les plus petits grimpent. Dans ce sens, il ne change jamais.', ['Mêmes', 'Meme', 'Mêmme']),
    M('a9-ave-106', 1, T, 'Le campement dort', 'tout', 'tout', 'entier sous un ciel plein d\'étoiles.', 'Devant l\'adjectif « entier », « tout » veut dire « complètement ». Il parle du « campement », masculin singulier : tout.', ['toute', 'tous', 'toutes']),
    M('a9-ave-107', 1, T, 'Pendant', 'tout', 'tout', 'le voyage, Lina garde sa boussole dans sa poche.', '« Tout » est devant « le voyage », un nom masculin singulier : il reste « tout », sans e ni s.', ['toute', 'tous', 'toutes']),
    M('a9-ave-108', 1, T, 'Mon frère et moi suivons le', 'même', 'même', 'sentier que les guides.', '« Même » veut dire « pareil » et va avec « le sentier », au singulier : il ne prend pas de s.', ['mêmes', 'meme', 'mêmme']),
    M('a9-ave-109', 1, T, 'Sur le radeau,', 'tout', 'tous', 'les rameurs avancent au même rythme.', '« Tout » est devant « les rameurs », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-ave-110', 1, T, 'La grotte est', 'tout', 'toute', 'petite, mais ses parois brillent de cristaux.', 'Devant « petite », « tout » veut dire « très ». « Petite » est féminin et commence par une consonne : on écrit « toute ».', ['tout', 'tous', 'toutes']),
    // Palier 2 : saisie, « tout » et « même » devant un nom
    M('a9-ave-201', 2, T, 'Les explorateurs traversent', 'tout', 'toute', 'la jungle en trois jours.', '« Tout » est devant « la jungle », un nom féminin singulier : il prend un e, toute la jungle.'),
    M('a9-ave-202', 2, T, 'Nous dormons sous la', 'même', 'même', 'tente depuis le début de l\'expédition.', '« Même » veut dire « pareille » et va avec « la tente », au singulier : pas de s.'),
    M('a9-ave-203', 2, T, 'Ce sentier de montagne mène à', 'tout', 'toutes', 'les cabanes de la vallée.', '« Tout » est devant « les cabanes », un nom féminin pluriel : il s\'accorde et s\'écrit « toutes ».'),
    M('a9-ave-204', 2, T, '', 'tout', 'Tout', 'le village vient admirer le grand radeau.', '« Tout » est devant « le village », un nom masculin singulier : il reste « tout ».'),
    M('a9-ave-205', 2, T, 'Les jumelles ont les', 'même', 'mêmes', 'gourdes bleues.', '« Même » veut dire « pareil » et va avec « les gourdes », au pluriel : il prend un s.'),
    M('a9-ave-206', 2, T, 'Le guide allume une lanterne', 'tout', 'tous', 'les soirs au campement.', '« Tout » est devant « les soirs », un nom masculin pluriel : il s\'accorde et s\'écrit « tous ».'),
    M('a9-ave-207', 2, T, 'Dans la grotte,', 'même', 'même', 'les murs semblent scintiller.', 'Ici, « même » veut dire « aussi » : même les murs scintillent. Dans ce sens, il ne change pas.'),
    M('a9-ave-208', 2, T, 'Les aventuriers rangent', 'tout', 'toutes', 'leurs boussoles dans un grand sac.', '« Tout » est devant « leurs boussoles », un nom féminin pluriel : il s\'accorde et s\'écrit « toutes ».'),
    M('a9-ave-209', 2, T, 'Ma cousine prend toujours le', 'même', 'même', 'chemin pour rejoindre la rivière.', '« Même » veut dire « pareil » et va avec « le chemin », au singulier : il ne prend pas de s.'),
    M('a9-ave-210', 2, T, 'Lou étudie', 'tout', 'toute', 'la carte avant de choisir une route.', '« Tout » est devant « la carte », un nom féminin singulier : il prend un e, toute la carte.'),
    // Palier 3 : saisie, « tout » devant un adjectif (très), consonne ou voyelle
    M('a9-ave-301', 3, T, 'La tente de Sacha est', 'tout', 'toute', 'neuve et sent encore le tissu.', 'Devant « neuve », « tout » veut dire « très ». Ce mot est féminin et commence par une consonne : on écrit « toute ».'),
    M('a9-ave-302', 3, T, 'Le petit radeau semble', 'tout', 'tout', 'fragile sur le grand fleuve.', 'Devant « fragile », « tout » veut dire « très ». Il parle du « radeau », masculin singulier : il reste « tout ».'),
    M('a9-ave-303', 3, T, 'Mia est', 'tout', 'tout', 'émue devant la cascade de la jungle.', 'Devant « émue », « tout » veut dire « très ». « Émue » commence par une voyelle : « tout » ne change pas.'),
    M('a9-ave-304', 3, T, 'Ma boussole est', 'tout', 'toute', 'ronde et tient dans ma main.', 'Devant « ronde », « tout » veut dire « très ». Ce mot féminin commence par une consonne : on écrit « toute ».'),
    M('a9-ave-305', 3, T, 'Les deux sœurs portent les', 'même', 'mêmes', 'bottes de marche rouges.', '« Même » veut dire « pareil » et va avec « les bottes », au pluriel : il prend un s.'),
    M('a9-ave-306', 3, T, 'Nina regarde la montagne,', 'tout', 'tout', 'étonnée par sa hauteur.', 'Devant « étonnée », « tout » veut dire « très ». Ce mot commence par une voyelle : « tout » reste sans e.'),
    M('a9-ave-307', 3, T, 'Les grottes sont', 'tout', 'toutes', 'pleines de stalactites qui brillent.', 'Devant « pleines », féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes pleines.'),
    M('a9-ave-308', 3, T, 'Le campement est', 'tout', 'tout', 'calme au lever du soleil.', 'Devant « calme », « tout » veut dire « très ». Il parle du « campement », masculin singulier : il reste « tout ».'),
    M('a9-ave-309', 3, T, 'Cette vieille carte est', 'tout', 'toute', 'jaune, mais on lit encore la croix.', 'Devant « jaune », « tout » veut dire « très ». Il parle de « la carte » et « jaune » commence par une consonne : toute.'),
    M('a9-ave-310', 3, T, 'Au lever du jour, la jungle', 'tout', 'tout', 'entière s\'éveille.', 'Devant « entière », « tout » veut dire « complètement ». Ce mot commence par une voyelle : « tout » ne change pas.'),
    // Palier 4 : saisie, pièges mélangés
    M('a9-ave-401', 4, T, 'Les exploratrices sont', 'tout', 'toutes', 'contentes de voir enfin la grotte.', 'Devant « contentes », féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes contentes.'),
    M('a9-ave-402', 4, T, 'Ma sœur est', 'tout', 'toute', 'fière de sa première carte au trésor.', 'Devant « fière », « tout » veut dire « très ». Ce mot féminin commence par une consonne : on écrit « toute ».'),
    M('a9-ave-403', 4, T, 'Les deux radeaux ont la', 'même', 'même', 'voile orange.', 'Attention : « même » va avec « la voile », au singulier, et non avec « les radeaux ». Il ne prend pas de s.'),
    M('a9-ave-404', 4, T, 'Au campement,', 'même', 'même', 'les guides s\'émerveillent devant les étoiles filantes.', 'Ici, « même » veut dire « aussi » : même les guides s\'émerveillent. Dans ce sens, il ne prend jamais de s.'),
    M('a9-ave-405', 4, T, 'Les explorateurs ont', 'tout', 'tous', 'une lampe sur le front.', 'Ici, « tous » remplace « les explorateurs », masculin pluriel : ils ont tous une lampe. On écrit « tous ».'),
    M('a9-ave-406', 4, T, 'Elle achète une gourde', 'tout', 'toute', 'légère pour la randonnée.', 'Devant « légère », « tout » veut dire « très ». Ce mot féminin commence par une consonne : on écrit « toute ».'),
    M('a9-ave-407', 4, T, 'Zoé est', 'tout', 'tout', 'heureuse de dormir sous la tente.', 'Devant « heureuse », le h ne se prononce pas : c\'est comme une voyelle. « Tout » veut dire « très » et ne change pas.'),
    M('a9-ave-408', 4, T, 'Ces deux cartes indiquent les', 'même', 'mêmes', 'grottes, mais pas le même trésor.', '« Même » veut dire « pareil » et va avec « les grottes », au pluriel : il prend un s, les mêmes grottes.'),
    M('a9-ave-409', 4, T, 'Mes amies et moi collectionnons', 'tout', 'toutes', 'sortes de cartes anciennes.', '« Tout » est devant « sortes », un nom féminin pluriel, même sans petit mot : il s\'accorde, toutes sortes.'),
    M('a9-ave-410', 4, T, 'Le radeau descend le fleuve', 'tout', 'tout', 'doucement, sans un bruit.', 'Devant « doucement », un mot qui ne change jamais, « tout » veut dire « très » : il reste « tout ».')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-ave-101', 1, T, 'Au campement, les explorateurs se sont', 'réveiller', 'réveillés', 'avec le chant des oiseaux.', 'Verbe en « se » : le participe s\'accorde avec le sujet « les explorateurs », masculin pluriel. On ajoute un s.', ['réveillé', 'réveillées', 'réveiller']),
    R('a10-ave-102', 1, T, 'La petite Inès s\'est', 'cacher', 'cachée', 'derrière un grand rocher pour jouer.', 'Le participe s\'accorde avec le sujet « la petite Inès », féminin singulier : on ajoute un e, cachée.', ['caché', 'cachés', 'cacher']),
    R('a10-ave-103', 1, T, 'Les perroquets se sont', 'envoler', 'envolés', 'au-dessus de la jungle.', 'Qui est-ce qui s\'est envolé ? « Les perroquets », masculin pluriel : le participe prend un s, envolés.', ['envolé', 'envolées', 'envoler']),
    R('a10-ave-104', 1, T, 'Mes deux sœurs se sont', 'amuser', 'amusées', 'à construire un radeau.', 'Le participe s\'accorde avec le sujet « mes deux sœurs », féminin pluriel : on ajoute -es, amusées.', ['amusé', 'amusés', 'amuser']),
    R('a10-ave-105', 1, T, 'Le guide s\'est', 'lever', 'levé', 'avant tout le monde pour préparer le feu.', 'Le sujet « le guide » est masculin singulier : le participe garde sa forme simple, levé, sans e ni s.', ['levée', 'levés', 'lever']),
    R('a10-ave-106', 1, T, 'Les randonneuses se sont', 'arrêter', 'arrêtées', 'au bord du lac pour pique-niquer.', 'Le participe s\'accorde avec le sujet « les randonneuses », féminin pluriel : on ajoute -es, arrêtées.', ['arrêté', 'arrêtés', 'arrêter']),
    R('a10-ave-107', 1, T, 'Le radeau s\'est', 'approcher', 'approché', 'doucement de la rive.', 'Qui est-ce qui s\'est approché ? « Le radeau », masculin singulier : le participe reste « approché ».', ['approchée', 'approchés', 'approcher']),
    R('a10-ave-108', 1, T, 'La cordée s\'est', 'reposer', 'reposée', 'au refuge avant la dernière montée.', 'Le participe s\'accorde avec le sujet « la cordée », féminin singulier : on ajoute un e, reposée.', ['reposé', 'reposés', 'reposer']),
    R('a10-ave-109', 1, T, 'Les jeunes explorateurs se sont', 'promener', 'promenés', 'le long de la rivière.', 'Le participe s\'accorde avec le sujet « les jeunes explorateurs », masculin pluriel : on ajoute un s.', ['promené', 'promenées', 'promener']),
    R('a10-ave-110', 1, T, 'Ma grand-mère s\'est', 'installer', 'installée', 'près du feu pour raconter une histoire.', 'Le participe s\'accorde avec le sujet « ma grand-mère », féminin singulier : on ajoute un e, installée.', ['installé', 'installés', 'installer']),
    // Palier 2 : saisie, accord avec le sujet
    R('a10-ave-201', 2, T, 'Les marmottes se sont', 'réfugier', 'réfugiées', 'sous un gros rocher.', 'Le participe s\'accorde avec le sujet « les marmottes », féminin pluriel : on ajoute -es, réfugiées.'),
    R('a10-ave-202', 2, T, 'Après la marche, Hugo s\'est', 'coucher', 'couché', 'tôt sous sa tente.', 'Le sujet « Hugo » est un garçon, masculin singulier : le participe reste « couché », sans e ni s.'),
    R('a10-ave-203', 2, T, 'Les deux aventurières se sont', 'orienter', 'orientées', 'grâce à leur boussole.', 'Le participe s\'accorde avec le sujet « les deux aventurières », féminin pluriel : orientées.'),
    R('a10-ave-204', 2, T, 'Le petit singe s\'est', 'accrocher', 'accroché', 'à une liane.', 'Qui est-ce qui s\'est accroché ? « Le petit singe », masculin singulier : le participe reste « accroché ».'),
    R('a10-ave-205', 2, T, 'Les pirogues se sont', 'éloigner', 'éloignées', 'du rivage en silence.', 'Le participe s\'accorde avec le sujet « les pirogues », féminin pluriel : on ajoute -es, éloignées.'),
    R('a10-ave-206', 2, T, 'La troupe s\'est', 'rassembler', 'rassemblée', 'autour de la carte au trésor.', 'Le participe s\'accorde avec le sujet « la troupe », féminin singulier : on ajoute un e, rassemblée.'),
    R('a10-ave-207', 2, T, 'Les explorateurs se sont', 'baigner', 'baignés', 'dans un lac de montagne.', 'Le participe s\'accorde avec le sujet « les explorateurs », masculin pluriel : on ajoute un s, baignés.'),
    R('a10-ave-208', 2, T, 'Sur le radeau, Lucie s\'est', 'allonger', 'allongée', 'pour regarder les nuages.', 'Le participe s\'accorde avec le sujet « Lucie », une fille, féminin singulier : on ajoute un e, allongée.'),
    R('a10-ave-209', 2, T, 'Les lucioles se sont', 'allumer', 'allumées', 'une à une dans la nuit tiède.', 'Qui est-ce qui s\'est allumé ? « Les lucioles », féminin pluriel : le participe prend -es, allumées.'),
    R('a10-ave-210', 2, T, 'Mon oncle s\'est', 'équiper', 'équipé', 'd\'une lampe pour entrer dans la grotte.', 'Le sujet « mon oncle » est masculin singulier : le participe reste « équipé », sans e ni s.'),
    // Palier 3 : saisie, sujets plus difficiles et participes irréguliers
    R('a10-ave-301', 3, T, 'Ma sœur et moi, deux vraies exploratrices, nous nous sommes', 'préparer', 'préparées', 'pour la marche.', '« Nous », ce sont « deux exploratrices », féminin pluriel : le participe s\'accorde avec ce sujet, préparées.'),
    R('a10-ave-302', 3, T, 'Toute la famille s\'est', 'réunir', 'réunie', 'autour du feu de camp.', 'Le sujet est « la famille », féminin singulier, même si elle compte plusieurs personnes : réunie.'),
    R('a10-ave-303', 3, T, 'Les grimpeuses se sont', 'hisser', 'hissées', 'jusqu\'au sommet de la falaise.', 'Le participe s\'accorde avec le sujet « les grimpeuses », féminin pluriel : on ajoute -es, hissées.'),
    R('a10-ave-304', 3, T, 'Le groupe de randonneurs s\'est', 'endormir', 'endormi', 'sous les étoiles.', 'Le sujet est « le groupe », masculin singulier, et non « randonneurs » : le participe reste « endormi ».'),
    R('a10-ave-305', 3, T, 'Les voiles du radeau se sont', 'gonfler', 'gonflées', 'sous le vent du large.', 'Le sujet est « les voiles », féminin pluriel, et non « le radeau » : le participe s\'écrit « gonflées ».'),
    R('a10-ave-306', 3, T, 'Au bord du fleuve, les filles de l\'équipe se sont', 'asseoir', 'assises', 'sur un tronc.', 'Le participe de « s\'asseoir » est « assis ». Il s\'accorde avec « les filles », féminin pluriel : assises.'),
    R('a10-ave-307', 3, T, 'Clara, tu t\'es', 'souvenir', 'souvenue', 'du chemin de la grotte !', '« Tu », c\'est Clara, une fille : le participe s\'accorde avec ce sujet féminin singulier, souvenue.'),
    R('a10-ave-308', 3, T, 'Paul et Inès se sont', 'élancer', 'élancés', 'vers la plage pour voir le trésor.', 'Un garçon et une fille : le sujet « Paul et Inès » est masculin pluriel, le participe prend un s.'),
    R('a10-ave-309', 3, T, 'La lune s\'est', 'lever', 'levée', 'au-dessus des montagnes enneigées.', 'Qui est-ce qui s\'est levé ? « La lune », féminin singulier : le participe prend un e, levée.'),
    R('a10-ave-310', 3, T, 'Les explorateurs et leur guide se sont', 'mettre', 'mis', 'en route à l\'aube.', 'Le participe de « mettre » est « mis ». Le sujet est masculin pluriel, mais « mis » finit déjà par un s.'),
    // Palier 4 : saisie, pièges de la carte
    R('a10-ave-401', 4, T, 'Après la grotte, Lina s\'est', 'laver', 'lavé', 'les mains dans le ruisseau.', 'Lina a lavé quoi ? « Les mains », placé après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-ave-402', 4, T, 'Les deux explorateurs se sont', 'parler', 'parlé', 'pendant des heures autour du feu.', 'On parle à quelqu\'un : « se » veut dire « l\'un à l\'autre ». Il n\'y a rien à accorder, on écrit « parlé ».'),
    R('a10-ave-403', 4, T, 'Sur le radeau, les deux amies se sont', 'sourire', 'souri', 'en voyant la cascade.', 'On sourit à quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas, souri.'),
    R('a10-ave-404', 4, T, 'Les deux amies se sont', 'regarder', 'regardées', 'en riant devant la carte.', 'On regarde quelqu\'un : « se », ce sont les amies, placé avant. Le participe s\'accorde, regardées.'),
    R('a10-ave-405', 4, T, 'Mes cousines se sont', 'écrire', 'écrit', 'de longues lettres depuis leur campement.', 'Elles ont écrit quoi ? « De longues lettres », placé après le verbe : pas d\'accord, écrit.'),
    R('a10-ave-406', 4, T, 'Elle s\'est', 'brosser', 'brossé', 'les cheveux avant de quitter le campement.', 'Elle a brossé quoi ? « Les cheveux », placé après le verbe : le participe ne s\'accorde pas, brossé.'),
    R('a10-ave-407', 4, T, 'Les deux aventurières se sont', 'rendre', 'rendu', 'compte que la carte était à l\'envers.', 'Elles ont rendu quoi ? « Compte », placé après : le participe ne s\'accorde pas, on écrit « rendu ».'),
    R('a10-ave-408', 4, T, 'Les grimpeurs se sont', 'serrer', 'serré', 'la main au sommet de la montagne.', 'Ils ont serré quoi ? « La main », placé après le verbe : le participe ne s\'accorde pas, serré.'),
    R('a10-ave-409', 4, T, 'Les exploratrices se sont', 'demander', 'demandé', 'où menait ce passage secret.', 'On demande à quelqu\'un : « se » veut dire « à elles-mêmes ». Le participe ne s\'accorde pas, demandé.'),
    R('a10-ave-410', 4, T, 'Les jours de marche se sont', 'succéder', 'succédé', 'dans la bonne humeur.', 'Un jour succède à un autre : « se » veut dire « l\'un à l\'autre ». Le participe ne s\'accorde pas, succédé.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + nom ou adjectif + nom, les deux mots s'accordent
    Z('a11-ave-101', 1, T, 'Au marché du village, nous achetons deux', 'chou-fleur', 'choux-fleurs', 'pour le campement.', 'Deux noms : des choux qui sont des fleurs. Les deux mots s\'accordent, et « chou » prend un x.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    Z('a11-ave-102', 1, T, 'Dans le ciel de la jungle brillent deux', 'arc-en-ciel', 'arcs-en-ciel', 'après la pluie.', 'Seul « arc » prend un s : il y a plusieurs arcs, mais un seul ciel. On écrit « arcs-en-ciel ».', ['arcs-en-ciels', 'arc-en-ciels', 'arc-en-ciel']),
    Z('a11-ave-103', 1, T, 'Mes', 'grand-père', 'grands-pères', 'racontent leurs voyages dans les montagnes.', 'Un adjectif et un nom : « grand » et « père » s\'accordent tous les deux, des grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    Z('a11-ave-104', 1, T, 'Sur la plage, les enfants font voler leurs', 'cerf-volant', 'cerfs-volants', 'colorés.', 'Un nom et un adjectif : « cerf » et « volant » s\'accordent tous les deux, des cerfs-volants.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    Z('a11-ave-105', 1, T, 'Les explorateurs gardent leurs cartes dans deux', 'coffre-fort', 'coffres-forts', '.', 'Un nom et un adjectif : « coffre » et « fort » prennent tous les deux un s, des coffres-forts.', ['coffre-forts', 'coffres-fort', 'coffre-fort']),
    Z('a11-ave-106', 1, T, 'Au bord de la jungle, on aperçoit des', 'oiseau-mouche', 'oiseaux-mouches', 'qui butinent les fleurs.', 'Deux noms : « oiseau » prend un x et « mouche » prend un s, des oiseaux-mouches.', ['oiseau-mouches', 'oiseaux-mouche', 'oiseaus-mouches']),
    Z('a11-ave-107', 1, T, 'Le long du sentier, des', 'rouge-gorge', 'rouges-gorges', 'chantent sur les branches.', 'Un adjectif et un nom : « rouge » et « gorge » s\'accordent tous les deux, des rouges-gorges.', ['rouge-gorges', 'rouges-gorge', 'rouge-gorge']),
    Z('a11-ave-108', 1, T, 'La grotte abrite des peintures anciennes, de vrais', 'chef-d\'œuvre', 'chefs-d\'œuvre', '.', 'Seul « chef » prend un s : « d\'œuvre » ne change pas. On écrit « chefs-d\'œuvre », comme on écrit des arcs-en-ciel.', ['chef-d\'œuvres', 'chefs-d\'œuvres', 'chef-d\'œuvre']),
    Z('a11-ave-109', 1, T, 'Dans la grotte, des', 'chauve-souris', 'chauves-souris', 'dorment la tête en bas.', 'L\'adjectif « chauve » prend un s, et « souris » finit déjà par un s : des chauves-souris.', ['chauve-souris', 'chauve-souries', 'chauves-souri']),
    Z('a11-ave-110', 1, T, 'Nous préparons des', 'pique-nique', 'pique-niques', 'pour la journée en montagne.', 'Dans « pique-nique », seul le second mot prend un s : des pique-niques. « Pique » ne change pas.', ['piques-niques', 'piques-nique', 'pique-nique']),
    // Palier 2 : saisie, noms courants (graphie de 1990 admise)
    Z('a11-ave-201', 2, T, 'Au port, deux', 'sous-marin', 'sous-marins', 'jaunes attendent les explorateurs des océans.', '« Sous » est un petit mot qui ne change jamais : seul « marin » prend un s, des sous-marins.'),
    Z('a11-ave-202', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'adorent les récits d\'explorateurs.', 'Un adjectif et un nom : « grand » et « mère » prennent un s, des grands-mères (on admet grand-mères).', { variants: ['grand-mères'] }),
    Z('a11-ave-203', 2, T, 'Nous partons explorer la grotte tous les', 'après-midi', 'après-midi', 'de la semaine.', '« Après » est un petit mot qui ne change pas : des après-midi. Depuis 1990, on peut aussi écrire des après-midis.', { variants: ['après-midis'] }),
    Z('a11-ave-204', 2, T, 'Les deux', 'porte-monnaie', 'porte-monnaie', 'des aventuriers restent au fond du sac.', 'Ils portent la monnaie : « porte » est un verbe, rien ne change. Depuis 1990, on admet aussi porte-monnaies.', { variants: ['porte-monnaies'] }),
    Z('a11-ave-205', 2, T, 'Lina colle des', 'timbre-poste', 'timbres-poste', 'du monde entier sur son carnet de voyage.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, des timbres-poste.'),
    Z('a11-ave-206', 2, T, 'Le train de nuit compte six', 'wagon-lit', 'wagons-lits', 'pour les voyageurs de l\'expédition.', 'Deux noms : un wagon qui sert de lit. « Wagon » et « lit » prennent tous les deux un s, wagons-lits.'),
    Z('a11-ave-207', 2, T, 'Le refuge possède deux', 'garde-manger', 'garde-manger', 'pleins de provisions.', '« Garde » est un verbe et « manger » aussi : rien ne change. Depuis 1990, on admet aussi garde-mangers.', { variants: ['garde-mangers'] }),
    Z('a11-ave-208', 2, T, 'Les guides installent des', 'garde-fou', 'garde-fous', 'le long du sentier de montagne.', 'Ici, « garde » est un verbe : il ne change pas. Seul le nom « fou » prend un s, des garde-fous.'),
    Z('a11-ave-209', 2, T, 'Au marché, Hugo et Zoé achètent deux', 'ouvre-boîte', 'ouvre-boîtes', 'pour leurs conserves.', '« Ouvre » est un verbe et ne change pas. Seul le nom « boîte » prend un s : des ouvre-boîtes.'),
    Z('a11-ave-210', 2, T, 'Les guides de montagne enfilent leurs', 'coupe-vent', 'coupe-vent', 'avant de grimper.', 'Ils coupent le vent : « coupe » est un verbe, rien ne change. Depuis 1990, on admet aussi coupe-vents.', { variants: ['coupe-vents'] }),
    // Palier 3 : saisie, mots moins courants et noms composés sans trait d'union
    Z('a11-ave-301', 3, T, 'Ces deux', 'demi-heure', 'demi-heures', 'de marche mènent au lac.', 'Devant un trait d\'union, « demi » ne change jamais. Seul le nom « heure » prend un s, des demi-heures.'),
    Z('a11-ave-302', 3, T, 'Le guide fait plusieurs', 'demi-tour', 'demi-tours', 'pour retrouver le bon sentier.', '« Demi » ne change pas devant un trait d\'union. Seul le nom « tour » prend un s : des demi-tours.'),
    Z('a11-ave-303', 3, T, 'Ses deux', 'belle-sœur', 'belles-sœurs', 'l\'accompagnent dans la jungle.', 'Un adjectif et un nom : « belle » et « sœur » prennent tous les deux un s, des belles-sœurs.', { variants: ['belles-soeurs'] }),
    Z('a11-ave-304', 3, T, 'Au camp de base, deux', 'haut-parleur', 'haut-parleurs', 'diffusent la météo de la montagne.', 'Ils parlent haut : « haut » veut dire « fort » et ne change pas. Seul « parleur » prend un s.'),
    Z('a11-ave-305', 3, T, 'Les', 'porte-drapeau', 'porte-drapeaux', 'de l\'expédition plantent un fanion au sommet.', '« Porte » est un verbe et ne change pas. Le nom « drapeau » finit par -eau, il prend un x.'),
    Z('a11-ave-306', 3, T, 'Les savants découvrent dans la grotte deux', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de l\'art ancien.', 'Seul « chef » prend un s : chacun est le chef d\'une œuvre. On écrit des chefs-d\'œuvre.', { variants: ['chefs-d\'oeuvre'] }),
    Z('a11-ave-307', 3, T, 'Dans nos sacs, nous gardons des', 'casse-croûte', 'casse-croûte', 'pour la montée.', '« Casse » est un verbe : rien ne change, des casse-croûte. Depuis 1990, on admet aussi casse-croûtes.', { variants: ['casse-croûtes', 'casse-croutes'] }),
    Z('a11-ave-308', 3, T, 'Les rivières de la jungle abritent des', 'poisson-chat', 'poissons-chats', 'aux longues moustaches.', 'Deux noms : un poisson qui ressemble à un chat. Les deux mots prennent un s, des poissons-chats.'),
    Z('a11-ave-309', 3, T, 'Au campement, nous faisons cuire des', 'pomme de terre', 'pommes de terre', 'sous la cendre.', 'Seul « pomme » prend un s : ce sont des pommes qui poussent dans la terre. On écrit « pommes de terre ».'),
    Z('a11-ave-310', 3, T, 'Sur les cartes anciennes, on voit des', 'rose des vents', 'roses des vents', 'aux couleurs vives.', 'Seul « rose » prend un s ; « des vents » est déjà au pluriel et ne change pas. On écrit « roses des vents ».'),
    // Palier 4 : saisie, pièges
    Z('a11-ave-401', 4, T, 'Deux', 'arc-en-ciel', 'arcs-en-ciel', 'enjambent la cascade de la jungle.', 'Seul « arc » prend un s : il y a deux arcs, mais un seul ciel. On écrit « arcs-en-ciel ».'),
    Z('a11-ave-402', 4, T, 'Dans la grotte, les deux ourses veillent sur leurs', 'nouveau-né', 'nouveau-nés', '.', 'Ici, « nouveau » veut dire « nouvellement » et ne change pas. Seul « né » prend un s : des nouveau-nés.'),
    Z('a11-ave-403', 4, T, 'Au sommet, les grimpeurs posent leurs', 'sac à dos', 'sacs à dos', 'contre un rocher.', 'Seul « sac » prend un s : chacun porte son sac sur son dos. On écrit « sacs à dos ».'),
    Z('a11-ave-404', 4, T, 'Le capitaine du radeau fait des', 'aller-retour', 'allers-retours', 'entre les deux rives.', 'Deux noms : un aller et un retour. Les deux mots prennent un s, des allers-retours.'),
    Z('a11-ave-405', 4, T, 'Mes deux', 'demi-frère', 'demi-frères', 'adorent les cartes au trésor.', 'Devant un trait d\'union, « demi » ne change jamais. Seul le nom « frère » prend un s : demi-frères.'),
    Z('a11-ave-406', 4, T, 'Les', 'petit-fils', 'petits-fils', 'du vieil explorateur rêvent de partir à leur tour.', 'Un adjectif et un nom : « petit » prend un s, et « fils » finit déjà par un s. On écrit petits-fils.'),
    Z('a11-ave-407', 4, T, 'Le radeau passe sous deux', 'pont-levis', 'ponts-levis', 'du vieux château.', 'Seul « pont » prend un s : « levis » finit déjà par un s. On écrit des ponts-levis.'),
    Z('a11-ave-408', 4, T, 'Au campement, les enfants inventent des', 'jeu de piste', 'jeux de piste', 'dans la forêt.', 'Seul « jeu » s\'accorde, avec un x : chaque jeu suit une piste. On écrit « jeux de piste ».'),
    Z('a11-ave-409', 4, T, 'Pour la traversée, nous emportons trois', 'gilet de sauvetage', 'gilets de sauvetage', '.', 'Seul « gilet » prend un s : ce sont des gilets pour le sauvetage. « De sauvetage » ne change pas.'),
    Z('a11-ave-410', 4, T, 'Les', 'grand-oncle', 'grands-oncles', 'de Zoé traversent le désert à dos de chameau.', 'Un adjectif et un nom : « grand » et « oncle » prennent tous les deux un s, des grands-oncles.')
  ]);

  // Terre 12 : toutes les cartes d'accord mélangées
  const P = LettresBank.form('acc-12', 'pluriel-nom');
  const A = LettresBank.form('acc-12', 'accord-adj');
  const V = LettresBank.form('acc-12', 'sujet-verbe');
  const C = LettresBank.form('acc-12', 'chaine');
  const E = LettresBank.form('acc-12', 'pp-etre');
  const H = LettresBank.form('acc-12', 'pp-avoir');
  const K = LettresBank.form('acc-12', 'couleurs');
  const N = LettresBank.form('acc-12', 'nombres');
  const W = LettresBank.form('acc-12', 'tout-meme');
  const S = LettresBank.form('acc-12', 'pronominaux');
  const X = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, une carte par phrase
    P('a12-ave-101', 1, T, 'Les', 'caillou', 'cailloux', 'de la rivière brillent comme des pierres précieuses.', '« Caillou » fait partie des sept mots en -ou qui prennent un x au pluriel : après « les », on écrit cailloux.', ['caillous', 'caillou', 'caillouxs']),
    A('a12-ave-102', 1, T, 'Nous découvrons une grotte', 'profond', 'profonde', 'au pied de la montagne.', 'L\'adjectif parle de « une grotte », féminin singulier : on ajoute un e, profonde.', ['profond', 'profonds', 'profondes']),
    V('a12-ave-103', 1, T, 'Chaque soir, les guides', 'allumer', 'allument', 'un grand feu au campement.', 'Le sujet « les guides » est au pluriel, on peut dire « ils » : le verbe prend -ent, ils allument.', ['allume', 'allumes', 'allumer']),
    E('a12-ave-104', 1, T, 'Les aventurières sont', 'arriver', 'arrivées', 'au sommet avant le coucher du soleil.', 'Avec « être », le participe s\'accorde avec le sujet « les aventurières », féminin pluriel : arrivées.', ['arrivé', 'arrivés', 'arriver']),
    H('a12-ave-105', 1, T, 'Hier, les guides ont', 'trouver', 'trouvé', 'une grotte inconnue.', 'Avec « avoir », pas d\'accord avec le sujet. Ils ont trouvé quoi ? « Une grotte », placé après : trouvé.', ['trouvés', 'trouvées', 'trouver']),
    K('a12-ave-106', 1, T, 'Les explorateurs portent des sacs', 'vert', 'verts', 'bien visibles dans la jungle.', '« Vert » est une couleur simple : elle s\'accorde avec « des sacs », masculin pluriel, et prend un s.', ['vert', 'verte', 'vertes']),
    N('a12-ave-107', 1, T, 'Le sentier compte', '200', 'deux cents', 'marches taillées dans la roche.', '« Cent » est multiplié par deux et finit le nombre : il prend un s, deux cents.', ['deux cent', 'deux-cent', 'deus cents']),
    W('a12-ave-108', 1, T, 'Les', 'même', 'mêmes', 'cartes guident les deux équipes.', '« Même » veut dire « pareil » et va avec « les cartes », au pluriel : il prend un s, les mêmes cartes.', ['même', 'memes', 'mêmme']),
    S('a12-ave-109', 1, T, 'Les marins du radeau se sont', 'saluer', 'salués', 'joyeusement en arrivant au port.', 'Ils ont salué qui ? « Se », c\'est-à-dire les marins, placé avant : le participe s\'accorde, salués.', ['salué', 'saluées', 'saluer']),
    X('a12-ave-110', 1, T, 'Les grimpeurs préparent leurs', 'sac de couchage', 'sacs de couchage', 'pour la nuit au refuge.', 'Seul « sac » prend un s : ce sont des sacs pour le couchage. « De couchage » ne change pas.', ['sacs de couchages', 'sac de couchages', 'sac de couchage']),
    // Palier 2 : saisie, accords simples de chaque carte
    P('a12-ave-201', 2, T, 'Le radeau glisse entre les', 'roseau', 'roseaux', 'du marais.', 'Après « les », le nom est au pluriel : « roseau » finit par -eau, il prend un x, roseaux.'),
    A('a12-ave-202', 2, T, 'La guide porte une veste', 'léger', 'légère', 'et un chapeau de paille.', 'L\'adjectif parle de « une veste », féminin singulier : « léger » devient « légère », avec un accent grave.'),
    V('a12-ave-203', 2, T, 'Dans la jungle, nous', 'avancer', 'avançons', 'lentement entre les lianes.', 'Avec « nous », le verbe finit par -ons. Pour garder le son « s », le c prend une cédille : avançons.'),
    E('a12-ave-204', 2, T, 'Ma cousine Jade est', 'descendre', 'descendue', 'la première dans la grotte.', 'Avec « être », le participe s\'accorde avec le sujet « ma cousine Jade », féminin singulier : descendue.'),
    H('a12-ave-205', 2, T, 'Les grimpeurs ont', 'atteindre', 'atteint', 'le sommet en fin de matinée.', 'Avec « avoir », pas d\'accord avec le sujet. Ils ont atteint quoi ? « Le sommet », placé après : atteint.'),
    K('a12-ave-206', 2, T, 'Au campement, les tentes', 'kaki', 'kaki', 'se cachent entre les arbres.', '« Kaki » est une couleur qui ne change jamais, comme orange ou marron : même avec « les tentes » au pluriel, on écrit kaki.'),
    N('a12-ave-207', 2, T, 'Le radeau parcourt', '80', 'quatre-vingts', 'kilomètres sur le fleuve.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s, quatre-vingts.'),
    W('a12-ave-208', 2, T, 'Notre expédition dans la jungle dure', 'tout', 'tout', 'l\'été.', '« Tout » est devant « l\'été », un nom masculin singulier : il reste « tout », sans e ni s.'),
    S('a12-ave-209', 2, T, 'Les mouettes se sont', 'poser', 'posées', 'sur le mât du radeau.', 'Verbe en « se » : le participe s\'accorde avec le sujet « les mouettes », féminin pluriel, posées.'),
    X('a12-ave-210', 2, T, 'Ses deux', 'petite-fille', 'petites-filles', 'partent explorer la grotte avec lui.', 'Un adjectif et un nom : « petite » et « fille » prennent tous les deux un s, des petites-filles.'),
    // Palier 3 : saisie, cas plus difficiles
    P('a12-ave-301', 3, T, 'Les explorateurs dessinent tous les', 'détail', 'détails', 'de la carte au trésor.', 'Après « les », le nom est au pluriel : « détail » fait partie des mots en -ail qui prennent un s.'),
    A('a12-ave-302', 3, T, 'L\'eau de la source est', 'frais', 'fraîche', 'et très pure.', 'L\'adjectif parle de « l\'eau », féminin singulier : « frais » devient « fraîche » au féminin.'),
    V('a12-ave-303', 3, T, 'Les guides de la vallée', 'connaître', 'connaissent', 'chaque sentier.', 'Le sujet est « les guides », au pluriel, et non « la vallée » : ils connaissent, avec -ent.'),
    E('a12-ave-304', 3, T, 'Mes amies et moi, trois exploratrices, nous sommes', 'revenir', 'revenues', 'au campement avant la nuit.', '« Nous », ce sont « trois exploratrices », féminin pluriel : avec « être », le participe s\'écrit revenues.'),
    H('a12-ave-305', 3, T, 'Les cartes que nous avons', 'dessiner', 'dessinées', 'mènent toutes au trésor.', 'Nous avons dessiné quoi ? « Que », c\'est-à-dire « les cartes », placé avant : féminin pluriel, dessinées.'),
    K('a12-ave-306', 3, T, 'Le guide porte des chaussettes', 'rouge vif', 'rouge vif', 'pour qu\'on le repère.', '« Rouge vif » est une couleur faite de deux mots : elle ne change pas, même avec « des chaussettes ».'),
    N('a12-ave-307', 3, T, 'La montagne mesure', '2080', 'deux mille quatre-vingts', 'mètres de haut.', '« Mille » ne change jamais. « Vingt », multiplié par quatre, finit le nombre : quatre-vingts.'),
    W('a12-ave-308', 3, T, 'Les deux radeaux suivent le', 'même', 'même', 'courant jusqu\'à la mer.', '« Même » va avec « le courant », au singulier, et non avec « les radeaux » : il ne prend pas de s.'),
    S('a12-ave-309', 3, T, 'La petite troupe s\'est', 'diriger', 'dirigée', 'vers la cascade.', 'Le participe s\'accorde avec le sujet « la petite troupe », féminin singulier : on ajoute un e, dirigée.'),
    X('a12-ave-310', 3, T, 'Les explorateurs envoient des', 'carte postale', 'cartes postales', 'à leur famille.', 'Un nom et un adjectif : « carte » et « postale » prennent tous les deux un s, des cartes postales.'),
    // Palier 4 : saisie, pièges mélangés
    C('a12-ave-401', 4, T, 'Au fond de la grotte', 'dormir', 'dorment', 'des centaines de chauves-souris.', 'Qui est-ce qui dort ? « Des centaines de chauves-souris », placé après le verbe : pluriel, elles dorment.'),
    V('a12-ave-402', 4, T, 'Le groupe des explorateurs', 'traverser', 'traverse', 'le pont de lianes.', 'Le sujet est « le groupe », au singulier, et non « explorateurs » : il traverse, sans -ent.'),
    A('a12-ave-403', 4, T, 'Le radeau et la pirogue sont', 'prêt', 'prêts', 'pour la descente du fleuve.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, prêts.'),
    E('a12-ave-404', 4, T, 'Pauline et Max sont', 'aller', 'allés', 'voir la cascade.', 'Une fille et un garçon : le sujet « Pauline et Max » est masculin pluriel. Avec « être », on écrit allés.'),
    H('a12-ave-405', 4, T, 'La boussole que Léo a', 'recevoir', 'reçue', 'brille comme de l\'or.', 'Léo a reçu quoi ? « Que », c\'est-à-dire « la boussole », placé avant : féminin singulier, reçue.'),
    K('a12-ave-406', 4, T, 'Les deux exploratrices ont des yeux', 'marron', 'marron', 'et un grand sourire.', '« Marron » est une couleur qui vient d\'un nom, le fruit : elle ne change pas, même avec « des yeux ».'),
    N('a12-ave-407', 4, T, 'Ce coffre contient', '280', 'deux cent quatre-vingts', 'pièces anciennes.', '« Cent » ne finit pas le nombre : pas de s. « Vingt », multiplié par quatre, le finit : quatre-vingts.'),
    W('a12-ave-408', 4, T, 'Après la pluie, la jungle est', 'tout', 'toute', 'verte.', 'Devant « verte », « tout » veut dire « très ». Ce mot féminin commence par une consonne : on écrit « toute ».'),
    S('a12-ave-409', 4, T, 'Les campeuses se sont', 'préparer', 'préparé', 'un bon chocolat chaud.', 'Elles ont préparé quoi ? « Un bon chocolat », placé après le verbe : le participe ne s\'accorde pas.'),
    X('a12-ave-410', 4, T, 'Sur l\'île, nous ramassons des', 'pomme de pin', 'pommes de pin', 'sous les arbres.', 'Seul « pomme » prend un s : ce sont des pommes qui viennent du pin. « De pin » ne change pas.')
  ]);
})();
