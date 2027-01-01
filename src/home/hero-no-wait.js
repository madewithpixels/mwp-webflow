/* Home refreshed with a #section in the address: the wordmark comes in straight away (1 Jan 2027).
   Why: the heart skips its animation then (it starts from the #section, see home-logo-resolve-footer.js), but the browser can put the page back
   in the hero, where the wordmark still waited about four seconds for a heart that wasn't moving.
   At the very top the # has already been dropped (src/arrive/opened-scrolled.js), so the heart plays and the wait stays. */
import { skipHeroWait } from '../_shared/finish-hero.js';
(function () {
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (!nav || nav.type !== 'reload' || location.hash.length < 2) return;
  if (!document.getElementById(decodeURIComponent(location.hash.slice(1)))) return; // no such section: the heart plays
  var began = performance.now();
  (function wait() {
    if (!skipHeroWait() && performance.now() - began < 15000) requestAnimationFrame(wait);
  })();
})();
