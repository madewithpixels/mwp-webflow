// Menu as a circle (Michael, 27 Dec 2026): the four colour layers grow out of the burger button and shrink back into it.
// The Webflow interaction "Menu Wipe" still runs the show: this reads how far down it has moved each layer and draws that as a circle, so its
// timings, eases and the faster close all carry over. In code because an interaction can't aim a circle at a button that moves about.
(function () {
  var bar = document.querySelector('[data-mwp-navbar]'),
    panel = bar && bar.querySelector('[data-mwp-panel]'),
    menu = bar && bar.querySelector('[data-mwp-menu]'),
    burger = menu && menu.querySelector('summary, [data-mwp-trigger]'),
    layers = panel ? [].slice.call(panel.querySelectorAll('[class*="menu-wipe-"]')) : [];
  if (!burger || !layers.length || !window.CSS || !CSS.supports('clip-path', 'circle(1px at 1px 1px)')) return;
  var REST = 90, // frames with nothing moving before it stops watching: the close waits for the links to leave first
    running = false,
    quiet = 0,
    begun = true, // the interaction has drawn something since the menu was opened
    opened = 0; // when that was

  function part(layer) {
    var y = parseFloat(window.gsap.getProperty(layer, 'yPercent')); // -101 = away, 0 = covering
    return Math.max(0, Math.min(1, 1 + (y || 0) / 101));
  }
  function draw() {
    var b = burger.getBoundingClientRect(),
      parts = layers.map(part),
      moved = false;
    // before its very first frame the interaction leaves the layers where they lie, covering everything: hold them shut until it starts
    if (!begun && (Math.min.apply(null, parts) < 1 || MWP.reduce.matches || performance.now() - opened > 500)) begun = true;
    layers.forEach(function (layer, i) {
      var r = layer.getBoundingClientRect(),
        x = b.left + b.width / 2 - r.left,
        y = b.top + b.height / 2 - r.top,
        far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 2, // to the furthest corner
        p = begun ? parts[i] : 0,
        shape = p === 1 ? 'none' : 'circle(' + (far * p).toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px)';
      if (layer.style.clipPath !== shape) {
        layer.style.clipPath = shape;
        moved = true;
      }
    });
    return moved;
  }
  function tick() {
    quiet = draw() ? 0 : quiet + 1;
    if (quiet < REST) requestAnimationFrame(tick);
    else running = false;
  }
  function run() {
    if (!window.gsap) return panel.removeAttribute('data-mwp-circle'); // no interactions engine: leave the layers to the stylesheet
    panel.setAttribute('data-mwp-circle', '');
    quiet = 0;
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  panel.setAttribute('data-mwp-circle', '');
  document.addEventListener('mwp-nav:open', function () {
    begun = false;
    opened = performance.now();
    run();
  });
  document.addEventListener('mwp-nav:close', run);
  MWP.onResize(function () {
    if (menu.open) run();
  });
})();
