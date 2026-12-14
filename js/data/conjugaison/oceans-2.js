/** Thème oceans : phrases des terres 5 à 8 de la route des Saisons (conjugaison). Textes originaux. */
(function () {
  const T = 'oceans';
  const C = LettresBank.form('conj-5', 'passe-compose');
  const D = LettresBank.form('conj-6', 'conditionnel');
  const O = LettresBank.form('conj-7', 'imperatif');
  const S = LettresBank.form('conj-8', 'passe-simple');

  LettresBank.add('conj-5', [
    // Palier 1 : QCM, participes en -é et en -i après avoir
    C('c5-oce-101', 1, T, 'Hier, les dauphins ont', 'sauter', 'sauté', 'par-dessus les vagues du large.', '« Hier » et l\'auxiliaire « ont » forment le passé composé. Verbe en -er : le participe passé finit par -é.', ['sauter', 'sautaient', 'sautez']),
    C('c5-oce-102', 1, T, 'Ce matin, nous avons', 'nettoyer', 'nettoyé', 'la coque du petit bateau.', 'Après l\'auxiliaire « avons », on écrit le participe passé. Remplace par « vendu » : c\'est la forme en -é.', ['nettoyer', 'nettoyions', 'nettoyez']),
    C('c5-oce-103', 1, T, 'Samedi dernier, j\'ai', 'ramasser', 'ramassé', 'vingt coquillages sur la plage.', '« Samedi dernier » et « j\'ai » annoncent le passé composé. Verbe en -er : le participe passé se termine par -é.', ['ramasser', 'ramassais', 'ramassez']),
    C('c5-oce-104', 1, T, 'Hier soir, le gardien du phare a', 'allumer', 'allumé', 'la grande lampe à la tombée du jour.', 'L\'auxiliaire « a » est au présent : il faut le participe passé. On peut dire « a vendu », donc allumé, en -é.', ['allumer', 'allumait', 'allumez']),
    C('c5-oce-105', 1, T, 'L\'été dernier, tu as', 'choisir', 'choisi', 'un masque de plongée tout bleu.', 'Après « tu as », c\'est le participe passé. Au féminin on dit « choisie » : rien ne s\'entend après le i, donc choisi.', ['choisis', 'choisit', 'choisir']),
    C('c5-oce-106', 1, T, 'Pendant les vacances, ma sœur a', 'réussir', 'réussi', 'sa première plongée avec un moniteur.', 'Après l\'auxiliaire « a », le participe passé. Au féminin, « réussie » : on n\'entend rien après le i, donc réussi.', ['réussis', 'réussit', 'réussir']),
    C('c5-oce-107', 1, T, 'Hier, les explorateurs des fonds ont', 'filmer', 'filmé', 'une pieuvre géante près d\'un rocher.', '« Hier » et « ont » forment le passé composé. Pour un verbe en -er, le participe passé finit par -é : filmé.', ['filmer', 'filmaient', 'filmez']),
    C('c5-oce-108', 1, T, 'La semaine dernière, vous avez', 'observer', 'observé', 'les baleines depuis le pont du bateau.', 'Après « vous avez », on écrit le participe passé, pas -ez. Verbe en -er : la terminaison est -é.', ['observer', 'observiez', 'observez']),
    C('c5-oce-109', 1, T, 'Tout à l\'heure, nous avons', 'finir', 'fini', 'notre château de sable avant la marée haute.', 'Après « avons », c\'est le participe passé. Au féminin, « finie » : rien ne s\'entend après le i, donc fini.', ['finis', 'finit', 'finir']),
    C('c5-oce-110', 1, T, 'L\'an dernier, une tortue marine a', 'traverser', 'traversé', 'tout l\'océan Atlantique.', '« L\'an dernier » et l\'auxiliaire « a » forment le passé composé. Verbe en -er : le participe finit par -é.', ['traverser', 'traversait', 'traversez']),

    // Palier 2 : saisie, participes en -i, -is, -it, -u
    C('c5-oce-201', 2, T, 'Hier, au port, nous avons', 'voir', 'vu', 'une maquette du Nautilus.', '« Hier » et « avons » forment le passé composé. Le participe passé de « voir » est vu, en -u.'),
    C('c5-oce-202', 2, T, 'Ce matin, le plongeur a', 'mettre', 'mis', 'sa combinaison et ses palmes.', 'Après l\'auxiliaire « a », le participe passé. Au féminin on dit « mise » : on entend le s, donc mis.'),
    C('c5-oce-203', 2, T, 'Hier soir, grand-mère m\'a', 'lire', 'lu', 'un conte sur les sirènes.', '« Hier soir » et l\'auxiliaire « a » annoncent le passé composé. Le participe passé de « lire » est lu, en -u.'),
    C('c5-oce-204', 2, T, 'Pendant la sortie, la monitrice a', 'dire', 'dit', 'de rester tout près du bateau.', 'Après « a », c\'est le participe passé. Au féminin, « dite » fait entendre le t : on écrit dit.'),
    C('c5-oce-205', 2, T, 'Hier après-midi, les enfants ont', 'bâtir', 'bâti', 'un fort de sable sur la plage.', '« Bâtir » se conjugue comme « finir » : après « ont », le participe passé finit par -i, comme fini.'),
    C('c5-oce-206', 2, T, 'Dimanche dernier, tu as', 'prendre', 'pris', 'le bateau pour aller sur une petite île.', 'Après « tu as », le participe passé. Au féminin on dit « prise » : on entend le s, donc pris.'),
    C('c5-oce-207', 2, T, 'Ce matin, sur le pont, j\'ai', 'boire', 'bu', 'un grand verre de jus d\'orange.', '« Ce matin » et « j\'ai » forment le passé composé. Le participe passé de « boire » est bu, en -u.'),
    C('c5-oce-208', 2, T, 'L\'été dernier, vous avez', 'apprendre', 'appris', 'à plonger avec un tuba.', 'Après « vous avez », le participe passé. Au féminin, « apprise » fait entendre le s : appris, comme pris.'),
    C('c5-oce-209', 2, T, 'Le mois dernier, les baleines ont', 'parcourir', 'parcouru', 'des centaines de kilomètres vers le sud.', '« Le mois dernier » et « ont » forment le passé composé. « Parcourir » fait comme « courir » : parcouru, en -u.'),
    C('c5-oce-210', 2, T, 'Ce matin, le capitaine a', 'conduire', 'conduit', 'les touristes jusqu\'au récif.', 'Après l\'auxiliaire « a », le participe passé. Au féminin, « conduite » fait entendre le t : conduit.'),

    // Palier 3 : saisie, participes en -ert, -int et autres irréguliers
    C('c5-oce-301', 3, T, 'Hier, le plongeur a', 'découvrir', 'découvert', 'une grotte remplie de poissons colorés.', 'Après « a », le participe passé. « Découvrir » fait découvert, en -ert : au féminin, « découverte ».'),
    C('c5-oce-302', 3, T, 'Le week-end dernier, papa a', 'peindre', 'peint', 'la coque de notre bateau en bleu.', '« Le week-end dernier » et « a » forment le passé composé. « Peindre » fait peint, en -int, comme « éteint ».'),
    C('c5-oce-303', 3, T, 'Ce matin, le gardien a', 'ouvrir', 'ouvert', 'la porte du phare aux visiteurs.', 'Après l\'auxiliaire « a », le participe passé. « Ouvrir » fait ouvert, en -ert : au féminin, « ouverte ».'),
    C('c5-oce-304', 3, T, 'En 2012, un explorateur des mers a', 'atteindre', 'atteint', 'le fond d\'une fosse très profonde.', '« En 2012 » et « a » forment le passé composé. « Atteindre » fait atteint, en -int, comme « peint ».'),
    C('c5-oce-305', 3, T, 'Hier soir, nous avons', 'offrir', 'offert', 'un coquillage rare à notre maîtresse.', 'Après « avons », le participe passé. « Offrir » fait offert, en -ert, comme « ouvert ».'),
    C('c5-oce-306', 3, T, 'Pendant la sortie en mer, j\'ai', 'apercevoir', 'aperçu', 'trois dauphins près du bateau.', 'Après « j\'ai », le participe passé : aperçu, en -u. La cédille garde le son [s] devant le u.'),
    C('c5-oce-307', 3, T, 'Ce matin, la marée haute a', 'recouvrir', 'recouvert', 'tous les rochers de la plage.', 'Après l\'auxiliaire « a », le participe passé. « Recouvrir » fait comme « couvrir » : recouvert, en -ert.'),
    C('c5-oce-308', 3, T, 'Hier, les élèves ont', 'écrire', 'écrit', 'un poème sur les récifs de corail.', 'Après « ont », le participe passé. Au féminin, « écrite » fait entendre le t : on écrit écrit.'),
    C('c5-oce-309', 3, T, 'Samedi, à l\'aquarium, tu as', 'pouvoir', 'pu', 'caresser une raie toute douce.', 'Après « tu as », le participe passé. Le participe de « pouvoir » est très court : pu, en -u.'),
    C('c5-oce-310', 3, T, 'Hier, avant la plongée, le moniteur a', 'vouloir', 'voulu', 'vérifier toutes les bouteilles d\'air.', '« Hier » et « a » forment le passé composé. Le participe passé de « vouloir » est voulu, en -u.'),

    // Palier 4 : saisie, auxiliaire être (accord avec le sujet) et pièges
    C('c5-oce-401', 4, T, 'Hier soir, les tortues marines sont', 'revenir', 'revenues', 'pondre sur la plage.', 'Avec « être », le participe s\'accorde avec le sujet : « les tortues » est féminin pluriel, donc -ues.'),
    C('c5-oce-402', 4, T, 'Ce matin, Léa et son petit frère sont', 'partir', 'partis', 'en bateau avec leur oncle.', 'Avec « être », accord avec le sujet. Un nom féminin et un nom masculin ensemble donnent un masculin pluriel : partis.'),
    C('c5-oce-403', 4, T, 'L\'été dernier, mes cousines, avec leur grand chien noir, sont', 'aller', 'allées', 'voir les phares de Bretagne.', 'Avec « être », accord avec le sujet. Ce n\'est pas « chien » : qui est allé ? « mes cousines », féminin pluriel : allées.'),
    C('c5-oce-404', 4, T, 'Après une longue plongée près de l\'épave, la monitrice du club est', 'remonter', 'remontée', 'lentement à la surface.', 'Avec « être », accord avec le sujet. Ce n\'est pas « club » : qui est remonté ? « la monitrice », féminin singulier : remontée.'),
    C('c5-oce-405', 4, T, 'Dimanche, la mère baleine et son baleineau sont', 'arriver', 'arrivés', 'dans la baie au lever du soleil.', 'Avec « être », accord avec le sujet. Un nom féminin et un nom masculin ensemble donnent un masculin pluriel : arrivés.'),
    C('c5-oce-406', 4, T, 'Ce matin, le petit dauphin est', 'venir', 'venu', 'jouer près de notre bateau.', 'Avec « être », le participe s\'accorde avec le sujet. « Le petit dauphin » est masculin singulier : venu, sans -e.'),
    C('c5-oce-407', 4, T, 'Hier, deux exploratrices sont', 'descendre', 'descendues', 'au fond de la mer dans un petit sous-marin.', 'Avec « être », accord avec « deux exploratrices », féminin pluriel : descendu prend -es.'),
    C('c5-oce-408', 4, T, 'Hier soir, notre bateau a', 'rejoindre', 'rejoint', 'le port avant la marée basse.', 'Avec « avoir », pas d\'accord avec le sujet. « Rejoindre » fait rejoint, en -int, comme « peint ».'),
    C('c5-oce-409', 4, T, 'Lou et Inès, vous êtes', 'rentrer', 'rentrées', 'de la plage avec un seau plein de coquillages !', 'Avec « être », accord avec le sujet « vous ». Ici, « vous » désigne Lou et Inès, deux filles : féminin pluriel, rentrées.'),
    C('c5-oce-410', 4, T, 'L\'an dernier, la ville a', 'construire', 'construit', 'un nouveau phare au bout de la jetée.', 'Avec « avoir », pas d\'accord avec le sujet. Au féminin, « construite » fait entendre le t : construit.')
  ]);

  LettresBank.add('conj-6', [
    // Palier 1 : QCM, verbes en -er
    D('c6-oce-101', 1, T, 'Si j\'avais un bateau, je', 'naviguer', 'naviguerais', 'jusqu\'à l\'île de Robinson Crusoé.', '« Si j\'avais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.', ['naviguerai', 'naviguerait', 'navigue']),
    D('c6-oce-102', 1, T, 'Si nous habitions au bord de la mer, nous', 'plonger', 'plongerions', 'avec les tortues marines.', 'Après « si + imparfait » (« si nous habitions »), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['plongerons', 'plongeraient', 'plongeons']),
    D('c6-oce-103', 1, T, 'S\'il vous plaît, monsieur, je', 'vouloir', 'voudrais', 'un billet pour le bateau du phare.', 'Pour demander poliment, on emploie le conditionnel : je voudrais. Avec « je », la terminaison est -rais.', ['voudrai', 'voudrait', 'voudrions']),
    D('c6-oce-104', 1, T, 'À ta place, je', 'prendre', 'prendrais', 'un chapeau pour la promenade en mer.', '« À ta place » imagine ce qu\'on ferait : c\'est le conditionnel. Avec « je », la terminaison est -rais.', ['prendrai', 'prendrait', 'prends']),
    D('c6-oce-105', 1, T, 'Si tu voyais une baleine sauter, tu', 'crier', 'crierais', 'de joie.', '« Si tu voyais » est à l\'imparfait : la suite est au conditionnel. On garde le e de « crier » : tu crierais.', ['crieras', 'crierai', 'crierait']),
    D('c6-oce-106', 1, T, 'Si le vent soufflait plus fort, le voilier', 'avancer', 'avancerait', 'beaucoup plus vite.', 'Après « si le vent soufflait » (imparfait), on met le conditionnel. Avec « le voilier » (il), la fin est -rait.', ['avancera', 'avanceraient', 'avance']),
    D('c6-oce-107', 1, T, 'Si vous étiez des dauphins, vous', 'sauter', 'sauteriez', 'au-dessus des vagues.', '« Si vous étiez » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « vous », la terminaison est -riez.', ['sauterez', 'sauteraient', 'sautez']),
    D('c6-oce-108', 1, T, 'À ta place, j\'', 'emporter', 'emporterais', 'une bouée pour la baignade.', '« À ta place » montre un conseil imaginé : conditionnel. Avec « je », on écrit -rais, avec un s.', ['emporterai', 'emporterait', 'emporte']),
    D('c6-oce-109', 1, T, 'Si elles avaient des palmes, mes sœurs', 'nager', 'nageraient', 'aussi vite que des tortues marines.', '« Si elles avaient » est à l\'imparfait : la suite est au conditionnel. Avec « mes sœurs » (elles), -raient.', ['nageront', 'nagerait', 'nagent']),
    D('c6-oce-110', 1, T, 'Si nous trouvions un coquillage géant, nous le', 'montrer', 'montrerions', 'à toute la classe.', 'Après « si nous trouvions » (imparfait), on met le conditionnel. Avec « nous », la terminaison est -rions.', ['montrerons', 'montrerait', 'montrons']),

    // Palier 2 : saisie, verbes des 2e et 3e groupes
    D('c6-oce-201', 2, T, 'Si j\'étais un explorateur des fonds, je', 'descendre', 'descendrais', 'tout au fond de l\'océan.', '« Si j\'étais » est à l\'imparfait : c\'est imaginé, donc conditionnel. On garde l\'infinitif sans e : descendrais.'),
    D('c6-oce-202', 2, T, 'Si nous partions en mer demain, nous', 'choisir', 'choisirions', 'le plus grand voilier du port.', 'Après « si nous partions » (imparfait), on met le conditionnel : infinitif + -ions, donc choisirions.'),
    D('c6-oce-203', 2, T, 'À ta place, je', 'mettre', 'mettrais', 'de la crème solaire avant la sortie en bateau.', '« À ta place » donne un conseil imaginé : conditionnel. « Mettre » perd son e final : je mettrais.'),
    D('c6-oce-204', 2, T, 'Si un jour tu habitais dans un phare, tu', 'voir', 'verrais', 'passer tous les bateaux.', 'Après « si tu habitais » (imparfait), conditionnel. « Voir » change de radical, comme au futur : tu verrais.'),
    D('c6-oce-205', 2, T, 'Si le capitaine le permettait aujourd\'hui, les enfants', 'conduire', 'conduiraient', 'le bateau quelques minutes.', '« Si le capitaine le permettait » est à l\'imparfait : conditionnel. Avec « les enfants » (ils), -raient.'),
    D('c6-oce-206', 2, T, 'Si vous aviez un sous-marin, vous', 'découvrir', 'découvririez', 'des poissons très étranges.', 'Après « si vous aviez » (imparfait), conditionnel : infinitif « découvrir » + -iez, donc découvririez.'),
    D('c6-oce-207', 2, T, 'Si la mer était plus calme aujourd\'hui, nous', 'sortir', 'sortirions', 'en kayak jusqu\'au récif.', '« Si la mer était » (imparfait) imagine une autre situation : conditionnel. Avec « nous », -rions.'),
    D('c6-oce-208', 2, T, 'Si elle pouvait respirer sous l\'eau, ma cousine', 'dormir', 'dormirait', 'au milieu des coraux.', 'Après « si elle pouvait » (imparfait), on met le conditionnel. Avec « ma cousine » (elle), la fin est -rait.'),
    D('c6-oce-209', 2, T, 'Si les dauphins comprenaient notre langue, ils nous', 'répondre', 'répondraient', 'en sifflant.', '« Si les dauphins comprenaient » est à l\'imparfait : conditionnel. « Répondre » perd son e : ils répondraient.'),
    D('c6-oce-210', 2, T, 'Si je savais nager aussi vite qu\'un poisson, je', 'rejoindre', 'rejoindrais', 'les dauphins au large.', 'Après « si je savais » (imparfait), conditionnel. « Rejoindre » perd son e final : je rejoindrais, en -rais.'),

    // Palier 3 : saisie, conditionnels irréguliers
    D('c6-oce-301', 3, T, 'Si nous avions un sous-marin, nous', 'aller', 'irions', 'explorer les récifs du Pacifique.', '« Si nous avions » appelle le conditionnel. « Aller » change complètement de radical : nous irions.'),
    D('c6-oce-302', 3, T, 'Si tu étais une tortue marine, tu', 'avoir', 'aurais', 'une carapace très solide.', 'Après « si tu étais » (imparfait), on met le conditionnel. « Avoir » a le radical aur- : tu aurais.'),
    D('c6-oce-303', 3, T, 'Si j\'étais une baleine bleue, je', 'être', 'serais', 'le plus grand animal de la planète.', '« Si j\'étais » est à l\'imparfait : conditionnel. « Être » a le radical ser- : je serais, avec un s final.'),
    D('c6-oce-304', 3, T, 'Si le ciel était dégagé ce soir, nous', 'pouvoir', 'pourrions', 'voir la lumière du phare de très loin.', 'Après « si le ciel était » (imparfait), conditionnel. « Pouvoir » prend deux r : nous pourrions.'),
    D('c6-oce-305', 3, T, 'Si vous aviez des palmes, vous', 'faire', 'feriez', 'la course avec les dauphins.', '« Si vous aviez » appelle le conditionnel. « Faire » a le radical fer- : vous feriez, avec -iez.'),
    D('c6-oce-306', 3, T, 'Si ma grand-mère habitait plus près, elle', 'venir', 'viendrait', 'ramasser des coquillages avec nous cet été.', 'Après « si ma grand-mère habitait » (imparfait), conditionnel. « Venir » fait viendr- : elle viendrait.'),
    D('c6-oce-307', 3, T, 'Si je connaissais le code des marins, ce soir même j\'', 'envoyer', 'enverrais', 'des messages lumineux depuis le phare.', '« Si je connaissais » appelle le conditionnel. « Envoyer » a un radical irrégulier, enverr- : j\'enverrais.'),
    D('c6-oce-308', 3, T, 'Si nous voulions voir les baleines demain, nous', 'devoir', 'devrions', 'nous lever très tôt.', 'Après « si nous voulions » (imparfait), conditionnel. « Devoir » a le radical devr- : nous devrions.'),
    D('c6-oce-309', 3, T, 'Si demain les plongeurs trouvaient un poisson inconnu, ils', 'vouloir', 'voudraient', 'lui donner un nom.', '« Si demain les plongeurs trouvaient » (imparfait) appelle le conditionnel. « Vouloir » fait voudr- : ils voudraient.'),
    D('c6-oce-310', 3, T, 'Si les baleines entraient dans le port demain, toute la ville', 'accourir', 'accourrait', 'pour les voir.', 'Après « si + imparfait », conditionnel. Comme « courir », « accourir » prend deux r : elle accourrait.'),

    // Palier 4 : saisie, pièges -rai (futur) ou -rais (conditionnel) avec je
    D('c6-oce-401', 4, T, 'S\'il fait beau demain matin, je', 'chercher', 'chercherai', 'des crabes sous les rochers.', 'Piège : « si » suivi du présent (« s\'il fait ») annonce une action probable : futur. Avec « je », -rai, sans s.'),
    D('c6-oce-402', 4, T, 'Si j\'avais des jumelles, j\'', 'apercevoir', 'apercevrais', 'les baleines au large.', '« Si j\'avais » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », la terminaison est -rais.'),
    D('c6-oce-403', 4, T, 'Demain, c\'est promis, je', 'nettoyer', 'nettoierai', 'le pont du bateau avec toi.', '« Demain, c\'est promis » : l\'action est certaine, donc futur. Le y devient i, et « je » prend -rai, sans s.'),
    D('c6-oce-404', 4, T, 'Petit, je savais déjà qu\'un jour je', 'voir', 'verrais', 'une baleine bleue de mes propres yeux.', 'Après un verbe au passé (« je savais »), l\'avenir vu du passé se met au conditionnel. « Voir » fait verr- : je verrais.'),
    D('c6-oce-405', 4, T, 'Hier, j\'ai promis au gardien que je', 'monter', 'monterais', 'avec lui les marches jusqu\'à la lampe.', 'Piège : après « j\'ai promis » (passé), l\'avenir vu du passé se met au conditionnel. Avec « je », -rais.'),
    D('c6-oce-406', 4, T, 'Si le brouillard se lève avant ce soir, je', 'distinguer', 'distinguerai', 'enfin la côte depuis le pont.', 'Piège : « si » suivi du présent (« se lève ») annonce une action probable : futur. Avec « je », -rai, sans s.'),
    D('c6-oce-407', 4, T, 'L\'été prochain, quand j\'aurai dix ans, j\'', 'apprendre', 'apprendrai', 'à plonger avec une bouteille.', '« Quand j\'aurai dix ans » est au futur : c\'est certain, donc futur. Avec « je », la terminaison est -rai.'),
    D('c6-oce-408', 4, T, 'Si un jour je trouvais une perle dans une huître, je l\'', 'offrir', 'offrirais', 'à ma mère.', '« Si un jour je trouvais » (imparfait) imagine une situation : conditionnel. Avec « je », -rais, avec un s.'),
    D('c6-oce-409', 4, T, 'Demain matin, quand le bateau partira, je', 'saluer', 'saluerai', 'le gardien du phare.', '« Quand le bateau partira » est au futur : c\'est prévu, donc futur. Avec « je », on garde le e : saluerai.'),
    D('c6-oce-410', 4, T, 'Si j\'étais capitaine, je', 'baptiser', 'baptiserais', 'mon bateau « L\'Étoile des mers ».', '« Si j\'étais capitaine » est à l\'imparfait : c\'est imaginé, donc conditionnel. Avec « je », c\'est -rais.')
  ]);

  LettresBank.add('conj-7', [
    // Palier 1 : QCM, verbes en -er aux trois personnes
    O('c7-oce-101', 1, T, '', 'observer', 'Observe', 'bien les dauphins avec tes jumelles, Zoé !', 'On parle à Zoé (« tes jumelles ») : impératif avec « tu ». Les verbes en -er n\'ont pas de s : observe.', ['Observes', 'Observez', 'Observer']),
    O('c7-oce-102', 1, T, '', 'ramasser', 'Ramassez', 'vos seaux et vos pelles, les enfants : la marée monte !', 'On parle aux enfants (« vos seaux ») : impératif avec « vous ». La terminaison est -ez : ramassez.', ['Ramasse', 'Ramassé', 'Ramasser']),
    O('c7-oce-103', 1, T, '', 'nager', 'Nageons', 'avec nos palmes jusqu\'à la bouée jaune !', '« Nos palmes » : on se donne un ordre à nous-mêmes. Impératif avec « nous », terminaison -ons, et on garde le e.', ['Nagions', 'Nager', 'Nageont']),
    O('c7-oce-104', 1, T, 'Pour voir les poissons du récif,', 'ajuster', 'ajuste', 'bien ton masque sur ton visage.', 'C\'est un conseil à une personne (« ton masque ») : impératif avec « tu », sans s pour un verbe en -er.', ['ajustes', 'ajustez', 'ajuster']),
    O('c7-oce-105', 1, T, '', 'respecter', 'Respectez', 'les tortues marines : votre bateau doit rester loin d\'elles.', 'On parle à plusieurs personnes (« votre bateau ») : impératif avec « vous ». La terminaison est -ez.', ['Respecte', 'Respecter', 'Respecté']),
    O('c7-oce-106', 1, T, 'Papa, s\'il te plaît,', 'gonfler', 'gonfle', 'ma bouée avant la baignade.', '« S\'il te plaît » montre qu\'on parle à une seule personne : impératif avec « tu », sans s : gonfle.', ['gonfles', 'gonflez', 'gonfler']),
    O('c7-oce-107', 1, T, '', 'chercher', 'Cherchons', 'des coquillages pour notre collection !', '« Notre collection » : on se parle à soi et aux autres. Impératif avec « nous », la terminaison est -ons.', ['Cherchions', 'Chercher', 'Cherchont']),
    O('c7-oce-108', 1, T, 'Avant de plonger,', 'vérifier', 'vérifiez', 'vos bouteilles d\'air, chers plongeurs.', 'On s\'adresse à plusieurs plongeurs (« vos bouteilles ») : impératif avec « vous », terminaison -ez.', ['vérifie', 'vérifier', 'vérifié']),
    O('c7-oce-109', 1, T, '', 'tirer', 'Tire', 'fort sur ta corde, petit moussaillon !', 'On parle au moussaillon (« ta corde ») : impératif avec « tu ». Verbe en -er, donc pas de s : tire.', ['Tires', 'Tirez', 'Tirer']),
    O('c7-oce-110', 1, T, '', 'admirer', 'Admirons', 'tous les deux le coucher du soleil, ma sœur !', '« Tous les deux » : on parle à sa sœur et à soi-même. Impératif avec « nous », la terminaison est -ons.', ['Admire', 'Admirer', 'Admirions']),

    // Palier 2 : saisie, autres verbes (avec s à la 2e personne) et pièges simples
    O('c7-oce-201', 2, T, '', 'finir', 'Finis', 'ton sandwich, Lina : le bateau part dans cinq minutes !', 'On parle à Lina (« ton sandwich ») : impératif avec « tu ». « Finir » n\'est pas en -er, il garde son s.'),
    O('c7-oce-202', 2, T, '', 'prendre', 'Prenez', 'vos gilets de sauvetage avant de monter à bord, les amis.', 'On parle à plusieurs amis (« vos gilets ») : impératif avec « vous ». « Prendre » fait prenez.'),
    O('c7-oce-203', 2, T, '', 'choisir', 'Choisissons', 'notre coin de plage avant la marée haute.', '« Notre coin » : on se donne un ordre à nous-mêmes. « Choisir » fait comme « finir » : choisissons.'),
    O('c7-oce-204', 2, T, 'Pour admirer le récif,', 'descendre', 'descends', 'doucement le long de la corde, Théo.', 'On parle à Théo : impératif avec « tu ». « Descendre » n\'est pas en -er : il garde le s, descends.'),
    O('c7-oce-205', 2, T, '', 'lire', 'Lis', 'ce panneau sur les baleines avec ton frère, Jade !', 'On parle à Jade (« ton frère ») : impératif avec « tu ». « Lire » n\'est pas en -er : lis, avec un s.'),
    O('c7-oce-206', 2, T, '', 'partir', 'Partons', 'tôt demain : nous verrons les dauphins au lever du soleil !', '« Nous verrons » montre qu\'on parle de nous : impératif avec « nous », terminaison -ons : partons.'),
    O('c7-oce-207', 2, T, '', 'tenir', 'Tiens', 'bien la barre du bateau, ma grande !', 'On parle à une seule personne (« ma grande ») : impératif avec « tu ». « Tenir » fait tiens, avec un s.'),
    O('c7-oce-208', 2, T, '', 'ouvrir', 'Ouvre', 'grand les yeux sous l\'eau avec ton masque, Hugo !', 'Piège : « ouvrir » se conjugue comme un verbe en -er (tu ouvres). À l\'impératif, pas de s : ouvre.'),
    O('c7-oce-209', 2, T, 'Les enfants,', 'suivre', 'suivez', 'le guide jusqu\'en haut du phare.', 'On parle aux enfants : impératif avec « vous ». « Suivre » fait suivez, avec la terminaison -ez.'),
    O('c7-oce-210', 2, T, '', 'dormir', 'Dors', 'bien, moussaillon : demain, nous partons voir les baleines !', 'On parle au moussaillon : impératif avec « tu ». « Dormir » fait dors : le m disparaît et on garde le s.'),

    // Palier 3 : saisie, être, avoir et verbes irréguliers
    O('c7-oce-301', 3, T, '', 'être', 'Sois', 'patient, Noé : les baleines vont bientôt remonter à la surface.', 'On parle à Noé : impératif avec « tu ». « Être » est irrégulier : sois, avec un s, comme « que tu sois ».'),
    O('c7-oce-302', 3, T, '', 'avoir', 'Ayez', 'toujours une gourde d\'eau sur le bateau, les amis.', 'On parle à plusieurs amis : impératif avec « vous ». « Avoir » est irrégulier : ayez, sans i après le y.'),
    O('c7-oce-303', 3, T, '', 'être', 'Soyons', 'très calmes pour ne pas déranger les tortues marines.', '« Calmes » au pluriel et le groupe dont on fait partie : impératif avec « nous ». « Être » fait soyons.'),
    O('c7-oce-304', 3, T, '', 'aller', 'Allez', 'voir le phare, les enfants : la vue est magnifique !', 'On parle aux enfants : impératif avec « vous ». « Aller » est irrégulier, mais avec « vous » c\'est allez.'),
    O('c7-oce-305', 3, T, '', 'faire', 'Faites', 'un grand signe au gardien du phare, les enfants !', 'On parle aux enfants : impératif avec « vous ». Piège : « faire » fait faites, et non « faisez ».'),
    O('c7-oce-306', 3, T, '', 'venir', 'Viens', 'vite voir ce gros crabe sous ton rocher, Lou !', 'On parle à Lou (« ton rocher ») : impératif avec « tu ». « Venir » fait viens, avec un s.'),
    O('c7-oce-307', 3, T, '', 'dire', 'Dites', 'merci au capitaine avant de descendre du bateau, les enfants.', 'On parle aux enfants : impératif avec « vous ». Piège : « dire » fait dites, et non « disez ».'),
    O('c7-oce-308', 3, T, '', 'avoir', 'Aie', 'confiance en toi, Marie : tu nages déjà très bien !', 'On parle à Marie (« en toi ») : impératif avec « tu ». « Avoir » est irrégulier : aie, sans s.'),
    O('c7-oce-309', 3, T, '', 'savoir', 'Sachez', 'que les tortues marines peuvent vivre plus de cinquante ans, chers visiteurs.', 'On parle aux visiteurs : impératif avec « vous ». « Savoir » est irrégulier : sachez, comme « que vous sachiez ».'),
    O('c7-oce-310', 3, T, '', 'mettre', 'Mets', 'ta casquette, Léo : le soleil tape fort sur le pont !', 'On parle à Léo (« ta casquette ») : impératif avec « tu ». « Mettre » fait mets, avec un s.'),

    // Palier 4 : saisie, vas-y, manges-en, négation et verbes rares
    O('c7-oce-401', 4, T, '', 'aller', 'Vas', '-y, Sacha, saute dans l\'eau avec ta bouée !', 'Devant « y », on ajoute un s à « va » pour faire la liaison : vas-y. Sans « y », on écrit « va ».'),
    O('c7-oce-402', 4, T, 'Ces crevettes grillées sont délicieuses :', 'manger', 'manges', '-en encore une, Paul !', 'Devant « en », un verbe en -er prend un s pour la liaison : manges-en. Sans « en », on écrit « mange ».'),
    O('c7-oce-403', 4, T, 'Cette petite crique est superbe :', 'rester', 'restes', '-y encore un peu avec ton frère.', 'Devant « y », un verbe en -er prend un s pour faire la liaison : restes-y. Sans « y », on écrit « reste ».'),
    O('c7-oce-404', 4, T, '', 'offrir', 'Offre', 'ce joli coquillage à ta grand-mère, Ilan.', 'Piège : « offrir » se conjugue comme un verbe en -er (tu offres). À l\'impératif avec « tu », pas de s : offre.'),
    O('c7-oce-405', 4, T, 'Des coquillages ? Il y en a plein :', 'ramasser', 'ramasses', '-en quelques-uns pour ta collection !', 'Devant « en », le verbe en -er prend un s pour la liaison : ramasses-en. Sans « en », on écrit « ramasse ».'),
    O('c7-oce-406', 4, T, '', 'vouloir', 'Veuillez', 'attacher vos gilets avant le départ du bateau.', 'Formule polie avec « vous » (« vos gilets ») : l\'impératif de « vouloir » est veuillez, très irrégulier.'),
    O('c7-oce-407', 4, T, '', 'aller', 'Va', 'y chercher ton seau, Malo : la marée l\'a emporté près des rochers.', 'Piège : ici, « y » va avec « chercher », pas avec « va » : pas de trait d\'union, donc pas de s ajouté : va.'),
    O('c7-oce-408', 4, T, '', 'apprendre', 'Apprenons', 'le nom de chaque coquillage de notre collection.', '« Notre collection » : impératif avec « nous ». « Apprendre » fait comme « prendre » : apprenons, un seul n.'),
    O('c7-oce-409', 4, T, 'Ne', 'toucher', 'touche', 'pas le corail, Romy : il est très fragile.', 'Même avec « ne… pas », l\'impératif garde sa forme. On parle à Romy : avec « tu », verbe en -er sans s.'),
    O('c7-oce-410', 4, T, 'Ne', 'craindre', 'crains', 'rien, Jules : ce petit bernard-l\'ermite ne pince pas.', 'On parle à Jules : impératif avec « tu ». « Craindre » fait crains, comme « peindre » fait peins : -ains, avec un s.')
  ]);

  LettresBank.add('conj-8', [
    // Palier 1 : QCM, verbes en -er
    S('c8-oce-101', 1, T, 'Soudain, un dauphin', 'sauter', 'sauta', 'juste devant notre bateau.', '« Soudain » annonce une action brève : passé simple. Avec « un dauphin » (il), un verbe en -er finit par -a, sans t.', ['sautat', 'sautèrent', 'sautai']),
    S('c8-oce-102', 1, T, 'Tout à coup, les baleines', 'plonger', 'plongèrent', 'vers le fond et disparurent.', '« Tout à coup » et « disparurent » : passé simple. Avec « les baleines » (elles), la terminaison est -èrent.', ['plongea', 'plongerent', 'plongeaient']),
    S('c8-oce-103', 1, T, 'Ce jour-là, le capitaine', 'hisser', 'hissa', 'la grande voile et quitta le port.', '« Ce jour-là » et « quitta » racontent des actions terminées : passé simple. Avec « il », -a, sans t.', ['hissat', 'hissait', 'hissèrent']),
    S('c8-oce-104', 1, T, 'Alors la Petite Fille de la mer', 'regagner', 'regagna', 'l\'eau et nagea vers le poulpe.', '« Alors » et « nagea » montrent une suite d\'actions : passé simple. Avec « la Petite Fille » (elle), -a.', ['regagnat', 'regagnait', 'regagnèrent']),
    S('c8-oce-105', 1, T, 'Soudain, les explorateurs des fonds', 'allumer', 'allumèrent', 'leurs lampes et virent une pieuvre.', '« Soudain » et « virent » : passé simple. Avec « les explorateurs » (ils), la terminaison est -èrent.', ['alluma', 'allumèrant', 'allumaient']),
    S('c8-oce-106', 1, T, 'Ce jour-là, je', 'trouver', 'trouvai', 'un coquillage rose sur la plage et je le rapportai à la maison.', '« Ce jour-là » et « rapportai » : des actions terminées, passé simple. Avec « je », un verbe en -er finit par -ai, sans s.', ['trouvais', 'trouva', 'trouvas']),
    S('c8-oce-107', 1, T, 'Tout à coup, le gardien du phare', 'sonner', 'sonna', 'la cloche pour saluer le bateau.', '« Tout à coup » annonce une action soudaine : passé simple. Avec « le gardien » (il), -a, jamais de t.', ['sonnat', 'sonnait', 'sonnèrent']),
    S('c8-oce-108', 1, T, 'Ce matin-là, nous', 'embarquer', 'embarquâmes', 'sur un vieux voilier et partîmes vers l\'île.', '« Ce matin-là » et « partîmes » : passé simple. Avec « nous », -âmes, avec un accent circonflexe.', ['embarquames', 'embarquions', 'embarquèrent']),
    S('c8-oce-109', 1, T, 'Soudain, la marée', 'monter', 'monta', 'et recouvrit tout le sable.', '« Soudain » et « recouvrit » : actions brèves, passé simple. Avec « la marée » (elle), la terminaison est -a.', ['montat', 'montait', 'montèrent']),
    S('c8-oce-110', 1, T, 'Alors les dauphins', 'entourer', 'entourèrent', 'notre kayak et sifflèrent joyeusement.', '« Alors » et « sifflèrent » : une suite d\'actions au passé simple. Avec « ils », la terminaison est -èrent.', ['entoura', 'entourerent', 'entouraient']),

    // Palier 2 : saisie, verbes en -is, -it, -irent et -urent
    S('c8-oce-201', 2, T, 'Soudain, le dauphin', 'bondir', 'bondit', 'hors de l\'eau et retomba dans une gerbe d\'écume.', '« Soudain » et « retomba » : passé simple. « Bondir » fait comme « finir » : avec « il », -it.'),
    S('c8-oce-202', 2, T, 'Ce jour-là, les marins', 'partir', 'partirent', 'pour un long voyage autour du monde.', '« Ce jour-là » : action terminée, passé simple. « Partir » avec « ils » fait partirent, en -irent.'),
    S('c8-oce-203', 2, T, 'Tout à coup, la baleine', 'ouvrir', 'ouvrit', 'son immense bouche et avala du krill.', '« Tout à coup » et « avala » : passé simple. « Ouvrir » fait ouvrit, en -it, même s\'il ressemble à un verbe en -er.'),
    S('c8-oce-204', 2, T, 'Alors le plongeur', 'prendre', 'prit', 'une photo du poisson-clown et remonta.', '« Alors » et « remonta » : une suite d\'actions au passé simple. « Prendre » avec « il » fait prit.'),
    S('c8-oce-205', 2, T, 'Ce jour-là, les explorateurs', 'descendre', 'descendirent', 'à bord d\'un petit sous-marin jaune.', '« Ce jour-là » : action terminée, passé simple. « Descendre » avec « ils » fait descendirent, en -irent.'),
    S('c8-oce-206', 2, T, 'Soudain, je', 'voir', 'vis', 'une tortue marine glisser sous notre bateau.', '« Soudain » : action brève, passé simple. « Voir » avec « je » fait vis, en -is.'),
    S('c8-oce-207', 2, T, 'Ce soir-là, le gardien', 'écrire', 'écrivit', 'une lettre à sa famille, puis alluma la lampe du phare.', '« Ce soir-là » et « alluma » : passé simple. « Écrire » avec « il » fait écrivit, avec un v.'),
    S('c8-oce-208', 2, T, 'Tout à coup, les enfants', 'entendre', 'entendirent', 'le chant lointain des baleines.', '« Tout à coup » annonce une action soudaine : passé simple. Avec « ils », « entendre » fait entendirent.'),
    S('c8-oce-209', 2, T, 'Alors nous', 'choisir', 'choisîmes', 'le plus beau coquillage de la plage.', '« Alors » annonce une action terminée : passé simple. « Choisir » avec « nous » fait choisîmes, avec un î.'),
    S('c8-oce-210', 2, T, 'Soudain, trois baleines', 'apparaître', 'apparurent', 'à l\'horizon et soufflèrent un grand jet d\'eau.', '« Soudain » et « soufflèrent » : passé simple. « Apparaître » avec « elles » fait apparurent, en -urent.'),

    // Palier 3 : saisie, autres verbes irréguliers
    S('c8-oce-301', 3, T, 'Ce jour-là, le capitaine', 'dire', 'dit', 'aux enfants de regarder vers le phare.', '« Ce jour-là » : action terminée, passé simple. « Dire » avec « il » fait dit, en -it.'),
    S('c8-oce-302', 3, T, 'Alors les plongeurs', 'mettre', 'mirent', 'leurs palmes et sautèrent dans l\'eau.', '« Alors » et « sautèrent » : passé simple. « Mettre » change de radical : ils mirent, en -irent.'),
    S('c8-oce-303', 3, T, 'Ce soir-là, la monitrice', 'lire', 'lut', 'aux enfants une histoire sur les phares de Bretagne.', '« Ce soir-là » : action terminée, passé simple. « Lire » avec « elle » fait lut, en -ut.'),
    S('c8-oce-304', 3, T, 'Grâce à sa boussole, le marin', 'pouvoir', 'put', 'retrouver le port et accosta sans souci.', '« Accosta » est au passé simple, ce verbe aussi. « Pouvoir » avec « il » fait put, en -ut.'),
    S('c8-oce-305', 3, T, 'Ce jour-là, nous', 'courir', 'courûmes', 'sur la plage jusqu\'au phare.', '« Ce jour-là » : action terminée, passé simple. « Courir » avec « nous » fait courûmes, avec un û.'),
    S('c8-oce-306', 3, T, 'Cette nuit-là, des centaines de petites tortues', 'naître', 'naquirent', 'sur la plage et filèrent vers la mer.', '« Cette nuit-là » et « filèrent » : passé simple. « Naître » change de radical : elles naquirent.'),
    S('c8-oce-307', 3, T, 'Ce jour-là, je', 'recevoir', 'reçus', 'une carte postale d\'une exploratrice des fonds.', '« Ce jour-là » : action terminée, passé simple. « Recevoir » avec « je » fait reçus, avec une cédille.'),
    S('c8-oce-308', 3, T, 'Tout à coup, le plongeur', 'apercevoir', 'aperçut', 'un hippocampe accroché à une algue.', '« Tout à coup » : action soudaine, passé simple. « Apercevoir » avec « il » fait aperçut, avec une cédille.'),
    S('c8-oce-309', 3, T, 'Alors les élèves', 'construire', 'construisirent', 'un château de sable et le décorèrent de coquillages.', '« Alors » et « décorèrent » : passé simple. « Construire » avec « ils » fait construisirent.'),
    S('c8-oce-310', 3, T, 'Ce jour-là, les deux sœurs', 'savoir', 'surent', 'enfin plonger et applaudirent de joie.', '« Ce jour-là » et « applaudirent » : passé simple. « Savoir » avec « elles » fait surent, en -urent.'),

    // Palier 4 : saisie, venir, tenir, être, avoir et faire
    S('c8-oce-401', 4, T, 'Soudain, un jeune dauphin', 'venir', 'vint', 'nager tout près de nos kayaks.', '« Soudain » : action brève, passé simple. « Venir » avec « il » fait vint, en -int, sans e.'),
    S('c8-oce-402', 4, T, 'Alors les marins', 'tenir', 'tinrent', 'fermement la barre et franchirent la grande vague.', '« Franchirent » est au passé simple, ce verbe aussi. « Tenir » avec « ils » fait tinrent, comme « vinrent ».'),
    S('c8-oce-403', 4, T, 'En 1960, Jacques Piccard et Don Walsh', 'atteindre', 'atteignirent', 'pour la première fois le fond de la fosse des Mariannes.', '« En 1960 » : un exploit terminé, passé simple. « Atteindre » prend le radical atteign- : ils atteignirent.'),
    S('c8-oce-404', 4, T, 'Tout à coup, il y', 'avoir', 'eut', 'un grand plouf : une baleine venait de sauter !', '« Tout à coup » : action soudaine, passé simple. « Avoir » avec « il » fait eut : il y eut.'),
    S('c8-oce-405', 4, T, 'Alors, du fond de la baie,', 'venir', 'vinrent', 'trois phoques curieux qui entourèrent notre barque.', 'Piège : le sujet est placé après le verbe. Qui vint ? « trois phoques » (ils), pas « la baie » : vinrent.'),
    S('c8-oce-406', 4, T, 'Ce jour-là, ma tante', 'devenir', 'devint', 'capitaine d\'un grand voilier et fit la fête avec son équipage.', '« Ce jour-là » et « fit » : passé simple. « Devenir » fait comme « venir » : elle devint, en -int.'),
    S('c8-oce-407', 4, T, 'Alors nous', 'faire', 'fîmes', 'le tour de l\'île en bateau.', '« Alors » annonce une action terminée : passé simple. « Faire » avec « nous » fait fîmes, avec un î.'),
    S('c8-oce-408', 4, T, 'Ce matin-là, les baleines', 'revenir', 'revinrent', 'dans la baie pour la première fois de l\'année.', '« Ce matin-là » : action terminée, passé simple. « Revenir » fait comme « venir » : elles revinrent.'),
    S('c8-oce-409', 4, T, 'Le vieux marin', 'retenir', 'retint', 'son souffle quand la baleine passa sous la barque.', '« Quand la baleine passa » est au passé simple, ce verbe aussi. « Retenir » fait comme « tenir » : il retint.'),
    S('c8-oce-410', 4, T, 'Ce matin-là, le capitaine et sa fille', 'être', 'furent', 'les premiers à apercevoir les bélugas.', 'Deux sujets reliés par « et » font un pluriel (ils). « Être » au passé simple est très irrégulier : ils furent.')
  ]);
})();
