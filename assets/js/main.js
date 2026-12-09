/* =========================================================
   Portfolio — scripts
   Fonctions : thème clair/sombre, menu mobile, filtre des projets,
   copie de l'adresse e-mail, année du pied de page.
   Le site reste entièrement lisible si JavaScript est désactivé.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---- 1. Thème clair / sombre ----
     Le choix est mémorisé dans le navigateur du visiteur (localStorage).
     Le stockage peut être indisponible (navigation privée) : on l'entoure de try/catch. */
  function readTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem('theme', value); } catch (e) { /* pas de stockage : rien à faire */ }
  }
  function applyTheme(value) {
    root.setAttribute('data-theme', value);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-label', value === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
    }
  }

  var stored = readTheme();
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(stored || (prefersDark ? 'dark' : 'light'));

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(root.getAttribute('data-theme'));

    var themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        saveTheme(next);
      });
    }

    /* ---- 2. Menu mobile ---- */
    var navToggle = document.querySelector('.nav-toggle');
    var navList = document.getElementById('nav-list');
    if (navToggle && navList) {
      navToggle.addEventListener('click', function () {
        var open = navList.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navList.classList.contains('is-open')) {
          navList.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.focus();
        }
      });
    }

    /* ---- 3. Filtre des projets par compétence E5 ---- */
    var filters = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-comps]');
    var status = document.getElementById('filter-status');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-filter');
        filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var visible = 0;
        cards.forEach(function (card) {
          var comps = card.getAttribute('data-comps').split(' ');
          var show = value === 'all' || comps.indexOf(value) !== -1;
          card.hidden = !show;
          if (show) { visible++; }
        });
        if (status) {
          status.textContent = visible + (visible > 1 ? ' réalisations affichées' : ' réalisation affichée');
        }
      });
    });

    /* ---- 4. Copie de l'adresse e-mail ---- */
    var copyBtn = document.querySelector('[data-copy]');
    var copyStatus = document.getElementById('copy-status');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = copyBtn.getAttribute('data-copy');
        var done = function () { if (copyStatus) { copyStatus.textContent = 'Adresse copiée dans le presse-papiers.'; } };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            if (copyStatus) { copyStatus.textContent = 'Copie impossible : sélectionnez l’adresse ci-dessus.'; }
          });
        } else if (copyStatus) {
          copyStatus.textContent = 'Copie impossible : sélectionnez l’adresse ci-dessus.';
        }
      });
    }

    /* ---- 5. Année courante dans le pied de page ---- */
    var year = document.getElementById('year');
    if (year) { year.textContent = new Date().getFullYear(); }
  });
})();
