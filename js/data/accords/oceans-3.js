/** Thème oceans : phrases des terres 9 à 12 de la route des Chaînes (accords). Textes originaux. */
(function () {
  const T = 'oceans';
  const O = LettresBank.form('acc-9', 'tout-meme');
  const R = LettresBank.form('acc-10', 'pronominaux');
  const M = LettresBank.form('acc-11', 'mots-composes');
  // Citadelle : toutes les cartes d'accord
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
  const D = LettresBank.form('acc-12', 'mots-composes');

  LettresBank.add('acc-9', [
    // Palier 1 : QCM, « tout » devant un nom ou un adjectif simple, « même » pareil ou aussi
    O('a9-oce-101', 1, T, 'Les dauphins jouent dans la baie pendant', 'tout', 'toute', 'la matinée.', 'Devant « la matinée », nom féminin singulier, « tout » s\'accorde et prend un e : toute la matinée.', ['tout', 'tous', 'toutes']),
    O('a9-oce-102', 1, T, 'Le gardien du phare allume sa lampe', 'tout', 'tous', 'les soirs.', 'Devant « les soirs », nom masculin pluriel, « tout » s\'accorde et devient « tous » : tous les soirs.', ['tout', 'toute', 'toutes']),
    O('a9-oce-103', 1, T, 'À marée basse,', 'tout', 'toutes', 'les flaques abritent de petits crabes.', 'Devant « les flaques », nom féminin pluriel, « tout » s\'accorde : on écrit toutes les flaques.', ['tout', 'tous', 'toute']),
    O('a9-oce-104', 1, T, 'Les deux tortues marines pondent sur la', 'même', 'même', 'plage chaque année.', '« Même » veut dire « pareille » et parle de « la plage », au singulier : il ne prend pas de s.', ['mêmes', 'mème', 'mêmme']),
    O('a9-oce-105', 1, T, 'Les deux plongeurs portent les', 'même', 'mêmes', 'palmes jaunes.', '« Même » veut dire « pareilles » et parle de « les palmes », au pluriel : il prend un s, les mêmes palmes.', ['même', 'mèmes', 'mêmmes']),
    O('a9-oce-106', 1, T, '', 'même', 'Même', 'les petits enfants peuvent observer les baleines depuis le bateau.', 'Ici, « même » veut dire « aussi » : il ne change jamais, même devant « les petits enfants ».', ['Mêmes', 'Mème', 'Mêmme']),
    O('a9-oce-107', 1, T, 'Le jeune dauphin est', 'tout', 'tout', 'fier de son premier saut.', 'Devant l\'adjectif « fier », « tout » veut dire « très » ; avec « le jeune dauphin », masculin singulier, il reste « tout ».', ['toute', 'tous', 'toutes']),
    O('a9-oce-108', 1, T, 'La petite tortue avance', 'tout', 'toute', 'seule vers la mer.', '« Seule » est un adjectif féminin qui commence par une consonne : devant lui, « tout » devient « toute ».', ['tout', 'tous', 'toutes']),
    O('a9-oce-109', 1, T, 'Le capitaine connaît', 'tout', 'tout', 'le récif comme sa poche.', 'Devant « le récif », nom masculin singulier, « tout » ne prend ni e ni s : tout le récif.', ['toute', 'tous', 'toutes']),
    O('a9-oce-110', 1, T, 'Les marins sortent en mer', 'même', 'même', 'les jours de pluie.', '« Même » veut dire « aussi » devant « les jours de pluie » : dans ce sens, il ne change pas.', ['mêmes', 'mème', 'mêmme']),
    // Palier 2 : saisie, « tout » devant un nom, « même » pareil ou aussi
    O('a9-oce-201', 2, T, 'Le phare clignote', 'tout', 'toute', 'la nuit pour guider les bateaux.', 'Devant « la nuit », nom féminin singulier, « tout » s\'accorde et prend un e : toute la nuit.'),
    O('a9-oce-202', 2, T, '', 'tout', 'Tous', 'les passagers montent sur le pont pour voir les dauphins.', 'Devant « les passagers », nom masculin pluriel, « tout » s\'accorde et devient « tous ».'),
    O('a9-oce-203', 2, T, 'La hauteur des marées change', 'tout', 'tous', 'les jours.', '« Les jours » est un nom masculin pluriel : « tout » s\'accorde avec lui et s\'écrit « tous ».'),
    O('a9-oce-204', 2, T, 'Sur ce récif,', 'tout', 'toutes', 'les couleurs se mélangent.', 'Devant « les couleurs », nom féminin pluriel, « tout » prend un e et un s : toutes les couleurs.'),
    O('a9-oce-205', 2, T, 'Chaque été, nous retrouvons les', 'même', 'mêmes', 'amis au club de plongée.', '« Même » veut dire « pareils » et parle de « les amis », au pluriel : il prend un s, les mêmes amis.'),
    O('a9-oce-206', 2, T, '', 'même', 'Même', 'le vieux capitaine s\'émerveille devant les baleines.', 'Ici, « même » veut dire « aussi » : placé devant « le vieux capitaine », il ne change pas.'),
    O('a9-oce-207', 2, T, 'Le bateau fait', 'tout', 'tout', 'le tour de l\'île en une heure.', 'Devant « le tour », nom masculin singulier, « tout » reste « tout », sans e ni s.'),
    O('a9-oce-208', 2, T, 'Les deux voiliers ont exactement la', 'même', 'même', 'couleur.', '« Même » veut dire « pareille » et parle de « la couleur », au singulier : pas de s, même si les voiliers sont deux.'),
    O('a9-oce-209', 2, T, 'Le moniteur répond à', 'tout', 'toutes', 'les questions des jeunes plongeurs.', 'Devant « les questions », nom féminin pluriel, « tout » s\'accorde : toutes les questions.'),
    O('a9-oce-210', 2, T, 'On entend les vagues', 'même', 'même', 'depuis la chambre.', '« Même » veut dire « aussi » devant « depuis la chambre » : dans ce sens, il reste toujours « même ».'),
    // Palier 3 : saisie, « tout » devant un adjectif ou un adverbe, « tous » / « toutes » qui remplacent un nom
    O('a9-oce-301', 3, T, 'La petite plongeuse est', 'tout', 'tout', 'émue devant sa première tortue.', '« Émue » est féminin mais commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    O('a9-oce-302', 3, T, 'Nous observons de', 'tout', 'tout', 'petits crabes sous les rochers.', 'Devant l\'adjectif masculin « petits », « tout » veut dire « très » et ne change pas : de tout petits crabes.'),
    O('a9-oce-303', 3, T, 'Les', 'tout', 'toutes', 'petites tortues filent vers les vagues.', '« Petites » est féminin et commence par une consonne : devant lui, « tout » s\'accorde, les toutes petites tortues.'),
    O('a9-oce-304', 3, T, 'Ce matin, la mer est', 'tout', 'toute', 'calme.', '« Calme » parle de « la mer », féminin, et commence par une consonne : « tout » devient « toute ».'),
    O('a9-oce-305', 3, T, 'Les baleines sont', 'tout', 'toutes', 'là, au large du phare.', '« Toutes » remplace « les baleines », féminin pluriel : il s\'accorde avec elles, elles sont toutes là.'),
    O('a9-oce-306', 3, T, 'Ces coquillages viennent', 'tout', 'tous', 'de la plage de mon village.', '« Tous » remplace « ces coquillages », masculin pluriel : il s\'accorde avec eux et s\'écrit « tous ».'),
    O('a9-oce-307', 3, T, 'La marée monte', 'tout', 'tout', 'doucement sur le sable.', 'Devant l\'adverbe « doucement », « tout » veut dire « très » : il ne change jamais.'),
    O('a9-oce-308', 3, T, 'Les voiles du bateau sont', 'tout', 'toutes', 'blanches.', '« Blanches » parle de « les voiles », féminin pluriel, et commence par une consonne : « tout » devient « toutes ».'),
    O('a9-oce-309', 3, T, 'Le petit garçon est', 'tout', 'tout', 'étonné par la taille de la baleine.', 'Devant l\'adjectif « étonné », « tout » veut dire « très » ; avec « le petit garçon », il reste « tout ».'),
    O('a9-oce-310', 3, T, 'Les tortues marines reviennent pondre sur les', 'même', 'mêmes', 'plages que leurs mères.', '« Même » veut dire « pareilles » et parle de « les plages », au pluriel : il prend un s.'),
    // Palier 4 : saisie, pièges mélangés
    O('a9-oce-401', 4, T, 'Ma tante est', 'tout', 'toute', 'fière de son bateau neuf.', '« Fière » parle de « ma tante », féminin, et commence par une consonne : « tout » devient « toute ».'),
    O('a9-oce-402', 4, T, 'Au musée de la mer,', 'tout', 'tout', 'nous plaît.', 'Ici, « tout » veut dire « toutes les choses » et ne remplace aucun nom précis : il reste « tout ».'),
    O('a9-oce-403', 4, T, 'Les', 'même', 'mêmes', 'dauphins reviennent chaque matin près du port.', 'Après « les », « même » veut dire « pareils » et parle de « dauphins », au pluriel : il prend un s.'),
    O('a9-oce-404', 4, T, 'Il y a des bateaux de', 'tout', 'toutes', 'les tailles dans ce port.', 'Devant « les tailles », nom féminin pluriel, « tout » s\'accorde : des bateaux de toutes les tailles.'),
    O('a9-oce-405', 4, T, 'La plongeuse sort de l\'eau, les joues', 'tout', 'toutes', 'roses.', '« Roses » parle de « les joues », féminin pluriel, et commence par une consonne : « tout » devient « toutes ».'),
    O('a9-oce-406', 4, T, 'Sous la brume, la petite île paraît', 'tout', 'tout', 'endormie.', '« Endormie » est féminin mais commence par une voyelle : « tout », qui veut dire « très », ne change pas.'),
    O('a9-oce-407', 4, T, 'Le capitaine, les mousses et', 'même', 'même', 'le chat du bord regardent les baleines.', '« Même » veut dire « aussi » devant « le chat du bord » : dans ce sens, il ne change pas.'),
    O('a9-oce-408', 4, T, 'Les deux phares de l\'île ont la', 'même', 'même', 'forme, mais pas la même couleur.', '« Même » parle de « la forme », au singulier, et non des deux phares : il ne prend pas de s.'),
    O('a9-oce-409', 4, T, '', 'tout', 'Toutes', 'ces tortues marines portent une petite balise.', 'Devant « ces tortues marines », féminin pluriel, « tout » s\'accorde et devient « toutes ».'),
    O('a9-oce-410', 4, T, 'Mes cousins plongent', 'tout', 'tous', 'avec un masque et un tuba.', '« Tous » remplace « mes cousins », masculin pluriel : il s\'accorde avec eux et s\'écrit « tous ».')
  ]);

  LettresBank.add('acc-10', [
    // Palier 1 : QCM, accord avec le sujet
    R('a10-oce-101', 1, T, 'Les mouettes se sont', 'envoler', 'envolées', 'au-dessus du phare.', 'Verbe en « se » avec « être » : le participe s\'accorde avec le sujet « les mouettes », féminin pluriel.', ['envolé', 'envolés', 'envoler']),
    R('a10-oce-102', 1, T, 'Le gardien du phare s\'est', 'réveiller', 'réveillé', 'avant l\'aube.', 'Le sujet « le gardien du phare » est masculin singulier : le participe reste « réveillé », sans e ni s.', ['réveillée', 'réveillés', 'réveiller']),
    R('a10-oce-103', 1, T, 'La tortue marine s\'est', 'cacher', 'cachée', 'sous un rocher.', 'Le sujet « la tortue marine » est féminin singulier : le participe du verbe « se cacher » prend un e.', ['caché', 'cachées', 'cacher']),
    R('a10-oce-104', 1, T, 'Les enfants se sont', 'baigner', 'baignés', 'dans une crique tranquille.', 'Le sujet « les enfants » est masculin pluriel : le participe du verbe « se baigner » prend un s.', ['baigné', 'baignées', 'baigner']),
    R('a10-oce-105', 1, T, 'Les deux plongeuses se sont', 'préparer', 'préparées', 'pour la sortie en mer.', 'Le sujet « les deux plongeuses » est féminin pluriel : le participe prend -es, préparées.', ['préparé', 'préparés', 'préparer']),
    R('a10-oce-106', 1, T, 'Les dauphins se sont', 'approcher', 'approchés', 'du bateau.', 'Le sujet « les dauphins » est masculin pluriel : le participe du verbe « s\'approcher » prend un s.', ['approché', 'approchées', 'approcher']),
    R('a10-oce-107', 1, T, 'Ma cousine Inès s\'est', 'promener', 'promenée', 'sur la jetée.', 'Le sujet « ma cousine Inès » est féminin singulier : le participe du verbe « se promener » prend un e.', ['promené', 'promenées', 'promener']),
    R('a10-oce-108', 1, T, 'Les vagues se sont', 'calmer', 'calmées', 'en fin de journée.', 'Le sujet « les vagues » est féminin pluriel : le participe du verbe « se calmer » prend -es.', ['calmé', 'calmés', 'calmer']),
    R('a10-oce-109', 1, T, 'Le petit crabe s\'est', 'réfugier', 'réfugié', 'dans un coquillage vide.', 'Le sujet « le petit crabe » est masculin singulier : le participe reste « réfugié », sans e ni s.', ['réfugiée', 'réfugiés', 'réfugier']),
    R('a10-oce-110', 1, T, 'Les phares de la côte se sont', 'allumer', 'allumés', 'à la tombée du jour.', 'Le sujet « les phares de la côte » est masculin pluriel : le participe prend un s, allumés.', ['allumé', 'allumées', 'allumer']),
    // Palier 2 : saisie, accord avec le sujet
    R('a10-oce-201', 2, T, 'Ce matin, la mer s\'est', 'retirer', 'retirée', 'loin de la plage.', 'Le sujet « la mer » est féminin singulier : le participe du verbe « se retirer » prend un e.'),
    R('a10-oce-202', 2, T, 'Les marins se sont', 'reposer', 'reposés', 'sur le pont du bateau.', 'Le sujet « les marins » est masculin pluriel : le participe du verbe « se reposer » prend un s.'),
    R('a10-oce-203', 2, T, 'Les baleines se sont', 'rassembler', 'rassemblées', 'près de la côte.', 'Le sujet « les baleines » est féminin pluriel : le participe du verbe « se rassembler » prend -es.'),
    R('a10-oce-204', 2, T, 'Le voilier s\'est', 'éloigner', 'éloigné', 'lentement du port.', 'Le sujet « le voilier » est masculin singulier : le participe du verbe « s\'éloigner » reste « éloigné ».'),
    R('a10-oce-205', 2, T, 'Ma tante et ma mère se sont', 'amuser', 'amusées', 'dans les vagues.', 'Le sujet « ma tante et ma mère » est féminin pluriel : le participe du verbe « s\'amuser » prend -es.'),
    R('a10-oce-206', 2, T, 'Les pêcheuses se sont', 'lever', 'levées', 'très tôt pour profiter de la marée.', 'Le sujet « les pêcheuses » est féminin pluriel : le participe du verbe « se lever » prend -es.'),
    R('a10-oce-207', 2, T, 'Le jeune phoque s\'est', 'installer', 'installé', 'sur un rocher au soleil.', 'Le sujet « le jeune phoque » est masculin singulier : le participe du verbe « s\'installer » reste « installé ».'),
    R('a10-oce-208', 2, T, 'Les tortues luths se sont', 'régaler', 'régalées', 'de méduses.', 'Le sujet « les tortues luths » est féminin pluriel : le participe du verbe « se régaler » prend -es.'),
    R('a10-oce-209', 2, T, 'Le bateau de pêche s\'est', 'arrêter', 'arrêté', 'devant le phare.', 'Le sujet « le bateau de pêche » est masculin singulier : le participe du verbe « s\'arrêter » reste « arrêté ».'),
    R('a10-oce-210', 2, T, 'Paul et Hugo se sont', 'équiper', 'équipés', 'de palmes et de masques.', 'Le sujet « Paul et Hugo » est masculin pluriel : le participe du verbe « s\'équiper » prend un s.'),
    // Palier 3 : saisie, participes en -is, -it, -u, et sujets plus difficiles
    R('a10-oce-301', 3, T, 'Les sœurs Martin se sont', 'asseoir', 'assises', 'sur les rochers du port.', 'Le sujet « les sœurs Martin » est féminin pluriel : « assis » prend -es, assises.'),
    R('a10-oce-302', 3, T, 'La petite plongeuse s\'est', 'mettre', 'mise', 'à rire en voyant un poisson-clown.', 'Le sujet « la petite plongeuse » est féminin singulier : « mis » prend un e, elle s\'est mise à rire.'),
    R('a10-oce-303', 3, T, 'Les mouettes se sont', 'endormir', 'endormies', 'sur le toit du phare.', 'Le sujet « les mouettes » est féminin pluriel : le participe « endormi » prend -es, endormies.'),
    R('a10-oce-304', 3, T, 'Les filles, vous vous êtes', 'inscrire', 'inscrites', 'au stage de voile ?', 'On parle aux filles : « vous » est féminin pluriel, donc « inscrit » prend -es, vous vous êtes inscrites.'),
    R('a10-oce-305', 3, T, 'Les crabes se sont', 'enfouir', 'enfouis', 'dans le sable mouillé.', 'Le sujet « les crabes » est masculin pluriel : le participe « enfoui » prend un s, enfouis.'),
    R('a10-oce-306', 3, T, 'Mon grand-père et moi, nous nous sommes', 'souvenir', 'souvenus', 'de notre première plongée.', '« Nous », c\'est mon grand-père et moi : dès qu\'il y a un masculin dans le groupe, on accorde au masculin pluriel, souvenus.'),
    R('a10-oce-307', 3, T, 'La lune s\'est', 'refléter', 'reflétée', 'dans l\'eau calme du port.', 'Le sujet « la lune » est féminin singulier : le participe du verbe « se refléter » prend un e.'),
    R('a10-oce-308', 3, T, 'Les navigatrices se sont', 'rendre', 'rendues', 'au phare à pied.', 'Le sujet « les navigatrices » est féminin pluriel : le participe « rendu » prend -es, rendues.'),
    R('a10-oce-309', 3, T, 'Les deux bateaux se sont', 'croiser', 'croisés', 'à l\'entrée du port.', 'Chaque bateau a croisé l\'autre : on accorde avec le sujet « les deux bateaux », masculin pluriel.'),
    R('a10-oce-310', 3, T, 'Les étoiles de mer se sont', 'accrocher', 'accrochées', 'aux rochers pendant la marée.', 'Le sujet « les étoiles de mer » est féminin pluriel : le participe du verbe « s\'accrocher » prend -es.'),
    // Palier 4 : saisie, pièges de la carte
    R('a10-oce-401', 4, T, 'Après la plongée, Lina s\'est', 'rincer', 'rincé', 'les cheveux à l\'eau douce.', 'Elle a rincé quoi ? « Les cheveux », placés après le verbe : le participe ne s\'accorde pas.'),
    R('a10-oce-402', 4, T, 'Les deux capitaines se sont', 'parler', 'parlé', 'par radio.', 'On parle À quelqu\'un : « se » ne répond pas à « quoi ? », donc le participe « parlé » ne s\'accorde pas.'),
    R('a10-oce-403', 4, T, 'Sous l\'eau, les plongeuses se sont', 'sourire', 'souri', 'avec joie.', 'On sourit À quelqu\'un : « se » ne répond pas à « quoi ? », donc « souri » ne s\'accorde pas.'),
    R('a10-oce-404', 4, T, 'Les gardiens des deux phares se sont', 'téléphoner', 'téléphoné', 'pour se souhaiter bonne nuit.', 'On téléphone À quelqu\'un : « se » ne répond pas à « quoi ? », donc « téléphoné » ne s\'accorde pas.'),
    R('a10-oce-405', 4, T, 'Les marées hautes et basses se sont', 'succéder', 'succédé', 'toute la semaine.', 'Une marée succède À une autre : « se » ne répond pas à « quoi ? », donc « succédé » ne s\'accorde pas.'),
    R('a10-oce-406', 4, T, 'Ma sœur s\'est', 'laver', 'lavée', 'sous la douche de la plage.', 'Elle a lavé qui ? Elle-même, et rien ne suit le verbe : on accorde avec « ma sœur », féminin singulier.'),
    R('a10-oce-407', 4, T, 'Les dauphins se sont', 'répondre', 'répondu', 'par des sifflements.', 'On répond À quelqu\'un : « se » ne répond pas à « quoi ? », donc le participe « répondu » ne s\'accorde pas.'),
    R('a10-oce-408', 4, T, 'Elles se sont', 'brosser', 'brossé', 'les dents avant la sortie en bateau.', 'Elles ont brossé quoi ? « Les dents », placées après le verbe : le participe ne s\'accorde pas.'),
    R('a10-oce-409', 4, T, 'Les deux amies se sont', 'écrire', 'écrit', 'chaque semaine pendant la croisière.', 'On écrit À quelqu\'un : « se » ne répond pas à « quoi ? », donc « écrit » ne s\'accorde pas.'),
    R('a10-oce-410', 4, T, 'Les dauphins se sont', 'plaire', 'plu', 'dans cette baie tranquille.', '« Se plaire » vient de « plaire À quelqu\'un » : « se » ne répond pas à « quoi ? », donc « plu » ne s\'accorde jamais.')
  ]);

  LettresBank.add('acc-11', [
    // Palier 1 : QCM, nom + adjectif, nom + nom, adjectif + nom
    M('a11-oce-101', 1, T, 'Les', 'sous-marin', 'sous-marins', 'des scientifiques explorent les grands fonds.', '« Sous » est un petit mot qui ne change pas ; seul « marin » prend la marque du pluriel : des sous-marins.', ['sous-marin', 'sous-marines', 'sou-marins']),
    M('a11-oce-102', 1, T, 'Sur la plage, des', 'cerf-volant', 'cerfs-volants', 'dansent dans le vent.', '« Cerf » est un nom et « volant » un adjectif : les deux prennent un s après « des », des cerfs-volants.', ['cerf-volants', 'cerfs-volant', 'cerf-volant']),
    M('a11-oce-103', 1, T, 'Au-dessus de la mer, on voit deux', 'arc-en-ciel', 'arcs-en-ciel', 'magnifiques.', 'Seul « arc » prend un s : il y a deux arcs mais un seul ciel, donc on écrit deux arcs-en-ciel.', ['arc-en-ciels', 'arcs-en-ciels', 'arc-en-ciel']),
    M('a11-oce-104', 1, T, 'Le cuisinier du bateau achète trois', 'chou-fleur', 'choux-fleurs', 'au marché du port.', '« Chou » et « fleur » sont deux noms : les deux s\'accordent, et chou prend un x, des choux-fleurs.', ['chou-fleurs', 'choux-fleur', 'chous-fleurs']),
    M('a11-oce-105', 1, T, 'Près de l\'île, les', 'haut-fond', 'hauts-fonds', 'sont signalés par des bouées.', 'Ici, « haut » est un adjectif qui décrit le fond : les deux mots prennent un s, des hauts-fonds.', ['haut-fonds', 'hauts-fond', 'haut-fond']),
    M('a11-oce-106', 1, T, 'Les familles organisent des', 'pique-nique', 'pique-niques', 'sur la dune.', '« Pique » vient d\'un verbe et ne change pas ; seul « nique » prend un s : des pique-niques.', ['piques-niques', 'pique-nique', 'piques-nique']),
    M('a11-oce-107', 1, T, 'Ma grand-mère collectionne les', 'timbre-poste', 'timbres-poste', 'qui montrent des phares.', 'Ce sont des timbres pour la poste : seul « timbre » prend un s, et « poste » reste au singulier.', ['timbre-postes', 'timbres-postes', 'timbre-poste']),
    M('a11-oce-108', 1, T, 'Mes deux', 'grand-père', 'grands-pères', 'étaient marins pêcheurs.', '« Grand » est un adjectif et « père » un nom : les deux prennent un s après « mes deux », grands-pères.', ['grand-pères', 'grands-père', 'grand-père']),
    M('a11-oce-109', 1, T, 'Dans la baie, les', 'étoile de mer', 'étoiles de mer', 's\'accrochent aux rochers.', 'Seul le nom « étoile » prend un s : il y a plusieurs étoiles, mais une seule mer.', ['étoiles de mers', 'étoile de mers', 'étoile de mer']),
    M('a11-oce-110', 1, T, 'Ce musée expose des', 'chef-d\'œuvre', 'chefs-d\'œuvre', 'de peintres de marine.', 'Seul « chef » prend un s : chaque chef-d\'œuvre est une seule œuvre, donc « œuvre » reste au singulier.', ['chef-d\'œuvres', 'chefs-d\'œuvres', 'chef-d\'œuvre']),
    // Palier 2 : saisie, nom + nom, nom + adjectif, adjectif + nom
    M('a11-oce-201', 2, T, 'Mes deux', 'belle-sœur', 'belles-sœurs', 'tiennent un club de plongée.', '« Belle » est un adjectif et « sœur » un nom : les deux prennent un s après « mes deux », belles-sœurs.'),
    M('a11-oce-202', 2, T, 'Les', 'coffre-fort', 'coffres-forts', 'des anciens navires gardaient les cartes marines.', '« Coffre » est un nom et « fort » un adjectif : les deux prennent un s après « les », coffres-forts.'),
    M('a11-oce-203', 2, T, 'Autrefois, des', 'bateau-phare', 'bateaux-phares', 'guidaient les navires la nuit.', '« Bateau » et « phare » sont deux noms : les deux s\'accordent, et bateau prend un x, bateaux-phares.'),
    M('a11-oce-204', 2, T, 'On voit les', 'grand-parent', 'grands-parents', 'de Léo sur la jetée.', '« Grand » est un adjectif et « parent » un nom : les deux prennent un s après « les », grands-parents.'),
    M('a11-oce-205', 2, T, 'Les', 'poisson-perroquet', 'poissons-perroquets', 'grignotent le corail du récif.', '« Poisson » et « perroquet » sont deux noms : les deux prennent un s après « les », poissons-perroquets.'),
    M('a11-oce-206', 2, T, 'Le vieux capitaine emmène ses', 'petit-fils', 'petits-fils', 'voir les baleines.', '« Petit » est un adjectif qui prend un s ; « fils » finit déjà par s et ne change pas : petits-fils.'),
    M('a11-oce-207', 2, T, 'Le bateau part vers l\'île toutes les', 'demi-heure', 'demi-heures', 'en été.', 'Devant le nom, « demi » ne change jamais ; seul « heure » prend un s : toutes les demi-heures.'),
    M('a11-oce-208', 2, T, 'Les', 'requin-marteau', 'requins-marteaux', 'nagent en grands groupes près des îles.', '« Requin » et « marteau » sont deux noms : les deux s\'accordent, et marteau prend un x.'),
    M('a11-oce-209', 2, T, 'Dans ce port, les', 'garde-fou', 'garde-fous', 'du quai sont peints en bleu.', '« Garde » vient du verbe garder et ne change pas ; seul « fou » prend un s : des garde-fous.'),
    M('a11-oce-210', 2, T, 'Les', 'coup de vent', 'coups de vent', 'font danser les voiliers dans le port.', 'Seul le nom « coup » prend un s : il y a plusieurs coups, mais on parle toujours du vent.'),
    // Palier 3 : saisie, verbe + nom, mots invariables, graphies de 1990
    M('a11-oce-301', 3, T, 'Les plongeurs rangent leurs', 'porte-monnaie', 'porte-monnaie', 'dans un sac étanche.', '« Porte » est un verbe et ils portent la monnaie : rien ne change. Depuis 1990, « porte-monnaies » est admis.', { variants: ['porte-monnaies'] }),
    M('a11-oce-302', 3, T, 'Nous passons nos', 'après-midi', 'après-midi', 'à chercher des coquillages.', '« Après » est un petit mot qui ne change pas, et « midi » non plus. Depuis 1990, « après-midis » est admis.', { variants: ['après-midis'] }),
    M('a11-oce-303', 3, T, 'Sur le bateau, les', 'garde-manger', 'garde-manger', 'sont remplis de fruits.', '« Garde » est un verbe et « manger » aussi : rien ne change. Depuis 1990, « garde-mangers » est admis.', { variants: ['garde-mangers'] }),
    M('a11-oce-304', 3, T, 'Les', 'haut-parleur', 'haut-parleurs', 'du ferry annoncent l\'arrivée au port.', 'Ici, « haut » veut dire « fort » et ne change pas ; seul le nom « parleur » prend un s.'),
    M('a11-oce-305', 3, T, 'Les marins enfilent leurs', 'coupe-vent', 'coupe-vent', 'avant de hisser les voiles.', 'Ils coupent le vent : « coupe » est un verbe et « vent » reste au singulier. Depuis 1990, « coupe-vents » est admis.', { variants: ['coupe-vents'] }),
    M('a11-oce-306', 3, T, 'Sur le pont, les', 'pare-soleil', 'pare-soleil', 'protègent les passagers.', 'Ils parent le soleil : « pare » est un verbe, et il n\'y a qu\'un soleil. Depuis 1990, « pare-soleils » est admis.', { variants: ['pare-soleils'] }),
    M('a11-oce-307', 3, T, 'Depuis le bateau, on aperçoit les', 'gratte-ciel', 'gratte-ciel', 'de la ville.', 'Ils grattent le ciel : « gratte » est un verbe et il n\'y a qu\'un ciel. Depuis 1990, « gratte-ciels » est admis.', { variants: ['gratte-ciels'] }),
    M('a11-oce-308', 3, T, 'Le sable garde la trace des', 'va-et-vient', 'va-et-vient', 'des vagues.', '« Va » et « vient » sont des verbes, reliés par « et » : aucun ne prend la marque du pluriel.'),
    M('a11-oce-309', 3, T, 'Au large passent deux', 'trois-mâts', 'trois-mâts', 'aux voiles blanches.', 'Un trois-mâts a toujours trois mâts : le mot finit déjà par s et reste le même au pluriel.'),
    M('a11-oce-310', 3, T, 'Les pêcheurs partagent leurs', 'casse-croûte', 'casse-croûte', 'sur le pont.', '« Casse » est un verbe et « croûte » reste au singulier. Depuis 1990, « casse-croûtes » est admis.', { variants: ['casse-croûtes', 'casse-croutes'] }),
    // Palier 4 : saisie, pièges
    M('a11-oce-401', 4, T, 'La baie compte plusieurs', 'presqu\'île', 'presqu\'îles', 'couvertes de pins.', '« Presque » ne change pas ; seul le nom « île » prend un s après « plusieurs » : des presqu\'îles.', { variants: ['presqu\'iles'] }),
    M('a11-oce-402', 4, T, 'Les', 'concombre de mer', 'concombres de mer', 'nettoient le sable du fond.', 'Seul le nom « concombre » prend un s : il y a plusieurs concombres, mais toujours une seule mer.'),
    M('a11-oce-403', 4, T, 'Les vieux', 'loup de mer', 'loups de mer', 'racontent leurs voyages au port.', 'Seul « loup » prend un s après « les vieux » : il y a plusieurs loups de mer, mais toujours une seule mer.'),
    M('a11-oce-404', 4, T, 'Les', 'poisson-papillon', 'poissons-papillons', 'vivent souvent par deux sur le récif.', '« Poisson » et « papillon » sont deux noms : les deux prennent un s après « les », poissons-papillons.'),
    M('a11-oce-405', 4, T, 'Sur la jetée, les', 'porte-voix', 'porte-voix', 'des moniteurs appellent les enfants.', '« Porte » est un verbe qui ne change pas, et « voix » finit déjà par x : le mot reste porte-voix.'),
    M('a11-oce-406', 4, T, 'Les', 'avant-port', 'avant-ports', 'des grandes villes accueillent beaucoup de bateaux.', '« Avant » est un petit mot qui ne change jamais ; seul le nom « port » prend un s : des avant-ports.'),
    M('a11-oce-407', 4, T, 'Pour aller à la mer, nous dormons dans des', 'wagon-lit', 'wagons-lits', 'confortables.', '« Wagon » et « lit » sont deux noms : les deux prennent un s après « des », des wagons-lits.'),
    M('a11-oce-408', 4, T, 'Les', 'œil-de-bœuf', 'œils-de-bœuf', 'du phare laissent entrer la lumière.', 'Ces petites fenêtres rondes font « œils », et non « yeux » ; « de bœuf » reste au singulier.'),
    M('a11-oce-409', 4, T, 'Les marins gardent plusieurs', 'porte-bonheur', 'porte-bonheur', 'à bord.', 'Ils portent le bonheur : « porte » est un verbe et rien ne change. Depuis 1990, « porte-bonheurs » est admis.', { variants: ['porte-bonheurs'] }),
    M('a11-oce-410', 4, T, 'Les', 'nouveau-né', 'nouveau-nés', 'des phoques restent près de leur mère.', 'Ici, « nouveau » veut dire « nouvellement » et ne change pas ; seul « né » prend un s : des nouveau-nés.')
  ]);

  LettresBank.add('acc-12', [
    // Palier 1 : QCM, toutes les cartes
    P('a12-oce-101', 1, T, 'Les', 'récif', 'récifs', 'de corail abritent des milliers de poissons.', 'Après « les », le nom est au pluriel : on ajoute un s à « récif », les récifs de corail.', ['récif', 'récifx', 'récifent']),
    A('a12-oce-102', 1, T, 'Les tortues marines aiment les eaux', 'chaud', 'chaudes', 'des tropiques.', 'L\'adjectif parle de « les eaux », féminin pluriel : on ajoute -es, les eaux chaudes.', ['chaud', 'chaude', 'chauds']),
    V('a12-oce-103', 1, T, 'Chaque soir, les gardiens du phare', 'nettoyer', 'nettoient', 'la grande lampe.', 'Le sujet « les gardiens du phare » est au pluriel : le verbe prend -ent, ils nettoient.', ['nettoie', 'nettoyent', 'nettoyer']),
    E('a12-oce-104', 1, T, 'Cette semaine, les marées hautes sont', 'arriver', 'arrivées', 'plus tôt.', 'Avec « être », le participe s\'accorde avec le sujet « les marées hautes », féminin pluriel : arrivées.', ['arrivé', 'arrivés', 'arriver']),
    H('a12-oce-105', 1, T, 'Les coquillages que Jade a', 'trouver', 'trouvés', 'brillent au soleil.', 'Jade a trouvé quoi ? « Que », mis pour « les coquillages », placé avant : on accorde au masculin pluriel.', ['trouvé', 'trouvées', 'trouver']),
    K('a12-oce-106', 1, T, 'Les plongeurs portent des combinaisons', 'orange', 'orange', 'pour être bien visibles.', '« Orange » est d\'abord le nom d\'un fruit : comme couleur, il ne change pas, des combinaisons orange.', ['oranges', 'orangés', 'orangent']),
    N('a12-oce-107', 1, T, 'Le phare de Cordouan a plus de', '400', 'quatre cents', 'ans.', '« Cent » est multiplié par quatre et finit le nombre : il prend un s, quatre cents.', ['quatre cent', 'quatres cents', 'quatre cens']),
    W('a12-oce-108', 1, T, 'Les baleines à bosse chantent', 'tout', 'tout', 'l\'hiver dans les eaux chaudes.', 'Devant « l\'hiver », nom masculin singulier, « tout » ne prend ni e ni s : tout l\'hiver.', ['toute', 'tous', 'toutes']),
    S('a12-oce-109', 1, T, 'Les deux phoques se sont', 'allonger', 'allongés', 'sur la plage de galets.', 'Verbe en « se » : le participe s\'accorde avec le sujet « les deux phoques », masculin pluriel.', ['allongé', 'allongées', 'allonger']),
    D('a12-oce-110', 1, T, 'Les', 'bateau-pilote', 'bateaux-pilotes', 'guident les grands navires dans le port.', '« Bateau » et « pilote » sont deux noms : les deux s\'accordent, et bateau prend un x.', ['bateau-pilotes', 'bateaux-pilote', 'bateaus-pilotes']),
    // Palier 2 : saisie
    C('a12-oce-201', 2, T, 'Les vagues', 'puissant', 'puissantes', 'de l\'océan sculptent les falaises.', 'Le chef est « les vagues », féminin pluriel : l\'adjectif prend -es, les vagues puissantes.'),
    V('a12-oce-202', 2, T, 'Au printemps, les tortues marines', 'revenir', 'reviennent', 'pondre sur cette plage.', 'Le sujet « les tortues marines » est au pluriel : au présent, « revenir » donne « elles reviennent ».'),
    E('a12-oce-203', 2, T, 'Mes cousines sont', 'venir', 'venues', 'voir les bateaux de la fête du port.', 'Avec « être », le participe s\'accorde avec le sujet « mes cousines », féminin pluriel : venues.'),
    H('a12-oce-204', 2, T, 'Ce matin, les marins ont', 'hisser', 'hissé', 'les grandes voiles du navire.', 'Ils ont hissé quoi ? « Les voiles », placées après « avoir » : le participe ne s\'accorde pas.'),
    N('a12-oce-205', 2, T, 'Ce grand bateau peut accueillir', '280', 'deux cent quatre-vingts', 'passagers.', '« Vingt » est multiplié par quatre et finit le nombre : il prend un s ; « cent », suivi d\'un nombre, n\'en prend pas.'),
    K('a12-oce-206', 2, T, 'Les plongeuses ont des palmes', 'rose', 'roses', 'et des masques noirs.', '« Rose » fait partie des couleurs qui s\'accordent : avec « les palmes », féminin pluriel, il prend un s.'),
    W('a12-oce-207', 2, T, 'Ces deux phares ont les', 'même', 'mêmes', 'rayures rouges et blanches.', '« Même » veut dire « pareilles » et parle de « les rayures », au pluriel : il prend un s.'),
    S('a12-oce-208', 2, T, 'Les deux navigatrices se sont', 'retrouver', 'retrouvées', 'au phare après la course.', 'Le sujet « les deux navigatrices » est féminin pluriel : le participe du verbe « se retrouver » prend -es.'),
    P('a12-oce-209', 2, T, 'Les pêcheurs réparent leurs', 'filet', 'filets', 'sur le quai.', 'Après « leurs », il y a plusieurs filets : le nom est au pluriel et prend un s.'),
    A('a12-oce-210', 2, T, 'La marée laisse sur le sable des algues', 'brillant', 'brillantes', 'et des coquillages.', 'L\'adjectif parle de « des algues », féminin pluriel : on ajoute -es, des algues brillantes.'),
    // Palier 3 : saisie, phrases plus riches
    H('a12-oce-301', 3, T, 'Les dauphins que nous avons', 'voir', 'vus', 'sautaient tout près du bateau.', 'Nous avons vu quoi ? « Que », mis pour « les dauphins », placé avant : on accorde au masculin pluriel, vus.'),
    E('a12-oce-302', 3, T, 'Nous, les filles du club, nous sommes', 'monter', 'montées', 'en haut du phare.', '« Nous », ce sont les filles du club, féminin pluriel : avec « être », le participe prend -es.'),
    K('a12-oce-303', 3, T, 'Le soir, la mer prend des reflets', 'violet', 'violets', 'magnifiques.', '« Violet » est une couleur simple : elle s\'accorde avec « des reflets », masculin pluriel, et prend un s.'),
    N('a12-oce-304', 3, T, 'Cette année, la réserve marine a compté', '3 200', 'trois mille deux cents', 'nids de tortues sur ses plages.', '« Mille » ne change jamais ; « cent » est multiplié par deux et finit le nombre : il prend un s.'),
    W('a12-oce-305', 3, T, 'À côté du paquebot, le petit voilier semble', 'tout', 'tout', 'minuscule.', 'Devant l\'adjectif « minuscule », « tout » veut dire « très » ; avec « le petit voilier », il reste « tout ».'),
    S('a12-oce-306', 3, T, 'Les sœurs Lefèvre se sont', 'apercevoir', 'aperçues', 'qu\'un dauphin suivait leur bateau.', 'Le sujet « les sœurs Lefèvre » est féminin pluriel : « aperçu » prend -es, elles se sont aperçues.'),
    D('a12-oce-307', 3, T, 'Nos', 'arrière-grand-père', 'arrière-grands-pères', 'étaient gardiens de phare.', '« Arrière » ne change jamais ; « grand » et « père » prennent un s : nos arrière-grands-pères.'),
    V('a12-oce-308', 3, T, 'Ta sœur et toi', 'plonger', 'plongez', 'souvent dans cette crique.', '« Ta sœur et toi », c\'est « vous » : au présent, le verbe prend -ez, vous plongez.'),
    C('a12-oce-309', 3, T, 'Le capitaine des deux bateaux', 'surveiller', 'surveille', 'la marée avec attention.', 'Qui surveille ? « Le capitaine », au singulier, et non « les bateaux » : le verbe prend -e, il surveille.'),
    A('a12-oce-310', 3, T, 'Les', 'vieux', 'vieilles', 'cabanes de pêcheurs bordent le port.', 'L\'adjectif placé devant parle de « cabanes », féminin pluriel : « vieux » devient « vieilles ».'),
    // Palier 4 : saisie, pièges mélangés
    H('a12-oce-401', 4, T, 'Les tortues que les biologistes ont', 'observer', 'observées', 'reviennent chaque printemps.', 'Ils ont observé quoi ? « Que », mis pour « les tortues », placé avant : on accorde au féminin pluriel.'),
    S('a12-oce-402', 4, T, 'La capitaine s\'est', 'attacher', 'attaché', 'les cheveux avant de hisser la voile.', 'Elle a attaché quoi ? « Les cheveux », placés après le verbe : le participe ne s\'accorde pas.'),
    K('a12-oce-403', 4, T, 'Les marins portent des cirés', 'jaune vif', 'jaune vif', 'pour qu\'on les voie de loin.', '« Jaune vif » est une couleur faite de deux mots : elle ne change pas, même avec « des cirés ».'),
    N('a12-oce-404', 4, T, 'Ce sous-marin de recherche peut plonger à', '480', 'quatre cent quatre-vingts', 'mètres.', '« Cent », suivi d\'un autre nombre, ne prend pas de s ; « vingt », multiplié et à la fin, en prend un.'),
    E('a12-oce-405', 4, T, 'Les baleines et leurs petits sont', 'partir', 'partis', 'vers le nord.', 'Le sujet mêle un nom féminin et un nom masculin : le participe se met au masculin pluriel, partis.'),
    W('a12-oce-406', 4, T, 'Les deux nageuses sont', 'tout', 'toutes', 'contentes de leur traversée.', '« Contentes » parle de « les nageuses », féminin pluriel, et commence par une consonne : on écrit « toutes ».'),
    D('a12-oce-407', 4, T, 'Les', 'avant-bras', 'avant-bras', 'des rameurs travaillent dur pendant la course.', '« Avant » ne change jamais, et « bras » finit déjà par s : le mot reste « avant-bras » au pluriel.'),
    C('a12-oce-408', 4, T, 'Au sommet de la falaise', 'briller', 'brillent', 'les lumières de deux phares.', 'Le sujet est placé après le verbe : qui brille ? « Les lumières », au pluriel, donc le verbe prend -ent.'),
    V('a12-oce-409', 4, T, 'Les dauphins nous', 'suivre', 'suivent', 'jusqu\'à l\'entrée du port.', '« Nous » n\'est pas le sujet : qui suit ? « Les dauphins », au pluriel, donc le verbe prend -ent.'),
    P('a12-oce-410', 4, T, 'Le poulpe ouvre grand ses', 'œil', 'yeux', 'pour observer la plongeuse.', 'Après « ses », le nom est au pluriel : « œil » change complètement et devient « yeux ».')
  ]);
})();
