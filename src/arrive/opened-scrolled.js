// Opened scrolled (reload, back/forward, #link): the hero menu buttons show at once and the nav sits in its left position,
// so neither waits for the Hero timeline nor plays the Hero Nav Slide. Sets html[data-mwp-scrolled] / [data-mwp-nav-left] (CSS in src/site/index.css).
// Remembers the scroll position itself (mwp-home-y) so a reload is known before the browser restores scroll.
(function () {
  var root = document.documentElement;
  var KEY = 'mwp-home-y';
  var THRESH = MWP.tune('opened-scrolled-threshold', 0.12); // fraction of a screen scrolled that counts as "opened scrolled"
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var back = nav && (nav.type === 'reload' || nav.type === 'back_forward');
  var saved = 0;
  try {
    saved = parseFloat(sessionStorage.getItem(KEY)) || 0;
  } catch (e) {}
  var btnClosed = false,
    navClosed = false,
    loaded = false,
    saving = false;

  function on() {
    if (!btnClosed) root.setAttribute('data-mwp-scrolled', '');
    if (!navClosed) root.setAttribute('data-mwp-nav-left', '');
  }
  function check() {
    if (window.scrollY > window.innerHeight * THRESH || location.hash) on();
  }
  if (back && saved > window.innerHeight * THRESH) on(); // as early as possible
  if (location.hash) on(); // parse time: no scrollY read here (it forces a layout); DOMContentLoaded, load and pageshow run the full check
  ['DOMContentLoaded', 'load', 'pageshow'].forEach(function (t) {
    addEventListener(t, check);
  });
  MWP.onScroll(function () {
    if (!btnClosed) check();
    if (saving) {
      try {
        sessionStorage.setItem(KEY, String(window.scrollY));
      } catch (e) {}
    }
  });

  // buttons: the Hero timeline has finished by 6s
  setTimeout(function () {
    btnClosed = true;
    root.removeAttribute('data-mwp-scrolled');
  }, 6000);
  // nav: held until 2s after load (IX3 is up and the 0.6s slide has finished); 8s backstop
  function closeNav() {
    navClosed = true;
    root.removeAttribute('data-mwp-nav-left');
  }
  addEventListener('load', function () {
    loaded = true;
    setTimeout(closeNav, 2000);
    setTimeout(function () {
      saving = true; // start remembering only once the restore jump has happened
    }, 1000);
  });
  setTimeout(function () {
    if (!loaded) closeNav();
  }, 8000);
})();
