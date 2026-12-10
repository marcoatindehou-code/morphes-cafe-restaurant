// =====================================================
// Script commun aux pages de Morphe's (JavaScript pur, sans jQuery)
//  1) Mode sombre : bouton avec icône et libellé qui changent, choix mémorisé
//  2) Validation des formulaires (classes de validation Bootstrap)
// =====================================================
(function () {
  'use strict';

  // ---------- 1. Mode sombre ----------
  const html = document.documentElement;
  const bouton = document.getElementById('basculeTheme');

  // Icônes dessinées en SVG (aria-hidden : le texte du bouton suffit aux lecteurs d'écran)
  const iconeLune = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278"/></svg>';
  const iconeSoleil = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.4 1.4M11.6 11.6L13 13M3 13l1.4-1.4M11.6 4.4L13 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>';

  // Choix mémorisé, sinon préférence du système. try/catch : le stockage peut être bloqué.
  let theme = 'light';
  try {
    theme = localStorage.getItem('theme')
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  } catch (e) { /* on garde le thème clair */ }

  function appliquerTheme(valeur) {
    html.setAttribute('data-bs-theme', valeur);          // Bootstrap 5.3 gère les couleurs
    if (bouton) {
      // Le bouton propose toujours l'action inverse. Le libellé change, donc pas d'aria-pressed.
      bouton.removeAttribute('aria-pressed');
      bouton.innerHTML = valeur === 'dark'
        ? iconeSoleil + '<span>Mode clair</span>'
        : iconeLune + '<span>Mode sombre</span>';
    }
  }

  appliquerTheme(theme);

  if (bouton) {
    bouton.addEventListener('click', function () {
      theme = html.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
      appliquerTheme(theme);
      try { localStorage.setItem('theme', theme); } catch (e) { /* pas grave */ }
    });
  }

  // ---------- 2. Validation des formulaires ----------
  document.querySelectorAll('.needs-validation').forEach(function (formulaire) {
    formulaire.addEventListener('submit', function (evenement) {
      evenement.preventDefault();                         // pas d'envoi réel : site statique

      if (!formulaire.checkValidity()) {
        formulaire.classList.add('was-validated');        // affiche les messages d'erreur
        const premierInvalide = formulaire.querySelector(':invalid');
        if (premierInvalide) { premierInvalide.focus(); } // le clavier va directement à l'erreur
        return;
      }

      // Formulaire valide : toast de confirmation s'il existe sur la page
      const toast = document.getElementById('toastConfirmation');
      if (toast) { bootstrap.Toast.getOrCreateInstance(toast).show(); }

      formulaire.reset();
      formulaire.classList.remove('was-validated');
    });
  });
})();