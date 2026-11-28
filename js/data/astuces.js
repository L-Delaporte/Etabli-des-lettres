/**
 * Cartes astuces. Une astuce est d'abord un test que l'élève fait lui-même (une manipulation),
 * accompagné de son pourquoi en une ligne et d'un piège.
 *
 * pair      : les deux graphies que l'astuce départage, dans l'ordre [forme verbale, autre forme].
 * sub       : le mot qui remplace la forme verbale quand le test « marche ».
 * works     : la graphie à écrire quand le remplacement marche (l'autre sinon).
 */
window.LETTRES_ASTUCES = {
  'a-a': {
    title: 'a / à',
    test: 'Remplace par « avait ».',
    pair: ['a', 'à'],
    sub: 'avait',
    works: 'a',
    why: '« a » est le verbe avoir : on peut donc le mettre à l\'imparfait. « à » est un petit mot invariable qui introduit un lieu, un moment, une manière.',
    trap: '« Il a à faire » : les deux à la suite ! Teste chaque mot séparément.'
  },
  'et-est': {
    title: 'et / est',
    test: 'Remplace par « était ».',
    pair: ['est', 'et'],
    sub: 'était',
    works: 'est',
    why: '« est » est le verbe être : on peut le mettre à l\'imparfait. « et » relie deux mots ou deux idées : on peut le remplacer par « et puis ».',
    trap: '« C\'est » s\'écrit avec est : « C\'était à toi » marche bien.'
  }
};
