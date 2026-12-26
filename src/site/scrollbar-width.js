// Scrollbar width for the open-menu rule in index.css (not measured while Lenis has the page locked)
(function () {
  var root = document.documentElement;
  function measure() {
    if (root.classList.contains('lenis-stopped')) return;
    var w = window.innerWidth - root.clientWidth;
    if (w >= 3) {
      root.style.setProperty('--mwp-sbw', w + 'px');
      root.classList.add('mwp-sbw');
    } else {
      root.style.removeProperty('--mwp-sbw');
      root.classList.remove('mwp-sbw');
    }
  }
  document.addEventListener('DOMContentLoaded', measure);
  window.addEventListener('load', measure);
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
})();
