/** Thème océans : phrases des terres 1 à 4 de la route des Sosies. Textes originaux. */
(function () {
  const T = 'oceans';
  const A = LettresBank.maker('homo-1', 'a-a'), E = LettresBank.maker('homo-1', 'et-est');
  const S = LettresBank.maker('homo-2', 'son-sont'), O = LettresBank.maker('homo-2', 'on-ont');
  const U = LettresBank.maker('homo-3', 'ou-ou'), C = LettresBank.maker('homo-3', 'ce-se');
  const L = LettresBank.maker('homo-4', 'la-la'), R = LettresBank.maker('homo-4', 'leur-leurs');

  LettresBank.add('homo-1', [
    // Palier 1 : QCM a / à / as / ah
    A('h1-oce-101', 1, T, 'La tortue de mer', 'a', 'pondu ses œufs dans le sable chaud.'),
    A('h1-oce-102', 1, T, 'La pieuvre', 'a', 'huit bras couverts de ventouses.'),
    A('h1-oce-103', 1, T, 'Ce matin, la marée', 'a', 'laissé de jolis coquillages sur la plage.'),
    A('h1-oce-104', 1, T, 'Nous pique-niquons', 'à', 'l\'ombre du phare.'),
    A('h1-oce-105', 1, T, 'Le voilier rentre', 'à', 'son port d\'attache.'),
    A('h1-oce-106', 1, T, 'Les poissons-clowns vivent', 'à', 'l\'abri des anémones de mer.'),
    A('h1-oce-107', 1, T, 'Tu', 'as', 'trouvé une étoile de mer sur le rocher !'),
    A('h1-oce-108', 1, T, 'Est-ce que tu', 'as', 'déjà vu un hippocampe ?'),
    A('h1-oce-109', 1, T, '', 'Ah', '! Voilà les dauphins qui sautent près du bateau.'),
    // Palier 2 : QCM et / est / es / ai
    E('h1-oce-201', 2, T, 'Le corail, qui forme les récifs tropicaux,', 'est', 'en réalité un animal et non une plante.'),
    E('h1-oce-202', 2, T, 'Le sable de cette plage', 'est', 'blanc et très fin.'),
    E('h1-oce-203', 2, T, 'D\'après le calendrier des marées, la pleine mer', 'est', 'prévue un peu avant midi.'),
    E('h1-oce-204', 2, T, 'Le crabe vert aux pinces puissantes', 'et', 'la crevette grise se cachent sous les algues.'),
    E('h1-oce-205', 2, T, 'Sur le port, on vend des sardines', 'et', 'des moules.'),
    E('h1-oce-206', 2, T, 'Le phoque gris plonge sous la surface', 'et', 'remonte quelques secondes plus tard avec un poisson.'),
    E('h1-oce-207', 2, T, 'Tu', 'es', 'la première à repérer le jet de la baleine !'),
    E('h1-oce-208', 2, T, 'J\'', 'ai', 'enfin vu un banc de sardines briller sous l\'eau.'),
    E('h1-oce-209', 2, T, 'Chez les hippocampes, c\'est le mâle qui', 'est', 'chargé de porter les petits.'),
    // Palier 3 : saisie, a / à et et / est mélangés
    A('h1-oce-301', 3, T, 'Au large des Maldives, le plongeur, retenant son souffle,', 'a', 'aperçu une raie manta gigantesque.'),
    A('h1-oce-302', 3, T, 'Le ferry, chargé de voitures et de vacanciers, appareille', 'à', 'huit heures précises pour l\'île d\'Yeu.'),
    E('h1-oce-303', 3, T, 'De tous les océans du globe, le Pacifique', 'est', 'de loin le plus vaste et le plus profond.'),
    E('h1-oce-304', 3, T, 'Les algues brunes qui ondulent au gré du courant', 'et', 'les coraux aux teintes vives colorent le récif.'),
    A('h1-oce-305', 3, T, 'Grâce aux conseils de son moniteur, ma sœur', 'a', 'appris à nager avec un masque et un tuba.'),
    E('h1-oce-306', 3, T, 'Dès que le vent d\'ouest se lève sur la baie', 'et', 'que les voiles se gonflent, le skipper sourit.'),
    A('h1-oce-307', 3, T, 'Équipés d\'un grand filet, nous partons', 'à', 'la pêche aux crevettes dès que la mer se retire.'),
    A('h1-oce-308', 3, T, '', 'As', '-tu déjà observé les lueurs du plancton dans la mer, la nuit ?'),
    E('h1-oce-309', 3, T, 'Depuis le sommet de la falaise, j\'', 'ai', 'compté douze voiliers ancrés dans la baie.'),
    // Palier 4 : saisie, pièges
    A('h1-oce-401', 4, T, 'Pour son exposé, Hugo', 'a', 'à présenter la vie des pieuvres.'),
    E('h1-oce-402', 4, T, 'C\'', 'est', 'à marée basse que l\'on trouve le plus de crabes.'),
    A('h1-oce-403', 4, T, '', 'À', 'bord du voilier, chacun a un rôle précis.'),
    A('h1-oce-404', 4, T, 'Le dauphin est', 'à', 'la fois joueur et très intelligent.'),
    E('h1-oce-405', 4, T, 'Le récif', 'est', 'à quelques mètres sous la surface.'),
    E('h1-oce-406', 4, T, 'Mais où', 'est', 'donc passé le banc de dauphins aperçu ce matin ?', 'Le sujet « le banc de dauphins » est placé après le verbe : on peut dire « où était passé le banc ? », donc on écrit « est ».'),
    E('h1-oce-407', 4, T, 'Tu', 'es', 'déjà allé à la plage en hiver ?'),
    A('h1-oce-408', 4, T, 'Il y', 'a', 'des milliers d\'espèces de poissons dans les récifs de corail.'),
    E('h1-oce-409', 4, T, 'Ce n\'', 'est', 'pas un caillou, c\'est un crabe bien caché !')
  ]);

  LettresBank.add('homo-2', [
    // Palier 1 : QCM son / sont / on / ont
    S('h2-oce-101', 1, T, 'Le pêcheur recoud', 'son', 'filet sur le quai.'),
    S('h2-oce-102', 1, T, 'Les étoiles de mer', 'sont', 'souvent orange ou violettes.'),
    O('h2-oce-103', 1, T, 'Les baleines', 'ont', 'parcouru des milliers de kilomètres.'),
    O('h2-oce-104', 1, T, '', 'On', 'entend le bruit des vagues depuis la chambre.'),
    S('h2-oce-105', 1, T, 'La mouette protège', 'son', 'nid en haut de la falaise.'),
    O('h2-oce-106', 1, T, 'Les enfants', 'ont', 'cherché des crabes sous les rochers.'),
    S('h2-oce-107', 1, T, 'Les vagues', 'sont', 'parfaites pour le surf ce matin.'),
    O('h2-oce-108', 1, T, 'Quand la mer se retire,', 'on', 'peut ramasser des coques.'),
    S('h2-oce-109', 1, T, 'Les pieuvres', 'sont', 'capables de changer de couleur.'),
    // Palier 2 : saisie son / sont
    S('h2-oce-201', 2, T, 'Les récifs de corail des mers chaudes', 'sont', 'particulièrement sensibles à la pollution.'),
    S('h2-oce-202', 2, T, 'Le plongeur vérifie', 'son', 'masque avant de sauter.'),
    S('h2-oce-203', 2, T, 'Les coquillages ramassés sur la plage', 'sont', 'rangés dans une vieille boîte en bois.'),
    S('h2-oce-204', 2, T, 'La baleine nourrit', 'son', 'baleineau avec du lait.'),
    S('h2-oce-205', 2, T, 'Les phares', 'sont', 'des repères précieux pour les marins.'),
    S('h2-oce-206', 2, T, 'Avant de larguer les amarres, le moussaillon hisse', 'son', 'drapeau en haut du mât.'),
    S('h2-oce-207', 2, T, 'Les marées', 'sont', 'surtout causées par la Lune.'),
    S('h2-oce-208', 2, T, 'Le bernard-l\'ermite cherche une coquille plus grande quand', 'son', 'corps grandit.'),
    S('h2-oce-209', 2, T, 'Avec leur corps fuselé, les otaries', 'sont', 'de redoutables nageuses.'),
    // Palier 3 : saisie on / ont
    O('h2-oce-301', 3, T, 'Les océanographes du navire de recherche', 'ont', 'mesuré la température de l\'eau à mille mètres de fond.'),
    O('h2-oce-302', 3, T, 'Depuis la jetée,', 'on', 'voit les voiliers quitter le port.'),
    O('h2-oce-303', 3, T, 'Les élèves de la classe de mer, ravis,', 'ont', 'visité un immense aquarium à La Rochelle.'),
    O('h2-oce-304', 3, T, 'Sous l\'eau, comme il est impossible de parler,', 'on', 'communique avec des gestes codés.'),
    O('h2-oce-305', 3, T, 'Les tortues marines', 'ont', 'une carapace plus plate que les tortues de terre.'),
    O('h2-oce-306', 3, T, '', 'On', 'appelle « laisse de mer » les algues déposées par la marée.'),
    O('h2-oce-307', 3, T, 'Au lever du soleil, les marins du vieux trois-mâts', 'ont', 'hissé toutes les voiles.'),
    O('h2-oce-308', 3, T, 'Les crabes, comme les homards,', 'ont', 'dix pattes, dont deux pinces.'),
    O('h2-oce-309', 3, T, 'Lorsqu\'', 'on', 'colle l\'oreille à un gros coquillage, on croit entendre la mer.'),
    // Palier 4 : saisie, pièges
    S('h2-oce-401', 4, T, 'Les phoques', 'sont', '-ils toujours sur le banc de sable ?'),
    O('h2-oce-402', 4, T, '', 'Ont', '-ils vu le jet de la baleine ?'),
    S('h2-oce-403', 4, T, 'Mes parents', 'sont', 'partis en mer pour observer les dauphins.'),
    S('h2-oce-404', 4, T, 'Théo a rempli', 'son', 'épuisette de petites crevettes.'),
    O('h2-oce-405', 4, T, '', 'On', 'a aperçu une baleine à bosse au large.'),
    O('h2-oce-406', 4, T, 'Mes amis et moi,', 'on', 'adore plonger avec un tuba.'),
    O('h2-oce-407', 4, T, 'Le guide dit qu\'', 'on', 'pourra voir des phoques à marée basse.'),
    S('h2-oce-408', 4, T, 'Les fous de Bassan', 'sont', 'revenus nicher sur l\'île.'),
    O('h2-oce-409', 4, T, 'Les dauphins nous', 'ont', 'suivis jusqu\'au port !')
  ]);

  LettresBank.add('homo-3', [
    // Palier 1 : QCM ou / où / ce / se
    U('h3-oce-101', 1, T, 'Préfères-tu les dauphins', 'ou', 'les baleines ?'),
    U('h3-oce-102', 1, T, 'Voici la crique', 'où', 'nichent les sternes.'),
    C('h3-oce-103', 1, T, '', 'Ce', 'phare guide les bateaux depuis plus de cent ans.'),
    C('h3-oce-104', 1, T, 'La pieuvre', 'se', 'faufile entre les rochers.'),
    U('h3-oce-105', 1, T, 'On ira à la plage demain', 'ou', 'dimanche.'),
    U('h3-oce-106', 1, T, 'Sais-tu', 'où', 'vivent les hippocampes ?'),
    C('h3-oce-107', 1, T, 'Les phoques', 'se', 'reposent sur les rochers au soleil.'),
    C('h3-oce-108', 1, T, 'Regarde', 'ce', 'voilier aux voiles rouges !'),
    C('h3-oce-109', 1, T, 'Le soleil', 'se', 'couche sur l\'océan.'),
    C('h3-oce-110', 1, T, 'Les dauphins ont joué près du bateau', 'ce', 'matin.'),
    // Palier 2 : saisie ou / où
    U('h3-oce-201', 2, T, 'Le port', 'où', 'nous avons accosté est très animé.'),
    U('h3-oce-202', 2, T, 'Pour la plage, veux-tu emporter une pelle en plastique', 'ou', 'un grand seau rouge ?'),
    U('h3-oce-203', 2, T, 'Le récif', 'où', 'vivent ces poissons est protégé.'),
    U('h3-oce-204', 2, T, 'La baleine à bosse peut mesurer quinze', 'ou', 'seize mètres.'),
    U('h3-oce-205', 2, T, 'Les scientifiques suivent les tortues pour savoir', 'où', 'elles pondent.'),
    U('h3-oce-206', 2, T, 'En mer, on navigue à la voile', 'ou', 'à moteur.'),
    U('h3-oce-207', 2, T, 'L\'île', 'où', 'nous passons l\'été a un vieux phare.'),
    U('h3-oce-208', 2, T, 'Les marins utilisent une boussole', 'ou', 'un GPS pour se repérer.'),
    U('h3-oce-209', 2, T, 'Montre-moi', 'où', 'se trouve la Grande Barrière de corail sur la carte.'),
    U('h3-oce-210', 2, T, 'Le poisson-lune est-il gris', 'ou', 'argenté ?'),
    // Palier 3 : saisie ce / se
    C('h3-oce-301', 3, T, 'Les dauphins, très sociables,', 'se', 'déplacent presque toujours en groupe.'),
    C('h3-oce-302', 3, T, '', 'Ce', 'minuscule coquillage nacré a la forme d\'une spirale parfaite.'),
    C('h3-oce-303', 3, T, 'Menacée par un prédateur, la seiche', 'se', 'camoufle en changeant instantanément de couleur.'),
    C('h3-oce-304', 3, T, 'Le capitaine a promis que', 'ce', 'voyage serait inoubliable.'),
    C('h3-oce-305', 3, T, 'Sur cette côte, la mer', 'se', 'retire deux fois par jour.'),
    C('h3-oce-306', 3, T, 'Pendant les vacances, nous avons longuement visité', 'ce', 'passionnant musée de la mer.'),
    C('h3-oce-307', 3, T, 'Les otaries', 'se', 'chamaillent gentiment sur le ponton.'),
    C('h3-oce-308', 3, T, 'Le gardien du phare adore', 'ce', 'moment calme avant l\'aube.'),
    C('h3-oce-309', 3, T, 'Sur le sable mouillé, le crabe ne', 'se', 'déplace presque jamais tout droit : il avance de côté.'),
    C('h3-oce-310', 3, T, 'Approche-toi doucement et admire', 'ce', 'récif aux mille couleurs !'),
    // Palier 4 : saisie, pièges
    U('h3-oce-401', 4, T, 'Je me souviens du jour', 'où', 'j\'ai vu mon premier dauphin.'),
    U('h3-oce-402', 4, T, '', 'Où', 'peut-on observer des baleines en France ?'),
    C('h3-oce-403', 4, T, 'Le phoque grimpe sur un rocher pour', 'se', 'sécher au soleil.'),
    C('h3-oce-404', 4, T, 'Raconte-moi', 'ce', 'que tu as vu pendant la plongée.'),
    C('h3-oce-405', 4, T, '', 'Ce', 'qui brille dans le sable est un éclat de nacre.'),
    U('h3-oce-406', 4, T, 'Au moment', 'où', 'le bateau quitte le port, les mouettes le suivent.'),
    C('h3-oce-407', 4, T, 'Avant de plonger, il est important de bien', 'se', 'préparer.'),
    U('h3-oce-408', 4, T, 'Que la mer soit calme', 'ou', 'déchaînée, le phare s\'allume chaque soir à la tombée de la nuit.', 'On peut dire « calme ou bien déchaînée » : c\'est un choix entre deux possibilités, donc « ou » sans accent.'),
    C('h3-oce-409', 4, T, 'Grâce au phare, les marins ne', 'se', 'perdent pas dans la nuit.'),
    U('h3-oce-410', 4, T, 'D\'', 'où', 'vient ce sable si blanc ?')
  ]);

  LettresBank.add('homo-4', [
    // Palier 1 : QCM la / l'a / là / las
    L('h4-oce-101', 1, T, 'Le phare se dresse', 'là', ', au bout de la jetée.'),
    L('h4-oce-102', 1, T, 'Le vent fait danser', 'la', 'voile du bateau.'),
    L('h4-oce-103', 1, T, 'Le coquillage ? Mia', 'l\'a', 'rangé dans sa boîte.'),
    L('h4-oce-104', 1, T, 'Après la longue traversée, le marin,', 'las', 'mais heureux, rejoint le quai.'),
    L('h4-oce-105', 1, T, 'Sous la surface, des poissons multicolores nagent ici et', 'là', '.'),
    L('h4-oce-106', 1, T, 'Une étoile de mer ? Je', 'la', 'vois près du rocher.'),
    L('h4-oce-107', 1, T, 'Ce poisson multicolore, Tom', 'l\'a', 'photographié sous l\'eau.'),
    L('h4-oce-108', 1, T, 'Nous avons jeté l\'ancre', 'là', 'où l\'eau est la plus claire.'),
    L('h4-oce-109', 1, T, 'Le dauphin saute par-dessus', 'la', 'vague.'),
    L('h4-oce-110', 1, T, '', 'La', 'méduse est composée presque entièrement d\'eau.'),
    // Palier 2 : saisie la / l'a / là
    L('h4-oce-201', 2, T, 'Ce vieux phare ? Le gardien', 'l\'a', 'repeint en blanc et rouge.'),
    L('h4-oce-202', 2, T, 'Ma grand-mère habite', 'là', 'depuis toujours, tout près du port.'),
    L('h4-oce-203', 2, T, 'Allongé sur sa planche, le surfeur guette', 'la', 'prochaine grosse vague.'),
    L('h4-oce-204', 2, T, 'Lucas adore son masque de plongée : il', 'l\'a', 'reçu pour son anniversaire.'),
    L('h4-oce-205', 2, T, 'Avant de quitter le port, le capitaine consulte longuement', 'la', 'carte marine.'),
    L('h4-oce-206', 2, T, 'Pose ton seau', 'là', ', à l\'ombre du parasol.'),
    L('h4-oce-207', 2, T, 'Cette pieuvre est timide : je', 'la', 'regarde sans la déranger.'),
    L('h4-oce-208', 2, T, 'Mon frère cherchait le phare sur la carte et il', 'l\'a', 'enfin trouvé.'),
    L('h4-oce-209', 2, T, 'Les mouettes arrivent par', 'là', 'dès que les pêcheurs rentrent.'),
    L('h4-oce-210', 2, T, 'L\'océanographe étudie', 'la', 'vie des coraux.'),
    // Palier 3 : saisie leur / leurs
    R('h4-oce-301', 3, T, 'Les élèves posent des questions et l\'océanographe', 'leur', 'répond avec plaisir.'),
    R('h4-oce-302', 3, T, 'Quand les touristes arrivent au phare, le gardien', 'leur', 'raconte son histoire.'),
    R('h4-oce-303', 3, T, 'Les plongeurs sont prêts : la monitrice', 'leur', 'montre les gestes de sécurité.'),
    R('h4-oce-304', 3, T, 'Les phoques s\'approchent et le soigneur', 'leur', 'lance des poissons.'),
    R('h4-oce-305', 3, T, 'Les poissons volants déploient', 'leurs', 'grandes nageoires pour planer au-dessus de l\'eau.'),
    R('h4-oce-306', 3, T, 'Face aux curieux qui s\'approchent, les crabes dressent', 'leurs', 'pinces menaçantes.'),
    R('h4-oce-307', 3, T, 'Les pieuvres utilisent', 'leurs', 'huit bras pour attraper des proies.'),
    R('h4-oce-308', 3, T, 'Les deux pêcheurs partent en mer dans', 'leur', 'petite barque bleue.', 'Devant un nom au singulier (une seule barque), « leur » ne prend pas de s.'),
    R('h4-oce-309', 3, T, 'Les habitants de l\'île sont fiers de', 'leur', 'plage de sable blanc.', 'Devant un nom au singulier (une seule plage), « leur » ne prend pas de s.'),
    R('h4-oce-310', 3, T, 'Les biologistes marins rangent les échantillons dans', 'leur', 'glacière.', 'Devant un nom au singulier (une seule glacière), « leur » ne prend pas de s.'),
    // Palier 4 : saisie, pièges mélangés
    L('h4-oce-401', 4, T, 'Cette baleine est magnifique : le capitaine', 'la', 'regarde avec des jumelles.'),
    L('h4-oce-402', 4, T, 'Le grand phare blanc, Zoé', 'l\'a', 'dessiné dans son carnet.'),
    L('h4-oce-403', 4, T, 'Cette bouée rouge ? Le courant', 'l\'a', 'emportée là-bas, derrière les rochers.', 'On peut dire « le courant l\'avait emportée » : c\'est « la » (la bouée) suivi du verbe avoir, donc « l\'a ».'),
    R('h4-oce-404', 4, T, 'Les marins avaient soif, alors je', 'leur', 'ai donné de l\'eau fraîche.'),
    R('h4-oce-405', 4, T, 'Les dauphins sont joueurs : les enfants', 'leur', 'font de grands signes.'),
    R('h4-oce-406', 4, T, 'Les océanographes ont publié', 'leurs', 'nombreuses et passionnantes découvertes sur les coraux.', '« leurs » accompagne le nom « découvertes », au pluriel, même si deux adjectifs l\'en séparent.'),
    L('h4-oce-407', 4, T, 'Le ferry est en retard, mais on', 'l\'a', 'enfin aperçu au loin.'),
    L('h4-oce-408', 4, T, 'Où est ma bouée ? Ah, elle flotte', 'là', ', près du ponton !'),
    L('h4-oce-409', 4, T, 'La planche de surf est lourde, mais Noé', 'la', 'porte tout seul.'),
    R('h4-oce-410', 4, T, 'Le capitaine a appelé les mousses et', 'leur', 'a expliqué la manœuvre.')
  ]);
})();
