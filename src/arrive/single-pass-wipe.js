// Single-pass wipe (project arrows and swipe), arrival half. The click half is src/site/page-wipe-click.js; the look is in src/site/index.css.
addEventListener('pagereveal', function (e) {
  var v = sessionStorage.getItem('mwp-single');
  if (!v) return;
  sessionStorage.removeItem('mwp-single');
  var vt = e.viewTransition;
  if (!vt) return;
  var part = v.split(' ');
  if (Date.now() - part[1] > 10000) return vt.skipTransition();
  var root = document.documentElement;
  var bars = [1, 2, 3].map(function (n) {
    var bar = document.createElement('div');
    bar.className = 'mwp-bar mwp-bar-' + n;
    bar.setAttribute('aria-hidden', 'true');
    return root.appendChild(bar);
  });
  root.setAttribute('data-mwp-single', part[0]);
  vt.finished.finally(function () {
    bars.forEach(function (bar) {
      bar.remove();
    });
    root.removeAttribute('data-mwp-single');
  });
});
// The page being left: its line at the foot of the page (data-mwp-page-line) is named just before it is photographed, so the wipe leaves it in place.
addEventListener('pageswap', function (e) {
  if (e.viewTransition && sessionStorage.getItem('mwp-single')) document.documentElement.setAttribute('data-mwp-leaving', '');
});
addEventListener('pageshow', function () {
  document.documentElement.removeAttribute('data-mwp-leaving');
});
