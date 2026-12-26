// Site-wide scripts: every page, loaded by a deferred tag in the Site footer (after lenis.min.js).
// Order = order they ran in the Site boxes on 7 Dec 2026, then the registered scripts.
// Stays inline in Webflow: shared core, opened-scrolled, scrollbar width, the Home to Estimate view transition,
// frame probe, PageWipeHead (before first paint), the single-pass wipe's pagereveal hook (same reason), the CSS blocks, Lenis / Faulty Terminal tags, the heatmap loader.
import './cookie-consent.js';
import './lenis.js';
import './folio-preview.js';
import './back-button.js';
import './scroll-magnet.js';
import './menu-leave.js';
import './menu-links-off-home.js';
import './project-swipe.js';
import './skip-link.js';
import './split-text-aria.js';
import './contact-bubble.js';
import './portfolio-arrows.js';
import './page-wipe-core.js';
import './page-wipe-click.js';
import './menu-wipe.js';
import './page-pass.js';
import './project-arrow-grow.js';
import './dev-tools.js';
