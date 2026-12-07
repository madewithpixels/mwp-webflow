// Lenis smooth scroll (lenis.min.js is deferred, so start it once deferred scripts have run)
document.addEventListener('DOMContentLoaded', () => {
  if (typeof Lenis === 'undefined') return;
  window.lenis = new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
    naiveDimensions: true,
    stopInertiaOnNavigate: true,
  });
});
