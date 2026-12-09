/* The first separator (sticky at the bottom of the screen) rides the bottom of the folio wall while it parts. */
(function () {
  var PARTS = [1, 2, 3, 4, 5];
  function init() {
    var wall = document.querySelector('section.folio-wall');
    var sep = document.querySelector('.content-main > .seperator.is-position-sticky-bottom');
    // row 7 of 9 is the front (lowest) row of the folded stack
    var row = wall && wall.querySelectorAll('.folio-wall_row')[6];
    if (!sep || !row || !('IntersectionObserver' in window)) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var stop = null; // set while the follower is running
    // read back from the element: Webflow's GSAP can clear `translate` when it first animates the separator
    function applied() { return parseFloat((sep.style.translate || '').split(' ')[1]) || 0; }
    function move(y) { if (y !== applied()) sep.style.translate = y ? '0 ' + y + 'px' : ''; }
    function folding() {
      var s = getComputedStyle(wall);
      return PARTS.some(function (i) { return parseFloat(s.getPropertyValue('--_animation---folio-part-' + i)) > 0; });
    }
    function tick() {
      var y = 0;
      if (!still.matches && folding()) {
        var rest = sep.getBoundingClientRect().bottom - applied();
        y = Math.min(0, Math.round((row.getBoundingClientRect().bottom + sep.offsetHeight - rest) * 100) / 100);
      }
      move(y);
    }
    // Must read the wall after GSAP has moved it, or the line trails a frame behind: GSAP's own ticker
    // runs late listeners after its tweens. requestAnimationFrame is only the fallback.
    function start() {
      var g = window.gsap;
      if (g && g.ticker) { g.ticker.add(tick); return function () { g.ticker.remove(tick); }; }
      var frame = requestAnimationFrame(function loop() { tick(); frame = requestAnimationFrame(loop); });
      return function () { cancelAnimationFrame(frame); };
    }
    new IntersectionObserver(function (entries) {
      var seen = entries[entries.length - 1].isIntersecting;
      if (seen && !stop) stop = start();
      if (!seen && stop) { stop(); stop = null; move(0); }
    }).observe(wall);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
