/* Hero nav slide measure, desktop and landscape phones (same widths as the rule in index.css) (was Home head inline script). Cut unchanged. */
  document.addEventListener('DOMContentLoaded', function () {
    var inner = document.querySelector('.header .mwp-css-nav_inner');
    var last = inner && inner.querySelector(':scope > .nav-block-wrapper');
    if (!last) return;
    var root = document.documentElement;
    var slides = matchMedia('(min-width: 992px), (min-width: 480px) and (max-width: 767px)');
    // the room to the right of the buttons (offsets ignore the transform)
    function measure() {
      if (!slides.matches) return root.style.removeProperty('--mwp-nav-shift');
      var room = inner.clientWidth - parseFloat(getComputedStyle(inner).paddingRight) - (last.offsetLeft + last.offsetWidth);
      root.style.setProperty('--mwp-nav-shift', Math.max(0, Math.round(room)) + 'px');
    }
    measure();
    MWP.onResize(measure);
    window.addEventListener('load', measure);
  });
