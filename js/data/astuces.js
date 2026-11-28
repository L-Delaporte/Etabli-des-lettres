/**
 * Cartes astuces. Une astuce est d'abord un test que l'élève fait lui-même (une manipulation),
 * accompagné de son pourquoi en une ligne et d'un piège.
 *
 * options : les sosies proposés dans les QCM (4 graphies qui se prononcent pareil).
 * pair    : les deux graphies que le test départage, [forme verbale, autre forme].
 * sub     : le mot qui remplace la forme verbale quand le test « marche ».
 * works   : la graphie à écrire quand le remplacement marche (l'autre sinon).
 * others  : comment écarter les deux autres sosies.
 */
window.LETTRES_ASTUCES = {
  'a-a': {
    title: 'a / à',
    test: 'Remplace par « avait ».',
    options: ['a', 'à', 'as', 'ah'],
    pair: ['a', 'à'],
    sub: 'avait',
    works: 'a',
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
    why: '« est » est le verbe être : on peut le mettre à l\'imparfait. « et » relie deux mots ou deux idées : on peut le remplacer par « et puis ».',
    others: '« es » ne va qu\'avec tu (tu es) ; « ai » ne va qu\'avec je (j\'ai).',
    trap: '« C\'est » s\'écrit avec est : « C\'était à toi » marche bien.'
  }
};
