// Home, opened from the menu's Home link on another page (src/site/menu-links-off-home.js leaves the note): no hero animation, as when Home is
// clicked on Home itself. Slate cover before first paint; src/home/home-still.js finishes the hero under it, then lifts it.
(function () {
  if (location.pathname !== '/') return;
  var at = 0;
  try {
    at = +sessionStorage.getItem('mwp-home-still') || 0;
    sessionStorage.removeItem('mwp-home-still');
  } catch (e) {}
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (!at || Date.now() - at > 15000 || location.hash || !nav || nav.type !== 'navigate') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the hero is already still
  window.mwpHomeStill = true;
  document.documentElement.classList.add('mwp-arriving');
})();
