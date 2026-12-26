// A breakpoint was crossed and Home is reloading in place (src/home/reload-on-breakpoint.js, same key): put the slate cover up
// before the first paint, so the top of the page never flashes. Not needed when the visitor was in the hero.
(function () {
  try {
    var saved = JSON.parse(sessionStorage.getItem('mwp-keep-place'));
    if (saved && saved.place.length && Date.now() - saved.t < 15000) document.documentElement.classList.add('mwp-arriving');
  } catch (e) {}
})();
