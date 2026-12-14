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
    M('a9-ave-109', 1, T, 'Sur le radeau de Tom Sawyer,', 'tout', 'tous', 'les rameurs avancent au même rythme.', '« Tout » est devant « les rameurs », un nom masculin pluriel : il s\'accorde avec lui et s\'écrit « tous ».', ['tout', 'toute', 'toutes']),
    M('a9-ave-110', 1, T, 'La grotte est', 'tout', 'toute', 'petite, mais ses parois brillent de cristaux.', 'Devant « petite », « tout » veut dire « très ». « Petite » est féminin et commence par une consonne : on écrit « toute ».', ['tout', 'tous', 'toutes']),
    // Palier 2 : saisie, « tout » et « même » devant un nom
    M('a9-ave-201', 2, T, 'Les explorateurs traversent', 'tout', 'toute', 'cette immense jungle humide en trois longues journées.', '« Tout » va avec le nom « jungle », même si « cette immense » s\'intercale : féminin singulier, toute.'),
    M('a9-ave-202', 2, T, 'Depuis le début de l\'expédition, Inès et moi dormons sous la', 'même', 'même', 'tente de toile.', '« Même » veut dire « pareille » et va avec « la tente », au singulier, même si nous sommes deux : pas de s.'),
    M('a9-ave-203', 2, T, 'Ce sentier escarpé mène à', 'tout', 'toutes', 'les anciennes cabanes de bergers de la vallée.', '« Tout » va avec le nom « cabanes », même si l\'adjectif « anciennes » s\'intercale : féminin pluriel, toutes.'),
    M('a9-ave-204', 2, T, '', 'tout', 'Tout', 'le petit village de pêcheurs vient admirer le radeau.', '« Tout » va avec « village », masculin singulier, et non avec « pêcheurs » : il reste « tout ».'),
    M('a9-ave-205', 2, T, 'Pour la traversée du désert, les jumelles emportent les', 'même', 'mêmes', 'gourdes isothermes.', '« Même » veut dire « pareil » et va avec « les gourdes », au pluriel : il prend un s, les mêmes gourdes.'),
    M('a9-ave-206', 2, T, 'Avant l\'escalade, le guide vérifie', 'tout', 'tous', 'nos baudriers et nos cordes.', '« Tout » est devant « nos baudriers », un nom masculin pluriel : il s\'accorde et s\'écrit « tous ».'),
    M('a9-ave-207', 2, T, 'Dans la grotte,', 'même', 'même', 'les murs semblent scintiller.', 'Ici, « même » veut dire « aussi » : même les murs scintillent. Dans ce sens, il ne change pas.'),
    M('a9-ave-208', 2, T, 'Les aventuriers rangent', 'tout', 'toutes', 'leurs boussoles dans un grand sac.', '« Tout » est devant « leurs boussoles », un nom féminin pluriel : il s\'accorde et s\'écrit « toutes ».'),
    M('a9-ave-209', 2, T, 'Pour rejoindre la rivière, ma cousine emprunte toujours le', 'même', 'même', 'raccourci entre les fougères.', '« Même » veut dire « pareil » et va avec « le raccourci », au singulier, pas avec « les fougères » : pas de s.'),
    M('a9-ave-210', 2, T, 'Avant de choisir un itinéraire, Lou étudie', 'tout', 'toute', 'la carte des sentiers de crête.', '« Tout » va avec « la carte », féminin singulier, et non avec « sentiers » : il prend un e, toute la carte.'),
    // Palier 3 : saisie, « tout » devant un adjectif (très), consonne ou voyelle
    M('a9-ave-301', 3, T, 'La tente de Sacha est', 'tout', 'toute', 'neuve et sent encore le tissu.', 'Devant « neuve », « tout » veut dire « très ». Ce mot est féminin et commence par une consonne : on écrit « toute ».'),
    M('a9-ave-302', 3, T, 'Le petit radeau semble', 'tout', 'tout', 'fragile sur le grand fleuve.', 'Devant « fragile », « tout » veut dire « très ». Il parle du « radeau », masculin singulier : il reste « tout ».'),
    M('a9-ave-303', 3, T, 'Mia est', 'tout', 'tout', 'émue devant la cascade de la jungle.', 'Devant « émue », « tout » veut dire « très ». « Émue » commence par une voyelle : « tout » ne change pas.'),
    M('a9-ave-304', 3, T, 'Ma boussole est', 'tout', 'toute', 'ronde et tient dans ma main.', 'Devant « ronde », « tout » veut dire « très ». Ce mot féminin commence par une consonne : on écrit « toute ».'),
    M('a9-ave-305', 3, T, 'Après la longue montée, Jade arrive au refuge', 'tout', 'tout', 'essoufflée et ravie.', 'Devant « essoufflée », « tout » veut dire « très ». Ce mot féminin commence par une voyelle : « tout » ne change pas.'),
    M('a9-ave-306', 3, T, 'Nina regarde la montagne,', 'tout', 'tout', 'étonnée par sa hauteur.', 'Devant « étonnée », « tout » veut dire « très ». Ce mot commence par une voyelle : « tout » reste sans e.'),
    M('a9-ave-307', 3, T, 'Les grottes sont', 'tout', 'toutes', 'pleines de stalactites qui brillent.', 'Devant « pleines », féminin pluriel qui commence par une consonne, « tout » s\'accorde : toutes pleines.'),
    M('a9-ave-308', 3, T, 'Le campement est', 'tout', 'tout', 'calme au lever du soleil.', 'Devant « calme », « tout » veut dire « très ». Il parle du « campement », masculin singulier : il reste « tout ».'),
    M('a9-ave-309', 3, T, 'Cette vieille carte est', 'tout', 'toute', 'jaune, mais on lit encore la croix.', 'Devant « jaune », « tout » veut dire « très ». Il parle de « cette vieille carte » et « jaune » commence par une consonne : toute.'),
    M('a9-ave-310', 3, T, 'Au lever du jour, la jungle', 'tout', 'tout', 'entière s\'éveille.', 'Devant « entière », « tout » veut dire « complètement ». Ce mot commence par une voyelle : « tout » ne change pas.'),
    // Palier 4 : saisie, pièges mélangés
    M('a9-ave-401', 4, T, 'Après trois semaines sous le soleil du désert, Léa revient', 'tout', 'toute', 'hâlée de son expédition.', 'Le h de « hâlée » est aspiré : on ne fait pas la liaison, il compte comme une consonne. « Tout » s\'accorde : toute hâlée.'),
    M('a9-ave-402', 4, T, 'Poussé par le courant, le radeau file à', 'tout', 'toute', 'allure vers la cascade.', 'Ici, « tout » est devant un nom, « allure », et non devant un adjectif : il s\'accorde avec ce nom féminin, toute allure, même devant une voyelle.'),
    M('a9-ave-403', 4, T, 'Les deux radeaux ont la', 'même', 'même', 'voile orange.', 'Attention : « même » va avec « la voile », au singulier, et non avec « les deux radeaux ». Il ne prend pas de s.'),
    M('a9-ave-404', 4, T, 'Nos guides connaissent', 'même', 'même', 'les grottes les plus cachées de l\'île.', '« Même » est placé avant « les », et non entre « les » et le nom : il veut dire « aussi », « jusqu\'à », et reste invariable.'),
    M('a9-ave-405', 4, T, 'Les explorateurs ont', 'tout', 'tous', 'une lampe sur le front.', 'Ici, « tous » remplace « les explorateurs », masculin pluriel : ils ont tous une lampe. On écrit « tous ».'),
    M('a9-ave-406', 4, T, 'Au carrefour, le guide choisit une', 'tout', 'tout', 'autre route que celle de la carte.', 'Placé entre « une » et « autre », « tout » veut dire « complètement » : une route complètement différente. Il ne change pas.'),
    M('a9-ave-407', 4, T, 'Zoé est', 'tout', 'tout', 'heureuse de dormir sous la tente.', 'Devant « heureuse », le h ne se prononce pas : c\'est comme une voyelle. « Tout » veut dire « très » et ne change pas.'),
    M('a9-ave-408', 4, T, 'Nos cordes sont rouges et bleues, et celles des guides sont exactement les', 'même', 'mêmes', '.', '« Les mêmes » veut dire « des cordes pareilles », féminin pluriel : même sans nom après lui, « même » prend un s.'),
    M('a9-ave-409', 4, T, 'Mes amies et moi collectionnons', 'tout', 'toutes', 'sortes de cartes anciennes.', '« Tout » est devant « sortes », un nom féminin pluriel, même sans petit mot : il s\'accorde, toutes sortes.'),
    M('a9-ave-410', 4, T, 'Le radeau descend le fleuve', 'tout', 'tout', 'doucement, sans un bruit.', 'Devant « doucement », un mot qui ne change jamais, « tout » veut dire « très » : il reste « tout ».')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-ave-101', 1, T, 'Au campement, Bilbon et les nains se sont', 'réveiller', 'réveillés', 'avec le chant des oiseaux.', 'Verbe en « se » : le participe s\'accorde avec le sujet « Bilbon et les nains », masculin pluriel. On ajoute un s.', ['réveillé', 'réveillées', 'réveiller']),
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
    R('a10-ave-202', 2, T, 'Au crépuscule, le jeune Hugo s\'est', 'emmitoufler', 'emmitouflé', 'dans son sac de couchage.', 'Le sujet « le jeune Hugo » est masculin singulier : le participe reste « emmitouflé », sans e ni s.'),
    R('a10-ave-203', 2, T, 'Les deux aventurières se sont', 'orienter', 'orientées', 'grâce à leur boussole.', 'Le participe s\'accorde avec le sujet « les deux aventurières », féminin pluriel : orientées.'),
    R('a10-ave-204', 2, T, 'Au-dessus du torrent, le petit singe s\'est', 'agripper', 'agrippé', 'à une liane solide.', 'Qui est-ce qui s\'est agrippé ? « Le petit singe », masculin singulier, et non « une liane » : agrippé.'),
    R('a10-ave-205', 2, T, 'Les pirogues se sont', 'éloigner', 'éloignées', 'du rivage en silence.', 'Le participe s\'accorde avec le sujet « les pirogues », féminin pluriel : on ajoute -es, éloignées.'),
    R('a10-ave-206', 2, T, 'La troupe s\'est', 'rassembler', 'rassemblée', 'autour de la carte au trésor.', 'Le participe s\'accorde avec le sujet « la troupe », féminin singulier : on ajoute un e, rassemblée.'),
    R('a10-ave-207', 2, T, 'Malgré l\'eau glacée, les explorateurs se sont', 'baigner', 'baignés', 'dans un lac de montagne.', 'Le sujet est « les explorateurs », masculin pluriel, et non « l\'eau » : on ajoute un s, baignés.'),
    R('a10-ave-208', 2, T, 'Sur le radeau, Lucie s\'est', 'allonger', 'allongée', 'pour regarder les nuages.', 'Le participe s\'accorde avec le sujet « Lucie », une fille, féminin singulier : on ajoute un e, allongée.'),
    R('a10-ave-209', 2, T, 'Les lucioles se sont', 'allumer', 'allumées', 'une à une dans la nuit tiède.', 'Qui est-ce qui s\'est allumé ? « Les lucioles », féminin pluriel : le participe prend -es, allumées.'),
    R('a10-ave-210', 2, T, 'Avant d\'entrer dans la grotte, mon oncle s\'est', 'équiper', 'équipé', 'd\'une lampe frontale.', 'Le sujet « mon oncle » est masculin singulier, et non « la grotte » : le participe reste « équipé ».'),
    // Palier 3 : saisie, sujets plus difficiles et participes irréguliers
    R('a10-ave-301', 3, T, 'Ma sœur et moi, deux vraies exploratrices, nous nous sommes', 'préparer', 'préparées', 'pour la marche.', '« Nous », ce sont « deux vraies exploratrices », féminin pluriel : le participe s\'accorde avec ce sujet, préparées.'),
    R('a10-ave-302', 3, T, 'Toute la famille s\'est', 'réunir', 'réunie', 'autour du feu de camp.', 'Le sujet est « la famille », féminin singulier, même si elle compte plusieurs personnes : réunie.'),
    R('a10-ave-303', 3, T, 'Jusqu\'au sommet de la falaise se sont', 'hisser', 'hissées', 'les grimpeuses de la cordée.', 'Le sujet est placé après le verbe : qui s\'est hissé ? « Les grimpeuses », féminin pluriel : hissées.'),
    R('a10-ave-304', 3, T, 'Le groupe de randonneurs s\'est', 'endormir', 'endormi', 'sous les étoiles.', 'Le sujet est « le groupe », masculin singulier, et non « randonneurs » : le participe reste « endormi ».'),
    R('a10-ave-305', 3, T, 'Les voiles du radeau se sont', 'gonfler', 'gonflées', 'sous le vent du large.', 'Le sujet est « les voiles », féminin pluriel, et non « radeau » : le participe s\'écrit « gonflées ».'),
    R('a10-ave-306', 3, T, 'Au bord du fleuve, les filles de l\'équipe se sont', 'asseoir', 'assises', 'sur un tronc.', 'Le participe de « s\'asseoir » est « assis ». Il s\'accorde avec « les filles », féminin pluriel : assises.'),
    R('a10-ave-307', 3, T, 'Clara, tu t\'es', 'souvenir', 'souvenue', 'du chemin de la grotte !', '« Tu », c\'est Clara, une fille : le participe s\'accorde avec ce sujet féminin singulier, souvenue.'),
    R('a10-ave-308', 3, T, 'Paul et Inès se sont', 'élancer', 'élancés', 'vers la plage pour voir le trésor.', 'Un garçon et une fille : le sujet « Paul et Inès » est masculin pluriel, le participe prend un s.'),
    R('a10-ave-309', 3, T, 'Derrière les montagnes enneigées, la lune et les étoiles se sont', 'lever', 'levées', 'une à une.', 'Deux sujets : « la lune et les étoiles », tous deux féminins, forment un féminin pluriel : levées.'),
    R('a10-ave-310', 3, T, 'Les explorateurs et leur guide se sont', 'mettre', 'mis', 'en route à l\'aube.', 'Le participe de « mettre » est « mis ». Le sujet est masculin pluriel, mais « mis » finit déjà par un s.'),
    // Palier 4 : saisie, pièges de la carte
    R('a10-ave-401', 4, T, 'Après la grotte, Lina s\'est', 'laver', 'lavé', 'les mains dans le ruisseau.', 'Lina a lavé quoi ? « Les mains », placées après le verbe : le participe ne s\'accorde pas, lavé.'),
    R('a10-ave-402', 4, T, 'Les deux explorateurs se sont', 'parler', 'parlé', 'pendant des heures autour du feu.', 'On parle à quelqu\'un : « se » veut dire « l\'un à l\'autre ». Il n\'y a rien à accorder, on écrit « parlé ».'),
    R('a10-ave-403', 4, T, 'Sur le radeau, les deux amies se sont', 'sourire', 'souri', 'en voyant la cascade.', 'On sourit à quelqu\'un : « se » veut dire « l\'une à l\'autre ». Le participe ne s\'accorde pas, souri.'),
    R('a10-ave-404', 4, T, 'Les deux amies se sont', 'regarder', 'regardées', 'en riant devant la carte.', 'On regarde quelqu\'un : « se », ce sont les amies, placé avant. Le participe s\'accorde, regardées.'),
    R('a10-ave-405', 4, T, 'Mes cousines se sont', 'écrire', 'écrit', 'de longues lettres depuis leur campement.', 'Elles ont écrit quoi ? « De longues lettres », placées après le verbe : pas d\'accord, écrit.'),
    R('a10-ave-406', 4, T, 'Elle s\'est', 'brosser', 'brossé', 'les cheveux avant de quitter le campement.', 'Elle a brossé quoi ? « Les cheveux », placés après le verbe : le participe ne s\'accorde pas, brossé.'),
    R('a10-ave-407', 4, T, 'Les deux aventurières se sont', 'rendre', 'rendu', 'compte que la carte était à l\'envers.', 'Elles ont rendu quoi ? « Compte », placé après : le participe ne s\'accorde pas, on écrit « rendu ».'),
    R('a10-ave-408', 4, T, 'Les grimpeurs se sont', 'serrer', 'serré', 'la main au sommet de la montagne.', 'Ils ont serré quoi ? « La main », placée après le verbe : le participe ne s\'accorde pas, serré.'),
    R('a10-ave-409', 4, T, 'Les exploratrices se sont', 'demander', 'demandé', 'où menait ce passage secret.', 'On demande à quelqu\'un : « se » veut dire « à elles-mêmes ». Le participe ne s\'accorde pas, demandé.'),
    R('a10-ave-410', 4, T, 'Les jours de marche se sont', 'succéder', 'succédé', 'dans la bonne humeur.', 'Un jour succède à un autre : « se » veut dire « l\'un à l\'autre ». Le participe ne s\'accorde pas, succédé.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + nom ou adjectif + nom, les deux mots s'accordent
    Z('a11-ave-101', 1, T, 'Au marché du village, nous achetons deux', 'chou-fleur', 'choux-fleurs', 'pour le campement.', 'Deux noms : des choux qui sont des fleurs. Les deux mots s\'accordent, et « chou » prend un x.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    Z('a11-ave-102', 1, T, 'La nuit, deux', 'chien-loup', 'chiens-loups', 'gardent le campement.', 'Deux noms : un chien qui ressemble à un loup. Les deux mots s\'accordent, des chiens-loups.', ['chien-loups', 'chiens-loup', 'chien-loup']),
    Z('a11-ave-103', 1, T, 'Mes', 'grand-père', 'grands-pères', 'racontent leurs voyages dans les montagnes.', 'Un adjectif et un nom : « grand » et « père » s\'accordent tous les deux, des grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    Z('a11-ave-104', 1, T, 'Sur la plage, les enfants font voler leurs', 'cerf-volant', 'cerfs-volants', 'colorés.', 'Un nom et un adjectif : « cerf » et « volant » s\'accordent tous les deux, des cerfs-volants.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    Z('a11-ave-105', 1, T, 'Les explorateurs gardent leurs cartes dans deux', 'coffre-fort', 'coffres-forts', '.', 'Un nom et un adjectif : « coffre » et « fort » prennent tous les deux un s, des coffres-forts.', ['coffre-forts', 'coffres-fort', 'coffre-fort']),
    Z('a11-ave-106', 1, T, 'Au bord de la jungle, on aperçoit des', 'oiseau-mouche', 'oiseaux-mouches', 'qui butinent les fleurs.', 'Deux noms : « oiseau » prend un x et « mouche » prend un s, des oiseaux-mouches.', ['oiseau-mouches', 'oiseaux-mouche', 'oiseaus-mouches']),
    Z('a11-ave-107', 1, T, 'Le long du sentier, des', 'rouge-gorge', 'rouges-gorges', 'chantent sur les branches.', 'Un adjectif et un nom : « rouge » et « gorge » s\'accordent tous les deux, des rouges-gorges.', ['rouge-gorges', 'rouges-gorge', 'rouge-gorge']),
    Z('a11-ave-108', 1, T, 'Près du campement, deux', 'porc-épic', 'porcs-épics', 'cherchent des racines.', 'Deux noms : « porc » et « épic » prennent tous les deux un s, des porcs-épics.', ['porc-épics', 'porcs-épic', 'porc-épic']),
    Z('a11-ave-109', 1, T, 'Dans la grotte, des', 'chauve-souris', 'chauves-souris', 'dorment la tête en bas.', 'L\'adjectif « chauve » prend un s, et « souris » finit déjà par un s : des chauves-souris.', ['chauve-souris', 'chauve-souries', 'chauves-souri']),
    Z('a11-ave-110', 1, T, 'Les', 'beau-frère', 'beaux-frères', 'de Zoé montent les tentes.', 'Un adjectif et un nom : « beau » prend un x et « frère » prend un s, des beaux-frères.', ['beau-frères', 'beaux-frère', 'beaus-frères']),
    // Palier 2 : saisie, noms courants (graphie de 1990 admise)
    Z('a11-ave-201', 2, T, 'Au port, deux', 'sous-marin', 'sous-marins', 'jaunes attendent les explorateurs des océans.', '« Sous » est un petit mot qui ne change jamais : seul « marin » prend un s, des sous-marins.'),
    Z('a11-ave-202', 2, T, 'Mes deux', 'grand-mère', 'grands-mères', 'adorent les récits d\'explorateurs.', 'Un adjectif et un nom : « grand » et « mère » prennent un s, des grands-mères (on admet grand-mères).', { variants: ['grand-mères'] }),
    Z('a11-ave-203', 2, T, 'Nous partons explorer la grotte tous les', 'après-midi', 'après-midi', 'de la semaine.', '« Après » est un petit mot qui ne change pas : des après-midi. Depuis 1990, on peut aussi écrire des après-midis.', { variants: ['après-midis'] }),
    Z('a11-ave-204', 2, T, 'Les deux', 'porte-monnaie', 'porte-monnaie', 'des aventuriers restent au fond du sac.', 'Ils portent la monnaie : « porte » est un verbe, rien ne change. Depuis 1990, on admet aussi porte-monnaies.', { variants: ['porte-monnaies', 'portemonnaies'] }),
    Z('a11-ave-205', 2, T, 'Lina colle des', 'timbre-poste', 'timbres-poste', 'du monde entier sur son carnet de voyage.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, des timbres-poste.'),
    Z('a11-ave-206', 2, T, 'Le train de nuit compte six', 'wagon-lit', 'wagons-lits', 'pour les voyageurs de l\'expédition.', 'Deux noms : un wagon qui sert de lit. « Wagon » et « lit » prennent tous les deux un s, wagons-lits.'),
    Z('a11-ave-207', 2, T, 'Le refuge possède deux', 'garde-manger', 'garde-manger', 'pleins de provisions.', '« Garde » vient du verbe « garder », et « le manger » (la nourriture) ne change pas : des garde-manger. Depuis 1990, on admet aussi garde-mangers.', { variants: ['garde-mangers'] }),
    Z('a11-ave-208', 2, T, 'Les guides installent des', 'garde-fou', 'garde-fous', 'le long du sentier de montagne.', 'Ici, « garde » est un verbe : il ne change pas. Seul le nom « fou » prend un s, des garde-fous.'),
    Z('a11-ave-209', 2, T, 'Au marché, Hugo et Zoé achètent deux', 'ouvre-boîte', 'ouvre-boîtes', 'pour leurs conserves.', '« Ouvre » est un verbe et ne change pas. Seul le nom « boîte » prend un s : des ouvre-boîtes.', { variants: ['ouvre-boites'] }),
    Z('a11-ave-210', 2, T, 'Les guides de montagne enfilent leurs', 'coupe-vent', 'coupe-vent', 'avant de grimper.', 'Ils coupent le vent : « coupe » est un verbe, rien ne change. Depuis 1990, on admet aussi coupe-vents.', { variants: ['coupe-vents'] }),
    // Palier 3 : saisie, mots moins courants et noms composés sans trait d'union
    Z('a11-ave-301', 3, T, 'Ces deux', 'demi-heure', 'demi-heures', 'de marche mènent au lac.', 'Devant un trait d\'union, « demi » ne change jamais. Seul le nom « heure » prend un s, des demi-heures.'),
    Z('a11-ave-302', 3, T, 'Le guide fait plusieurs', 'demi-tour', 'demi-tours', 'pour retrouver le bon sentier.', '« Demi » ne change pas devant un trait d\'union. Seul le nom « tour » prend un s : des demi-tours.'),
    Z('a11-ave-303', 3, T, 'Au village, deux', 'garde champêtre', 'gardes champêtres', 'surveillent les chemins de la forêt.', 'Ici, « garde » est un nom (la personne qui garde) et « champêtre » un adjectif : les deux prennent un s.', { variants: ['gardes-champêtres'] }),
    Z('a11-ave-304', 3, T, 'Au camp de base, deux', 'haut-parleur', 'haut-parleurs', 'diffusent la météo de la montagne.', 'Ils parlent haut : « haut » veut dire « fort » et ne change pas. Seul « parleur » prend un s.', { variants: ['hautparleurs'] }),
    Z('a11-ave-305', 3, T, 'Les', 'porte-drapeau', 'porte-drapeaux', 'de l\'expédition plantent un fanion au sommet.', '« Porte » est un verbe et ne change pas. Le nom « drapeau » finit par -eau, il prend un x.'),
    Z('a11-ave-306', 3, T, 'Les savants découvrent dans la grotte deux', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de l\'art ancien.', 'Seul « chef » prend un s : chacun est le chef d\'une œuvre. On écrit des chefs-d\'œuvre.', { variants: ['chefs-d\'oeuvre'] }),
    Z('a11-ave-307', 3, T, 'Dans nos sacs, nous gardons des', 'casse-croûte', 'casse-croûte', 'pour la montée.', '« Casse » est un verbe : rien ne change, des casse-croûte. Depuis 1990, on admet aussi casse-croûtes.', { variants: ['casse-croûtes', 'casse-croutes'] }),
    Z('a11-ave-308', 3, T, 'À l\'entrée de la vallée, les éclaireurs installent deux', 'avant-poste', 'avant-postes', 'pour guetter l\'arrivée de l\'expédition.', '« Avant » est un petit mot qui ne change jamais. Seul le nom « poste » prend un s : des avant-postes.'),
    Z('a11-ave-309', 3, T, 'Au campement, nous faisons cuire des', 'pomme de terre', 'pommes de terre', 'sous la cendre.', 'Seul « pomme » prend un s : ce sont des pommes qui poussent dans la terre. On écrit « pommes de terre ».'),
    Z('a11-ave-310', 3, T, 'Sur les cartes anciennes, on voit des', 'rose des vents', 'roses des vents', 'aux couleurs vives.', 'Seul « rose » prend un s ; « des vents » est déjà au pluriel et ne change pas. On écrit « roses des vents ».'),
    // Palier 4 : saisie, pièges
    Z('a11-ave-401', 4, T, 'Deux', 'arc-en-ciel', 'arcs-en-ciel', 'enjambent la cascade de la jungle.', 'Seul « arc » prend un s : il y a deux arcs, mais un seul ciel. On écrit « arcs-en-ciel ».'),
    Z('a11-ave-402', 4, T, 'Dans la grotte, les deux ourses veillent sur leurs', 'nouveau-né', 'nouveau-nés', '.', 'Ici, « nouveau » veut dire « nouvellement » (nés depuis peu) et ne change pas. Seul « né » prend un s : des nouveau-nés.'),
    Z('a11-ave-403', 4, T, 'Au sommet, les grimpeurs posent leurs', 'sac à dos', 'sacs à dos', 'contre un rocher.', 'Seul « sac » prend un s : chacun porte son sac sur son dos. On écrit « sacs à dos ».'),
    Z('a11-ave-404', 4, T, 'Le capitaine du radeau fait des', 'aller-retour', 'allers-retours', 'entre les deux rives.', 'Deux noms : un aller et un retour. Les deux mots prennent un s, des allers-retours.'),
    Z('a11-ave-405', 4, T, 'Les nomades traversent le désert sur des', 'pur-sang', 'pur-sang', 'arabes.', '« Pur-sang » veut dire « cheval de sang pur » : le mot ne change pas, des pur-sang. Depuis 1990, on admet aussi pur-sangs.', { variants: ['pur-sangs'] }),
    Z('a11-ave-406', 4, T, 'Les', 'petit-fils', 'petits-fils', 'du vieil explorateur rêvent de partir à leur tour.', 'Un adjectif et un nom : « petit » prend un s, et « fils » finit déjà par un s. On écrit petits-fils.'),
    Z('a11-ave-407', 4, T, 'Le radeau passe sous deux', 'pont-levis', 'ponts-levis', 'du vieux château.', 'Seul « pont » prend un s : « levis » finit déjà par un s. On écrit des ponts-levis.'),
    Z('a11-ave-408', 4, T, 'Au campement, les enfants inventent des', 'jeu de piste', 'jeux de piste', 'dans la forêt.', 'Seul « jeu » s\'accorde, avec un x : chaque jeu suit une piste. On écrit « jeux de piste ».'),
    Z('a11-ave-409', 4, T, 'Sur le lac, deux', 'hors-bord', 'hors-bord', 'filent vers l\'île.', '« Hors » ne change jamais, et « bord » reste au singulier : le moteur est hors du bord. Des hors-bord ; depuis 1990, on admet aussi hors-bords.', { variants: ['hors-bords'] }),
    Z('a11-ave-410', 4, T, 'Le radeau fait escale dans deux', 'chef-lieu', 'chefs-lieux', 'de la région.', 'Deux noms : « chef » prend un s, et « lieu », comme « jeu », prend un x au pluriel : des chefs-lieux.')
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
    H('a12-ave-105', 1, T, 'Hier, les guides ont', 'trouver', 'trouvé', 'une grotte inconnue.', 'Avec « avoir », pas d\'accord avec le sujet. Ils ont trouvé quoi ? « Une grotte », placée après : trouvé.', ['trouvés', 'trouvées', 'trouver']),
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
    P('a12-ave-301', 3, T, 'Jim Hawkins observe tous les', 'détail', 'détails', 'de la carte au trésor.', 'Après « les », le nom est au pluriel : « détail » fait partie des mots en -ail qui prennent un s.'),
    A('a12-ave-302', 3, T, 'L\'eau de la source est', 'frais', 'fraîche', 'et très pure.', 'L\'adjectif parle de « l\'eau », féminin singulier : « frais » devient « fraîche » au féminin.'),
    V('a12-ave-303', 3, T, 'Les guides de la vallée', 'connaître', 'connaissent', 'chaque sentier.', 'Le sujet est « les guides », au pluriel, et non « la vallée » : ils connaissent, avec -ent.'),
    E('a12-ave-304', 3, T, 'Mes amies et moi, trois exploratrices, nous sommes', 'revenir', 'revenues', 'au campement avant la nuit.', '« Nous », ce sont « trois exploratrices », féminin pluriel : avec « être », le participe s\'écrit revenues.'),
    H('a12-ave-305', 3, T, 'Les cartes que nous avons', 'dessiner', 'dessinées', 'mènent toutes au trésor.', 'Nous avons dessiné quoi ? « Que », c\'est-à-dire « les cartes », placé avant : féminin pluriel, dessinées.'),
    K('a12-ave-306', 3, T, 'Le guide porte des chaussettes', 'rouge vif', 'rouge vif', 'pour qu\'on le repère.', '« Rouge vif » est une couleur faite de deux mots : elle ne change pas, même avec « des chaussettes ».'),
    N('a12-ave-307', 3, T, 'La montagne mesure', '2080', 'deux mille quatre-vingts', 'mètres de haut.', '« Mille » ne change jamais. « Vingt », multiplié par quatre, finit le nombre : quatre-vingts.'),
    W('a12-ave-308', 3, T, 'Les deux radeaux suivent le', 'même', 'même', 'courant jusqu\'à la mer.', '« Même » va avec « le courant », au singulier, et non avec « les deux radeaux » : il ne prend pas de s.'),
    S('a12-ave-309', 3, T, 'Guidée par le chant des oiseaux, la petite troupe d\'explorateurs s\'est', 'diriger', 'dirigée', 'vers la cascade.', 'Le sujet est « la petite troupe », féminin singulier, et non « explorateurs » : on ajoute un e, dirigée.'),
    X('a12-ave-310', 3, T, 'Nos', 'arrière-grand-père', 'arrière-grands-pères', 'racontaient déjà la légende de l\'île.', '« Arrière » est un petit mot qui ne change jamais. « Grand » et « père » s\'accordent : arrière-grands-pères.'),
    // Palier 4 : saisie, pièges mélangés
    C('a12-ave-401', 4, T, 'Au fond de la grotte', 'dormir', 'dorment', 'des centaines de chauves-souris.', 'Qui est-ce qui dort ? « Des centaines de chauves-souris », placées après le verbe : pluriel, elles dorment.'),
    V('a12-ave-402', 4, T, 'Le groupe des explorateurs', 'traverser', 'traverse', 'le pont de lianes.', 'Le sujet est « le groupe », au singulier, et non « explorateurs » : il traverse, sans -ent.'),
    A('a12-ave-403', 4, T, 'Le radeau et la pirogue sont', 'prêt', 'prêts', 'pour la descente du fleuve.', 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel, prêts.'),
    E('a12-ave-404', 4, T, 'Pauline et Max sont', 'aller', 'allés', 'voir la cascade.', 'Une fille et un garçon : le sujet « Pauline et Max » est masculin pluriel. Avec « être », on écrit allés.'),
    H('a12-ave-405', 4, T, 'La boussole que Léo a', 'recevoir', 'reçue', 'brille comme de l\'or.', 'Léo a reçu quoi ? « Que », c\'est-à-dire « la boussole », placé avant : féminin singulier, reçue.'),
    K('a12-ave-406', 4, T, 'Les deux exploratrices ont des yeux', 'marron', 'marron', 'et un grand sourire.', '« Marron » est une couleur qui vient d\'un nom, le fruit : elle ne change pas, même avec « des yeux ».'),
    N('a12-ave-407', 4, T, 'Ce coffre contient', '280', 'deux cent quatre-vingts', 'pièces anciennes.', '« Cent » ne finit pas le nombre : pas de s. « Vingt », multiplié par quatre, le finit : quatre-vingts.'),
    W('a12-ave-408', 4, T, 'À l\'aube, la jungle est', 'tout', 'tout', 'humide de rosée.', 'Devant « humide », « tout » veut dire « très ». Le h ne se prononce pas : c\'est comme une voyelle, « tout » ne change pas.'),
    S('a12-ave-409', 4, T, 'Les campeuses se sont', 'préparer', 'préparé', 'un bon chocolat chaud.', 'Elles ont préparé quoi ? « Un bon chocolat », placé après le verbe : le participe ne s\'accorde pas.'),
    X('a12-ave-410', 4, T, 'Du sommet, on aperçoit au loin les', 'gratte-ciel', 'gratte-ciel', 'de la grande ville.', '« Gratte » est un verbe et ne change pas, et il n\'y a qu\'un ciel : des gratte-ciel. Depuis 1990, on admet aussi gratte-ciels.', { variants: ['gratte-ciels'] })
  ]);
})();
