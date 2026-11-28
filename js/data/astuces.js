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
  }
};
