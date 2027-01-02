// Site-wide scripts: every page, loaded by a deferred tag in the Site footer (after lenis.min.js).
// Order = order they ran in the Site boxes on 7 Dec 2026, then the registered scripts.
// Early code (before first paint) is in src/arrive. Still inline in Webflow: the cookie settings, the held-back Google tags, the terminal's own tag and the heatmap loader.
import './cookie-consent.js';
import '../_shared/core.js'; // skips itself when arrive.min.js has already set it up
import './menu.js'; // before the other menu scripts: it defines menu.open and sends their events
import './terminal-cell-size.js';
import './scrollbar-width.js';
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
import './menu-circle.js'; // before menu-wipe.js: it has to be watching when the interaction starts
import './menu-wipe.js';
import './page-pass.js';
import './sheffield-move.js';
import './project-arrow-grow.js';
import './game-events.js';
import './dev-tools.js';
