/**
 * Mesure d'audience anonyme (GoatCounter, sans cookie) : envoie seulement l'adresse de l'écran affiché.
 * Le script de GoatCounter n'est pas chargé : l'adresse /count et ses paramètres sont documentés
 * (https://www.goatcounter.com/help/pixel). La Content-Security-Policy n'autorise que cet envoi (connect-src).
 *
 * - Application : un écran = « /#/livre/alice ». Compté s'il reste affiché une seconde (les redirections ne comptent pas).
 * - Pages statiques : leur adresse (« /livres/alice/ ») ; toute adresse inconnue compte pour « /404 ».
 * - Le détail d'une quête (une lacune de l'élève) n'est jamais envoyé, ni un mot tapé dans une recherche.
 * - Rien n'est envoyé en dehors du site en ligne (aperçu local, tests), ni après un refus (mentions légales).
 */
(function () {
  var HOTE = 'etabli-des-lettres.fr';
  var COMPTEUR = 'https://etabli-des-lettres.goatcounter.com/count';
  var REFUS = 'lettres_sans_mesure';
  var DELAI = 1000;
  // Écrans dont l'identifiant (terre, livre, auteur…) est compté ; pour les autres, seul le nom de l'écran l'est
  var AVEC_ID = ['rayon', 'salle', 'terre', 'test', 'gardien', 'dictee', 'livre', 'auteur', 'entrainement'];
  var SANS_ID = ['quete', 'dictees', 'livres', 'etagere', 'astuces', 'carnet', 'reglages'];

  /** true : refusé ; false : accepté ; null : le navigateur bloque le stockage. */
  function refuse() {
    try { return localStorage.getItem(REFUS) === '1'; } catch (e) { return null; }
  }

  function ecran(hash) {
    var m = /^#\/([a-z]+)(?:\/([a-z0-9._-]{1,60}))?(?:\/|$)/i.exec(hash || '');
    if (!m) return '/';
    if (AVEC_ID.indexOf(m[1]) >= 0) return '/#/' + m[1] + (m[2] ? '/' + m[2] : '');
    return SANS_ID.indexOf(m[1]) >= 0 ? '/#/' + m[1] : '/';
  }
  var application = !!document.getElementById('app');
  function chemin() {
    if (application) return ecran(location.hash);
    // La page 404 est servie à l'adresse demandée : c'est la seule sans adresse canonique
    return document.querySelector('link[rel="canonical"]') ? location.pathname.replace(/index\.html$/, '') : '/404';
  }

  /** Site d'où vient la visite, sans les paramètres de son adresse ; rien si l'on vient du site lui-même. */
  function provenance() {
    try {
      var u = new URL(document.referrer);
      return u.hostname === location.hostname ? '' : u.origin + u.pathname;
    } catch (e) { return ''; }
  }
  /** Source d'un lien diffusé (?src=affiche, ?utm_source=…) : les autres paramètres sont ignorés. */
  function campagne() {
    var garde = new URLSearchParams();
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^(src|ref|source|campaign|utm_[a-z]+)$/.test(k) && /^[\w-]{1,40}$/.test(v)) garde.set(k, v);
    });
    var q = garde.toString();
    return q ? '?' + q : '';
  }

  var dernier = null, minuteur = 0;
  function compter() {
    if (document.visibilityState !== 'visible') return; // onglet ouvert en arrière-plan : compté quand on l'affiche
    var p = chemin();
    if (p === dernier || refuse()) return;
    var d = { p: p, t: p === '/#/quete' ? '' : document.title, s: String(screen.width), rnd: Math.random().toString(36).slice(2, 8) };
    if (dernier === null) { d.r = provenance(); d.q = campagne(); }
    dernier = p;
    var envoi = Object.keys(d).filter(function (k) { return d[k]; })
      .map(function (k) { return k + '=' + encodeURIComponent(d[k]); }).join('&');
    fetch(COMPTEUR + '?' + envoi, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true })
      .catch(function () { /* hors ligne ou bloqué : la visite n'est pas comptée */ });
  }
  function bientot() {
    clearTimeout(minuteur);
    minuteur = setTimeout(compter, DELAI);
  }

  if (location.hostname === HOTE && !navigator.webdriver) {
    if (application) window.addEventListener('hashchange', bientot);
    document.addEventListener('visibilitychange', bientot);
    bientot();
  }

  // Mentions légales : refuser la mesure sur cet appareil, ou revenir sur ce choix
  var bouton = document.getElementById('refus-mesure');
  if (!bouton) return;
  var etat = document.getElementById('refus-mesure-etat');
  function afficher() {
    var r = refuse();
    if (r === null) {
      bouton.disabled = true;
      etat.textContent = 'Ce navigateur bloque le stockage local : le choix ne peut pas être enregistré.';
      return;
    }
    bouton.textContent = r ? 'Être de nouveau compté sur cet appareil' : 'Ne plus être compté sur cet appareil';
    etat.textContent = r ? 'Cet appareil n\'est plus compté.' : 'Cet appareil est compté dans les statistiques globales.';
  }
  bouton.addEventListener('click', function () {
    try {
      if (refuse()) localStorage.removeItem(REFUS); else localStorage.setItem(REFUS, '1');
    } catch (e) { /* stockage plein ou bloqué : l'état affiché reste celui d'avant */ }
    afficher();
  });
  afficher();
})();
