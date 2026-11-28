/**
 * Cartes astuces. Une astuce est d'abord un test que l'élève fait lui-même (une manipulation),
 * accompagné de son pourquoi en une ligne et d'un piège.
 *
 * options : les sosies proposés dans les QCM (4 graphies qui se prononcent pareil).
 * pair    : les deux graphies que le test départage, [forme verbale, autre forme].
 * sub     : le mot qui remplace la forme verbale quand le test « marche ».
 * works   : la graphie à écrire quand le remplacement marche (l'autre sinon).
 * others  : comment écarter les deux autres sosies.
 * forms   : (facultatif) les autres sosies qui peuvent aussi être la bonne réponse (« tu as », « ah ! »),
 *           avec leur remplacement éventuel (sub) et leur règle (note), pour le rappel après la réponse.
 * alt     : (facultatif) le mot qui remplace l'autre graphie (« mon » pour son), pour le rappel après chaque réponse.
 */
window.LETTRES_ASTUCES = {
  'a-a': {
    title: 'a / à',
    test: 'Remplace par « avait ».',
    options: ['a', 'à', 'as', 'ah'],
    pair: ['a', 'à'],
    sub: 'avait',
    works: 'a',
    forms: {
      as: { sub: 'avais', note: 'Avec « tu », le verbe avoir s\'écrit « as » : tu as, tu avais.' },
      ah: { note: '« Ah » exprime une émotion (surprise, joie, soulagement) : il est suivi d\'un point d\'exclamation ou d\'une virgule.' }
    },
    why: '« a » est le verbe avoir : on peut donc le mettre à l\'imparfait. « à » est un petit mot invariable qui introduit un lieu, un moment, une manière.',
    others: '« as » ne va qu\'avec tu (tu as) ; « ah ! » exprime une émotion.',
    trap: '« Il a à faire » : les deux à la suite ! Teste chaque mot séparément.'
  },
  'et-est': {
    title: 'et / est',
    test: 'Remplace par « était ».',
    options: ['et', 'est', 'es', 'ai'],
    pair: ['est', 'et'],
    sub: 'était',
    works: 'est',
    alt: 'et puis',
    forms: {
      es: { sub: 'étais', note: 'Avec « tu », le verbe être s\'écrit « es » : tu es, tu étais.' },
      ai: { sub: 'avais', note: 'Avec « je », le verbe avoir s\'écrit « ai » : j\'ai, j\'avais.' }
    },
    why: '« est » est le verbe être : on peut le mettre à l\'imparfait. « et » relie deux mots ou deux idées : on peut le remplacer par « et puis ».',
    others: '« es » ne va qu\'avec tu (tu es) ; « ai » ne va qu\'avec je (j\'ai).',
    trap: '« C\'est » s\'écrit avec est : « C\'était à toi » marche bien.'
  },
  // Terre 2 : son / sont et on / ont n'ont pas 4 vrais sosies. Le QCM du palier 1 mélange les deux paires,
  // puis l'élève écrit le mot lui-même dès le palier 2.
  'son-sont': {
    title: 'son / sont',
    test: 'Remplace par « étaient ».',
    options: ['son', 'sont', 'on', 'ont'],
    pair: ['sont', 'son'],
    sub: 'étaient',
    works: 'sont',
    alt: 'mon',
    why: '« sont » est le verbe être (ils sont) : on peut le mettre à l\'imparfait. « son » veut dire « le sien » : on peut le remplacer par « mon ».',
    others: '« on » et « ont » n\'ont pas le son « s » du début : ils ne vont pas dans cette phrase.',
    trap: '« son ombre », « son amie » : devant un mot féminin qui commence par une voyelle, on écrit aussi « son ». Le test « mon » marche : « mon ombre ».'
  },
  'on-ont': {
    title: 'on / ont',
    test: 'Remplace par « avaient ».',
    options: ['son', 'sont', 'on', 'ont'],
    pair: ['ont', 'on'],
    sub: 'avaient',
    works: 'ont',
    alt: 'il',
    why: '« ont » est le verbe avoir (ils ont) : on peut le mettre à l\'imparfait. « on » désigne quelqu\'un : on peut le remplacer par « il ».',
    others: '« son » et « sont » commencent par le son « s » : ils ne vont pas dans cette phrase.',
    trap: '« Mes amis et moi, on adore… » : même si « on » parle de plusieurs personnes, il s\'écrit sans t. Et « on a » ne prend jamais de t non plus.'
  },
  // Terre 3 : ou / où et ce / se. Même principe que la terre 2 : QCM mélangé au palier 1, puis saisie libre.
  'ou-ou': {
    title: 'ou / où',
    test: 'Remplace par « ou bien ».',
    options: ['ou', 'où', 'ce', 'se'],
    pair: ['ou', 'où'],
    sub: 'ou bien',
    works: 'ou',
    why: '« ou » sans accent propose un choix : on peut dire « ou bien ». « où » avec un accent indique un lieu ou un moment (où vas-tu ? le jour où…).',
    others: '« ce » et « se » ne se prononcent pas comme « ou » : ils ne vont pas dans cette phrase.',
    trap: '« Le jour où il a neigé » : « où » parle aussi d\'un moment, pas seulement d\'un lieu. « ou bien » ne marche pas, donc accent.'
  },
  'ce-se': {
    title: 'ce / se',
    test: 'Remplace par « me » : si ça marche, c\'est « se ».',
    options: ['ou', 'où', 'ce', 'se'],
    pair: ['se', 'ce'],
    sub: 'me',
    works: 'se',
    why: '« se » va avec un verbe : il se lave, ils se parlent (je me lave). « ce » montre une chose : ce livre, ce matin (au pluriel : ces livres).',
    others: '« ou » et « où » ne commencent pas par le son « s » : ils ne vont pas dans cette phrase.',
    trap: '« Ce » devant un nom se met au pluriel en « ces » : « ce chat » → « ces chats ». « se » ne change jamais devant un nom.'
  },
  // Terre 4 : la / l'a / là / las, puis leur / leurs.
  'la-la': {
    title: 'la / l\'a / là',
    test: 'Remplace par « l\'avait ».',
    options: ['la', 'l\'a', 'là', 'las'],
    pair: ['l\'a', 'la'],
    sub: 'l\'avait',
    works: 'l\'a',
    forms: {
      'là': { sub: 'ici', noHyphen: true, note: '« là » indique un lieu : on peut le remplacer par « ici » (là-bas et là-haut gardent aussi l\'accent).' },
      las: { note: '« las » veut dire « fatigué » : il est las, elle est lasse.' }
    },
    why: '« l\'a » est le verbe avoir avec « l\' » devant (il l\'a vu = il l\'avait vu). « la » accompagne un nom (la mer) ou le remplace (je la vois). « là » indique un lieu.',
    others: '« là » se remplace par « ici » ; « las » veut dire fatigué.',
    trap: '« Il la regarde » : pas de verbe avoir, donc « la ». Mais « il l\'a regardé » : on peut dire « il l\'avait regardé ».'
  },
  'leur-leurs': {
    title: 'leur / leurs',
    test: 'Devant un verbe, remplace par « lui » : alors « leur » ne prend jamais de s.',
    options: ['leur', 'leurs'],
    pair: ['leur', 'leurs'],
    sub: 'lui',
    works: 'leur',
    forms: {
      leurs: { note: 'Devant un nom au pluriel (ils ont plusieurs chiens : leurs chiens), on écrit « leurs ».' }
    },
    why: 'Devant un verbe, « leur » veut dire « à eux » : il est invariable (je leur parle = je lui parle). Devant un nom, il s\'accorde : leur maison (une seule), leurs maisons (plusieurs).',
    others: '',
    trap: '« Ils prennent leur sac » : chacun a un seul sac, « leur » reste au singulier. Demande-toi : combien de sacs chacun a-t-il ?'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Chaînes (accords). kind 'form' : l'élève écrit le mot accordé à partir du mot de
  // départ ; chaque question porte sa propre explication (note) et, en QCM, ses propres choix.
  // -------------------------------------------------------------------------------------------
  'pluriel-nom': {
    kind: 'form',
    title: 'Le pluriel des noms',
    test: 'Regarde le petit mot devant le nom : les, des, mes, ces, deux, plusieurs… Alors le nom prend un s, parfois un x.',
    why: 'On n\'entend pas le s du pluriel : c\'est le petit mot devant (le déterminant) qui prévient qu\'il y en a plusieurs.',
    others: 'Les mots en -eau et -eu prennent un x (des bateaux, des jeux). Les mots en -al font -aux (des chevaux), sauf bal, carnaval, chacal, festival, récital et régal.',
    trap: 'Sept mots en -ou prennent un x : « Viens, mon chou, mon bijou, mon joujou, sur mes genoux, et jette des cailloux à ce hibou plein de poux ! » Les autres prennent un s : des trous, des clous.'
  },
  'accord-adj': {
    kind: 'form',
    title: 'L\'accord de l\'adjectif',
    test: 'Demande-toi : de quel nom parle l\'adjectif ? Il prend son genre (masculin, féminin) et son nombre (singulier, pluriel).',
    why: 'L\'adjectif est le compagnon du nom : il s\'habille comme lui. Au féminin, on ajoute souvent un e ; au pluriel, un s.',
    others: 'Certains féminins changent davantage : heureux → heureuse, neuf → neuve, léger → légère, gentil → gentille, bon → bonne.',
    trap: 'Un nom masculin et un nom féminin ensemble : l\'adjectif se met au masculin pluriel (un chat et une chatte noirs).'
  },
  'sujet-verbe': {
    kind: 'form',
    title: 'Le verbe et son sujet',
    test: 'Demande « Qui est-ce qui… ? » devant le verbe pour trouver le sujet, puis remplace-le par il ou ils.',
    why: 'Le verbe s\'accorde avec son sujet. Avec ils ou elles, il prend -ent au présent, même si on ne l\'entend pas : ils chantent.',
    others: 'Avec tu, le verbe prend presque toujours un s : tu chantes, tu finis. Avec je, regarde la terminaison : je chante, je finis.',
    trap: '« Je les regarde » : « les » est devant le verbe, mais ce n\'est pas le sujet. Le sujet, c\'est « je » : pas de -ent.'
  },
  'chaine': {
    kind: 'form',
    title: 'La chaîne d\'accords',
    test: 'Trouve le chef de la chaîne (le nom ou le sujet), puis donne ses marques à tous les mots qui dépendent de lui.',
    why: 'Dans « Les petites souris grises courent », le nom « souris » commande : le déterminant, les adjectifs et le verbe portent tous sa marque du pluriel.',
    others: 'Fais le trajet à voix haute : « les… petites… souris… grises… courent ». À chaque mot, demande : à qui je m\'accorde ?',
    trap: 'Le sujet peut être loin du verbe, ou placé après lui : « Sur la branche chantent deux oiseaux ». Qui est-ce qui chante ? Deux oiseaux.'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Saisons (conjugaison). Un verbe conjugué = un radical (le sens) + une terminaison
  // (le temps et la personne). L'élève écrit la forme à partir de l'infinitif.
  // -------------------------------------------------------------------------------------------
  'conj-present': {
    kind: 'form',
    title: 'Le présent',
    test: 'Coupe le verbe en deux : le radical (chant-) et la terminaison. Verbes en -er : -e, -es, -e, -ons, -ez, -ent.',
    why: 'Le radical porte le sens du verbe, la terminaison dit qui fait l\'action. Avec « finir » et ses cousins : -is, -is, -it, -issons, -issez, -issent.',
    others: 'Les verbes en -cer et -ger gardent le son doux : nous commençons, nous mangeons. Appeler et jeter doublent la consonne : j\'appelle, il jette.',
    trap: 'Beaucoup de verbes en -ir, -re et -oir font -s, -s, -t : je prends, tu prends, il prend ; je peux, tu peux, il peut.'
  },
  'conj-imparfait': {
    kind: 'form',
    title: 'L\'imparfait',
    test: 'Pars de « nous » au présent (nous chant-ons), garde le radical et ajoute : -ais, -ais, -ait, -ions, -iez, -aient.',
    why: 'L\'imparfait raconte ce qui durait ou se répétait dans le passé. Ses terminaisons sont les mêmes pour tous les verbes, sans exception.',
    others: 'Seul « être » change de radical : j\'étais, nous étions. Avec -cer et -ger : il commençait, il mangeait (mais nous commencions, nous mangions).',
    trap: 'Les verbes en -ier et -yer ont deux i ou un y et un i avec nous et vous : nous criions, vous essayiez. On ne l\'entend presque pas !'
  },
  'conj-futur': {
    kind: 'form',
    title: 'Le futur',
    test: 'Prends l\'infinitif en entier et ajoute les terminaisons du verbe avoir : -ai, -as, -a, -ons, -ez, -ont. Je chanter-ai.',
    why: 'C\'est pour cela qu\'on entend toujours un r avant la terminaison : je chanterai, tu finiras, ils prendront (le e final de « prendre » tombe).',
    others: 'Les verbes en -ier, -ouer, -uer gardent leur e muet : il criera, je jouerai, tu continueras.',
    trap: 'Des verbes très courants changent de radical : être → je serai, avoir → j\'aurai, aller → j\'irai, faire → je ferai, venir → je viendrai, voir → je verrai, pouvoir → je pourrai.'
  },
  'e-er': {
    kind: 'form',
    title: 'é, er, ez ou ait ?',
    test: 'Remplace le verbe par « vendre », « vendu » ou « vendait » : vendre → -er, vendu → -é, vendait → -ait.',
    why: 'On entend le même son, mais ce sont trois formes différentes : l\'infinitif (-er), le participe passé (-é) et l\'imparfait (-ait).',
    others: 'Après une préposition (à, de, pour, sans) ou un autre verbe (il va, il faut, il doit), c\'est l\'infinitif : il va chanter. Après avoir ou être : il a chanté.',
    trap: 'Avec « vous », c\'est souvent -ez : vous chantez. Remplace par « vous prenez » pour vérifier.'
  }
};
