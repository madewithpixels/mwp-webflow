/* Hero nav slide measure, desktop and landscape phones (same widths as the rule in index.css). The nav sits at the right in the Designer
   (SB Header, "Home" variant); this measures how far it slides to reach the left. */
  document.addEventListener('DOMContentLoaded', function () {
    var inner = document.querySelector('.header .mwp-css-nav_inner');
    var first = inner && inner.querySelector(':scope > .mwp-css-nav_menu');
    var last = inner && inner.querySelector(':scope > .nav-block-wrapper');
    if (!first || !last) return;
    var root = document.documentElement;
    var slides = matchMedia('(min-width: 992px), (min-width: 480px) and (max-width: 767px)');
    // the free space in the row: its width less the buttons' (the same whichever side they are on; offsets ignore the transform)
    function measure() {
      if (!slides.matches) return root.style.removeProperty('--mwp-nav-shift');
      var style = getComputedStyle(inner);
      var row = inner.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      var room = row - (last.offsetLeft + last.offsetWidth - first.offsetLeft);
      root.style.setProperty('--mwp-nav-shift', Math.max(0, Math.round(room)) + 'px');
    }
    measure();
    MWP.onResize(measure);
    window.addEventListener('load', measure);
  });
