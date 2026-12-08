// Lenis smooth scroll. The library is bundled in (src/_vendor/lenis, 1.3.23); it used to be a deferred unpkg tag in the Site footer.
// Started once the page has parsed, as before. window.Lenis stays set in case anything else on a page looks for it.
import Lenis from '../_vendor/lenis/lenis.mjs';

window.Lenis = Lenis;
document.addEventListener('DOMContentLoaded', () => {
  window.lenis = new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
    naiveDimensions: true,
    stopInertiaOnNavigate: true,
  });
});
