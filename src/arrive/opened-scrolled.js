// Opened scrolled (reload, back/forward, #link): the hero menu buttons show at once and the nav sits in its left position,
// so neither waits for the Hero timeline nor plays the Hero Nav Slide. On Home the nav only counts as left once the page is past the point where
// the Hero Nav Slide moves it, as the hero fades: above that it belongs at the right, clear of the heart.
// Sets html[data-mwp-scrolled] / [data-mwp-nav-left] (CSS in src/site/index.css).
// Remembers the scroll position itself so a reload is known before the browser restores scroll. Home's is mwp-home-y, which is also where
// Back returns to (site/back-button.js, page-wipe-core.js), so other pages must not write to it: they have a name of their own.
(function () {
  var root = document.documentElement;
  var KEY = location.pathname === '/' ? 'mwp-home-y' : 'mwp-page-y';
  var THRESH = MWP.tune('opened-scrolled-threshold', 0.12); // fraction of a screen scrolled that counts as "opened scrolled"
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var back = nav && (nav.type === 'reload' || nav.type === 'back_forward');
  var saved = 0;
  var known = false; // a position was saved (0 counts: the visitor was at the top)
  try {
    var note = sessionStorage.getItem(KEY);
    known = note !== null;
    saved = parseFloat(note) || 0;
  } catch (e) {}
  // Home refreshed in the hero with a #section still in the address: the browser stays at the top, so the leftover # is dropped before anything
  // reads it. Otherwise the nav starts at the left and slides back, and the heart skips its intro.
  if (KEY === 'mwp-home-y' && location.hash && nav && nav.type === 'reload' && known && saved <= window.innerHeight * THRESH)
    history.replaceState(history.state, '', location.pathname + location.search);
  // Where the Hero Nav Slide starts, in screens: "top -10%" of the block after the hero, which is 1.6 screens down on desktop and 2.6 on phones
  // held sideways (the headline has a screen of its own there). Nothing slides at the widths in between. Change it with the interaction.
  function navLeft(y) {
    return y > window.innerHeight * (KEY !== 'mwp-home-y' ? THRESH : window.innerWidth < 992 ? 2.7 : 1.7);
  }
  // A refresh or Back goes to where the visitor was, not to the #section in the address; otherwise the # says where the page opens
  var toSection = location.hash && !(KEY === 'mwp-home-y' && back && known);
  var btnClosed = false,
    navClosed = false,
    loaded = false,
    saving = false,
    timer;

  function on(y) {
    if (!btnClosed && (location.hash || y > window.innerHeight * THRESH)) root.setAttribute('data-mwp-scrolled', '');
    if (!navClosed && (toSection || navLeft(y))) root.setAttribute('data-mwp-nav-left', '');
  }
  function check() {
    on(window.scrollY);
  }
  on(back ? saved : 0); // as early as possible. Parse time: no scrollY read here (it forces a layout); DOMContentLoaded, load and pageshow run the full check
  ['DOMContentLoaded', 'load', 'pageshow'].forEach(function (t) {
    addEventListener(t, check);
  });
  function save() {
    try {
      sessionStorage.setItem(KEY, String(window.scrollY));
    } catch (e) {}
  }
  MWP.onScroll(function () {
    if (!btnClosed) check();
    if (!saving) return;
    clearTimeout(timer);
    timer = setTimeout(save, 150); // once the scroll pauses, not on every frame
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
