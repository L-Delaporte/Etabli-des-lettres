// Thème choisi par l'élève, appliqué avant l'affichage (chargé de façon synchrone dans <head>).
(function () {
  try {
    var t = localStorage.getItem('lettres_theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) { /* stockage indisponible : thème du système */ }
})();
