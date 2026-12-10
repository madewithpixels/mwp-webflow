// Project pages, desktop with a mouse: the previous and next strips widen, and their arrows grow, as the pointer gets close.
(function () {
  'use strict';
  if (location.pathname.indexOf('/portfolio/') !== 0) return;
  var fine = matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var REACH = 280; // px from a strip at which it starts to grow
  var WIDTH = 2.25; // how many times wider the strip gets
  var ARROW = 1.7; // how many times bigger the arrow gets
  var arrows = Array.prototype.map.call(document.querySelectorAll('a.project-nav_arrow'), function (a) {
    return { a: a, icon: a.querySelector('.grad-arrow-wrapper'), prev: a.getAttribute('data-portfolio-nav') === 'prev', base: 0 };
  });
  if (!arrows.length) return;
  var x = null,
    queued = false;

  function draw() {
    queued = false;
    arrows.forEach(function (it) {
      var on = fine.matches && !reduce.matches;
      if (!it.base && on) it.base = it.a.offsetWidth;
      var n = 0;
      if (on && x !== null) {
        var gap = Math.max(0, (it.prev ? x : document.documentElement.clientWidth - x) - it.base);
        n = Math.max(0, 1 - gap / REACH);
        n = n * n * (3 - 2 * n);
      }
      if (on && it.a.matches(':focus-visible')) n = 1;
      it.a.style.transition = on ? 'width 0.15s ease-out, background-color 0.2s' : '';
      it.a.style.width = n ? it.base * (1 + (WIDTH - 1) * n) + 'px' : '';
      if (it.icon) {
        it.icon.style.transition = on ? 'scale 0.15s ease-out' : '';
        it.icon.style.scale = n ? String(1 + (ARROW - 1) * n) : '';
        it.icon.style.marginInline = on ? 'auto' : ''; // its box stops at 40px wide: keep it centred in the wider strip
      }
    });
  }
  function queue() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  }
  addEventListener(
    'pointermove',
    function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      queue();
    },
    { passive: true },
  );
  document.documentElement.addEventListener('mouseleave', function () {
    x = null;
    queue();
  });
  document.addEventListener('focusin', queue);
  document.addEventListener('focusout', queue);
  addEventListener('resize', function () {
    arrows.forEach(function (it) {
      it.a.style.transition = it.a.style.width = '';
      it.base = 0;
    });
    queue();
  });
})();
