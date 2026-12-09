/* Folio to testimonials (desktop): the wall is already in place and the folio section lifts off it, casting a shadow.
   No line of its own at the top of the wall. The wall's opening tilt runs slower, so it is still turning as it is uncovered.
   One line: Portfolio's own is lent to the page, so it stays at the top through the testimonials and Contact.
   At the far end the wall does not scroll away: it stays put and fades (heart-morph.js) while Contact comes up over it.
   Adjusts the "Testimonial Wall" interaction in place; everything is put back below 992px, with reduced motion or in lite. */
(function () {
  var testi = document.querySelector('.testi-wall'),
    port = document.querySelector('section.portfolio'),
    box = port && port.querySelector(':scope > .container'),
    seam = document.querySelector('.content-main > .seperator.is-position-sticky-top:not(.is-in-portfolio)'),
    line = port && port.querySelector(':scope > .seperator.is-in-portfolio'),
    contact = document.querySelector('.content-main > .contact'),
    sticky = testi && testi.querySelector('.testi-wall_sticky'),
    shade = testi && testi.querySelector('.testi-wall_bg-overlay');
  if (!testi || !box || !seam || !line || !contact || !sticky || !shade) return;
  var desktop = window.matchMedia('(min-width: 992px)'),
    reduce = MWP.reduce,
    root = document.documentElement;
  var BUILD = 10, // timeline units the interaction spends tilting the wall flat
    EXTRA = 8; // units added to that, so it turns more slowly
  var SHADOW = '0 1px 0 rgba(0,0,0,.35), 0 20px 36px rgba(0,0,0,.45), 0 72px 160px rgba(0,0,0,.55)';
  var snap = testi.getAttribute('data-snap'),
    nav = testi.getAttribute('data-nav-offset');
  var SHADOW_REACH = 260; // px SHADOW hangs below the folio (72 + 160, and a little over)
  var on = false,
    size = '';

  function trigger() {
    var ST = window.ScrollTrigger;
    if (!ST) return null;
    return (
      ST.getAll().filter(function (t) {
        return t.trigger === testi && t.animation && t.animation.getChildren;
      })[0] || null
    );
  }
  function retime(st, slow) {
    var tl = st.animation;
    var was =
      tl.mwpWas ||
      (tl.mwpWas = {
        start: st.vars.start,
        end: st.vars.end,
        duration: tl.duration(),
        tweens: tl.getChildren(false, true, true).map(function (k) {
          return { k: k, s: k.startTime(), d: k.duration() };
        }),
      });
    var stretch = (BUILD + EXTRA) / BUILD;
    was.tweens.forEach(function (w) {
      var opening = w.s < BUILD;
      if (w.d && opening) w.k.duration(slow ? w.d * stretch : w.d);
      w.k.startTime(!slow ? w.s : opening ? w.s * stretch : w.s + EXTRA);
    });
    // from the moment the wall is in place (it is hidden until then), not from when its top edge enters the screen
    st.vars.start = slow ? 'clamp(top top)' : was.start;
    // the section is one screen taller for the held wall; the timeline still ends where it did
    st.vars.end = slow ? 'clamp(bottom-=' + window.innerHeight + ' top)' : was.end;
    return was.duration;
  }
  function attr(name, v) {
    if (v === null) testi.removeAttribute(name);
    else testi.setAttribute(name, v);
  }
  function clear() {
    testi.style.height = testi.style.marginTop = '';
    port.style.paddingBottom = port.style.zIndex = port.style.boxShadow = port.style.clipPath = '';
    box.style.paddingBottom = seam.style.display = '';
    port.style.marginTop = line.style.marginTop = port.style.display = '';
    line.style.marginLeft = line.style.marginRight = line.style.gridTemplateColumns = '';
    port.insertBefore(line, port.firstChild);
    contact.style.marginTop = contact.style.position = contact.style.zIndex = '';
    sticky.style.visibility = shade.style.visibility = '';
    testi.removeAttribute('data-mwp-held');
    testi.removeAttribute('data-mwp-reveal');
    attr('data-snap', snap);
    attr('data-nav-offset', nav);
  }
  function apply() {
    var st = trigger();
    var want = !!st && desktop.matches && !reduce.matches && !root.hasAttribute('data-lite');
    if (!want && !on) return;
    clear();
    if (!want) {
      on = false;
      if (st) retime(st, false);
    } else {
      on = true;
      var vh = window.innerHeight,
        units = retime(st, true),
        unit = (testi.offsetHeight + vh) / units, // scroll distance of one timeline unit, as it was
        space = getComputedStyle(port).paddingBottom;
      // one screen more of the pinned wall, with Contact pulled up over it: same place on the page, wall held still
      testi.style.height = unit * (units + EXTRA) + vh + 'px';
      contact.style.marginTop = -vh + 'px';
      contact.style.position = 'relative';
      contact.style.zIndex = '1';
      testi.setAttribute('data-mwp-held', vh); // read by heart-morph.js
      // the folio's line moves out of its section, into the same spot, so it never has to let go
      var lift = getComputedStyle(port).marginTop,
        look = getComputedStyle(line),
        over = -parseFloat(look.marginLeft) || 0, // it overhangs each side of the screen, cancelled by the section's padding
        cols = look.gridTemplateColumns.split(' ').map(parseFloat);
      port.parentNode.insertBefore(line, port);
      line.style.marginTop = lift;
      // outside the section that overhang would widen the page: fit the screen, colours split where they did
      if (over > 0 && cols.length === 3) {
        line.style.marginLeft = line.style.marginRight = '0px';
        line.style.gridTemplateColumns = cols[0] - over + 'px ' + cols[1] + 'px 1fr';
      }
      port.style.marginTop = -line.offsetHeight + 'px';
      port.style.display = 'flow-root'; // with the line gone, the container's top margin would collapse out and leave a gap
      testi.style.marginTop = -vh + 'px';
      // the folio's own line holds on to the end of the section: the space after the list moves inside its container
      port.style.paddingBottom = '0px';
      box.style.paddingBottom = space;
      port.style.zIndex = '2';
      port.style.boxShadow = SHADOW;
      port.style.clipPath = 'inset(0 0 -320px 0)'; // shadow below only
      seam.style.display = 'none';
      testi.setAttribute('data-mwp-reveal', units); // read by heart-morph.js
      // scroll catcher: once the wall is uncovered and the folio's shadow has left the screen with it
      testi.setAttribute('data-snap', ((vh + SHADOW_REACH) / vh).toFixed(3));
      var menu = (parseFloat(nav) || 0) * vh + vh + EXTRA * unit; // menu jump: same point in the wall's story as before
      testi.setAttribute('data-nav-offset', (menu / vh).toFixed(3));
    }
    window.ScrollTrigger.refresh();
    spent();
  }
  // once Contact fills the screen the faded wall must not come back as it scrolls off
  function spent() {
    if (!on) return;
    var v = contact.getBoundingClientRect().top <= 1 ? 'hidden' : '';
    if (sticky.style.visibility !== v) sticky.style.visibility = shade.style.visibility = v;
  }
  function resized() {
    var now = window.innerWidth + 'x' + window.innerHeight;
    if (now === size) return;
    size = now;
    apply();
  }
  // the interaction is set up after this script runs, so wait for it
  var tries = 0;
  (function wait() {
    if (trigger()) {
      size = window.innerWidth + 'x' + window.innerHeight;
      apply();
      window.ScrollTrigger.addEventListener('refresh', function () {
        var st = trigger();
        if (st && !st.animation.mwpWas) requestAnimationFrame(apply); // the interaction was rebuilt
      });
    } else if (++tries < 80) setTimeout(wait, 250);
  })();
  MWP.onScroll(spent);
  MWP.onResize(resized);
  if (reduce.addEventListener) reduce.addEventListener('change', apply);
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['data-lite'] });
})();
