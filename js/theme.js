// Thème et police choisis par l'élève, appliqués avant l'affichage (chargé de façon synchrone dans <head>).
(function () {
  try {
    var t = localStorage.getItem('lettres_theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    if (localStorage.getItem('lettres_dys') === '1') document.documentElement.setAttribute('data-dys', '1');
  } catch (e) { /* stockage indisponible : réglages du système */ }
})();
