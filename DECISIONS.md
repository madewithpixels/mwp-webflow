# madewithpixels website — Decisions

*Retrofitted 24 October 2026 by Claude (Cowork). Harvested from the session notes in the "MWP Website 2026" Claude project, Michael's task list in boss, and Michael's instructions in sessions. Each decision cites its source. Status words are fixed (Proposed · Accepted · Superseded by D-nnn · Rejected) so boss can read them.*

## D-001 · The project docs live in this repo
**Status:** Accepted
**Qualifier:** technical — settled by Claude (night shift), 25 October 2026, under D-096; Michael can reopen it
**Qualifier:** inferred — confirm. Michael added this folder on 24 October 2026 and asked for the boss doc structure; boss's D-103 says Webflow sites keep their docs at `~/Work on MacStudio/Webflow/<site>/`.
**Date:** 24 October 2026
**Source:** Michael's message, 24 October 2026; boss DECISIONS.md D-103.
SCOPE, ROADMAP, DECISIONS and STATUS sit in `mwp-webflow` (GitHub `madewithpixels/mwp-webflow`) beside the site's custom code, rather than in a separate docs-only folder.
**Rationale:** one place for the site's record and its code; D-103 already allows the docs repo to "become, or sit beside," the site's own repo.
**Consequence:** when boss's Webflow projects work (boss R-115) registers madewithpixels, point it at this folder.

## D-002 · The site's custom code moves into this repo and is served through jsDelivr
**Status:** Accepted
**Date:** 24 October 2026
**Source:** Michael's task "ALL custom code served via jsDelivr" (Launch prep); his message of 24 October 2026 ("the custom.js file will eventually hold our custom code and be served via jsDelivr").
The scripts now pasted into Webflow's site and page custom code boxes move into this repo (starting with `custom.js`) and are loaded from jsDelivr.
**Consequence:** script changes become commits, pushes and a jsDelivr version bump instead of edits in Webflow. See D-003 for timing.

## D-003 · Move the code in two steps: the repo becomes the record now, the site switches to jsDelivr at launch prep
**Status:** Accepted
**Qualifier:** Michael, 24 October 2026: agreed the recommendation (switch at launch prep).
**Date:** 24 October 2026
**Source:** Claude's suggestion, 24 October 2026 (with the roadmap order).
**For Michael:** Should the site load its scripts from jsDelivr now, or only at launch prep?
**Options:**
- Now: every tweak during the polish work needs a commit, a push and a cache refresh before you can see it on staging.
- At launch prep (recommended): keep editing in Webflow while the animations are still changing, but copy every script into this repo after each change so the repo is the record. Switch the site over once, near launch.
**Recommendation:** at launch prep, because the motion work still changes the code most days.
**If you don't decide:** agents copy the code into the repo after each change and leave the site loading it from Webflow.

## D-004 · Keep as much as possible in the Webflow Designer
**Status:** Accepted
**Date:** standing (recorded October 2026)
**Source:** Michael, in sessions; account memory for the site.
Native interactions and Designer styles first; custom scripts only where Webflow can't do it (for example clip-path animation on the pricing cards, the bubble morph).

## D-005 · Agents write code changes straight into Webflow's custom code
**Status:** Accepted
**Qualifier:** Michael, 24 October 2026. Changes once D-002's switch to jsDelivr happens: then agents change the repo instead.
**Date:** 24 October 2026
**Source:** Michael ("why can't you put it in custom code?"), 24 October 2026.
Agents write custom code through the Webflow MCP rather than handing Michael snippets to paste. The custom code boxes are replaced whole, so agents always read the current content first.

## D-006 · Styles written by agents stay editable in the Designer
**Status:** Accepted
**Date:** standing
**Source:** the webflow-ui-safe-styling skill; Michael's rules in sessions.
No new class without Michael's approval (name and properties listed first); no combo classes, grid or pseudo-element styles through the MCP; longhand properties only; styles read back after writing.
**Watch out:** the site has its own `mwp-css-nav_*` classes and SmashBurger library copies with the same names. Check `isFromLibrary` before editing one (nav notes, 23 October 2026).

## D-007 · Options before visual changes; Michael decides
**Status:** Accepted
**Date:** standing
**Source:** Michael, in sessions.

## D-008 · Michael publishes and backs up; a check and a backup after every task
**Status:** Accepted
**Qualifier:** boss's publishing trial (D-009) would let agents publish to the staging domain; until then Michael publishes.
**Date:** standing (since 30 September 2026)
**Source:** Michael, "Ask me to check and backup after every task complete"; task-queue notes.

## D-009 · Publishing trial: agents publish only to the staging domain
**Status:** Accepted
**Qualifier:** a trial run from boss (boss D-104, 21 October 2026); Michael decides at the end. madewithpixels after its relaunch is the real test.
**Date:** 21 October 2026
**Source:** boss DECISIONS.md D-104, R-118.

## D-010 · The brand palette doesn't change for contrast scores
**Status:** Accepted
**Date:** 29 September 2026
**Source:** PageSpeed notes, 29 September 2026.
Contrast failures on brand colours are accepted. A raspberry tint on the main heading and larger, bolder brand text were tried and reverted.

## D-011 · Fonts: the Adobe kit carries Soleil only; weights are trimmed after the final legibility pass
**Status:** Accepted
**Date:** 29 September 2026
**Source:** PageSpeed notes, 29 September 2026; task "Finalise font-weight inclusions to complete PSI fixes".

## D-012 · Studio facts for search and schema
**Status:** Accepted
**Date:** 29 September 2026
**Source:** SEO / schema audit notes, 29 September 2026.
Founded 2008; job title "Founder, Lead Designer & Developer"; public email and phone in the schema; project names as listed in the audit.

## D-013 · Landing pages stay out of the sitemap until their copy is written
**Status:** Accepted
**Date:** 29 September 2026
**Source:** SEO audit notes; task "Remember to set them to index in the sitemap before launch".

## D-014 · The canonical address is set at launch, not before
**Status:** Accepted
**Date:** 29 September 2026
**Source:** SEO audit notes; task "set canonical link to https://www.madewithpixels.co.uk".

## D-015 · Work from the Designer, not from staging's old menu build
**Status:** Accepted
**Date:** 23 October 2026
**Source:** nav notes, 23 October 2026.
Michael reverted a Codex rebuild of the open menu. Its `mwp-site-menu-*` classes may still show on staging but are not in the Designer; ignore them.

## D-016 · Home to project pages: a title-and-image morph on trial, the pixel transition as fallback
**Status:** Accepted
**Qualifier:** on trial since 30 September 2026. Michael's open task "Remove pixel page-transition" (R-036) would end the fallback.
**Date:** 30 September 2026
**Source:** task-queue notes (task 5); task "Different page transition".

## D-017 · Scroll animations measure sticky sections as if unstuck, and settle in page order after a jump
**Status:** Accepted
**Qualifier:** technical — settled by Claude, 24 October 2026; Michael confirmed the fix in Chrome, Safari and Firefox.
**Date:** 24 October 2026
**Source:** nav-jump-and-sticky notes.
Fixes the About text showing through behind Pricing after a menu jump. The pattern is reusable on other long scroll-animated sites (Michael has a job to try it on The Art of Factory Records).

## D-018 · The testimonial bubbles fly to the logo with the scroll on desktop, and on a timer on phones
**Status:** Accepted
**Date:** 24 October 2026
**Source:** heart-morph notes; Michael chose "Timed fly-in" and then "it's smoother — we'll leave it there for now".
On iPhone, anything moved in step with the scroll lags a frame behind it, so phones get a one-off timed animation the browser runs itself.

## D-019 · Scroll magnet: sections marked `data-snap` catch a fast scroll at their start (desktop only)
**Status:** Accepted
**Date:** 24 October 2026
**Source:** intro-pin notes (scroll magnet v2.1); Michael chose the catch version.

**Reaffirmed, 23 November 2026:** Michael, asked during the code streamlining whether the magnet could go: "the scroll magnet stays it's fundamental to pacing".

## D-020 · Folio wall images: square crops in WebP at quality 92
**Status:** Accepted
**Date:** 29 September 2026
**Source:** PageSpeed notes; Michael rejected quality 75 as too compressed.

## D-021 · Finish this site as far as possible before SmashBurger; update to its release afterwards
**Status:** Accepted
**Date:** 24 October 2026
**Source:** Michael, 24 October 2026 ("SB isn't finished yet… complete MWP site as far as possible, then finish SB").
The SmashBurger update (R-030) moves to the end of the roadmap. Menu changes that need the new release wait for it.

## D-022 · Fade the testimonial wall's slate background with an overlay
**Status:** Accepted
**Qualifier:** Michael replied “Approved” on 26 October 2026 to the background layer proposal from brief #126. This approves the proposed layer and styling, not acceptance of the unfinished fade.
**Date:** 26 October 2026
**Source:** Michael's task 43612309; his preference for an absolutely positioned layer that fades with the Testimonial Wall animation.
**For Michael:** May I add a slate-coloured layer inside the testimonial wall and fade it away at the animation's end?
**Options:**
- Add the layer: the existing testimonial animation fades the slate background out with the wall.
- Leave it as it is: the background remains until you choose a different treatment.
**Recommendation:** Add the layer, following your stated preference.
**If you don't decide:** I leave the page unchanged until you approve the new Designer style.

## D-023 · Edit the custom code as source files and build it into a few minified bundles now; decide when each one goes live
**Status:** Accepted
**Qualifier:** Michael, 5 November 2026: "yes we can switch each script to jsdeliver as they're ported" (the first option)
**Date:** 5 November 2026
**Source:** Michael, 5 November 2026 ("re-structure not re-write … it seems fundamental"; asked for a local folder with a compiler that minifies and packages for jsDelivr, so the restructure can happen early).
The scripts and styles are now source files in `src/` (site, home, estimate, portfolio). `npm run build` turns each folder into a minified bundle in `dist/`, which is committed because jsDelivr serves it from GitHub (R-117). The restructure keeps behaviour and moves one script at a time onto a small shared core. This does not change D-002; it adds a way to get there in steps.
**For Michael:** Should each script switch to jsDelivr as soon as it has been ported and checked on staging, or all together at launch prep, as D-003 says?
**Options:**
- Switch each script when it is ported and checked (recommended): its Webflow code box becomes one loader line; the others stay inline until their turn. A bad port shows up on its own, and the new tier script (R-102) can go first.
- Everything at launch prep (D-003 as it stands): the repo is the record and the build is ready, but nothing that has been ported runs on the site until the end, so any slip shows up all at once.
**Recommendation:** switch each one as it is ported, because the porting is the risky part and one at a time is how to check it.
**If you don't decide:** nothing is switched. The site keeps loading its code from Webflow, and the repo only holds the source and the build.

## D-024 · Three separate switches for layout, input and performance tier
**Status:** Accepted
**Qualifier:** Michael, 6 November 2026: "your recommendation is fine"
**Date:** 6 November 2026
**Source:** Michael, 6 November 2026 ("right - perf watcher please", "let's go slowly - test as we build"); docs/perf-and-stability-brief.md.
Behaviour that depends on the device is split into three independent switches, all read from `<html>` and from `window.MWPPerf` (src/site/perf.js):
- **Layout** is screen width, the Webflow breakpoints, nothing else.
- **Input** is `data-input="touch|pointer"`, from `(hover: hover) and (pointer: fine)`.
- **Performance tier** is `data-perf="high|mid|low"`, with frame-rate caps of 60, 30 and 25. It starts from device signals, can be forced with `?perf=low|mid|high` (`?perf=auto` clears it), is remembered for the session, and only ever steps down, at most once per session, when measured frame rate stays poor. `?perf-debug` shows an overlay for tuning.
An iPad Air 2 at 1024px gets the desktop layout but a low tier and touch input, which a width test alone cannot do.
**For Michael:** Do you agree with keeping layout, input and performance tier as three separate switches?
**Options:**
- Three switches (recommended): each rule says which question it is asking.
- Width only: simpler, but the iPad Air 2 and weak Android phones cannot be told apart from capable devices of the same width.
**Recommendation:** three switches.
**If you don't decide:** step 1 stays behaviour-neutral (it only sets attributes and reports), so nothing on the site changes.

## D-025 · "Low" means a lite site: still image for the terminal, GSAP animation off, a separate low stylesheet
**Status:** Accepted
**Qualifier:** Michael, 6 November 2026: "I think low is. static image for FT; GSAP anims off entirely which maybe means a separate style sheet. And see where that leaves us".
**Date:** 6 November 2026
**Source:** device tests of the perf watcher (`docs/perf-findings-2026-11-06.md`). On the iPad Air 2, no GSAP plus no Faulty Terminal gave a steady 45 to 59fps; every cheaper option (filters off, Folio or Testimonial rows off, terminal alone) left it at 6 to 22fps in places. Device signals cannot tell an iPad Air 2 from an iPhone 15 on iOS, so low is chosen by measurement (and remembered), not by device specs.
Low mode: (1) the Faulty Terminal is not started and its wrapper shows a still image; (2) every ScrollTrigger and tween is killed before the first scroll; (3) a separate low stylesheet (`html[data-lite]`, loaded only on low) gives the animated sections a designed static layout (About and Pricing first). Mid keeps the full page with the terminal's quality lowered (needs the quality API in the terminal library). High is unchanged.
**For Michael:** (decided) Is a lite site acceptable on weak devices?
**Options:**
- Lite site on low (chosen): weak devices get a simpler, steady site.
- Throttled full site: keeps the animation but stayed at 6 to 22fps on the iPad Air 2 even with the terminal off.
**Recommendation:** lite site on low.
**If you don't decide:** n/a (decided). Until step 4 (automatic trigger) is built, lite runs only when `?perf=low` is in the address.
**Addendum, 6 November 2026 (evening):** steps 1 to 3 are built (MWPPerf 0.4.4). Lite keeps time-based tweens (the hero intro runs) and kills only ScrollTrigger-bound animation. Michael's layout brief is in `docs/perf-findings-2026-11-06.md`. Shadows and blurs: lite strips them, but they are not to be removed on mid/touch generally until tested on very capable iPads and phones (Michael, 6 November 2026); the same rules could be set in Webflow instead. Michael's idea for later: a few simple hard-coded GSAP animations in lite.

## D-026 · Lite is decided by measurement, remembered for the next load, and never swapped under a visitor; capable devices are never demoted
**Status:** Accepted
**Qualifier:** Michael, 12 November 2026: "that fade and jump is awful on the lowly devices. it takes a long time to come in and makes a bad experience worse"; "we shouldn't potentially punish users of capable devices to suit the needs of incapable ones. This is a design portfolio - was always going to be heavy on perf and my audience have capable machines"; and on the Parallels case: "I don't think we should bother adding anything to cater to such an edge case that might have ramifications elsewhere".
**Date:** 12 November 2026
**Source:** iPad Air 2 and a newer iPad tested on staging (full site 5 to 13fps in places, lite 59fps), a fade-reload-jump tried and rejected in 0.5.0, and desktop tests (M1 Mac Studio 100fps and MacBook Air 60fps worst, both high).
(1) A device the watcher finds slow (measured at load with the page at the top, or by the step-down while scrolling) gets lite on its **next load**: remembered in localStorage for 30 days, plus a session flag. The page the visitor is on is never changed. `?perf=auto`, `?perf=high` or `?perf=mid` forget it; `?perf=low` forces lite for a test and remembers nothing. (2) **Not built, on purpose:** a mid-scroll swap (tried in 0.5.0, removed in 0.5.1); lite for slow mouse-driven desktops (a slow reading can be temporary, and the Mac Pro and Parallels slowness is Chrome-specific, Firefox on the same machine ran at 70fps); and any special handling of browsers with no WebGL (Parallels Edge) through lite. (3) Wall shadows follow the tier: on for high, and mid with a mouse; off for low, mid on touch at any width, and tablet width and below. (4) Safari 14 and older is not supported (no `svh`/`lvh`); Michael: not worth fixing.
**Consequence:** a weak device's first visit stays on the full site. Michael accepts that cost. (Amended 12 November 2026, later: the first visit is no longer silent, see (5).)
**Amendment, 12 November 2026 (later), MWPPerf 0.6.0:** (5) The visitor can choose. After the second slow reading, once scrolling has stopped, a small non-blocking pill (not a modal, which would block a struggling device) says "Your machine seems to be struggling. Want a lighter, faster version of the site?" with Switch (reload into lite now, remembered) and Not now (closes it for the session; lite still starts from first paint next visit). Shown at most once per session. In lite a persistent "View the full version" pill returns to the full site; the choice is remembered 30 days (`mwp-full`) and beats every automatic decision, so a capable device flagged by mistake can always undo it, and the offer never appears again for that visitor. Michael's wording and trigger: "after the second". Lite also keeps the Testimonial shadow and blur (0.6.1) and fades the hero copy as the Folio wall comes up (0.6.2); both are static or cheap there.

**Amendment, 26 December 2026, MWPPerf 0.6.9:** Lite now starts only when the visitor presses Switch. "Not now" keeps the full site and is remembered for 30 days (`mwp-full`). Ignoring the question changes nothing: the full site stays, and a slow device is asked again in a later session. This replaces "lite still starts from first paint next visit". Michael: "If the user chooses no - that choice should persist past a refresh"; "if someone ignores the question - change nothing".
**Still open (parked):** the terminal showing its poster when WebGL cannot start, and letting the intro run without it; belongs in the Faulty Terminal brief (`docs/ft-quality-brief.md`, on hold).

## D-027 · Consolidate all custom code now and serve it per page from jsDelivr
**Status:** Accepted
**Qualifier:** Michael, 20 November 2026: "It should ALL be collated, revised, shortened (comments mainly), consolidated and deployed via jsdeliver. I'm happy for per page jsdeliver tags so that code only loads and reaches pages it's necessary on." and "the push, tag, publish workflow is no more fractious than this".
**Date:** 20 November 2026
**Source:** an evening of small pricing fixes (Home footer box over its 50,000-character limit; PricingTabletBand finding the pricing script by a comment; whole-box MCP edits).
Supersedes D-003's timing (switch at launch prep): the switch happens now, page by page, as in `docs/js-consolidation-plan.md`. D-023's "each script switches as it is ported" stands. Once a page is switched, agents change `src/` in this repo, not Webflow (D-005's qualifier). A small inline loader in the Site head holds the release version; a `?mwpdev=1` switch loads from `npm run dev` on localhost for testing before anything is pushed.
**Settled (Michael, 20 November 2026):** (1) the version lives in one place, in the Site head loader; (2) bundles are loaded by jsDelivr tag (`@v1.0.0`), never moved; (3) the estimate tool's repo keeps only the tool's logic ("I feel like that repo can be left with just the logic"); the Estimate page fixes come into `src/estimate/` here. Exception to raise case by case: a fix that changes how the tool itself behaves (the reliable single tap on Next, R-119) is a tool bug, so it moves into the tool when that repo is next worked on.

## D-028 · The shared timing core comes into the consolidation, not after it
**Status:** Accepted (Michael, 23 November 2026: "Shared timing - yes. Continue")
**Qualifier:** Michael, 23 November 2026: "Js - can it be consolidated, streamlined and shortened further - I'm sure I remmeber an earlier chat where you talked about a single timing block or similar. I note multiple script and style tags." He left the order of the work to Claude ("you're the expert").
**Date:** 23 November 2026
**Source:** the 23 November streamlining review: Home alone has about 18 `<style>` tags (about 28k) and about 20 inline scripts (about 74k), with clamp/ease/lerp defined three times and three scripts polling separately for ScrollTrigger.
Amends `docs/js-consolidation-plan.md`, which keeps the shared core ("one scroll dispatcher") as a separate later step. Proposed: while each page's code moves into `src/` bundles, its scripts also move onto one small core: one rAF/scroll dispatcher, one debounced resize, one breakpoint helper (479/767/991/1279, held in `window.MWP`), one "ready" signal (ScrollTrigger built, Lenis up, fonts loaded) and visibility gating. Still restructure, not rewrite (R-117 note): the tuned fixes (sticky re-measure, `mwpPlayInOrder`, Lenis timing, the scroll magnet) keep their behaviour. End state: a small inline first-paint snippet in the head, one CSS link and one deferred bundle per page.
**For Michael:** accept, or keep the core as a separate step after the move?
**Recommendation:** accept: the helpers get merged once instead of moved and then merged again.
**If you don't decide:** the move goes ahead as planned and the core follows it.

## D-029 · New home hero: big wordmark on the left edge, horizontal on landscape screens, vertical on portrait tablet
**Status:** Accepted for desktop and tablet; phone proposed
**Qualifier:** Michael, 24 November 2026: "I think i'm sold - it starts to make sense of the typographic structure elsewhere"; on phone: "Not sure this layout works at phone at all"; on the flush left edge: "i feel like it's the obvious move".
**Date:** 24 November 2026
**Source:** chat with Claude, comparing the centred hero with left-aligned versions from Michael's screenshots (R-221).
The centred lockup goes; it was the only centred thing on the site. Desktop and landscape: heart top-left, tagline and nav top-right, horizontal wordmark bottom-left on the ~220px left edge, subline under the "p", "SCROLL FOR MORE" bottom-right on the subline's baseline (the cue stays: users were seen reaching for the burger, not scrolling). Portrait tablet (Webflow Tablet, 991px and under): the wordmark runs vertically, top to bottom, flush with the heart's left edge, the "p" descender hanging into the margin; heart, wordmark and subline evenly spaced. This matches the big bottom-left titles ("Work") and the top-to-bottom vertical labels elsewhere. The nav moves from top-right in the hero to top-left below it, animated (R-225). The colours get a 5% saturation boost (Michael: "note the 5% bump in saturation"), applied site-wide, with Faulty Terminal's background changed to match (R-227).
**For Michael:** phone. Proposed: the horizontal layout at full width, no tagline, since the vertical one depends on a phone's unstable height and breaks with larger system text.
**If you don't decide:** phone keeps the current hero until R-221 reaches it.

## D-030 · The colour lab is a separate dev bundle, kept out of the launch code and the Webflow boxes
**Status:** Proposed
**Qualifier:** Michael, 27 November 2026: "it's a big chunk of work that will delay launch. let's put the code in the mwp-webflow repo and serve it via jsdeliver for use in phase 2. Then clean up those scripts."
**Date:** 27 November 2026
**Source:** chat with Claude, building the light-mode colour panel (R-228).
The panel is its own bundle (`src/lab`, built to `dist/lab.min.js`, about 19 kB), so it never joins the site, home or perf bundles. It runs only on `*.webflow.io` and only with `?lab`, and a small loader (in `docs/colour-lab.md`) loads it from jsDelivr, pinned to a commit. It was tried first as a pasted script (over the footer's character limit) and then as six compressed registered scripts; both were dropped because the compressed copies are hard to read and maintain and add requests on the live domain. Nothing is loaded for it today.
**For Michael:** confirm, or say if you'd rather keep the lab out of this repo.
**If you don't decide:** it stays as above, unloaded, until phase 2.
