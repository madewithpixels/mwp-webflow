/* The folio wall's separator leaves with the wall: the Intro's top line takes over from it, so nothing sits along
   the bottom of the screen during the Intro. At tablet and below, where About has no line of its own, it comes
   back on About's top edge. */
(function () {
  function init() {
    var sep = document.querySelector('.content-main > .seperator.is-position-sticky-bottom');
    var next = document.querySelector('.seperator.is-on-intro-top');
    var about = document.querySelector('section.about');
    var own = about && about.querySelector(':scope > .seperator');
    if (!sep || !next || !about) return;
    var last = '';
    function tick() {
      var key = window.scrollY + '/' + window.innerHeight + '/' + document.documentElement.scrollHeight;
      if (key === last) return;
      last = key;
      var top = sep.getBoundingClientRect().top;
      var handed = next.offsetHeight > 0 && next.getBoundingClientRect().top <= top + 0.5;
      var asAbout = !(own && own.offsetHeight) && about.getBoundingClientRect().top <= top + 2 * sep.offsetHeight;
      var v = handed && !asAbout ? 'hidden' : '';
      if (sep.style.visibility !== v) sep.style.visibility = v;
    }
    if (window.gsap && window.gsap.ticker) window.gsap.ticker.add(tick);
    else { window.addEventListener('scroll', tick, { passive: true }); window.addEventListener('resize', tick, { passive: true }); }
    tick();
  }
  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);
})();
