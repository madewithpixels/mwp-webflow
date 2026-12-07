/* Folio wall lift, phones (was Home head inline script). Cut unchanged. */
  /* Folio wall lift (phones): raises the sticky wall by half the toolbar height change */
  (function () {
    var r = document.documentElement,
      s = document.createElement('style'),
      p;
    s.textContent = '@media (max-width:479px){.folio-wall .folio-wall_sticky{top:calc(var(--mwp-fw-lift,0px)*-1)}}';
    document.head.appendChild(s);
    function set() {
      var d = Math.round((p.offsetHeight - window.innerHeight) / 2);
      r.style.setProperty('--mwp-fw-lift', Math.min(120, Math.max(0, d)) + 'px');
    }
    document.addEventListener('DOMContentLoaded', function () {
      p = document.createElement('div');
      p.setAttribute('aria-hidden', 'true');
      p.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
      document.body.appendChild(p);
      set();
      window.addEventListener('resize', set, { passive: true });
      window.addEventListener('orientationchange', set);
    });
  })();
