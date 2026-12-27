/* Pricing exit (desktop): the card text leaves as a rewind of its arrival, the mask that built the cards takes them
   to the bottom of the screen where they become the separator, and that line stays until Portfolio's own line reaches it.
   Runs after pricing.js and adjusts the shapes it has just drawn. */
(function () {
  var s = document.querySelector('.pricing');
  var model = document.querySelector('.about > .seperator'),
    landing = document.querySelector('.seperator.is-in-portfolio');
  if (!s || !model || !landing) return;
  var blocks = Array.prototype.slice.call(s.querySelectorAll('.pricing-block'));
  var lines = blocks.map(function (b) {
    return Array.prototype.slice.call((b.querySelector('.price-card-content') || b).children);
  });
  // same query as pricing.js
  var desktop = window.matchMedia('(min-width: 1101px) and (min-height: 750px), (min-width: 992px) and (min-height: 750px) and (orientation: landscape)');
  var clamp = MWP.clamp,
    ease = MWP.ease,
    reduce = MWP.reduce;
  // shares of the pricing sequence (see MWP.pricingSequence in pricing.js)
  var TEXT_FROM = 0.52,
    TEXT_TO = 0.59,
    MASK_FROM = 0.565,
    MASK_TO = 0.73,
    STAGGER = 0.012;
  // the arrival stagger in "Pricing Section Desktop" (timeline units): change both together
  var IN_SPAN = 0.819,
    IN_LINE = 0.096,
    IN_CARD = 0.1205,
    IN_DUR = 0.29;

  var line = model.cloneNode(true);
  [line].concat(Array.prototype.slice.call(line.querySelectorAll('*'))).forEach(function (e) {
    e.removeAttribute('style');
    e.removeAttribute('data-w-id');
  });
  line.className = 'seperator has-bg-slate mwp-pricing-line';
  line.setAttribute('aria-hidden', 'true');
  line.style.cssText = 'position:fixed;left:0;right:0;width:auto;bottom:0;margin:0;z-index:500;pointer-events:none;visibility:hidden';
  document.body.appendChild(line);
  // "Pricing Section Desktop" slides the separators out of the way and catches this one too (it lifted it off the
  // bottom edge): hold it down
  var hold = document.createElement('style');
  hold.textContent = '.mwp-pricing-line{transform:none!important}';
  document.head.appendChild(hold);

  function progress() {
    var sp = s.parentElement,
      host = sp && sp.classList.contains('pin-spacer') ? sp : s;
    return MWP.pricingSequence(clamp(-host.getBoundingClientRect().top / Math.max(1, host === s ? s.offsetHeight : host.offsetHeight - s.offsetHeight)));
  }
  // scroll catcher (site/scroll-magnet.js): stop a long flick on the cards, halfway through their still screen
  function catcher() {
    if (desktop.matches) s.setAttribute('data-snap-progress', '0.442');
    else s.removeAttribute('data-snap-progress');
  }
  // t = 0..1 through the exit. `translate` and `filter` don't clash with the transform and opacity the interaction sets.
  function text(t) {
    lines.forEach(function (list, i) {
      list.forEach(function (el, k) {
        var v = t > 0 ? ease(clamp((IN_SPAN * (1 - t) - Math.min(k, 3) * IN_LINE - i * IN_CARD) / IN_DUR)) : 1;
        el.style.filter = v < 1 ? 'opacity(' + v.toFixed(3) + ')' : '';
        el.style.translate = v < 1 ? '0 ' + ((1 - v) * 12).toFixed(2) + 'px' : '';
      });
    });
  }
  function px(v) {
    return parseFloat(v) || 0;
  }
  // read back the inset() pricing.js has just set (the browser shortens repeated values)
  function shape(clip) {
    var m = clip.match(/^inset\((.*?)(?: round (.*))?\)$/);
    if (!m) return null;
    var a = m[1].trim().split(/\s+/).map(px);
    var t = a[0],
      r = a.length > 1 ? a[1] : t,
      b = a.length > 2 ? a[2] : t,
      l = a.length > 3 ? a[3] : r;
    return { t: t, r: r, b: b, l: l, round: m[2] ? Math.max.apply(null, m[2].split(/\s+/).map(px)) : 0 };
  }
  function render() {
    catcher();
    // reduced motion: the cards scroll away with the page, so there is no exit
    if (!desktop.matches || reduce.matches) {
      text(0);
      line.style.visibility = 'hidden';
      return;
    }
    var p = progress(),
      vh = window.innerHeight,
      h = line.offsetHeight;
    var t = clamp((p - TEXT_FROM) / (TEXT_TO - TEXT_FROM));
    var show = clamp((p - (MASK_TO - 0.025)) / 0.025);
    text(t);
    blocks.forEach(function (b, i) {
      // last card in is the first out
      var q = clamp((p - MASK_FROM - (blocks.length - 1 - i) * STAGGER) / (MASK_TO - MASK_FROM - (blocks.length - 1) * STAGGER));
      var f = q > 0 && shape(b.style.clipPath);
      if (!f) return;
      var widen = 1 - ease(clamp(q / 0.4)), // card back to a full third
        drop = ease(clamp((q - 0.4) / 0.6)); // then down to the bottom edge
      var top = f.t * widen + drop * (vh - h - b.getBoundingClientRect().top),
        r = f.round * widen;
      b.style.clipPath = 'inset(' + top + 'px ' + f.r * widen + 'px ' + f.b * widen + 'px ' + f.l * widen + 'px round 0px ' + r + 'px ' + r + 'px ' + r + 'px)';
      if (b.dataset.mwpSlide) b.style.transform = 'translateX(' + px(b.style.transform.replace('translateX(', '')) * widen + 'px)';
      if (show >= 1) b.style.visibility = 'hidden';
    });
    // Portfolio's line splits its colours at other points: ease to match on the way, so the two meet as one
    var near = ease(clamp(1 - (landing.getBoundingClientRect().top - vh) / vh)),
      parts = landing.children;
    if (near > 0 && parts.length === 3) {
      var w = line.offsetWidth,
        gap = px(getComputedStyle(line).columnGap),
        x1 = w / 3 + (parts[1].getBoundingClientRect().left - w / 3) * near,
        x2 = (2 * w) / 3 + (parts[2].getBoundingClientRect().left - (2 * w) / 3) * near;
      line.style.gridTemplateColumns = x1 - gap + 'px ' + (x2 - x1 - gap) + 'px 1fr';
    } else line.style.gridTemplateColumns = '';
    line.style.opacity = show;
    line.style.visibility = show > 0 && landing.getBoundingClientRect().top > vh - h + 0.5 ? '' : 'hidden';
  }
  // registered after pricing.js, so each of these runs on top of its redraw (same element, so they rest and wake together)
  MWP.onScroll(render, s);
  MWP.onResize(render);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(render);
  window.addEventListener('load', render);
  render();
})();
