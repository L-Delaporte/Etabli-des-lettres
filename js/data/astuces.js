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
    others: '« on » et « ont » n\'ont pas le son « s » du début : à l\'oreille, on ne peut pas les confondre avec « son ».',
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
    others: '« son » et « sont » commencent par le son « s » : à l\'oreille, on ne peut pas les confondre avec « on ».',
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
    others: '« ce » et « se » ne se prononcent pas comme « ou » : l\'oreille suffit pour les écarter.',
    trap: '« Le jour où il a neigé » : « où » parle aussi d\'un moment, pas seulement d\'un lieu. « ou bien » ne marche pas, donc accent.'
  },
  'ce-se': {
    title: 'ce / se',
    test: 'Mets la phrase avec « je » : si le mot devient « me » (il se lave → je me lave), c\'est « se ».',
    options: ['ou', 'où', 'ce', 'se'],
    pair: ['se', 'ce'],
    sub: 'me',
    works: 'se',
    why: '« se » va avec un verbe : il se lave, ils se parlent, il se souvient (je me souviens). « ce » montre une chose : ce livre, ce matin (au pluriel : ces livres).',
    others: '« ou » et « où » ne commencent pas par le son « s » : l\'oreille suffit pour les écarter. « ce » s\'écrit aussi devant qui, que, dont et le verbe être : ce que je vois, ce sont mes amis.',
    trap: '« Ce » devant un nom se met au pluriel en « ces » : « ce chat » → « ces chats ». « se », lui, n\'est jamais devant un nom : il accompagne toujours un verbe (il se lève).'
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
    why: '« l\'a » est le verbe avoir avec « l\' » devant (il l\'a vu = il l\'avait vu ; avec tu : tu l\'as vu = tu l\'avais vu). « la » accompagne un nom (la mer) ou le remplace (je la vois). « là » indique un lieu.',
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
      leurs: { note: 'Devant un nom au pluriel, comme « leurs chiens » (ils en ont plusieurs), on écrit « leurs ».' }
    },
    why: 'Devant un verbe, « leur » veut dire « à eux » : il est invariable (je leur parle = je lui parle). Devant un nom, il s\'accorde : leur maison (une seule), leurs maisons (plusieurs).',
    others: '',
    trap: '« Ils prennent leur sac » : chacun a un seul sac, on écrit le plus souvent « leur » au singulier (« leurs sacs » n\'est pas faux). Demande-toi : combien de sacs chacun a-t-il ?'
  },

  // Terres 5 à 11 des Sosies : chaque question porte aussi sa propre explication (note).
  'ces-ses': {
    needsNote: true,
    title: 'ces / ses',
    test: 'Mets le nom au singulier : « ces » devient « ce, cet, cette » ; « ses » devient « son, sa ».',
    options: ['ces', 'ses', 'c\'est', 's\'est'],
    pair: ['ses', 'ces'],
    sub: 'son',
    works: 'ses',
    forms: {
      'c\'est': { sub: 'cela est', note: '« c\'est » veut dire « cela est » : c\'est beau, c\'est mon ami.' },
      's\'est': { note: '« s\'est » vient d\'un verbe comme « se lever » : il s\'est levé (je me suis levé).' }
    },
    why: '« ses » veut dire « les siens » : il montre à qui sont les choses. « ces » montre les choses du doigt : ces arbres-là.',
    others: '« c\'est » = « cela est » ; « s\'est » se met devant un verbe : elle s\'est amusée.',
    trap: '« Il range ses affaires » (les siennes) mais « Regarde ces nuages ! » (ceux-là) : demande-toi « à qui ? ».'
  },
  'cest-sest': {
    needsNote: true,
    title: 'c\'est / s\'est',
    test: 'Remplace par « cela est » : si ça marche, c\'est « c\'est ». Si la phrase devient « je me suis… » avec « je », c\'est « s\'est ».',
    options: ['c\'est', 's\'est', 'sait', 'ses'],
    pair: ['c\'est', 's\'est'],
    sub: 'cela est',
    works: 'c\'est',
    forms: {
      sait: { sub: 'savait', note: '« sait » vient du verbe savoir : il sait = il savait.' },
      ses: { note: '« ses » est devant un nom au pluriel : ses amis (les siens).' }
    },
    why: '« c\'est » présente quelque chose (c\'est un chat). « s\'est » fait partie d\'un verbe en « se » au passé : il s\'est caché.',
    others: '« sait » se remplace par « savait » ; « ses » accompagne un nom au pluriel.',
    trap: '« Elle s\'est souvenue » mais « C\'est un souvenir » : cherche le verbe en « se ».'
  },
  'plus-tot': {
    needsNote: true,
    title: 'plus tôt / plutôt',
    test: 'Remplace par « plus tard » : si la phrase garde un sens (le contraire), écris « plus tôt » en deux mots.',
    options: ['plus tôt', 'plutôt'],
    pair: ['plus tôt', 'plutôt'],
    sub: 'plus tard',
    works: 'plus tôt',
    why: '« plus tôt » parle du temps, c\'est le contraire de « plus tard ». « plutôt » veut dire « de préférence » ou « assez ».',
    others: '',
    trap: '« Il fait plutôt froid » (assez froid) : « il fait plus tard froid » ne veut rien dire. En un mot !'
  },
  'quand-quant': {
    needsNote: true,
    title: 'quand / quant / qu\'en',
    test: 'Remplace par « lorsque » : si ça marche, c\'est « quand ».',
    options: ['quand', 'quant', 'qu\'en'],
    pair: ['quand', 'quant'],
    sub: 'lorsque',
    works: 'quand',
    forms: {
      'qu\'en': { note: '« qu\'en » = « que » + « en » : qu\'en penses-tu ? (que penses-tu de cela ?)' }
    },
    why: '« quand » parle du moment : quand il pleut. « quant » est toujours suivi de « à », « au » ou « aux » : quant à moi.',
    others: '« qu\'en » = « que en » : il ne pense qu\'en anglais.',
    trap: '« Quand » dans une question aussi : quand pars-tu ? Ici, « lorsque » ne marche pas : pense à « à quel moment ? ».'
  },
  'tout-tous': {
    needsNote: true,
    title: 'tout / tous / toute / toutes',
    test: 'Regarde le nom qui suit (ou que le mot remplace) : tout le gâteau, toute la classe, tous les amis, toutes les fleurs.',
    options: ['tout', 'tous', 'toute', 'toutes'],
    pair: ['tous', 'tout'],
    sub: 'chaque',
    works: 'tout',
    forms: {
      toute: { note: 'Devant un nom féminin singulier : toute la nuit, toute la famille.' },
      toutes: { note: 'Devant un nom féminin pluriel : toutes les étoiles, toutes les filles.' }
    },
    why: 'Devant un nom, « tout » s\'accorde comme un adjectif : masculin ou féminin, singulier ou pluriel.',
    others: 'Seul, il peut remplacer un groupe : « Ils sont tous là » (tous les enfants), « Tout va bien ».',
    trap: '« Tous les jours » mais « tout le jour » : regarde « les » ou « le » devant le nom. Devant un adjectif, « tout » veut dire « très » : « ils sont tout contents » (très contents), « ils sont tous contents » (tous les enfants).'
  },
  'quel-quelle': {
    needsNote: true,
    title: 'quel / quelle / qu\'elle',
    test: 'Remplace par « qu\'il » : si ça marche, c\'est « qu\'elle » (que + elle). Au pluriel : « qu\'ils » → « qu\'elles ».',
    options: ['quel', 'quelle', 'quelles', 'qu\'elle'],
    pair: ['qu\'elle', 'quelle'],
    sub: 'qu\'il',
    works: 'qu\'elle',
    forms: {
      quel: { note: '« quel » accompagne un nom masculin singulier : quel temps, quel livre.' },
      quelles: { note: '« quelles » accompagne un nom féminin pluriel : quelles belles fleurs !' }
    },
    why: '« quel » interroge ou s\'exclame sur un nom, et s\'accorde avec lui. « qu\'elle » est « que » suivi de « elle ».',
    others: 'Accorde avec le nom : quel jour, quelle heure, quels amis, quelles couleurs.',
    trap: '« Je crois qu\'elle vient » (qu\'il vient) mais « Quelle surprise ! » (on ne peut pas dire « qu\'il surprise »).'
  },
  'peu-peut': {
    needsNote: true,
    title: 'peu / peut / peux',
    test: 'Remplace par « pouvait » : si ça marche, c\'est « peut ».',
    options: ['peu', 'peut', 'peux'],
    pair: ['peut', 'peu'],
    sub: 'pouvait',
    works: 'peut',
    forms: {
      peux: { sub: 'pouvais', note: 'Avec « je » ou « tu », pouvoir s\'écrit « peux » : je peux, tu peux.' }
    },
    why: '« peut » et « peux » viennent du verbe pouvoir. « peu » veut dire « pas beaucoup » : un peu de sucre.',
    others: '« peux » va avec je et tu ; « peut » avec il, elle, on.',
    trap: '« Peut-être » s\'écrit avec un t : il vient du verbe pouvoir (« cela peut être »).'
  },
  'ni-ny': {
    needsNote: true,
    title: 'ni / n\'y',
    test: 'Enlève le « ne » (et le « pas » s\'il y en a un) : s\'il reste « y » (il n\'y a pas → il y a ; il n\'y va pas → il y va), c\'est « n\'y ». Sinon, c\'est « ni ».',
    options: ['ni', 'n\'y'],
    pair: ['n\'y', 'ni'],
    sub: 'ne… là',
    works: 'n\'y',
    why: '« n\'y » = « ne » + « y » (là, à cela) : je n\'y pense pas. « ni » relie deux choses qu\'on refuse : ni chaud ni froid.',
    others: '',
    trap: '« Il n\'y a ni pain ni lait » : les deux dans la même phrase ! Sans le « ne », il reste « il y a » : c\'est « n\'y ». Les deux « ni » relient le pain et le lait.'
  },
  'sans-sen': {
    needsNote: true,
    title: 'sans / s\'en / sent / cent',
    test: 'Mets la phrase avec « je » : si « s\'en » devient « m\'en » (il s\'en va → je m\'en vais), c\'est « s\'en ».',
    options: ['sans', 's\'en', 'sent', 'cent'],
    pair: ['s\'en', 'sans'],
    sub: 'm\'en',
    works: 's\'en',
    forms: {
      sent: { sub: 'sentait', note: '« sent » vient du verbe sentir : il sent = il sentait.' },
      cent: { note: '« cent » est le nombre 100 : cent pages.' }
    },
    why: '« sans » est le contraire de « avec » : sans sucre. « s\'en » = « se » + « en », devant un verbe : elle s\'en souvient.',
    others: '« sent » se remplace par « sentait » ; « cent » est un nombre. Se prononcent aussi de la même façon : je sens, tu sens, le sang.',
    trap: '« Il s\'en va sans bruit » : les deux dans la même phrase ! Le contraire de « avec » marche seulement pour le second.'
  },
  'dans-den': {
    needsNote: true,
    title: 'dans / d\'en / dent',
    test: 'Si tu peux dire la phrase avec « de cela » ou « de ces choses » (en le plaçant après le verbe), c\'est « d\'en » : avant d\'en manger = avant de manger de cela.',
    options: ['dans', 'd\'en', 'dent'],
    pair: ['d\'en', 'dans'],
    sub: 'de cela',
    works: 'd\'en',
    forms: {
      dent: { note: '« dent » est un nom : une dent de lait, les dents du peigne.' }
    },
    why: '« dans » indique où l\'on est, ou dans combien de temps : dans la boîte, dans une heure. « d\'en » = « de » + « en », devant un verbe.',
    others: '« dent » est un nom : on peut dire « une dent ».',
    trap: '« Il est content d\'en avoir trouvé » : « d\'en » est presque toujours suivi d\'un verbe (sauf dans d\'en haut, d\'en bas, d\'en face).'
  },
  'mes-mais': {
    needsNote: true,
    title: 'mes / mais / met / mets',
    test: 'Remplace par « pourtant » : si ça marche, c\'est « mais ».',
    options: ['mes', 'mais', 'met', 'mets'],
    pair: ['mais', 'mes'],
    sub: 'pourtant',
    works: 'mais',
    forms: {
      mes: { note: '« mes » = les miens : il est devant un nom au pluriel (mes livres → mon livre).' },
      met: { sub: 'mettait', note: '« met » vient du verbe mettre : il met = il mettait.' },
      mets: { sub: 'mettais', note: '« mets » : je mets, tu mets (verbe mettre) ; c\'est aussi un plat, un mets délicieux.' }
    },
    why: '« mais » relie deux idées qui s\'opposent : petit mais rapide. « mes » montre ce qui est à moi.',
    others: '« met » et « mets » viennent du verbe mettre : remplace par « mettait » ou « mettais ».',
    trap: '« Je mets mes bottes, mais j\'oublie mon parapluie » : trois sosies dans une seule phrase !'
  },
  'pres-pret': {
    needsNote: true,
    title: 'près / prêt',
    test: 'Mets au féminin : si tu peux dire « prête », c\'est « prêt » (préparé). Sinon, c\'est « près » (proche).',
    options: ['près', 'prêt', 'prête', 'prêts'],
    pair: ['prêt', 'près'],
    sub: 'prête',
    works: 'prêt',
    forms: {
      'prête': { note: '« prête » est le féminin de « prêt » : elle est prête à partir.' },
      'prêts': { note: '« prêts » est le pluriel de « prêt » : ils sont prêts.' }
    },
    why: '« prêt » veut dire « préparé » et s\'accorde. « près » veut dire « pas loin » et ne change jamais : près de la mer.',
    others: '« prêt » s\'accorde : prêt, prête, prêts, prêtes.',
    trap: '« Je suis prêt à partir » (préparé) mais « J\'habite près de l\'école » (pas loin) : « près de », « prêt à ».'
  },
  'quoique': {
    needsNote: true,
    title: 'quoique / quoi que',
    test: 'Remplace par « bien que » : si ça marche, écris « quoique » en un seul mot.',
    options: ['quoique', 'quoi que'],
    pair: ['quoique', 'quoi que'],
    sub: 'bien que',
    works: 'quoique',
    why: '« quoique » veut dire « bien que » : quoiqu\'il pleuve. « quoi que » veut dire « quelle que soit la chose que » : quoi que tu fasses.',
    others: '',
    trap: '« Quoi que tu dises, je t\'écoute » : on ne peut pas dire « bien que tu dises » avec le même sens. En deux mots !'
  },
  'quelque': {
    needsNote: true,
    title: 'quelque / quel que',
    test: 'Devant le verbe « être » (souvent « soit »), écris en deux mots et accorde « quel » : quel que soit le temps.',
    options: ['quelque', 'quelques', 'quel que', 'quelle que'],
    pair: ['quel que', 'quelque'],
    sub: 'quel que',
    works: 'quel que',
    forms: {
      quelques: { note: '« quelques » devant un nom au pluriel veut dire « un petit nombre » : quelques amis.' },
      'quelle que': { note: 'Devant « soit » et un nom féminin, on accorde : quelle que soit la saison.' }
    },
    why: 'Devant un nom, « quelque » s\'écrit en un mot : quelque temps, quelques fleurs. Devant « soit », en deux mots, accordé avec le nom qui suit.',
    others: '« quelques » au pluriel devant un nom pluriel.',
    trap: '« Quels que soient tes choix » : « quel » s\'accorde avec « choix » (masculin pluriel).'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Chaînes (accords). kind 'form' : l'élève écrit le mot accordé à partir du mot de
  // départ ; chaque question porte sa propre explication (note) et, en QCM, ses propres choix.
  // -------------------------------------------------------------------------------------------
  'pluriel-nom': {
    kind: 'form',
    title: 'Le pluriel des noms',
    test: 'Regarde le petit mot devant le nom : les, des, mes, ces, deux, plusieurs… Alors le nom prend un s, parfois un x. S\'il finit déjà par s, x ou z, il ne change pas : des souris, des prix, des nez.',
    why: 'On n\'entend pas le s du pluriel : c\'est le petit mot devant (le déterminant) qui prévient qu\'il y en a plusieurs.',
    others: 'Les mots en -eau et -eu prennent un x (des bateaux, des jeux), sauf pneu et bleu (des pneus, des bleus). Les mots en -al font -aux (des chevaux), sauf quelques-uns : bal, carnaval, chacal, festival, récital, régal. Quelques mots en -ail font aussi -aux : des travaux, des vitraux.',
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
    why: 'Le verbe s\'accorde avec son sujet. Avec ils ou elles, il prend le plus souvent -ent au présent, même si on ne l\'entend pas : ils chantent (mais ils sont, ils ont, ils font, ils vont).',
    others: 'Avec tu, le verbe prend presque toujours un s : tu chantes, tu finis. Avec je, regarde la terminaison : je chante, je finis.',
    trap: '« Je les regarde » : « les » est devant le verbe, mais ce n\'est pas le sujet. Le sujet, c\'est « je » : pas de -ent.'
  },
  'chaine': {
    kind: 'form',
    title: 'La chaîne d\'accords',
    test: 'Trouve le chef de la chaîne (le nom ou le sujet), puis donne ses marques à tous les mots qui dépendent de lui.',
    why: 'Dans « Les petites souris grises courent », le nom « souris » commande : le déterminant, les adjectifs et le verbe portent tous sa marque du pluriel.',
    others: 'Fais le trajet à voix haute : « les… petites… souris… grises… courent ». À chaque mot, demande : avec qui je m\'accorde ?',
    trap: 'Le sujet peut être loin du verbe, ou placé après lui : « Sur la branche chantent deux oiseaux ». Qui est-ce qui chante ? Deux oiseaux.'
  },

  // Terres 5 à 11 des Chaînes
  'pp-etre': {
    kind: 'form',
    title: 'Le participe passé avec être',
    test: 'Avec « être », le participe passé s\'accorde avec le sujet : demande « qui est-ce qui est… ? ».',
    why: 'Avec être, le participe se comporte comme un adjectif : elle est partie, ils sont partis, elles sont parties.',
    others: 'Pour savoir s\'il finit par -é, -i, -is ou -it, mets-le au féminin : pris → prise, fini → finie, écrit → écrite.',
    trap: '« Nous sommes arrivés » : qui est « nous » ? Un groupe de filles écrit « nous sommes arrivées ».'
  },
  'pp-avoir': {
    kind: 'form',
    title: 'Le participe passé avec avoir',
    test: 'Avec « avoir », pose la question « qui ? » ou « quoi ? » après le verbe. Si la réponse est placée AVANT, le participe s\'accorde avec elle.',
    why: '« J\'ai cueilli des fleurs » : la réponse à « quoi ? » vient après, pas d\'accord. « Les fleurs que j\'ai cueillies » : elle vient avant, on accorde.',
    others: 'Les petits mots « la, l\', les, que » placés devant avoir annoncent souvent un accord : je les ai vues.',
    trap: 'Jamais d\'accord avec le sujet quand on emploie avoir : « elles ont chanté ».'
  },
  'couleurs': {
    kind: 'form',
    title: 'Les adjectifs de couleur',
    test: 'Une couleur simple s\'accorde (des robes vertes). Une couleur qui vient d\'un nom (orange, marron, citron) ou faite de deux mots (bleu clair) ne change pas.',
    why: '« Des robes orange » veut dire « couleur d\'orange » : on ne met pas de s à un fruit qui n\'est pas là.',
    others: 'Rose, mauve, pourpre, écarlate et fauve s\'accordent quand même : des joues roses.',
    trap: '« Des yeux bleu clair » : deux mots, aucun accord. Mais « des yeux bleus et verts » : chaque couleur s\'accorde.'
  },
  'nombres': {
    kind: 'form',
    hyphen1990: true,
    title: 'Les nombres en lettres',
    test: '« Vingt » et « cent » prennent un s quand ils sont multipliés et finissent le nombre : quatre-vingts, trois cents, mais quatre-vingt-deux, trois cent dix.',
    why: 'Mille ne change jamais (deux mille). Million et milliard sont des noms : ils prennent un s (deux millions), et vingt et cent gardent leur s devant eux (deux cents millions). On met des traits d\'union entre les nombres plus petits que cent, sauf autour de « et » : vingt-trois, mais vingt et un.',
    others: 'Depuis 1990, on peut aussi mettre des traits d\'union partout : deux-cent-trois, vingt-et-un. Les deux écritures sont justes.',
    trap: '« Les années quatre-vingt » : ici, « quatre-vingt » veut dire « quatre-vingtième » et ne prend pas de s.'
  },
  'tout-meme': {
    kind: 'form',
    title: 'Tout et même',
    test: 'Devant un nom, « tout » et « même » s\'accordent (toutes les filles, les mêmes jeux). Devant un adjectif, « tout » veut dire « très » et reste « tout »… sauf devant un féminin qui commence par une consonne ou un h aspiré : toute petite, toute honteuse.',
    why: '« Même » s\'accorde quand il veut dire « pareil » : les mêmes livres. Il ne change pas quand il veut dire « aussi » : même les enfants rient.',
    others: '« Tous » se prononce « touss » quand il remplace un nom : ils sont tous venus.',
    trap: '« Elles sont tout émues » (devant une voyelle), mais « elles sont toutes contentes » (devant une consonne).'
  },
  'pronominaux': {
    kind: 'form',
    title: 'Les verbes pronominaux',
    test: 'Verbe en « se » au passé : remplace « être » par « avoir » et pose « qui ? » ou « quoi ? ». Elle s\'est lavée (elle a lavé qui ? elle-même, placé avant) : accord.',
    why: 'La plupart du temps, le participe s\'accorde avec le sujet : ils se sont levés, elles se sont amusées.',
    others: 'Quand une chose suit le verbe, pas d\'accord : elle s\'est lavé les mains (elle a lavé quoi ? les mains, après).',
    trap: '« Ils se sont parlé » : on parle À quelqu\'un, « se » n\'est pas ce qu\'on parle. Pas d\'accord.'
  },
  'mots-composes': {
    kind: 'form',
    title: 'Le pluriel des mots composés',
    test: 'Coupe le mot en deux : seuls les noms et les adjectifs peuvent prendre la marque du pluriel. Un verbe ou un petit mot ne change pas : des tire-bouchons, des après-midi.',
    why: 'Demande-toi ce que veut dire chaque morceau : des choux-fleurs (des choux qui sont des fleurs) ; des porte-monnaie (ils portent la monnaie).',
    others: 'Depuis 1990, dans « verbe + nom » et « petit mot + nom », on peut aussi mettre la marque du pluriel au second mot : des gratte-ciels, des après-midis. Les deux écritures sont justes.',
    trap: '« Des arcs-en-ciel » : seul « arc » prend un s, car il n\'y a qu\'un ciel.'
  },

  // Terres 5 à 11 des Saisons
  'passe-compose': {
    kind: 'form',
    title: 'Le passé composé',
    test: 'Auxiliaire (avoir ou être) au présent + participe passé. Pour trouver la fin du participe, mets-le au féminin : prise → pris, finie → fini, écrite → écrit.',
    why: 'Verbes en -er : -é (chanté). Verbes comme finir : -i (fini). Beaucoup d\'autres : -is, -it, -u (pris, dit, vu).',
    others: 'Une quinzaine de verbes (aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, rester, tomber, devenir, retourner…) et les verbes pronominaux (en « se ») prennent être. Courir, marcher, sauter prennent avoir : j\'ai couru.',
    trap: '« Il a mis » (mise) mais « il a fini » (finie) : le féminin fait entendre la dernière lettre.'
  },
  'conditionnel': {
    kind: 'form',
    title: 'Le conditionnel',
    test: 'Radical du futur + terminaisons de l\'imparfait : je chanterais, tu finirais, ils prendraient, je serais, j\'irais. Avec « si + imparfait », l\'autre verbe se met au conditionnel : si j\'avais le temps, je viendrais.',
    why: 'Le conditionnel dit ce qui arriverait si une condition était remplie : si j\'avais des ailes, je volerais.',
    others: 'Avec « je », futur et conditionnel se ressemblent : je chanterai (demain, c\'est sûr), je chanterais (si je pouvais). Remplace « je » par « nous » : nous chanterons, nous chanterions.',
    trap: 'Le « si » qui pose une condition n\'est pas suivi du conditionnel : « si j\'avais » (et non « si j\'aurais »).'
  },
  'imperatif': {
    kind: 'form',
    title: 'L\'impératif',
    test: 'Trois personnes seulement, sans sujet : chante, chantons, chantez. Les verbes en -er n\'ont pas de s à la 2e personne du singulier : range ta chambre.',
    why: 'L\'impératif donne un ordre ou un conseil. On reprend le présent sans le sujet, mais « tu ranges » devient « range ».',
    others: 'La plupart des autres verbes gardent leur s : finis, prends, viens. Mais ouvrir, offrir, cueillir font comme les verbes en -er (ouvre, offre, cueille), et on dit aussi va, sache. Être et avoir sont irréguliers : sois, soyons, soyez ; aie, ayons, ayez.',
    trap: 'Devant « en » et « y », on rajoute un s pour faire la liaison : vas-y, manges-en.'
  },
  'passe-simple': {
    kind: 'form',
    title: 'Le passé simple',
    test: 'Verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent (il chanta, ils chantèrent). Les autres : -is, -it, -irent ou -us, -ut, -urent (il finit, il prit, il voulut).',
    why: 'Le passé simple raconte les actions qui font avancer le récit, vues comme terminées, qu\'elles soient courtes ou longues : soudain, le loup sortit du bois.',
    others: 'Venir et tenir font -ins : il vint, ils vinrent. Être : il fut ; avoir : il eut.',
    trap: 'Avec « il », un verbe en -er ne prend jamais de t au passé simple : il chanta (et non il chantat).'
  },
  'plus-que-parfait': {
    kind: 'form',
    title: 'Le plus-que-parfait',
    test: 'Auxiliaire à l\'imparfait (j\'avais, j\'étais) + participe passé : j\'avais fini, elle était partie.',
    why: 'Il raconte une action passée qui a eu lieu AVANT une autre action passée : quand je suis arrivé, le train était parti.',
    others: 'Choisis l\'auxiliaire comme au passé composé : être avec une quinzaine de verbes (aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, rester, tomber, retourner…) et avec les verbes pronominaux ; avoir pour les autres, même courir, marcher, sauter (j\'avais couru).',
    trap: 'Avec être, le participe s\'accorde : elles étaient arrivées.'
  },
  'subjonctif': {
    kind: 'form',
    title: 'Le subjonctif présent',
    test: 'Après « il faut que », « je veux que », « pour que » : que je chante, que tu finisses, qu\'il prenne, que nous chantions.',
    why: 'Le subjonctif exprime un souhait, une obligation ou un but. Terminaisons : -e, -es, -e, -ions, -iez, -ent.',
    others: 'Les plus courants sont irréguliers : que je sois, que j\'aie, que j\'aille, que je fasse, que je puisse, que je sache.',
    trap: 'Après « il faut que », pas d\'indicatif : « il faut que tu viennes » (et non « que tu viens »).'
  },
  'participes': {
    kind: 'form',
    title: 'Le participe présent et l\'adjectif en -ant',
    test: 'Avec « en » (c\'est alors un gérondif) ou suivi d\'un complément, la forme en -ant est un verbe : elle ne change jamais (en chantant, des enfants riant aux éclats).',
    why: 'Le participe présent montre une action. Quand le mot décrit seulement une qualité, c\'est un adjectif qui s\'accorde : des histoires passionnantes.',
    others: 'Certains adjectifs changent d\'orthographe : fatiguant (participe) / fatigant (adjectif), précédant / précédent.',
    trap: '« Des chiens obéissant à leur maître » (ils obéissent) mais « des chiens obéissants » (une qualité).'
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
    trap: 'Beaucoup de verbes en -ir, -re et -oir font -s, -s, -t : je pars, tu pars, il part ; je lis, il lit ; je vois, il voit. Attention : la plupart des verbes en -dre gardent leur d (je prends, il prend), et pouvoir, vouloir font -x, -x, -t (je peux, tu veux, il peut).'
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
    test: 'Pour la plupart des verbes, prends l\'infinitif et ajoute les terminaisons du verbe avoir : -ai, -as, -a, -ons, -ez, -ont. Je chanter-ai.',
    why: 'C\'est pour cela qu\'on entend toujours un r avant la terminaison : je chanterai, tu finiras, ils prendront (le e final de « prendre » tombe).',
    others: 'Les verbes en -ier, -ouer, -uer gardent leur e muet : il criera, je jouerai, tu continueras. D\'autres verbes en -er changent un peu : appeler → j\'appellerai, jeter → je jetterai, acheter → j\'achèterai, nettoyer → je nettoierai.',
    trap: 'Des verbes très courants changent de radical : être → je serai, avoir → j\'aurai, aller → j\'irai, faire → je ferai, venir → je viendrai, voir → je verrai, pouvoir → je pourrai, courir → je courrai, envoyer → j\'enverrai.'
  },
  'e-er': {
    kind: 'form',
    title: 'é, er, ez ou ait ?',
    test: 'Remplace le verbe par « vendre », « vendu » ou « vendait » : vendre → -er, vendu → -é, vendait → -ait.',
    why: 'On entend le même son, mais ce sont trois formes différentes : l\'infinitif (-er), le participe passé (-é) et l\'imparfait (-ait).',
    others: 'Après une préposition (à, de, pour, sans) ou un autre verbe (il va, il faut, il doit), c\'est l\'infinitif : il va chanter. Après avoir ou être : il a chanté.',
    trap: 'Avec « vous », c\'est souvent -ez : vous chantez. Remplace par « vous prenez » pour vérifier.'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Lettres Muettes (orthographe d'usage). kind 'form' : l'élève écrit le mot entier
  // à partir du mot à trou (cha… pour chat).
  // -------------------------------------------------------------------------------------------
  'us-muette': {
    kind: 'form',
    title: 'La lettre muette finale',
    test: 'Cherche un mot de la même famille : la lettre muette s\'y fait entendre. Chat → chaton, lait → laitier, dent → dentiste, grand → grande.',
    why: 'La lettre muette ne se prononce pas à la fin du mot, mais elle se réveille dans les mots de sa famille.',
    others: 'Le féminin aide aussi : petit → petite, gris → grise, blanc → blanche.',
    trap: 'Le test peut tromper : « favori » fait « favorite » au féminin, mais s\'écrit sans t. En cas de doute, ouvre le dictionnaire.'
  },
  'us-double': {
    kind: 'form',
    title: 'Les consonnes doubles',
    test: 'Au début du mot, ap-, ac-, ef-, of- doublent souvent la consonne : apporter, accrocher, effacer, offrir. Pour la fin, retiens les féminins en -elle, -ette, -enne, -onne : belle, cadette, ancienne, bonne (mais complète, secrète, inquiète).',
    why: 'Le plus souvent, la consonne double ne change pas le son de la consonne (sauf ss : rose / brosse), mais celui de la voyelle d\'avant : on entend « è » dans « belle » et « nette ».',
    others: 'Il y a des exceptions à connaître : apercevoir, apaiser, acacia et académie n\'ont qu\'une consonne.',
    trap: 'Les mots d\'une même famille ne doublent pas toujours la consonne : « honneur » mais « honorer », « sonner » mais « sonore ».'
  },
  'us-accent': {
    kind: 'form',
    title: 'é, è, ê',
    test: 'Coupe le mot en syllabes. Un e qui finit la syllabe et se prononce « é » prend un accent aigu : é-té. Devant une syllabe avec un e muet, c\'est souvent è : pè-re, ri-viè-re.',
    why: 'L\'accent circonflexe remplace souvent un ancien s, qu\'on retrouve dans la famille : forêt → forestier, fête → festin, hôpital → hospitalier.',
    others: 'Pas d\'accent sur un e suivi d\'une consonne double (belle, terre) ou d\'une consonne qui finit la syllabe (ver-te, mer, sec). Mais mè-tre, é-crire : là, le e finit la syllabe et prend un accent.',
    trap: 'Un accent peut changer le mot : « sur » et « sûr », « du » et « dû », « a » et « à ».'
  },
  'us-m-mbp': {
    kind: 'form',
    title: 'm devant m, b, p',
    test: 'Regarde la lettre qui suit : devant m, b ou p, on écrit m au lieu de n. Une jambe, une pompe, emmener, impossible.',
    why: 'Pour dire m, b et p, les lèvres se ferment : le m, qui se prononce lui aussi lèvres fermées, va avec eux.',
    others: 'Devant les autres consonnes, on écrit n : un ange, une montagne, un enfant. À la fin d\'un mot, on trouve n ou m : un lapin, mais un parfum, la faim.',
    trap: 'Quelques exceptions gardent leur n : bonbon, bonbonne, néanmoins et embonpoint.'
  },
  'us-s-ss': {
    kind: 'form',
    title: 's, ss, c, ç',
    test: 'Entre deux voyelles, un seul s chante « z » : une rose. Pour entendre « s », double-le : une brosse, un poisson. (Quelques mots formés de deux mots font exception : un parasol, un tournesol.)',
    why: 'Le c fait « s » devant e, i, y (une cerise, un cygne). Devant a, o, u, il lui faut une cédille pour garder ce son : un garçon, un reçu.',
    others: 'Au début d\'un mot ou après une consonne, un seul s suffit pour faire « s » : un sac, une danse.',
    trap: 'poison / poisson, désert / dessert : une lettre de plus et le mot change de sens. Lis à voix haute pour vérifier.'
  },
  'us-g-gu': {
    kind: 'form',
    title: 'g, ge, gu',
    test: 'Devant a, o, u, le g est dur : un gâteau. Devant e, i, y, il devient doux comme un j : la girafe. Pour garder un g dur devant e ou i, ajoute un u : une guitare, une bague.',
    why: 'Pour garder un g doux devant a ou o, on glisse un e : un pigeon, nous mangeons, il nageait.',
    others: 'Le son « j » s\'écrit aussi avec la lettre j : un jardin, un jeu, du jus.',
    trap: 'Dans « une bague », on n\'entend pas le u, mais il est indispensable : sans lui, on lirait « baje ».'
  },
  'us-savants': {
    kind: 'form',
    title: 'Les mots savants : h, ph, th, y, ch',
    test: 'Pense à un mot de la famille : les lettres savantes s\'y retrouvent toujours. Pharmacie → pharmacien, théâtre → théâtral, rythme → rythmique.',
    why: 'Dans les mots savants, ces lettres viennent souvent du grec ancien : ph se prononce « f », th « t », y « i », et ch parfois « k ».',
    others: 'Le h du début ne se prononce pas : l\'heure, l\'hiver. Mais le h « aspiré » empêche la liaison : les héros.',
    trap: '« ch » se prononce « k » dans certains mots savants (une chorale, un orchestre, une chrysalide), mais pas dans la chimie, ni dans chocolat ou chameau.'
  },
  'us-tion': {
    kind: 'form',
    title: '-tion, -ssion, -sion',
    test: 'Cherche le verbe de la même famille : s\'il contient un t, c\'est souvent -tion (inventer → invention, adopter → adoption). Avec les verbes en -mettre, c\'est -ssion (permettre → permission).',
    why: '-tion est la fin la plus fréquente : la récréation, une addition, la natation. Le t s\'y prononce « s », sauf après un s : une question.',
    others: 'Quand on entend « zion », c\'est -sion avec un seul s : une décision, la télévision. Après l ou r, on trouve aussi -sion : une version, une excursion. Et quelques mots finissent par -xion : la réflexion.',
    trap: 'Quelques noms très courants sont en -ssion : la passion, une impression, la discussion. Retiens-les.'
  },
  'us-o-au-eau': {
    kind: 'form',
    title: 'o, au, eau',
    test: 'Cherche un mot de la famille : si tu y entends « al », écris au (chaud → chaleur) ; si tu y entends « el », écris eau (chapeau → chapelier, nouveau → nouvelle). Si rien n\'aide, souviens-toi que -eau finit très souvent les noms masculins : un bateau, un oiseau.',
    why: 'Au milieu d\'un mot, on trouve surtout o (une tomate, une pomme) ou au (une sauce, une épaule). -eau est presque toujours à la fin.',
    others: 'Les mots en -eau font leur pluriel en x : des bateaux. Ceux en -au aussi (des tuyaux), sauf landau et sarrau.',
    trap: 'Un nom féminin ne finit jamais en -eau, sauf « l\'eau » et « la peau ».'
  },
  'us-ail-eil': {
    kind: 'form',
    title: '-ail ou -aille, -eil ou -eille',
    test: 'Regarde le petit mot devant le nom : avec « un », la fin est courte : un travail, un réveil, un fauteuil. Avec « une », la fin est longue : une paille, une abeille, une feuille, une grenouille.',
    why: 'La plupart des noms féminins de cette famille s\'écrivent avec la fin longue, terminée par un e muet ; les masculins gardent la fin courte.',
    others: 'Pour les verbes, c\'est toujours la forme longue : je travaille, il se réveille, tu fouilles.',
    trap: 'Quelques noms masculins ont la fin longue : un portefeuille, un millefeuille. Et après c ou g, on écrit -ueil : l\'accueil, l\'orgueil.'
  },
  'us-invariables': {
    kind: 'form',
    title: 'Les mots invariables',
    test: 'Ces mots ne changent jamais : apprends-les par petites listes, en les rangeant par lettre finale. Avec s : toujours, depuis, jamais. Avec t : souvent, pendant, maintenant. Avec p : beaucoup, trop.',
    why: 'Ils ne s\'accordent pas, donc aucun test d\'accord ne peut aider : il faut les retenir par cœur.',
    others: 'D\'autres mots à connaître : longtemps, parmi, ensuite, aujourd\'hui, malgré, hier, demain.',
    trap: '« Parmi » n\'a jamais de s, alors que « jamais » et « toujours » en ont un. Et « aujourd\'hui » garde son apostrophe.'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Racines (vocabulaire). kind 'choice' : une question et ses choix.
  // -------------------------------------------------------------------------------------------
  'voc-familles': {
    kind: 'choice',
    title: 'Les familles de mots',
    test: 'Cherche le radical, le morceau commun : terre → terrain, terrestre, enterrer. Puis vérifie le sens : les mots d\'une famille parlent tous de la même chose.',
    why: 'Les mots d\'une même famille partagent un radical ET un sens : terrain, terrestre et enterrer parlent tous du sol.',
    others: 'Le radical peut changer un peu : mer → marin, pied → piéton, main → manuel.',
    trap: '« Terrible » ressemble à « terre », mais il ne parle pas du sol : c\'est un intrus.'
  },
  'voc-prefixes': {
    kind: 'choice',
    title: 'Les préfixes',
    test: 'Cache le début du mot : s\'il reste un mot qui existe ET que son sens se retrouve, tu as trouvé un préfixe. Défaire → faire, revoir → voir, impoli → poli. Mais un « repas » n\'est pas un « pas » refait : pas de préfixe.',
    why: 'Le préfixe change le sens du mot : dé-, in-, mal- disent souvent le contraire ; re- veut dire « encore ».',
    others: 'pré- veut dire « avant » (la préhistoire), sur- « au-dessus » ou « trop » (surcharger), sous- « en dessous » (un sous-marin).',
    trap: 'Devant m, b, p, in- devient im- (impossible) ; devant l, il- (illisible) ; devant r, ir- (irréel).'
  },
  'voc-suffixes': {
    kind: 'choice',
    title: 'Les suffixes',
    test: 'Regarde la fin du mot : -ier, -eur, -iste désignent celui qui fait (jardinier, nageur, fleuriste) ; -ette veut dire « petit » (une fillette).',
    why: 'Le suffixe s\'accroche au radical pour fabriquer un nouveau mot : jardin → jardinier, lent → lentement.',
    others: '-ment fabrique des adverbes (doucement), -able des adjectifs (lavable : qu\'on peut laver), -age des noms d\'action (le lavage).',
    trap: 'Un même suffixe peut avoir deux sens : -ier désigne un métier (un pâtissier), mais aussi un arbre (un pommier, un cerisier).'
  },
  'voc-synonymes': {
    kind: 'choice',
    title: 'Les synonymes',
    test: 'Mets le synonyme à la place du mot et relis la phrase : si le sens reste le même et que la phrase sonne juste, c\'est gagné.',
    why: 'Les synonymes ont un sens proche : ils évitent les répétitions et rendent un texte plus précis.',
    others: 'Garde la même nature : un adjectif se remplace par un adjectif (rapide → vif), un verbe par un verbe (courir → filer).',
    trap: 'Le synonyme dépend de la phrase : « une voiture rapide » va vite, mais « un repas rapide » est vite fini.'
  },
  'voc-contraires': {
    kind: 'choice',
    title: 'Les contraires',
    test: 'Mets le mot, puis son contraire, à la même place dans la phrase : « Il est généreux » / « Il est avare ». Si les deux phrases disent l\'opposé, c\'est le bon.',
    why: 'Le contraire (on dit aussi l\'antonyme) dit l\'opposé. On le forme parfois avec un préfixe (heureux → malheureux), parfois avec un autre mot (grand → petit).',
    others: 'Garde la même nature : le contraire d\'un verbe est un verbe (monter → descendre), celui d\'un nom est un nom (la joie → la tristesse).',
    trap: 'Le contraire dépend du sens : pour un sac, le contraire de « léger » est « lourd » ; pour une faute, c\'est « grave ».'
  },
  'voc-propre-figure': {
    kind: 'choice',
    title: 'Sens propre, sens figuré',
    test: 'Demande-toi : est-ce que c\'est vrai pour de bon ? « Un cœur de pierre » : le cœur n\'est pas vraiment en pierre, c\'est une image. Sens figuré !',
    why: 'Le sens propre est le premier sens, le sens concret. Le sens figuré est une image qui en garde une idée : la pierre est dure, ce cœur aussi.',
    others: 'Dans « Il a ramassé une pierre », le mot est au sens propre : on peut la toucher.',
    trap: 'Le même mot change de sens selon la phrase : « une tempête en mer » (propre), « une tempête d\'applaudissements » (figuré).'
  },
  'voc-polysemie': {
    kind: 'choice',
    title: 'Les mots à plusieurs sens',
    test: 'Regarde les mots qui l\'entourent : « le chat chasse la souris » ou « je clique avec la souris ». Les voisins du mot donnent le sens.',
    why: 'Beaucoup de mots ont plusieurs sens. Le dictionnaire les numérote : 1, 2, 3…',
    others: 'Pour vérifier, remplace le mot par une explication : « le petit rongeur » ou « l\'appareil qu\'on fait glisser ». Une seule colle à la phrase.',
    trap: 'Ne pars pas du premier sens qui te vient : « la glace » peut être un miroir, de l\'eau gelée ou un dessert.'
  },
  'voc-grec': {
    kind: 'choice',
    title: 'Les racines grecques',
    test: 'Cherche d\'autres mots qui ont le même morceau : géographie, géologie, géomètre → « géo » veut dire la Terre.',
    why: 'Beaucoup de mots savants sont construits avec du grec ancien : graphie (écrire), logie (l\'étude), phone (le son), bio (la vie), chrono (le temps).',
    others: 'Tu en connais déjà : un téléphone (le son qui vient de loin), un microscope (pour voir le tout petit), la biologie (l\'étude de la vie).',
    trap: 'Une racine peut être au début ou à la fin du mot : « graph » dans « graphisme » et dans « autographe ».'
  },
  'voc-latin': {
    kind: 'choice',
    title: 'Les racines latines',
    test: 'Pense à d\'autres mots qui ont le même morceau : aquarium, aquatique, aquarelle → « aqua » veut dire l\'eau.',
    why: 'Le français vient surtout du latin : ses racines se cachent partout, comme « mater » (la mère) dans maternel.',
    others: 'D\'autres racines utiles : « omni » (tout) dans omnivore, « vore » (qui mange) dans carnivore, « multi » (beaucoup) dans multicolore.',
    trap: 'Grec et latin se mélangent parfois : « auto » (soi-même, grec) + « mobile » (qui bouge, latin) = automobile.'
  },
  'voc-expressions': {
    kind: 'choice',
    title: 'Les expressions',
    test: 'Ne lis pas les mots un par un : cherche ce que l\'expression veut dire en entier. « Avoir le cœur sur la main », c\'est être généreux.',
    why: 'Une expression est une image figée : on ne peut pas changer ses mots. On dit « poser un lapin », jamais « poser un lièvre ».',
    others: 'Cherche l\'image : « avoir un chat dans la gorge », c\'est avoir la voix enrouée, comme si quelque chose la bloquait.',
    trap: 'Le sens ne se devine pas toujours : « tomber dans les pommes » veut dire s\'évanouir, sans aucune pomme. Lis la phrase autour pour t\'aider.'
  },
  'voc-registres': {
    kind: 'choice',
    title: 'Les registres de langue',
    test: 'Demande-toi à qui tu parlerais ainsi : à un copain (familier), à tout le monde (courant), dans un livre ou un discours (soutenu). Une bagnole, une voiture, une automobile.',
    why: 'Une même chose a souvent plusieurs mots selon la situation : on ne parle pas à la directrice comme à son meilleur ami.',
    others: 'Le registre soutenu emploie des mots plus rares : « Je suis las » au lieu de « Je suis fatigué ».',
    trap: 'Familier ne veut pas dire faux, mais cela ne convient pas à l\'écrit : dans une rédaction, écris « j\'ai peur », pas « j\'ai la trouille ».'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Architectes (grammaire). kind 'choice' : la phrase entre guillemets, le mot
  // ou le groupe étudié entre crochets.
  // -------------------------------------------------------------------------------------------
  'gram-nature': {
    kind: 'choice',
    title: 'La nature des mots',
    test: 'Fais des essais : si tu peux mettre « le » ou « un » devant, c\'est un nom ; si tu peux le conjuguer, c\'est un verbe ; s\'il décrit un nom et s\'accorde, c\'est un adjectif ; s\'il ne change jamais et précise un verbe (il court vite), c\'est un adverbe.',
    why: 'La nature, c\'est ce qu\'est le mot, comme l\'écrit le dictionnaire : nom, verbe, adjectif, adverbe, déterminant, pronom…',
    others: 'Un adjectif s\'accorde (petit, petite) ; un adverbe ne change jamais (vite, souvent, très).',
    trap: 'Certains mots changent de nature selon la phrase : « le dîner est prêt » (nom), « nous allons dîner » (verbe).'
  },
  'gram-sujet': {
    kind: 'choice',
    title: 'Le sujet du verbe',
    test: 'Encadre avec « C\'est… qui » (ou « Ce sont… qui ») : « Ce sont les oiseaux qui chantent ». Ce qui se trouve entre les deux, c\'est le sujet.',
    why: 'Le sujet dit de qui ou de quoi parle le verbe, et il commande son accord : les oiseaux chantent.',
    others: 'Tu peux aussi demander « Qui est-ce qui chante ? », ou remplacer le sujet par il, elle, ils, elles.',
    trap: 'Le sujet n\'est pas toujours devant le verbe : dans « Au loin chantent les oiseaux », il est placé après.'
  },
  'gram-types-phrases': {
    kind: 'choice',
    title: 'Types et formes de phrases',
    test: 'Demande-toi ce que fait la phrase : elle raconte ou décrit (déclarative), elle pose une question (interrogative, ?), elle donne un ordre ou un conseil (impérative). Il y a trois types de phrases.',
    why: 'Chaque phrase a un type, et des formes s\'y ajoutent : affirmative ou négative, et parfois exclamative (!). « Il ne pleut pas » est déclarative ET négative ; « Comme il fait beau ! » est déclarative ET exclamative.',
    others: 'La forme négative se repère avec deux petits mots autour du verbe : ne… pas, ne… jamais, ne… plus, ne… rien.',
    trap: 'Une phrase impérative peut finir par un point ou par un point d\'exclamation : « Ferme la porte. » Regarde le verbe à l\'impératif, pas seulement le point. Le point d\'exclamation ne change pas le type.'
  },
  'gram-det-pronoms': {
    kind: 'choice',
    title: 'Déterminant ou pronom ?',
    test: 'Regarde le mot qui suit : si c\'est un nom, c\'est un déterminant (le chat). S\'il est collé à un verbe, il remplace un nom : c\'est un pronom (je le vois).',
    why: 'Le déterminant accompagne le nom. Le pronom prend la place du nom pour éviter de le répéter.',
    others: 'Même chose pour « leur » et « la » : « leur maison » (déterminant), « je leur parle » (pronom).',
    trap: 'Un adjectif peut se glisser entre le déterminant et le nom : dans « le petit chat », « le » reste un déterminant.'
  },
  'gram-cod': {
    kind: 'choice',
    title: 'Le complément d\'objet direct',
    test: 'Pose « qui ? » ou « quoi ? » juste après le verbe : « Léa mange quoi ? sa pomme ». Puis remplace par « le, la, les » : « Léa la mange ». Si ça marche, c\'est le COD.',
    why: 'Le COD complète le verbe directement, sans petit mot entre les deux. On ne peut pas le déplacer en tête de phrase.',
    others: 'Le COD peut être un groupe nominal (une pomme), un pronom (je la vois) ou un verbe à l\'infinitif (je veux partir).',
    trap: '« Il marche longtemps » : longtemps répond à « combien de temps ? », pas à « quoi ? ». Ce n\'est pas un COD.'
  },
  'gram-coi': {
    kind: 'choice',
    title: 'COD ou COI ?',
    test: 'Cherche un petit mot (à, de) entre le verbe et le complément, et pose la question avec lui : « Il parle à qui ? à sa sœur ». Si la question est « où ? », c\'est un lieu, pas un COI. Remplace par « lui, leur » (à quelqu\'un), « en » (de quelque chose) ou « y » (à quelque chose) : il lui parle, elle en rêve, il y pense → COI. Avec « le, la, les », c\'est un COD.',
    why: 'Le COI complète le verbe indirectement, grâce à une préposition : on parle À quelqu\'un, on se souvient DE quelque chose.',
    others: 'Pose la question avec la préposition : « Il parle à qui ? », « Elle rêve de quoi ? ».',
    trap: '« Lui » et « le » se ressemblent, pas leur rôle : « je lui parle » (COI), « je le vois » (COD).'
  },
  'gram-cc': {
    kind: 'choice',
    title: 'Les compléments circonstanciels',
    test: 'Déplace le groupe, puis supprime-le : « Ce matin, je cours au parc » → « Je cours au parc ce matin » → « Je cours au parc ». S\'il se déplace ET se supprime, c\'est un complément circonstanciel. Pose ensuite la question : où ? quand ? comment ? pourquoi ?',
    why: 'Ces compléments disent dans quelles circonstances se passe l\'action : le lieu (où ?), le temps (quand ?), la manière (comment ?), la cause (pourquoi ?).',
    others: 'Un COD, lui, ne se déplace pas : « Une pomme, je mange » sonne faux.',
    trap: 'La même préposition peut indiquer le lieu ou le temps : « dans la forêt » (où ?), « dans une heure » (quand ?). C\'est la question qui décide.'
  },
  'gram-attribut': {
    kind: 'choice',
    title: 'Attribut ou COD ?',
    test: 'Regarde le verbe : après être, paraître, sembler, devenir, rester, avoir l\'air, le mot qui suit dit comment est le sujet. Mets le signe = : « Léa est médecin » (Léa = médecin) → attribut.',
    why: 'L\'attribut et le sujet désignent la même personne ou la même chose. Avec un COD, ce sont deux choses différentes : « Léa soigne un chat » (Léa n\'est pas le chat).',
    others: 'L\'attribut s\'accorde avec le sujet : elles sont contentes, il est devenu grand.',
    trap: '« Il reste à la maison » : ici, « à la maison » dit où il reste, pas comment il est. Ce n\'est pas un attribut.'
  },
  'gram-propositions': {
    kind: 'choice',
    title: 'Les propositions',
    test: 'Compte les verbes conjugués : autant de verbes conjugués, autant de propositions. « Le chat dort | et le chien aboie » : deux verbes, deux propositions.',
    why: 'Les propositions peuvent être juxtaposées (séparées par une virgule ou un point-virgule), coordonnées (reliées par et, mais, car…) ou subordonnées (introduites par qui, que, quand, parce que…).',
    others: 'Les conjonctions de coordination sont mais, ou, et, or, ni, car. « Donc » relie aussi deux idées, mais c\'est un adverbe : il peut changer de place (il est donc venu).',
    trap: 'Un infinitif ne compte pas : « Je veux partir » n\'a qu\'un verbe conjugué, donc une seule proposition.'
  },
  'gram-relatives': {
    kind: 'choice',
    title: 'La proposition relative',
    test: 'Repère le pronom relatif (qui, que, dont, où), puis le nom qu\'il reprend, placé avant lui : c\'est l\'antécédent. « Le livre que je lis » : « que » reprend « livre ».',
    why: 'La relative joue le rôle d\'un adjectif : elle donne une précision sur un nom, son antécédent.',
    others: 'Tu peux la supprimer : « Le livre que je lis est passionnant » → « Le livre est passionnant ». La phrase reste correcte.',
    trap: '« Que » n\'est pas toujours un relatif : dans « Je crois que tu as raison », il n\'y a pas de nom devant lui. C\'est une conjonction.'
  },
  'gram-invariables': {
    kind: 'choice',
    title: 'Adverbe, préposition ou conjonction ?',
    test: 'Les conjonctions de coordination relient : mais, ou, et, or, ni, car (« donc » est un adverbe). Une préposition introduit un groupe (à, de, dans, pour, sans, avec). Un adverbe précise un verbe, un adjectif ou un autre adverbe (vite, très, souvent).',
    why: 'Ces mots ne changent jamais, mais n\'ont pas le même rôle : la conjonction relie, la préposition introduit un complément, l\'adverbe nuance.',
    others: 'Les conjonctions de subordination introduisent une proposition : quand, que, si, comme, puisque, lorsque, parce que.',
    trap: '« Avant » peut être une préposition (avant le repas) ou un adverbe (il était venu avant). Regarde s\'il est suivi d\'un groupe de mots.'
  },

  // -------------------------------------------------------------------------------------------
  // Route des Indices (lire et comprendre). kind 'choice' avec un court texte (passage).
  // -------------------------------------------------------------------------------------------
  'lire-personnages': {
    kind: 'choice',
    title: 'Qui fait quoi ?',
    test: 'Souligne les noms des personnages, puis relie chaque action à celui qui la fait. Dans un dialogue, regarde le petit verbe d\'à côté : « dit Léo », « répondit sa sœur ».',
    why: 'Dans un récit, plusieurs personnages agissent et parlent. Le tiret du dialogue montre qu\'un autre personnage prend la parole.',
    others: 'Quand rien ne dit qui parle, suis l\'alternance : les répliques passent souvent d\'un personnage à l\'autre.',
    trap: 'Un personnage peut être nommé de plusieurs façons : « Léa », « la fillette », « elle ». C\'est toujours la même personne.'
  },
  'lire-cadre': {
    kind: 'choice',
    title: 'Où et quand ?',
    test: 'Cherche les mots qui répondent à « où ? » (dans la forêt, au port) et à « quand ? » (ce matin-là, en hiver, il y a cent ans).',
    why: 'Le lieu et le moment forment le cadre de l\'histoire : ils sont souvent posés dès les premières lignes.',
    others: 'Les indices peuvent être cachés : la neige fait penser à l\'hiver, des chevaliers à une époque ancienne.',
    trap: 'Le lieu peut changer au cours de l\'histoire : relis le passage qui correspond à la question.'
  },
  'lire-reprises': {
    kind: 'choice',
    title: 'À qui renvoie ce mot ?',
    test: 'Remplace le petit mot (il, elle, le, celui-ci) par chacun des noms qui le précèdent, et relis la phrase : un seul garde le sens.',
    why: 'Pour ne pas répéter, l\'auteur reprend un nom par un pronom (il, la, leur) ou par un autre groupe (le vieil homme, l\'animal).',
    others: 'Regarde le genre et le nombre : « elles » ne peut reprendre qu\'un nom féminin pluriel, ou plusieurs noms féminins (Léa et Zoé).',
    trap: 'Le nom le plus proche n\'est pas toujours le bon : « Tom appela son chien, puis il ferma la porte » : c\'est Tom qui ferme la porte.'
  },
  'lire-chronologie': {
    kind: 'choice',
    title: 'L\'ordre des événements',
    test: 'Repère les mots du temps : d\'abord, ensuite, puis, enfin, le lendemain, soudain. Numérote les actions dans l\'ordre où elles se passent.',
    why: 'L\'ordre du texte n\'est pas toujours l\'ordre réel : un personnage peut se souvenir d\'un moment passé.',
    others: 'Les temps des verbes aident : le plus-que-parfait (il avait mangé) raconte ce qui s\'est passé avant.',
    trap: '« Avant de partir, il ferma la porte » : on lit « partir » en premier, mais il ferme d\'abord la porte.'
  },
  'lire-inferences': {
    kind: 'choice',
    title: 'Lire entre les lignes',
    test: 'Cherche les indices comme un détective : « Il secoua son parapluie et ôta ses bottes mouillées. » Rien ne dit qu\'il pleut, mais les indices le montrent.',
    why: 'Un texte ne dit pas tout : le lecteur relie les indices à ce qu\'il sait déjà pour comprendre le reste.',
    others: 'Pour vérifier ta réponse, demande-toi : quelle phrase du texte me le fait penser ?',
    trap: 'Ne choisis pas une réponse seulement parce qu\'elle te semble vraie dans la vie : elle doit s\'appuyer sur un indice du texte.'
  },
  'lire-emotions': {
    kind: 'choice',
    title: 'Ce que ressent un personnage',
    test: 'Observe le corps et les gestes : des mains qui tremblent (la peur), des joues rouges (la gêne ou la colère), un grand sourire (la joie). Puis trouve le mot qui le dit.',
    why: 'L\'auteur montre souvent une émotion sans la nommer : à toi de la deviner grâce aux gestes et aux paroles.',
    others: 'La façon de parler aussi donne des indices : un cri, un murmure, une voix qui hésite.',
    trap: 'Un personnage peut changer d\'émotion : il peut avoir peur au début et être fier à la fin. Regarde le moment dont parle la question.'
  },
  'lire-mot-contexte': {
    kind: 'choice',
    title: 'Le sens d\'un mot inconnu',
    test: 'Relis la phrase en cachant le mot et devine ce qui irait à sa place. Cherche aussi un indice autour : une explication, un exemple, un contraire.',
    why: 'Le contexte, ce sont les mots et les phrases qui entourent le mot : ils limitent les sens possibles.',
    others: 'Regarde aussi dans le mot lui-même : un radical ou un préfixe connu peut t\'aider (« inoubliable » : qu\'on ne peut pas oublier).',
    trap: 'Un mot connu peut avoir un autre sens dans le texte : « la glace » peut être un miroir, pas un dessert.'
  },
  'lire-idee': {
    kind: 'choice',
    title: 'L\'idée principale',
    test: 'Résume le texte en une seule phrase, comme pour un ami pressé. Le meilleur titre dit cette idée, pas un détail.',
    why: 'L\'idée principale, c\'est ce dont parle tout le texte, du début à la fin. Les détails l\'accompagnent.',
    others: 'Méfie-toi des titres qui ne parlent que d\'une phrase du texte : ils sont trop petits.',
    trap: 'Un titre peut aussi être trop large : « Les animaux » pour l\'histoire d\'un chat perdu. Le bon titre est juste à la bonne taille.'
  },
  'lire-cause': {
    kind: 'choice',
    title: 'Cause et conséquence',
    test: 'Relie les deux faits avec « donc » : « Le pont s\'est écroulé, donc le village est coupé du monde ». Ce qui vient avant « donc » est la cause, ce qui vient après est la conséquence.',
    why: 'La cause explique pourquoi quelque chose arrive. La conséquence, c\'est ce qui arrive ensuite à cause d\'elle.',
    others: 'Des mots annoncent une cause : car, parce que, puisque, à cause de. D\'autres, une conséquence : donc, alors, c\'est pourquoi, si bien que.',
    trap: 'Deux faits qui se suivent ne sont pas forcément liés : « Il mit son pull, puis le téléphone sonna ». Le pull n\'a pas fait sonner le téléphone !'
  },
  'lire-narrateur': {
    kind: 'choice',
    title: 'Qui raconte ?',
    test: 'Cherche « je » ou « nous » en dehors des dialogues : si tu en trouves, le narrateur est un personnage de l\'histoire. Sinon, il raconte avec « il » ou « elle » et reste en dehors.',
    why: 'Le narrateur n\'est pas forcément l\'auteur : c\'est la voix qui raconte. Avec « je », on ne sait que ce que ce personnage voit et pense.',
    others: 'Un narrateur extérieur peut tout savoir, même les pensées de tous les personnages.',
    trap: 'Un « je » dans un dialogue ne compte pas : c\'est le personnage qui parle, pas le narrateur.'
  },
  'lire-documentaire': {
    kind: 'choice',
    title: 'Trouver une information',
    test: 'Repère le mot important de la question, puis balaie le texte des yeux pour le retrouver. Lis bien la phrase où il se trouve, et celle d\'après.',
    why: 'Un texte documentaire explique le monde réel. Les titres, les chiffres et les légendes aident à trouver vite l\'information.',
    others: 'La réponse peut employer un synonyme : la question dit « se nourrit », le texte dit « mange ».',
    trap: 'Ne réponds pas avec ce que tu sais déjà : la bonne réponse est celle que donne le texte.'
  }
};
