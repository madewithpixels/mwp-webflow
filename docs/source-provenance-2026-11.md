# Where the early source files came from (November 2026)

Moved out of README.md on 7 Dec 2026. These files are now in `src/_retired/`; the live scripts were re-cut from the Webflow code boxes on 7 Dec.

| File | Webflow code box it was copied from |
|---|---|
| `src/site/menu-contact-text.js` | Site settings, head: inline script "MenuContactText" 1.0.3 (R-105) |
| `src/site/page-transition.js` | Site settings, footer: the project page slide transition (R-083, R-103) |
| `src/home/contents-device.css`, `.js` | Home page, head: the contents device block, appended after the R-093 block (R-099, R-104). It was one HTML block with two `<style>` and one `<script>`; the original is kept in `archive/contents-device.html` |
| `src/home/ticker-marquee.js` | Home page, footer: the ticker script |
| `src/home/ticker-mask.js` | Home page, written by Codex for R-035; the exact box is not recorded |
| `src/home/pricing-cta-mobile-arrow.js` | Home page, for R-101; the exact box is not recorded |
| `src/home/contact-bubbles.js` | Home page, footer: the fourth `<script>` (R-079) |
| `src/home/custom.js` | The original back-layer parallax. **Not in the Home bundle** until R-029 confirms the site still runs it |
| `src/estimate/estimate-*.js` | Estimate page, footer: five inline scripts (R-106 to R-111) |
| `src/portfolio/project-nav-arrows.css` | The Portfolio Nav component's second code embed (R-038) |

**Not in the repo yet** (R-029): the larger blocks in the Home page head and footer and the Site head and footer. They are in `snapshots/custom-code.json`
as one string each and still need splitting into files here.
