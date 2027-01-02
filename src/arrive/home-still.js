// Home, opened from the menu's Home link on another page (src/site/menu-links-off-home.js leaves the note): no hero animation, as when Home is
// clicked on Home itself. Slate cover before first paint; src/home/home-still.js finishes the hero under it, then lifts it.
// The same for any other link here from this site, and for Back to the top of Home (2 Jan 2027): the heart only builds itself for someone
// arriving from outside. Project pages are left out, as their wipe does its own reveal.
(function () {
  if (location.pathname !== '/') return;
  var at = 0;
  try {
    at = +sessionStorage.getItem('mwp-home-still') || 0;
    sessionStorage.removeItem('mwp-home-still');
  } catch (e) {}
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (location.hash || !nav || document.documentElement.hasAttribute('data-wipe-in')) return;
  var note = !!at && Date.now() - at < 15000 && nav.type === 'navigate';
  var from = document.referrer.indexOf(location.origin + '/') === 0 ? document.referrer.slice(location.origin.length) : '';
  var inside = nav.type === 'navigate' && from && from.indexOf('/portfolio/') !== 0;
  var y = 0;
  try {
    y = parseFloat(sessionStorage.getItem('mwp-home-y')) || 0;
  } catch (e) {}
  var back = nav.type === 'back_forward' && y < window.innerHeight * 0.12;
  if (!note && !inside && !back) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the hero is already still
  window.mwpHomeStill = true;
  document.documentElement.classList.add('mwp-arriving');
})();
