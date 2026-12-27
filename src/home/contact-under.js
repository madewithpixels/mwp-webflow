/* Testimonials to Contact (tablets and phones): Contact is already in place and the wall scrolls off it.
   Contact is pulled up under the wall's last screen and held there (sticky) while the wall leaves; a spacer after it gives that screen back,
   so the page is as long as it was. The look of the attributes is in index.css. "Hello" is retimed to rise as the wall's edge passes it.
   Desktop has its own version (testi-reveal.js). Off with reduced motion or in lite. */
(function () {
  var testi = document.querySelector('.testi-wall'),
    pane = testi && testi.querySelector('.testi-wall_sticky'),
    contact = document.querySelector('.content-main > .contact'),
    header = contact && contact.querySelector('.contact-header'),
    wrapper = contact && contact.querySelector('.contact-wrapper');
  if (!pane || !header || !wrapper || contact.previousElementSibling !== testi) return;
  var small = window.matchMedia('(max-width: 991px)'),
    root = document.documentElement,
    spacer = document.createElement('div'),
    on = false,
    size = '';
  spacer.setAttribute('aria-hidden', 'true');

  function trigger() {
    var ST = window.ScrollTrigger;
    return (
      (ST &&
        ST.getAll().filter(function (t) {
          return t.trigger === wrapper && t.animation;
        })[0]) ||
      null
    );
  }
  // where the wall has just gone, in page pixels: Contact fills the screen from here
  function clear() {
    return testi.getBoundingClientRect().bottom + window.scrollY;
  }
  function end() {
    var h = pane.offsetHeight,
      spare = contact.offsetHeight - h; // scrolling left once the wall has gone (sideways phones)
    return clear() - 0.02 * h + Math.max(0, Math.min(0.6 * spare, 0.2 * h));
  }
  function start() {
    var h = pane.offsetHeight,
      foot = header.getBoundingClientRect().bottom - contact.getBoundingClientRect().top;
    return Math.min(clear() - Math.min(foot, 0.6 * h), end() - 0.4 * h); // the wall's edge has reached the foot of the heading
  }
  function retime(st) {
    var v = st.vars;
    if (!v.mwpWas) v.mwpWas = { start: v.start, end: v.end };
    v.start = on ? start : v.mwpWas.start;
    v.end = on ? end : v.mwpWas.end;
  }
  function apply() {
    var st = trigger(),
      want = !!st && small.matches && !MWP.reduce.matches && !root.hasAttribute('data-lite');
    if (!want && !on) return;
    on = want;
    testi.toggleAttribute('data-mwp-over', on);
    contact.toggleAttribute('data-mwp-under', on);
    if (on) {
      contact.style.marginTop = -pane.offsetHeight + 'px';
      spacer.style.height = pane.offsetHeight + 'px';
      contact.after(spacer);
    } else {
      contact.style.marginTop = '';
      spacer.remove();
    }
    if (st) retime(st);
    window.ScrollTrigger.refresh();
    back();
  }
  // the wall's shade fades away at the end of its own animation, which would show Contact between the tiles: back it with slate for its last screens
  function back() {
    var near = on && testi.getBoundingClientRect().bottom < 2.5 * pane.offsetHeight;
    if (near !== testi.hasAttribute('data-mwp-solid')) testi.toggleAttribute('data-mwp-solid', near);
  }
  function resized() {
    var now = window.innerWidth + 'x' + pane.offsetHeight; // not the window's height: phone toolbars change it
    if (now === size) return;
    size = now;
    apply();
  }
  // the interaction is set up after this script runs, so wait for it
  MWP.scrollTrigger(function (ST) {
    var tries = 0;
    (function wait() {
      if (trigger()) {
        size = window.innerWidth + 'x' + pane.offsetHeight;
        apply();
        ST.addEventListener('refresh', function () {
          var st = trigger();
          if (on && st && !st.vars.mwpWas) requestAnimationFrame(apply); // the interaction was rebuilt
        });
      } else if (++tries < 80) setTimeout(wait, 250);
    })();
  });
  MWP.onScroll(back);
  MWP.onResize(resized);
  if (MWP.reduce.addEventListener) MWP.reduce.addEventListener('change', apply);
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['data-lite'] });

  // moving to a field that is still under the wall (keyboard, or a phone's "next" button): take the wall off it
  contact.addEventListener('focusin', function (e) {
    if (!on || e.target.getBoundingClientRect().top >= testi.getBoundingClientRect().bottom) return;
    if (window.lenis) window.lenis.scrollTo(clear(), { immediate: true, force: true });
    else window.scrollTo(0, clear());
  });
})();
