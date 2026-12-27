// Black flash as the terminal starts on Home (Michael, 27 Dec 2026; Chrome, not Safari). On big windows the terminal draws its first still frame below
// full size (maxPixels), then goes to full size when the heart animation starts. Resizing a canvas wipes it, and the next draw is a frame later: one black
// frame. So the first frame is drawn at full size here, and the limit goes back as soon as the animation has started: it runs at full size anyway, and
// the terminal drops to the limit by itself when it ends. Must come before the terminal's own footer script (last in index.js).
(function () {
  var LIMIT = (window.FaultyTerminalConfig && window.FaultyTerminalConfig.maxPixels) || 1100000; // faulty-terminal's own default
  var term = document.querySelector('.ft-wrapper [data-faulty-terminal], .ft-wrapper [class*="faulty-terminal"]');
  if (!term || term.hasAttribute('data-ft-max-pixels') || MWP.reduce.matches) return;
  term.setAttribute('data-ft-max-pixels', '100000000');
  document.addEventListener('faulty-terminal:ready', function (e) {
    var ft = e.detail && e.detail.instance;
    if (!ft || ft.ctn !== term || !ft.opts) return;
    function restore() {
      ft.opts.maxPixels = LIMIT;
    }
    var resolve = ft.resolveLogo;
    if (ft.static || !resolve) return restore();
    ft.resolveLogo = function () {
      var result = resolve.apply(ft, arguments);
      restore();
      return result;
    };
    setTimeout(restore, 8000); // in case the animation never starts
  });
})();
