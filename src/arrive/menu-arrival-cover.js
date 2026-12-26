// Home, #link arrivals from another page: slate cover until the menu script lands the page (src/home/scroll-order-and-menu-jump.js; 4.5s failsafe
// in src/home/index.css); no view transition.
(function () {
  if (location.pathname !== '/') return;
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (!nav || nav.type !== 'navigate') return;
  if (!/^#(about|pricing|portfolio|testimonials|contact)$/.test(location.hash)) return;
  document.documentElement.classList.add('mwp-arriving');
  window.addEventListener('pagereveal', function (e) {
    if (e.viewTransition && e.viewTransition.skipTransition) e.viewTransition.skipTransition();
  });
})();
