// Thème, police et palette choisis par l'élève, appliqués avant l'affichage (chargé de façon synchrone dans <head>).
(function () {
  try {
    var t = localStorage.getItem('lettres_theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    if (localStorage.getItem('lettres_dys') === '1') document.documentElement.setAttribute('data-dys', '1');
    var pal = localStorage.getItem('lettres_palette');
    if (pal && /^[a-z-]{1,30}$/.test(pal)) document.documentElement.setAttribute('data-palette', pal);
  } catch (e) { /* stockage indisponible : réglages du système */ }
})();
