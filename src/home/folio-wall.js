/* Folio wall: the copy decides where the folded wall stops (26 Dec 2026).
   Replaces folio-wall-lift.js, separator-rides-wall.js and separator-handover.js. The Webflow interaction still runs
   the fold (Folio Part 1-5, 0 to 1); index.css turns the numbers below into movement.

   1. fit():  the gap between the colour line and the copy is the same as the gap under the copy. Change it in the
              Designer with the bottom margin of folio-wall_header-wrapper. The rows behind fill up to the top of the
              screen. Stacked copy is used unless the front row would be cut off by the top of the screen; then the
              Landscape (one-line) heading and strapline are used.
   2. lift(): phones: raises the wall by half the browser toolbar's height, so it parts in the middle.
   3. line:   which colour line shows: the sticky one at the bottom of the screen, the one riding the wall, or none
              once the Intro's own line has taken over. */
(function () {
  var PARTS = [1, 2, 3, 4, 5];

  function init() {
    var wall = document.querySelector('section.folio-wall');
    var box = wall && wall.querySelector('.folio-wall_sticky');
    if (!box) return;
    var row = wall.querySelectorAll('.folio-wall_row')[6]; // row 7 of 9 is the front (lowest) row of the folded stack
    var text = box.querySelector('.folio-wall_text');
    var wrap = box.querySelector('.folio-wall_header-wrapper');
    var line = box.querySelector(':scope > .seperator'); // rides the wall
    var sep = document.querySelector('.content-main > .seperator.is-position-sticky-bottom');
    var next = document.querySelector('.seperator.is-on-intro-top');
    var about = document.querySelector('section.about');
    var own = about && about.querySelector(':scope > .seperator');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---- 1. fit the wall to the copy
    var pen = document.createElement('canvas').getContext('2d');

    // where the letters really start and end inside an element, so the gaps are equal to the eye, not to the line boxes
    function ink(el) {
      var c = getComputedStyle(el);
      var r = el.getBoundingClientRect();
      var top = r.top + parseFloat(c.paddingTop);
      var bottom = r.bottom - parseFloat(c.paddingBottom);
      var lh = parseFloat(c.lineHeight);
      pen.font = c.fontStyle + ' ' + c.fontWeight + ' ' + c.fontSize + ' ' + c.fontFamily;
      var m = pen.measureText('H');
      if (!lh || !m.fontBoundingBoxAscent) return { cap: top, base: bottom }; // older Firefox: line boxes will do
      var base = (lh - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      return { cap: top + base - m.actualBoundingBoxAscent, base: bottom - lh + base };
    }

    // the wall's bottom edge for one layout, in px from the top of the box (null = that copy isn't on the page)
    function edge(layout) {
      wall.setAttribute('data-copy', layout);
      var pick = layout === 'line' ? '.landscape' : ':not(.landscape)';
      var h = wrap.querySelector('.folio-wall-heading' + pick);
      var s = wrap.querySelector('.folio-wall-strapline' + pick);
      if (!h || !h.offsetHeight) return null;
      var gap = text.getBoundingClientRect().bottom - ink(s && s.offsetHeight ? s : h).base;
      return ink(h).cap - gap - line.offsetHeight - box.getBoundingClientRect().top;
    }

    function fit() {
      if (!row || !text || !wrap || !line || !text.offsetHeight) return; // lite mode has no copy
      var rowH = parseFloat(getComputedStyle(row).height);
      var y = edge('stack');
      if (y === null) return;
      if (y < rowH) {
        var one = edge('line');
        if (one !== null && one > y) y = one;
        else edge('stack');
      }
      wall.style.setProperty('--fw-row-h', rowH + 'px');
      wall.style.setProperty('--fw-edge', y - box.offsetHeight / 2 + 'px');
      wall.style.setProperty('--fw-peek', Math.max(0, (y - rowH) / 4) + 'px');
    }

    // ---- 2. phones: lift the wall by half the toolbar
    var ruler = document.createElement('div');
    ruler.setAttribute('aria-hidden', 'true');
    ruler.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
    document.body.appendChild(ruler);
    function lift() {
      var d = Math.round((ruler.offsetHeight - window.innerHeight) / 2);
      wall.style.setProperty('--fw-lift', Math.min(120, Math.max(0, d)) + 'px');
    }

    var queued = 0;
    function refit() {
      if (queued) return;
      queued = requestAnimationFrame(function () {
        queued = 0;
        lift();
        fit();
      });
    }
    lift();
    fit();
    window.addEventListener('resize', refit, { passive: true });
    window.addEventListener('orientationchange', refit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(refit);
      [box, text, wrap, row].forEach(function (el) { if (el) ro.observe(el); });
    }

    // ---- 3. which colour line shows
    if (!sep) return;
    function set(el, prop, v) { if (el.style[prop] !== v) el.style[prop] = v; }

    function folding() {
      var s = getComputedStyle(wall);
      return PARTS.some(function (i) { return parseFloat(s.getPropertyValue('--_animation---folio-part-' + i)) > 0; });
    }
    // the line inside the wall shows only while the wall is folded above the bottom of the screen
    function ride() {
      var on = !still.matches && folding() && row.getBoundingClientRect().bottom < sep.getBoundingClientRect().top - 0.5;
      // the Intro's top line takes over once it catches the wall's line
      if (on && next && next.offsetHeight) on = next.getBoundingClientRect().top > line.getBoundingClientRect().top + 0.5;
      set(line, 'visibility', on ? 'visible' : '');
      set(sep, 'opacity', on ? '0' : '');
    }
    // the sticky line leaves with the wall. At tablet and below, where About has no line of its own, it comes back on About's top edge
    var last = '';
    function handover() {
      var key = window.scrollY + '/' + window.innerHeight; // cleared by onLayout below when the page's length changes
      if (key === last) return;
      last = key;
      var top = sep.getBoundingClientRect().top;
      var handed = next.offsetHeight > 0 && next.getBoundingClientRect().top <= top + 0.5;
      var asAbout = !(own && own.offsetHeight) && about.getBoundingClientRect().top <= top + 2 * sep.offsetHeight;
      set(sep, 'visibility', handed && !asAbout ? 'hidden' : '');
    }

    MWP.onLayout(function () { last = ''; });

    var seen = false;
    var riding = false;
    var ready = false;
    function tick() {
      if (line && row) {
        if (seen) { ride(); riding = true; }
        else if (riding) { set(line, 'visibility', ''); set(sep, 'opacity', ''); riding = false; }
      }
      if (ready && next && about) handover();
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { seen = entries[entries.length - 1].isIntersecting; }).observe(wall);
    }
    // GSAP's clock when it is there, so the lines move in step with the scroll animations
    var frame = 0;
    var onGsap = false;
    function clock() {
      var t = window.gsap && window.gsap.ticker;
      if (!t || onGsap) return;
      onGsap = true;
      cancelAnimationFrame(frame);
      t.add(tick);
    }
    clock();
    if (!onGsap) frame = requestAnimationFrame(function loop() { frame = requestAnimationFrame(loop); tick(); });
    function loaded() { ready = true; clock(); refit(); }
    if (document.readyState === 'complete') loaded();
    else window.addEventListener('load', loaded);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
