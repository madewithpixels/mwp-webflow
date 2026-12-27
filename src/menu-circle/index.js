// Menu as a circle (experiment, 27 Dec 2026): the four colour layers grow out of the burger button and shrink back into it, in place of
// the wave from the top. Staging only: add ?circle to an address to switch it on for that visit, ?circle=0 to switch it off.
// Loaded by one line in src/site/dev-tools.js; nothing in Webflow is changed.
// The Webflow interaction "Menu Wipe" still runs the show: this reads how far down it has moved each layer and draws that as a circle, so its
// timings, eases and the faster close all carry over.
(function () {
  if (!/\.webflow\.io$/.test(location.hostname) || window.__mwpCircle) return;
  window.__mwpCircle = true;
  var bar = document.querySelector('[data-mwp-navbar]'),
    panel = bar && bar.querySelector('[data-mwp-panel]'),
    burger = bar && bar.querySelector('[data-mwp-menu] summary'),
    layers = panel ? [].slice.call(panel.querySelectorAll('[class*="menu-wipe-"]')) : [];
  if (!burger || !layers.length) return;
  var css = document.createElement('style');
  css.textContent = '[data-mwp-panel] > [class*="menu-wipe-"]{transform:none!important;clip-path:circle(0 at 50% 50%)}';
  document.head.appendChild(css);
  var running = false,
    quiet = 0,
    opened = 0; // when the menu was last opened
  function part(layer) {
    var y = window.gsap ? parseFloat(window.gsap.getProperty(layer, 'yPercent')) : 0; // -101 = away, 0 = covering
    return Math.max(0, Math.min(1, 1 + (y || 0) / 101));
  }
  function draw() {
    var b = burger.getBoundingClientRect(),
      moved = false;
    layers.forEach(function (layer) {
      var r = layer.getBoundingClientRect(),
        x = b.left + b.width / 2 - r.left,
        y = b.top + b.height / 2 - r.top,
        far = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + 2, // to the furthest corner
        p = part(layer);
      if (p === 1 && performance.now() - opened < 60) p = 0; // the interaction hasn't drawn its first frame yet
      var        shape = p === 1 ? 'none' : 'circle(' + (far * p).toFixed(1) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px)';
      if (layer.style.clipPath !== shape) {
        layer.style.clipPath = shape;
        moved = true;
      }
    });
    return moved;
  }
  function tick() {
    quiet = draw() ? 0 : quiet + 1;
    if (quiet < 90) requestAnimationFrame(tick); // the close waits for the links to leave first
    else running = false;
  }
  function run() {
    quiet = 0;
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }
  document.addEventListener('mwp-nav:open', function () {
    opened = performance.now();
    run();
  });
  document.addEventListener('mwp-nav:close', run);
  addEventListener('resize', run);
})();
