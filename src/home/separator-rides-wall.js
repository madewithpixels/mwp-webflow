/* The first separator rides the bottom of the folio wall while it parts. Two lines swap places:
   - the sticky one at the bottom of the screen, and
   - one inside the wall's sticky box, which CSS moves with the front row (see index.css), so it can't trail it.
   This script only measures the row's resting place and picks which line shows. */
(function () {
  var PARTS = [1, 2, 3, 4, 5];
  function init() {
    var wall = document.querySelector('section.folio-wall');
    var sep = document.querySelector('.content-main > .seperator.is-position-sticky-bottom');
    var box = wall && wall.querySelector('.folio-wall_sticky');
    var line = box && box.querySelector(':scope > .seperator');
    var next = document.querySelector('.seperator.is-on-intro-top');
    // row 7 of 9 is the front (lowest) row of the folded stack
    var row = wall && wall.querySelectorAll('.folio-wall_row')[6];
    if (!sep || !line || !row || !('IntersectionObserver' in window)) return;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    var stop = null; // set while the wall is on screen
    // layout positions only, so the fold's translate and the stage's scale don't affect them
    function measure() {
      var y = row.offsetHeight;
      for (var el = row; el && el !== box; el = el.offsetParent) y += el.offsetTop;
      line.style.setProperty('--fw-row-bottom', y + 'px');
      line.style.setProperty('--fw-row-h', row.offsetHeight + 'px');
    }
    function swap(on) {
      var v = on ? 'visible' : '';
      var o = on ? '0' : '';
      if (line.style.visibility !== v) line.style.visibility = v;
      if (sep.style.opacity !== o) sep.style.opacity = o;
    }
    function folding() {
      var s = getComputedStyle(wall);
      return PARTS.some(function (i) { return parseFloat(s.getPropertyValue('--_animation---folio-part-' + i)) > 0; });
    }
    function tick() {
      var on = !still.matches && folding() && row.getBoundingClientRect().bottom < sep.getBoundingClientRect().top - 0.5;
      // the Intro's top line takes over once it catches the wall's line
      if (on && next && next.offsetHeight) on = next.getBoundingClientRect().top > line.getBoundingClientRect().top + 0.5;
      swap(on);
    }
    function start() {
      var g = window.gsap;
      if (g && g.ticker) { g.ticker.add(tick); return function () { g.ticker.remove(tick); }; }
      var frame = requestAnimationFrame(function loop() { tick(); frame = requestAnimationFrame(loop); });
      return function () { cancelAnimationFrame(frame); };
    }
    measure();
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(measure);
      ro.observe(row);
      ro.observe(box);
    }
    window.addEventListener('resize', measure, { passive: true });
    new IntersectionObserver(function (entries) {
      var seen = entries[entries.length - 1].isIntersecting;
      if (seen && !stop) stop = start();
      if (!seen && stop) { stop(); stop = null; swap(false); }
    }).observe(wall);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
