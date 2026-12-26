/* Pricing on short screens and upright large tablets (was Home head inline script). Cut unchanged. */
  /* Pricing on short screens and upright large tablets: Webflow interactions only know widths, so switch off the desktop pricing pin here. Reloads when the window crosses 750px tall or the portrait/landscape line (on touch screens only when the width changes too, so a sliding toolbar can't reload the page). */
  document.addEventListener('DOMContentLoaded', function () {
    var q = matchMedia('(min-width: 992px) and (max-height: 749px), (min-width: 992px) and (max-width: 1100px) and (orientation: portrait)'),
      was = q.matches,
      w = innerWidth,
      t;
    q.addEventListener('change', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        if (q.matches !== was && (innerWidth !== w || matchMedia('(pointer: fine)').matches)) (window.mwpReloadInPlace || function () { location.reload(); })(); // keeps the visitor's place (reload-on-breakpoint.js)
      }, 300);
    });
    if (!was) return;
    var n = 0,
      h = setInterval(function () {
        var ST = window.ScrollTrigger,
          done = false;
        if (ST)
          ST.getAll().forEach(function (x) {
            if (x.trigger && /(^| )pricing( |$)/.test(x.trigger.className || '')) {
              x.kill(true);
              done = true;
            }
          });
        if (done) {
          // the About Bottom fade-out ("About Bottom Section Fade Out", set for the desktop pin: bottom top -> bottom -100%) waits out the
          // reading hold here, so it runs while the stacked cards slide over (hold = Tuning "About Bottom Hold Before Stacked Pricing screens")
          var hold = MWP.tune('about-bottom-hold-before-stacked-pricing-screens', 2);
          ST.getAll().forEach(function (x) {
            if (x.trigger && x.trigger.matches && x.trigger.matches('.about-section.bottom') && !x.pin && /bottom top/.test(x.vars.start)) {
              x.vars.start = 'clamp(bottom -' + Math.round((hold - 1) * 100) + '%)';
              x.vars.end = 'clamp(bottom -' + Math.round((hold + 0.5) * 100) + '%)';
            }
          });
          ST.refresh();
        }
        if (done || ++n > 50) clearInterval(h);
      }, 200);
  });
