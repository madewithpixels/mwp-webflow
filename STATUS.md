# madewithpixels website — Status

**Reviewed at commit:** 16fe86f (10 November 2026). Docs match the log up to R-142; the ROADMAP's duplicate items are folded (see the entry below).

## 1 January 2027, 17:30 — Claude with Michael — Hero H1 comes back after the nav, on staging (R-030)

- **Reported:** Michael: scrolling back up, the hero H1 "jumps back into place. Let's time that animation so it comes back in after the nav has moved back to the right".
- **Cause:** the H1's fade followed the scroll (Hero Fade Out Desktop), while the nav's return is a timed slide, so the H1 was back before the nav had left its place.
- **Changed (Webflow Interactions only, no code):** the H1's fade and its "hidden once faded" step moved from Hero Fade Out Desktop (i-7bbab732) to the start of Hero Nav Slide Desktop (i-bb6058e4). Down: H1 fades over 0.2s, then the nav slides over 0.6s. Up: the same in reverse. Everything else in both read back unchanged.
- **Also changes:** the nav starts its slide left 0.2s later than before, on landscape phones too. The H1 starts to fade slightly further down the page than it did.
- **Published:** staging only.
- **Checked how:** Chrome on the Mac, staging Home: slow scroll and instant jumps both ways, menu to a section and Home, Home opened from another page, scrolling before the intro ends, page load, and a 756 x 340 frame (H1 not shown there; nav slides as before). **Not checked:** Safari, Firefox.
- **Needs Michael:** a look on staging, then a yes for www.
- **Rollback:** Webflow backup "Before hero H1 return timing - 1 Jan 2027".

## 1 January 2027, 17:10 — Claude with Michael — No-JavaScript nav slide on staging (R-030)

- **Pin:** Home head home-nojs.min.css `b716aa2` (was `3529d2f`). Nothing else changed in that box.
- **Published:** staging only, by Claude, with Michael's go-ahead. Not on www: `6effbde` (site.min.js), `b21f97e` (home.min.css), `b716aa2` (home-nojs.min.css).
- **Checked how:** Chrome on the Mac, staging Home with scripts off at 1280, 756 and 820px: slides both ways at the first two, still at the third, Pricing link and the menu's card. **Not checked:** Safari.
- **Needs Michael:** a yes for www.

## 1 January 2027, 17:05 — Claude with Michael — Without JavaScript the nav slides left too, ready to ship (R-030)

- **Asked:** Michael, on landscape: "better". Then, on the no-JavaScript page: "the nav button can't move. Is there a CSS only fix?"
- **Changed:** `src/home-nojs/index.css`. Past the hero the buttons slide to the left, and back again at the top, at the widths where they do with JavaScript. The menu's card hangs from the burger on either side. Visitors with JavaScript never load this file.
- **Pin to move:** Home head, the home-nojs.min.css line inside noscript, from `3529d2f` to the new commit.
- **Checked how:** staging Home in Chrome on the Mac in a frame with scripts off, at 1280 x 760 and 756 x 340: slide both ways, a menu link, the card on both sides. **Not checked:** Safari.
- **Stays still (top right):** browsers that can't tie an animation to the scroll, such as Firefox; visitors who ask for reduced motion; tablets and upright phones, as with JavaScript.
- **Rollback:** the pin back to `3529d2f`.

## 1 January 2027, 16:55 — Claude with Michael — Landscape burger fix on staging (R-030)

- **Pin:** Home head home.min.css `b21f97e` (was `edc899b`). Nothing else changed in that box.
- **Published:** staging only, by Claude, with Michael's go-ahead. www still has `ad2e874` (site.min.js) and `edc899b` (home.min.css).
- **Checked how:** Chrome on the Mac, staging Home in a 756 x 340 frame: no move when the menu opens or the cross closes it, one slide to About, one back to Home. **Not checked:** a real phone.
- **Needs Michael:** try staging on a phone held sideways, then a yes for www.
- **Rollback:** the pin back to `edc899b`.

## 1 January 2027, 16:50 — Claude with Michael — Landscape phones: the burger stays put when the menu opens, ready to ship (R-030)

- **Reported:** Michael, on landscape: "opening the nav from the hero moves the button left immediately. clicking a link moves it again."
- **Cause:** a rule from 24 December moved the button to the left while the menu was open, to keep it off the menu's second column. The new menu lets go of it as soon as it starts to close, so it snapped back right and then slid left with the page. The landscape menu is one column now, so the rule has no job.
- **Changed:** the rule is out of `src/home/index.css`. Nothing else.
- **Pin to move:** Home head home.min.css, from `edc899b` to the new commit.
- **Checked how:** staging Home in Chrome on the Mac, in frames of 756 x 340, 667 x 375 and 568 x 320, with the rule cancelled: no move on opening or closing, one slide to About and one back, button clear of the words. **Not checked:** a real phone.
- **Rollback:** the pin back to `edc899b`.

## 1 January 2027, 16:30 — Claude with Michael — Burger slide fix on staging (R-030)

- **Pin:** Site footer site.min.js `6effbde` (was `ad2e874`). Read back: nothing else changed.
- **Published:** staging only, by Claude, at Michael's instruction ("publish it", "staging only"). Not on www yet.
- **Checked how:** Chrome on the Mac, staging Home at desktop width: About, Home and Contact from the menu, the cross and burger in the same place in every frame, no script errors. **Not checked:** Safari, landscape phones.
- **Rollback:** the pin back to `ad2e874`.

## 1 January 2027, 16:25 — Claude with Michael — The burger slides again when a menu link crosses the hero, ready to ship (R-030)

- **Reported:** Michael: going from About to Home and back with the menu, the burger "stays in place then jumps as soon as the menu closes".
- **Cause:** the new menu has a second button, the cross, drawn over the burger. The closing menu stays drawn for a second, and the cross stood still in it while the burger slid across underneath.
- **Changed:** `src/site/menu.js`: the cross follows the burger until the menu has gone.
- **Pin to move:** Site footer site.min.js, from `ad2e874` to the new commit. Nothing else.
- **Checked how:** www in Chrome on the Mac with the fix added in Claude's own tab: cross and burger in the same place in every frame sampled, 1577px to 194px and back. The built file passes the menu checks on the local replica, popovers on and off. **Not checked:** staging, Safari, landscape phones.
- **Rollback:** the pin back to `ad2e874`.

## 1 January 2027, 15:45 — Claude with Michael — SmashBurger page has its code, ready for staging (R-030)

- **Pins:** SmashBurger page head workbench.min.css and footer workbench.min.js, both `ac1d300` (shipped by Michael; the files match the tested ones).
- **In Webflow:** Michael put the page in a new Lab folder (`/lab/smashburger`) and made it a draft for now, so no publish includes it. Nothing links to it. Site code not touched.
- **Needs Michael:** when he wants it up, take it off draft and publish staging only. Claude then checks the page before www.

## 1 January 2027, 15:40 — Claude with Michael — SmashBurger workbench page, draft, ready to ship (R-030)

- **Asked for:** Michael, of moving the workbench here and updating the Component Library: "you can do both".
- **Added in Webflow:** a draft page, SmashBurger (`/smashburger`), pasted from the public workbench. 85 new classes, all `wb-` or `sb-nav`, none numbered, all used on this page only. It keeps its own plain header, because the site's floating menu would cover the controls; "Made by madewithpixels" goes to Home. Eleven `wb-` classes have their own font, colour and spacing so the site's H1, H2 and paragraph styles don't apply.
- **Added in the repo:** `src/workbench/` (script and CSS for that page), and a line in README. Nothing else changed.
- **Checked how:** the public workbench in Chrome with this site's CSS and scripts added: same positions as the original at 1440, 1100, 800 and 390px, scroll lock and section links work with Lenis, no script errors. The built script passes the workbench's tests. **Not checked:** the page itself, as it isn't published.
- **Needs Michael:** ship, then send the commit id. Claude adds the two page tags and takes the page off draft; Michael publishes staging.
- **Rollback:** delete the page, or the Webflow backup "Before SmashBurger workbench page", 15:25.

## 1 January 2027, 11:35 — Claude with Michael — Menu fallback live on www (R-030)

- **Published:** www, by Michael, 11:33. Live pins: site.min.css and site.min.js `ad2e874`; the rest as in the 10:45 "live on www" entry.
- **Checked how:** Chrome on the Mac, www: all 47 published pages have the new files, and the menu opens. **Not checked:** a real iOS 16 device, Firefox, a screen reader.
- **Rollback:** both pins to `ff3676c`.

## 1 January 2027, 11:30 — Claude with Michael — Menu fallback on staging (R-030)

- **Pins:** Site head site.min.css and Site footer site.min.js `ad2e874` (both were `ff3676c`). Read back: nothing else changed.
- **Published:** staging, by Michael, 11:25. Not on www yet.
- **Checked how:** Chrome on the Mac, staging: all 47 pages have the new files. Home at 1400px as normal, and at 1400 and 390px with popovers switched off: opens, close button over the burger, Escape, scroll lock with Lenis, section links, no script errors. **Not checked:** a real iOS 16 device.
- **Rollback:** both pins to `ff3676c`.

## 1 January 2027, 11:20 — Claude with Michael — The menu opens in browsers without popovers, ready to ship (R-030)

- **Changed:** Michael: "Yes let's build the fallback". Safari 16 (iPhone 8 and X can't go further), Chrome 113, Firefox 124 and older don't know popovers, so the burger did nothing there. `src/site/menu.js` now opens and closes the panel itself in those browsers; the CSS in `src/site/index.css` reads `data-mwp-open` where it reads `:popover-open`. Newer browsers run as before.
- **Pins to move:** Site head site.min.css and Site footer site.min.js, both from `ff3676c` to the new commit.
- **Checked how:** local replica in a real Chrome 112 and in current Chrome: same behaviour in both (scroll lock, Lenis, Escape, section jumps, reopening, leaving for Home, reduced motion) and the same look by eye. Current Chrome against the last release: no visible difference. **Not checked:** staging, a real iOS 16 device.
- **Rollback:** both pins to `ff3676c`.

## 1 January 2027, 10:45 — Claude with Michael — New menu and hero fixes live on www (R-030, R-055)

- **Published:** staging and www, by Michael, 10:39. He took a Webflow backup too.
- **Live pins:** site.min.css and site.min.js `ff3676c`; arrive.min.js `31f074a`; home.min.css and home.min.js `edc899b`; home-nojs.min.css `3529d2f`.
- **Checked how:** Chrome on the Mac, www: all 47 published pages have the new menu and these files, with no embed; the menu opens, Pricing lands in place, and a refresh a third of a screen down keeps the nav at the right with the wordmark in straight away. New Menu Test, Sheffield and CV all give a 404. **Not checked:** Firefox, a screen reader.
- **Left over:** the component "SB Header - new menu test" and the draft page New Menu Test.
- **Rollback:** the Webflow backup "Grace" of 09:39 is the site before today's work.

## 1 January 2027, 10:40 — Claude with Michael — Menu code runs from src, embed removed, on staging (R-030)

- **Pins:** Site head site.min.css `ff3676c` (was `6f86224`); Site footer site.min.js `ff3676c` (was `aa5552d`). Both blocks read back: nothing else changed.
- **Changed in Webflow:** the Offscreen embed is out of SB Header. The small style embed inside the menu panel is an older one and stays.
- **Published:** staging, by Michael. Not on www yet.
- **Checked how:** Chrome on the Mac, staging: all 47 published pages have the new files, the new menu and no embed. Home, Halstead Glass and Estimate at 1645px, Home in a 390px frame: circles, cross over the burger, Escape, scroll lock, cookie banner, links to Home sections, no script errors. **Not checked:** Safari and phones since the move, Firefox, a screen reader.
- **Rollback:** as in the entry below.

## 1 January 2027, 10:45 — Claude with Michael — SmashBurger menu code moved into src, ready to ship (R-030)

- **Changed:** Michael: "the CSS and script for the new menu go in the /src deploy". The script is the new `src/site/menu.js` (site.min.js); the CSS is at the end of `src/site/index.css` (site.min.css). Same code as the embed, laid out for reading.
- **Added:** if the menu is opened before the script has arrived, it is opened again properly once the page is ready. It needed this because the code no longer sits beside the menu.
- **Removed:** the two rules that hid Safari's triangle on the old `<summary>` burger.
- **Pins to move:** Site head site.min.css (from `6f86224`) and Site footer site.min.js (from `aa5552d`) to the new commit. Site CSS had not changed since `6f86224`, so nothing else comes along.
- **Then:** take the Offscreen embed out of SB Header. If both are there, the first to run wins and the other does nothing.
- **Checked how:** local replica in Chrome, embed against bundle: same pixels opening, open and closed at 1440, 820, 740 and 390px, same behaviour, cookie banner and no-JavaScript. **Not checked:** staging.
- **Rollback:** put the embed back (code in the SmashBurger repo, Claude outputs/MWP menu trial/header-embed.html), site.min.css `6f86224`, site.min.js `aa5552d`.

## 1 January 2027, 10:30 — Claude with Michael — Menu, round dots, wordmark and nav fixes all on staging (R-030, R-055)

- **Pins now:** Site head arrive.min.js `31f074a`; Site footer site.min.js `aa5552d`; Home head home.min.css and Home footer home.min.js `edc899b`. Nothing else moved.
- **Published:** staging, by Michael: "looks good". Not on www yet. New Menu Test is a draft and gives a 404 on staging.
- **Checked how:** Chrome on the Mac, staging, real refreshes with #pricing in the address. At 1440px in a frame: nav stays at the right at 0, 0.3, 1 and 1.6 screens, and at the left at 1.8. At full window: wordmark in by 1.4s at 0.3 screens; at the top the heart plays and the wordmark follows it. Round dots, menu opens. **Not checked:** Safari and phones for these refreshes, Firefox, a screen reader.
- **Rollback:** arrive.min.js `4f8d409`, home.min.css `b768106`, home.min.js `f37e5da`. Menu: the Webflow backup "Grace" of 09:39, which also puts all four pins back.

## 1 January 2027, 10:25 — Claude with Michael — Refreshed in the hero, the nav stays at the right, ready to ship (R-055)

- **Since the last entry:** Home's two pins moved to `edc899b` and Michael published staging: "the delay is gone but now the nav opens over the top of the heart on the left again, an issue we fixed yesterday".
- **Why:** the nav moves left at 1.7 screens (2.7 on phones held sideways), as the hero fades. `src/arrive/opened-scrolled.js` took it as left from 0.12 of a screen, or whenever the address had a #. Yesterday's fix only covered the top 0.12.
- **Changed:** on Home the nav counts as left only past the point where the Hero Nav Slide moves it, and a refresh or Back goes by the saved position, not the #. Opening a # link fresh still starts at the left. Other pages are unchanged.
- **If the Hero Nav Slide's trigger changes,** change the two numbers in `navLeft` with it.
- **Pin to move:** Site head arrive.min.js from `4f8d409` to the new commit.
- **Checked how:** the slide points measured on staging in Chrome; old and new script run against 16 simulated page loads. **Not checked:** staging.
- **Rollback:** arrive.min.js to `4f8d409`.

## 1 January 2027, 10:15 — Claude with Michael — Round dots in the hero strapline, no wordmark wait on a # refresh, ready to ship (R-055)

- **Changed:** Michael: "remove the scrip that makes the dots in the home page apps-web-social into squares". The CSS that drew the squares is out of `src/home/index.css`; the dots are the text's own middle dots again.
- **Changed:** Michael: "there's a delay to the wordmark coming in [...] can we remove that pause for this specific refresh case?" When Home is refreshed part-way down the hero with a #section in the address, the heart skips its animation but the wordmark still waited for it. New `src/home/hero-no-wait.js` starts the wordmark at once, with its usual fade. At the very top the heart still plays and the wait stays.
- **Also touched:** `src/_shared/finish-hero.js` (the timeline lookup is shared by both helpers; finishHero does the same as before), so `dist/sheffield.min.js` rebuilds too. Its pin does not move.
- **Pins to move:** Home head home.min.css (from `b768106`) and Home footer home.min.js (from `f37e5da`) to the new commit.
- **Checked how:** the built code run during real refreshes on staging in Chrome, 1988px, a third of a screen down with #pricing: wordmark fully in at 1.25s (was 4.6s). Round dots previewed the same way. **Not checked:** the shipped files on staging, Safari, Firefox, phones.
- **Rollback:** home.min.css to `b768106`, home.min.js to `f37e5da`.

## 1 January 2027, 09:45 — Claude with Michael — SmashBurger menu built into SB Header, on staging (R-030)

- **Changed in Webflow:** SB Header (50 instances, all three variants kept): the menu is now a native popover opened by a button, with a second button over the burger to close it. The Offscreen embed holds the new menu code in place of the Navbar Light 0.2.9 CDN loader. The old hidden settings block is gone. No new classes.
- **Pin:** Site footer: site.min.js `aa5552d` (was `f57209d`). Nothing else changed.
- **Also:** the temporary script on New Menu Test is removed; the site script covers it.
- **Published:** staging, by Michael. Not on www.
- **Checked how:** Chrome on the Mac, staging: all 47 published pages carry the new header and script and none of the old loader; Home, Halstead Glass and Estimate at 1988px, Home in a 390px frame. Opening, closing by cross and Escape, scroll lock, cookie banner and preferences, leaving a project page for Pricing. Five menu section links on Home land on the same pixel as www with the old menu. Michael on staging: "looks good". **Not checked:** Firefox, a screen reader.
- **Before publishing to www:** set New Menu Test to draft, or delete it and its trial component.
- **Rollback:** the Webflow backup "Grace" of 1 January 2027, 09:39. To undo by hand, site.min.js alone can go back to `f57209d` only with the old header.

## 1 January 2027 — Claude with Michael — Scripts ready for the new SmashBurger menu (R-030)

- **Changed:** `src/site/menu-circle.js` and `src/site/menu-links-off-home.js` find the burger by `[data-mwp-trigger]` as well as `summary`, because the new menu's burger is a button. Both work with the old menu and the new one.
- **Pin:** Site footer: site.min.js moves from `f57209d` to this commit. Nothing else changes.
- **Checked how:** both menus on a local replica in Chrome, with the built site bundle: same pixels for the colour circles, and the same behaviour when leaving for a Home section. **Not checked:** this build on staging.
- **Next:** change the open and close parts inside SB Header, then check staging. The trial is at /new-menu-test on staging.
- **Rollback:** site.min.js to `f57209d`.

## 30 December 2026, 19:58 — Claude with Michael — Game round 5 live on www (faulty-terminal 1.20.0)

- **Changed:** Michael: "let's just push it and launch it". The heart folds out into an arrow ship as play begins; black holes can be hidden in (a bomb gets you out; sucked in or too slow and the cannon is gone); high scores by desktop, tablet, mobile, controller and keys as well as everyone's. The shared table was upgraded first and kept its scores.
- **Pin:** Site footer: faulty-terminal `1.20.0` with its new integrity hash. Nothing else changed.
- **Published:** staging, then www, by Claude. The draft Sheffield page stayed off www.
- **Checked how:** Chrome on the Mac, staging: high score tables, start of a run, about 100 frames a second, no errors. The GA4 game events (`src/site/game-events.js`) read the same address and fields as before; checked by reading the code, not in Analytics. **Not checked:** a full run or a black hole on the real site, Safari, Firefox, phones, a real controller.
- **Rollback:** footer to `1.19.1` with `sha384-4dkbosB2fgYzjKhqWr4gT0H2KgvY02rLmJhqyKtJbrKkW5j2P+1rvsqH/KKGFYVC`. The score table can stay as it is.

## 28 December 2026, 23:59 — Claude with Michael — The game has a shared high score table, live on www

- **Changed:** Michael: "yes set it up". The hidden game's top 8 is now shared by everyone, kept in Cloudflare (`faulty-terminal-scores`, a Worker and a D1 database; code and commands in the faulty-terminal repo, `scores-worker/`). Its address is `gameScores` in `src/arrive/terminal-settings.js`. If it can't be reached, scores stay in the visitor's browser as before.
- **Stored:** three initials, score, level, time and a random run number. Nothing else about the player.
- **Pin:** Site head: arrive.min.js `61d8454` (was `3116061`). Nothing else changed.
- **Published:** staging, then www, by Claude.
- **Checked how:** Chrome on the Mac, staging: a real run, initials entered, saved and shown in the table marked WORLD. **Not checked:** a second person's device, Safari, Firefox, phones.
- **Rollback:** arrive.min.js to `3116061`; the game goes back to scores in each browser.

## 28 December 2026, 23:50 — Claude with Michael — faulty-terminal 1.19.1 live on www

- **Changed:** Michael: "just get it live". Fixes the known fault in the entry below (the "Thanks" cut-out after a resize during the game). The soundtrack is 2.4 MB instead of 4.2 MB.
- **Pin:** Site footer: faulty-terminal `1.19.1` with its new integrity hash. Nothing else changed.
- **Published:** staging, then www, by Claude.
- **Checked how:** the resize in a local browser: every letter back to the same pixel as a fresh measure. Staging, Chrome on the Mac: open, title screen, quit; the soundtrack is served and decodes to 149 s. **Not checked:** the resize on the real site, the soundtrack by ear, Safari, Firefox, phones.
- **Rollback:** footer to `1.19.0` with `sha384-hV6d3FkrkBi5cxnR8t11x9GLvOAuM8ReZZ4i3JQ8uJPaDSjhN/qo8hVZnYGbT3LZ`.

## 28 December 2026, 23:45 — Claude with Michael — Game round 4 live on www, success pages at 20px characters (faulty-terminal 1.19.0)

- **Changed:** Michael: "let's launch that". The hidden game is now faulty-terminal 1.19.0. Contact Success and Estimate Success: terminal characters 20px (was 30px) in `src/site/index.css`, digit size 1.2 (was 1.1) in the component's Advanced options, so the game's opening zoom has somewhere to go. Privacy and the 404 keep their sizes.
- **Pins:** Site footer: faulty-terminal `1.19.0` with its new integrity hash. Site head: site.min.css `814c759` (was `50f0fb9`). The rest unchanged.
- **Published:** staging, then www, by Claude.
- **Checked how:** Chrome on the Mac, 1988 wide. Staging: both success pages, zoom in, title screen, a few seconds of play, quit, page restored; soundtrack loads; about 100 frames a second; Home, 404, Estimate, Privacy and one project page look right. www: both success pages on the new version, game opens. **Not checked:** Safari, Firefox, phones, a real controller, a full run.
- **Known fault:** if the window changes size (or a phone is turned) during the game, the "Thanks" cut-out comes back about a fifth too big and off centre until the page is reloaded. The heading is measured while the launcher has it scaled up. To fix in faulty-terminal.
- **Rollback:** footer to `1.18.1` with `sha384-b/RtWEDkSlLJoW/pZTchaJZjsXoFLBKV85IGmb3TVJG3YIplpeqZvWuBBm7yRNPM`; head site.min.css to `50f0fb9`; digit size 1.1 on both pages.

## 28 December 2026, 00:20 — Claude with Michael — The terminal now comes from Cloudflare, not jsDelivr (R-231)

- **Changed:** the React Bits licence lets the terminal be used in a website but not redistributed, so its GitHub repo is now private and the built file is served from Cloudflare. Same 1.18.1 file, byte for byte, same integrity hash. Nothing looks different.
- **Pin:** Site footer: `https://faulty-terminal.madewithpixels.workers.dev/1.18.1/faulty-terminal.min.js`. The game file loads from beside it. This repo's own bundles still come from jsDelivr.
- **Published:** staging, then www at about 00:15, by Claude on Michael's "Get it all done". Michael's own Site head edit of 00:04 (interaction maps and cookie withdrawal) went live with it; he confirmed it was his.
- **Also moved:** the MWP Component Library, from 1.12.3 to 1.18.1 (its unpublished Webflow edits since 19 November went out with that publish). boss has the new build too, as its own copy.
- **Checked how:** Chrome on the Mac, 1988 wide. Staging: arriving on Home from a project page, no black frames and no script errors; the 404 text; the game to its title screen. www: all 47 pages point at Cloudflare. **Not checked:** Safari, phones.
- **Still open:** old copies of the terminal are probably still in jsDelivr's cache. Asking them to remove those would finish the job.
- **Rollback:** the jsDelivr address no longer has a public repo behind it, so roll back on Cloudflare: change `1.18.1` to `1.18.0` in the footer, with hash `sha384-dfYF1jzRAaPiRQoOwFO2QsoWpZKQJEO6lw6rZ/VECzD20T7ofYCNitKTdQbmisLH`.

## 27 December 2026, 23:50 — Claude with Michael — Terminal's black flash fixed in faulty-terminal itself, workaround removed, live on www (R-055)

- **Changed:** the fix now lives in the library: faulty-terminal 1.18.1 draws its last frame again whenever a resize wipes the canvas. Michael shipped the removal of `src/home/terminal-start-size.js` as `8176332`.
- **Pins:** Site footer: faulty-terminal `955006a` (branch `fix/resize-no-black`, was `c3a06a5`), with its new integrity hash. Home footer: home.min.js `8176332` (was `938bcfe`).
- **Published:** staging by Claude; **live on www since 23:50**, both pins together. Michael, 23:50: "let's merge everything and get that live".
- **Merged:** `fix/resize-no-black` into `game/roadmap-v2` (with Michael's OST files, `7a9ce68`), and that into `main` ("the game branch can come into main too"). Both are at `50b7138`. The built files are the same as the live pin's, so the pin stays at `955006a`.
- **Checked how:** Chrome on the Mac, 1988 x 1069, every frame read. Arriving on Home from a project page and from Estimate: no black frames (www with the workaround switched off: one). Page width changed step by step, 43 sizes: none (www: 82 black in 93 size changes). The "Thanks" text on /contact-success shows and the game opens to its title screen. www after publishing, from a project page: no black frames. **Not checked:** Safari, Firefox, phones, a real window-edge drag, playing the game.
- **Michael's checks:** "checks done" (Michael, 23:53), after being asked to look at Safari and phones. He reported no problems.
- **Needs Michael:** nothing for this fix.
- **Rollback:** Home footer to `938bcfe`; Site footer to `c3a06a5b6b64dffade1d662ac8cbfb26457606fb` with `sha384-dfYF1jzRAaPiRQoOwFO2QsoWpZKQJEO6lw6rZ/VECzD20T7ofYCNitKTdQbmisLH`.

## 27 December 2026, 23:18 — Claude with Michael — Evening's work live on www, nojs address working, and the terminal's black flash fixed (R-055, R-235)

- **Changed:** Michael, 23:07: "everything can go live - including updating the CF hosted version of noJS". Then: "coming from a privacy or estimate page back to home there's a black flash in Faulty Terminal just as it initialises before it draws anything"; "it happens when coming from project pages too"; "Doesn't happen at all in safari though!" At 23:23: "Everything can go live".
- **Live on www, 23:08:** everything in the entries below, from 22:40 on. Pins: site.min.css `50f0fb9`, home.min.css `7a6f572`, site.min.js `b030261`, home.min.js `5739426`, arrive `3116061`, home-nojs `6ffd306`.
- **C.V.:** stays a draft while Michael thinks about the copy (staging only). Claude took the draft setting for a leftover and published the page to www for about two minutes (23:11 to 23:13). It is a 404 there again and out of the sitemap.
- **CSS-only page:** `css-only/` now has the quieter form outlines and the square dots. Uploaded through the Cloudflare dashboard (Pages, `madewithpixels-nojs`, production). **`nojs.madewithpixels.co.uk` works:** Active, with its certificate, and still kept out of search engines.
- **Black flash, cause:** on windows above about 1.1 million pixels the terminal draws its first still frame below full size, then goes to full size when the heart animation starts. Resizing a canvas wipes it, and the next draw is a frame later.
- **Black flash, fix:** `src/home/terminal-start-size.js` has the first frame drawn at full size, then puts the limit back once the animation has started. home.min.js `938bcfe`, **live on www since 23:24**. The proper place is the faulty-terminal library (draw straight after a resize): brief in the project note `claude/ft-black-frame-brief-2026-12-27.md`. This file can go then.
- **Checked how:** Chrome on the Mac, every frame recorded arriving on Home from a project page, Privacy and Estimate. www before: one black frame. Staging: none at 2044, 1440, 820 and 393 wide. www after: none at 2044. The CSS-only page at its new address: menu, Pricing and Contact links, fonts, images and share image all work. www: 44 sitemap pages answer and have the new styles, 40 of 40 project pages have the line. **Not checked:** the flash by eye on Michael's screen, Safari and Firefox after the fix, a real phone.
- **Needs Michael:** decide who does the faulty-terminal brief. The Cloudflare mirror of the site's own files (only used if jsDelivr is down) is behind: `git pull`, then `npx --yes wrangler@4 deploy`, in the repo folder. (The Cloudflare dashboard's uploader refuses it: several JavaScript files.)
- **Rollback:** Home footer to `5739426`. For www, the pins in the 22:40 entry's rollback line.

## 27 December 2026, 23:04 — Claude with Michael — Quieter form outlines that light up on focus, "Hello." unclipped, square dots, on staging (R-055)

- **Changed:** Michael: "i like these field 'outlines' but lets have a desaturated version that gets the bright highlight on focus - ideally with a nice spin animation for the colours"; "I've set these chars to mask in GSAP - find the custom code in /src that fixes the clipping and add this header"; "the dots should be square".
- **Form outlines (Home contact and Estimate):** at rest, muted colours in the Designer: class `MWP Field Wrap`, gradient `#94606d, #a98778, #4f7a73` (was `#e03a5c, #f77a58, #1c8675`). On focus the bright outline fades in, its colours run once round in 1.8s and stop exactly where the old outline was. `src/site/index.css`, because it is a second layer over the Designer's, which a class can't add. Reduced motion: fade only.
- **"Hello.":** `.contact-header` added to the split-letter clipping list in `src/site/index.css`. No letter moved.
- **Hero strapline:** the two dots are now drawn as squares (`src/home/index.css`). The text is still a middle dot: Apercu has no square, and iPhones can show the usual ones as emoji.
- **Pins:** site.min.css `50f0fb9`, home.min.css `7a6f572`.
- **Published:** staging only, by Claude. Not on www.
- **Checked how:** staging in Chrome on the Mac: fields and "Hello." at desktop, 820 x 1060 and 393 x 743; the outline mid-spin, at the end and after leaving a field; the hero at desktop and 393 x 743. The site head was compared character by character: only the version changed. **Not checked:** the Estimate fields by eye (they are on its last step), Safari, Firefox, a real phone.
- **Not changed:** the CSS-only page (`css-only/`) still has the bright outlines and round dots.
- **Rollback:** pins to `b030261` and `3116061`; the gradient back to the old colours above.

## 27 December 2026, 22:55 — Claude with Michael — Line on every project page, circular menu built in, C.V. from 2008, on staging (R-055)

- **Changed:** Michael, 22:37, answering four questions: "1. yes 2. yes 3. change CV to 2008 4. yes" (the line on every project page; build the circular menu in; the C.V. date; remove and re-add the nojs address in the morning if it still shows the error).
- **Line:** now a Webflow component, "Project Page Line", after Project Wrapper on all 40 project pages and on the draft "Project Page" template. Edit it once and every page follows. The wipe between projects leaves it where it is.
- **Circular menu:** `src/site/menu-circle.js`, on every page. It still follows the "Menu Wipe" interaction, so timings are changed there. In code because an interaction can't aim a circle at a button that moves. Falls back to the old wave where it can't be drawn. The `?circle` test and `src/menu-circle/` are gone.
- **C.V.:** "2008-Present". Quba still says 2002-2009, so the two overlap by a year; Michael to say if that is right.
- **Found on the way:** a menu link from another page (such as Contact) could land in the wrong place on a slow load, because the page was still growing after the landing. `scroll-order-and-menu-jump.js` now keeps to the section until the page has settled, or the visitor touches, scrolls or types.
- **Pins:** site.min.css and site.min.js at `b030261`; home.min.js at `5739426`; the rest as in the 22:40 entry.
- **Published:** staging only, by Claude. Not on www.
- **Checked how:** staging in Chrome on the Mac. Line: on 40 of 40 pages; in place during the wipe, next and previous. Menu: 10 fresh loads at 5 sizes and page types, closing part-way, and reduced motion (simulated). Landing, with four Home pages loading at once to slow them down: 6 of 12 wrong before, 10 of 12 wrong with a first attempt (`4eca4e3`, replaced), 0 of 8 wrong now; 8 of 8 single arrivals right at desktop, tablet and phone sizes; a visitor who scrolls away is left alone. **Not checked:** a real phone or tablet, Safari, Firefox.
- **Needs Michael:** try it on his phone and a tablet, read the C.V., then publish to www.
- **Rollback:** Site head and Site footer pins to `3116061` and `1477ec7`, Home footer to `3116061`; delete the "Project Page Line" instances (or hide the component's contents).

## 27 December 2026, 22:40 — Claude with Michael — Contact in place under Testimonials, C.V. page, tablet fixes, and two experiments, on staging (R-055, R-235)

- **Changed:** Michael sent six jobs at 22:03 and two more at 22:16, quoted in the project note `claude/six-jobs-2026-12-27.md`.
- **Testimonials to Contact (tablets and phones):** `src/home/contact-under.js`. Contact waits in place, the wall scrolls off it, and "Hello" ripples in as the wall's edge passes. Page length unchanged; menu links land right. Off with reduced motion and in lite. Desktop unchanged.
- **Empty "We're focussed on" box (tablets):** two animations both set its opacity, so it jumped to visible whenever the page re-measured above it. In "About Section Bottom Tablet" the fade-out is now on its parent.
- **Found on the way:** on tablets, any re-measure after loading made everything after About fire 3,975px early. `scroll-order-and-menu-jump.js` now has the animations measured in page order. Nothing moves on desktop (19 of 19 the same).
- **Hero, phones and tablets:** "Scroll" leaves with the logo ("Hero Fade Out Tablet"). Sideways phones: the headline is 44px from the left and from the bottom (`hero-panel_sticky`, Mobile landscape, bottom padding).
- **Farmer Norton, experiment:** the three-colour line at the foot of the page (`data-mwp-page-line`, existing classes). The wipe between projects leaves it where it is. The next page has no line yet, so it fades at the end of the wipe.
- **Menu as a circle, experiment:** not built in. `https://madewithpixels-dev.webflow.io/?circle` switches it on for the visit, `?circle=0` off. `src/menu-circle/`, staging only. It follows the existing "Menu Wipe" interaction, so its timings still count.
- **Quieter terminal without JavaScript:** redrawn from the live panel's values (density 0.19, colour strength 0.46, slower). Contrast was about seven times the live one's. Also in `css-only/`, which needs `npm run deploy`.
- **C.V. page:** `/cv`, a copy of the Privacy policy page with the text from the old site. Not in the menu. Spelling fixed; "for this site" is now "for my previous site".
- **Pins:** site.min.css, arrive, home.min.css and home.min.js at `3116061`; site.min.js at `1477ec7`; home-nojs at `6ffd306`.
- **Published:** staging only, by Claude. Not on www.
- **Checked how:** staging in Chrome on the Mac at 820 x 1060, 393 x 743, 734 x 393 and 1400 x 800. The page wipe was frozen at six moments and measured. **Not checked:** a real phone or tablet, Safari, Firefox.
- **nojs.madewithpixels.co.uk:** not live. Cloudflare accepts the DNS record, but the certificate check was told the address doesn't exist, because one of LCN's nameservers still had the 26 December copy. Removed and added again at 22:26 with Michael's yes; same result. It needs time. `madewithpixels-nojs.pages.dev` works.
- **Needs Michael:** try it on his phone and a tablet, say yes or no to the line and the circle, read the C.V., then publish to www.
- **Rollback:** pins back to `a51710f`, `d03d92e`, `c55a2b3` (both), `9fe8658` and `19d21ac` (copies in `snapshots/2026-12-27-before-six-jobs/`); for the interactions and pages, his 21:05 Webflow backup.

## 27 December 2026, 21:20 — Claude with Michael — Home without JavaScript now has the scroll animation, on staging (R-055, R-235)

- **Changed:** Michael: "Cloudflare deployment - on a suitable URL for my social campaign post. Then let's bring what we can from this into the noJS version on the live site". He backed Webflow up first.
- **No-JavaScript Home:** the terminal, folio wall, introduction, Our promise, We Work With, Our expertise, pricing blocks, the testimonials wall and quotes, and Contact now move with the scroll, in CSS alone. All of it uses the page's own HTML. Upright phones and tablets get the wall, testimonials and text; We Work With is held on desktops and sideways phones; the pricing blocks are desktop only.
- **In `/src`:** a new bundle, `src/home-nojs/`, built to `dist/home-nojs.min.css` (30 KB, 8 KB zipped). `src/home/index.css` is unchanged, and its "scripting: none" rules are still the fallback for browsers that can't do this and for reduced motion.
- **In Webflow:** one line added to the Home head, inside `<noscript>`, pinned to `19d21ac`. The link also has `media="(scripting: none)"`: without it Chrome fetched the file for visitors with JavaScript too, though it never applied it. `ship.cjs` now checks this file and mentions the second pin.
- **Left out:** letter-by-letter headings (nothing can split them, so they arrive whole), bubbles turning into the heart, Work's hover previews, and the estimate panel, whose links were already hidden because the tool needs JavaScript.
- **Published:** staging only, by Claude, 21:17 and 21:19. Not on www.
- **Checked how:** staging in Chrome on the Mac with scripts blocked, at 1400 x 800, 820 x 1060, 734 x 393 and 393 x 743 before publishing, and 1400 and 390 wide after. No sideways scroll. Menu links to About, Pricing, Testimonials and Contact land in the right place. Normal version: same page height as before, 19 scroll triggers, hero plays, new file not fetched. **Not checked:** Safari, Firefox, a real phone, reduced motion with JavaScript off, an old browser.
- **CSS-only page:** `css-only/` now publishes to Cloudflare Pages (`madewithpixels-nojs`) for `nojs.madewithpixels.co.uk`, because a Worker can't use a domain whose DNS is at LCN. It has a share image and text, and is kept out of search engines. The workers.dev version is up. **The new address is not set up yet:** Michael found the Cloudflare dashboard unavailable at 21:12.
- **Needs Michael:** look at staging with JavaScript off, publish to www if happy, and finish the Cloudflare and LCN steps in `css-only/README.md`.
- **Rollback:** delete the `<noscript>` line and the comment above it from the Home head, and publish.

## 27 December 2026, 21:00 — Claude with Michael — CSS-only Home: phone fixes, big words, ready for Cloudflare (R-235)

- **Changed:** Michael: "just three issues on mobile portrait and landscape respectively. Portrait 1. collapsed 'hundreds' header 2. double separator 3. Content usage text too close to bottom. Landscape 1. wrong alignment for hundreds header and supporting para 2. About.top layout is crunched 3. Ticker Marquee doesn't work at all", then "you've missed the Big-BG-headers in the about.top and .about.bottom sections", then "Let's get this deployed onto Cloudflare" and "it's needs to be blocked from indexing".
- **Upright phones:** each line of the heading is trimmed by itself, because trimming the whole heading drew two lines on top of each other on his iPhone. One line above Work, not two. The pricing cards now stack on his iPhone; the height limit was set too high. The content usage link has space under it.
- **Phones on their side:** the heading and strapline line up with the other sections. Our promise has the live layout, and We Work With is held still and plays.
- **HOW? and TECH:** the terminal comes back, fainter and with darker edges, after the folio wall, and the words are a little lighter than live. Upright phones have the live spacing, with the words stuck to the top.
- **Cloudflare:** `css-only/wrangler.jsonc` (a new Worker, `mwp-css-only`), `css-only/public/_headers` (noindex on every file) and `npm run deploy`. **Not deployed yet:** it needs Michael's Cloudflare login.
- **Not touched:** Webflow, the live site, `src/`, `dist/` and the existing mirror.
- **Checked how:** live Home measured in Michael's Chrome at 734 x 393, 393 x 743 and 820 x 1060. Ours in headless Chrome at those phone sizes and 1600 x 900, JavaScript off; no sideways scrolling at 16 sizes; reduced motion; 12 of 12 unit tests; CSS Timeline in Stacki. Also in WebKitGTK, Safari's engine on Linux. The overlapping heading didn't happen there even before the fix, so that fix is not proven. We Work With draws correctly there only with graphics acceleration off. The noindex header was seen in a local copy of Cloudflare's server.
- **Not checked:** a real iPhone, Safari on a Mac, Firefox, smoothness, an old browser.
- **Needs Michael:** `git pull`, `npm run deploy` in `css-only`, then look on his iPhone, mostly at the Hundreds heading and We Work With sideways.
- **Rollback:** revert this commit. To take the page offline, delete the `mwp-css-only` Worker in Cloudflare.

## 27 December 2026, 20:38 — Claude with Michael — CSS-only Home: two desktop fixes (R-235)

- **Changed:** Michael, after trying it: "that is shockingly close to the GSAP version. Just two issues I can see on desktop -crunchy text in the pricing card header and unwanted space under trhe content block on about.top".
- **Crunchy text:** `css-only/` set `-webkit-font-smoothing: antialiased`, which the live site doesn't. Removed, so all text on the page is now the live weight on a Mac.
- **Space:** the text in Our expertise was centred beside its box; it now sits level with the bottom, as live. The text in Our promise now starts level with its heading, also as live (it was about 20px low).
- **Outputs:** `css-only/src/styles/base.css`, `promise-and-expertise.css`. Webflow, `src/` and `dist/` not touched.
- **Checked how:** Michael's Chrome on his Mac, 1988 wide, both fixes tried in the page: the pricing heading compared with the live page, and Our expertise looked at. Then headless Chrome at 1024, 1280, 1440 and 1988 wide. **Not checked:** Safari and Firefox after the change.
- **Needs Michael:** `git pull`, then another look.
- **Rollback:** revert this commit.

## 27 December 2026, 20:22 — Claude with Michael — Hero nav starts at the right in the Designer (R-055)

- **Changed:** Michael: "One of the things we did recently was adjust the position in the structure of elements that have start positions goverened by GSAP [...] we could do that with the main nav which currently sits above the heart logo in the hero", then "it would need moving to the right at desktop and mobile landscape where it would join the contact block".
- **In Webflow:** new "Home" variant of SB Header, used on Home only. One property differs: `mwp-css-nav_inner` Justify is End at Desktop and Mobile landscape, and Space between at Tablet and Mobile portrait, as before. The shared header and the other 47 uses are unchanged. No new classes.
- **In `/src`:** the slide now runs from the natural right position to the left, instead of the code pushing the nav right first. `home/hero-nav.js` measures the free space in the row; `home/index.css` flips the direction, and puts the nav at the left from the first paint when the page opens part-way down. The no-JavaScript nav rule stays: tablets and portrait phones still need it.
- **These go together:** the variant and `c55a2b3` must be published at the same time.
- **Outputs:** Home head (home.min.css) and Home footer (home.min.js) at `c55a2b3`. Published to staging only by Claude.
- **Checked how:** staging, Chrome on the Mac, before and after: nav position at 1988, 1400, 1000, 820, 760 and 390 wide, at the top, scrolled and back at the top, in the normal, lite and no-JavaScript versions, plus Estimate and Privacy at three widths: the same. Also refresh part-way down and arriving by link (left from the first frame, no jump), the slide both ways, resizing, the open menu at 1400 and 760, reduced motion (simulated). **Not checked:** Safari, a real phone, the Designer canvas.
- **Rollback:** Home's header back to the Base variant, Home head to `82a4014` and Home footer to `2cc5e09`, all together.

## 27 December 2026, 20:12 — Claude with Michael — All of Home in CSS only (R-235)

- **Changed:** Michael: "build out the home page". `css-only/` now has every Home section: hero, menu, folio wall, introduction, our promise, We Work With, our expertise, pricing, estimate, Work, testimonials and contact. No JavaScript. Timings copied from the Webflow interactions and Tuning variables.
- **CSS Timeline (R-236):** lists every section in page order, and shows the numbers for the screen size you are on. Slow drags are now one undo step; before, a pause of about a second split them.
- **Not touched:** Webflow (only read), the live site, `src/` and `dist/`.
- **Outputs:** `css-only/`. Its `README.md` has the file list and every difference from the live page.
- **Checked how:** headless Chrome with JavaScript off. Compared by eye with the live desktop page at the same scroll positions, from the hero to our expertise, and with single live screenshots after that. Photographed at 1440 x 900, 2044 x 1000, 1366 x 650, 1024 x 1366, 820 x 1180, 760 x 350 and 390 x 844. No sideways scrolling at 16 sizes from 320 to 2560 wide. Menu, its links, hover previews, form checks and reduced motion tested. Folio wall still matches GSAP at 169 positions. The built page has no script tags. CSS Timeline: 12 of 12 unit tests, and every section scrubbed in the real Stacki 1.4.35 app on Linux. With reduced motion the logos, quote marks and missing marquee follow the decisions made for the live site today (R-055).
- **Not checked:** Safari, Firefox, a real phone, a Mac, smoothness, and the page with its real screenshots and Apercu (stand-ins were used). Phone and tablet layouts were built from the Webflow settings and not compared with the live page.
- **Needs Michael:** `git pull`, scroll it in Safari, Chrome and Firefox and on his phone, and say what looks wrong.
- **Next useful action:** fix what he finds, then adding new movements from the CSS Timeline panel.
- **Rollback:** revert this commit; the folio wall version before it is `01292b9`.
## 27 December 2026, 20:05 — Claude with Michael — Reduced motion, lite and no-JavaScript fixes live on www (R-055)

- **Live:** published to www by Michael ("published", 20:03). This covers every R-055 entry from today that says "staging only".
- **On www:** site.min.css `a51710f`, home.min.css `82a4014`, home.min.js `2cc5e09`. The Cloudflare mirror has the same three files.
- **Checked how:** www, Chrome on the Mac. Reduced motion (simulated), no JavaScript and lite at 1400 and 390 wide: hero and "Work" show, nothing pinned, Testimonials start after Work, no sideways scroll. Normal version at 1400: hero plays and Pricing still pins. **Not checked by Claude:** Safari, a real phone, the real Reduce Motion setting.
- **Rollback:** pins and interaction settings are in the entries below and in `snapshots/2026-12-27-before-plain-versions/` and `snapshots/2026-12-27-before-reduced-motion-2/`.

## 27 December 2026, 20:00 — Claude with Michael — Brand logos as a still grid with reduced motion (R-055)

- **Changed:** with reduced motion the logo marquee stands still, so visitors only saw two of the six logos on desktop. Michael watched the mock-up in Chrome: "yep thats ok". All six now show: two columns on desktop and phones held sideways, three on tablet and upright phones. The phone panel is about 27px taller.
- **Outputs:** `src/home/index.css`; Home head (home.min.css) at `82a4014`. Published to staging only by Claude.
- **Checked how:** staging, Chrome on the Mac, reduced motion simulated, seven widths, plus lite with reduced motion: six logos, all inside the panel. The normal marquee is unchanged. Not checked: Safari, the real setting, no JavaScript with reduced motion.
- **If logos are added:** change the row counts in "Brand logos, reduced motion".
- **Rollback:** Home head (home.min.css) back to `91b5942`.

## 27 December 2026, 19:55 — Claude with Michael — One-screen Intro with reduced motion (R-055)

- **Changed:** Claude pointed out that the desktop Intro held still for two and a half screens of scrolling with nothing moving; Michael: "yes" to one screen. Tablet had an extra half screen of the same, also gone. Phones and the other versions are unchanged.
- **Outputs:** `src/home/index.css`; Home head (home.min.css) at `91b5942`. Published to staging only by Claude.
- **Checked how:** staging, Chrome on the Mac, reduced motion simulated, six sizes. Not checked: Safari, the real setting.
- **Then:** only two logos ever showed on desktop with the marquee still; see the entry above.
- **Rollback:** Home head (home.min.css) back to `bd916d8`.

## 27 December 2026, 19:46 — Claude with Michael — Quote marks, no JavaScript and reduced motion (R-055)

- **Changed:** Michael: "No JS version - let's align the the left edge of the quote marks with the left edge of the T in testimonials". First done by moving the marks only (`19ddf74`); then, on "shift the blockquotes across till the left edge of the quote mark aligns with the left edge of the T", the marks hang beside the text as before and the whole quote moves in. Every size. Then, on his "yes", the same in the reduced motion version; one shared rule. Lite and the normal version are unchanged.
- **Outputs:** `src/home/index.css`; Home head (home.min.css) at `bd916d8`. Published to staging only by Claude.
- **Checked how:** published staging, Chrome on the Mac, 1988, 1400, 820, 760 and 390 wide: all ten marks within 1px of the T, no sideways scroll, in both versions (reduced motion simulated). Not checked: Safari.
- **Rollback:** Home head (home.min.css) back to `8b26c21`.

## 27 December 2026, 19:43 — Claude with Michael — Second round on the reduced motion, lite and no-JavaScript versions (R-055)

- **Changed:** seven faults Michael found trying staging. Reduced motion: "turn off the ticker marquee section", "Pricing cards content still staggers in", "Pricing CTA still scrolls in from the right", "Contact 'Hello' still staggers in". Lite on a phone: "Work header is cut off. Testimonials visible beneath the separator". No JavaScript: "'hundreds' header is crashing the folio wall".
- **In Webflow:** "Pricing Section Desktop", "Contact Wrapper" and "About Header Text" had no reduced motion setting; now "don't animate". The third (the big background words) wasn't on Michael's list. All 51 Home interactions read: every one that runs now has a setting.
- **Reduced motion, desktop Pricing:** no pin. The finished cards stand still for one screen, the estimate panel sits in its own screen underneath, then Work. No extra reading gap on short windows. The marquee is hidden and About runs straight on.
- **Menu jumps, reduced motion and lite:** offsets of a screen or more, meant for the pinned sections, are ignored, so About and Testimonials land at their start.
- **Lite "Work":** Safari ignores `transform: none` on the letters and uses the lowered position stored in the SVG; now `translate(0, 0)`.
- **Lite testimonials, tablets and phones:** a slate strip hangs under the pinned bands, covering the area behind Safari's toolbar.
- **No JavaScript folio wall:** the copy starts 2rem below the pictures at any size; the section grows if the copy needs it.
- **Outputs:** `src/home/index.css`, `pricing.js`, `pricing-exit.js`, `scroll-order-and-menu-jump.js`. Home head (home.min.css) at `8b26c21`, Home footer (home.min.js) at `2cc5e09`. Published to **staging only** by Claude.
- **Checked how:** staging, Chrome on the Mac: reduced motion at 1400 x 800, 1400 x 700, 820 x 1180, 760 x 350 and 390 x 800, menu jumps at three widths; lite at 390 and 1400; no JavaScript at nine sizes. Normal version: every element on Home at five sizes the same as with the previous stylesheet (`2cc5e09` against `a51710f`; the later commits only touch no-JavaScript rules). The two Safari faults were reproduced and fixed in small test pages in a Safari engine (WebKitGTK), not on the real site. **Not checked:** Safari on a phone or simulator, the real Reduce Motion setting.
- **Needs Michael:** try lite "Work" and testimonials on the phone, and the rest on staging; `git pull`, update the mirror, back up. Then say when it can go to www.
- **Rollback:** pins to `a51710f` (home.min.css) and `65c493b` (home.min.js); interactions in `snapshots/2026-12-27-before-reduced-motion-2/`.

## 27 December 2026, 18:03 — Claude with Michael — CSS Timeline, a first version of the animation tool (R-236)

- **Changed:** Michael: "terminal is close enough for now - happy to move forward with your recommendation." New Stacki app, CSS Timeline, inside `css-only/`: the folio wall's timings as bars to drag, with scrub, play, eases and undo. It edits the CSS file directly.
- **Also changed:** the timings in `folio-wall-timeline.css` were renamed to a pattern the app can read, and the eases moved to `eases.css`. Webflow, the site, `src/` and `dist/` not touched.
- **Outputs:** `css-only/.stacki/apps/css-timeline/`, `css-only/src/styles/eases.css`, `css-only/tools/timeline-css.test.mjs`, README section, R-236 in the ROADMAP.
- **Checked how:** the real Stacki 1.4.35 desktop app on Linux, driven by a script: scrub, play, drag, resize, one row and all rows, eases, typed and refused values, arrow keys, zoom, undo, edits made outside the app, desktop and phone sizes, and the view with every size. After each change the CSS file was read back, and the page's position where it applied. After the renaming the wall still matches GSAP at 169 scroll positions, within 0.3%. `npm test`: 7 of 7.
- **Not checked:** Stacki on a Mac, Safari, Firefox, a real phone.
- **Needs Michael:** `git pull`, open `css-only` in Stacki, try the app, and say what's missing.
- **Next useful action:** adding a new movement from the panel, or the next Home section.
- **Rollback:** delete `css-only/.stacki/apps/css-timeline/` to remove only the app. To undo the renaming as well, revert the R-236 commit.

## 27 December 2026, 17:15 — Claude with Michael — CSS-only test page started (R-235)

- **Changed:** Michael: "Lets have it in the repo. I'd be interested in having it setup in Stacki too". New folder `css-only/`: an Astro project with the folio wall and a terminal behind it, and no JavaScript. Timings copied from the "Folio Wall" interaction. Webflow was only read; nothing on the site, in `src/` or in `dist/` changed.
- **Outputs:** `css-only/` (start with its `README.md`), R-235 in the ROADMAP.
- **Checked how:** headless Chrome 159, JavaScript off: desktop, wide desktop, tablet, phone both ways up, and reduced motion. Against GSAP running the same timeline at 169 scroll positions, every value is within 1% (of its full range). Stacki's own parser opens all eight files visually and saves them back unchanged. The built page has no script tags.
- **Not checked:** Safari, Firefox, a real phone, Stacki's app itself, smoothness, and the page with its real screenshots and fonts (stand-ins were used; one screenshot address was opened and works).
- **Licence:** the terminal's pattern is new, not a port of the Faulty Terminal shader, and Apercu loads from the site instead of being copied, because this repo is public.
- **Needs Michael:** run it, scroll it in Safari, Chrome and Firefox, open the `css-only` folder in Stacki, and say whether to carry on with the rest of Home.
- **Next useful action:** Michael's verdict on the terminal, then either the next section or a first version of the animation tool.
- **Rollback:** delete `css-only/`.

## 27 December 2026, 16:54 — Claude with Michael — Reduced motion, lite and no-JavaScript versions repaired (R-055)

- **Changed:** Michael, after the check of the three versions: "Your assessment and recommendations are good. Tree is clean. Backed up. Yes go ahead."
- **In Webflow:** four Home interactions now have reduced motion set to "don't animate" instead of "skip to end": "Hero Fade Out Desktop", "Hero Fade Out Tablet", "Folio Wall" and "Hero Nav Slide Desktop". The last two are beyond the two hero fades Michael was asked about: Folio Wall ended tilted, zoomed and with its text hidden, and the nav ended on top of the heart. Nothing else in them changed.
- **Reduced motion:** hero shows and scrolls away; folio wall is one still screen, folded, with its heading (Michael's choice); About blocks run in order; Testimonials no longer cover Work, with room under the heading.
- **Lite:** Testimonials and About no longer overlap their neighbours; "Work" and the phone About headings show; phone pricing cards run down the page (`pricing-stack-phone.js` is off in lite); "View the full version" sits above the estimate's Next button at 991px and below; 404 number back to its dim colour; desktop estimate panel no longer hangs 100px off the right (found while fixing).
- **No JavaScript:** About in the right order on desktop and tablet; Testimonials no longer cover Work; menu links 21px at every size (16px on phones held sideways, so the card fits).
- **Phones, reduced motion and no JavaScript:** no sideways scroll; "HOW?" stays in its own section, with room above "Our promise".
- **Also removed:** a lite rule for the old hero that left it blank on phones and tablets with reduced motion on.
- **Outputs:** `src/home/index.css`, `src/site/index.css`, `src/home/pricing-stack-phone.js`. Commits `65c493b` and `a51710f`. Site head (site.min.css) and Home head (home.min.css) at `a51710f`; Home footer (home.min.js) at `65c493b`. Published to **staging only** by Claude.
- **Checked how:** published staging, Chrome on the Mac, 1400 x 800, 820 x 1180, 760 x 350 and 390 x 800, plus lite and reduced motion together. Normal version: every element on Home (four sizes), Estimate (two) and the 404 compared with the old stylesheets, no differences; hero and folio wall scrolled and looked at. Reduced motion was simulated in a test frame, not the real system setting. **Not checked:** Safari, a real phone or tablet, Firefox.
- **Left alone:** desktop Pricing still pins and fills in as you scroll with reduced motion on; "About Header Text" and "Contact Wrapper" have no reduced motion setting. No JavaScript on desktop keeps an empty stretch between the hero and the folio wall, and a change of slate between Testimonials and Contact.
- **Mirror:** updated by Michael, 17:03 (version `b671513f`); Claude compared nine files there with the build, all identical.
- **Needs Michael:** try staging in Safari and on a phone, then say when it can go to www. Check and back up.
- **Next useful action:** publish to www on Michael's word.
- **Rollback:** pins back to `8488b26` (both stylesheets) and `9fe8658` (home.min.js); reduced motion on the four interactions back to "skip to end". Copies in `snapshots/2026-12-27-before-plain-versions/`.

## 27 December 2026, 16:15 — Claude with Michael — Styles moved out of Webflow embeds and page heads (R-055)

- **Changed:** Michael: "My feeling is that there is still a lot of CSS in custom code boxes or page embeds that would be better in the /src deployment. Find it and report back", then "yes - backed up. Be thorough". Five pieces moved: the no-JavaScript menu, project arrow and estimate rules (SB Header embed), the no-JavaScript folio wall rules (SB Header embed), the testimonial wall row moves (Home embed), the "Thanks" terminal styles (Contact Success, Estimate Success and Privacy heads) and the 404 heading styles (404 head). The hidden logo-grid embed on Home and its commented-out copy are deleted.
- **Outputs:** `src/site/index.css`, `src/home/index.css`, shipped as `8488b26`. Site head (site.min.css) and Home head (home.min.css) point at it; the four page heads are empty; script pins unchanged. Published to staging only by Claude, 16:03. No Designer style, class, variable or interaction changed.
- **Tidied on the way:** six no-JavaScript rules that Home held a second copy of; the no-JavaScript folio wall drift animation, which the embed had already switched off.
- **Privacy:** its bigger terminal characters are kept by page ID, because it has no Thanks heading to go by. If that page is ever rebuilt from scratch, the ID in `src/site/index.css` needs changing.
- **Checked how:** Chrome on the Mac. Before the switch, old and new styles compared on every element of the same loaded staging page, JavaScript off, at 1400, 820, 760 and 390 wide: Home, Estimate, a project page, Content use, Contact Success, Estimate Success, Privacy and the 404. The only difference was the pivot point of a folio wall layer that no longer rotates (not visible). Testimonial wall with JavaScript on, nine scroll positions at each width: row moves the same. After publishing: the same sizes and moves read back at all four widths; 47 pages use the new files; Contact Success, 404, the testimonial wall, the no-JavaScript Estimate page and folio wall looked at. **Not checked:** Safari, a real phone or simulator (Device Hub gave no window), Firefox, lite mode.
- **Left in Webflow on purpose:** the folio tile shadow and the menu overlay position (Michael, 26 December: leave for now), two Designer-only style embeds, SmashBurger's and the estimate tool's own files.
- **Still open:** the Cloudflare mirror still has the previous stylesheets; the next ship updates it.
- **Needs Michael:** look at staging in Safari and on a phone (testimonial wall, Contact success, 404), then say when it can go to www. Check and back up.
- **Next useful action:** publish to www on Michael's word.
- **Rollback:** put the boxes and embeds back from `snapshots/2026-12-27-before-css-move/`, or restore Michael's Webflow backup from before 15:50.

## 27 December 2026, 13:05 — Claude with Michael — Faster Home animations; Back button fix (R-233, R-234)

- **Changed (R-233, on staging):** Michael: "yes" to targets on three interactions, staging only. "Testimonial Wall" (3 actions), "Folio Wall" (10) and "Hero Nav Slide Desktop" (1) now change their variables on their own section instead of the whole page. Nothing else in them changed, apart from the arrows in three action names now reading `->`. Published to staging by Claude, 12:10. Not on www: "not yet - looks good though".
- **Changed (R-234, on staging):** Back on phones no longer loses Home's place. The existing Back code is untouched; `opened-scrolled.js` stops writing other pages' positions over Home's. A visitor who arrives straight on a project page now goes Back to the Work list, as that code intended. Pricing, About and the Work hover preview rest while their section is more than a screen away, and the folio wall no longer checks the page's length on every frame.
- **Outputs:** `src/_shared/core.js`, `src/arrive/opened-scrolled.js`, `src/home/pricing.js`, `pricing-exit.js`, `about-sequence.js`, `folio-wall.js`, `src/site/folio-preview.js`, `docs/shared-core.md`. Pushed as `d03d92e` by Claude on Michael's "yes"; Site head (arrive.min.js), Site footer (site.min.js) and Home footer (home.min.js) point at it, nothing else in those boxes changed. Published to staging by Claude, 12:59. Stylesheets unchanged.
- **Checked how (R-233):** published staging, Chrome on the Mac, four breakpoints: 330 elements at nine scroll positions, no differences apart from the header caught mid-slide in the slower "before" run. Testimonials 19-20ms a frame on www, 10ms on staging.
- **Checked how (R-234):** old and new builds on a stand-in page in headless Chrome, at 1440 x 900 (also reduced motion), 1024 x 760, 760 x 360 and 390 x 760: about 1,100 scroll positions including long jumps and the page changing length, nothing visible different. Back journey: old build loses Home's place, new one keeps it. Layout measurements while scrolling the hero: 315 before, 3 after. Then the new files loaded into the real staging Home page, Chrome on the Mac, at 1440 x 900, 820 x 1000, 700 x 390 and 390 x 844: 32 positions each, no visible differences, folio wall included. After publishing: at 390 x 760, Home > project > next > scroll > Back lands at 19,474, where it left; the Work hover works on desktop, including after a jump; all 45 pages use the new files.
- **Not checked:** Safari, a real phone or tablet, lite mode.
- **Still open:** LocalDev still loads on every page; the remaining styles from the 26 December audit.
- **Needs Michael:** on staging, in Safari and on a phone, try the folio wall, About, Pricing and testimonials, and Back from a second project. Then say when both can go to www (one publish takes both). Check and back up.
- **Next useful action:** publish to www on Michael's word.
- **Rollback:** R-233: remove the targets from those actions (back to page level), or restore Michael's backup from before 12:00. R-234: put the three pins back (arrive and site to `6e5380f`, home to `1f47ccb`; read the boxes first).

## 26 December 2026, 23:35 — Claude with Michael — No heart over the headline on tablets and phones

- **Changed:** Michael: "the heart logo firing in the hero is a problem because it can fire here - still technically the hero section" (headline panel, iPhone sideways), then "yes" to shipping. The heart script counts everything before Work as the hero, and the headline panel now sits there. New `src/home/heart-at-top-only.js`: past 0.6 of a screen the intro jumps to its end, both when the page opens there (turn, refresh, Back) and when someone scrolls there while it plays. Desktop has no headline panel and is unchanged. The faulty-terminal copies are untouched.
- **Also fixed:** after a turn, the visitor's next refresh could open at the top, because ScrollTrigger kept the "manual" scroll setting that `reload-on-breakpoint.js` uses for its one reload.
- **Checked how:** the heart script injected into frames of staging, Chrome on the Mac. Refresh at the headline: 760 x 340 and 390 x 760, no heart. Turn at the headline, 820 x 780 to 760 x 340: same place, no heart. Scrolling to the headline mid-intro (760 x 340): it stops. Opening at the top: plays in full at 760 x 340, 390 x 760, 820 x 780 and 1300 x 780. Not checked: Safari, a real phone.
- **Needs Michael:** try staging on the phone, then publish to www.
- **Rollback:** Home footer (home.min.js) back to `6e5380f`.

## 26 December 2026, 23:10 — Claude with Michael — Landscape phones: open menu runs vertically

- **Changed:** Michael: "Let's just run them vertically - users can scroll". The two-column rule from 24 December is replaced: one column that scrolls, same text size. The first link stays reachable (`safe center`), and the colour layers are fixed so the background doesn't scroll away with the links.
- **Outputs:** `src/site/index.css`, `dist/site.min.css`. Needs the `site.min.css` pin in the Site head moved.
- **Caught on staging:** the first version (`ff389f1`) lost to SmashBurger's own overlay rule, so Home was cut off; the selector now matches it.
- **Checked how:** injected on staging, Chrome on the Mac, 750 x 336: first and last items reachable, background and close button stay put, page behind doesn't move. Not checked: Safari.
- **Rollback:** put the Site head pin back to `9538be1`.

## 26 December 2026, 21:40 — Claude with Michael — Light version only when the visitor presses Switch

- **Changed:** Michael: "If the user chooses no - that choice should persist past a refresh", then "if someone ignores the question - change nothing". The slow-device check used to store the light version before asking, and "Not now" only closed the box. Now nothing is stored until a button is pressed: Switch gives the light version for 30 days, Not now keeps the full site for 30 days, ignoring it changes nothing.
- **Outputs:** `src/perf/perf.js`, shipped by Michael as `6597341` (`10a3cde` was the first half and was never put on the site). MWPPerf 0.6.9 registered and applied in the site header. Published to staging, then to www by Claude about 21:37 on Michael's "yes".
- **Checked how:** staging, Chrome on the Mac, slow readings simulated: ignore, Not now, Switch and "View the full version", each followed by a new page load. Not checked: a genuinely slow device, Safari, a phone.
- **Rollback:** apply MWPPerf 0.6.8 in the site header and publish.

## 26 December 2026, 20:15 — Claude with Michael — Head and footer scripts moved into the bundles (R-055)

- **Changed:** Michael: "Can you audit the site custom code [...] and find any code that could be collated into the /src folders deployment", then "yes I have a backup" and "Can't you deploy and publish it?". Scripts only, no styles. Code that must run before first paint is now in `arrive.min.js`: the shared core, opened-scrolled check, Home to Estimate view transition, page wipe part 1, single-pass wipe arrival, terminal settings, menu-arrival cover, logo hide and frame-probe loader. The scrollbar width and terminal cell size scripts are in `site.min.js`, and the Home logo resolve is last in `home.min.js` (one request fewer).
- **Outputs:** `6e5380f`, pushed by Claude. Site head (arrive.min.js), Site footer and Home footer point at it; the inline copies and the Home logo-resolve tag are gone. Site head 20,001 to 6,709 characters, Site footer 2,555 to 1,698, Home head 3,021 to 699, Home footer 473 to 109. Stylesheet pins unchanged. `ship.cjs` now waits for all five pinned files and prints the arrive tag. Published to staging, 20:08.
- **Checked how:** old and new boxes compared in headless Chrome on stand-in pages: 11 cases at desktop, phone, phone sideways and reduced motion, no differences. Then published staging, Chrome on the Mac, 1988 px wide: Home intro, Estimate from the menu link, `/#pricing` arrival, project arrow, Work to a project and Back (same position), reload part-way down, open menu, Contact success, 404. No errors except the known "Transition was skipped" message. Not checked: Safari, a real phone or tablet, lite mode, a visible scrollbar.
- **Live:** published to www by Claude, about 20:17, on Michael's "Yes". Checked there in Chrome on the Mac: all 44 sitemap pages use the new files, Home, Estimate, `/#testimonials` arrival and a project arrow work, no console errors, no Google requests before a cookie choice.
- **Still open:** the styles from the audit. Michael on the folio tile shadow and menu overlay position: "leave them for now".
- **Needs Michael:** try www in Safari and on a phone, check and back up.
- **Rollback:** put the four boxes back from `snapshots/2026-12-26-before-arrive-move/` (all four together) and publish.

## 26 December 2026, 18:35 — Claude with Michael — Cookie banner moved into the bundles

- **Changed:** Michael: "Surely the cookie banner code would be better served via ./src and the jsdeliver/CF deployment?", then "yes". The banner's styles are now in `site.min.css`, its script and the "optional tags only on the live domain" rule in `site.min.js` (first in the bundle), and the hold until the intro has played in `arrive.min.js`. The settings, the "denied by default" consent signal and the two held-back Google Analytics tags stay in the Webflow boxes.
- **Outputs:** `src/_vendor/cookie-consent/` (unchanged copies; the banner project stays the master), `src/site/cookie-consent.js`, `src/arrive/cookie-banner-hold.js`, `src/site/index.js`, `src/site/index.css`, `src/arrive/index.js`, `README.md`. Shipped by Michael as `9538be1`; Site head (site.min.css, arrive.min.js) and Site footer (site.min.js) point at it and the inline banner code is gone; published to staging only.
- **Checked how:** the built `site.min.js` against the installed banner in a simulated browser (jsdom): first visit, accept, reject, returning visitor and preferences give the same result; on the staging address Analytics is never released; if the banner fails, the rest of the bundle runs and Analytics stays blocked. Then on published staging, Chrome on the Mac: the banner's sizes, colours and spacing match the live version at 1280 x 800, 390 x 760, 760 x 340 and 320 x 568; hold on Home, accept, reject, preferences, menu link; present on Estimate, a project page, Privacy, Content use, Contact success and the 404; no Google requests. Not checked: Safari, a phone, Analytics loading after Accept (only possible on www).
- **Live:** published to www by Michael, 18:38. Checked there in Chrome: no Google requests before a choice, Accept starts Analytics.
- **Rollback:** put the Site head and Site footer boxes back as they were (copies in `snapshots/2026-12-26-before-cookie-move/`).

## 26 December 2026, evening — Claude with Michael — Reload in place when a breakpoint is crossed

- **Changed:** Michael: "rotating my phone definitely causes structural issues", then "I think the reload script is a good idea". On the iPhone 16 simulator (iOS 27.3, Safari, staging), turning the phone sent the page to the top and left Pricing as empty colour blocks; a refresh put it right. `src/home/reload-on-breakpoint.js` reloads Home once when the width settles in a different Webflow band and goes back to the same section and position behind the menu-arrival cover. `src/arrive/keep-place-cover.js` puts the cover up before first paint. `pricing-stacked-switch.js` reloads through the same route, so it keeps the place too.
- **Limits:** no reload for height-only changes, while a form has text or focus, in lite mode, or after two reloads in a row. Turned in the hero, the hero intro plays again.
- **Safari fix, 18:15:** first shipped as `70c8af6`. In the simulator it reloaded but came back to the Intro instead of Pricing: Safari changes the width and moves the scroll before it reports the breakpoint, and that moved position was noted. Note-taking now stops at the first sign of a turn. Shipped by Michael as `900be59`; Home footer points at it; published to staging only. The Site head's arrive.min.js is still `f9ccc93`, so the early cover is not on yet.
- **Outputs:** the files above, `src/home/index.js`, `src/arrive/index.js`. Then Home footer (home.min.js) and the Site head's arrive.min.js tag need the new commit.
- **Checked how:** the script injected into frames of staging, Chrome on the Mac. 390 x 760 and 760 x 340: one reload each way, back to the same point in Pricing, Work and Testimonials; toolbar height change, quick turn and back, text in the contact form, turning again mid-reload. 820 x 1106 and 1180 x 800: Work, both ways. The early cover, the slow-connection correction, project pages and a real Safari turn have not been tested.
- **Checked again, 18:17:** published staging, iPhone 16 simulator, Safari: Pricing and Testimonials both ways, Contact upright to sideways. Each came back to the same section, complete.
- **Hero intro, 18:55:** Michael: "The stability script re fires the hero animation which can appear lower down the page because the hero is fixed." After a turn below the hero, the reloaded page now tells the heart intro it opened further down (`mwp-home-y`, so it skips itself) and finishes Webflow's page-load timeline as it lands. Shipped by Claude at Michael's request ("Can you ship it this time?") as `edc95b7`; Home footer points at it, **live on www since 19:01**, published by Claude at Michael's request ("Better. Publish to live"). Checked on staging in the iPhone 16 simulator, Safari: Testimonials both ways and Pricing upright to sideways came back to the same place with no intro behind them. The replay itself was never reproduced in a test, so Michael's phone is the real check. The Cloudflare mirror was not updated; no stylesheet changed, and the next ship does it.
- **Decision, 18:37:** on Michael's phone, turning still sometimes breaks the layout, but www without the script was "much worse". He said "let's leave it there": keep the script, don't chase single rotation faults. Published to www, 18:38.
- **Rollback:** remove the two imports, or put the two tags back to the previous commits.

## 26 December 2026 — Claude with Michael — Folio wall: the copy decides where the wall stops

- **Changed:** Michael: "Ideally - we'd have an approach that gives precendence to the copy, adjusting the depth of the folio fold height and step parameters to suit", then, from three versions tried in the browser, number 3: the gap between the colour line and the copy equals the gap under the copy, at every size; "the copy decides". One script, `src/home/folio-wall.js`, replaces `folio-wall-lift.js`, `separator-rides-wall.js` and `separator-handover.js` (moved to `src/_retired/home/`). It measures the copy, sets the wall's bottom edge and the step so the rows reach the top of the screen, and picks stacked or one-line copy by the room there is: stacked unless the front row would be cut off by the top of the screen. The fold, its fallback for portrait phones and the riding colour line are now one set of sums in `src/home/index.css`. The Webflow interaction is unchanged.
- **Outputs:** `src/home/folio-wall.js`, `src/home/index.js`, `src/home/index.css`. Shipped by Michael as `df96ade`; Home head and Home footer point at it; published to staging only. Webflow: Desktop values added to the Landscape combos of Folio Wall Heading (font size, max width, bottom margin, line height) and Folio Wall Strapline (font size, position, bottom margin). No variable or interaction changed.
- **How to adjust it:** both gaps come from the bottom margin of `folio-wall_header-wrapper`; type sizes stay in the Designer. Tuning > Folio Fold Height vh and Folio Fold Step pct are no longer read (left in place).
- **Checked how:** the built home bundle swapped into frames of published staging, in Chrome on the Mac. Copy and wall at 17 sizes from 320 x 568 to 1920 x 1000, including resizing and turning between them. Colour lines and page height compared with the live version at 48 scroll points (1440 x 800, 820 x 1180, 393 x 759): the same. Not checked: Safari, Firefox, a real phone or its toolbar, lite mode, reduced motion.
- **Checked again on published staging** (Chrome on the Mac, nine sizes, 734 x 340 to 1920 x 1000): the two gaps match to within 1px at every size.
- **Still open:** fixed line breaks for the stacked heading: Dozens / of bespoke / websites.
- **Needs Michael:** try it on a phone, in Safari and Firefox; check and back up.
- **Rollback:** pins back to `abb2a88` (home.min.css) and `c39c098` (home.min.js).

## 24 December 2026, evening — Claude with Michael — Landscape feedback round

- **Changed:** Michael's six notes ("90% there. The hero needs work"), Mobile landscape only. (1) Heart pixels 12px to 10px (Logo > Pixel Size, Mobile (L) mode). (2) The H1 is off the first screen: landscape now uses the portrait hand-over (Hero Fade Out Tablet on, Hero Fade Out Desktop off at small), folio wall margin back to 160svh. (3) About headings end level with the last line of the paragraph. (4) The ticker marquee is back: the desktop sequence, with Promise to Sectors Sweep and Marquee Exit Reveal now on at small. (5) Pricing name and black strapline sit bottom left, level with the price. (6) "Hello." never wraps.
- **Outputs:** Webflow styles, one variable and four interactions, published to staging. `src/home/index.css`, `src/home/about-sequence.js`, `src/home/ticker.js`: shipped by Michael as `c39c098`. Home head, Home footer and MWPPerf (now 0.6.8) point at it; staging published.
- **Checked how:** staging in Chrome on the Mac with the `src/` changes patched in, 667 x 375 and 756 x 340. Portrait 390 x 700: same page height as before (33,973 with and without), hero, About and Pricing looked at; turning landscape to portrait leaves no gap. After the ship, live staging at 667 x 375 (hero, marquee, pricing, lite mode hero and About) and 390 x 700 (pricing, page height). Not checked: a simulator or a phone.
- **Pricing grid now native (late evening):** written through the Webflow tools at Michael's request and seen in the Designer: every grid setting shows as a normal Style panel control, Custom properties is empty. The `src/home/index.css` rule is removed (**not shipped yet**; it only repeats the native layout). `!important` on Price Block's align-self (Tablet) replaced by plain `flex-start`, because the panel can't show it; Tablet measured the same at 820 and 990 px.
- **Rollback:** his Webflow backup of 24 December, about 14:30 (undoes the whole landscape pass).

## 24 December 2026, afternoon — Claude with Michael — Privacy page, lite hero, landscape pins

- **Changed:** Michael: "Yes fix both", then "and commit". (1) `/privacy-policy` scrolls: it now uses the Content use page's classes (Content Main, Container + Content Use, Content Use H1), the terminal is fixed behind the text (FT Wrapper + Fixed), and the heading's `ft-thanks` id is cleared, so the big "Privacy" word cut out of the terminal is gone. (2) Lite mode: MWPPerf looks for `.hero-content-wrapper`; the hero rules moved from `src/perf-low` to `src/home/index.css` ("Lite hero"), and the nav goes left on desktop and landscape phones. (3) Landscape menu: the close button moves left when opened from the hero.
- **Outputs:** pins moved to `f9ccc93` (Site head site.min.css and arrive.min.js, Home head, Home footer) and published to staging. `src/home/index.css`, `src/perf/perf.js`, `src/perf-low/index.css` committed, **not shipped yet**.
- **Checked how:** staging in Chrome on the Mac: Privacy at 2044, 756 and 390 px; landscape menu at 756 x 340. Lite and the close button by injection only.
- **Needs Michael:** ship, then move the Home head pin and re-register MWPPerf (new address, integrity and version).
- **Rollback:** pins back to `e58900a` (site.min.css), `2b0403c` (arrive), `18f6392` (home.min.css), `5efd79b` (home.min.js). Privacy: Webflow backup.

## 24 December 2026 — Claude with Michael — Mobile landscape pass

- **Changed:** Michael: "take a stab at optimising the site for mobile landscape. You have free reign", then "Where the screen size warrants it - I'd like to use the desktop layout for the Hero section". Home at Mobile landscape: hero uses the desktop layout and its fade-out; Intro, About, Focus, Pricing cards, estimate panel and Contact are two columns; nothing pinned. Estimate: title clear of the menu button. Every value portrait used to inherit is now set on Mobile portrait.
- **Outputs:** Webflow styles (small and tiny only) and five interactions: Hero Fade Out Desktop and Hero Nav Slide Desktop now also run at small; Hero Fade Out Tablet no longer does; About Top / Bottom Stage Phone (small only) retimed. Published to staging twice. In `src/`: `home/index.css`, `home/hero-nav.js`, `site/index.css` (nav slides on landscape phones; open menu in two columns so it fits), `arrive/phone-landscape.js` (big phones held sideways use Mobile landscape). **Not shipped yet**: until then the burger sits over the heart in the landscape hero.
- **Checked how:** staging in Chrome on the Mac, in frames of 756 x 340 and 756 x 280. Portrait at 390 and 430 px compared with the version before, element by element: no visible difference, same page height. All classes compared before and after: nothing changed at Tablet or Desktop. iPhone 18 Pro simulator, landscape, Safari: hero, menu, Pricing and the estimate panel. The `src/` nav and menu rules were tried by injection only; `phone-landscape.js` has not been run on a device.
- **Still open:** (1) `/privacy-policy` cannot scroll at any width: Utility Page Wrap is one screen high with overflow hidden. (2) Lite mode still looks for `.hero-container`, renamed in the hero redesign, so its hero hand-over does nothing on desktop, tablet and portrait. Neither was touched.
- **Needs Michael:** ship, then the pins move (Site head site.min.css and arrive.min.js, Home head home.min.css, Home footer home.min.js) and staging is published.
- **Rollback:** his Webflow backup of 24 December, about 14:30.

## Night-shift self-test - 18 December 2026 (Claude)

Brief #619. Read-only: nothing was changed, published or backed up in Webflow, and nothing was signed in to.

- **Page:** https://madewithpixels-dev.webflow.io/ opened in a new Chrome tab (Claude in Chrome).
- **Page title:** "Independent Web Design in Sheffield | madewithpixels".
- **First H1:** "Website design in Sheffield since 2008" (the only H1 on the page).
- **Console:** one warning, no errors. The warning, from the faulty-terminal script on jsDelivr: "[faulty-terminal] no does-ripple after 5000ms — fading in without the reveal. Add the interaction, or set ripple=false."
- **Network:** 96 requests (the page itself plus 95 files it loaded), counted from the browser's own timing record after about 4 seconds. The slowest file was `maps.js` from mwp-interaction-maps.madewithpixels.workers.dev, 237 ms. The page itself took about 1.0 second to load.
- **Webflow site:** named "madewithpixels" (short name madewithpixels-dev, ID 683cced100c63d0f60a847a3). It has 49 pages, one of them a draft (the "Project Page" template). No custom domain is attached. Last published 18 December 2026, 11:31.
- **Tabs:** the tab I used was closed.
- **Caveats:** the network log tool only starts recording when first called, so it returned nothing for this load; the request count comes from the page's own timing record instead. The Console tool also starts recording when first called, but it did capture the warning above. Evidence: verified (live, staging, Chrome on the Mac Studio, window size not changed). The Webflow audits were not run, as nothing was changed.

## 10 December 2026, 22:00 — Claude with Michael — Intro slides over the Folio wall

- **Changed:** Michael: "instead of the hero section scrolling up and out, we should leave it in place and bring the about .intro section in over the top", then "much better - build it" (read as approving the trial). In Webflow: `.folio-wall` height 1270svh to 1370svh, `.intro` margin-top -100svh, "Folio Wall" interaction end `bottom top` to `bottom bottom` (same animation timing; nothing below moves).
- **Outputs:** Webflow Designer (not published); `src/home/index.css` stops the Intro covering the wall in lite and no-JavaScript views (shipped with this entry; Home head pin to follow).
- **Checked how:** trial of the same values on staging in Chrome, 2044 px wide: wall stays at the top while the Intro rises over it; Intro position and page height unchanged. Published version, phone, tablet, Safari, lite and no-JavaScript not checked.
- **Needs Michael:** publish to staging; publish to staging, try it, check and back up, pull. Mirror not updated from this session: `npx wrangler deploy`.
- **Rollback:** the three Webflow values back as above.
## 14 December 2026 — Codex — Five white logos in Webflow (R-164)

- **Changed and outputs** — Replaced the English Heritage, University of Nottingham, Speedo, BBC and Armitage Shanks SVGs in the Brands folder using the Designer’s Replace command.
- **Checked how** — Read back the five original asset IDs and display names. Each stored filename contains the MD5 of its local white SVG and each byte size matches. The Home carousel in the Designer references all five replacement URLs.
- **Still open** — One carousel image uses the Armitage Shanks file with the alt text “English Heritage logo”. The same mismatch was present before replacing Armitage Shanks.
- **Needs Michael / next useful action** — Publish to staging when ready, check the carousel at desktop and phone widths and back up.

## 14 December 2026 — Codex — Five white brand logos (R-164)

- **Changed and outputs** — Prepared white SVGs for English Heritage, the University of Nottingham, Speedo, BBC and Armitage Shanks in `assets/brand-logos/`.
- **Checked how** — Matched the five local source filenames and byte sizes to the Webflow Brands folder. Rendered each source and white copy locally. Each pair had identical dimensions and per-pixel transparency, and the solid artwork was pure white.
- **Still open** — The white copies are local. Adding them to the carousel and checking desktop and phone on staging remain open.
- **Needs Michael / next useful action** — Check the five files on a dark background and back them up.

## 10 December 2026, 14:55 — Claude with Michael — Scroll catcher wait, per section (R-083)

- **Changed:** Michael: "yes i want it set per section". New attribute `data-snap-wait` (ms) sets how long the scroll must be still before settling on that section; without it the Tuning value "Magnet Settle Wait ms" applies. Added to the Contact section as `140`, the same as before.
- **Outputs:** `src/site/scroll-magnet.js`; `dist/site.min.js` once shipped.
- **Checked how:** simulated scroll against the source script (waits of 0, 60, 140 and 600 ms). Not tried on staging.
- **Needs Michael:** ship, then the Site footer pin moves from `d0fafd5` to the new commit and is published.

## 10 December 2026, 14:45 — Claude with Michael — Contact section settles at the bottom (R-083)

- **Changed:** Michael: "make it stronger so that the section always settles right to the bottom of the viewport and finishes the bubble to qutoe anim". The Contact section now has `data-snap="0.505"` and `data-snap-ahead="1.4"`; the scroll catcher reads the second again (a version of it was reverted on 8 December).
- **Outputs:** `src/site/scroll-magnet.js`, `dist/site.min.js` (`d0fafd5`, shipped by Michael). Site footer pin moved from `2b0403c` to `d0fafd5`. Not published when this entry was written.
- **Checked how:** simulated scroll against the source script; distances measured on staging in Chrome on the Mac at 2044 x 1029 before the change. The change itself has not been tried on staging.
- **Needs Michael:** publish to staging and try it on desktop; commit this file (the next ship does it).
- **Rollback:** footer pin back to `2b0403c`; remove the two attributes.

## 10 December 2026, 13:05 — Claude with Michael — Estimate zoom: the arrow centres first (R-083)

- **Changed:** Michael: "I feel like the arrow needs to centre itself before the zoom". After a mock-up in a browser tab he asked for the old arrow to disappear and the new one to be sharper, then "better - build it". From the menu and the pricing button the striped tile now glides to the middle, rests briefly, then zooms through the arrow. The original tile is hidden as the page is left. The arrow's round ends are drawn finely. Built as option A (with the pause); he did not name A or B.
- **Outputs:** `src/arrive/index.js`, `src/site/page-pass.js`, `dist/arrive.min.js`, `dist/site.min.js`.
- **Checked how:** local copy with stand-in pages in headless Chromium, slowed: one tile only, centres, zooms, arrives; Back shows the original again. Not yet checked on staging, Safari, iPhone or the pricing button in the built version.
- **Still open:** not published when this entry was written. Rollback: `arrive.min.js` tag back to `3f39da1` and site footer pin to its previous value.
- **Needs Michael:** say whether to publish to staging.
- **Next useful action:** publish, then try both buttons.

## 10 December 2026, 12:25 — Claude with Michael — 404 and success paragraph letters no longer clipped

- **Changed:** Michael: "the chars in the P are being clipped by the GSAP spans". Added `._404-message .gsap_split_letter-mask` to the clipping rule in `src/site/index.css` (`a065cbe`). Site header `site.min.css` pin moved from `3f39da1` to `a065cbe`, published to staging.
- **Checked how:** published header differs from the previous one by that pin only; 404 on staging in Chrome on the Mac, desktop width. Success pages share the class; not looked at again. Phone and tablet not checked.
- **Still open:** the Cloudflare mirror still has the old stylesheet until `npx wrangler deploy` is run.
- **Needs Michael:** check and back up, pull, update the mirror.
- **Next useful action:** none.

## 10 December 2026, 12:25 — Claude with Michael — "There is no spoon" animation plays again

- **Changed:** Michael asked why it was not playing, then approved the fix. The Webflow interaction "There is no spoon" now targets the `404 message` class instead of anything within `Utility Page Content`. Timing unchanged. Published to staging.
- **Cause:** the published animation had an empty class filter, so it had nothing to animate. Why Webflow dropped it is not proven.
- **Checked how:** Chrome on the Mac, staging, desktop width: letters hidden for 2 s, then rise and fade in on the 404; both success pages go from hidden to shown. Phone and tablet not checked.
- **Needs Michael:** look at the 404 and both success pages on staging, check and back up.
- **Next useful action:** none.

## 10 December 2026, 12:20 — Claude with Michael — faulty-terminal licence reminder (R-231)

- **Changed:** R-231 added to the roadmap: serve the final faulty-terminal release from Cloudflare, for licence reasons. Michael asked for the reminder. In faulty-terminal, branch `licence/react-bits-notice` adds the React Bits notice to the repo and the built files.
- **Checked how:** read the React Bits `LICENSE.md`. Nothing on the site changed; staging still loads faulty-terminal `8238870` (1.16.0).
- **Still open:** whether the faulty-terminal repo stays public (see R-231).
- **Needs Michael:** answer that question; commit these two files.
- **Next useful action:** none until the final release.

## 10 December 2026, 11:20 — Claude with Michael — Contact ripple transition removed (R-083)

- **Changed:** Michael: "tbh i don't like it! Can we drop it all and go back to the previous 'seps meet in the middle' transition?" Both Webflow pins put back and published to staging; the ripple code is removed from this repo and faulty-terminal 1.17.0 is reverted.
- **Outputs:** Home footer pin `ae567b2`; site footer terminal pin `8238870` (1.16.0). `src/home/contact-launch.js` removed; `dist/home.min.js` as at `c86042f`.
- **Still open:** The two-line transition is as it was before this work; no verdict on it recorded here.
- **Needs Michael:** try the contact form on staging, check and back up, update the local folders.
- **Next useful action:** none for the ripple.

## 10 December 2026, 11:15 — Claude with Michael — Contact form ripples into the success page (R-083)

- **Changed:** Michael asked for "a specific page transition from the contact form submit button" using the success page's Faulty Terminal and a ripple from the button. Built and published to staging. He then asked: "the ripple needs much more dynamic in-out-easing". Released and published to staging.
- **Outputs:** `src/home/contact-launch.js` (new), `src/home/index.js`, `dist/home.min.js`. For the easing: faulty-terminal 1.17.0 (`72d57a5`, `rippleCurve: 5`, quart in-out). Home footer pinned to `11ab96a` (was `ae567b2`); site footer terminal pinned to `72d57a5` (was `8238870`).
- **Checked how:** Chrome on the Mac, staging, 2044 x 1029, published `9107dce`, using the staging test trigger. Published `11ab96a`: ripple 1.57 s with a slow start, fast middle and long settle, median frame 20 ms, no errors. Terminal 1.17.0 loads on the 404 and both success pages. On `9107dce`: no restyling of Home, Back returns to Home. The form was not sent. Not checked: Safari, Firefox, phones, a real send.
- **Still open:** Rollback: Home footer pin back to `ae567b2` removes the transition; site footer terminal back to `8238870` (1.16.0, with its old integrity hash).
- **Needs Michael:** send the form once on staging, judge the easing, check and back up, update the local folders.
- **Next useful action:** Michael's verdict on the easing and speed.

## 10 December 2026, 09:05 — Claude with Michael — Page passes: stronger easing and a sharp menu zoom; arrows stay central (R-083)

- **Changed:** Michael: "the page transitions need in-out-easing to make it feel more dynamic", the project arrows "get pulled toward the centre when the bar grows - they should remain central", and the menu's arrow zoom was "pixellated". Both new passes now ease in and out much more strongly; each arrow stays centred in its strip; from the menu, the striped tile and arrow are redrawn as shapes and the old page fades to slate behind them.
- **Outputs:** `src/arrive/index.js`, `src/site/page-pass.js`, `project-arrow-grow.js`, `index.css`. Webflow site code pinned to `3f39da1` (stylesheet, `arrive.min.js`, `site.min.js`). Published to staging only.
- **Checked how:** Chrome on the Mac, staging, 2044 × 1029: the right arrow measured central in its widened strip; the menu link arrives on the estimate page with the tile's shape and colours passed across. Sharpness seen only in a slowed local copy with stand-in pages. Not checked: easing by eye, Safari, other widths.
- **Still open:** Rollback: all three pins to `e2f7ec7`.
- **Needs Michael:** try the menu link, the pricing button and the arrows on staging; update the local folder and the Cloudflare mirror.
- **Next useful action:** his verdict on the speed and feel.

## 10 December 2026, 08:35 — Claude, while Michael was away — Two new page changes, growing project arrows, the clipped "s" (R-083)

- **Changed:** Michael's four requests. (1) Going to the estimate page from the open menu or the pricing button now zooms into and through the slate arrow. (2) Sending the contact form should bring a line from the top and one from the bottom together, then part them to show the success page. (3) On desktop the previous and next arrows on project pages grow as the pointer gets close. (4) The "s" of "websites" in the folio wall heading is no longer cut off. He said: "You can commit abs push this session".
- **Outputs:** `src/arrive/index.js` (new, `dist/arrive.min.js`), `src/site/page-pass.js` and `project-arrow-grow.js` (new), `src/site/index.css`. In Webflow site code: site stylesheet and footer script pinned to `e2f7ec7`, a new `arrive.min.js` tag in the head, and the older menu slide told to stand aside. Published to staging only.
- **Checked how:** Chrome on the Mac, staging, 2044 × 1029. Menu link and pricing button both arrive on the estimate page. The success page loads cleanly with the transition set by hand; the form was not sent. Arrows grow and reset. The heading's "s" is whole. The two animations were watched only in a slowed local copy with stand-in pages, not on staging. Not checked: Safari, iPhone, Firefox, phone and tablet widths, reduced motion.
- **Still open:** A small fix after the publish (the contact lines span the whole window where a scrollbar takes up space) is in the repo but not pinned in Webflow; the next ship picks it up. Rollback: stylesheet pin back to `7495adc`, footer script to `02f30f1`, remove the `arrive.min.js` tag.
- **Needs Michael:** update the local folder, upload to the Cloudflare mirror, check and back up, and try all four on staging.
- **Next useful action:** Michael's verdict on the speed and feel of the two transitions.

## 9 December 2026 — Codex with Michael — Design review of published staging

- **Changed and outputs** — Reviewed the opening, first scroll and the route from Pricing to Contact (R-221, R-225, R-226 and R-083). Feedback is in this chat. The site was read only.
- **Checked how** — Replayed the opening in Chrome on the Mac Studio at 2044 × 1029. Sampled the first five seconds twice, including the individual pixels travelling from the central heart to the upper left. Scrolled through the folio wall, pricing, Work, testimonials and Contact. Viewed the Voice Focus case study and the 390 × 844 phone layout in the built-in browser.
- **Still open** — The comparison uses the earlier centred desktop design recorded on 24 November. The exact previous review was unavailable. Phone timing and Safari remain unchecked.
- **Needs Michael and next useful action** — At the next staging check and backup, see whether the Sheffield line catches your eye during a normal first visit. It carries the clearest introduction to the studio and was easy to miss beside the coral controls.






## 9 December 2026, 23:00 — Claude with Michael — Sideways scroll from the lent line

- Michael: horizontal overflow in the testimonials. The page was 102px too wide at 2044px: Portfolio's line, moved into `.content-main`, kept its side overhang.
- `testi-reveal.js`: the lent line fits the screen, with its colour splits where they were.
- `pricing-exit.js`: matches those splits by column widths, no longer by overhanging.
- **Needs Michael:** `npm run ship`, then the home script tag, publish to staging.

## 9 December 2026, 22:50 — Claude with Michael — Work comes up sooner; the pricing line sits on the bottom edge

- Michael: empty scroll between the pricing CTA and Work. In Webflow, `Portfolio` at 1280px and up: margin-top -50svh -> -75svh.
- Then: the pricing line floated about 11px off the bottom, with Portfolio's line showing under it. The "Pricing Section Desktop" interaction was moving it along with the other separators.
- `pricing-exit.js`: holds the line on the bottom edge, and widens it to match Portfolio's line (which overhangs the screen) before the two swap.
- **Needs Michael:** `npm run ship`, then the home script tag, publish to staging.

## 9 December 2026, 22:30 — Claude with Michael — Folio top gap, and the shadow at the scroll catch

- Michael: a band of folio missing under the line at the top; the catch stopped with the folio's shadow still on screen, needing another scroll.
- `testi-reveal.js`: Portfolio is `flow-root` while the line is lent out (its container's top margin was collapsing through, about 200px at desktop); the wall's catch lands 260px further on, so the shadow leaves in the same glide.
- **Needs Michael:** `npm run ship`, then the home script tag, publish to staging.

## 9 December 2026, 22:20 — Claude with Michael — One line to the end; the wall holds while the bubbles leave

- Michael did not like a line capping the leaving wall (wiped on from the right or not): it drew the eye to the clipped bubbles. Instead the folio's line stays pinned through the testimonials, and the wall must not clip.
- `testi-reveal.js`: Portfolio's line is lent to `.content-main` (stays to the end of the page); wall section one screen taller with Contact pulled up over it, so the wall stays put while it fades; timeline end adjusted to match.
- `heart-morph.js`: allows for the held wall (start point, tile positions).
- **Needs Michael:** `npm run ship`, then the home script tag, publish to staging. Not yet seen running as built.

## 9 December 2026, 22:10 — Claude with Michael — Folio lifts off the testimonial wall

- Michael chose the mock-up with the wall already in place and a shadow from the folio, no line on the wall ("bingo").
- New `src/home/testi-reveal.js` (desktop, motion on, not lite): wall pulled up one screen behind Portfolio; its opening tilt retimed (10 → 18 timeline units); Portfolio's line holds to the end of the section; the standalone line before the wall is hidden (it also no longer shows over the sections after).
- Also adjusts the wall's menu jump and scroll catch, and the speech-bubble fly-off start (`heart-morph.js`).
- **Needs Michael:** `npm run ship`, then the home script tag, publish to staging, try it.

## 9 December 2026, 21:30 — Claude with Michael — Pricing cards leave through their own mask and become the line (R-083)

- **Changed:** Michael asked (experimental, he has a backup) for the card text to stagger off the opposite way, the mask to take the cards to the bottom as a separator that stays through the pricing call-to-action, and Portfolio to capture it. New `src/home/pricing-exit.js`. On a prototype: "it works", with the call-to-action to arrive later to stop the cross-fade; then "Yes that works. Build it". "Pricing Section Desktop" still needs its "Cards push out left" action removed and the call-to-action actions moved later; that goes in with the new script tag. Not yet committed, shipped or published.
- **Checked how:** prototype in Chrome on staging, about 2044×1029 and 2044×973, at scroll stops. Not checked: motion, Safari, other desktop sizes. Evidence: none until shipped. Acceptance: pending.
- **Needs Michael:** `npm run ship`, publish to staging, try it.
- **Follow-up, 21:30:** Michael: "the cards need an extra beat of still time to be readable though - it's too easy to skip past them in a single scroll". Pin 7 → 8 screens, the extra screen standing still on the cards; the scroll catcher (`src/site/scroll-magnet.js`, new `data-snap-progress`) now stops a flick there. Needs the interaction end at `bottom -550%` and both script tags (site and home). Not yet tried in a browser.

## 9 December 2026, 21:15 — Claude with Michael — Intro keeps only its top separator (R-083)

- **Changed:** Michael: "the intro section should only have the top sep - the next one comes in with about.top and stays right until it breaks out into the pricing cards". New `src/home/separator-handover.js`: the folio wall's line is hidden once the Intro's top line reaches it. At tablet and below, where About's own line is switched off, it shows again on About's top edge. About's line was not moved: on desktop it already behaves as described. Not yet committed, shipped or published.
- **Checked how:** the same code run in Chrome on staging in frames of 1440×800, 820×900, 390×760 and 844×390, scrolling down and back up. Checked at scroll stops; motion, Safari and real devices not checked. Evidence: none until shipped. Acceptance: pending.
- **Needs Michael:** `npm run ship`, new Home footer tag, publish to staging, try it.

## 9 December 2026, 20:45 — Claude with Michael — First separator rides the folio wall while it parts (R-083)

- **Changed:** Michael asked whether the first separator could rise with the bottom of the folio wall during the parting and come back down afterwards. New `src/home/separator-rides-wall.js`, imported in `src/home/index.js`. It follows the front folded row, only while the fold is under way; off with reduced motion. Not yet committed, shipped or published.
- **Checked how:** the same code run in Chrome on the published staging page, at 2044×973 and in frames of 390×760, 820×900 and 844×390: the line sits under the wall through the parting and returns to the bottom. Checked at scroll stops; motion, Safari and real devices not checked. Not built locally. Evidence: none until shipped. Acceptance: pending.
- **Needs Michael:** `npm run ship`, new Home footer tag, publish to staging, try it.
- **Follow-up, 20:50:** shipped as 0bb2270; Michael on staging: "it doesn't quite match the movement of the bottom edge". Cause: the script read the wall before GSAP moved it (about 54px behind at speed). Now runs on GSAP's ticker; the same change tried on staging held within 0.4px during a wheel scroll at 2044×1029. Needs shipping again.

## 8 December 2026, 17:47 — Claude with Michael — Bevel on the contact button's hover and focus (R-083)

- **Changed:** Michael: "add a slight bevel to the Get in touch button hover and focus state in the contact form - I've already done the resting state". Top edge on hover and focus is now a lighter raspberry; new Palette variable "Raspberry Light" (`--raspberry-light`, the style tool flattens a colour mix written directly). Resting state untouched. Published to staging only. Michael also deployed the mirror (version 0840b2f7) and pulled with boss's roadmap-order commit on top.
- **Checked how:** published staging CSS read in Chrome; look previewed on staging before publishing, desktop only. On keyboard focus Chrome's default outline largely hides the bevel (left as is). Evidence: verified (live). Acceptance: pending.
- **Needs Michael:** try the menu and this button on your iPhone; Webflow backup; `git pull`.
- **Next useful action:** Michael, at the end of the session: "We're 10 tasks from Launch. That will be our next session".

## 8 December 2026, 17:40 — Claude with Michael — Instant Estimate moved into the menu list, under Pricing (R-083)

- **Changed:** Michael first asked for a two-column menu with the pricing call-to-action; after a mock-up, "it was too busy". Instead the existing Instant Estimate button now sits under Pricing at all sizes ("tablet and mobile can get the same treatnent"), at the links' size, in the sans-serif, with a larger square tricolour, slate arrow and halved corner radii ("much better. keep it"). Moved inside the SB Header component; sized with the button's **Menu** variant; no new classes. Fixed afterwards: arrow outside the button on phone (width cap), a flash on first open (menu script), tiny button on short desktop screens (a pricing rule in the Home CSS). Site footer loads `site.min.js@fb39d0e`, Home head `home.min.css@fb39d0e`. Published to staging only.
- **Outputs:** commit fb39d0e.
- **Checked how:** published staging, Chrome on the Mac Studio: 2044 px wide; 1366×700, 768 and 393 px wide in a frame; the button stays unseen until the open animation starts; project page (Farmer Norton) and Estimate page at 1366×700. Not checked by me: Safari, real phone or tablet (flash and arrow fixes). Evidence: verified (live). Acceptance: pending.
- **Needs Michael:** try the menu on your iPhone; `git pull`; upload `dist/` to the mirror (`npx wrangler deploy`); Webflow backup.

## 8 December 2026, 17:05 — Claude with Michael — Easter egg on the top heart opens the terminal debug panel (R-190)

- **Changed:** Michael asked for a coin-flip or spinning pixel on hover, and a centre coral pixel that wobbles, "degausses" and opens the Faulty Terminal debug panel. After a preview he chose spin C (coin flip) and the top heart only ("remove it from the contact section heart"). On the panel: "the debug panel stays" (so R-057 stays dropped). Mouse and keyboard only; no motion with reduced motion; no colour split in lite mode. New `src/home/heart-egg.js`. The fixed header now lets the mouse through its empty areas on Home (it covered the heart). Home footer loads `home.min.js@73ca1a1`; published to staging only.
- **Outputs:** commit 73ca1a1.
- **Checked how:** published staging, Chrome on the Mac Studio, 2044 px wide: the centre pixel opens and closes the panel. Before publishing, the same code run on the staging page: pixels flip, Enter opens and closes the panel, the seven menu links, phone and email are still clickable, Contact heart untouched. Not checked: Safari, phone, tablet. Evidence: verified (live). Acceptance: pending.
- **Still open:** R-190 also asks for a fixed font colour in the panel; nothing was changed in the panel itself.
- **Needs Michael:** try it on staging; `git pull`; Webflow backup.

## 8 December 2026, 16:45 — Claude with Michael — 1px drop on the raspberry separator segment fixed (R-083)

- **Changed:** in "Separator Grow In", the Rasp step was not limited to its own separator, so it left a transform on the raspberry segment of every separator on Home. Now limited **within** the same separator as Coral and Teal. Published to staging only.
- **Checked how:** Michael on the published staging site: "that's done it". Evidence: verified (live). Acceptance: accepted (8 December 2026), this fix only.

## 8 December 2026, 16:35 — Claude with Michael — Pricing starts later, holds longer; arrow stays slate (R-083)

- **Changed:** Michael asked for the About bottom panel to be seen leaving, a longer beat on the pricing call-to-action without the roll-back, and a slate arrow. Pricing sequence starts ¾ screen later (new Tuning variable Pricing Shapes Start); call-to-action holds ½ screen more; pin 5¾ → 7 screens ("Pricing Section Desktop" end `bottom -450%`, actions shifted). Scroll catcher now finds the point where the pin lets go, so it catches there instead of pulling back. Arrow: Slate on the existing Grad Arrow Wrapper XXL class.
- **Checked how:** published to staging; Chrome on desktop, about 2000 px wide. Pin is 7 screens; no blocks before ¾ screen; one scripted wheel scroll was caught exactly at the end of the pin and the next left freely; arrow stays Slate on hover. Trackpad feel not tested (Michael's to judge). Evidence: verified (live). Acceptance: pending.
- **Needs Michael:** try it on staging; `git pull`; Webflow backup.

## 8 December 2026, 16:05 — Claude with Michael — Marquee sweep has its own colour (R-083)
- **Changed:** Michael chose #27434a, "yes". New Palette variable "Marquee Sweep" (`--marquee-sweep`); the sweep and the reduced-motion marquee background use it. Removed the unused angled exit mask. Home head now loads the new `home.min.css`.
- **Needs Michael:** `git pull`, then `npx wrangler deploy` for the mirror; take a Webflow backup.

## 8 December 2026, 16:00 — Claude with Michael — Fade in removed; end timing set (R-083)
- **Changed:** Michael: "remoev the fade in" and "that end timing is pretty good now". "Promise to Sectors Sweep" restored to the angled sweep (xPercent 50 to -50). `.about-section.bottom` desktop `margin-top: -55svh`. The marquee fade out stays.
- **Checked how:** published staging, desktop Chrome: sweep position and margin read back. State: built, verified (live); acceptance pending.
- **Still open:** Michael is trying a colour for the sweep (now `var(--slate)`, #223f45, in `src/home/index.css`; `--slate` is used elsewhere, so a different colour needs its own variable).

## 8 December 2026, 15:57 — Claude with Michael — Marquee fades in; bottom panel closer again (R-083)
- **Changed:** Michael: "apply both". "Promise to Sectors Sweep" now fades the slate in (held at xPercent -50, opacity 0 to 100%) instead of sweeping it across. `.about-section.bottom` desktop `margin-top: -40svh`.
- **Checked how:** published staging, desktop Chrome: slate opacity 0, 0.5, 1 across the phase; margin applied. State: built, verified (live); acceptance pending.
- **Being previewed, not applied:** margin -55svh ("there's still room to bring about.bottom in further").

## 8 December 2026, 15:50 — Claude with Michael — Marquee fades out; shorter gap to the bottom panel (R-083)
- **Changed:** Michael: "You can apply what you have so far". "Marquee Exit Reveal" now fades the marquee panel's opacity 100% to 0% from `bottom 50%` to `bottom top` (replaces the angled wipe, and the 15:40 timing). `.about-section.bottom` has `margin-top: -25svh` on desktop (tablet and phone keep their own).
- **Checked how:** published staging, desktop Chrome: fade at half way is 0.5, panel settles 0.75 screen after the last letter leaves. State: built, verified (live); acceptance pending.
- **Left over:** the angled exit mask in `src/home/index.css` (`--_animation---ticker-exit-edge`) now does nothing and can be removed with the next home CSS release.
- **Being previewed, not applied:** fade-in in place of the entry sweep; margin -40svh.

## 8 December 2026, 15:40 — Claude with Michael — Marquee's last letter no longer fades early (R-083)
- **Changed:** "Marquee Exit Reveal" now `bottom 100%` to `bottom -50%` (was `bottom 200%` to `bottom top`). Michael: "yes". Michael also moved the "TECH" stagger later in "About Section Bottom" himself.
- **Checked how:** published staging, Chrome, 1440×900 frame: the final "h" stays solid as it crosses. State: built, verified (live); acceptance pending.

## 8 December 2026, 15:31 — Claude with Michael — Bottom panel changes reverted (R-083)
- **Changed:** Michael: "revert". "About Section Bottom" is back to `top 65%` to `bottom -10%`; Site footer back to `site.min.js@2199045`; `data-snap-ahead` removed from the panel; `scroll-magnet.js` restored. This supersedes the two entries below as far as the bottom panel and scroll catcher go. The About first half (0.86 / 1.32 / 0.75) and the longer pricing card hold stay.
- **Still open:** the bottom panel's pace ("too short") and the pricing CTA ("too short") from Michael's list.

## 8 December 2026, 15:25 — Claude with Michael — Scroll catcher carries a coasting scroll into the bottom panel (R-083)
- **Why:** Michael: "it's better but still catches". A gentle scroll halted about half a screen short, paused about half a second, then was restarted by the settle step.
- **Changed:** a section with `data-snap-ahead` (only `.about-section.bottom`) now takes over a slowing scroll that would run out inside its zone, starting at the incoming speed. Other sections are unchanged. Michael: "Ok go for it. ... We'll take this one last stab".
- **Checked how:** published staging, desktop Chrome, 2044×1029, simulated scrolls traced every 0.1s. Gentle and strong coasting scrolls from 0.8 to 2 screens out ran into the panel without stopping; upward scrolls were left alone. A stepped mouse wheel still pauses before gliding in. Not judged on a real trackpad. State: built, verified (live); acceptance pending.
- **If it still isn't right:** he may revert. Before today the bottom interaction ran `top 65%` to `bottom -10%` and the site script was `@2199045`.

## 8 December 2026, 15:20 — Claude with Michael — About and pricing scroll pacing (R-083)
- **Changed, at Michael's direction:** About first half cut by a quarter (Tuning: Top Hold 0.86, Top Sweep 1.32, Marquee Length 0.75). "About Section Bottom" interaction now `top 55%` to `bottom 24%` (was `top 65%` to `bottom -10%`). "Pricing Section Desktop" pin ends `bottom -325%` (was -300%), with the push-out and CTA steps 0.219 units later, so the finished cards hold about 0.5 screen; Pricing Shapes Drop End 0.1435, Form End 0.3061, Card Stagger 0.0239.
- **Scroll catcher:** the bottom panel could stop partway in. New optional attribute `data-snap-ahead` gives one section its own settle zone; set to 0.9 on `.about-section.bottom` ("let's go with your suggestions"). Other sections keep 0.35.
- **Outputs:** `src/site/scroll-magnet.js`, built site script, Site footer pin, the attribute in Webflow.
- **Checked how:** published staging, desktop Chrome, 2044×1029, simulated wheel scrolls. Five downward scrolls (gentle and strong) all ended exactly on the panel; three upward ones were not pulled back. Not judged on a real trackpad. State: built, verified (live); acceptance pending.
- **Needs Michael:** try it on his trackpad, take a backup, `git pull`. No mirror deploy needed (it only backs up the stylesheets).

## 8 December 2026, 14:55 — Claude with Michael — About section scroll lengths in Tuning variables (R-083)
- **Changed:** Michael wants to retune the About scroll pacing by hand (approved: "yes."). Three lengths were fixed numbers in `src/home/about-sequence.js`; they now come from the Webflow "Tuning" variables `About Top Hold screens` (1.15), `About Top Sweep screens` (1.76) and `About Marquee Length` (1). The sweep is now counted in screen heights, not 1.1 x screen width: the same at 1440x900, shorter on wider windows.
- **Outputs:** the three variables; `src/home/about-sequence.js`; built home script; Home footer pin.
- **Checked how:** staging, desktop Chrome, 1440x900: lengths unchanged (hold 1.15, sweep 1.76, marquee 9.86 screens); trial values 0.8, 1 and 0.5 set in the browser gave 0.8, 1.0 and 4.93.
- **Still open:** bottom panel and pricing CTA lengths.
- **Needs Michael:** set the numbers, publish to staging, take a backup.

## 8 December 2026, 13:00 — Claude with Michael — iOS Safari toolbar flash at the end of the wipe (R-083)
- **Changed:** Michael reported a brief flash behind Safari's toolbar (iOS 27.2.1) at the end of the wipe ("fix it"). His screen recording showed the teal layer, not slate: the layer elements were left on the page for an instant after the transition. They are now invisible, and the colour is painted only on the transition's copies. Same movement.
- **Also:** Michael is adding his `Project Body` class (DarkGrey) to the Body of each project page, to stop slate showing behind the toolbar during the wipe.
- **Outputs:** `tools/wipe-keyframes.cjs`, `src/site/index.css`, built CSS, Site head CSS pin.
- **Checked how:** desktop Chrome on staging, recorded in the project note `claude/single-pass-wipe-2026-12-08.md`. Not testable here on iOS.
- **Needs Michael:** try on iPhone; finish the class on the other project pages; take a backup; `git pull`, then `npx wrangler deploy`.

## 8 December 2026, 12:45 — Claude with Michael — Single-pass wipe uses the old wipe's movement (R-083)
- **Changed:** Michael felt the one-pass movement had lost something. From a comparison mock-up he picked option A ("A definitely"): three full-screen colours, 100ms apart, each easing on its own as in the old two-part wipe, crossing once (1.35s). Replaces the swelling bars of 12:30.
- **Outputs:** `tools/wipe-keyframes.cjs` rewritten; rules in `src/site/index.css`; Site head CSS pin updated (the head hook and the site script are unchanged).
- **Checked how:** positions calculated from the generated rules; staging check recorded in the project note `claude/single-pass-wipe-2026-12-08.md`.
- **Needs Michael:** try it on staging, take a backup, `git pull`. No mirror deploy needed (it only backs up the stylesheets).

## 8 December 2026, 12:30 — Claude with Michael — Swelling bars in the single-pass wipe (R-083)
- **Changed:** the three bars between project pages now start thin (3% of the screen), swell towards the middle (55%) and shrink again, with easing, over 1.2s. Michael picked those numbers from a mock-up ("build - give me exact steps").
- **Outputs:** new `tools/wipe-keyframes.cjs` holds the three numbers and writes the rules into `src/site/index.css` (`node tools/wipe-keyframes.cjs && npm run build`). The Site head hook now makes three bar elements.
- **Checked how:** bar positions calculated from the generated rules; staging check after publishing recorded in the project note `claude/single-pass-wipe-2026-12-08.md`.
- **Needs Michael:** try it on staging, take a backup, `git pull`. No mirror deploy needed (it only backs up the stylesheets).

## 8 December 2026, 12:10 — Claude with Michael — Single-pass wipe between project pages (R-083)
- **Changed:** project arrows and swipe now make one sweep (cross-document view transition): raspberry, coral and teal, 1.5 screens wide, 0.9s, the new project appearing behind its middle. Look in `src/site/index.css`, click half in `src/site/page-wipe-click.js`. A small `pagereveal` hook stays inline in the Site head (it must run before first paint), plus two `mwp-single` lines in the Home to Estimate transition script. Browsers without support keep the old two-part wipe.
- **Michael:** of the first trial, "it works", then asked for no charcoal, a wider sweep, and the code in the jsDelivr deployment; "yes commit, push and publish".
- **Checked how:** see the project notes; this entry was written before the release was tested on staging.
- **Still open:** phone, tablet, Safari, Firefox, reduced motion. The Cloudflare mirror still has the previous stylesheet.
- **Needs Michael:** check and back up; `git pull`, then `npx wrangler deploy`.

## 2 December 2026 (late night) — Claude with Michael — Colour lab loader added to the site (R-228)
- **Changed:** registered inline script **MWPLab 1.0.0** applied in the site footer (the only change in Webflow). It loads `dist/lab.min.js` from jsDelivr, pinned to commit `282afdc`, and only on a `*.webflow.io` host with `?lab` or the session flag. Inert on the live domain. Michael's site code boxes, MWPPerf and TunerLoader were not touched.
- **Checked how:** the pinned URL serves the new file (pop-out strings present, overlay gone; checked by reading it, not by hash: my shell and Chrome link couldn't reach jsDelivr). Not yet seen running on staging.
- **Needs Michael:** publish to staging, open `/?lab&ft-debug`, pop both panels out, reload and click through pages. To change the lab later: push, then update the commit in MWPLab (new version).
- **Not published.**

## 2 December 2026 (night) — Claude with Michael — Colour lab: terminal controls removed, pop-out window added (R-228)
- **Changed:** the lab's own Faulty Terminal controls are gone (the "Terminal look" section, its CSS and overlay, and the terminal values in the saved state), because Faulty Terminal v1.14.0 has its own GRADE controls. The lab now has a ⧉ button that pops the panel out into its own browser window, copied from the FT debug panel's pop-out (named window, session flag, style clone, the next page finds the window by name and moves the panel back in; shift-click for always-on-top Picture-in-Picture). Window name `mwp-lab-panel`, so it can sit beside the FT debug panel. `src/lab/index.js`, `dist/lab.min.js` (18.7 kB, 7 kB gzipped) and `docs/colour-lab.md` updated.
- **Checked how:** headless Chromium against a stand-in page: panel pops out, colours and sliders work inside the popup, a page reload brings the panel back into the same popup with the values kept, closing the popup returns the panel to the page, no errors; run on both the source and the built file. Not checked: Safari, Firefox, Picture-in-Picture, or both panels popped out together on staging.
- **Not done:** the lab is still not loaded on the site (phase 2); the site footer still pins Faulty Terminal v1.13.6 (v1.14.0 is a separate change). Nothing published or committed.
- **Needs Michael:** try it (load `dist/lab.min.js` on staging with `?lab&ft-debug`, pop both out, reload and navigate); commit; confirm D-030.
- **Next useful action:** the loader from `docs/colour-lab.md`, pinned to a commit, then pick the light scheme.

## 27 November 2026 (night) — Claude with Michael — Colour lab moved into the repo for phase 2 (R-228, D-030)
- **Changed:** the light-mode colour panel (inverse start, whole-palette sliders, Faulty Terminal filter and overlay with blend modes, "keep changes on refresh") is now `src/lab/index.js`, built `dist/lab.min.js`, written up in `docs/colour-lab.md`. New roadmap item R-228 (phase 6) and decision D-030 (proposed).
- **Webflow:** the six registered scripts and the loader used for testing (MWPLab1 to 6, MWPLabLoader) are removed from the site and deleted. Nothing about the lab is left on staging or the live domain. Michael's site code boxes were not touched.
- **Checked how:** the built file was run in a headless browser against a stand-in page (panel opens, blend and overlay apply, changes survive a reload, untick clears them, remove panel leaves nothing behind, no errors). Before the move, the registered copy was checked byte for byte against the source and ran on staging with `?lab`. Not re-checked on staging after the move, because it is no longer loaded.
- **Not done:** the loader is not registered anywhere (phase 2). `dist/lab.min.js` was built alone with the same esbuild settings as `build.cjs`; the other bundles in `dist/` were not rebuilt.
- **Needs Michael:** confirm D-030; add R-228 to your boss list if you want it there; commit (nothing is committed).
- **Next useful action:** in phase 2, add the loader from `docs/colour-lab.md` pinned to a commit, pick the light scheme, then move the values into the Webflow variables.

## 25 November 2026 (night, late) — Claude with Michael — Scroll cue: "Scroll" letter roll, then the sweep on "for more" (R-226)
- **Designer:** the scroll cue is now two TextBlocks in Scroll Wrapper: "Scroll" (Scroll Cue Text + new combo `is-roll`, display flex) and "for more" (Scroll Cue Text + new combo `is-sweep`, carries the gradient clipped to the text). Base Scroll Cue Text no longer carries the gradient. New combo classes logged under D-006.
- **Home head:** the scroll cue block is replaced. A script splits "Scroll" into masked letters, each holding two identical copies, and adds a hidden copy of the word for screen readers. Each letter rolls downwards (the copy drops in from -100% as the letter leaves to 100%), staggered 50ms per letter. Then the highlight sweeps across "for more". Both run on one clock and loop: the Tuning variable Scroll Cue Sweep s (default 2.4s) is the whole cycle (roll in the first ~18%, sweep from ~32% to ~82%). Reduced motion: no roll, and "for more" is plain at 60% offwhite.
- **Still to check (Michael):** publish to staging and watch it; the Scroll Wrapper bottom multipliers at 1280/1440/1920 in the Designer; Scroll Cue Text margin-right against the letter-spacing.

## 25 November 2026 (night) — Claude with Michael — Tuning finished; bundles held until the deployment stage
- **Decision (Michael):** hold here. The jsDelivr bundles (plan steps B1 to B6) and the clean-up (step C) are done as part of the deployment stage, not now. Until then the custom code boxes stay the source of truth and `src/` stays stale.
- **State:** tuning is complete: 65 Tuning variables, all four boxes (Site head and footer, Home head and footer) read them. Newest copies of the boxes are in `snapshots/2026-11-25-tuning-batch2/`. Everything is on staging only; nothing published to the live domain.
- **Prepared for the deployment stage:** `docs/bundle-map.md` (where each block goes, what stays inline, the timing question to settle when cutting). Nothing moved.
- **Still open for Michael:** pricing on tablets, centring the pricing cards on short wide screens, re-adding the boss tasks.

## 25 November 2026 (night) — Claude with Michael — Tuning stage, batch 2: Home head and Home footer read the Tuning variables
- **Wired:** Home footer (37,564 characters, 24 settings: ticker, pricing, heart, logo marquee) and Home head (44,706 characters, 6 settings: menu jump settle, contents line and rail, scroll cue sweep, arrival cover failsafe, back landing delay). All 65 variables are now used.
- **Checked on staging:** both boxes match their hashes; no errors scrolling pricing, ticker, heart; Logo Marquee Speed 180 to 360 halved the loop time and Scroll Cue Sweep 2.4 to 4.8 showed live, then both restored to 180 and 2.4 and verified. Pricing right at 1366x800 (pinned, cards dropped clear of the menu) and 1366x700 (stacked).
- **Dead `.mwp-scroll-cue` rules:** already gone from the Home head, nothing to remove.
- **Snapshots:** `snapshots/2026-11-25-tuning-batch2/` holds all four boxes as now published.
- **Next:** bundle stages (B1 refresh src per feature, build, compare).
- **Published to staging only.**

## 25 November 2026 (evening) — Claude with Michael — Tuning stage, batch 1: Site head and Site footer read the Tuning variables
- **Plan (Michael's call):** tuning first, then bundles. Plain numbers live in the Webflow Variables collection "Tuning" (65 variables, clear names, glossary in `docs/tuning-glossary.md`). Code reads them as `--_tuning---<name>` through `MWP.tune(name, fallback)` with today's value as the fallback. Lists, selectors, easing curves and media-query widths stay in code.
- **Batch 1 wired:** Site head (27,103 characters): resize wait, page morph timings, contact bubble margin/gap/hide delay/copied message. Site footer (32,874 characters): terminal scales, folio preview, project slide, scroll magnet, swipe.
- **Checked on staging:** both boxes match their hashes on `/`, `/estimate` and `/portfolio/halstead-glass`; test frame 0 errors; changing Contact Bubble Button Gap from 14 to 30 and publishing changed the live gap, then restored to 14 and verified.
- **Snapshots:** `snapshots/2026-11-25-tuning-batch1/` (site-head.html, site-footer.html). Baseline stays in `snapshots/2026-11-25/`.
- **Next:** batch 2 = Home footer (30 variables) and Home head (6), plus removing the dead `.mwp-scroll-cue` rules.
- **Published to staging only.**

## 25 November 2026 (late afternoon) — Claude with Michael — Header phone/email: hover bubble with Copy replaces the sliding label
- **Why:** with the nav on the right in the hero, the email label slid open off the right edge of the screen. Michael didn't like the expanding treatment anyway. Instruction: all JS and CSS in the custom code boxes, no registered scripts (Michael, 16:49).
- **Site head:** removed the hover rule `.menu-button:is(:hover, :focus-visible) .menu-button-label` (768px+, hover). Kept the menu-open rule (labels open at 992px+ while the menu is open). Added at the end: `.mwp-contact-tip` styles and a script that adds one bubble after each `.contact-btn-wrapper .menu-button` (phone, email): number/address text (from the Menu Button Label) + a Copy button (clipboard API, execCommand fallback, "Copied" for 1.6s). Shows on hover (hover-capable devices) or keyboard focus; stays while the pointer is on the bubble; hides 250ms after leaving, on Escape, on scroll and resize. Placed under the button (above if there's no room), clamped 12px inside both screen edges, pointer follows the button. Lives inside the wrapper so Tab goes link → Copy → next link. Rest of the Site head unchanged (echo checked).
- **17:00 follow-up (Michael):** bubble raspberry with white text; Copy button coral with dark grey text (#2b2b2b), white on hover/focus; Copy label centred (inline-flex, line-height 1, `text-box: trim-both cap alphabetic`). Site head re-read first (unchanged), only the `.mwp-contact-tip` styles changed.
- **Scroll cue on the strapline's line (desktop and up):** measured on staging at 2044 × 1029: strapline bottom 952px, cue bottom 933px. Cause: Logo Wrapper's bottom padding comes from the `--can-blur` combo (section-padding variable; ×1.25 at 1280, ×1 at 1440, ×0.75 at 1920) while Scroll Wrapper had a fixed 6rem. Scroll Wrapper `bottom` now uses the same values (variable at base; calc ×1.25 / ×1 / ×0.75 at 1280 / 1440 / 1920). The API reads calc-with-variable back as the bare variable, so the multipliers need a Designer check. Tablet (2rem) and phone (1rem) unchanged.
- **Earlier the same afternoon:** the old `.mwp-scroll-cue` CSS was already removed from the Home head (replaced by the `.scroll-cue-text` sweep).
- **Not published.**

## 25 November 2026 (afternoon) — Claude with Michael — Scroll cue rebuilt natively; flash before the intro fixed (R-226, R-221)
- **Why it flashed:** Hero Fade Out Desktop's scrubbed "Scroll Icon Fade Out" (100% → 0% on Scroll Wrapper) draws its start (100%) as soon as the scroll animations are built, and the Home head's redraw does the same, so the cue showed until the Hero load timeline reached 4.03s and jumped it to 0 before fading in. The old "Scroll Icon Hidden" step at 0s had gone from the timeline.
- **Hero load timeline (i-4c8b3fb2):** added "Scroll cue held hidden until its fade-in" (Scroll Wrapper opacity 0% → 0%, 0s to 4.03s, same pattern as "hero H1 Opacity"); "Scroll Icon" now targets Scroll Wrapper only (the second class id no longer existed). Everything else re-sent unchanged (read back checked).
- **Cue is now native (Michael: "yes. backed up"):** new class **Scroll Cue Text** (offwhite variable, 0.8em, 600, letter-spacing 0.45em, margin-right -0.45em, uppercase, line-height 1, nowrap) on a new Text Block "Scroll for more" inside Scroll Wrapper. Removed: the letters embed and the two hidden Icon Scroll embeds.
- **Later the same afternoon (Michael didn't like the split-letter pulse, with or without yoyo; wanted the original white fade moving across the text):** Scroll Cue Pulse deleted. Scroll Cue Text now carries (Designer) a gradient clipped to the text: offwhite at 35% with a full-offwhite band at 50% (30%/70% edges), `background-size: 300% 100%`, `background-position: 100% 0`, colour transparent. The Home head's old `.mwp-scroll-cue` block is replaced by `.scroll-cue-text { animation: mwp-cue-sweep 2.4s ease-in-out infinite }` (background-position 100% → 0%), reduced motion: no animation, plain offwhite at 60%. Rest of the Home head unchanged (echo checked). Michael's last per-letter version (15 letters, 0.08s apart, letter-spacing from Scroll Wrapper's KernWide - XL, last letter's spacing 0) is recorded here in case it's wanted back.
- **Superseded:** new interaction **Scroll Cue Pulse** (i-259165ef): page load, split by characters, each letter 35% → 100% over 0.72s, 0.12s apart, ease sine.inOut; reduced motion: no animation. **Michael to set Loop (infinite) + Yoyo on its timeline in the Interactions panel**: the API has no repeat setting.
- **Left in the Home head, now unused:** the `.mwp-scroll-cue` rules and `mwp-scroll-cue-pulse` keyframes (harmless; remove at the next Home head edit or the consolidation). The `.scroll-wrapper` cqw fallback stays.
- **Not published.**

## 25 November 2026 (morning) — Claude with Michael — New hero, step 1: desktop layout in the Designer (R-221, D-029)
- **Michael's call:** the new layout starts at desktop; tablet and phone keep the centred hero for now. Michael approved a new class, **Hero Wordmark**, on the hero H2 (D-006).
- **Pinned at Tablet first** (current values that tablet inherited from desktop): Logo Wrapper `display:flex`, `flex-grow:0`, side margins auto, `align-self:center`, padding 0; MWP-Logo side margins auto, `align-self:center`; Hero Strapline `text-align:center`, `margin-bottom:10px`; Scroll Wrapper `right:auto`; Hero Wordmark `margin 19px/13px`, `padding-bottom:10px`, `font-size:68px`, `align-self:auto` (the h2 tag values).
- **Desktop (base):** Logo Wrapper is a grid (`max-content` column; rows `auto 1fr auto`), fills the hero height (`flex-grow:1`), sits on the container's left edge, padding 3rem top / 6rem bottom. Heart top-left; Hero Wordmark `font-size:9.5cqw`, no margins, at the bottom of the middle row; strapline right-aligned under the wordmark's end. Scroll Wrapper `right:0`, `bottom:6rem`.
- **Not yet:** the nav still sits top-left in the hero, over the heart (next step, with R-225); "SCROLL FOR MORE" text (embed + letter pulse in the Home head); size and spacing tuning on staging; lite stylesheet check; the PricingCTA colour fix was done by Michael in the Interactions panel.
- **H1 (tagline), same morning:** Heading 10 (the hero H1 only, not the h1 tag) now sits left of where the nav will go: `right` 17.75rem at base, 14.75rem at 1280, 16.25rem at 1440, 14.75rem at 1920 (the h1 tag's old offsets plus the nav group's ~13.5rem and a ~1.25rem gap). Tablet pinned back to `right: 0%` (the tag's tablet value).
- **Nav (Michael: "yes" to the plan, 11:15):**
  - New Animation variable **Hero Nav Right** (number, default 1; CSS `--_animation---hero-nav-right`).
  - New interaction **Hero Nav Slide Desktop** (i-bb6058e4): scroll trigger on `.folio-wall`, start `top -10%` (just after the H1 fade ends in Hero Fade Out Desktop), plays on the way down, reverses on the way back; one action sets Hero Nav Right to 0 over 0.6s (ease 3). Reduced motion: skip to end. Off at tablet and below.
  - **Home head**, appended at the end (everything above unchanged, echo checked): a CSS rule (992px+) shifting `.mwp-css-nav_menu` and `.nav-block-wrapper` by `--mwp-nav-shift` × Hero Nav Right, and a small script that measures `--mwp-nav-shift` (room right of the buttons inside `.mwp-css-nav_inner`) on load and on `MWP.onResize`. No script = nav stays left.
  - Not done yet: holding the nav while a button has keyboard focus; phone/email hover labels may need to open leftwards at the right edge; repo snapshot of the Home head still to be refreshed.
- **Not published.** Michael backs up and publishes.

## 24 November 2026 (late evening) — Claude with Michael — New hero chosen (R-221, D-029); nav move is next
- **Decided:** the new home hero (D-029). Desktop: big horizontal wordmark bottom-left, heart top-left, nav top-right, SCROLL FOR MORE bottom-right. Portrait tablet: vertical wordmark reading top to bottom, flush with the heart's left edge. Phone: not vertical; full-width horizontal proposed.
- **Built so far:** Michael's own test versions (screenshots in chat); nothing published or written by Claude in Webflow.
- **Added:** R-225 (animate the nav from top-right to top-left out of the hero), R-226 (motion and link for the scroll cue) and R-227 (the 5% saturation boost site-wide, with a matching Faulty Terminal background colour). None is in boss yet.
- **Next session, first job:** R-225, worked out live in the Webflow Designer with a rough version on staging first; then finish R-221 (gaps, margins, phone).
- **Notes:** `claude/hero-redesign-2026-11-24.md` in the Claude project.

## 24 November 2026 (evening) — Claude — jsDelivr deployment parked until launch prep (R-117)
- **Michael's call:** the bundles (step B) and the clean-up (step C) wait until the rest of the design task list is done, because that work may still touch the custom code. They come back as a launch prep step.
- **Until then:**
  - the custom code boxes are the source of truth;
  - every change gets a staging publish, a hash check of all six boxes, a snapshot and a STATUS entry;
  - new scroll, resize and frame code goes on `MWP`.
- **Box sizes now:** Site head 19508; Site footer 31217; Home head 43572; Home footer 36404; Estimate 796 / 3245.
- **When it resumes:** `docs/js-consolidation-plan.md`, step B, starting with the one-variable Tuning test (B4), then refresh `src/` from the boxes (B1).

## 24 November 2026 (evening) — Claude with Michael — Designer session finished (R-117 step A3, R-146)
- **Task 4, folio link underline: stays in code.** Folio List Link's background is a Designer gradient layer (raspberry, coral and teal in thirds). The Site head adds `background-repeat: no-repeat`, `background-position: bottom` and `background-size: 100% 1px` to make it a 1px underline. Michael checked: the Designer's gradient layer has no Size, Position or Tile controls, so these three lines stay. Nothing changed.
- **What the session did:** Task 1, the skip link. Task 2, the project-nav arrows. Task 3, the project content alignment at 1440 and 1920. See the entries below.
- **Staying in the Site head, by decision:**
  - the folio list item spacing (no class on 40 `<li>`s);
  - the folio link underline (no gradient layer controls);
  - the header phone and email labels opening on hover (parent-hover rule);
  - the Estimate result panel's shadow and border (classes from the estimate tool's own CSS);
  - animations, view transitions and script states.
- **Step A is done.** Next is step B, the jsDelivr bundles, starting with the one-variable Tuning test (B4).

## 24 November 2026 (evening, Designer session) — Claude with Michael — Task 3: project content position at 1920px into the Designer (R-146)
- **Designer**, Project Content Wrapper:
  - Grid child `align-self: end` at the **1440px** breakpoint (Michael's call: tested at 1440 and 1680 first, no change there). It cascades to 1920.
  - Michael's first two passes landed on the wrapper's own grid `align-content` and cleared the 1920px `margin-bottom: 10rem`. At his request I set it with the style tool:
    - removed `align-content` at 1440;
    - added `align-self: end` at 1440;
    - put `margin-bottom: 10rem` back at 1920.
  - Read back: 1440 `align-self: end`; 1920 `top: 10svh`, `margin-bottom: 10rem`; tablet `height: auto` (already there).
- **Site head:** the `@media (min-width:1920px) .project-content-wrapper { align-self: end !important }` block deleted; nothing else set `align-self` on it. Site head now 19508 / -920268385.
- **Checked on staging** (Halstead Glass at 1280, 1440, 1680, 1920 and 2400px): the wrapper sits in the same place and at the same size as before at every width; `align-content` is back to normal. All boxes hash-match. Snapshot updated.
- **Left in code, by decision:** `.folio-list li { margin-block: 0 }`. It cancels the site-wide All List Items margin, and the 40 `<li>`s have no class, so moving it would need a new class on each.
- **Not yet looked at:** the folio link underline (`background-repeat/position/size` for a background image that is a variable).
- The two unused standalone `project-nav_arrow-prev/-next` classes were already gone.

## 24 November 2026 (evening, Designer session) — Claude with Michael — Task 2: project-nav arrows' look all in the Designer (R-117 step A3, R-146)
- **Michael (Designer):** Project Nav Inner lost its own coral background and its corner radius (read back: display, size and padding only). The tab, Project Nav Arrow with `is-prev` / `is-next`, now shows through.
- **Site head:**
  - `.project-nav_arrow` taken out of the three spinning-border selector lists (base, hover/focus, touch).
  - The override block deleted: coral background, padding 0 and animation none on the arrows, plus `border-radius: inherit` on `.project-nav_inner` / `.grad-arrow-wrapper`.
  - The site-wide image-drag rule stays.
  - Site head now 19625 / -1280785350.
- **Tested first** on a copy of Halstead Glass, old against new, side by side: the arrows looked the same.
- **Checked on staging** (Halstead Glass and Aquaculture):
  - Both arrows: coral, no gradient, padding 0, corners 0/25%/25%/0 and 25%/0/0/25%, no animation, same size and place (56px).
  - The inner square is transparent, with no radius.
  - The Instant Estimate button keeps its spinning border.
  - All boxes hash-match. Snapshot updated.
- **Still in R-146:** the unused standalone classes `project-nav_arrow-prev` / `-next`. The Project Nav Arrow base also has only three corner radii set; it doesn't show, because the combos set all four.

## 24 November 2026 (evening, Designer session) — Claude with Michael — Task 1: skip link code moved into the Site boxes (R-117, step A3)
- **Site head:** the skip link CSS (`.mwp-skip-link`, hidden until focus). **Site footer:** its script. That script stands aside while any `.skip-embed` still holds a `<script>`, so the change-over never ran two copies.
- **Michael:** trimmed the Skip Link component's embed to a comment and the `<a>`. The original embed is saved as `snapshots/2026-11-24/skip-embed.html`.
- **Found and fixed:** Home had a second Skip Link instance (last in Body, after Top Wrapper): a dead, focusable link. Michael deleted it; Home now has one.
- **Checked on staging:**
  - All 51 published pages: the embed holds only the link, the footer script is present, and every page has a target.
  - Live clicks: Home jumps to About, with focus on `#about`. The Halstead Glass project page and Estimate focus their main content.
  - All boxes hash-match: Site head 20123 / 1336911511, Site footer 31217 / 559210787; Home head and footer unchanged.
  - Snapshots updated.
- **Later (step B):** once the bundles are in, the "stand aside" line can go.
- `claude/skip-link-notes.md` in the project still describes the CSS and script as living in the embed; update it at the clean-up (step C).

## 24 November 2026 (evening) — Claude — Ticker drag back with the letter mask kept (R-117)
- **Cause.** Since the About sequence moved the ticker rows into a layer clipped to the heading's letters, the clip also limits where the rows catch the pointer, so presses fell through to the panel and nothing dragged.
- **Fix.**
  - Home footer, ticker script: the panel (`.ticker__sticky`) now takes the press and starts a drag on the row at that height. Nothing drags while the rows are hidden (the read and wipe phases).
  - Home head: grab cursor and `touch-action: pan-y` on the panel in the mask and exit phases; grabbing cursor while a row is dragging.
- **Checked on staging.** All boxes hash-match on `/`, `/estimate` and `/portfolio/halstead-glass`. In the mask phase, rows 2 to 7 drag 220px and flick on to about 460px. The top row sits under the menu bar, which takes the press there, as before.
- **Boxes now:** Home head 43572 / 1617375672; Home footer 36404 / -919556636. Snapshots updated in `snapshots/2026-11-24/`.
- **Tuning decision recorded** in `docs/js-consolidation-plan.md`, step B4: a Webflow Variables "Tuning" collection for plain numbers, lists and text kept in code, starting with a one-variable test.
- **Still to check by hand:** a real trackpad and touch drag (part of the device checks in step C).

## 24 November 2026 (night) — Claude (night shift) — Fifteen new tasks written up as roadmap items (R-207 to R-221, brief #595)
**Changed:** `ROADMAP.md` only. One item per task, your wording as the title, a done-when, guesses marked "(inferred — confirm)", and the **Task:** line. Desktop items sit at the end of Phase 2, phone items at the end of Phase 3; the phase table and the note at the top are updated.
**Items:** R-207 (#43612509), R-208 (#43612511), R-209 (#43612512), R-210 (#43612517, "Add MWP:Lab to portfolio section"), R-211 (#43612524, may overlap R-179), R-212 (#43612525), R-213 (#43612526), R-214 (#43612527), R-215 (#43612528), R-216 (#43612529), R-217 (#43612530), R-218 (#43612531), R-219 (#43612532), R-220 (#43612533), R-221 (#43612534).
**Not done:** no work on any item; nothing changed in Webflow or the site, so no snapshot files; your tasks untouched. The other tasks listed without items (#43612130, #43612133, #43612126, #43612111) are headings already covered, so they got none. The roadmap-order moves listed in the inbox were left as the runner made them.
**Evidence:** n/a (documents only). **Acceptance:** pending.
**Open questions (not blocking):** R-210 needs the MWP:Lab images and text from you; R-218, R-219, R-220 and R-221 are experiments that start with options.
**Claude (night shift)**

## 24 November 2026 (afternoon) — Claude — Roadmap review with Michael (after boss added R-207 to R-221)
**Michael asked:** a summary of the roadmap, to sort doubles, things done but not recorded, and things dropped. Claude grouped the 117 open items; Michael answered each group.
**Recorded in `ROADMAP.md`** (state lines, marked "Michael, roadmap review 24 November 2026"):
- **Done (38):**
  - R-036, R-037, R-076, R-077, R-147, R-170, R-182, R-185, R-187, R-192, R-196, R-207, R-214;
  - R-124, R-126, R-131, R-136, R-138, R-139, R-158, R-159, R-165, R-168, R-179, R-183, R-188, R-198, R-201, R-203, R-204, R-205, R-208, R-209, R-211, R-212, R-215, R-216, R-217.
- **Dropped:** R-166 and R-169 (the hero scroll icon was replaced by the SCROLL letters); R-057 (the debug panel stays: R-190, the heart's centre pixel opens it).
- **Folded into R-117:** R-029, R-055.
- **Still to do:** R-127, R-186, R-189, R-213, R-218, R-219, R-220, R-210 (likely phase two).
- R-117 has a progress note (shared core now part of the job; what's left). R-146 is now part of the Designer session.
**One thing to know:** R-198 and R-131 (anchor left in the address after a menu click) are marked done as Michael said. The script written for them (homenavclearhash) was never applied, so if the anchor comes back, its source is in `docs/registered-scripts-backup.md`.
**Then, answers and boss:** Michael answered the open questions:
- R-042 and R-150 (pacing) are done.
- R-181 and R-164 are still wanted (R-181 probably phase two).
- R-075, R-097 and R-030 are dropped.

Claude then read boss's task list directly (Supabase project `.boss`, read-only queries) and compared every roadmap item linked to a boss task:
- **32 more items marked done from boss ticks** (the roadmap's own rule: acceptance comes from the tick), including the accessibility pass, final PSI pass, R-102 and R-190.
- **Three subtasks boss never wrote up**, now added: R-222 (lite version: brand logos animation not working), R-223 (lite version: the Estimate page needs no tuning, and the pill is in the way), R-224 (Estimate page: assessment, CTA buttons and forms final tweaks).
- **Notes added:** R-174 and R-206 (their subtasks), R-210 (the six Lab projects), R-069 (both landing pages), R-073 (Webflow profile).
- **Settled with Michael:** R-183 and R-217 stay planned. R-213 is done (he may go back to a scroll-based animation). R-127 is done.
- **No longer in boss:** R-082 and R-074 are dropped. R-086 (clickable folio wall) is still wanted, probably phase two. R-047 (forms), R-049 (tricolour and button motifs on the Estimate page) and R-059 (redirects and domain move, needed for launch) are still needed: these four have no boss task now, so Michael may want to add them back there.
**Claude**

## 24 November 2026 (midday) — Claude — Custom code boxes finished, apart from the Designer session (R-117, step A)
**Michael asked:** finish the custom code boxes first, "so we can park at the point there's just JSdeliver deployment to consider". He refreshed the Designer and backed up first.
**Checked first:** all six boxes, live and as stored in Webflow (Home showed an 11:36 update from the refresh), still match their snapshots exactly. Nothing lost.
**Changed in Webflow, published to staging by Claude:**
1. **Last four site-wide registered scripts moved into the Site boxes**, comments cut, code unchanged:
   - MenuContactPills (CSS only) at the end of the Site head;
   - MenuCloseOnLeave, ProjectMenuAnchors and MWPSwipeNav at the end of the Site footer, the last two still only on `/portfolio/` pages.
   - The four are no longer applied. Only MWPPerf and FaultyTerminal stay registered and applied, until the bundles.
   - The source files Michael downloaded are kept in `snapshots/2026-11-24/registered/`.
2. **40 project pages:** a stale footer comment cleared (it pointed to where the arrows code used to be).
**Inventory:** `docs/code-inventory.md`, covering every page's boxes (the other 10 pages are empty), the registered scripts and the embeds with code. Michael's decisions on the embeds:
- skip link: CSS and script into the Site boxes in the Designer session (agreed);
- SmashBurger's overlay embed stays in the component (agreed);
- the Home viewport readout stays.
- The Lab page embed is a self-contained scroll icon (markup and CSS together). Claude suggests leaving it; Michael to confirm.
**Checked how:** old and new tested side by side in frames on a project page at 420 wide and on Home at 1440.
- Project page: menu links to the Home sections and the arrows were identical. Swipes behaved the same in both: left goes to next, right to previous, and short, diagonal and slow swipes are ignored. The menu closed on leaving the page.
- Home: the menu-open pills had identical styles and animation.
- Live afterwards: all six boxes hash-match `snapshots/2026-11-24/` and `2026-11-23/`, the old script tags are gone, and the project page's menu links, arrows and pills work.
- The only console errors came from Claude's simulated touches in the test frames (Lenis can't read fabricated touch objects).
**Not checked:** a real swipe on a phone. **Evidence:** verified (live, Chrome). **Acceptance:** pending.
**Next useful action:** the Designer session with Michael (skip link, combo classes, `.project-nav_arrow` out of the conic selectors, R-146). After that only the jsDelivr deployment (step B) and clean-up (step C) remain. Then the roadmap walk-through (boss added R-207 to R-221 at 11:31).
**Claude**

## 24 November 2026 (parked) — Claude — Custom code refactor parked; final steps written up (R-117)
**Michael asked:** "we park here, update the docs - work out what the final steps are." He is waiting for boss to update the roadmap with tasks added in the past few days (expect some doubles, some already done but not recorded, some dropped), then we go through it together.
**State of staging:** all six custom code boxes are refactored and hash-match `snapshots/2026-11-24/` (Site head and footer, Home head and footer) and `snapshots/2026-11-23/` (Estimate head and footer). Nothing changed in Webflow in this entry.
**Written:** `docs/js-consolidation-plan.md` now opens with "Where we are" and "Final steps", checked against the live registrations today:
- **A. Finish the boxes:** the last four site-wide registrations, the other pages and embeds inventory, the Designer session.
- **B. jsDelivr bundles:** refresh `src/` from the boxes, the loader, a decision on where the core lives, the page-by-page switch, the release.
- **C. Clean-up:** delete 23 unused registrations, update the docs, device checks.
**Done since:** Michael saved the homenavclearhash source into `docs/registered-scripts-backup.md` (1,137 characters, complete), so the unused registrations are safe to delete when step C1 comes.
**Not touched:** `ROADMAP.md`. It is left alone while boss updates it. R-117's text there is out of date (still says the shared core is a later rewrite) and gets fixed in the roadmap walk-through.
**Next useful action:** once boss has updated the roadmap, go through it with Michael (doubles, done-but-unrecorded, dropped), then pick up step A1.
**Claude**

## 24 November 2026 (morning) — Claude — Shared timing core, step 3: Home footer; frame loops sleep off screen (R-117, D-028)
**Michael asked:** "Carry on" (step 3 of `docs/shared-core.md`).
**Earlier stages checked first:** all six custom code boxes on staging still hash-matched their snapshots before this step started (last publish 00:13).
**Changed in Webflow, published to staging by Claude:**
1. **Site head, shared core:** `MWP.loop` now takes one element or several and runs while any of them is within a screen (needed by Contact, below).
2. **Home footer, ticker:** its always-running frame loop is now `MWP.loop(section, tick)`: it stops when the About sequence is more than a screen away. Resize through `MWP.onResize`; `MWP.desktop`.
3. **Home footer, pricing:** one `MWP.onScroll(render)` replaces its scroll listener and its Lenis hook (that hook never attached: Lenis didn't exist yet when the script ran, so pricing was drawn a frame behind Lenis; it now draws inside Lenis's own scroll callback). Resize through `MWP.onResize` (150ms debounce, was 120ms). Shared `clamp`, `ease`, `reduce`.
4. **Home footer, Contact logo:** its always-running frame loop (reading the layout every frame on every part of the page) is now `MWP.loop([testimonial wall, Contact], frame)`: it runs while either is within a screen, so the fly-in still starts on time. Resize through `MWP.onResize` (still ignores toolbar-only resizes). Shared `clamp`, `ease`, `lerp`, `reduce`.
5. **Home footer, About sequence:** scroll through `MWP.onScroll`; resize kept as its own listener (it must re-measure at once). `MWP.reduce`.
6. **Home footer, logo marquee:** resize through `MWP.onResize`.
**Result:** about 200 fewer animation frame callbacks per second at the top of the page (604 → 404 in the test frame) and about 100 fewer at Contact. Home footer 36,630 → 35,761 characters.
**Checked how:** old and new code side by side in frames. At 1440 wide, 167 scroll positions down the whole page: pricing shapes, About phase, Contact fly-in layer, wall fade and logo pixels identical at every position; 4 positions differed by one lit ticker letter, which also changes on its own at a fixed position (the drift is time-based), so not a difference. At 800 wide, 74 of 74 positions identical and the Contact bubble re-arms when scrolling back up. Live at 2044×973: pricing forms mid-pin; at the bottom the Contact logo finishes the fly-in, holds about 4s, then spins. Estimate loads with the core, no errors anywhere. All six published boxes hash-match `snapshots/2026-11-24/`. **Not checked:** Safari, a real trackpad flick on the ticker. **Evidence:** verified (live, Chrome). **Acceptance:** pending.
**Next useful action:** the shared core steps are done. Then: update `docs/js-consolidation-plan.md` for the jsDelivr bundles (core + Site footer + Home head/footer as files), the Designer combo-class session, and deleting the unused script registrations (save the homenavclearhash source first; keep safarihitchprobe).
**Claude**

## 24 November 2026 (later) — Claude — Shared timing core, step 2: Home head (R-117, D-028)
**Michael asked:** "Continue", and check that nothing from earlier stages has gone missing.
**Earlier stages checked first:** after Michael's Designer publish at 00:09, all six custom code boxes on staging (Site head and footer, Home head and footer, Estimate head and footer) still hash-match their snapshots in `snapshots/2026-11-23/` and `2026-11-24/`. Nothing lost.
**Changed in Webflow (Home head), published to staging by Claude:**
1. **Scroll-redraw hook** (sticky unstick + redraw in page order): its 100ms "wait for ScrollTrigger" poll is now `MWP.scrollTrigger(...)`. The rest is untouched.
2. **Contents device:** `MWP.desktop` for the desktop check; one `MWP.onScroll(queue)` replaces its own scroll, resize and Lenis listeners (the core also runs scroll subscribers on every resize); the rail is re-placed through `MWP.onResize`.
**Left as they are, on purpose:** the hash-landing settle loop (waits for the layout to stop changing, not just for ScrollTrigger), the pricing short-screen switch-off (waits for the pricing pin itself), and the phone folio-wall lift (needs every resize at once, no debounce).
**Checked how:** old and new Home head side by side in frames at 1440 wide: contents device current section identical at 61 scroll positions and during a smooth scroll, rail placement identical through a resize, menu jumps to Pricing, Work and Home landed on the same pixel, 22 of 22 scroll animations wrapped before and after a re-measure, no errors. Then live: same results, jump to Testimonials, no console errors. Published Home head hash-matches `snapshots/2026-11-24/home-head.html` (43,261 characters). **Evidence:** verified (live, Chrome). **Acceptance:** pending.
**Next useful action:** step 3, Home footer (pricing, ticker and contact loops sleep off screen via `MWP.loop`, About sequence onto `MWP.onScroll`).
**Claude**

## 24 November 2026 — Claude — Shared timing core, step 1: core in the Site head, Site footer on it (R-117, D-028)
**Michael asked:** "Shared timing - yes. Continue" (D-028 accepted; plan in `docs/shared-core.md`).
**Changed in Webflow (site level), published to staging by Claude:**
1. **Site head:** the shared core (`window.MWP`, about 3.1k) added right after the jsDelivr preconnect, so it exists before any page script. Nothing else in the head changed.
2. **Site footer, folio hover:** its own `scroll` listener and 100ms "wait for Lenis" poll replaced by `MWP.onScroll(queue)`.
3. **Site footer, scroll magnet:** its Lenis poll replaced by `MWP.lenis(...)`; `reduce` is `MWP.reduce`; its copy of the ease-in-out curve removed (settle glide uses `MWP.ease`, the same curve). The catch's ease-out curve stays (different curve).
4. **Comments:** the folio hover, project page transition and scroll magnet headers cut to two to four lines; the KEEP IT IN STEP warning and the `data-snap` usage note kept.
**Checked how:** test copy of the published Home page in a frame at 1440 wide, then the published pages. Scroll magnet catches at Portfolio and Testimonials, the slow settle glides into About, free scrolling between sections untouched, programmatic scrolls (menu jumps) not caught. Folio row highlight matched the row under the pointer on 12 of 12 step scrolls and 6 of 6 samples during a smooth scroll, the same as the old code. Project page arrows (Halstead Glass to Travel Ledger) slide and land, prev/next links set. No console errors. Published Site head and footer hash-match the intended files on Home, a project page and Estimate (copies in `snapshots/2026-11-24/`). **Not checked:** Safari, real trackpad by hand. **Evidence:** verified (live, Chrome). **Acceptance:** pending.
**Next useful action:** step 2, Home head (scroll-redraw hook, contents device, hash landing, pricing short-screen switch-off) onto `MWP`, same method.
**Claude**

## 23 November 2026 (late) — Claude — Custom code refactor, first batches in the custom code boxes (R-117, D-027)
**Michael asked:** start the custom code refactor in the Webflow custom code boxes first, test it, and only then build the jsDelivr versions. Approach: test each batch on a copy of the published page in a frame, write the box, publish to staging, hash-check the published code.
**Changed in Webflow (published to staging by Claude, each box hash-matched after publishing; copies in `snapshots/2026-11-23/`):**
1. **Home footer:** the timed bubbles-to-Contact-logo fly-in below 992px is removed, along with the hack that had switched it off (Michael: "let's remove it - pretty sure I won't want it back for tablet/mobile"). Below 992px Contact still holds the bubble as you arrive, then cycles bubble/heart; desktop fly-in unchanged. About 4.8k smaller.
2. **Site head:** dead code removed: the old menu blur (`.--is-blurred` and the `filter` transitions on hero/sections; the menu blur is now the Home overlay), the ticker keyframes (running at 0s), the duplicate `.icon-arrow` hover (only one arrow on the site, on Home), two invalid values on the estimate result panel. Long comments cut to one line, warnings kept. 19,961 → 14,878 characters (including item 3).
3. **Merges:** `mwpPlayInOrder` is one function in the Home head (the footer's separate menu-jump version is gone; the jump path still redraws from the end at the very start); the testimonial opening quote mark is one rule in the Home head (was split between Site head and Home head).
**Kept on purpose:** the hero's `will-change: filter` (stops the terminal flashing black when the menu closes); worth a device test before removing.
**Checked how:** computed styles of every element compared before/after on Home, Estimate and a project page (only the removed rules differed; nothing picked up another transition); contact logo below and above 992px; quote mark position at 400 and 1440; every scroll animation and the hero H1 after menu jumps Work → Home at 800px wide matched the old code exactly; no console errors. **Evidence:** verified (live, Chrome). **Acceptance:** pending.
**Site footer:** read, no dead code. Its long comments, two separate "wait for Lenis" loops and repeated easing curve are left for the shared timing core (D-028), which will reshape it anyway.
**Next useful action:** Michael decides D-028 (shared timing core in this job); then plan the core (one rAF/scroll dispatcher, one debounced resize, one breakpoint helper, one ready signal) and move the Home and Site footer scripts onto it in batches, same test method. Designer combo-class session still to come.
**Claude**

## 23 November 2026 (evening) — Claude — Pricing on short screens: height rule replaces the 992–1279px band (R-148, R-162, R-117)
**Michael asked:** rethink the 992–1279px pricing band, first route "is the band needed?". Tests showed the real problem is window height, not width: on short windows the centred cards sit under the menu buttons (bottom at 120px), including at ordinary laptop sizes the band never covered (1366×700, 1280×720). Michael: stacking on short screens is wanted ("those screen depths are like web-designer kryptonite"), measured by a media query rather than by script; then "aligning the cards to the bottom of the viewport (with the same bottom margin as between the cards)" when centring would hit the buttons.
**Changed in Webflow (Home page), published to staging by Claude:**
1. **Home head:** the "Pricing 992-1279px" script is gone (no `matchMedia` override, no runtime copy of Webflow's CSS). In its place: a `<style>` with Webflow's 15 under-992px pricing rules repeated inside `@media (min-width: 992px) and (max-height: 749px)`, and a small script that switches off the desktop pricing pin on those windows and reloads when a window crosses 750px tall (touch screens only when the width changes too).
2. **Home footer, pricing script:** desktop shapes run only at 992px+ **and** 750px+ tall; when centred cards would sit within 16px of the menu buttons they drop to the bottom of the window, bottom margin = the card gap; price rows still line up.
**Threshold:** with bottom alignment the title text clears the buttons from about 740–750px tall at every width tested (992 to 1536), so one number: 750.
**Checked how:** test copies in frames, then the published page, Claude in Chrome on the Mac Studio. Published head and footer hash-match the intended files (copies in `snapshots/2026-11-23/`). 1366×700 stacked, no pin; 1366×800 pinned, bottom-aligned, card edge 38px below the buttons; 1200×900 pinned, bottom-aligned; 1920×950 centred, unchanged; phone width unchanged; drop-in and forming correct; no console errors, no reloads. **Not checked:** real iPads, Safari. **Evidence:** verified (live, Chrome). **Acceptance:** pending — Michael is living with it.
**Behaviour change:** 992–1279px windows taller than 750px used to stack and now get the pinned sequence (for example an 11-inch iPad Pro in landscape, about 1194×790).
**Already there with the old band (not new):** in the stacked layout a thin three-colour strip stays at the top of the window through pricing, and the stacked CTA has no "Get an Instant Estimate" button.
**Open, Michael thinking:** (a) stack on tablets broadly (one extra condition, e.g. touch) — he may check iPads in an Apple Store; (b) on short wide screens, centre the cards between the bottom of the menu buttons and the bottom of the window instead of bottom-aligning (one line in the pricing script).
**Maintenance note:** the stacked styles copy Webflow's under-992px pricing rules; if those change in the Designer, copy them into the Home head too.
**Claude**

## 23 November 2026 — Claude — Registered scripts and Code Embeds moved into the custom code boxes (R-117, D-027)
**Michael asked (23 November 2026):** "bring them directly into the custom code blocks where they can be edited. Do the home page first, and test as you go along." He chose: trim comments, CSS into the Designer where it can go (otherwise a plain `<style>`), jsDelivr files as plain `<script src>` tags with SRI, and Claude publishes to staging and tests. Later: "reduce comments as far as possible while retaining only the relevant info"; "Let's consolidate the scripts on estimate page first - we'll delete everything at the end".
**Changed in Webflow (site madewithpixels):**
1. **Home:** all 9 applied registered scripts now sit inline at the end of the Home head ("Formerly registered scripts") and footer. Home has no applied registered scripts. The Home logo-resolve footer file is a `<script defer src>` from jsDelivr (faulty-terminal@e50b32a, with SRI): it must run after FaultyTerminal, which is still a site-level registered script.
2. **Estimate:** the 7 registered scripts are consolidated into one `<style>` in the page head and one `<script>` after the tool tags in the footer. Estimate has no applied registered scripts.
3. **Code Embeds:** the Home SCROLL cue styles, the marquee exit mask and the cqw fallback for Safari before 16 moved from embeds to the end of the Home head ("Formerly Code Embeds on the page"); the "Marquee exit mask CSS" embed was deleted; the SCROLL embed now holds only the letters. The Portfolio Nav component's two embeds (41 project pages) moved to the end of the Site head (prev/next script, arrow override, `img { user-drag: none }`).
4. Comments cut to one line per block, keeping TUNE notes and do-not-remove warnings. Code otherwise unchanged (checked by comparing with comments stripped).
**Outputs:** `snapshots/2026-11-23/` holds the Home head and footer, Site head and Estimate head and footer as written (each read back and matched exactly). Full per-script detail: Claude project doc `script-registry-2026-11-20` ("UPDATE 23 Nov 2026").
**Checked how:** published to staging by Claude; Claude in Chrome on the Mac Studio at 2044px, plus same-origin iframes at 1400/1200/800/700/400 (the window couldn't be resized). No console errors; logo resolve, marquee, menu-jump redraw, phone pricing arrow, pricing band (1200 only), Estimate styles and menu links, project prev/next arrows and prefetch all as before. **Not checked:** real phones and tablets, Safari, the upright-tablet hero rule (orientation). **Evidence:** verified (live, Chrome, the widths above). **Acceptance:** pending.
**Incident, fixed:** a publish at 16:24 (after Claude's 16:10 edit) saved the Home head without the "Formerly Code Embeds" block, most likely from a Designer tab holding older Page Settings, so the SCROLL cue stagger, the marquee exit mask and the cqw fallback vanished. Claude re-appended the block (the rest of the head was unchanged), published, and checked: six letters pulse 0.12s apart, both ticker mask layers applied. **Lesson:** while an agent is writing custom code, reload the Designer before saving Page Settings or publishing.
**Decided today:** the scroll magnet stays (Michael: "it's fundamental to pacing"; noted on D-019). **Proposed:** D-028 (the shared timing core comes into this job).
**Still open:** site-level registered scripts (6); the delete pass for every unused registration (list in the project doc; save the homenavclearhash source first; keep safarihitchprobe); `src/` is still stale (these boxes are the newest copies).
**Needs Michael:** check staging and back up; commit `snapshots/2026-11-23/` and these doc edits.
**Next useful action, in this order:**
1. **Done the same evening (see the entry above):** a simpler rethink of the 992–1279px pricing band ("Pricing 992-1279px" in the Home head; it patches `matchMedia` and copies Webflow's under-992px rules). Michael thinks there's a better route. Options to put to him: restyle at Webflow's 1280 breakpoint in the Designer; the plan's `MWP` breakpoint config (stacked below 1280) read by the pricing script; or fold it into R-162 (pricing spacing, container queries). R-148 is where the band came from.
2. Dead-code pass (unused ticker keyframes; `.icon-arrow` hover written twice; `.hero` transition twice; invalid values on `.iwa-panel .mwp-result-panel`; clamp/ease/lerp defined three times; `mwpPlayInOrder` defined then wrapped; two "#" menu-link rewriters; three separate ScrollTrigger-ready polls; the old `.--is-blurred` rule).
3. Designer combo-class session with Michael (R-146 early): testimonial rows `is-inner`/`is-outer`, phone Pricing CTA arrow, menu Instant Estimate, 1920 project content, folio-list-link background, About top on phones, SCROLL cue as a native interaction.
4. Bundles and loader from the plan, with the shared timing core if D-028 is accepted.
5. Delete pass.
**Claude**

## 21 November 2026 — Claude — Mobile pricing stack and intro snap fixed
**Pricing (phones, 478px and under):** the stack (raspberry, coral slides over, teal slides over) was broken by the 20 November pricing script: its below-992px clean-up ran on every scroll and blanked inline `transform` on the blocks, which the native "Pricing Section Mobile" interaction animates (coral and teal `yPercent`). Fixed in the script Michael pasted: the clean-up runs once when leaving desktop, and only clears a transform the script set itself (`data-mwp-slide`). Michael confirmed it works. Still open: the mobile and desktop text fades target `.pricing-block… > *`, which since `.price-card-content` went in is one wrapper, so each card's text fades as one block, not line by line.
**Intro snap (phones):** registered script IntroCatch (9 November, Home footer: CSS `scroll-snap-type: y proximity` near the intro) made the intro jump hard to the top. Michael: snapping was never a design choice. Removed from Home and its registration deleted (Michael has a backup); Michael confirmed fixed. Not explained: Michael had tested it as fine on a phone before, and the 20 November registry deletions can't be the cause (none of them loaded).
**Lesson for R-117:** before a script writes to an element, list every interaction that targets it at every breakpoint, and test all four Webflow breakpoints.
**Claude**

## 20 November 2026 — Claude — Plan for the custom code consolidation (R-117, D-027)
**Changed:** docs only. New `docs/js-consolidation-plan.md`; ROADMAP: R-117 re-scoped and put first in "Next up", notes on R-029 and R-055; DECISIONS: D-027 (Michael's instruction, accepted in chat). Nothing in Webflow or `src/` changed by this entry.
**Same evening, in Webflow (for the record):** Price Card Content got flex-grow 1 / align-self stretch and Price Block flex-grow 0 / margin-top auto (pricing rows line up across cards); Michael pasted a new "Pricing (desktop)" footer script (measures inside `.price-card-content`, cards capped at 600px with 48px gaps and centred, outer blocks slide in during the shrink; opening tag now `<script data-mwp="pricing">`); PricingTabletBand 1.1.0 registered and applied to Home (finds the pricing script by that tag, comment text as fallback; 1.0.0 still registered). Michael confirmed 1234px stacks again. The `src/` copies were not updated; stage 0 of the plan re-snapshots everything.
**Needs Michael:** the three decisions at the end of the plan; commit these doc changes (the earlier uncommitted ROADMAP edits from today are there too).
**Next useful action:** stage 0 (snapshot and inventory) in the next session.
**Claude**

## 20 November 2026 — Claude (night shift) — New tasks written up (R-164 to R-206, brief #590)
**Changed:** ROADMAP only. Forty-two new items (R-164 to R-206; R-184 is unused), each with Michael's wording as the title, a done-when, guesses marked "(inferred — confirm)" and a **Task:** line. They are placed in the phase tables: Phase 2 (desktop polish), 3 (phone and tablet), 4 (estimate page), 5 (launch prep). R-162 and R-163 now carry their task numbers (#43612505, #43612486); #43612451 was already R-161. Nothing in Webflow or the site was touched, no snapshots were made, no tasks changed.
**Left alone (headings, no item):** 43612111, 43612126, 43612130, 43612133.
**Vague tasks written as "agree the list first":** #43612497 Estimate page (R-174), #43612447 @tablet portrait (R-178), #43612478 Perf-list version tweaks (R-206), #43612453 Hero Folio Wall Explorer (R-181).
**Deleted-task roadmap items for Michael to decide (not dropped):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-115, R-047, R-049, R-059.
**Evidence:** n/a. **Acceptance:** n/a.
**Claude (night shift)**

## 13 November 2026 — Codex — Webflow connection checked

**Changed:** this entry only. Connection check requested by Michael, with no roadmap item.
**Outputs and checked how:** Webflow MCP returned the madewithpixels site and reported Home as the current Designer page. Read-only check. Evidence: n/a. Acceptance: n/a.
**Still open:** the reviewed-at header predates later commits, including the Perf-Lite Intro padding change and stylesheet update (`d46dbe4`, `e2bcee3`).
**Needs Michael:** nothing for the connection check. No site backup needed.
**Next useful action:** use the verified connection for the next Webflow request.
— Codex


## 12 November 2026 — Claude (night shift) — New tasks written up (R-154, R-160, brief #587)
**Changed:** ROADMAP only. Task 43612433 ("The gap sits too low…") is Michael's answer in boss to R-154's question, so it is added as a second **Task:** line on R-154; no new item. Task 43612434 has the same wording as 43612432, so it is added as a second **Task:** line on R-160; no new item. Both marked (inferred — confirm). Nothing in Webflow, no snapshot change.
**Left alone (no roadmap item written):** 43612130 MWP landing pages, 43612133 Launch MWP social campaign, 43612126 Launch prep, 43612111 Finish MWP site, 43612304 Responsive layouts. These read as headings or other-project work, not tasks with a done-when; the brief named only the two above. 43612416 is already covered by R-145.
**Deleted-task roadmap items for Michael to decide (not dropped):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-115, R-047, R-049, R-059.
**Evidence:** n/a. **Acceptance:** n/a.
**Claude (night shift)**

## 12 November 2026 — Claude (night shift) — Bubbles-to-quote-mark move slowed, option B (R-160, brief #589)
**Michael's pick (boss, brief #589):** "B" — desktop gets more scroll plus space at the top of Contact, and the timed tablet and phone move goes from about 1.2 to about 2 seconds.
**Changed in Webflow (site madewithpixels, Home page):**
- Class `Contact` (existing, main breakpoint): added longhand `padding-top: 50svh`. Read back after writing. Nothing else on the class changed.
- Home page footer custom code, the testimonials-to-heart script (v2.4): `END_AT` 0 to -0.5, `FLY_MS` 1200 to 2000, `TRIGGER_AT` 0.5 to 0.1; one comment block added. Whole block replaced after reading it, other scripts kept; read back and the three values confirmed. The repo copy (`src/home/contact-bubbles.js`) is also brought up to the live one (it still had the old `ENABLED` line).
- Element: the Contact section (`#contact`) got attribute `data-nav-offset="0.5"` (the site's own desktop menu-landing setting, so the jump lands with the move finished).
**Published to staging only (madewithpixels-dev.webflow.io), twice (after the padding and script, then after the attribute). Not the custom domain.** No backups switched on for this brief.
**Why those numbers:** the move used exactly 1.0 screen of scroll on desktop (measured). Ending it when Contact's top is 0.5 screens above the top of the screen makes it 1.5 screens (50% longer, i.e. about a third slower). The 50svh padding keeps the logo landing in the same screen position as before (0.34 of the screen down, measured). On tablet and phone the same padding pushes the logo lower, so the trigger moves from 0.5 to 0.1, which puts the logo on screen where it was before when the move starts.
**Checked how (verified live on staging, Claude in Chrome, Mac Studio):**
- Desktop 1440 wide: tiles in flight until Contact's top is 0.5 screens above the top; logo lands at 0.34 to 0.76 of the screen as before; screenshot mid-move looks right. Menu Contact link: before the attribute it landed mid-move (tiles half-way, logo low); after it, Contact top -0.5, move finished, no tiles left.
- Tablet width (674 wide): timed move plays for about 2.1 seconds (measured 42 tiles, gone by 2.14 s). The menu Contact link lands at the section top with the logo at 0.73 to 1.0 of the screen, so the top half of the screen is the new empty padding; the move then plays.
**Not checked:** a real phone (390 wide) or Safari; scrolling back up through the move on desktop by eye (the progress maths is unchanged, so it should reverse as before); the Contact link on tablet and phone landing (R-131, R-136, R-138): it still lands at the section top, so the first thing seen there is the empty 50svh at the top (see Needs Michael). In my test browser `document.body.animate` was undefined, which makes the script skip the timed move; I deleted that property in my test tab to run it. Nothing in the site sets it, so I treat it as that browser (inferred — confirm on a real phone).
**Snapshot:** `snapshots/styles/classes.json` (Contact class; the old entry was stale) and `snapshots/custom-code.json` (Home footer). Interactions and element attributes are not in the snapshot, so the attribute is not there.
**Evidence:** verified (live, desktop and one tablet width, Chrome on the Mac Studio). Acceptance pending.
**Needs Michael:** scroll into Contact on staging and say if it is slow enough; on tablet and phone, decide whether the menu Contact link should skip the empty top half (it lands on the section top, like the other menu links on those sizes).
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Bubble-to-quote-mark pacing: cause read, options asked (R-160, brief #585)
**Changed:** nothing in Webflow (no backup, no snapshot change); ROADMAP R-160 updated with the cause.
**Found (from `src/home/contact-bubbles.js`, not watched in a browser):** desktop fly-in is scroll-tied and ends when Contact's top reaches the top of the screen (END_AT 0), so more Contact padding-top alone would not slow it; tablet and phone play a timed 1.2 second move (FLY_MS). Options asked in boss (D-007): A desktop longer scroll plus padding-top; B = A plus slower timed move on small screens (recommended); C padding only.
**Evidence:** none. Acceptance pending.
**Needs Michael:** pick A, B or C in boss.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Testi-wall sideways slide corrected to 25% slower (R-152, brief #582)
**Correction:** Michael's answer in boss was "slowing down the horizontal movement of the bubble rows by 25%". The entry below this one recorded his pick as 50% and halved the slide. I have corrected it to 25%.
**Changed (Webflow, site madewithpixels, Home page, interaction "Testimonial Wall" i-cfca0496, timeline t-4774d7e0):** four values, each 75% of the original travel:
- a42 Outer sweep0: xPercent 7 → -7 became 10.5 → -10.5 (original 14 → -14).
- a69 Inner sweep0: -6.5 → 6.5 became -9.75 → 9.75 (original -13 → 13).
- outer-drift end -24 became -27.5; inner-drift end 23.5 became 26.75. Same reasoning as before: the drift is a "to" move from where the sweep ends, so each end keeps the original 17 percent travel and pace. At the very end of the section the rows sit 3.5 and 3.25 percent of a row's width further out than the original (inferred — confirm).
- Read the whole interaction back before and after: all 62 actions identical except these four values. Durations, positions, tilt, part, quotes, back-row drift, exit tilt and background fade untouched.
**Not published.** Michael publishes (D-008). Not changed: lite site, tablet and phone versions, section height.
**Snapshot:** interactions are not in the snapshot, so no snapshot change. **Before backup:** "boss · Choose how to slow the sideways movement as the testimonial wall open… — before… · before", 12 November 2026, 9:36 pm, made on the Webflow dashboard, seen in the list. No after backup switched on.
**Evidence:** none (written and read back; not watched in a browser). Acceptance pending.
**Needs Michael:** publish staging, scroll the testimonial wall opening and say whether 25% is slow enough, or whether to go further or stretch the opening.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Seven new tasks written into the roadmap (R-155 to R-160, brief #574)
**Changed (docs only; nothing in Webflow, no backup needed, no snapshot change):** six new roadmap items from Michael's list: R-155 slate too bright / muddy tricolour (task 43612426); R-156 project pages need a more modern layout (43612428); R-157 Perf-Lite stylesheet tweaks for the moved hero H1 (43612429); R-158 remove the pricing card mask anims at tablet (43612430); R-159 fix the pricing cards' vertical layout at tablet (43612431); R-160 slow the bubble-to-quote-mark transition and add Contact padding-top (43612432). Task 43612427 already has R-154 and task 43612416 already has R-145, so no duplicates. ROADMAP phase table and note updated.
**Not given items:** the headings "MWP landing pages", "Launch MWP social campaign", "Launch prep", "Finish MWP site" and "Responsive layouts" (inbox list): the ROADMAP header already explains they are headings covered by the goal and phases.
**Tasks Michael deleted, for him to decide (nothing dropped):** R-082 (now overlapped by R-156), R-036, R-037, R-074, R-086, R-076, R-042 (carried on by R-150), R-043, R-115, R-047, R-049, R-059.
**Reorder from his list:** R-118 before R-120, R-120 before R-106, R-119 before R-106. R-118 and R-120 are folded into R-134 and R-133; R-106 and R-119 are accepted, so the moves put nothing ahead of work it depends on.
**Evidence:** n/a. Acceptance pending. Guesses are marked (inferred — confirm) in each item.
**Needs Michael:** confirm or correct the guesses in R-155 to R-160.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Folio-wall parting lifted on phones: small script added (R-154, brief #577)
**Michael's pick (boss, brief #586):** keep the full-height wall and add a small script that nudges the parting up by half the bar's height, phones only.
**Changed (Webflow, site madewithpixels, Home page only):** one new registered inline script, `foliowalllift` 1.0.0, applied in the Home page header (the nine scripts already there were read back unchanged; the Home head and footer code blocks were not touched). What it does: at load and on resize it measures 100lvh minus the visible height (the address bar), halves it (capped at 120px) and stores it as `--mwp-fw-lift` on the page; a rule at 479px and under sets `.folio-wall .folio-wall_sticky` `top` to minus that. The box stays 100lvh, so no slate gaps and no change to scroll lengths. It uses a CSS rule, not an inline top, because the page's scroll-refresh code clears inline tops on sticky parents. When the bar hides the lift goes to 0. No new class, no interaction edit (D-006, D-017).
**Copy in the repo:** `src/home/folio-wall-lift.js` (the registered source is the same code without the comment).
**Not published.** Michael publishes (D-008).
**Checked how:** read back the Home page script list (ten, the new one last); on staging (desktop Chrome) the rule moved the sticky box's top from 0 to -40px when the variable was set. **Not checked:** a real phone with the bar showing and hiding, and a true phone-width window (the browser would not go below 606px wide). The measure itself runs only on published code.
**Snapshot:** no change (registered scripts and interactions are not in the snapshot; head and footer blocks are unchanged). Before: copy of the snapshots folder in /tmp/boss-webflow-before-577. **After backup:** "boss · The folio-wall parting isn't centred at mobile (s) · after", 12 November 2026, 9:25 pm, made on the Webflow dashboard, seen in the list.
**Evidence:** none. Acceptance pending.
**Needs Michael:** publish staging, then on your phone open https://madewithpixels-dev.webflow.io/ in Safari or Chrome, with the address bar showing, scroll to where the project wall splits, and say whether the gap now sits in the middle of what you can see.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Folio-wall parting: Michael says the gap sits too low; fix options asked (R-154, brief #577)
**Michael's answer (boss, brief #584):** "The gap sits too low (nearer the bottom of the screen)". This fits the lvh theory below.
**Changed:** nothing in Webflow, no snapshot change, no new backup (nothing to back up). Fix choice asked in boss, one question: (A) folio-wall_sticky to 100svh at small (may bring back the slate gaps R-121 removed); (B) keep 100lvh and lift the parting by half the toolbar height with a small script on phones (recommended); (C) leave it. D-007: nothing changes until he picks.
**Evidence:** none. Acceptance pending.
**Needs Michael:** pick A, B or C in boss.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Testi-wall sideways slide halved (R-152, brief #582)
**Changed (Webflow, site madewithpixels, Home page, interaction "Testimonial Wall" i-cfca0496, timeline t-4774d7e0):** following Michael's pick ("try just slowing down the horizontal movement of the bubble rows by 50%"):
- a42 Outer sweep0: xPercent 14 → -14 became 7 → -7 (rows A, mid, E).
- a69 Inner sweep0: xPercent -13 → 13 became -6.5 → 6.5 (rows B, D).
- outer-drift: end -31 → -24, and inner-drift: end 30 → 23.5. The drift is a "to" move that starts from where the sweep ends, so with the smaller sweep, leaving the ends alone would have made the long drift about 40% faster. Moving the ends keeps its distance and pace exactly as before (17 and 17 percent of a row's width). The cost: at the very end of the section the rows sit 7 and 6.5 percent of a row's width further from where they used to finish. That is my call (inferred — confirm).
- Nothing else changed: durations, positions, tilt, part, quotes, back-row drift (a variable), exit tilt, background fade. I read the whole interaction back after writing and compared it action by action; only those four values differ.
**Not published.** Michael publishes (D-008); until then staging still has the old speed. The Designer does not run this, so the check is on published staging.
**Not changed:** the lite site's version, tablet and phone versions, section height.
**Snapshot:** interactions are not in the snapshot, so there is no snapshot change. Before backup: the one made in brief #579 (dashboard, 12 November 2026, 8:47 pm). No after backup was switched on.
**Evidence:** none (written and read back; not watched in a browser). Acceptance pending.
**Needs Michael:** publish staging, then scroll the testimonial wall opening and say whether the slide is slow enough or whether to stretch the opening as well.
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Folio-wall parting at mobile (s): could not reproduce an off-centre gap, nothing changed, one question asked (R-154, brief #577)
**Changed:** the roadmap only: new item R-154 (task 43612427). Nothing changed in Webflow, so no snapshot changes. "After" backup made on the Webflow dashboard (the Designer link redirected to the dashboard): "boss · The folio-wall parting isn't centred at mobile (s) · after", 12 November 2026, 8:53 pm, seen in the list.
**Found (staging Home, Chrome on the Mac Studio, a same-origin frame 390 wide by 600 tall; the window itself would not go below 606 wide):**
- The parting is the "Folio Wall" interaction (i-cbf232de): rows 0 to 3 move up by 45, 30, 15 and 15 percent of their height, rows 5 to 8 move down by the same amounts, row 4 fades out; the text "Hundreds of projects…" fades in between. This happens at timeline units 5.2 to 7.1.
- In my frame the gap is centred on the folio-wall box: top row ends at 155px, bottom row starts at 445px, centre 300px of 600. The text sits about 25px above that centre.
- The box is 100lvh at the small breakpoint (R-121). My frame cannot show a phone's collapsing toolbar, where lvh is taller than the visible area, so the gap would sit lower than the middle of what is visible.
**Not looked at:** a real phone; 479px and under in a true phone window; the lite site; landscape.
**Evidence:** none (nothing built). Acceptance pending.
**Needs Michael:** which way it looks off-centre on his phone (asked in boss).
— Claude (night shift)


## 12 November 2026 — Claude (night shift) — Testi-wall sideways scrolling: cause found, nothing changed, one choice asked (R-152, brief #579)
**Changed:** nothing in Webflow content. A "before" backup was made on the Webflow dashboard (the Designer link opened the dashboard, not a canvas): "boss · Slow down the sideways scrolling in the testi-wall build and tilt section -… · before", 12 November 2026, 8:47 pm, seen in the list. No snapshot changes (nothing written).
**Found (read-only, interaction "Testimonial Wall", i-cfca0496, timeline t-4774d7e0, 192 units long, scrub 1.5):**
- The fast part is the opening build, units 0 to 10 (about 5% of the timeline): the outer rows slide 14% to -14% and the inner rows -13% to 13% (28% and 26% of a row's width), while the whole stage rotates -20 to 0 degrees and scales 1.45 to 1, all in the same 10 units. That is the sweep plus tilt together, in a very short scroll.
- The exit tilt (units 182 to 192) is the same speed the other way, but only rotates and scales; no sideways slide.
- The long drift afterwards is slow already: 31% over 182 units (inner and back rows similar).
- Everything else is positioned from unit 12 on (part at 12, quotes from 15, closing at 171), so lengthening the build means shifting every later step.
**Not looked at:** the lite site's own simplified version (no tilt), tablet and phone, and how it feels in the browser: I read the numbers only, so "nausea" may include the tilt as well as the slide.
**Evidence:** none (nothing built); diagnosis from the interaction data only. Acceptance pending.
**Needs Michael:** a choice on how to slow it (asked in boss). D-007 applies; D-017 applies to anything that changes scroll lengths.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Marquee exit band and "Built to last" slides in from the right (R-151, brief #581)
**Changed (Webflow, site madewithpixels, page Home):**
1. New element: an unclassed div (aria-hidden, attributes `data-mwp-slate-wipe` and `data-mwp-slate-wipe-exit`), last child of `ticker__sticky` (element 612697d3-0446-84de-b63b-cfd0b950c5d7). It takes the entry band's look from the existing head CSS on `[data-mwp-slate-wipe]`, so no new class and no code change (D-006).
2. New interaction "Marquee to Built to Last Sweep" (i-b026f5c9): scroll trigger on the mask phase div, start `bottom 200%`, end `bottom top`, scrub 0.15, xPercent 50 to -50 (same as the entry sweep). Off for reduced motion and at medium, small and tiny, like the entry.
3. Edited interaction "About Section Bottom" (i-c0c9fb65): the focus list action now goes xPercent 40 to 0 (was y 50% to 0); opacity, timing, the headline stagger and the trigger are unchanged.
**Published to staging (madewithpixels-dev.webflow.io) only**, under the staging trial (D-009), so I could check. That publish also put the earlier unpublished work on staging (R-148 PricingTabletLandscape, R-145 ProjectMenuAnchors, R-142 EstimateMenuAnchors 1.0.1, R-152 testi-wall change). Custom domain not touched.
**Checked how:** staging Home, Chrome, 2044x1029. The mask phase ends at page y 33,735; the band moved from +2,248px to -2,248px between 31,677 and 33,735 (read at 31,500 / 32,000 / 32,600 / 33,200 / 33,700 / 34,300). Screenshots at 32,700 (slate with the heading fragments only at the bottom), 33,700 (clean slate) and 34,300 ("Your website. Built to last." arriving, list at 68px right and 64% opacity, then settling). I scrolled by script, so smoothness was not judged by eye.
**Evidence:** verified (live, partly). Acceptance pending.
**Not checked:** by-eye smoothness; tablet and phone (switched off by design); the lite site; Safari; the scroll magnet interplay; the headline letters still only fade (I moved the list only; the letters could slide too if you want).
**Snapshot:** `snapshots/interactions/home-marquee-exit.json` written by hand from the read-back (the interactions and the new element). Not a full export. Interactions are otherwise not in snapshots/.
**Backups:** brief #579's missing "after" backup made first, in the Designer, named "boss · Slow down the sideways scrolling in the testi-wall build and tilt section · after", recorded. No "before" backup for this brief. This brief's "after" backup: "boss · transition from typography marquee section into the pricing cards needs work · after" (Designer, 9:09:16 pm, 3,520 elements), recorded.
**Needs Michael:** scroll Home on staging from the marquee into "Your website. Built to last." and say how it feels.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Marquee to "Built to last" hand-over: looked, nothing changed, one choice asked (R-151, brief #581)
**Changed:** nothing in Webflow, no snapshot or backup needed. Read-only look at staging Home (2044 wide, Chrome on the Mac Studio) and the Home interactions through the MCP.
**Michael's note:** the angled fade that comes in before the marquee should follow it out too; then "Built to last" should come in from the right, not from beneath.
**Found:**
- The angled fade is the interaction "Promise to Sectors Sweep": a wide transparent-to-slate band moving right to left (xPercent 50 to -50) as the "wipe" phase scrolls past (page 18,447 to 20,695), plus the Our promise text going to 0% at the end. There is nothing like it after the marquee: the mask phase (20,695 to 32,022) ends on plain slate.
- "Built to last" is "About Section Bottom": its headline letters fade up in a stagger and the focus list rises (y 50% to 0) with opacity as the section scrolls in. That is the "from beneath". It is switched off at tablet and phone widths (they have their own pinned version, "About bottom mobile").
- At 32,400 on staging the screen was empty slate with a faint dotted texture; the headline arrives later at about 32,995.
**Plan (inferred, nothing built):** (1) a second sweep, using the same element class as the first (no new class), on the end of the mask phase, moving right to left, ending as the slate clears; (2) change the "About Section Bottom" entrance from rising (y) to sliding in from the right (x), on the same timing; (3) check on published staging at desktop, since the Designer doesn't run scroll animations. Step 1 needs a new element in the Designer and sits next to pinned sections (D-017), so I did not build it unattended. D-007 asks for options first.
**Evidence:** none for a fix; diagnosis verified (local) only. Acceptance pending.
**Needs Michael:** a choice on the approach (asked in boss).
**Not checked:** tablet and phone (their own interactions); the lite site; Safari.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Pricing cards stack at iPad landscape (R-148, brief #580)
**Changed (Webflow, site madewithpixels):** registered a new inline script "PricingTabletLandscape" 1.0.0 and applied it to the Home page footer, after the existing page scripts (the list was read before and after; nothing else changed). Nothing else touched: no styles, elements, interactions, CMS or site settings. **Not published.** Repo copy: `src/home/pricing-tablet-landscape.js`, imported in `src/home/index.js`.
**What it does:** from 992 to 1180px wide it copies the pricing rules from Webflow's tablet block (991px and under) into a 992-1180 media query and kills the pricing pin. "Pricing Section Desktop" is set not to play at tablet and phone, and "Pricing Section Mobile" only plays at 479 and under, so the tablet layout is the plain stacked one. Below 992 and above 1180 nothing changes. If the window crosses 992 or 1180 the page reloads. Webflow's breakpoints are fixed at 991, which is why this is a script and not a Designer setting.
**Checked how:** staging Home at 1024x768, Chrome on the Mac Studio. Ran the script's code by hand on a fresh load: no pin-spacer, cards 922px wide and stacked, the second card whole on screen (coral, price at the bottom). **Not checked:** the published script; 1180, 1100 and 992px; Safari or a real iPad; the Pricing menu link landing and the contents device at this width; crossing the band by resizing (reload); the lite site.
**Evidence:** verified (local). Acceptance pending.
**Snapshot:** none written. Registered scripts are not in snapshots/; interactions and anything the Webflow MCP can't read are not captured either.
**Needs Michael:** publish staging, then look at Home at iPad landscape.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Estimate step 6 Testimonials option no longer links away (R-142, brief #575)
**Changed:** in Webflow, site madewithpixels, page Estimate, footer scripts: EstimateMenuAnchors 1.0.0 replaced by 1.0.1 (registered inline script, same name; the rest of the page's script list is unchanged, only its order moved to last). It now rewrites only the burger menu's own links (`a.mwp-css-nav_link`); 1.0.0 rewrote every `#` link whose text matched, which turned the step 6 "Testimonials" answer option into a link to `/#testimonials`. Repo copy `src/estimate/estimate-menu-anchors.js` updated to match. No elements, classes, CMS or other pages touched. Backup before: "boss · The /estimate page step 6 testimonials button links to the home page… · before", made in the Designer.
**Not published.** Staging still runs 1.0.0 until Michael publishes.
**Checked how:** staging /estimate in Chrome (Mac Studio): option had `href="/#testimonials"`; re-ran 1.0.1's selection on the live DOM: five menu links get their Home section addresses, the option stays `#`. Evidence: verified (local); not verified live. Acceptance pending.
**Snapshot:** none written. snapshots/ holds site and page freeform code only; registered scripts and the page's script list are not in it. Interactions and anything the Webflow MCP can't read are not captured either.
**Needs Michael:** publish staging, then try step 6.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Pricing cards at tablet landscape: cause found, nothing changed (R-148, brief #576)
**Changed:** ROADMAP note on R-148 only. Nothing touched in Webflow (no snapshot or backup needed).
**Found:** staging, 1024 x 768, Chrome on the Mac Studio. The three cards are 730px tall; the pinned clipping mask they sit in is `overflow: hidden` and only 625px tall (the window height), so the bottom of each card is cut off. Stacking them in a column makes the section about 2,200px tall, so the mask height, the pin length and the clip-path reveal all need to change with it. Grid styles are barred through the MCP (D-006), and the pinned reveal can only be judged on published staging.
**Evidence:** verified (local) for the diagnosis only. Acceptance pending.
**Needs Michael:** a choice on how to stack (asked in boss).
**Next useful action:** once Michael picks, do the Designer change by hand or with him, then check at 1024 and 1180.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Project page menu links now go to the Home sections (R-145, brief #578)
**Changed (Webflow, site madewithpixels):** registered a new inline script "ProjectMenuAnchors" 1.0.0 and added it to the site scripts, footer. Nothing else in Webflow touched (no styles, elements, page code, CMS); not published (Michael publishes, D-008). Copy in the repo: `src/portfolio/project-menu-anchors.js` (R-029). The script only acts on /portfolio/ pages, so every other page is unaffected. Interactions and anything the Webflow tools can't read are not in the snapshot; registered scripts are not in it either, so the snapshot did not change.
**Found:** on a project page the burger menu's About, Pricing, Work, Testimonials and Contact links were `href="#"`: nowhere to go. Home and Instant Estimate were fine. Same fault and same fix as /estimate (R-106).
**Checked how:** staging /portfolio/futura, Chrome on the Mac Studio, 2044px wide. Ran the script by hand in the page (not saved): the five links showed the right addresses and Testimonials landed on Home at /#testimonials (scroll 52,618). **Not checked:** the published script; the other four links; tablet and phone width; Safari; a real tap. Landings on Home use the same code as the Estimate path.
**Evidence:** verified (local). Acceptance pending.
**Needs Michael:** publish staging, then try the five menu links on a project page.
**Open (not blocking):** I read "navigation items" as the burger menu links; if you meant the previous/next arrows, they already point at projects.
— Claude (night shift)

## 12 November 2026 — Claude (night shift) — Seven new tasks written up as roadmap items (R-147 to R-153, brief #557)
**Changed:** ROADMAP only. Phase 2: R-147 (scroll cue on the hero, task 43612418), R-150 (scroll pacing, 43612421), R-151 (marquee into pricing cards, 43612422), R-152 (slower testi-wall sideways scroll, 43612423), R-153 (phone and email links in the open menu, 43612424). Phase 3: R-148 (pricing cards at tablet landscape, 43612419), R-149 (lite about section at tablet, 43612420). All planned, with done-whens marked (inferred — confirm). Nothing built; nothing touched in Webflow, so no snapshot or backup.
**Checked how:** read the roadmap; R-147 was the next free number.
**Still open:** none of the seven says exactly what is wrong (R-151, R-153) or how much slower (R-150, R-152); each note says so. R-150 carries on R-042 (task deleted); R-153 follows R-105 (accepted).
**Left for Michael (not blocking):** the earlier lists stand: roadmap items whose tasks he deleted (R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043, R-115, R-047, R-049, R-059), and heading tasks with no item (#43612130, #43612133, #43612126, #43612111, #43612304).
**Next useful action:** first look at R-151 and R-153 to find what is wrong, options first (D-007).

## 11 November 2026 — Claude (night shift) — Roadmap item written for "The project page navigation items point nowhere" (R-145, brief #530)
**Changed:** ROADMAP only: new R-145 (task 43612416), planned, placed in Phase 2 after R-082 beside the other project page items. Nothing built, nothing touched in Webflow.
**Checked how:** read the roadmap; R-145 was the next free number.
**Still open:** Michael gave no detail. I read "navigation items" as the primary nav and burger menu links on project pages (probably in-page anchors that only work on the Home page); the previous/next arrows are the other reading. Both marked (inferred — confirm) in the item. Not asked as a question, as it blocks nothing yet: the first step is a listing of each link and where it lands.
**Left for Michael to decide (not blocking), from boss's inbox:**
- Tasks he deleted whose roadmap items I have not dropped: R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-115, R-047, R-049, R-059.
- Tasks with no roadmap item that I did not write up, as brief #530 named only the one above: #43612130 MWP landing pages, #43612133 Launch MWP social campaign, #43612126 Launch prep, #43612111 Finish MWP site, #43612304 Responsive layouts (the last four read as group headings, not work).
**Next useful action:** list the project page nav links and where each lands (R-145).
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Work link on a sideways phone: heading now in view (R-136, brief #372)
**Changed:** Michael answered that the word Work is cut off at the bottom after tapping Work. In the repo only, `src/home/mobile-nav-landing.js` is now 1.2.0: in landscape at 991px and under, Work lands with the "Work" heading a quarter of the screen down. Nothing in Webflow, nothing published, no snapshots. Like 1.1.0, it is not yet registered in Webflow.
**Checked how:** staging frames (Chrome, Mac Studio), scrolling to the new landing point: heading top/bottom at 667x375 94/171, 740x360 90/172, 844x390 98/187, 991x600 150/249; bar at 0 in all. Not a real phone. Staging does not yet carry the R-137 bar fix (bar still 100px down), so the old landing would have been right at the heading's current spot; with the bar fix the old rule would have put the heading off-screen, so 1.2.0 is needed with it.
**Needs Michael:** register 1.1.0/1.2.0 as the hosted script and publish with the R-137 bar fix; then try Work on his phone sideways.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Bar moved to the top of Work at 991px and under (R-137, brief #466)
**Changed (Webflow, site madewithpixels):** registered a new inline script "PortfolioBarUp" 1.0.0 (site scripts list) and applied it in the header of the Home page (ID 683cced100c63d0f60a847af), after the existing scripts, which I left as they were. No styles, elements, page code boxes or CMS changed. Copy in the repo: `src/home/portfolio-bar-up.js`. Not published (Michael publishes, D-008). Interactions and anything the Webflow tools can't read are not in the snapshot; the snapshot has no registered scripts, so it did not change.
**Why a script:** the Webflow tools can't write a calc() on a combo class (D-006). The first version (top margin only) pulled the whole Work section up with the bar (heading 392 to 292px at 667 wide), so the script also gives the space back through the bar's bottom margin; nothing under the bar moves.
**Checked how (staging, Chrome on the Mac Studio, same-origin frames, CSS injected, no real device):** bar to section top 100 to 0 at 667x375, 115 to 0 at 768x1024, 149 to 0 at 991x600; section height and heading position unchanged; 390x844 unchanged. **Not checked:** the script as published; 480 to 500px widths; a real phone or iPad; Safari; the effect on the menu's Work landing (it should now land on the section top).
**Evidence:** verified (local). Acceptance pending.
**Needs Michael:** publish staging, then look at Work on a phone held sideways and on an iPad upright.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Menu link landings: the "unexplained extra" found, iPad-sideways fix written (R-138, brief #467)
**Found:** the extra distance on Work and Testimonials below 992px comes from a hosted script "mobilenavlanding" 1.0.0 (R-124 / R-131 era) that was not in this repo or the notes. It lands Work with its separator at the top (section top + padding + the separator's margin: 115px at 768 wide) and Testimonials at the Praise heading (22/192 of the section's scroll length), by design. So those two are not faulty landings; the section-top measurement in R-136/R-138 was the wrong yardstick. Work will land on the section top by itself once R-137 (bar moved up) is applied, because the script reads the bar's margin. Seen on screen at 768x1024: Testimonials lands showing "Praise for madewithpixels".
**Changed (repo only):** `src/home/mobile-nav-landing.js`: 1.0.0 copied from the live file, plus 1.1.0 for 992 to 1199px wide: when Home opens with an anchor, it makes the menu's own click, so the desktop numbers apply and the Estimate path matches the Home path. Nothing written to Webflow (night-shift limit); not published; not bundled into dist.
**Checked how (staging, Chrome on the Mac Studio, same-origin frame 1024x768, no real iPad):** opening /#portfolio, /#testimonials and /#contact left the page 2,688px short (reproduced); then a click on the matching menu link landed +154, +960 and 0, exactly what the menu gives on Home. About at 1024x768 (+999) shows the intro fully revealed, so I left it. **Not checked:** the new file running as loaded; a real iPad; Safari; desktop re-test (the change is gated to 992 to 1199px, so 1440 is untouched by design).
**Still open:** register 1.1.0 in Webflow and swap it on Home (the live copy is a hosted file: needs a session allowed to write to Webflow); Pricing at 1024x768 sits 92px under the menu buttons (0.45 through the lock), left as is; phone landscape Work needs R-137 first.
**Needs Michael:** a look on an iPad held sideways once 1.1.0 is applied: open Estimate, tap Work, Testimonials, Contact in the menu.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Roadmap item written for "Style the content usage page" (R-144, brief #465)
**Changed:** R-144 added after R-143 (task 43612411), with a done-when and inferred parts marked.
**Not written up:** tasks 43612130 (MWP landing pages), 43612133 (Launch MWP social campaign), 43612126 (Launch prep), 43612111 (Finish MWP site) and 43612304 (Responsive layouts) read as headings or work outside this site's build; brief #465 named only the content usage task. Say if any should become an item.
**Task deleted by Michael, roadmap item kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-115, R-047, R-049, R-059.
**Needs Michael:** nothing blocking.

## 11 November 2026 — Claude (night shift) — Swipe slide checked by Michael on a real phone: "Works" (R-135 / R-134, brief #463)
**Changed (docs only):** recorded Michael's verdict in boss on the question "Try swiping between projects on your phone and check the slide follows your finger": he answered **"Works"**. R-134 and R-135 now show Evidence from a real finger and Acceptance accepted (11 November 2026), as his verdict, not mine. Nothing in Webflow, scripts or snapshots; nothing published; no backups (not asked for).
**Still open:** Safari-specific behaviour wasn't named in his answer; none recorded. Nothing else outstanding on R-135.
**Needs Michael:** nothing.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Content usage policy page built on staging, not yet published (R-143, brief #460)
**Changed (Webflow, site madewithpixels):** new page "Content use", slug `content-usage`, ID 6af3bb4a6db27614a481ed89, made as a copy of the 404 page. Its heading and body were replaced with the old site's policy wording (read from https://madewithpixels.co.uk/content-usage/, word for word, "Last updated: 8 November 2026"): intro, "What is not permitted", "AI systems and automated collection", "What remains allowed", "Ask for permission", and a back-to-home link. Page title and description set. Existing classes only (Utility Page Wrap, Utility Page Content, Utlity link); the h1 and the h2s and paragraphs have no class. No new class, style, component, CMS, script or site setting change. Nothing published; no backups (not asked for). New snapshot `snapshots/pages/content-usage.json` written by hand from the element read-back (not a full export; the other snapshot files were not re-exported). Interactions and anything the MCP can't read are not in it.
**Checked how:** read the page's element tree back through the Webflow tools: text, heading levels and link all as intended. **Not checked:** how it looks. It isn't published, and the Designer doesn't render for me, so I haven't seen it in a browser at any width.
**Still open:** appearance with the base text styles (an unclassed h1/h2/p may look plain or cramped); a footer link to the page; redirect from the old address (R-059).
**Needs Michael:** publish staging, then look at /content-usage on staging at desktop and phone width. Acceptance stays pending.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Separator, burger arrow and folio-wall bar: exact causes and fixes written (R-137, R-140, R-141, brief #378)
**Changed:** ROADMAP notes on R-137, R-140, R-141 and this entry only. Nothing in Webflow (read only: styles, variables), scripts or snapshots; nothing published; no backups (not asked for); I opened one Chrome tab and closed it. States stay as they were; Evidence: verified (live, partly). Acceptance untouched.
**R-137 cause (new, exact):** at 991px and under `.portfolio` has `padding-top: calc(Section Padding x 3)`; the bar's class `.seperator.has-bg-slate.is-position-sticky-top.is-in-portfolio` has `margin-top: calc(-1 x Section Padding)` (7.5vw). The bar sits 15vw below the section top: 100px at 667x375, 115px at 768x1024; 0 at 390x844 where `.portfolio` is reset to x1. So it also affects iPad portrait. Two fix options (A bar only, recommended; B section padding) are in ROADMAP.
**R-140:** the page uses `mwp-css-nav_summary` (`isFromLibrary` false); the SmashBurger copy is separate and untouched (R-097, R-030). Cause still inferred (Safari); the head style block from brief #375 is the fix, not yet published.
**R-141:** `mwp-bleed` exists only at the Tablet breakpoint; at 992px and up it does nothing. Exact properties and the proposed move are in ROADMAP. Portrait not reproduced.
**Checked how:** Webflow MCP style and variable reads; published staging in same-origin frames at 390, 667, 768 (computed styles and the matching published CSS rules). **Not checked:** a real iPad or phone, Safari; the Designer's Style panel (the MCP hides the calc multipliers).
**Needs Michael:** pick R-137 option A or B and the R-141 fix (both already asked in boss); publish staging and check the burger in Safari. Interactions and anything the MCP can't read are not in the snapshot.
— Claude (night shift)

## 11 November 2026 — Claude (night shift) — Where every menu link lands, tablet and phone landscape, measured; fix options written (R-136, R-138, R-139, brief #377)
**Changed:** new note `docs/menu-link-landings-2026-11-11.md` (both tables and three fix options); measured tables and hypotheses added to R-136, R-138, R-139 in ROADMAP; this entry. Nothing in Webflow, scripts, classes or snapshots; nothing published; no backups (not asked for). States stay planned; Evidence: verified (live, partly).
**Checked how:** published staging in Chrome on the Mac Studio, same-origin frames at 768x1024, 820x1180, 1024x768 and 667x375; each of the five links from Home and from Estimate, fresh load each, read 4.5 seconds after the click; Work from Estimate re-read at 2, 4.5, 8 and 14 seconds. The Home 768 and 667 numbers match the earlier sessions.
**Found:** Work lands 100 to 154px late in every band; Testimonials 450 to 1,416px late; at 1024 landscape About and Pricing land 999 and 1,210px in (desktop numbers); from Estimate at 1024, Work, Testimonials and Contact land 2,688px short and stay there.
**Not checked:** a real iPad or phone; Safari; a real burger tap; the unexplained extra on Work and Testimonials below 992px. The window would not resize, so these are frames.
**Needs Michael:** which fix option (A recommended; asked in boss). Acceptance stays pending.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Why the bar under the folio wall isn't full width on tablet landscape: found, fix needs your choice (R-141, brief #376)
**Michael's task:** "@tablet separator underneath the folio-wall is not full-width despite the .mwp-bleed class being applied (portrait and landscape)" (#43612405).
**Changed:** ROADMAP note on R-141 and this entry only. Nothing in Webflow, scripts or snapshots (no snapshot export); nothing published; no backups (not asked for). State stays planned; Evidence: verified (live, partly).
**Cause:** `.mwp-bleed` only exists inside the 991px-and-under breakpoint, so at 992px and up (iPad landscape, 1024) it does nothing and the bar stops at the intro's side padding (77px short each side at 1024). Table in R-141.
**Checked how:** published staging Home in same-origin frames at 667, 768, 820, 991, 992, 1024, 1180, 1440, 1920, bar rect and computed styles, and the published CSS rule text. The browser window wouldn't resize.
**Not checked:** portrait: the bar is full width at 768 and 820 in the frame, so I couldn't reproduce it; no real iPad or Safari.
**Needs Michael:** which fix (asked in boss). Acceptance stays pending.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Burger arrow: hidden for Safari, not yet published (R-140, brief #375)
**Michael's task:** "@tablet Burger menu shows an arrow and the burger bar geometry shifted to the right - remove the arrow" (#43612404), with an iPad photo: a small triangle left of the bars in the orange circle.
**Changed (Webflow, site madewithpixels, Site settings > Custom code > Head):** appended one `<style>` block hiding `::-webkit-details-marker` and `::marker` on `.mwp-css-nav_summary`. The rest of the head was written back unchanged and the echo matched. No class, page, element, CMS or footer change; not published; no backups (not asked for). Repo copy updated in `snapshots/custom-code.json`. Interactions and anything the MCP can't read are not in that snapshot.
**Cause (inferred):** the burger is a `<details>/<summary>`; its only rule is `list-style: none`, so Safari shows the native disclosure triangle and the bars shift right. Chrome (Mac Studio, 667px frame) shows no marker and the summary has no ::before/::after, so I could not reproduce it.
**Checked how:** staging Home in Chrome: computed styles of `.mwp-css-nav_summary` and its rules read; the old `.menu-button.back` is `display:none` on Home. The window would not resize (stayed 667 wide). **Not checked:** Safari, an iPad, the fix itself.
**Needs Michael:** publish staging, then look at the burger on the iPad in Safari.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Where the menu links land at tablet sizes: measured, cause part found, fix options written (R-138, brief #374)
**Michael's task:** "@tablet (portrait and landscape) anchor link destinations are wrong" (#43612402): "About and Pricing @ landscape; About and Testimonials @portrait".
**Changed:** ROADMAP (R-138 table, cause, options) and this entry only. Nothing in Webflow, scripts or snapshots (so no snapshot export); nothing published; no backups (not asked for). State stays planned; Evidence: verified (live, partly).
**Checked how:** staging Home in same-origin frames at 768x1024, 820x1180 and 1024x768 (and 1440x900 as reference), each link after a fresh load, read at 0.6 to 5 seconds, plus scaled screenshots. The table is in R-138. What matches Michael's note: portrait About lands before its text has revealed; portrait Testimonials lands in the empty "Praise for" stretch; landscape About and Pricing use the desktop numbers, and the Pricing cards' top edge sits under the menu buttons.
**Not checked:** a real iPad; Safari; the unexplained extra offset on Work and Testimonials below 992 (the script's calculation gives the raw top, but the jump is asked for 1.2 screens more). The window would not resize, so I used scaled frames.
**Needs Michael:** which fix option (asked in boss). Acceptance stays pending.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Why the phone-landscape separator isn't at the top of Work: found, fix proposed (R-137, brief #373)
**Michael's task:** "@mobile landscape separator isn't stuck to the top of the portfolio section" (#43612401), with a screenshot: the three-colour bar sits partway down the dark panel, not at its top edge.
**Changed:** ROADMAP note on R-137 and this entry only. Nothing in Webflow, scripts or snapshots; nothing published; no backups (not asked for).
**Checked how (verified live, published staging Home, Chrome on the Mac Studio; same-origin frames, scrolled to the top of the page):** the separator is `.seperator.has-bg-slate.is-position-sticky-top.is-in-portfolio` (sticky, top 0, z-index 500), first child of the outer `.portfolio` wrapper. Its resting place is wrapper padding-top plus its own margin-top. Read in the frame:
| Frame | Wrapper padding-top | Separator margin-top | Separator below section top |
|---|---|---|---|
| 390×844 | 29.25px | −29.25px | 0 |
| 667×375 | 150.075px | −50.025px | **100px** |
| 744×400 | 167.4px | −55.8px | **112px** |
| 991×600 | 222.975px | −74.325px | **149px** |
| 1440×900 | 0 | 0 | 0 |
Scrolling through the section at 667×375: the bar sits 100px below the section top until the section top reaches −100px, then sticks at the top of the screen to the section's end. So it is "stuck" only after the first 100px of scroll.
**Cause:** at the medium breakpoint (991px and under) the wrapper's padding-top and the separator's negative margin-top both come from variables, and in landscape (short, wide frames) they resolve to different values: padding is 40% of the frame height (150px at 375) while the margin is only 13.3% (50px). In portrait they resolve equal, so the bar lands at 0. The Designer shows only variable ids through the tools, so I could not read which variable each uses (inferred — confirm in the Designer).
**Proposed fix (needs Michael's approval, D-006 and D-007; no new class):** make the separator's margin-top at the medium breakpoint use the same variable as the wrapper's padding-top (negated), so the two cancel in every frame. Classes: `.seperator.has-bg-slate.is-position-sticky-top.is-in-portfolio` (margin-top) and `.portfolio` (padding-top, medium and tiny). Longhand only; read back after writing. Risk: the wrapper's 150px padding probably also sets where the Work content starts, so the content must not move: change only the separator's margin-top.
**Not checked:** a real phone; Safari; whether the sticky separator's position is also affected by the page-order redraw (D-017). The frame is an approximation.
**Needs Michael:** approval of the fix above (asked in boss). Acceptance stays pending.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Work link measured in a true short frame (R-136, brief #372, second session)
**Changed:** ROADMAP note on R-136 only. Nothing in Webflow, scripts or snapshots.
**Checked how (staging, Chrome on the Mac Studio):** the window still won't go short, so I loaded the staging Home page in a same-origin frame 667 by 375 px and clicked each burger link after a fresh load. Section top: About 0, Pricing 0, Work −100, Testimonials −450, Contact 0. The Work heading lands at 292–369 px of 375, hard against the bottom edge.
**Not checked:** a real phone; Safari; touch scrolling. The frame is an approximation, not a device.
**Needs Michael:** what you see on your phone after tapping Work sideways (is "Work" at the bottom edge, or off the top?). I did not guess a fix: "lower" is ambiguous against the numbers.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Work link landing measured, not fixed (R-136, brief #372)
**Michael's task:** "Anchor link destination to 'work' @mobile landscape is incorrect" (#43612400): "It needs to be lower so the word 'work' is in view".
**Changed:** ROADMAP note on R-136 only. Nothing in Webflow, scripts or snapshots. State stays planned.
**Checked how (staging, Chrome on the Mac Studio, 667px wide, 722px tall):** clicked each burger link and read the section top. Work lands 100px past the top of the portfolio section; Testimonials lands 867px past (the section moves as the page settles); About, Pricing and Contact land at 0.
**Not checked:** the window would not go short (375px tall), so a true phone-landscape frame was not possible; the "word in view" fault is probably tied to that height. No fix written blind, because the top of Work moves while the sections above it settle.
**Needs Michael:** a phone result or the brief #377 measurement before a fix.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Swipe slide now follows the finger (R-135 / R-134, brief #371)
**Michael's task:** "Transition from project page swipe action plays in wrong direction" (#43612399). Same work as the queued note under R-134.
**Changed (Webflow, site madewithpixels, published to the webflow.io staging address only):**
- Site settings > Custom code > **Footer**: one line in the page-transition script. The direction for the slide is now `parseInt(a.getAttribute('data-mwp-swipe'), 10) || directionOf(a)`: a swipe can name its own direction, a plain arrow click has no tag and behaves as before. The rest of the footer was written back unchanged.
- Registered script **MWPSwipeNav** 1.0.1 (version 1.0.0 could not be edited, so a new version was registered) and applied to the footer in place of 1.0.0. It tags the tapped arrow with -1 (swipe left) or 1 (swipe right) for the click, then removes the tag.
- No page, class, CMS, variable, component or interaction was touched. Interactions are not visible to the snapshot, so I do not claim they are unchanged.
- Repo copies: `src/site/page-transition.js`, `src/site/swipe-nav.js`, `snapshots/custom-code.json` (site footer).
**Checked how (verified live, Chrome on the Mac Studio, desktop width; touch events simulated):** published, then fetched the staging page HTML and confirmed it equals the previous footer plus exactly that one line, and loads mwpswipenav-1.0.1. Swipe left on Futura: the slide-out animation went to translateX(-643px) (left), stored direction -1. Swipe right: +643px (right), stored direction 1, and it went to the previous project (Jessop Financial Planning). Not checked: a real phone or tablet, Safari, the slide-in on the new page (it reads the stored direction with the existing code, so it should come from the opposite side), arrow clicks after this change (code path unchanged).
**Needs Michael:** try it on a phone or tablet on staging (steps in the report). Acceptance stays pending. No backups made (not asked for).
**Not done by me:** Michael publishes, checks and backs up (D-008).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Roadmap tidied: duplicates folded, Next up refreshed (brief #379)
**Changed (docs only; R-118, R-120, R-133, R-134, R-135, R-129):**
- R-118 now says "folded into R-134" (same task 43612384), as R-122 was folded into the watcher. Its text is kept.
- R-120 now says "folded into R-133" (same task 43612386). Its text is kept.
- R-135 now says "folded into R-134"; the slide-direction work stays as the "Next (queued)" note under R-134.
- R-133 and R-134 each gained a "Folded in" line naming what they absorbed.
- Phase table: R-135 marked folded. R-129 needed no change (its entry is already current and accepted).
- Next up paragraph rewritten for what has landed since 6 November (R-119, R-129, R-132, R-133 accepted; R-134 built; R-131 waiting on a phone result).
- STATUS: reviewed-at header added at the top (16fe86f).
**Not changed:** no item removed or dropped; no Acceptance set (folded items show "n/a (see …)", matching R-122); no decisions, scripts, Webflow, site or boss tasks touched. The reorder notes (R-118 before R-120) are kept in history; they no longer matter since both are folded.
**Needs Michael:** nothing new. R-118 and R-120 each carried his task number shared with R-134 and R-133, so his task ticks follow those items.
**Checked how:** read ROADMAP and git log; Evidence n/a (docs only).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — One new task written up (R-142, brief #418)
**Changed:** ROADMAP only: R-142 (task #43612409, Estimate page step 6 testimonials button), in Phase 4 after R-124, with a done-when and guesses marked (inferred — confirm). No Webflow, site or task changes.
**Other tasks in the inbox list** (MWP landing pages, Launch MWP social campaign, Launch prep, Finish MWP site, Responsive layouts) are headings covered by the phases, so no items. Deleted-task and reorder notes are unchanged from the entry below.
**Checked how:** read the roadmap; Evidence none.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Seven new tasks written up (R-135 to R-141, brief #369)
**Changed:** ROADMAP only: seven new items from Michael's tasks #43612399 to #43612405, each with a done-when and guesses marked (inferred — confirm). R-135 in Phase 2; R-136 to R-141 in Phase 3. No Webflow, site or task changes.
**Overlap for Michael to decide:** R-135 (swipe direction) is the same fault as the queued note under R-134; R-139 is the tablet case of R-124.
**Other tasks in the inbox list** (MWP landing pages, Launch MWP social campaign, Launch prep, Finish MWP site, Responsive layouts) are headings already covered by the phases, so no items.
**Deleted tasks, kept for Michael to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Order moves** (his, kept): R-094 and R-034 before R-085; R-118 before R-120; R-120 and R-119 before R-106. None breaks a dependency I can see.
**Checked how:** read the roadmap; Evidence none for all seven.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Reload with an anchor in the address (R-131, brief #364)
**Michael's task:** "@mobile refreshing the page when an anchor link is in the URL bar results in layout instability" (#43612395). Item R-131 already existed.
**Changed (R-131):** nothing. No code, Webflow or snapshot change. State stays planned.
**Checked how:** read the repo's scripts: nothing handles a page that loads with `#something` in the address. The only scroll restore is the project-page back button (`src/site/page-transition.js`) and the contents device's own hash. On staging in Chrome (Mac Studio) I loaded `/#pricing`: it landed exactly on the Pricing section (scrollY 35235, section top 35235), Lenis present, `history.scrollRestoration` still `auto`. The browser window would not resize (it reported 1730px wide), so this was a desktop width only, not a phone.
**Not reproduced:** the fault is phone-only (toolbar height changing, the browser restoring its own scroll position before the pinned sections are measured, R-121/R-102). I can't imitate that honestly in desktop Chrome, and a blind fix to the scroll or reload code could break the back-button restore, so I stopped.
**Needs Michael:** a phone result (see report). Suggested next step once known: take over scroll restoration on load when there is an anchor, and re-aim at the anchor after the page settles (custom code, D-005).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — One tap works everywhere (R-119, brief #367)
**Michael's verdict (boss, brief #367):** he tried the estimator's Next button on his phone on staging and chose "One tap works everywhere" (not "Still needs two taps sometimes"). This confirms the EstimateNextTap 1.0.0 fix from brief #358 with a real finger; the suspects listed there (Next near the bottom edge, smooth scroll after an answer) are no longer needed.
**Changed (R-119):** docs only. Evidence on the item now includes his real-phone result. Acceptance left pending: his answer reports the test; he hasn't pressed accept.
- 10 November 2026 — Accepted by Michael in boss: R-132 (checked: Looked at brief #363's result).
**Webflow:** nothing touched, no backups made (no Webflow tool used). Snapshots unchanged.
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Needs Michael:** nothing new; R-134's phone check is still waiting.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — iPad mini portrait gets the tablet hero (R-129, brief #361)
**Michael's task:** "Ipad mini's in portrait mode report as the same breakpoint as webflow's mobile landscape breakpoint" (#43612393); note: "Which results in the hero section being set to height: 200lvh." Item R-129 already existed, so no new one; it is now filled in.
**Cause (read on staging in a 744px frame):** `--_structure---hero-height` is 200svh at 767px and under (phone landscape), 100svh at 991px and under, 100svh at 479px and under. An iPad mini upright (744 to 768px) falls in the 767 band, so its hero was 2040px tall at a 996px-tall frame. (Staging says `svh`, not `lvh`.)
**Changed (R-129), Webflow, site madewithpixels, published to the webflow.io staging address only:** registered inline script "HeroTabletPortrait" 1.0.0 and applied it to the Home page header (applied list read back; the five existing Home scripts unchanged). It adds `@media (min-width: 480px) and (max-width: 767px) and (orientation: portrait) { body { --_structure---hero-height: 100svh } }`. No class, variable, page, CMS, interaction or site-code change. Repo copy: `src/site/hero-tablet-portrait.js`.
**Checked how:** on staging in Chrome (Mac Studio), frames of different widths: 744 wide, 1000 tall: variable 100svh (was 200svh); 768 wide: 100svh; 667 by 375 (phone landscape): still 200svh; 390 wide: 100svh. Evidence: verified (live), frame sizes only. Acceptance: pending.
**Not checked:** a real iPad mini in Safari (the address bar and the portrait test there), the hero's scroll animations at 744px, the rest of the Home page at that width (R-126, R-127, R-130 cover it). Publishing was a whole-site publish to staging. Interactions and scripts applied this way are not in the snapshot, so snapshots/ is unchanged. Webflow backups, via the dashboard (I did not try the Designer first): "boss · brief #361 · before" and "boss · brief #361 · after", both seen in the list.
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Needs Michael:** try the Home page on the iPad mini on staging, then check and back up (D-008).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Next button needing two taps (R-119, brief #358)
**Michael's task:** "next button in the estimator often needs two clicks to register @mobile" (#43612385). Item R-119 already existed.
**Changed (R-119), Webflow, site madewithpixels, published to the webflow.io staging address only:** registered inline script "EstimateNextTap" 1.0.0 and applied it to the Estimate page footer, next to the six existing scripts (applied list read back, all still there). No class, element, CMS, variable or site-code change. Repo copy: `src/estimate/estimate-next-tap.js`, imported in `src/estimate/index.js`.
**What it does:** switches off the 1px hover lift on touch screens, sets `touch-action: manipulation` on the buttons, and acts on touchend for Next and Back (a moved finger or a disabled Next does nothing; a repeat within 450ms is ignored).
**Checked how:** on staging in Chrome (Mac Studio) in a 386px-wide frame: the script and style are present; simulated touch: tap with no answer did nothing, a dragged tap did nothing, one tap advanced exactly one step. Evidence: verified (live, simulated touch only). Acceptance: pending. Before the change I also checked that Next is enabled and receives the click straight after an answer, and that nothing moves for 1.4s after an answer tap.
**Not checked:** a real finger on an iPhone or Android (the fault could not be reproduced without one, so the cause is inferred); Safari/iOS. Interactions and scripts applied this way are not in the snapshot, so snapshots/ is unchanged. Webflow backups, via the dashboard (the Designer URL went to the dashboard, no Designer tab connected): "boss · brief #358 · before" and "boss · brief #358 · after", both seen in the list.
**Publish note:** publishing was a whole-site publish to staging, so any other unpublished changes went out with it.
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Needs Michael:** try Next on a phone on staging, then check and back up (D-008).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — R-134: Michael's reply, direction fix queued
**Michael, in boss:** "It works - but: the navigation arrows ... move the page elements off-screen in the direction of the clicked arrow, this swipe feature moves the page elements off-screen in the opposite direction to the swipe"; then "Queue it and do the work".
**Found:** a swipe taps the opposite arrow, so the slide runs against the finger. **Not done:** the fix needs an edit to the page-transition code in the site footer, and the Webflow tools had dropped in this session, so nothing in Webflow or the scripts changed. Docs only: R-134 set back to in progress with the plan.
**Needs Michael:** nothing; the next session applies and checks it on staging.
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Swipe left and right on project pages (R-134, brief #357)
**Michael's task:** "Enable swipe on the project pages for left and right nav" (#43612384). New item R-134 written first.
**Changed (R-134), Webflow, site madewithpixels, published to the webflow.io staging address only:** registered a new inline script "MWPSwipeNav" 1.0.0 and applied it to the site footer (Site settings > Custom code > Scripts), next to FaultyTerminal, MenuContactText and MWPPerf, which are unchanged (applied list read back). The footer code block was not edited. No page, class, CMS, variable or component change. Repo copy: `src/site/swipe-nav.js`, imported in `src/site/index.js` (dist not rebuilt: dormant until R-117).
**Checked how:** on staging (Chrome, Mac Studio) the script is in the page; simulated touch events on Futura: a 10px swipe and a mostly-vertical swipe did nothing; swipe left went to the next project, swipe right to the previous one. Evidence: verified (live). Acceptance: pending.
**Not checked:** a real finger on a phone or tablet (including whether vertical scrolling feels unaffected), Safari/iOS, the slide animation on touch. Interactions are not in the snapshot; snapshot files unchanged (format doesn't cover scripts applied this way). Webflow backups: none (not asked).
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Needs Michael:** try it on a phone or iPad on staging, then check and back up (D-008).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Images can't be dragged on project pages (R-133, brief #359)
**Michael's task:** "Add the CSS that stops images being dragged to the project pages" (#43612386). New item R-133 written first.
**Changed (R-133), Webflow, site madewithpixels, published to the webflow.io staging address only:** component "Portfolio Nav", its style code embed (the second embed): appended `img { -webkit-user-drag: none; user-drag: none; }` with a comment. Nothing else in the embed changed; read back and it matched. No class, page, CMS, variable or site-code change. Repo copy added to `src/portfolio/project-nav-arrows.css`. A before copy of the embed is in /tmp/boss-webflow-before-359 (outside the repo).
**Checked how:** fetched two project pages from staging (the rule is in the source), and in Chrome on the Mac Studio (2044px wide) the computed `-webkit-user-drag` of all images on Aquaculture and Farmer Norton is `none`. Evidence: verified (live). Acceptance: pending.
**Not checked:** an actual drag with the mouse; Safari and touch devices; tablet and phone widths. Interactions and anything the tools can't read are not in the snapshot; the snapshot format doesn't cover component code embeds, so snapshots/ is unchanged. Webflow backups: none (not asked).
**Roadmap items whose task Michael deleted, left for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (R-043 already accepted).
**Needs Michael:** try it on staging, then check and back up (D-008).
— Claude (night shift)

## 10 November 2026 — Claude (night shift) — Separators removed from all project pages (R-132, brief #363)
**Michael's task:** "Remove separators from all project pages" (#43612394).
**Changed (R-132), Webflow, site madewithpixels, published to the webflow.io staging address only:** removed the `Seperator` component instance (the first child of `Project Wrapper`, above `Project Container`) from 38 project pages and from the draft "Project Page" template: all pages under /portfolio except farmer-norton, which already had none. Removed rather than hidden, because the brief says remove; re-adding the component at the top of the section undoes it. No class, style, variable, interaction, CMS item or custom code touched. Home unchanged.
**Checked how:** after publishing, I fetched all 39 project pages from staging: none has an element with the `seperator` class, all 39 still have `project-container` and the title; Home still has its separators. Evidence: verified (live) by page source only. Acceptance: pending.
**Not checked:** how the page looks (spacing above the title where the bar used to be) at desktop, tablet and phone widths, in a browser. Interactions are not readable through the tools, so I can't say none pointed at the separator. Webflow backups: none (the brief didn't ask). Snapshots: none changed; the snapshot format doesn't cover page elements.
**Accepted by Michael in boss:** - 10 November 2026 — Accepted by Michael in boss: R-112 (checked: Looked at brief #354's result).
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-115, R-047, R-049, R-059 (and R-043, already accepted).
**Not done tonight:** the five tasks with no roadmap item (MWP landing pages, Launch MWP social campaign, Launch prep, Finish MWP site, Responsive layouts) and briefs #357, #358, #359, #361: they need their own sessions.
**Needs Michael:** try it (steps in the report), then check and back up (D-008).
— Claude (night shift)

## 9 November 2026 — Claude (night shift) — Nine new tasks written up (R-124 to R-132, brief #360)
**Changed:** roadmap items only, no work done and nothing touched in Webflow or boss. R-124 burger anchors from the Estimate page; R-125 folio and testi-wall shadows at tablet and below; R-126 sections that look short after the svh change; R-127 layout tidy after the lvh change; R-128 bubbles-to-quote-mark at tablet and phone; R-129 iPad mini portrait breakpoint; R-130 separator positions at phone width; R-131 reload with an anchor in the address at phone width; R-132 remove separators from project pages. Each has a Task line, a done-when and guesses marked "(inferred — confirm)". Index and phase table updated.
**Checked how:** read back the roadmap; no tests apply.
**Still open / for Michael to decide:** R-132 changes the R-114 plan (the project-page separator no longer needs `mwp-bleed` if it is removed). R-125 repeats R-093, which was accepted, so something was missed or came back. R-126, R-127 and R-130 overlap and are best done together. The inbox also lists task headings with no item (MWP landing pages, Launch MWP social campaign, Launch prep, Finish MWP site, Responsive layouts); they are already covered by the phases, so I added none. Roadmap items whose task Michael deleted, left as they are for him to decide: R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-115. Michael's reorder (R-094/R-034 before R-085, R-118 before R-120, R-120 and R-119 before R-106) matches the file; no dependency problem seen.
**Needs Michael:** confirm the guesses in the nine items.
— Claude (night shift)

## 12 November 2026 (later) — Claude — Perf watcher: offer pill, full-version pill, lite touches, live on staging (MWPPerf 0.6.0 to 0.6.2)
**Michael's note:** "could we fire a modal informing the user? We could give them a button to reload in lite mode immediately"; wording "Your machine seems to be struggling. Want a lighter, faster version of the site?"; show it "after the second" slow reading; "a pill to go back to full-fat mode should persist"; then "those testi-wall bubble shadows and blurs we removed - in the lite version, they're not animated. Let's reinstate them there"; "let's test an anim that fades the hero elements off as the lite folio wall comes in" (the logo-wrapper, h1, h3 and the estimate button); after testing on staging: "working as expected".
**Changed (repo, all pushed):** `src/perf/perf.js`, `dist/perf.min.js`. **0.6.0 (bf43368):** a small pill (not a modal) appears once scrolling has stopped, after the second slow reading: "Your machine seems to be struggling. Want a lighter, faster version of the site?" with **Switch** (reloads into lite, remembers it) and **Not now** (closes it for the session; lite still starts from first paint next visit). In lite a persistent **View the full version** pill (bottom right) records the visitor's choice (`mwp-full`, 30 days), which beats every automatic decision and stops the offer. `?perf=auto|high|mid` clear it. **0.6.1 (13490f7):** in lite the Testimonial front rows get their drop-shadow back at every width and the inner and back rows are held at the parted look (blur 5px, tint 50%, back rows shown, drift -38%), as the scroll animation that drives them is killed in lite. **0.6.2 (6083f6e, current):** in lite the hero container (logo block with strapline, h1, estimate button) fades out as the Folio wall comes up over it: starts as the wall's top edge enters the screen, gone at 40% of the way up (the `0.6` in `perf.js`); plain opacity from the existing lite scroll handler, not a ScrollTrigger (lite kills all ScrollTriggers on every refresh).
**Changed (Webflow, published to staging by Claude at Michael's request, 12 Nov 11:53):** MWPPerf 0.6.2 registered (pinned to 6083f6e, SRI sha384-0gz3a3bQiSaxLYR8rH1LhRVM2Fbl0hsGhhAmlSSKsgliq4zf4I1trQKi67Mh/RBO, 17,489 bytes, verified on jsDelivr) and applied to the site header, replacing the rejected 0.5.0; the Home footer lite guard on the bubbles-to-heart script went out with the same publish; the `folio-wall_tile` Designer shadow removal too. Production custom domain not touched.
**Checked how:** Playwright runs of every pill path (slow first visit shows the offer, Not now, reload gives lite, View the full version, revisit stays full with no offer, `?perf=auto` reset, Switch, fast device nothing, `?perf=low` shows the full-version pill); screenshots of the offer on an iPad-sized and a phone-sized viewport; the testimonial and hero-fade rules previewed on the live staging page in lite. Michael then tested on staging: "working as expected".
**Not checked:** the hero fade and Testimonial blur by eye on the iPads (the pills were confirmed working by Michael); a capable device wrongly showing the offer (none seen so far).
**Next useful action:** more simple hard-coded touches in lite if wanted; push on with the parked items (resize guard, R-123, remove `?perf-kill`).
— Claude

## 12 November 2026 — Claude — Perf watcher: automatic lite, wall shadows by tier (MWPPerf 0.4.5 to 0.5.1)
**Michael's note:** "I want to get this feature finished and live on the MWP staging site today"; shadows: "for any device that is scored as high those shadows can remain... drop them @tablet/mobile for 'medium' devices"; "would you pull the folio wall shadows out of webflow and into custom code"; after testing: "that fade and jump is awful on the lowly devices"; "we shouldn't potentially punish users of capable devices"; "safari 14 support is NOT worth fixing". Devices tested: older and newer iPad (full site and lite), M1 Mac Studio and MacBook Air, 2009 Mac Pro (Chrome, Firefox, Safari 14), Windows 10 in Parallels (Chrome, Firefox, Edge).
**Changed (repo):** `src/perf/perf.js`, `dist/perf.min.js`. 0.4.5 (62fcff7): the Folio tile shadow moved from the Designer into MWPPerf; the Testimonial front-row shadow also off for low and mid-touch. 0.5.0 (f889268): automatic lite with a slate fade, reload and jump; rejected by Michael. **0.5.1 (45e7338, current in the repo):** a device found slow is remembered for its next load (localStorage 30 days), never swapped mid-visit; load-time check (two readings under 24fps at the top); `?perf=auto|high|mid` forget it. D-026 in DECISIONS. **Changed (Webflow, unpublished unless Michael has published):** MWPPerf 0.5.0 registered and applied (0.5.1 still to register once pushed); `folio-wall_tile` base `box-shadow` removed in the Designer (the tablet "none" override left); earlier: Home footer bubbles-to-heart script guarded for lite.
**Found:** lite 59fps on both iPads (older: 7 to 13fps on the full site). Signals cannot tell iPads apart. Capable Macs stay high. Chrome on the 2009 Mac Pro and Parallels Chrome reach 13fps in the Testimonial wall (Firefox fine); Parallels Edge has no WebGL so the terminal and intro heart steps do not run.
**Checked how:** stubbed and real-browser tests of every path (slow mid-scroll, slow at load, remembered, `?perf=auto`, forced, fast stays high); Michael's device screenshots. **Not checked:** 0.5.1 on a device; the shadow rules on a real tablet; lite layouts by eye on the iPads.
**Needs Michael:** push 45e7338, then I register and apply 0.5.1; publish staging; repeat the older-iPad run in a fresh tab (first visit full site and slow, a reload or second visit in lite).
— Claude

## 6 November 2026 — Claude — Perf watcher: lite looks built, Contact guard (MWPPerf 0.4.4)
**Michael's note:** his section-by-section brief for the lite layouts (Folio wall static at 100lvh, Pricing cards side by side or stacked with 1px gaps, Testimonials as parted bubbles with scrolling blockquotes, and so on); "perf=medium/tablet&mobile generally - no drop shadows, no blurs anywhere. Needs testing on capable machines"; then "I'd like to test on very capable iPads / phones before making a call to blanket remove them"; "Folio wall? let's try B" (three rows drifting sideways); "getting somewhere now. There's probably a bit of room for some simple hard-coded GSAP anims to brighten it up".
**Changed (repo):** `src/perf/perf.js` (still image, WebGL blocked, lite stylesheet loader, past-Folio flag, Testimonial list move, Folio drift pause off screen, kill only ScrollTriggers) and new `src/perf-low/index.css` -> `dist/perf-low.min.css`; `assets/ft-still.webp`; versions 0.3.0 to 0.4.4. **Changed (Webflow, unpublished):** MWPPerf 0.4.4 registered and applied in the site header (script commit 12eefd3, stylesheet commit 652d59c, SRI checked on jsDelivr). Home page footer code: one line in the bubbles-to-heart script, `var ENABLED = !document.documentElement.hasAttribute('data-lite');`, so lite shows a plain heart (rest of the box unchanged).
**Checked how:** stubbed tests, real-browser runs, Michael's iPad and Mac Studio screenshots through the rounds. **Not checked:** 0.4.4 and the Contact guard on a device (waiting for publish); full-scroll fps on the iPad Air 2 with the new layouts; the automatic trigger (not built; lite is still `?perf=low` only).
**Needs Michael:** publish staging, then on the iPad open `?perf=low&perf-debug` and check Folio drift, Work items, pricing arrow dull, testimonial bands, Intro as one screen, Contact heart still, and send an overlay screenshot after a full scroll. Shadows and blurs are NOT removed on mid/touch yet (his rule: test capable iPads and phones first).
**Next useful action:** simple hard-coded, non-scrubbed GSAP touches in lite (his idea), after the retest shows the headroom; then the automatic trigger.
— Claude

## 6 November 2026 — Claude — Perf watcher: device findings, lite mode started (MWPPerf 0.2.0)
**Michael's note:** "right - perf watcher please"; "let's go slowly - test as we build"; after the Apple Store check: "we need another method of establishing a low end machine"; then "low is: static image for FT, GSAP anims off entirely (maybe a separate style sheet)".
**Changed (repo):** new bundle `src/perf/` -> `dist/perf.min.js` (MWPPerf 0.1.0 to 0.2.0); D-024 and D-025 in DECISIONS; `docs/perf-findings-2026-11-06.md`; `docs/ft-quality-brief.md`. **Changed (Webflow, site madewithpixels, Michael published to staging):** hosted script "MWPPerf" registered in versions 0.1.0 to 0.2.0 and applied to the site header (read back each time; FaultyTerminal and MenuContactText unchanged). Current: 0.2.0, pinned to commit e73ea45 with SRI. Repo is public so jsDelivr serves it.
**Found:** see `docs/perf-findings-2026-11-06.md`. Short version: iOS devices all report 4 cores / no memory, so start tier is only a guess and measurement does the work; on the iPad Air 2 the Faulty Terminal costs the hero, Folio, Intro and Pricing, About is slow on its own (GSAP), filters/shadows/Folio images/Testimonial rows are not the cause; no GSAP plus no terminal gives a steady 45 to 59fps.
**Checked how:** 29 stubbed tests, real-browser tests of the kill switches and of the lite kill against GSAP 3.15, and screenshots of the overlay from the iPhone 15, iPad Air 2 and Samsung. **Not checked:** the lite look (About and Pricing fall into overlapping layers until the low stylesheet exists), the static terminal image, the automatic trigger, any change on desktop (none intended).
**Needs Michael:** nothing urgent. Next: capture a still of the terminal for approval (step 2), then the low stylesheet (step 3). The Faulty Terminal quality brief (`docs/ft-quality-brief.md`, revised after the terminal thread's review) is **on hold**: Michael asked the terminal thread to wait until we are ready (6 November 2026), because lite does not need any library change.
— Claude

## 6 November 2026 — Claude — R-122 folded into the perf watcher
**Michael's note:** "We'll deal with this as part of the perf-watcher. There's image work to do as part of that job".
**Changed:** docs only: ROADMAP R-122 state and its "Next up" line.
**Next useful action:** the perf watcher (R-102, tier script, first script in the new `src/` setup) with R-123.
— Claude

## 6 November 2026 — Claude — R-122: tiles are already lazy (nothing changed)
**Michael's note:** "maybe better for me to do this manuualy" (sent while I was checking).
**Found:** on published staging all 153 Folio Wall images already carry `loading="lazy"` and a `srcset`; at the top of the page on desktop only 53 had loaded. Nothing was changed in Webflow. The Designer tools can't read or set the loading option.
**Checked how:** ran a short read-only script in Chrome on the staging page; closed my tab afterwards. **Not checked:** the iPad Air 2 and phones (how many tiles load up front there).
**Needs Michael:** whatever he wants to do by hand; if the iPad still loads too many up front, I'd suggest a look at R-123 or a small hold-the-`src` script.
— Claude

## 6 November 2026 — Claude — R-121 accepted; starting R-122
**Michael's note:** "R-121 accepted and backed up".
**Changed:** ROADMAP R-121 marked done and accepted. Nothing else.
**Next useful action:** R-122, lazy-loading the Folio Wall images: count the tiles and read how they are set first (nothing changed until Michael has seen the numbers).
— Claude

## 6 November 2026 — Claude — R-121: lvh sweep completed (unpublished)
**Michael's note:** "let's stick with the LVH stuff until it's complete then move onto lazy loading after checks are done".
**Changed:** Webflow Designer, `svh` to `lvh`: About-Section height; About Top (phone height); About Bottom (height, phone height 200lvh); Contact min-height; Pricing Wrapper tablet min-height; Lightbox height; FT Wrapper.fixed height; Utility Page Wrap height and max-height; Estimate Intro min-height. 12 settings on 9 classes (and a couple of breakpoint levels), existing classes, longhand. Desktop unchanged.
**Checked how:** each update echoed `lvh`. **Not checked:** on a device or published; project pages' and Estimate's own code for `innerHeight` use not swept (R-102).
**Needs Michael:** publish to staging and check: About intro/bottom on phone, Contact, Pricing on tablet, a project page lightbox, the Estimate start screen, a 404/utility page. Then accept R-121; R-122 (lazy loading) is next.
— Claude

## 6 November 2026 — Claude — R-121: hero confirmed
**Michael's note:** "i've done both manually. it works. We can move forwards".
**Changed:** by Michael in the Designer: FT Wrapper to `100lvh` (my `.hero` `min-height: 100lvh` stays). Docs only from me.
**Checked how:** Michael's test on his phone. **Not checked:** other devices.
**Needs Michael:** a go-ahead for the remaining full-height boxes (About section, Contact, tablet Pricing Wrapper; then project, Estimate, lightbox, utility pages), or to leave them and move to R-122.
— Claude

## 6 November 2026 — Claude — R-121 follow-up: hero background strip (unpublished)
**Michael's note:** hero left on `svh` (`hero-height`), but the Faulty Terminal background is missing in a slate strip at the bottom once the toolbar collapses; "yes that works" to my fix.
**Changed:** Webflow Designer: `.hero` at the phone breakpoint gets `min-height: 100lvh` (nothing there before). `hero-height` untouched.
**Checked how:** the update echoed the new value. **Not checked:** whether the terminal now fills the strip, or that the heart intro is unaffected; not published.
**Needs Michael:** publish to staging and look at the hero with the toolbar collapsed; tell me if the terminal still stops short (next try: FT Wrapper at `100lvh`).
— Claude

## 6 November 2026 — Claude — R-121 follow-up: phone pinned boxes svh to lvh (unpublished)
**Michael's note:** staging test: "noticably more stable" but slate bars/gaps under Intro, Pricing cards, Testimonial Wall bubbles, a gap above the Folio Wall separator, and the Pricing title under the burger; then "yes" to switching to `lvh`.
**Changed:** Webflow Designer: Intro, intro_sticky, Pricing, Pricing Wrapper, Pricing CTA, Section Clipping Mask (all at the phone breakpoint), folio-wall_sticky (tablet and phone), testi-wall_sticky (phone and small): `svh` to `lvh`. Home head code: About-top sticky height `100svh` to `100lvh`; the box was written back and compared with the previous read-back: that one line is the only difference.
**Checked how:** each update echoed `lvh`; head read-back diffed. **Not checked:** on a device (the point of the change); not published.
**Needs Michael:** publish to staging; check the same four places plus the Pricing title position, and look at the bottom of the Intro and Pricing CTA with the toolbar showing (it can cover the bottom edge).
— Claude

## 6 November 2026 — Claude — R-121 step 4: Home head code dvh changed to svh (unpublished)
**Michael's note:** "published, checked and backed - go ahead and do step 4".
**Changed:** Home page head custom code in Webflow: the About top sticky height rule and the reduced-motion ticker height, `100dvh` to `100svh`. The rest of the box was written back as it was.
**Checked how:** read the box back; no `dvh` left in it. Compared with the repo snapshot: the only differences are the 4 November changes that the snapshot predates (the snapshot of this box is stale; it should be refreshed in R-029). **Not checked:** on a device; not published. Webflow only accepts the whole box, so a typo elsewhere in it is the risk; worth a quick look at Home on staging (menu jump, contents device, Testimonial Wall).
**Needs Michael:** publish to staging and test Home on iPad Air 2, iPhone 15, Samsung; accept R-121 or say what is still wrong. Left alone on purpose: the menu panel/nav `dvh` (section E) and `window.innerHeight` in scripts (R-102).
**Next useful action:** R-122, lazy-loading the Folio Wall images (count the tiles first).
— Claude

## 6 November 2026 — Claude — R-121 step 3: base dvh changed to svh (unpublished)
**Michael's note:** "published, checked, backup taken. continue. Noting that the ticker is not shown at mobile".
**Changed:** Webflow Designer only: ticker__sticky height; Contact min-height; Contact Grid top, margin-top, margin-bottom; Ticker__Item font-size; type__mask margin-top and font-size. 8 settings, existing classes, longhand, `dvh` to `svh`. Same size on desktop browsers (the units are equal there).
**Checked how:** each update echoed `svh` at base and at the desktop breakpoint. **Not checked:** visually on desktop or a device; not published.
**Needs Michael:** publish to staging when ready; glance at desktop Ticker, Contact and the type mask (should be unchanged) and Contact on a phone.
**Next useful action:** step 4, the two Home head code rules (About top height, reduced-motion ticker height).
— Claude

## 6 November 2026 — Claude — R-121 step 2: tablet and small dvh changed to svh (unpublished)
**Michael's note:** "checked and backed up - keep going".
**Changed:** Webflow Designer only: folio-wall_sticky (medium) height, Pricing Wrapper (medium) min-height, testi-wall_sticky (small) height, `100dvh` to `100svh`. 3 settings, existing classes, longhand. ROADMAP R-121 line added.
**Checked how:** each update echoed the new value. **Not checked:** on a device; not published.
**Needs Michael:** test the Folio Wall, Pricing and Testimonial Wall on the iPad Air 2 and phones once published to staging; approve step 3.
**Next useful action:** step 3, the base values (ticker__sticky, Contact, Contact Grid, Ticker__Item, type__mask), which also reach desktop, so they need care.
— Claude

## 6 November 2026 — Claude — R-121 step 1: phone-width dvh changed to svh (unpublished)
**Michael's note:** "step 1 first".
**Changed:** in the Webflow Designer only, at the phone breakpoint: `dvh` to `svh` on Intro, intro_sticky, Pricing, Pricing Wrapper, Pricing CTA, Section Clipping Mask and ticker__sticky (11 settings, 7 existing classes, longhand, no new classes). Docs: R-121 line in ROADMAP; note in `docs/r121-dvh-sweep.md`.
**Checked how:** each update echoed the new value, then I re-read all styles at all seven breakpoints: the phone values are `svh`, and the `dvh` left are exactly the step 2-4 list. **Not checked:** how it looks or scrolls on a device; not published.
**Needs Michael:** publish to staging (say when), test on the iPhone 15 and the basic Samsung (fast scroll through Intro and Pricing, address bar showing and hiding), then approve step 2.
**Next useful action:** step 2 (tablet and small: folio-wall_sticky, Pricing Wrapper medium, testi-wall_sticky).
— Claude

## 6 November 2026 — Claude — R-121 sweep: every dvh listed, nothing changed
**Michael's note:** "Let's begin - i have a backup. R-121 first".
**Changed:** nothing in Webflow. New `docs/r121-dvh-sweep.md`; a "Sweep done" line on R-121.
**Found:** 22 `dvh` settings on 13 classes plus 2 rules in the Home head code. The phone-width Intro and Pricing sections, which the "Intro Section Mobile" and "Pricing Section Mobile" interactions pin, are still `dvh` (11 settings). The old style snapshot was out of date (it missed those and `Contact Grid`), so the list comes from the live site. No interaction, Estimate page or Estimate tool CSS uses `dvh`. `window.innerHeight` is read in 12 places in the code (R-102). Lenis has no `syncTouch`, so touch is native.
**Checked how:** read the live styles at all seven breakpoints, the site and Home head and footer code, the Estimate page code, all 23 Home interactions and the Estimate CSS on jsDelivr. **Not checked:** other pages' own code (only Home, Estimate and the site-wide blocks), what the live page reports for `lenis.options`.
**Needs Michael:** approval of the list (section E, the menu, is left alone unless he says).
**Next useful action:** change section A first (phone), publish to staging when he asks, test on the iPhone and Samsung.
— Claude

## 5 November 2026 — Claude — Tomorrow's order written up (R-121, R-122, R-123; R-102, R-117 reordered)
**Michael's note:** the order is "1. 100dvh fix > testing; 2. Folio wall images lazy loading > testing; 3. potentially smaller versions from jsDelivr swapped in by the perf watcher; 4. the custom code consolidation and deployment" and "yes we can switch each script to jsdeliver as they're ported". Then: "write it up in the roadmap it's tomorrows work".
**Changed (docs only; nothing in Webflow touched, nothing published):** ROADMAP: new R-121 (`dvh` to `svh`, with the read-only Lenis check), R-122 (lazy-load the Folio Wall images), R-123 (smaller images swapped in by the perf watcher); a "Next up" line under the roadmap's introduction; R-102 no longer says "do this last" and records his remark that switching heavy interactions off and lightening the Testimonial Wall belong to the perf fix; R-117 now follows the others. DECISIONS: D-023 recorded as Accepted with his words. `docs/perf-and-stability-brief.md`: order note. The numbers R-118 to R-120 were taken by the night shift's new tasks, so these are R-121 to R-123.
**Checked how:** read back the new items and the table row in the file.
**Still open:** nothing has been swept or changed yet; the `dvh` list for R-121 comes to Michael first. The build set-up from earlier (`src/`, `dist/`, `README.md`) is uncommitted and not used by the site; whether to keep it as it is until step 4 is Michael's call.
**Needs Michael:** a start on R-121 tomorrow (the read-only sweep).
**Next useful action:** R-121 sweep.
— Claude

## 5 November 2026 — Claude (night shift) — Three new tasks written up (R-118 to R-120, brief #356)
**Changed (roadmap only):** R-118 swipe for left and right nav on project pages (task 43612384, after R-114); R-119 estimator Next needing two taps on phones (task 43612385, after R-116); R-120 stop images being dragged on project pages (task 43612386, after R-118). Guesses marked "(inferred — confirm)". No work done, nothing in Webflow touched, no tasks changed.
**Not written up:** the other tasks listed with no item (landing pages, social campaign, launch prep, finish site, responsive layouts) are group headings, not repo work; #43612375 and #43612376 already are R-112 and R-113.
**For Michael to decide (his tasks, left alone):** his deleted tasks still have roadmap items: R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043, R-115 (a copy of R-109), R-047, R-049, R-059. I have not dropped any.
**Still open:** briefs #357 to #359 do the work on R-118 to R-120. Reviewed at commit 41a4882.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Separator class made, not yet applied (R-114, briefs #353 and #355)
**Michael's answer (boss, brief #355):** "Add one new class that pulls a separator out to the screen edges, used on both".
**Changed (Webflow, site madewithpixels, not republished; nothing visible changes):** one new class `mwp-bleed`, set only at the tablet breakpoint (so tablet and phone): width 100vw, max-width 100vw, margin-left calc(50% - 50vw). It pulls an element out to both screen edges whatever padding its parents have, so one class serves both separators. Read back OK. Desktop is untouched (both separators are also inset there; say if you want them full width too).
**Not done:** applying it. Putting a second class on an element that already has one needs a combo class, which the MCP cannot make (the same wall as R-112). I did not retry.
**Record:** `snapshots/styles/classes.json` lists the class. Interactions are not in snapshots. No backups (not asked for).
**State:** R-114 in progress. Acceptance: Michael's.
**Needs Michael:** add `mwp-bleed` to the two separators in the Designer (asked in boss). **Next useful action:** publish to staging (Michael), then check at 991, 768 and 390px that both bars touch both edges, and that Home's pinned intro animation still behaves (D-017).
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Project arrow corners: the two Designer classes made, not yet applied (R-112, briefs #351 and #354)
**Michael's answer (boss, brief #354):** "Yes, add the two classes".
**Changed (Webflow, site madewithpixels, staging not republished; nothing visible changes):** two new plain classes, `project-nav_arrow-prev` (left 0; right corners 25%, left 0%) and `project-nav_arrow-next` (right 0; left corners 25%, right 0%), longhand only, read back OK. Not combo classes (D-006). I named them with a hyphen rather than the proposed `.prev`/`.next` combo form because combos can't be made through the MCP.
**Not done:** applying them. The element tool read `["project-nav_arrow","project-nav_arrow-prev"]` as a combo chain and refused ("styles not found"). One test with the new class alone worked and briefly left the prev arrow without `project-nav_arrow`; I put it back at once and read both links back (each has only `project-nav_arrow`, as before). The code embed in Portfolio Nav is unchanged and still gives the arrows their corners and edges, so the staging site looks the same as before.
**Record:** `snapshots/styles/classes.json` now lists the two classes. Animations are not in snapshots. No backups (not asked for). Before copy: /tmp/boss-webflow-before-354.
- 5 November 2026 — Accepted by Michael in boss: R-109 (checked: Looked at brief #344's result).
- 5 November 2026 — Accepted by Michael in boss: R-113 (checked: not stated).
**State:** R-112 built; part 2 blocked on Michael. Acceptance: Michael's.
**Needs Michael:** add each class to its arrow in the Designer (asked in boss). **Next useful action:** then remove the `left`/`right`/`border-radius` rules from the component's code embed (and its repo copy `src/portfolio/project-nav-arrows.css`), publish to staging (Michael), check computed radii.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Estimator questions bolder and bigger on phones (R-109, brief #344)
**Michael's pick (boss):** "Bolder and bigger" (weight 500, 28px, pure white), phone only.
**Changed (Webflow, site madewithpixels, staging only):** new inline script "EstimateQuestionStronger" 1.0.0 registered and added to the Estimate page footer (list read back: the five earlier scripts plus this one; page footer code unchanged). It sets `.iwa-question` to weight 500, 28px, #fff up to 767px wide. Published to the staging subdomain only. Repo copy: `src/estimate/estimate-question-stronger.js`, added to `src/estimate/index.js`. No class made or edited (D-006). The tool's own code (separate repo) not touched.
**Checked how (verified live, staging, Chrome on the Mac Studio):** the window would not shrink, so I loaded the page in 390px and 1000px frames. 390px: weight 500, 28px, rgb(255,255,255), Source Serif 4; option labels still 18px. 1000px: unchanged (200, 24px, rgb(230,230,230)). **Not checked:** a real phone, Safari, later steps, a screenshot by eye. At 390px "What are you looking for?" now wraps to two lines (it was one at 24px); longer questions on later steps were not checked for awkward wraps.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. Before-list kept in /tmp/boss-webflow-before-344. No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's. R-115 is a duplicate of this (same plan).
**Needs Michael:** try it (steps under R-109).
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Separators that fall short at tablet and below: found, not fixed (R-114, brief #353)
**Michael's task:** "Separators don't always span the full viewport width @tablet and below. They should".
**Found (verified live, published staging, Chrome on the Mac Studio; same-origin frames at 1440, 991, 768, 600 and 390px; every page with a `.seperator`):** only two separators fall short; all others run 0 to full width.
1. **Home, the top one (`.seperator.has-bg-slate.is-on-intro-top`).** It sits inside `.intro_sticky`, inside `.intro`, and `.intro` has side padding from a variable (7.5% of the width). At 991 it starts 74px in (842 wide); 768: 58 in; 390: 29 in (332 wide). It is also inset at 1440, so "tablet and below" understates it. The sticky-bottom one on Home reads width 0 at the top of the page: it is scaled to 0 by its scroll animation (matrix 0,0,0,1), not a fault.
2. **Project pages (`/portfolio/futura`), the one separator.** It sits inside `.project-wrapper`, which has 32px side padding (19.5px at 390). At 991 it is 927 wide from 32; at 390, 351 wide from 20; at 1440, 1376 from 32.
Pages with no separator: Estimate, Contact, About.
**Why not fixed:** both need either a rule on a combo class (`.seperator.is-on-intro-top`, or a new project-page one) or a structure change, which D-006 says not through the MCP / not without Michael's approval, and D-007 says options first. Asked in boss. Nothing changed in Webflow; no snapshot change; no backups (not asked for). Interactions and animations are not in the snapshot.
**Still open:** Michael's pick. **Next useful action:** build the pick, publish to staging (Michael), check at 991, 768 and 390.
— Claude (night shift)

## 5 November 2026 — Claude — Custom code set up to edit and build locally (R-117, R-029)
**Michael's note:** "can we set up those .JS and .CSS files in a local folder so that I/we can edit them easily with some type of compiler that minifies and packages them for jsdeliver?" and "Add this to the roadmap, it seems fundamental."
**Changed (this repo only; nothing in Webflow was touched, nothing published):**
- The 15 code files that were loose in the repo root are now in `src/site`, `src/home`, `src/estimate` and `src/portfolio`. Moved, not rewritten. `contents-device.html` is split into `contents-device.css` and `contents-device.js` (same content, same order); the original is kept in `archive/`.
- New: `build.cjs` (esbuild), `package.json`, `package-lock.json`, `src/*/index.js` and `index.css` (each lists what goes into its bundle, in order), `dist/` (first build), `README.md` (how to use it, and which Webflow box each file came from), `node_modules/` added to `.gitignore`.
- ROADMAP: new R-117 (the restructure), Progress line on R-029, a cross-reference on R-102. DECISIONS: D-023 proposed.
**Checked how (verified local):** the build ran clean on all four bundles; `node --check` passes on the three JS bundles; the dev server returns `site.min.js` with `Access-Control-Allow-Origin: *`. Sizes: home 21.8 KB JS (7.9 KB gzip) + 3.8 KB CSS, site 6.1 KB, estimate 1.9 KB, portfolio CSS 0.5 KB. **Not checked:** the bundles have not been loaded on any page, so load order and timing against the inline scripts are untested; rebuild-on-save; the install on the Mac (the build was run from a scratch copy of esbuild because this shell runs Linux).
**Not done:** the larger Home head/footer and Site head/footer blocks are not in the repo yet (R-029); `custom.js` is not in the Home bundle until someone confirms the site still runs it; the shared core.
**Backups:** none made (not asked for); no Webflow change.
**Needs Michael:** answer D-023 (switch each script as it is ported, or all at launch prep); run `npm install` once and `npm run build` to check it works on the Mac; commit.
**Next useful action:** split the big Home and Site head/footer blocks into `src/` files (R-029), then build the shared core with the tier script (R-102).
— Claude

## 5 November 2026 — Claude (night shift) — Burger menu phone and email: right edge, icons, lighter weight (R-105, brief #343)
**Michael's note:** "On desktop they should be right aligned, have their icons and be a lighter font-weight".
**Changed (Webflow, site madewithpixels, staging only):** inline script "MenuContactText" registered as 1.0.2 then 1.0.3 and applied to the site header (applied list read back: FaultyTerminal 1.12.2 footer, MenuContactText 1.0.3 header). 1.0.3: icons shown again in off-white; label weight 300 (was 700); each button aligned to the right edge (they carried their own centring, so the phone stopped 74px short of the email); text right-aligned. Published to the staging subdomain only (twice). Repo copy: `menu-contact-text.js`. No class made or edited (D-006).
**Checked how (verified live, staging, Chrome on the Mac Studio, 2044px viewport):** menu open: both buttons end at 1786px, label weight 300, icons 30px wide in rgb(230,230,230); zoomed screenshot shows number and email right-aligned with their icons. **Not checked:** Safari, tablet and phone widths (inferred: "desktop" only), the slide-in frame by frame.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's (R-105's earlier acceptance covered the first version).
**Needs Michael:** try it (steps under R-105).
— Claude (night shift)


## 5 November 2026 — Claude (night shift) — Project arrows at the screen edges on phones (R-113, brief #352)
**Changed (Webflow, site madewithpixels, published to staging only):** class `IWA Nav` (`.iwa-nav`), phone breakpoint: removed `transform: translate(0px, 0px)` (the only phone override; base styles untouched, read back). No new class, page, CMS, component or code change.
**Why it was wrong:** a transform on a parent makes `position: fixed` children measure from the parent, so on phones the arrows sat 19px in from the edge, tied to the content column.
**Checked how (verified live, staging, Chrome on the Mac Studio):** the window would not shrink, so I loaded /portfolio/futura in frames of 390, 700 and 1440px: previous arrow at 0 to 56px, next flush with the right edge, both centred at half the viewport height; computed transform none. **Not checked:** a real phone, Safari, other project pages (same template), 767 to 991px (the rule never applied there).
**Not in the snapshot:** interactions are not exported; if an interaction relied on that transform I can't see it. Snapshot files not refreshed (style export not run). No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it (steps under R-113).
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Project arrows: gentler corners (R-112, brief #351)
**Changed (R-112), in Webflow, site madewithpixels, published to staging only:** component "Portfolio Nav", the style code embed (the second embed, after the script): corner radius on the previous/next arrows changed from 1.5rem (24px, about 43% of the 56px button) to 25%, the same ratio as `.menu-button.back` (25% in the Designer). Only the two radius lines and a comment changed; read back and the echo matched. Copy updated in `project-nav-arrows.css`. No class, page, CMS, variable or site-code change.
**Checked how:** published staging, Chrome on the Mac Studio, /portfolio/futura, window 2044px: both arrows 56 x 56, computed radius `0 25% 25% 0` (previous) and `25% 0 0 25%` (next), same on the inner wrappers; zoom screenshot showed the softer corner. Phone width not checked: the window would not resize (width stayed 2044). The embed has no media query, but older phone-corner rules exist (see 1 November entry), so a phone look is still to verify.
**Still open:** moving the corner styles into the Designer. The previous and next arrows share one class, so telling the sides apart needs a combo class (D-006: not through the MCP, and no new class without Michael's approval). Asked in boss.
**Snapshots:** not refreshed; the Webflow snapshot export has no component embed code, and no class changed. Interactions and animations are not in snapshots, so I can't say they are unchanged.
**Needs Michael:** the question in boss; a look at the arrows on staging, including phone width.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Five new tasks written up (R-112 to R-116, brief #350)
**Changed:** roadmap items only. R-112 rounded corners on the project-page left/right buttons (#43612375); R-113 those buttons centred at the screen edges on phones (#43612376); R-114 separators full width at tablet and below (#43612377); R-115 stronger estimator step titles on phones (#43612379); R-116 the burger-menu fault on the Estimate page (#43612380). No Webflow, site or task changes.
**Checked how:** read back the roadmap table and items.
**Still open:** R-115 looks like a duplicate of R-109 (task #43612368), which already has Michael's pick (bolder and bigger). Task #43612380's title is cut off in the list, so what the Home page shows is unknown. The other task numbers in the inbox's "no roadmap item" list are headings or already covered (R-110, R-111 etc. exist; #43612130, 133, 126, 111, 304 are the phase headings).
**Needs Michael:** say which of R-109 / R-115 to keep, and finish the sentence in task #43612380.
**Roadmap items noted for Michael to decide** (their tasks were deleted from his list): R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043, R-047, R-049, R-059. Not dropped.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — No top Next button on phones (R-107, brief #332)
**Michael's task:** "remove the top 'Next' button from the estimator layout @mobile". Read as the extra Next button beside the question title, hidden at phone width (up to 767px) only (inferred — confirm). R-107 already existed from brief #311.
**Changed (Webflow, site madewithpixels, staging only):** new inline script "EstimateNoTopNext" 1.0.0 registered and added to the Estimate page footer (list read back: the four earlier scripts plus this one; page footer code unchanged). Published to the staging subdomain only. Repo copy: `estimate-no-top-next.js`. The tool's own code (separate repo) not touched.
**Checked how (verified live, staging, Chrome on the Mac Studio):** the window would not shrink, so I loaded the page in 390px and 1000px frames. At 390px the top Next computes as hidden and the bottom Next shows; picking an option and pressing the bottom Next moved to question 2. At 1000px the top Next still shows. **Not checked:** a real phone, Safari, the 480 to 767px range by eye, later steps and the results screens.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it (steps under R-107). **Next useful action:** fold the R-107 to R-111 scripts into the tool.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Gap between Back and Next in the estimator (R-108, brief #331)
**Michael's task:** "Pus some space between the back and next buttons in the estimator". R-108 already existed from brief #311.
**Changed (Webflow, site madewithpixels, staging only):** new inline script "EstimateNavGap" 1.0.0 registered and added to the Estimate page footer (list read back: EstimateMenuAnchors, EstimateNoBackOnLastStep, EstimateLastStepCentred, EstimateNavGap; page footer code unchanged). It sets a 24px gap on the button row, 16px up to 479px wide. Published to the staging subdomain only. Repo copy: `estimate-nav-gap.js`. The tool's own code (separate repo) not touched.
**Before:** the buttons touched (Back ended at 303px, Next began at 303px, 606px-wide window).
**Checked how (verified live, staging, Chrome on the Mac Studio):** the window would not shrink, so I loaded the page in 390px and 1000px frames: computed gap 16px and 24px, buttons visibly apart (Back 33 to 187, Next 203 to 357 at 390px). **Not checked:** a real phone, Safari, steps beyond the first, by eye.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it (steps under R-108). **Next useful action:** fold R-108 to R-111 scripts into the tool.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Stronger step titles: looked, options asked (R-109, brief #330)
**Michael's task:** "Stronger Step titles for the estimator @mobile". R-109 already existed from brief #311.
**Changed:** nothing in Webflow. ROADMAP R-109 gets what I found. Rewrote need 474 (R-110 check) in plain words.
**Looked at how (staging, Chrome on the Mac Studio, read only):** step titles are 24px, weight 200, light grey, so lighter than the 18px, weight 700 option labels under them. Which text Michael means by "step titles" is inferred (the questions).
**Why no change:** D-007 says offer visual options first. The tool's own code is in another repo and loads from jsDelivr, so the change would be a phone-only rule in an inline script like R-110's (no class, D-006). Options asked in boss.
**Not in the snapshot / backups:** nothing changed; none made (not asked for).
**State:** planned. Evidence: none. Acceptance: Michael's.
**Needs Michael:** pick a look (question in boss). **Next useful action:** apply his pick as a phone-only script on the Estimate page footer, check at 390px, publish to staging.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Last estimator step centred on phones (R-110, brief #329)
**Michael's task:** "Centralised headings a paras in the final 'editable content sections' estimator step box @mobile". Read as the sixth step, with its question, group headings and note paragraph centred up to 767px wide (inferred — confirm). R-110 already existed from brief #311.
**Changed (Webflow, site madewithpixels, staging only):** new inline script "EstimateLastStepCentred" 1.0.0 registered and added to the Estimate page footer (list read back: EstimateMenuAnchors, EstimateNoBackOnLastStep, EstimateLastStepCentred; page footer code unchanged). Published to the staging subdomain only. Repo copy: `estimate-last-step-centred.js`. The tool's own code (separate repo) not touched.
**Checked how (verified live, staging, Chrome on the Mac Studio):** the browser window would not shrink, so I loaded the page in a 390px-wide frame and clicked to step 6: question, both group headings and the paragraph computed as centred; Back hidden there too. In a 1000px frame they stay left-aligned. **Not checked:** a real phone, Safari, the 480 to 767px range by eye, the results screens.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. No backups made (not asked for).
**Also:** need 473 (R-111 check) rewritten in plain words.
**State:** built. Evidence: verified (live, frame at phone width). Acceptance: Michael's.
**Needs Michael:** try it (steps under R-110). **Next useful action:** fold this and R-111's script into the tool.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — No Back button on the estimator's last step (R-111, brief #328)
**Michael's task:** "Remove the back button from the final 'editable content sections' estimator step". Read as the sixth and last question, "What would you like the website to include?", which holds the "Editable content sections" option (inferred — confirm).
**Changed (Webflow, site madewithpixels, staging only):** new inline script "EstimateNoBackOnLastStep" 1.0.0 registered and applied to the Estimate page footer (existing script list and footer code read back unchanged). It hides Back while the last step shows. Repo copy: `estimate-no-back-last.js`. Published to the staging subdomain only. The tool's own code (separate repo, loads from jsDelivr) not touched.
**Checked how (verified live, staging, Chrome on the Mac Studio, desktop-size window):** clicked through all six steps; Back visible on steps 1 to 5, hidden on step 6. **Not checked:** phone width by eye (the rule is not width-dependent), Safari, the results screens after step 6, going back to step 5 by other means.
**Not in the snapshot:** inline scripts are not in the export; no snapshot file changed. No backups made (not asked for).
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it (steps under R-111), then check and back up. **Next useful action:** later build this into the tool and remove the script.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Five estimator tasks written up in the roadmap (R-107 to R-111, brief #311)
**Changed:** ROADMAP.md only. Added R-107 (top Next button, @mobile), R-108 (space between Back and Next), R-109 (stronger step titles, @mobile), R-110 (centred headings and paragraphs on the final step, @mobile), R-111 (no Back button on the final step), each with a done-when, guesses marked "(inferred — confirm)" and its **Task:** line; placed in Phase 4. R-102 now carries task 43612361. R-103 to R-106 already existed for tasks 43612362 to 43612365. No work done, Webflow and tasks untouched.
**Not given items (headings):** "MWP landing pages", "Launch MWP social campaign", "Launch prep", "Finish MWP site", "Responsive layouts" are headings already covered by the phases and goal (see the note at the top of the roadmap).
**Tasks Michael deleted, for him to decide (not dropped):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043, R-047, R-049 and R-059.
**Reordering:** the moves from his list (R-038 and R-076 before R-075, R-082 before R-032, R-094 and R-034 before R-085) put nothing ahead of work it depends on that I could see.
**Checked how:** read back the roadmap; nothing run.
**State:** planned (R-107 to R-111). Acceptance: Michael's.
**Needs Michael:** the R-106 check (question open). **Next useful action:** briefs #328 to #332 can now do R-111, R-110, R-109, R-108, R-107.
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Estimate menu links now go to the home page sections (R-106, brief #315)
**Michael's task:** "Wire up the primary navigation anchor links on the estimate page". Read as: About, Pricing, Work, Testimonials and Contact in the burger menu on /estimate should open those sections on the home page (inferred — confirm); this is R-078's Option 2.
**Changed (Webflow, site madewithpixels, staging only):**
1. New inline script "EstimateMenuAnchors" 1.0.0 registered and applied to the Estimate page footer (the page had no script list; its footer code was read back unchanged). It points the five dead `#` links at `/#about`, `/#pricing`, `/#portfolio`, `/#testimonials`, `/#contact` and makes the click go straight there. Home and the Instant Estimate button are untouched. Repo copy: `estimate-menu-anchors.js`.
2. Why code: the links live in the shared SB Header component, which has no link settings on the /estimate instance; editing it in the Designer would also change the home page's menu. No class, no component edited (D-006).
3. Published to the staging subdomain only.
**Checked how (verified live, staging, Chrome on the Mac Studio, 2044px viewport):** the menu's links read `/`, `/#about`, `/#pricing`, `/#portfolio`, `/#testimonials`, `/#contact`; pressing Pricing opened `/#pricing` on the home page. **Found, not caused by this change:** the home page loaded at `/#pricing` (also by typing the address, without my script) shows only the dark background for 20 seconds with the scroll bar part-way down, so the landing looks empty. Not investigated (page JavaScript was refused in Chrome tonight). **Not checked:** the other four links one by one, phone and tablet widths, Safari, the menu-close animation.
**Backups:** "boss · brief #315 · before" and "boss · brief #315 · after", both made on the Webflow dashboard Backups page (the Designer address redirected to the dashboard). Rollback: restore "before", or clear the Estimate page's script list.
**Not in the snapshot:** inline scripts and interactions are not in the export; no snapshot file changed.
**Recorded verdicts:** Accepted by Michael in boss on 5 November 2026: R-103, R-104 and R-101 (R-101 checked: "Looked at brief #308's result."; the others not stated).
**Tasks Michael deleted, for him to decide (not dropped):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043, R-047, R-049 and R-059.
**State:** built. Evidence: verified (live), partly. Acceptance: Michael's.
**Needs Michael:** try the menu on /estimate (steps under R-106) and say what the home page shows on arrival; then back up.
**Next useful action:** look into why the home page is blank when opened with a `#section` address (near R-102).
— Claude (night shift)

## 5 November 2026 — Claude (night shift) — Phone and email shown as open text in the burger menu (R-105, brief #314)
**Michael's task:** "Telephone and email buttons in the open burger menu". Your note: "They should be open so that they can be copy/pasted. They can be removed from their buttons (animated if poss) aligned right and var(off-white) in colour". Read as: only while the menu is open, the two coral pills become plain text (inferred — confirm); the closed pills stay.
**Changed (Webflow, site madewithpixels, staging only):**
1. New inline script "MenuContactText" 1.0.1 registered and applied to the site header (all pages; other scripts untouched, read back). Its CSS applies only when the header has `data-state=open`: the wrapper moves to the right of the header row, stacked, the pills lose their background and icons, the full text shows in `var(--offwhite)` (the variable is `--offwhite`, not `--off-white`), and each line slides in from the right (0.45s, email 0.08s later; off for reduced motion). Version 1.0.0 had the wrong variable name and was replaced the same session.
2. Published to the staging subdomain only (twice).
Repo copy: `menu-contact-text.js`. No class created or edited (D-006); the site head freeform code was read and not changed.
**Checked how (verified live, staging, Chrome on the Mac Studio, 2044px viewport):** open: label colour rgb(230,230,230), selectable, right-aligned at the header's right; screenshot shows number and email as plain text top right; closed: coral pills back. **Not checked:** Safari, a real phone or tablet widths, the slide-in frame by frame, dragging to select text on a link.
**Backups:** "boss · brief #314 · before" (made earlier); after backup recorded in boss.
**Not in the snapshot:** inline scripts, interactions and animations are not in the export; no snapshot file changed.
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it on staging (steps under R-105), then back up. Acceptance is yours.

## 5 November 2026 — Claude (night shift) — Contents device smaller, fainter, grows on hover (R-104, brief #313)
**Michael's task:** "Contents device should be much smaller, slightly more transparent and grow/become opaque on hover". Read as: about 60% of the old size at rest and a little see-through; full size and fully opaque on hover or keyboard focus (inferred — confirm).
**Changed (Webflow, site madewithpixels, staging only):**
1. Home page head custom code, the contents device block only (read first, written back whole, echo checked): the device is drawn at 60% scale from its right-hand edge and goes to 100% on hover or focus (0.3s); at rest the main dashes are 65% strength, the About part dashes 40% and the rail 40%, all 100% on hover. Opacity is on each dash, not the whole device, because opacity on the parent would stop the dashes' backdrop filter (what keeps them readable on every background). The rail placement script now measures in unscaled pixels, so the rail still lines up.
2. Published to the staging subdomain only.
Repo copies: `contents-device.html` (now also holds the small rail override that was already live in Webflow but missing from the repo) and `snapshots/custom-code.json` (Home head).
**Checked how (verified live, staging, Chrome on the Mac Studio, 2044px viewport):** at rest the device measures 31 x 168px (was 126 x 280 open), transform scale 0.6, dash opacity 0.65, rail at 65px / 87px; zoomed screenshot shows small faint dashes. Mouse over it: scale 1, opacity 1, all ten names showing, rail aligned. Mouse away: back to small. **Not checked:** Safari, keyboard focus, clicking an entry after the change, phone and tablet (hidden below 992px), whether the smaller resting hover area feels too fiddly.
**Backups:** "boss · brief #313 · before" and "boss · brief #313 · after", both made on the Webflow dashboard Backups page (the Designer tab of the Webflow tools was not reachable from my own tab: the Designer address redirected to the dashboard). Rollback: restore "before", or set the scale back to 1 and remove the resting-opacity rules.
**Not in the snapshot:** interactions and animations are not captured by the export; the only snapshot file that changed is the custom-code file.
**Numbering:** I took R-104 for this item; brief #311 may also add items, so renumber one if they clash.
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it on staging (steps under R-104), then back up. Acceptance is yours.

## 5 November 2026 — Claude (night shift) — Project arrows no longer move in the page transition (R-103, brief #312)
**Michael's task:** "Remove the left and right nav buttons from the project page transitions - they should be stable". Read as: the two coral arrow tabs on the screen edges should not slide off and on with the project content (inferred — confirm). The title, copy and screenshots still slide (R-083).
**Changed (Webflow, site madewithpixels, staging only):**
1. Site footer custom code: in the "Project page transition" block, `TARGETS` no longer lists `.project-nav_arrow`, and the top comment says so. Everything else in the footer is as it was (read first, written back, echo checked).
2. Site head custom code: the "hidden until the footer script slides it in" rule no longer lists `.project-nav_arrow`, with a one-line note in its comment. Everything else in the head is as it was (read first, written back, echo checked).
3. Published to the staging subdomain only.
Repo copies: `page-transition.js` and `snapshots/custom-code.json` (site head and footer).
**Checked how (verified live, staging, Chrome on the Mac Studio, 2044px wide):** Futura to the next project by clicking the right arrow, sampling the arrows every 30ms for 692ms: one single state throughout (left arrow at x 0, right arrow at x 1988, opacity 1, no animation on either) while the page had 4 other animations running; the page still moved on to the next project. The published code contains the R-103 comment. **Not checked:** the arrival frames on the new project (the head rule no longer hides the arrows; not sampled frame by frame), the left arrow press, phone and tablet, Safari.
**Backups:** "boss · brief #312 · before" and "boss · brief #312 · after", both made in the Designer. Rollback: restore "before", or put `.project-nav_arrow` back into the two lists.
**Not in the snapshot:** interactions and animations are not captured by the export. The snapshot's custom-code file is the only snapshot file that changed.
**Numbering:** I took R-103 for this item; if brief #311 also created an R-103, renumber one of them.
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** try it on staging (steps under R-103), then back up. Acceptance is yours.

## 5 November 2026 — Claude (night shift) — Tricolour arrow on the Pricing CTA phone button (R-101, brief #308)
**Found:** the new estimate button in the Home page Pricing CTA ("Instant Quote BTN, Mobile, About CTA") already had the arrow built exactly like the Instant Advice Button's (Gradient Arrow plus the Raspberry, Coral and Teal strips), but its arrow wrapper was switched off (element visibility off). Switching it on alone worked on a phone but broke the layout: the button text node (`#w-node-8c828fff-…-5e4b`) is set to span both grid columns, so the arrow dropped to a second row at 160px. The button is also visible on desktop (it is hidden only at tablet), so the arrow would have appeared there too.
**Changed (Webflow, site madewithpixels, staging only):**
1. Home page, element "Grad Arrow Wrapper" inside that button: visibility switched on (read back).
2. New inline script "PricingCtaMobileArrow" 1.0.0 registered and applied to the Home page header (other scripts untouched, read back in the list). It adds two CSS rules: arrow wrapper `display:none` from 479px up (desktop as before; tablet already hid the whole button), and below 479px the text node's `grid-area:auto` so text and arrow share the row. Copy in `pricing-cta-mobile-arrow.js` (R-029). No new class, no grid style through the MCP (D-006). A Designer-only route would be a new combo class (hide the arrow above phone) plus the text node's column span set to 1 at the phone breakpoint; I chose code because the class needs your approval (D-006). Say if you would rather have that.
3. Published to the staging subdomain only, twice (after step 1, then after step 2).
**Checked how (verified live, staging, Chrome on the Mac Studio; the window would not resize, so same-site frames):** 390px: button 324×89, arrow 48×48, strips rgb(217,70,108), rgb(239,137,101), rgb(55,144,127) (raspberry, coral, teal), screenshot looks right; 800px: button hidden as before; 1400px: button 258×62, arrow hidden, the same size as before. **Not checked:** the arrow on hover or tap, Safari, a real phone, the 479 to 990px range other than 800, and the button's right padding (the About CTA combo gives the inner box 2rem, so the arrow sits a little in from the edge: a choice for you).
**Backups:** "boss · brief #308 · before" and "boss · brief #308 · after", both made in the Designer. Rollback: restore "before", or turn the wrapper's visibility off and remove the script from the Home page.
**Not in the snapshot:** the snapshot export does not include this part of the Home page tree, so `snapshots/` is unchanged; interactions are not captured either.
**State:** built. Evidence: verified (live). Acceptance: Michael's.
**Needs Michael:** look at the Home page on your phone, scroll to "Wondering about the cost of your site?", and say if the arrow looks right; then back up. Acceptance is yours.

## 4 November 2026 — Claude — Safari stutter in the hero heart: fixed on staging (R-094 redraw, faulty-terminal 1.12.2, start after page load)
**Michael, in chat:** the faulty-terminal heart animation stuttered in Safari on a fresh load (never on Play or Re-trigger in the debug panel), at the start of the resolve and the degauss, and it *"fired perfectly in Safari before yesterday"*. He had already removed the contents rail (no change); Codex had ruled out SmashBurger (navbar JS off, stutter stayed).
**Found by backup bisect (Michael restored, published to staging, tested in Safari):** "boss · brief #272 · before" = no stutter; "boss · brief #272 · after" = stutter. Brief #272 changed one thing: the Home head redraw (R-094, 3 November) drew every scroll animation at its end first. That redraw also runs after every re-measure, including Webflow's at page setup, so on a fresh load every not-yet-reached animation on the page (hero blur, testimonial wall filters, pricing, …) was drawn to its end and back while the heart played.
**Changed:** Webflow, Home page, head custom code, one line in `playInOrder`: the end-first draw now only runs for animations part-way through (`if (at > 0 && at < total)`), with a comment. Everything else byte-identical: fingerprinted the published head before (38,474 characters, SHA-256 a97aebf8…) and after; the after, with that one line reverted, has the same hash. Michael restored "before Safari test" first, so this sits on today's state. Published to staging only. State: built. Evidence: verified (live, Chrome) for R-094; Safari pending.
**Checked how:** Chrome on the Mac Studio (2044px wide): menu jumps Contact, Pricing, Work and Home → Testimonials each leave 1 of 11 quotes visible (R-094 still fixed). Not checked: Safari (Michael), a reload part-way down into the testimonial wall, Firefox, phone.
**Then (Michael, after the redraw fix):** *"stutter is back - but it's not as bad"*, then *"now it only stutters once at the very beginning of the resolve phase"*. At the top of the page no scroll animation is part-way through (0 of 14 measured), so the redraw now behaves exactly as before #272; the remaining hitch is the library's own resize to full scale at the resolve start. Michael: *"Yes we should release the latest FT version"*.
**faulty-terminal v1.12.2 released to staging:** branch `fix/safari-first-run-stutter`, commit `7c99a93` (pushed; PR not opened, `main` untouched). Full-scale hold taken when the timeline starts (field still invisible) and released after the ripple; first-play offscreen warm-up of the logo and degauss shader paths, logo pixel styles read then; no reallocation at the same size; old render targets freed (they leaked); 2ms slack on the frame cap. Site script "FaultyTerminal" registered as version 1.12.2 (jsDelivr commit URL, SRI sha384-DFo7Ohn7…, checked byte-for-byte against the CDN) and applied in place of 1.12.1-2, same footer location and attribute. Published to staging only.
**Checked how (Chrome, Mac Studio):** the page loads 1.12.2 with integrity; the first run completes, heart visible, flare filters cleared; a replay recorded frame by frame: canvas at full scale (2036 wide) from the first frame, no resize at the resolve start or hand-off, one resize down at 2.7s after the ripple, no frame over 25ms. Safari: Michael to test.
**Rollback:** re-apply site script version 1.12.1-2 (still registered), or the "before Safari test" backup.
**Then (Michael):** *"the safari stutter is still there - but its a lot better"*; *"now the whole FT anim pauses during the stutter - so it actually looks intentional, I could live with it at worst case but it's worth a shot"*. Backup made by Michael ("before load tidy").
**Load tidy (Home head, two changes, both my code):** (1) the full re-measure the redraw script runs once Webflow has built its scroll animations now only runs when the page opens part-way down (`if (window.scrollY > 0) ST.refresh();`), which is what it was for; at the top it re-measured the whole page in the heart's resolve window. (2) The contents device is built 1s after the heart hands over (`faulty-terminal:logo-resolved`), 3s at most, instead of at DOMContentLoaded, because its first measure lays out the whole page. Verified as before: published head with these three edits reverted hashes identical to the head before (b7df1f8d…). Fresh load in Chrome: the contents device appears after the heart (absent at 0.8s, present at 4.3s with 10 entries, Home current). Published to staging only. Safari: Michael to test. Not checked: a reload part-way down (the re-measure should still run there).
**Then (Michael):** *"safari stutter still there unfortunatgely"*. So I added a **probe** (temporary, ?probe only): registered inline page script "SafariHitchProbe" 1.0.0 on the Home page header; it lists slow frames for 7s (page-code busy time, heart timeline position) plus load, hand-off and ScrollTrigger.refresh events. Michael's Safari runs showed it plainly: a ~0.55s main-thread block as the page becomes ready (Webflow building its scroll interactions) on every load; when the heart had started **before** page load (it starts on the terminal's first paint, which varies with caching) the block froze it, usually at the resolve; when it started after load, smooth.
**Fix (Michael chose option 1, every browser, with a switch):** FTLogoResolveFooter 1.12.3 (faulty-terminal repo, branch `fix/safari-first-run-stutter`, commit `e50b32a`, `webflow/home-logo-resolve-footer.js`; served by jsDelivr at that commit with SRI, checked byte for byte; registered and applied on the Home footer in place of 1.12.2): the heart starts after the page's load event (capped 2.5s). `WAIT_FOR_LOAD = 'all' | 'safari' | 'off'` at the top. Michael on Safari: *"the load wait is barely noticable"*; Chrome *"imperceptible"*; Safari *"looks smooth"*.
**Last tidy:** the page-load re-measure now needs `scrollY > innerHeight * 0.5` (Safari reported the top as a fraction of a pixel down, so it still fired, a 27ms frame just before the resolve). Verified as before (published head with the line reverted = previous hash dcb8f51c…). Published to staging only.
**State:** built. Evidence: verified (live) in Chrome; Safari smooth per Michael (22:11, 4 November 2026). Acceptance: Michael's.
**Probe, made reusable (Michael: "worth adding as a repo served via jsdeliver?", then "only load when ?probe is appended? Just thinking of PSI"):** new repo `madewithpixels/frame-probe` (Michael created it), v1.0.0 built and pushed by Claude (headless test passes; Michael edited the README and published release `1.0.0`). On this site: the temporary "SafariHitchProbe" page script is removed from Home (still registered, unused), and a 342-character inline loader is appended to the **site head** custom code, so `?probe` works on every page and nothing is downloaded without it. Verified on staging: site head before the loader byte-identical to before (hash dbce1e3e…); `/estimate?probe=3000` shows the box (v1.0.0); `/estimate` makes no frame-probe request. Published to staging only.
**Still open:** the faulty-terminal branch is pushed but not merged into `main` (site loads by commit, so nothing depends on it).
**Backups:** "before Safari test" (Michael) is the restore point for this change.
**Needs Michael:** reload Home in Safari a few times and watch the heart; then back up. Acceptance is his.

## 4 November 2026 — Claude — Estimate tool v3.1.0 on staging: off-the-shelf explanation for build-heavy features (R-050)
**Michael, in chat (4 November 2026, 20:01):** after trying a booking system on his voice-focus site, where the estimate landed firmly in the middle of the real budget: *"maybe there's some explanation around the lower cost of third party integrations"*. Blog, services, portfolio, downloads, testimonials and profiles are "covered by Webflow, price is good"; booking, ecommerce, advanced forms, CRM, AI and bespoke need *"a line about the estimate covering a full build, but that there might be off-the-shelf solutions that can bring the cost down considerably"*. He agreed options 1 and 2 together ("agreed").
**Changed:**
- **Tool code (release `3.1.0`):** "Your functionality" gets a second paragraph when any of advanced forms, booking, CRM, ecommerce, AI or bespoke is picked: "The estimate for [names] allows for a full custom build. Off-the-shelf tools can often cover this for much less, and we'd happily talk through whether that suits you." The Webflow group and the social media campaign don't trigger it. No price changes. Tests pass, including a blog-only case with no note.
- **Webflow, Estimate page:** two notes under the step 6 group headings, reusing the existing "IWA Opt Help" style (no new class): "All built into Webflow, so these add very little to the price." and "These ranges allow for a full custom build. Off-the-shelf tools can often do the job for far less, so ask us before assuming you need one built." Footer now loads `@3.1.0` (read back). The wording is my draft; Michael may rewrite it.
**Published:** whole site, to the staging subdomain only, about 20:20 on 4 November 2026, at Michael's request in chat.
**Checked how (verified live, staging):** Chrome on the Mac Studio, desktop width (1467px). Page loads `@3.1.0`; both notes are present; scripted walk (new site, small, logo, content exists, some imagery, blog, booking and CRM) gave £1,750–£5,000 and the note naming only "a booking system and CRM or email integration". **Not looked at:** how the two step 6 notes look on screen (the reused style is a guess), mobile, Safari, the "Book a free chat" link.
**Still open:** the note above the second group also sits over "Social media campaign" (a priced feature, not a build); the improvements wording choice; the earlier v3.0.1 open items.
**Then (Michael, 20:16):** *"'All built into Webflow, so these add very little to the price.' I think we should remove that entirely"*, and asked me to refine his wording for the other. Done: the Webflow-group note is removed; the second now reads "These prices allow for a full custom build, but off-the-shelf tools exist for many of these features and could cut the cost dramatically." Published to staging only. The result-screen paragraph still has the earlier wording (bringing it in line would be release 3.1.1, not done).
**Needs Michael:** look at step 6 on staging, then back up the site. Acceptance is his.
**Handoff:** repo `main` holds v3.1.0 (tag `3.1.0`). Don't re-create published tags (jsDelivr caches them). Webflow footer is the only place the version is pinned.

## 4 November 2026 — Claude — Estimate tool v3.0.1 on staging: new questions, prices and five-block result (R-050)
**Changed:**
- **Tool code (repo `madewithpixels/MWP-Instant-Website-Estimate`, release `3.0.1`, same code as `3.0.0`):** Michael's v3 spec. Step 1 has four answers ("Help building integrated business tools" is a route to a call, no price). Size small 1–5 pages £500–£1,500, medium 5–15 £1,000–£3,000, large 15–30+ £3,000–£5,000. Brand: logo and guidelines £0, logo £0, need help £150–£300. Content by size (refining small £150–£350, medium £350–£500, large £500–£1,000; writing small £350–£700, medium £500–£1,000, large £750–£1,500). Images: little or none £250–£500; "phone photos" and "not sure" gone. Social media campaign is a step 6 feature at £500–£1,000. Result screen: one summary paragraph, five "Your X" blocks, Michael's closing paragraph; badge, lead line, "what's shaping" paragraph and the per-answer advice lines are gone; tips and rating stay. Tests pass.
- **Webflow, Estimate page** (`6a36e521f139279efd8a6a96`): options relabelled and repriced in their attributes; removed `unsure`, `single`, `logo-assets`, `most`, `phone`, `assets-notsure`; added the `social` feature (copied the CRM option's classes, no new class); removed the badge, lead line and empty advice box; added the closing paragraph using the existing "IWA Result Sub" style; footer code now loads `@3.0.1` (read back, echo checked).
- **No new classes, styles or interactions.** The new "Your website" block's teal border comes from the tool's own CSS.
**Release note:** the first `3.0.0` release was made from the wrong pull request (the older branch), then deleted and re-made; jsDelivr kept serving v2.0.0 for `@3.0.0`, so the release was redone as `3.0.1`. Never move or re-create a published tag.
**Published:** whole site, to the staging subdomain only, at about 19:55 on 4 November 2026, at Michael's request in chat ("go ahead - yes").
**Checked how (verified live, staging):** Chrome on the Mac Studio, desktop width (1467px). The page loads `@3.0.1`; 31 answers including `social`; no badge or advice box; scripted click-through of the worked example (new site, small, logo, content exists, some imagery, blog and booking) gave £1,250–£4,000, `content-led`, the new summary text, five blocks (website, brand, content, images, functionality), four tips, closing paragraph present. Screenshot of the result screen looked right. Not checked: mobile width, Safari, the email send step, the not-sure and other answer combinations, the "Book a free chat" link.
**Still open:** "Improvements to an existing website" wording for non-Webflow sites (options on the mock-up canvas; the tool has an empty `improvementNote` hook); the "wider-support" help line and the size help lines are my light edits, so Michael may want his own; the "Our advice" sub-heading; the email placeholder; mock-up canvas still shows five step 1 answers; visual finishing items from the v2 entry.
**Needs Michael:** try it on staging, then back up the site. Acceptance is his.
**Next useful action:** Michael's feedback from staging.
**Handoff:** repo `main` holds v3.0.1 (tag `3.0.1`); v3.0.0 branch `v3-new-questions-and-assessment` is merged. Not committed here: this STATUS entry and the earlier v2 one (Michael commits).

## 4 November 2026 — Claude — Estimate tool v2.0.0 on staging: new wording, advice lines, price moved (R-050, R-051)
**Changed:**
- **Tool code (repo `madewithpixels/MWP-Instant-Website-Estimate`, tag `v2.0.0`):** approved wording (R-051), the per-answer advice lines, "Book a free chat", the "Your estimate so far" side panel, and the two reworded tips. Tests pass. Four drafted result lines (content-led, brand-led, asset-led, "more involved") are in it as placeholders: **Michael will write his own** (he said mine "feel wrong").
- **Webflow, Estimate page** (page `6a36e521f139279efd8a6a96`): the eight inline embeds are replaced by two lines in the page's Before `</body>` code that load the tool from jsDelivr (`mwp-instant-website-estimate@2.0.0`, lowercase name, no `v`; the capitalised name failed with a cached "Failed to fetch version info"). Added an empty, unclassed advice box (`data-mwp="advice"` with `advice-list`) after the "shaping" paragraph. Text changes: heading "Here's what we'd suggest", sub-heading "Our advice", tips sub-heading "How to keep cost and time down", "Email me these results", "Was this helpful?" (both copies), "Book a free chat", email send button "Send my results". Price removed from the left card; the right panel keeps "Estimated investment" and its note now reads "A guide, not a quote. Chat to us for 15 minutes and we'll turn it into a fixed price." ("15 minutes" confirmed by Michael in chat, 4 November 2026.)
- **No classes, styles or interactions changed.** Old embeds are copied in the session scratchpad only; Webflow backups are the real rollback.
**Published:** whole site, to the staging subdomain only (not the custom domain), at about 16:35 on 4 November 2026, at Michael's request in chat ("Let's get it on staging"). A site publish also carries any other unpublished changes.
**Checked how (verified live, staging):** Chrome on the Mac Studio, desktop width, scripted click-through of all six questions: each answer toggles once (no double-binding), result screen shows the new wording, six advice lines, no price in the left card, the right panel shows the range and the new note. Not looked at: mobile width, Safari, the email send step, a visual check of every screen.
**Not done (need Michael's choice, styling or code):** finishing items 2, 3, 4 (button looks disabled, tips sub-heading faint, uneven line lengths) and 6, 9–12 (round buttons, mobile bar, page length) are visual changes, so options first (D-006, D-007). Item 7 ("—" on the empty bars; idea: "Included") needs a tool code change and a new release. Item 1: the email box has no placeholder (the Webflow tool wouldn't set one); the Send button now says "Send my results". The "—" and the left-card caveat note are untouched otherwise.
**Still open:** Michael writes the four lead lines; "Book a free chat" assumes the consultation is free (he said yes, 2 November 2026).
**Needs Michael:** try it on staging and back up the site. Acceptance is his.
**Next useful action:** Michael's feedback from staging; then options for the visual finishing items.
**Handoff:** the repo's branch `assessment-copy-and-advice-lines` (head `64d0b8e`) holds three feature commits plus one URL fix; the tag `v2.0.0` is on the release commit `1dfbe2c`. Michael has not merged the branch to main yet.

## 4 November 2026 — Claude — Contents device brought to Michael's exact spec (R-099)
**Changed:** Webflow, site madewithpixels, **Home page, head custom code** only. I read the block first, wrote it back whole with only the contents-device block changed, and checked it afterwards: the published HTML before and after is identical except for that block and Webflow's "Last Published" time. No classes, elements, interactions or other pages. Published to staging (madewithpixels-dev.webflow.io) only, as a full-site publish to the Webflow subdomain. Repo: `contents-device.html`, `snapshots/custom-code.json` (Home head), `ROADMAP.md`. State: built. Evidence: verified (live). Acceptance: pending.
**Michael, in the chat (the nightshift brief "Add a subtle and expanding 'contents' device"):** two screenshots, the first "a mess" after a couple of rounds in boss, the second what it should look like; then, after I misread the scale: *"All top level section horizontal lines should be 2px. All second level sub-section horizontal lines should be 1px. The vertical sub-section line should be 1px dotted and aligned to the right. The sub-section lines should be slightly greyed out compared to the top level section lines. The highlighted sub-section line should be raspberry, with its adjoining dot raspberry too."*
**What it is now (measured on the live page, 2044px viewport):**
1. Main lines: 2px tall, 12px wide, full white. The current main line, and About while one of its parts is current, is 28px wide.
2. About-part lines: 1px tall, 6px wide plus the rail's pixel (7px, as in his screenshot), at 60% so they read slightly greyed.
3. Rail: 1px wide, dotted (1px dot, 1px gap), its right edge on the same line as the main lines. It starts 8px above the first part's line and ends 8px below the last, as in his screenshot, so it hangs under About with a small gap rather than touching About's dash.
4. Current part: raspberry (#d9466c), 9px wide, reaching the rail, so the rail's dot beside it is raspberry too.
5. Kept as it was: readable on every background (each line shows what is behind it as black or white), rows 25% tighter, labels, hover panel and the jump behaviour. Hover turns the line under the pointer raspberry, as before.
**How:** the block's CSS was changed, and the script now places the dotted rail from the rows' real positions (one element behind the list). The rail is one element so its dots run evenly; the parts' lines stop one pixel short of it so the two never overlap (an overlap would turn black where the filters stack).
**My readings (inferred — confirm):** (a) his target's rail does not join About's dash, so I removed the join that brief #298 made; (b) the target's wider spacing between the part lines looked like the older, un-tightened layout, so I kept the 25% tighter rows.
**Checked how (verified live, staging):** Chrome on the Mac Studio, 2044px viewport, device pixel ratio 1. First tried by injecting the new CSS and script into the old page, then again on the published page after a fresh load. Measured by script (sizes, opacity, right edges all on one line, colour of the current line), and looked at in zoomed screenshots on the slate, over the light panel, over the project wall photos and over a raspberry shape; also the hover panel. No console errors. Safari and Firefox not checked. The 1px lines looked solid in every place I looked, but I could not magnify the screenshots past 1x, so a hairline flicker over a busy photo or a mid-grey background is not ruled out. Phone and tablet: hidden below 992px.
**Backups:** I did not make Webflow backups. The way back: the previous block is in git (commit 8fb6c6c, `contents-device.html`) and the earlier Home head is in the snapshot's history. The write was a full-site publish to staging, so any unpublished Designer change of Michael's also went to staging.
**Snapshot caveat:** only the contents block of the Home head changed in `snapshots/custom-code.json`; interactions are not in snapshots.
**Still open:** Michael looks at the About parts on staging and says if this is what he meant. Acceptance is his. Uncommitted in the repo (Michael commits).
**Needs Michael:** check on staging and back up (D-008).
**Next useful action:** if the spacing between the part lines should match his target (wider), say so and I will change just that.
— Claude

## 4 November 2026 — Claude (night shift) — Contents device: the About rail made solid and joined to About (R-099, brief #298)
**Changed:** Webflow, site madewithpixels, **Home page, head custom code** only: every other block kept exactly (read first, written back whole, echo checked); only the contents-device CSS changed. No classes, elements, interactions or other pages. Published to staging (madewithpixels-dev.webflow.io) only. Repo: `contents-device.html` (R-029), `snapshots/custom-code.json` (Home head). State: built. Evidence: verified (live). Acceptance: see below.
**Michael, in boss (brief #298):** a screenshot (Desktop, 4 November 2026, 13:45) with *"Make sense?"* and no other words. I read it as the closed device showing the About parts badly. **This is my reading (inferred — confirm).** What I saw in it: the rail was dotted, not solid; it began about a dash-height below About's dash and stopped short of the last part, so it did not join to About; the part dashes were dimmer than the main ones.
**Fixed:** (1) the rail is 2px, like the dashes, so it draws solid (a 1px line with a backdrop filter broke into dots); (2) it now runs from About's dash down to the last part's dash; (3) the part dashes are the same brightness as the main ones (opacity 0.6, was 0.5); inset 16px, was 14px. Nothing else changed: row heights, labels, hover and the jump behaviour are as in brief #295.
**Accepted by Michael in boss:** 4 November 2026 — R-099 (checked: not stated). Recorded as boss reported it. The brief above came in after, so this change is new and he has not seen it.
**Checked how (verified live, staging):** Chrome on the Mac Studio, 2044px viewport. Computed styles on the published page: rail 2px wide, top -9.75px, last rail bottom 6.9px, part dash opacity 0.6; screenshot zoom shows a solid rail from About's dash to the last part. The same rules were first tried by injecting them into the old page. Not checked: Safari and Firefox (`:has()` is supported in current versions); the open panel; other backgrounds; phone and tablet (hidden below 992px). If his screenshot meant something else, I have not seen it.
**Backups:** "boss · brief #298 · before" and "· after", both on the Webflow dashboard Backups page (fallback route: the Designer address redirected to the dashboard). Both seen in the list.
**Snapshot caveat:** only the Home head changed in `snapshots/custom-code.json`; interactions are not in snapshots.
**Still open:** Michael looks at the About parts on staging and says if this is what he meant. Acceptance of this change is his.
**Notes carried from boss's inbox:** the tasks without roadmap items are already covered (see the entry below); the deleted-task items (R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059) are still kept for him to decide; his reorders stand.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — New task written up (R-101, brief #297)
**Changed:** Added R-101, "in the pricing CTA section @mobile I've added a button for the estimate page - it's missing it's tricolour arrow. Add it" (Phase 3, after R-093), from Michael's task 43612359. Roadmap only: no Webflow, site or task changes. State: planned. Acceptance: pending.
**Already covered, no new item:** #43612357 is R-099 and #43612354 is R-097. The other inbox tasks (MWP landing pages, Launch MWP social campaign, Adjust Estimator, Launch prep, Finish MWP site, Responsive layouts) are group headings already covered by the goal and phases, as the roadmap preface says.
**Guesses in R-101 (marked "confirm"):** the section is the Home page Pricing CTA; the arrow is the coral, pink and teal one used on other buttons; phone width only.
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059 (and R-043, already accepted). His reorders (R-038 and R-076 before R-075; R-082 before R-032; R-094 and R-034 before R-085) are kept; I saw nothing they put ahead of work it depends on.
**Checked how:** read the roadmap and STATUS; no browser used.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Contents device: readable on every background, 25% tighter, About parts clearer (R-099, brief #295)
**Changed:** Webflow, site madewithpixels, **Home page, head custom code** only: every other block kept exactly (read first, written back whole, echo checked); the contents-device block replaced. No classes, elements, interactions or other pages. Published to staging (madewithpixels-dev.webflow.io) only. Repo: `contents-device.html` (R-029), `snapshots/custom-code.json` (Home head). State: built. Evidence: verified (live). Acceptance: pending.
**Michael, in boss (brief #295):** *"The contents markers need to be readable on every BG colour the site has, Will a mix blending mode be of use there? The lines are too spaced apart - it should be 25% tighter. The sub-sections of the about entry aren't immediately obvious as sub-sections - improve it"*
**1. Readability.** I tried `mix-blend-mode: difference` first (white dashes flip to dark on light backgrounds). It works on slate, offwhite, raspberry and coral, but on the site's teal (#37907f) the result has almost the same brightness as the background (contrast about 1.1 to 1), so the dashes would nearly vanish. So each dash now uses a backdrop filter (grayscale, invert, high contrast): it shows whatever is behind it as pure black or white, whichever contrasts. Seen white on slate and over the raspberry and teal pricing cards, black on the light grey. The open panel has its own dark backing, so its dashes are white there; the raspberry hover colour is kept. Not seen: over the coral card, the offwhite and darkgrey sections specifically, and a mid-grey photo (a background close to 50% grey is the one case where it will flicker between black and white).
**2. Tighter.** Row spacing cut so the whole stack is 180px tall, was 240px (exactly 25%): main rows 26px to 19.5px, About parts 21px to 15.8px. Measured live.
**3. About parts.** They are inset 14px from the main dashes and hang off a thin vertical rail, so they read as a bracket under About; smaller dashes and labels as before.
**Checked how (verified live, staging):** Chrome on the Mac Studio, viewport 1467 wide. Row heights measured by script (sum 180.1px); computed backdrop filter present on the published page; four `is-sub` rows; "We work with" marked current at 23500px; screenshots at Intro/About over the light panel, over the pricing cards and over slate; hover panel seen open on the page with the test styles before publishing (the same rules). No console errors. Not checked: Safari and Firefox (backdrop filters are supported in both, not seen); the open panel on the published copy; phone and tablet (hidden below 992px).
**Backups:** "boss · brief #295 · before" and "· after", both on the Webflow dashboard Backups page (fallback route: the Designer address redirected to the dashboard). Both seen in the list.
**Snapshot caveat:** only the contents block of the Home head was replaced in `snapshots/custom-code.json`; interactions are not in snapshots.
**Still open:** look at it on staging; whether a flat white dash with a shadow is preferred to the black/white flip. Acceptance is Michael's.
**Next useful action:** Michael tries it and says what to change.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Burger menu desktop fault: Michael chose to fix it in SmashBurger; brief written (R-097, brief #293)
**Changed:** docs only (this entry, R-097 set to blocked, R-096 recorded as accepted). Nothing changed in Webflow or the code; nothing published.
**Accepted by Michael in boss:** 4 November 2026 — R-096 (checked: Looked at brief #294's result). This closes the "look at Home on staging" request from the previous entry.
**Michael, in boss, 4 November 2026 (brief #293):** chose option C — *"Tempted to choose C. Can you give me a brief for the smash burger development thread that I can copy/paste to get the issue fixed immediately"*.
**Outputs:** a copy-and-paste brief for the SmashBurger thread, sent to Michael in boss (full text there). It asks for `Webflow-Navbar-Light` (v0.2.6, `onBreakpointChange`) to close the menu only when the breakpoint actually changes, not on every `resize`; it gives the cause, the steps, the numbers and a test.
**Checked how:** nothing new run; the facts come from the 4 November 2026 stress-test entry below (brief #269).
**Still open:** the fix, the new library version, and pointing the site at it (R-030). Until then the menu is unusable on desktop widths (1024 and up) on staging. Option A (stop the fake `resize` in the Home head ticker script) is still available and small if the wait is long.
**Needs Michael:** take the brief to the SmashBurger thread.
**Next useful action:** when SmashBurger has a fixed version, repoint the site and re-test at 1440, 1024, 768 and 390 on staging.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Hero strapline blur fixed on staging (R-096, R-087, brief #294)
**Changed (in Webflow, Home page):** the interaction "Hero Fade Out" (`i-7bbab732`), step "Brand Name Blur" only. It used to target the whole `--Can-blur` class, which hit both the logo wrapper and the strapline inside it. It now targets the logo wrapper element only (`ce1bc9e2-6596-7666-3e6f-6eb7e83a156e`). The strapline still blurs and fades with the wrapper, because it sits inside it. All other steps, timings and the trigger were sent back unchanged and read back identical. No class, style, element or custom code changed. Published to madewithpixels-dev.webflow.io only. State: built. Evidence: verified (live; Chrome on the Mac Studio, 1512px window only). Acceptance: pending.
**Michael's reasoning, confirmed:** two animations were driving one element. The step was one class-wide action, so the strapline got its own copy of the blur, which read a bad start value (5px) when drawn after its parent. Removing that second driver removes the stuck value. This is option A, done by retargeting rather than deleting, because the step is shared by class and there was no separate strapline step to delete.
**Checked how:** by script on published staging, strapline computed filter: first load `blur(0px)` (was `blur(5px)`); down to 2600px `blur(5px)`, opacity 0, then back to top `blur(0px)`, opacity 1; reload, scroll to 1500px after 1.5s, then top: `blur(0px)`; mid-scroll, jump to 9000px, jump to top: `blur(0.0874px)` 200ms after, `blur(0px)` settled. Wheel and keyboard input, a look by eye, and the 1024, 768 and 390 widths were not re-run.
**Backups:** "boss · brief #294 · before" and "boss · brief #294 · after", both made in the Designer.
**Snapshot:** no file under snapshots/ changed: the Webflow tools cannot snapshot interactions, so this change is in no snapshot. The before backup is the restore point. The write dropped an empty `breakpoints: []` from the reduced-motion rule, which has no effect.
**Left alone:** the empty duplicate `i-9e2a7fda`. The strapline's own opacity fade (Brand Name Fade) is also class-wide and still doubles up with the wrapper's fade; harmless for this bug, could be tidied the same way.
**Needs Michael:** look at Home on staging at the top, after a scroll to the bottom and back, and after an immediate scroll on load. Acceptance is his.
**Next useful action:** Michael accepts or rejects; if accepted, R-087 closes with it.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Home page scroll length and pacing, section by section (R-042, brief #271)
**Changed:** docs only (this entry and the R-042 roadmap item). Nothing in Webflow, no interaction, no class, no custom code, no publish.
**Checked how (verified live, measured):** published staging Home (madewithpixels-dev.webflow.io), Chrome on the Mac Studio. **1440px:** the real window, viewport 1440 by 813. **390px:** the window would not shrink, so I loaded the same page in a 390 by 844 same-origin frame and measured inside it. Positions are read from the page (each section's top and height) and from the scroll animation library's start and end points, not by watching the page with my eyes. So the "feels long or short" notes are my judgement from length against content, not a viewing; I did not take screenshots. One viewport height (vh) = 813px at 1440, 844px at 390.

**Total page scroll length.** 1440px: page 53,746px tall, so 52,933px of actual scrolling = 65.1 viewport heights. 390px: 38,349px tall, so 37,505px of scrolling = 44.4 viewport heights. Phone is about 30% shorter, almost all because the Ticker sequence is hidden there and the Promise, Pricing and Work are not pinned.

**Table (px from the top of the page; "pinned" = a sticky stage holds the screen while the page scrolls under it).**

1440px wide:
- Hero strapline: 0 to 1,301 = 1,301px, 1.6 vh. Pinned (hero is sticky; its animation runs from 488 to 1,829).
- Project wall (folio-wall, the sideways project sequence): 1,301 to 11,626 = 10,325px, **12.7 vh**. Pinned, scrubbed throughout.
- Intro ("For almost two decades..."): 11,634 to 14,488 = 2,846px, 3.5 vh. Pinned (about 2,030px of hold).
- Promise hold ("Our promise"): 14,488 to 16,998 = about 2,510px, 3.1 vh. Pinned. **In flux (R-035).** The split between Promise and the Ticker is inferred from the animation start points (a 1,575px stretch from 15,423, then the Ticker stretch from 16,998).
- Sector mask / Ticker sequence: 16,998 to 26,463 = 9,465px, **11.6 vh**. Pinned. **In flux (R-035).**
- "Your website. Built to last." and the focus list: 26,463 to 28,902 = about 2,440px, 3.0 vh. Pinned for about 1 vh in the middle.
- Pricing: 28,902 to 32,966 = 4,064px, 5.0 vh. Pinned for 2,845px (3.5 vh), then the cards release and the next section starts under them (about 400px overlap with Work).
- Work (portfolio list): 32,966 to 37,835 = 4,869px, 6.0 vh. Not pinned; the project cards stagger in as you scroll.
- Testimonials (testi-wall): 37,843 to 52,640 = 14,797px, **18.2 vh**. Pinned, scrubbed throughout.
- Contact and page end: 52,640 to 53,746 = about 1,100px, 1.3 vh. Not pinned.

390px wide:
- Hero strapline: 0 to 1,398 = 1,398px, 1.7 vh. Pinned.
- Project wall: 1,398 to 12,117 = 10,719px, **12.7 vh**. Pinned.
- Intro: 12,126 to 13,822 = 1,688px, 2.0 vh. Not pinned (stage is a normal block); the text and brands animate as it passes.
- Promise: 13,822 to 14,812 = about 990px, 1.2 vh. Not pinned in practice (the sticky is declared but its parent is one screen tall). **In flux (R-035)**, but at this width there is no hold to speak of.
- Ticker sequence: hidden at this width, 0px.
- "Built to last": 14,812 to 15,925 = 1,113px, 1.3 vh. Not pinned.
- Pricing: 15,925 to 18,454 = 2,529px, 3.0 vh. Not pinned.
- Work: 18,453 to 21,673 = 3,220px, 3.8 vh. Not pinned.
- Testimonials: 21,682 to 37,043 = 15,361px, **18.2 vh**. Pinned.
- Contact and page end: 37,043 to 38,349 = about 1,300px, 1.5 vh.

**Where the length is.** At 1440px, three sections are 12.7, 11.6 and 18.2 vh: together 42.5 of the 65 vh (65%). The Ticker sequence is in flux, so the real pacing question is the other two. On phone, the project wall and testimonials alone are 31 of 44 vh (70%).

**What looks long or short for its content (judgement from numbers, not viewing).**
- **Testimonials, 18.2 vh at both widths: longest in proportion to content.** The same length on a phone as on a desktop, though the phone has less to read per step.
- **Project wall, 12.7 vh at both widths:** long, but it is the main showpiece, and it tells the story of hundreds of projects. Probably meant to be.
- **Ticker sequence, 11.6 vh (desktop only) and Promise, 3.1 vh: in flux.** Not judged.
- **Intro, 3.5 vh at desktop for one paragraph:** long compared with the phone's 2.0 vh.
- **"Built to last", about 3 vh at desktop but only 1.3 vh on phone:** gap between widths.
- **Pricing, 5.0 vh at desktop:** the cards need the time to drop in, so it is fair; on phone it just scrolls.
- **Work, 6.0 vh desktop and 3.8 vh phone:** fine for a list of eight cards that stagger in.
- **Hero, 1.6 vh:** short, quick; fine.
- **Contact, 1.3 vh:** short, as expected.

**Suggested pacing adjustments (options only, nothing built; under D-007 Michael picks, and any change to the scroll tracks is subject to the D-017 sticky and redraw checks).**
1. **Shorten the Testimonials hold.** Options: (a) cut the track by about a third (to roughly 12 vh) at desktop, keeping every card; (b) cut it harder on phone only (for example 10 vh), since one screen shows less; (c) leave desktop and only add a fast-forward by making the early cards appear sooner. Visitor sees: reaches Contact sooner. Risk: the entries are read one at a time; too short and they flash past.
2. **Trim the Project wall by 2 to 3 vh.** Options: (a) shorten by 20% at both widths; (b) shorten at phone only; (c) leave as is because it is the showpiece. Visitor sees: less empty scrolling between projects.
3. **Tighten the Intro hold at desktop.** Options: (a) bring 3.5 vh down towards the phone's 2.0 vh; (b) leave desktop and lengthen phone; (c) leave. Visitor sees: the paragraph resolves faster.
4. **Revisit Promise and Ticker once R-035 settles.** Options: (a) re-measure then and set a target as a share of the total (for example Promise plus Ticker no more than 12 vh); (b) fix Promise at about 2.5 vh and let the Ticker take what it needs. Nothing to do yet; both are in flux.
5. **Give the page an overall target.** Options: (a) aim for about 50 vh at desktop (cutting about 15 vh, mostly from options 1 to 3); (b) leave the total and just rebalance; (c) set a per-section ceiling (say 10 vh) for any one pinned stretch. Visitor sees: a shorter, more even page.
I would start with option 1 (a) and 3 (a): the lowest-risk, biggest gain, and neither touches the in-flux sections.

**Not checked:** how the pacing feels by eye or on a trackpad (no one at the screen); tablet widths; the scroll-magnet behaviour (desktop only, D-019). The two scroll tracks also depend on the ticker helper's measuring, so the numbers can shift by tens of pixels after a resize or redraw.
**Needs Michael:** nothing blocking. If he wants any of the options, pick in boss.
**Acceptance:** not applicable (measurement only).
**Next useful action:** Michael picks from the five options; then build in the Designer with a backup first.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Separator in the scroll animations: three options (R-034, brief #270)
**Changed:** docs only (this entry and the R-034 roadmap item). Nothing in Webflow, no class, no interaction, no custom code, no publish.
**Checked how (verified live):** published staging Home, Chrome on the Mac Studio. The browser window would not go wider than 800px, so I measured inside a 1440px-wide same-origin frame, scrolling to 30 positions and reading each separator's position and width. I also read the repo snapshots (interactions and classes). The snapshots do not contain the interaction that sets the bottom separator's width, so how that one grows is not read. Looked by measurement, not by screenshot, so how it looks to the eye is not described.

**What the separator is now.** One component, class `seperator` (sic), 8.4px high, holding three `seperator-block` bars (raspberry, coral, teal), each a third of the width, 6.4px high. There are five of them on Home, at 1440px:
1. **Bottom rule** (`seperator has-bg-slate is-position-sticky-bottom`, between Intro and About in the page order). Width 0 at the top of the page, full width by about 1000px of scroll. Stuck to the bottom edge of the screen from then on, all through the project wall and Intro, until it reaches its own place at the top of About (about 16,030px), where it scrolls away.
2. **Top rule** (`seperator has-bg-slate is-position-sticky-top`, between the project wall and Intro). Takes over from about 12,870px and then stays stuck to the top edge of the screen to the very end of the page (z-index 500), above the Intro, About, the Ticker sequence, Pricing, Work, Testimonials and Contact. It never moves or changes. The pricing cards slide down from underneath it (R-098).
3. **Top of Work** (`seperator is-pos-absolute is-top-0`, inside Work, about 36,320px). A plain divider that scrolls past.
4. **Before Testimonials** (`seperator has-bg-slate`, about 41,190px). A plain divider that scrolls past.
5. **Page end** (`seperator`, about 58,730px). Plain divider above the footer.
Separately, the marquee words in the Ticker sequence each have a small gradient dash (class `Dash`, 114 of them; 0.6em by 0.035em, the same raspberry, coral, teal thirds). Those belong to R-035 and are not part of these options.
**In short:** only the two sticky ones are on screen for long, and the top one sits there through the whole animated stretch doing nothing. The other three are a flash of colour as they pass. Nothing is animated by scroll except the bottom rule's first appearance.

**Option 1: the divider draws itself in at each hand-over.** As a section meets the next, the three bars grow from the left (raspberry, then coral, then teal) while the divider crosses the lower part of the screen. Applies to rules 3, 4 and 5 (and the bottom rule's arrival into About).
- Visitor sees: each section break has a small, quick moment of colour as it arrives, instead of a static bar.
- Native Webflow or code: native. A scroll interaction on each divider ("top bottom" to "center center", scrub), animating the bars' width or scale from 0.
- New classes: none (target the existing `seperator-block` instances).
- D-017 risk: low to medium. These dividers sit after the long pinned stretches, so their start positions depend on the sticky-section measuring and the page-order redraw working; a wrong measure would leave a bar half-drawn at rest. Needs a check after a menu jump to Work and Testimonials. No change to the pinned sections themselves.
- R-035 dependency: none for rules 3 to 5. Do not use the Ticker as one of the hand-overs.

**Option 2: the separator is the wipe line between two sections.** A section is revealed downwards from the separator, which travels with the reveal's edge (the pricing cards already do the reveal without the travel). Candidate: Pricing to Work, or Work to Testimonials.
- Visitor sees: a coloured line sweeping down the screen with the next section appearing behind it, so the bar is the edge of the change rather than a bar that is already there.
- Native Webflow or code: native for the movement and the clip-path (GSAP in Webflow's interactions), but it needs an extra separator instance placed inside the section being revealed, moved by scroll. Reuses `seperator` and `is-pos-absolute`, so no new class is likely (confirm in the Designer). Placement inside a pinned stage would need custom code.
- New classes: none expected; if the travelling copy needs a position or offset, that would be a new combo class (not allowed through the MCP, D-006): I would ask first.
- D-017 risk: highest of the three. It adds a moving element and a clip-path inside the same sticky and pinned region as the pricing cards, and the top rule (z-index 500) is already above it, so the two bars would stack and visibly double up at the top of the screen.
- R-035 dependency: do not apply it to the Ticker hand-overs while R-035 is in progress (the sweep and fade there are being tuned). Only Pricing onwards is clear of it.

**Option 3: the top rule becomes a scroll-progress bar.** The three bars fill across the top of the screen as you read down from Intro to Contact: raspberry fills first, then coral, then teal.
- Visitor sees: a thin coloured line at the top edge, quietly filling as they scroll, so the page has a sense of progress. It uses the bar that is already on screen through the long animated part.
- Native Webflow or code: native. One scroll interaction on the page's main content wrapper (start at the top rule's takeover, end at the bottom of the page, scrub), with three timeline steps, one per bar, animating scale or width from 0 to full. No new class if the three existing bars are targeted directly. (If you would rather have a single fill line under the three bars, that needs one new element and class, for example `seperator-progress`: position absolute, left 0, top 0, height 100%, width 100%, background raspberry, transform-origin left, pointer-events none. I would only ask for it if you want that.)
- New classes: none for the three-bar version.
- D-017 risk: low to medium. One long trigger, driven by the page's main wrapper rather than the pinned stages, so it is not tied to their sticky maths; but the wrapper's length changes when the ticker helper measures, so the interaction must be checked after a redraw and after a menu jump. The top rule's height does not change, so R-098 stays correct.
- R-035 dependency: the progress length includes the ticker's pinned distance, which R-035 is still changing. The bar adjusts itself, but the fill rate through the Ticker stretch will change when R-035 settles. Also overlaps R-099 (contents device already marks position at the right edge): the two should look like they belong together.

**Recommendation: Option 3, then Option 1 as a second step.** Option 3 uses the one separator that is on screen through the longest animated stretch and needs no new class. It touches nothing inside the sticky sections. Option 1 is small and safe afterwards. I would leave Option 2 until R-035 has settled, because it is the one that can clash with the pinned sections and with the top rule. All three can be combined; none is built.
**Needs Michael:** pick an option (sent to boss). Acceptance not applicable (nothing built).
**Next useful action:** build the picked option in the Designer, with a backup first, then check on staging after a menu jump.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Contents device: the four parts of About added (R-099, brief #292)
**Changed:** Webflow, site madewithpixels, **Home page, head custom code** only: every other block kept exactly (read first, written back whole, echo checked); the contents-device block replaced by the new version. No classes, elements, interactions or other pages. Published to staging (madewithpixels-dev.webflow.io) only. Repo: `contents-device.html` (R-029) and `snapshots/custom-code.json` (Home head, contents block only).
**Why:** Michael: "I want more detail. The about section has an intro, an 'our promise' section, a 'we work with' section and a 'Our technology' (might need a better title) section."
**What it is now:** under About, four shorter dashes: Intro, Our promise, We work with, Built to last. About stays long while any of them is current; the current part gets a longer dash. Hover opens the panel as before (the part names are a touch smaller). Clicking a part jumps there through the menu's own jump (blur, instant jump, redraw in page order, D-017), by pointing a hidden menu-style link at a temporary marker. The starts are read live from the page (the ticker's own markers `data-sequence-phase`), not fixed numbers, because the page's layout moves a few hundred pixels once Webflow re-measures after load.
**Title decision (inferred, easy to change):** I called the fourth part "Built to last", the words on screen ("Your website. Built to last."). "Our technology" would also fit; the label is one word in `ENTRIES`.
**Checked how (verified live, staging):** Chrome on the Mac Studio, window 1512x796 (viewport 1512 wide). After publishing and a fresh load: ten dashes in the right order; stepping scroll to 0, 12000, 15600, 19400, 23500, 34000, 36000, 50000 marked Home, Home, Intro, Our promise, We work with, We work with, Built to last, Testimonials; clicking each part landed with its content showing (promise text complete, the big W of the ticker, "Your website. Built to last." with the Webflow and Lovable box); the temporary link in the address bar is removed again; no console errors. The hover panel was seen open on the test copy before publishing.
**Not checked:** phone and tablet widths (hidden below 992px by a media query); Safari and Firefox; real trackpad scrolling; clicking a part when the menu is open; the jump from the live page to the Intro dash (checked on the test copy only).
**Backups:** "boss · brief #292 · before" and "· after". The Designer address was refused for Chrome in this session, so both were made on the Webflow dashboard Backups page (the fallback route) and seen in the list.
**Snapshot caveat:** the Webflow snapshot cannot see interactions. In `snapshots/custom-code.json` I only replaced the contents block; the Codex block above it is still formatted the older, compressed way there (the live code is the tidied version), so that file is not a perfect copy of the live Home head.
**Still open:** look and feel (Michael to tweak); whether About parts should also show when the panel is closed (they do, as small dashes); whether "Built to last" or "Our technology". R-076 vs R-099 question from the last entry stands. Acceptance is Michael's.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Contents device built on staging (R-099, brief #273)
**Changed:** Webflow, site madewithpixels, **Home page, head custom code**: the existing block kept exactly and a new block appended (a `<style>` and a `<script>`, headed "Contents device (R-099...)"). Nothing else in Webflow: no classes, elements, interactions or other pages. Published to staging (madewithpixels-dev.webflow.io) only. Repo: `contents-device.html` (the block, R-029) and `snapshots/custom-code.json` (Home head updated).
**What it is:** a quiet row of six short dashes at the right edge, centred vertically (Home, About, Pricing, Work, Testimonials, Contact). The current section's dash is longer and brighter. Hover or Tab focus opens a dark blurred panel with the names (raspberry on the one under the pointer). Clicking clicks the menu's own hidden link, so the jump is the menu's own (blur, instant jump, redraw in page order, D-017). No Webflow classes: all its CSS is in the block (D-006). Desktop only, 992px and up.
**Checked how (verified live, staging):** Chrome on the Mac Studio, window 1440x900 (page viewport read as 2044 wide). Six links present at the right edge; hover opened the panel with names; clicking Pricing jumped to the pricing cards and the URL became #pricing; stepping scroll through 13 positions marked the right section each time (Home to 10000px, About 17000 to 34000, Pricing 41000 to 44000, Work 47000, Testimonials 53000 to 65000, Contact at the bottom); no console errors; the page source still contains the other head blocks (R-093, R-035, nav jump, testi back rows, pixel quotes).
**Not checked:** the phone and tablet widths (the window would not go narrower than the 2044px viewport, so the hidden-below-992px rule is untested, but it is a plain media query); Safari and Firefox; real trackpad scrolling; the device while the menu is open (z-index 900 is under the page blur at 997, so the blur should cover it); how the panel looks over every section (seen over the hero and Pricing only). The Webflow snapshot cannot see interactions; I did not touch them.
**Backups:** "boss · brief #273 · before" and "boss · brief #273 · after", both made in the Designer (Settings, Backups) and both seen in the list.
**Still open:** look and feel (Michael said he'll tweak). Decisions I took, all easy to change: dashes right-aligned, 14px from the edge; opens on hover or focus, not on click; the current dash is white and 28px long; labels copy the menu's. The panel covers part of the right-hand card at Pricing while it is open (see R-099).
**Needs Michael:** try it and say what to change. R-076 (the earlier contents-device item, task deleted) looks like the same job; say whether R-099 replaces it. Acceptance of R-099 is his.
**Next useful action:** tweak the look from his notes.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Burger menu stress test: one real fault (desktop menu closes itself), a few small oddities (R-097, R-077, R-081, brief #269)
**Changed:** docs only (this entry, R-097 in the roadmap, R-098 recorded as accepted). Nothing changed or published in Webflow or the code. Webflow's style tool was refused in this run, so `isFromLibrary` was not read (see below).
**Accepted by Michael in boss:** 3 November 2026 — R-098 (checked: not stated).
**Method:** published staging Home, Chrome on the Mac Studio, same-origin iframes at 1440, 1024, 768 and 390 (scrollbar 8px), plus the top-level window (2044px) with real mouse and keyboard events. A per-frame sampler recorded the menu button position, `scrollY`, `data-state`, `details.open` and the html `lenis-*` classes. Scenarios: open at top, middle (20000px) and bottom; Escape; wheel, PageDown and ArrowDown while open; second click to close; double and rapid clicks (2 and 5 extra at 20 to 80ms); each of the six links (Home, About, Pricing, Work, Testimonials, Contact). Console: no errors or exceptions at any point.

**Odd 1 (real fault, desktop only): the menu closes itself about 100ms after it opens.**
- **Steps:** Home on staging at 1440 or 1024 wide (also seen at 2044 in the top window). Click the burger button, at the top, middle or bottom of the page.
- **Seen:** the panel starts to open, then closes again (`opening`, scroll lock on, then `closing`, `closed`, lock off) in 30 to 100ms. Repeated in every run at 1440 and 1024 (about ten script runs) and in 4 of 4 real mouse clicks at 2044. A real keyboard Enter on the focused button kept it open once at 2044, so it is a timing race, not constant; mouse and script clicks always lose it.
- **Not seen at 768 or 390:** the menu opens, stays open and works.
- **Cause (shown in the page):** a stack trace on `details.open = false` points to `onBreakpointChange` in the menu library (`Webflow-Navbar-Light@v0.2.6`, `navbar-light.min.js`), called from our own inline Home head code: `requestAnimationFrame(() => window.dispatchEvent(new Event('resize')))` in the ticker `measureSequence` (R-035 work). Chain: menu opens, Lenis locks scroll and the 8px scrollbar goes, the ticker panel width dips 2036 to 2028 for a frame, the ticker re-measures, its total height changes by more than 1px, it dispatches a fake `resize`, and the library closes the menu on any resize. The library is not wrong to react to a resize; our script should not be sending one for this.
- **Proof:** in a test frame only (nothing saved), I made that fake `resize` do nothing. The menu then stayed open at 1440 and 1024 in every scenario below.
- **Belongs to:** our own code (the Home head ticker script), set off by the library's resize handler. Not a `mwp-css-nav_*` class. **`isFromLibrary` was not checked** because the Webflow style tool was refused in this run; it isn't needed for this cause, and nothing was edited.
- **Probably a regression:** R-081 was accepted on 31 October, before the ticker sequence was revised (1 November); the fake `resize` is in that newer code. (inferred)

**What worked (with the fake resize blocked, desktop; unblocked, tablet and phone):**
- Button position: 32,48 at 1440 and 1024, 16,16 at 768 and 390, before, during and after, every scenario (range 0px, no sideways shift). R-081 holds.
- Scroll lock: `lenis-stopped` is on while open and off after closing in every case; no lock left on, no `overflow` left hidden. The 8px `padding-right` compensation is on only while open.
- Wheel, PageDown, ArrowDown while open: page did not move (20000 stayed 20000). Escape closed it. Second click closed it.
- Scroll after close: unchanged after Escape or the button (20000 stays 20000). After a link: jumps after the menu has finished closing, to About 11449 (768) / 11482 (390) / 12488 (1440 and 1024); Pricing 14314 / 15163 / 29725 / 29267; Work 16695 / 17648 / 32625 / 32167; Testimonials 20854 / 20904 / 38342 / 37492; Contact 35414 / 35464 / 51902 / 51052; Home 0. No stuck state.
- Double click (open then close then open) and rapid 5-click bursts ended in a consistent state matching the click count, with no stuck `closing` and no leftover scroll lock.

**Odd 2 (small, phone only): a 27px jolt when opening at the very bottom.** 390 wide, scroll to the very bottom, open the menu: `scrollY` went 35917, 35890, then back to 35917 after closing. Not at 768 (35893 steady) or at desktop. Likely the page height changing under the scroll lock. Not visible in a still frame; I did not film it. Belongs to our code or Lenis, not a library class (inferred).

**Odd 3 (note): the Home link** (`/`) on the Home page itself scrolls to the top rather than doing nothing. It is expected, not a fault.

**R-077 (double flash after a link click): not reproduced or ruled out.** My sampler records positions and classes, not paint, so it cannot see a flash. The menu state sequence after a link click is clean (`closing`, `closed`, then Lenis scrolling starts about 100 to 300ms later), with no repeated open or close, which fits a flash from the scroll starting after the close rather than two menu changes. A screen recording at real speed on the Mac Studio is still needed.
**Not checked:** `isFromLibrary` on `mwp-css-nav_*` (tool refused); the /estimate and project pages' menus; touch input and a real phone; Safari and Firefox; real trackpad or mouse-wheel input (wheel and keys were sent as events); visual flashes frame by frame; widths between those tested. Clicks at 768 and 390 came from the page's script, not the pointer, but the desktop reproduction was confirmed with real mouse events.
**Needs Michael:** how to fix Odd 1 (asked in boss). Options: A, change the ticker script so it does not send a fake resize while the menu is open (or at all when only the width dipped), custom code in the Home head, small; B, ask the ticker to use its own re-measure instead of dispatching `resize` (its comment says IX3 needs it, so riskier for the scroll animations, D-017); C, patch the library to ignore resizes that don't change the breakpoint (belongs to SmashBurger, waits for R-030). Recommend A.
**Next useful action:** build A with a before backup, publish to staging, re-run this matrix at 1440, 1024, 768 and 390 and a real-mouse click at 2044, then ask Michael to try it.
— Claude (night shift)

## 4 November 2026 — Claude (night shift) — Hero strapline blur re-tested: reproduced at every width, cause found, options written (R-096, R-087, brief #268)
**Changed:** docs only (this entry, R-096 and R-087 in the roadmap, and R-094 recorded as accepted). I used no Webflow tool, so no backups were made and no snapshot changed. Nothing published, no interaction or custom code edited, the empty duplicate `i-9e2a7fda` left alone. State of R-096: in progress. Evidence: verified (live; published staging madewithpixels-dev.webflow.io, Chrome on the Mac Studio; 1467px window, plus same-origin iframes at 1024, 768 and 390, 800px tall). Acceptance: pending.
**Result: reproduced.** Michael's screenshot (strapline smeared under the name) matches what I see. It is worse than on 1 November: the strapline is now blurred **on first load and stays blurred**.
**Matrix** (computed `filter` of `H3.hero-strapline`; "settled" = a few seconds after scrolling stopped):
- (a) First load, desktop: **reproduced**, `blur(5px)`, opacity 1, still 5px after 9 seconds and after three reloads. 1024, 768, 390: **reproduced**, `blur(5px)` each.
- (b) Down to 2600px (past the hero) and back to 0 slowly (Lenis, 4 to 5 seconds), all four widths: **reproduced**, `blur(5px)` (it was already 5px before scrolling, so scrolling neither causes nor cures it). Quick jump back (immediate), all four widths: **reproduced**, `blur(5px)`. Real mouse wheel down and up on desktop: **reproduced**, `blur(5px)`, zoomed screenshot visibly smeared. Keyboard (space x4 then Home) on desktop: result is not clean, `blur(0.2243px)`, because I had reset the animation by script earlier in that page (see below); not repeated on a fresh load. Treat keyboard as **not separately tested**.
- (c) Reload part-way (scrollY 1200): 1024 `blur(4.9888px)`, 768 `blur(4.9888px)`, 390 `blur(4.8495px)` (opacity about 0.025, so barely visible there); then up to the top: 1024 and 768 `blur(4.7634px)`, 390 `blur(4.1325px)`. **Reproduced**, with different values from the page's own start value.
- Other hero texts (name "madewithpixels", the Get an Instant Estimate button, "Web design in Sheffield since 2008", the menu buttons), checked by scanning every element on the page at the top for any filter other than `blur(0px)`: **not reproduced**. The strapline was the only one at every width. The logo wrapper (the name) is `blur(0px)` at the top and 5px only while scrolled away, as designed.
**Cause (shown in the page, not guessed):** the strapline has its own blur step inside the scroll-tied "Hero Fade Out" (`i-7bbab732`, trigger `folio-wall`, step "Brand Name Blur", 0 to 5px), and it sits inside the name's wrapper, which has the same step. The blur is a CSS variable, `--_animation---text-blur`, and variables are **inherited**. The scroll animation library (GSAP) reads a tween's start value only the first time that tween is drawn. If the wrapper's tween has already been drawn to its end (5px) at that moment, the strapline's tween reads 5px as its start, so it goes from 5px to 5px and is stuck for good. I proved it in the page: reset the animation and draw it in order, and the strapline's start is read as 5px as soon as the wrapper's blur is up; after that, even drawing back to time 0 leaves 5px (strapline inline style `--_animation---text-blur: 5px`). That happens on any first draw that is not a slow scroll from the top: a jump, a reload part-way, or the page's own redraw.
**Which step:** the "Brand Name Blur" step applied to the strapline (the strapline's own copy of the step; the wrapper's copy is fine). Not the empty duplicate `i-9e2a7fda`, and not the entrance animation (nothing in the entrance touches the blur).
**Why it differs from 1 November (inferred, not proven by reverting):** then, first load read `blur(0px)` and only a fast return left `blur(0.0045px)` (a start value read just past zero: the same mechanism, nearly invisible). On 3 November at 23:40 the Home head script's redraw was changed to draw every scroll animation at its end first (R-094, commit 9bff1b0) and it runs after the page builds. Drawing at the end first guarantees the strapline's tween is first drawn while the wrapper is at 5px. So the R-094 change very likely turned the tiny leftover into a full 5px on load. I checked that an old-style redraw (no end-first) also gives 5px once the start value is bad, but I could not test a fresh page load without it, because I must not edit the code.
**Options (D-017 applies; no new class; Michael's call, nothing done):**
- **A. Remove the strapline's own copy of the blur step from Hero Fade Out (Designer > Interactions).** The strapline is already inside the name's wrapper, which blurs everything in it, so it still goes soft when you leave the hero and sharp when you return. Smallest change, removes the cause. Risk: editing the interaction (D-017); needs a before backup and a re-test at all widths. I recommend this.
- **B. Remove the class `can-blur` from the strapline (Designer, Navigator).** Not a new class. Its filter then has nothing to read, and the wrapper's blur still covers it. Same effect as A for the visitor, easier to undo; but the strapline's blur step would still exist as a no-op, so A is tidier.
- **C. Fix it in the Home head script (custom code):** before the end-first redraw, make each timeline read its start values at the top (for example draw it at the very start of each tween first, in page order). Keeps the interaction as it is, but it is in the same redraw that R-094 just touched, so it needs careful testing of the testimonial wall and menu jumps again. Not recommended as the first move.
- **D. Leave it.** Not recommended: it is plainly visible on first load now.
**Also (separate):** while resetting animations by script I changed only the open page in my own tab; it was closed afterwards and nothing is saved.
**Not checked:** Safari and Firefox; trackpad inertia; a real phone; keyboard from a clean load; frame-by-frame of the entrance. Interactions are not in the snapshots, so I can't say they are unchanged; I did not touch them. Wheel and keyboard on the narrower widths were not done with real input (iframes get scripted scrolls only).
**Accepted by Michael in boss:** 3 November 2026 — R-094 (checked: not stated).
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059 (and R-043, already accepted).
**Needs Michael:** pick A, B, C or D (asked in boss).
**Next useful action:** apply the pick with a before backup, publish to staging, re-test the matrix above, and watch the testimonial wall and menu jumps (R-094).
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Pricing cards: top margin removed on wide screens (R-098, brief #291)
**Changed (R-098):** Webflow, site madewithpixels, style `.pricing-block` (Pricing Block), 1440px-and-up (xl) setting: Margin top 1rem to 0px. Read back after writing: `margin-top: 0px`, the other xl values unchanged. No new class, interaction, element or custom code touched. Published to staging only (madewithpixels-dev.webflow.io), never the custom domain. Michael chose this option (A) in boss.
**Backups:** "boss · brief #291 · before" and "boss · brief #291 · after", both made from the Webflow dashboard Backups page (the Designer address redirected to the dashboard, so the Designer route wasn't available). The before backup exists twice (11:50:51 pm and 11:51:12 pm): my first attempt lost its typed name and Webflow applied it late.
**Checked how:** Evidence: verified (live), staging, Chrome on the Mac Studio, same-origin frames at 1700, 1440 and 1024, scrolled through the pricing section at three points. Card top versus separator bottom: 1700 and 1440 0.2px against 8.4px (separator covers it, no gap; was +7.8px); 1024 -0.4px against 8.4px (unchanged). Acceptance: pending.
**Snapshot:** `snapshots/styles/classes.json` updated by hand for that one value (the only Webflow data I changed). Interactions aren't in the snapshot, so I can't show they are unchanged; I didn't touch them.
**Not checked:** Safari and Firefox; 768 and 390 (no drop-down there, and the 1440 rule doesn't apply); a frame-by-frame look at the reveal; whether card text now sitting 16px higher looks right to the eye.
**Needs Michael:** try it on staging at 1440 or wider and accept or reject.
**Next useful action:** none until he looks.
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Gap under the separator above the pricing cards: measured, cause found, options written (R-098, R-034, brief #267)
**Changed (R-098):** docs only: `docs/pricing-gap-options.md` and this entry. Nothing changed in Webflow (I used no Webflow tool, so no backups were needed), no classes added, nothing published. Evidence: verified (live), staging, Chrome on the Mac Studio; 1700px window, plus same-origin frames at 1440, 1024, 768 and 390. Acceptance: pending.
**Cause:** the cards' own top margin. `.pricing-block` has `margin-top: 1rem` in the 1440px-and-up setting, so the cards start 16px below the top and the sticky separator (8.4px, top 0) only covers 8.4 of that. The slate behind shows through the 7.6 to 7.8px left. The interaction only reveals each card downwards with a clip-path from its own top, so it never opens or closes the gap.
**Gap measured:** 1440 and 1700: +7.8px and +7.7px at rest and the same throughout the reveal. 1024: none (the cards are 8.8px under the separator). 768 and 390: no drop-down (cards stacked, plain scroll), so n/a.
**Options (in the note, also sent to Michael in boss):** A set the card margin to 0 at the 1440 setting (recommended); B negative margin; C thicken the separator (wait for R-034).
**Not checked:** Safari and Firefox; widths between 1025 and 1439 other than 1024 (rule is min-width 1440). Interactions aren't in the snapshots.
**Needs Michael:** pick A, B or C.
**Next useful action:** apply the pick in the Designer (or via the MCP with a before backup), then check on staging at 1440 and 1700.
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Testimonial quotes no longer pile up after menu jumps (R-094, brief #272)
**Changed (R-094):** Webflow, site madewithpixels, Home page, **Page settings > Custom code > Head** only, published to staging only (madewithpixels-dev.webflow.io). I read the block first and wrote it back with one change (the echo matched): in `playInOrder`, each scroll animation is now drawn at its end first and then back to the right point, plus a comment (item 3) explaining why. No class, element, interaction or Designer change. Not published to the custom domain.
**Cause:** Michael's steps reproduced on staging on the first try (menu > Contact, then menu > Testimonials). The head script redraws every scroll animation after a menu jump, and after any re-measure, as a forced draw. Played forwards, that draw hit the Testimonial Wall timeline's later steps (each quote's fade-out "starts from visible") after their earlier ones, so all ten quotes ended at full opacity. A backwards draw runs the steps in reverse and ends correctly. Jumping up from Contact or Pricing, and from Home, all hit it; a plain scroll never did.
**Checked how:** staging in Chrome on the Mac Studio. Before: all 11 `.testi-wall_quote` at opacity 1 after Contact then Testimonials (screenshot matches Michael's). After the publish: Contact > Testimonials, Pricing > Testimonials, Work > Testimonials and Home > Testimonials each leave only the first quote visible; screenshot shows just the "Praise for madewithpixels" title. Also tried at 390, 768 and 1024px in same-origin frames: no stacking (at 390 and 768 the jump lands before the first quote appears, so all are hidden, as designed). Evidence: verified (live), desktop 2044px wide plus those frames; Acceptance: pending.
**Backups:** "boss · brief #272 · before" and "boss · brief #272 · after", both made on the Webflow dashboard Backups page (the Designer route failed: Chrome would not drive the Designer URL, "browser-internal or unparseable URL"). Both recorded in boss.
**Not checked:** a real finger or mouse-wheel scroll to the wall (the fix touches only menu jumps and re-measures); Safari and Firefox; a real phone. Interactions are not visible in the snapshots. I also did not compare every other animation's end state before and after; the change only alters the order of the redraw for animations that are not already at their end (About "focused on" box and Pricing looked right in the jumps above).
**Snapshot:** `snapshots/custom-code.json` Home head updated by applying the same edit to the stored text; the snapshot's formatting of the later Codex block differs from the live text, which I did not reconcile.
**Seen on the way (not fixed):** jumping to Testimonials from above lands about 2,200px higher on desktop (scrollY 51298) than from below (53530). Both show the title; from above the quotes are not yet in. May be the intended landing offset; worth a look.
**Needs Michael:** try it on staging and tick R-094 if happy.
**Next useful action:** none unless he finds it again.
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Michael approved the estimate advice lines (R-051, R-050, brief #266)
**Changed:** docs/estimate-assessment-copy.md only: the advice-lines section is marked approved as written, quoting Michael's boss answer "Good to use as written". Nothing changed in Webflow or the estimate tool's code. State stays planned; Acceptance pending.
**Checked how:** read the doc; no browser used.
**Still open:** the "15 minutes" in the price note is my figure, not Michael's. The finishing items (R-050) are still proposals.
**Needs Michael:** nothing.
**Next useful action:** a brief for the estimate tool's repo (MWP-Instant-Website-Estimate) to make the wording, price-display, advice-line and finishing changes together.
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Six new tasks written up as roadmap items (R-095 to R-100, brief #262)
**Changed:** ROADMAP only. Six items added, each with his wording as the title, a done-when, guesses marked (inferred — confirm) and its Task line: R-095 intro sequence tuning (Task 43612350), R-096 blurred hero H3 (43612353), R-097 burger nav acting oddly (43612354), R-098 gap between the separator and the pricing cards (43612356), R-099 subtle expanding contents device (43612357), R-100 launch MWP GoogleAds campaign (43612355, Phase 6). Phase table updated. Nothing changed in Webflow or the site. No tasks touched. State planned, Acceptance pending on all six.
**Checked how:** read the existing roadmap items they relate to (R-032, R-034, R-076, R-077, R-081, R-087); no browser used.
**Still open:** the other tasks listed as having no item (43612130, 43612133, 43612120, 43612126, 43612111, 43612304) are the headings already covered by the phases, so I gave them no item.
**Needs Michael (not blocking):**
- R-096 may be the same strapline blur as R-087 (dropped 1 November). R-099 looks like a fresh take on R-076, whose task was deleted: say whether it replaces it.
- Roadmap items whose task he deleted, for him to decide (not dropped): R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-059.
**Next useful action:** pick which new item to start; R-096 and R-097 need a description of what he sees first.
— Claude (night shift)

## 3 November 2026 — Claude (night shift) — Home logo alt text applied on staging (R-053, brief #257)
**Changed:** Michael's picks from boss: project wall tiles left empty (decorative); sixth logo is English Heritage. In Webflow, madewithpixels site, Home page, the six "Brand Logo" images inside "Logo Track" got alt text: BBC logo, Armitage Shanks logo, Speedo logo, University of Nottingham logo, ITV logo, English Heritage logo. Nothing else changed in Webflow. Published to madewithpixels-dev.webflow.io only. R-053 State and Acceptance untouched (Michael accepted the proposals on 2 November 2026; this applies them).
**Checked how:** read back two of the six through the Webflow tools; then on the published staging Home page (Chrome on the Mac Studio, desktop) counted 192 images: exactly 6 have alt text (the six above), the other 186 are empty, including all 30 repeated logos (hidden from screen readers by their parent) and all 153 wall tiles. Evidence: verified (live). Backups: "boss · brief #257 · before" (two copies, 11:02:38 pm and 11:02:57 pm) and "boss · brief #257 · after", all made through the Webflow dashboard because the Designer address redirected to the dashboard.
**Still open:** the two focus-block icons and the stray no-source image stay empty as proposed. The seven inline SVG shapes were not inspected. The snapshots folder was not refreshed: the Webflow tools I used don't export image alt text, and no page, style or code setting changed. Interactions are not in snapshots anyway.
**Needs Michael:** nothing. Optional: check the logo strip on staging.
**Next useful action:** none for this item beyond his own check and backup.
— Claude (night shift)

## 2 November 2026 — Claude (night shift) — Assessment screen copy: Michael's answers and advice lines (R-051, R-050, brief #250)
**Changed:** docs only. `docs/estimate-assessment-copy.md` now records Michael's four answers, applies them (price stays on the right panel only, button reads "Book a free chat") and has a drafted advice line for every answer on all six questions. R-051 and R-050 keep State: planned. Nothing changed in Webflow or the estimate tool's repo. Acceptance: pending.
**Checked how:** read the answer options from the staging estimate page (Chrome on the Mac Studio, desktop) by stepping through the questions; nothing submitted. Tab closed.
**Still open:** the "15 minutes" in the price note is my figure, not Michael's; the build in MWP-Instant-Website-Estimate; the finishing items.
**Needs Michael:** an optional read of the advice lines.
**Next useful action:** a brief for the estimate tool's repo to build the wording, price display and advice lines.
— Claude (night shift)

## 2 November 2026 — Claude (night shift) — Home at 390, 768 and 1024px: layout audit (R-040, R-041, brief #246)
**Changed:** docs only (this entry). Nothing changed in Webflow, no classes added, nothing published. Evidence: verified (live), staging, Chrome on the Mac Studio. Acceptance: pending. Faults already written up (project arrows, testi-wall shadow, R-040/R-043) are skipped.
**How I checked, and proof the layout switched:** resizing the window does not change the layout, so I loaded `madewithpixels-dev.webflow.io/` in a same-origin iframe of each width (390, 768, 1024) and read it from inside. Proof it switched: at 390 the frame's media queries reported max-width 479, 767 and 991 all true; at 768 the 991 query was true and 767 false; at 1024 all false. The menu button is 64px at 390, 72px at 768 and 1024, and the page height changes with width (Home 52,382px at 390, about 49,300px at 768, about 53,800px at 1024). The three widths are all covered. Screenshots were taken by scrolling the frame to about 8 positions at 390 and 5 to 6 at 768 and 1024, so the long About section was only sampled.
**Per width**
- **390px:** horizontal scroll none (page 382px wide inside the 8px frame scrollbar). Text overflow none found in clipped boxes. Tap targets: no link or button under 40px; portfolio rows 58px and 85px high. Overlaps: the floating menu and contact buttons sit over copy (fault 2). Animations: the folio wall, hero, pricing and contact looked right; see faults 4 and 5.
- **768px:** horizontal scroll none. Text overflow none. Tap targets none under 40px. Overlaps: same floating buttons. Animation: testimonial quote caught clipped at the right edge (fault 5).
- **1024px:** this is the desktop layout (the tablet breakpoint ends at 991px). Horizontal scroll none. No overflow, no small targets. Testimonial quote settled and centred correctly.
- All widths: the hero canvas is about 5% wider than the viewport (right edge at 393 on 390, 783 on 768, 1046 on 1024). It causes no sideways scroll; harmless unless it shows as a visible edge.

**Faults**
1. **Blank band under the logo card in the intro.** At 390 about 300px to 450px of empty light grey sits below the card before the dark About section starts; at 768 about 300px. Fix needing a visual choice (how much space; it is spacing on an existing section, no new class).
2. **Floating menu and contact buttons sit over copy at 390.** Pricing intro text ("It takes less than a m…") runs under them while scrolling. Fix needing a visual choice (smaller buttons, a background, or leave as is). Probably deliberate.
3. **Portfolio category labels are 9.6px** ("INDUSTRY & COMMERCE", vertical, in the left margin) and at 390 the vertical text is clipped by the top of the list ("LIFE… ERTAINMENT"). Fix needing no new class for the size (font-size on the existing class at the phone breakpoint); fix needing a visual choice if you want the label moved or restyled.
4. **Sector word list in About is cut off at the right edge at 390** ("Entertainment", "Museums &…"). It may be a deliberate sideways scroll; I could not tell from still frames. Check on a real phone. Fix needing a visual choice if it is not deliberate.
5. **Testimonial quote clipped at the right edge at 390 and 768** at the positions I captured (the quote's box is 350px, the slide travels sideways). At 1024 it settles centred. Probably the scroll scrub caught mid-slide, not a fault. To verify on a real phone: stop on each quote and see if it sits fully inside the screen. Unconfirmed.
6. **Intro paragraph sits in a narrow column with dead space beside it at 768 and 1024** (about 200px of text in a 768px or 1024px frame). Fix needing a visual choice.
7. **Pricing cards looked empty at 1024** (scrolled 30,700px): three blank coloured panels with no text. Probably the reveal animation caught mid-way; unconfirmed. To verify live at 1024.
None of these needs a new class except possibly where you choose a new look in 2 and 6.

**Screenshots** (Mac Studio temp folder `/var/folders/40/q3f1nz_d1_923cmvnkfcc_3r0000gn/T/claude-chrome-screenshots-HUn0yn/`): 390: `screenshot-1793630435059-1.png` (hero), `-2` (folio wall), `-3` and `-4` (intro gap), `-6` (sector words), `-7` (pricing), `-8` (portfolio), `-9` (testimonial), `-10` (contact); 768: `-11` hero, `-12` intro, `-13` pricing, `-14` portfolio, `-15` testimonial, `-16` contact; 1024: `-17` hero, `-18` intro, `-19` pricing, `-20` testimonial. Files are in a temp folder and may be cleared.
**Still open:** a real phone or tablet was not used (no touch, no real scroll speed); other 390 states of the About section; whether faults 4, 5 and 7 are animation timing.
**Acceptance recorded:** 2 November 2026 — Accepted by Michael in boss: R-093 (checked: not stated).
**Needs Michael:** your call on faults 1, 2, 3, 6 (visual choices) and a look at 4, 5, 7 on a phone.
**Next useful action:** a brief to fix 3 (no new class) once you approve; the rest after you pick.
— Claude (night shift)

## 2 November 2026 — Claude (night shift) — alt text proposals now in boss for Michael to pick (R-053, brief #251)
**Why:** Michael, in boss: *"I don't know where to find the proposed alt tags"*. They were only in `docs/home-alt-text.md` and STATUS, which he doesn't read.
**Changed:** posted the proposals in full as a question in boss (the six logo descriptions, what is left blank and why, and two picks: folio wall blank or described; confirm "EH" is English Heritage). Added a pointer to the doc's status line. Nothing in Webflow was read, changed or published; no Webflow backups were made, because no Webflow tool was used. R-053 stays planned; Acceptance: pending.
**Needs Michael:** answer the question in boss.
**Next useful action:** on his answer, a brief to write the alt text into Home on staging.
— Claude (night shift)

## 2 November 2026 — Claude (night shift) — Home page alt text drafted (R-053, brief #245)
**Changed:** docs only: new `docs/home-alt-text.md`. Nothing written into Webflow, nothing published, no copy touched. R-053 stays planned. Evidence: verified (live) for the image count only. Acceptance: pending. Everything is **proposed - Michael to approve**.
**Result:** all 192 Home images covered. **6 meaningful** (the client logos: BBC, Armitage Shanks, Speedo, University of Nottingham, ITV, and "EH" read as English Heritage, to confirm). **186 decorative**, alt empty on purpose: 153 folio-wall tiles, 30 repeat copies in the logo strip, 2 "We're focussed on" icons, 1 stray hidden image. If you would rather describe the folio wall, the doc has a per-client table ("Screenshot of the X website") and meaningful becomes 159, decorative 33.
**Checked how:** Chrome on the Mac Studio, desktop, madewithpixels-dev.webflow.io: a script counted every `<img>` (192, all alt empty) and grouped them by class and file name. Tab closed. The Webflow MCP read tools were **not used**: they need a "before" backup made in the Designer, which can't be done overnight, and the published page lists every image anyway. So no Webflow backups were made and nothing in Webflow was read or changed.
**Still open:** client names marked `?` in the doc are guesses from file names; the seven inline SVG shapes are not images and were not inspected; whether the Designer has its own "decorative" setting on any image.
**Needs Michael:** decide folio wall decorative (recommended) or described; confirm "EH".
**Next useful action:** once approved, a brief to write the alt text into Webflow.
— Claude (night shift)


## 2 November 2026 — Claude (night shift) — pre-launch SEO switch-on checklist (R-069, R-060, R-053, brief #244)
**Changed:** new `docs/launch-seo-checklist.md` (audit table, numbered Designer steps, a console script to confirm after publishing). Nothing in Webflow changed, nothing published, no canonical set. R-069 and R-060 stay planned. Evidence: verified (live) for the audit only. Acceptance: pending.
**Checked how:** Chrome on the Mac Studio, desktop, madewithpixels-dev.webflow.io: fetched /sitemap.xml, /robots.txt and the HTML of all 42 sitemap pages plus /success. Tab closed. The script itself has not been run on the live domain (it does not exist yet); the same logic was run against staging.
**Findings:** all 42 pages return 200 with no robots tag and no canonical tag. All 42 are in the sitemap: Home, /estimate, /success and 39 project pages. /success is in the sitemap and has no noindex (title "Success", heading "404"). Staging robots.txt is `Disallow: /` (Webflow's own staging block).
**Still open:** /success needs noindex and removal from the sitemap before launch; canonical set at launch (D-014); the heading on /success.
**Needs Michael:** the Designer switches and the publish, at launch. Step 4 of the checklist names the Webflow setting by memory of the Designer, so check the label when you reach it.
**Next useful action:** do the checklist on launch day.

## 2 November 2026 — Claude (night shift) — assessment screen copy and finishing notes (R-051, R-050, briefs #243 and #248)
**Changed:** docs only. The write-up (where the wording repeats, current copy against proposed, 12 finishing observations) now lives in its own document, `docs/estimate-assessment-copy.md`, moved out of this entry at Michael's request ("Pull the report out into it's own document"). No live copy, Webflow, estimate-tool code, forms or redirects touched. R-051 and R-050 stay planned. Evidence: verified (live) for the copy record only. Acceptance: pending. Everything in the document is **proposed - Michael to approve**.
**Needs Michael:** yes or no on the wording, whether the consultation is free, which price display to keep, and whether you want per-answer advice lines.
**Next useful action:** once approved, a brief for the estimate tool's repo to change the wording.
— Claude (night shift)

## 2 November 2026 — Claude (night shift) — titles, descriptions, schema and llms.txt audit and drafts (R-053, R-064, brief #242)
**Changed:** docs only: new `docs/seo-proposals.md` (audit table, drafts). Nothing written into Webflow; no canonical, indexing, publish or Acceptance change. R-053 and R-064 stay planned; Evidence: verified (live) for the audit only.
**Checked how:** Chrome on the staging domain only, page text read for Home, /estimate and five project pages (Farmer Norton, Travel Ledger, Futura, SOYO, Mednet). Results match the 1 November audit (`docs/seo-audit.md`). The tab is closed.
**Audit in short (proposed - Michael to approve, full table in the docs note):** every page has a title and description. One H1 on all seven pages. No canonical anywhere (R-060). No og:image or twitter:image on Home or /estimate. Home JSON-LD has no `sameAs` or logo. llms.txt exists (200).
**Drafts (proposed - Michael to approve):**
- Home title: `Web Designer in Sheffield | madewithpixels`; description: `Independent Webflow designer and developer in Sheffield since 2008. Custom websites and business tools from £500. Get an instant estimate.`
- /estimate title: `Instant Website Price Estimate | madewithpixels`; description: `Answer a few quick questions and get an instant, no-obligation price range for your website or web app from a Sheffield studio.`
- Schema: add `logo` and a `sameAs` array to the existing ProfessionalService, with three clearly marked placeholders (LinkedIn, GitHub, Webflow profile URLs). llms.txt outline: seven parts, in the docs note.
**Still open:** a logo file and a share image. Price settled by Michael on 2 November 2026: complex projects from £2000, so the Home schema and llms.txt (both say £5,000) need changing to match.
**Update 2 November 2026:** Michael supplied the three profile addresses (LinkedIn, GitHub, Webflow); filled into the draft in `docs/seo-proposals.md`. Logo still a placeholder. Still proposed, not in Webflow.
**Needs Michael:** your yes or no on the wording.
**Next useful action:** once he supplies the URLs, write the schema and the page titles into Webflow with a backup.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — testi-wall stacked entries: could not diagnose, no browser (R-094, brief #226)
**Changed:** nothing in Webflow, the site or the repo code. Docs only (this entry). R-094 already existed (written in brief #225), so I did not add another. State stays planned. Evidence: none. Acceptance: pending.
**What I found:** the session had no browser tools (no tab, screenshot, resize or page-script tools were offered), so I could not look at the wall at any width or scroll position. I only downloaded the staging page's HTML: it has the wall's markup (stage, sticky, `testi-wall_quotes` holding ten `testi-wall_quote` blockquotes, 157 chips), but the stacking depends on the scroll animation, which static HTML can't show. No cause guessed.
**Webflow:** no Webflow tool was used, so no "before" or "after" backup was made and no snapshot changed. Both would need the Designer open in a browser, which I didn't have.
**Plain rewrite:** rewrote the open question about the missing screenshot as a to-do for Michael.
**Needs Michael:** a screenshot, or one line saying at what width and scroll position the entries pile up. It would stop me looking for the wrong thing.
**Next useful action:** re-run brief #226 in a session with Chrome ticked; first checks are the ten `.testi-wall_quote` elements' positions and transforms at 1440, 768 and 390px, scrolling down and back up (see D-017 and D-018 for the scroll-animation traps).

## 1 November 2026 — Claude (night shift) — new roadmap item for the testi-wall stacked entries bug (R-094, brief #225)
**Changed:** wrote R-094 "Fix the testi-wall stacked entries bug" (task 43612346) into Phase 2, with a done-when and notes. Roadmap only: no Webflow, site or task changes.
**Guesses (inferred — confirm):** what "stacked" looks like, which widths it affects, and the done-when. Your task has no description, so I did not guess further.
**Other tasks in the inbox:** the rest of the "no roadmap item" list are headings already covered by the goal and phases (see the ROADMAP intro), or already have items (R-093 for task 43612345, R-080 for 43612340), so I added nothing for them.
**Tasks you deleted from your list (items kept, for you to decide):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-059.
**Order moves you made:** R-038 and R-076 before R-075, R-082 before R-032. None puts something before work it depends on that I could see.
**Checked how:** read the roadmap back after editing; the phase table and intro line updated.
**Needs Michael:** a screenshot or a note on when the stacking happens would let the fix start.
**Next useful action:** diagnose R-094 on staging.

## 1 November 2026 — Codex — centre row starts the raspberry stagger (R-035)
**Changed:** corrected the previous interpretation. The centre row now starts first; the reveal then moves outward through alternating rows above and below it. Each row still lights out from the horizontal centre to both edges, and reverses with scroll.
**Outputs:** Home footer read back exactly; head unchanged. Mirrored in `ticker-marquee.js` and the custom-code snapshot. Published to staging only. Hard Light backing and full-colour raspberry lettering retained.
**Checked how:** verify the live centre row sequence and record screenshot.
**Still open:** Michael's visual judgement; acceptance pending.
**Needs Michael:** refresh staging and check the order.
**Next useful action:** review the centre-out stagger.
— Codex

## 1 November 2026 — Claude (night shift) — testi-wall shadow removed at tablet and phone (R-093, brief #218)
- 1 November 2026 — Accepted by Michael in boss: R-035 (checked: not stated)
**Changed (Webflow):** Site madewithpixels, page Home, **head custom code only**: appended a small `<style>` with `@media (max-width: 991px)` setting `filter: none` on the testi-wall's two front rows (the `drop-shadow` filter rule from the same block). Everything else in the block is unchanged (read back in full). Published to staging (webflow.io) only. No class, style, element or interaction changed.
**Project wall:** nothing changed. `folio-wall_tile` already has `box-shadow: none` at the tablet breakpoint (Designer, medium; it cascades to phone). The published CSS confirms the rule. I found no other shadow on it in the styles or custom code.
**Backups:** "boss · brief #218 · before" and "boss · brief #218 · after", both made in the Designer.
**Checked how (Evidence: verified (live), partly):** the published Home page contains the new rule; the published stylesheet has `.folio-wall_tile{box-shadow:none}` inside `@media screen and (max-width:991px)`. **Not looked at by eye** and no computed styles read: the browser tool refused script access on the staging site and the window would not resize, so I did not check at 820 or 390px. Interaction-driven shadows and filters are not visible to the snapshot or to me.
**Done when guesses:** I read "tablet" as 991px and below (the Designer's tablet breakpoint), and "hero project wall" as the folio-wall tiles (inferred — confirm).
**Snapshot:** `snapshots/custom-code.json` updated (Home head). Other snapshot files not refreshed this run.
**Needs Michael:** look at staging at tablet and phone width; check and back up (D-008). If you meant the project wall to include something else, tell me.
**Next useful action:** Michael's look.
— Claude (night shift)

## 1 November 2026 — Codex — centre-out raspberry stagger (R-035)
**Changed:** Michael asked for the marquee stagger to start from the centre line. Each row now lights outward from the viewport centre to both edges, keeping the gradual top-to-bottom row sequence and scroll-linked reverse.
**Outputs:** Home footer read back exactly; head unchanged. Mirrored in `ticker-marquee.js` and custom-code snapshot. Hard Light backing, original raspberry letters at full opacity and edge fades retained. Published staging only. No commit, push, Boss, task, time or acceptance changes.
**Checked how (Evidence: verified (live)):** Chrome on staging during the mask pass. The masked line colour is `rgb(217, 70, 108)` (`#d9466c`); the backing computes to Hard Light at 70%, and the letter layer to normal blend at 100%. Screenshot: `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/mask-separated-layers.jpg`.
**Still open:** Michael's visual judgement; acceptance pending.
**Needs Michael:** refresh staging and check the centred spread.
**Next useful action:** review centre-out stagger.
— Codex

## 1 November 2026 — Codex — original gradual raspberry sweep restored (R-035)
**Changed:** Michael asked to put the background marquee stagger “back to how it was before so it gradually reveals the lines over the scroll distance”. Restored the original linear progress calculation: desktop sweep across 30–70% of the shared sequence's held scroll range; smaller screens 10–90%. Letters light left to right, row by row from top to bottom, stay lit once reached, and reverse on upward scroll. Removed the short entry, long hold, late exit and quint easing trial.
**Outputs:** Home footer independently read back exactly; Home head unchanged. Mirrored in `ticker-marquee.js` and `snapshots/custom-code.json`; ROADMAP wording updated. Mask crop, two edge fades, Hard Light at 70%, native motion and slow marquee drift retained. Published staging only. No commit, push, Boss, task, time or acceptance changes.
**Checked how:** `node --check ticker-marquee.js` and `git diff --check` passed. Verified (live) on staging in Chrome on the Mac Studio at 1502×1120: at 38.24% sequence progress the first row is lit and the second partial; at 55.74% the first five are lit and the sixth partial; reverse to 51.00% returns to four lit rows and a partial fifth. Hard Light retained. Evidence: `marquee-gradual-reveal.jpg` and `marquee-gradual-checks.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`. Latest sweep not checked on phone/tablet, physical devices or other browsers.
**Still open:** Michael's visual judgement; acceptance pending.
**Needs Michael:** refresh staging, scroll through the gradual colour reveal and back, then take the after backup.
**Next useful action:** check the restored pacing. Michael also asked for thoughts on recovering the raspberry colour after blending. Suggested separating the backing blend/opacity from the clipped letters, or compensating with a lighter source tint; no colour change made in this pass.
— Codex

## 1 November 2026 — Codex — Hard Light correction (R-035)
**Changed:** Michael corrected the requested reveal-layer blend to Hard Light. Changed only `mix-blend-mode: hard-light` on runtime `data-ticker-mask-content`; opacity stays `0.7`. Crop, edge fades, marquee pacing and sequence motion unchanged.
**Outputs:** Home footer independently read back exactly; Home head unchanged. Mirrored in `ticker-mask.js` and `snapshots/custom-code.json`; ROADMAP wording corrected. Published staging only. No commit, push, Boss, task, time or acceptance change.
**Checked how:** `node --check ticker-mask.js` and `git diff --check` passed. Verified (live) on staging in Chrome on the Mac Studio at 1502×1120: visible mask layer computes to `hard-light`, opacity `0.7`. Screenshot: `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/mask-hard-light.jpg`.
**Still open:** Michael's visual check; acceptance pending.
**Needs Michael:** refresh staging and take the after backup if happy.
**Next useful action:** check Hard Light at 70% during the mask pass.
— Codex

## 1 November 2026 — Codex — reference mask crop, two edge fades and raspberry pacing (R-035)
**Changed:** matched the vertical positioning and overscan to Michael's three reference screenshots. The previous mask put the lowercase top close to the viewport top. The revised scale and baseline place it around 29% down, with capitals extending above the viewport and lowercase curves extending below. Restored the fade into Faulty Terminal at both the top and bottom edges. Retained Soft Light at 70% opacity.
**Designer properties written and read back:** existing `type__mask`: `font-size: 160dvh`; `margin-top: 9.5dvh`. Its other properties and breakpoints are unchanged. No new class. Home head's prefixed and unprefixed panel mask now uses `linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)`.
**Raspberry timing:** Michael asked for the text stagger to run in quickly from the beginning, pause for reading, then run back out near the end with momentum. The existing letter-splitting/highlight script now measures the native mask-phase marker: entry over 0–10%, reading hold 10–88%, exit 88–98%, then off. Both sweeps use quint easing; exit reverses the lit edge through the rows. This begins when the text mask pass begins, after the promise hold and slate sweep, so the entry is visible. Clone, drag, drift and palette are unchanged. Reduced motion holds the highlight steady.
**Outputs:** updated Home code and class snapshots; `ticker-marquee.js` mirrors the changed marquee script; `ticker-mask.js` unchanged. Saved the previous targeted style values and fade in `snapshots/experiments/mask-reference-position-before.json`. Code readback matched exactly; unrelated code preserved. No interaction definition, Boss, task, time, acceptance, commit or push changes.
**Checked how (Evidence: verified (live)):** staging only, Chrome on the Mac Studio with a 1697×1074 viewport override matching the reference image. The final font is 1718.4px and HTML baseline 1192.734px (118.734px below the viewport); SVG follows the H2. Compared the S/e silhouette visually with the supplied image. Top and bottom fades are present. Highlight samples: at 5.22% the first five rows are lit and the sixth partial; at 10.96% and 49.16% all non-space letters are lit; at 94.54% only part of the first row remains lit; after the mask range all are off. Reverse scrolling to 82.23% restores the full hold. No warnings/errors captured. Viewport override restored afterwards. `node --check` passed for both ticker helpers; `git diff --check` passed.
**Evidence:** `mask-reference-alignment.jpg`, `mask-reference-raspberry-hold.jpg`, and `mask-reference-and-raspberry-checks.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`.
**Not checked:** latest changes on phone/tablet, physical devices, Safari/Firefox or reduced-motion playback. Michael's acceptance remains pending.
**Needs Michael:** refresh staging, compare the crop and edge fades with the references, scroll through the raspberry entry/hold/exit, and take an after backup.
**Next useful action:** Michael's visual judgement of the crop and colour pacing.
**Handoff:** mask typography stays editable on `type__mask`; edge fades are scoped Home head CSS; highlight timings are constants in the mirrored marquee script and matching Home footer. Sequence motion remains in native Webflow GSAP.
— Codex

## 1 November 2026 — Codex — promise hold, slate sweep and one sideways mask pass (R-035)
**Changed:** built Michael's requested sequence: Our promise stays pinned for reading; a wide, angled transparent-to-slate gradient enters from the right; a single “Sectors & Specialisms” mask passes right to left; the stage then unpins to reveal “Your website. Built to last.” Preserved the current mask typography/alignment and nine-row appearance during this pass. Restored the subtle vertical fade to reveal Faulty Terminal at the bottom. Michael then specified `mix-blend-mode: soft-light` and 70% opacity on `data-ticker-mask-content`; those values are applied to the runtime reveal layer.
**Authorisation:** Michael asked to “Let's get that right then come back to the revealed marquees”, confirmed a backup earlier, and explicitly asked to keep the vertical fade. No Boss, task, time, acceptance, commit or push changes.
**Structure and motion:** added a shared plain Block around About Top, moved the existing ticker inside the sticky stage, and added two phase markers plus a plain gradient Block. No new Designer class. Promise entrance now finishes before the hold; the previous promise fade becomes the slate sweep. Native GSAP moves the H2 only horizontally, from fully outside the right edge to fully outside the left. The existing nine drift actions keep their travel amounts and now reference the shared sequence. Promise content fades near the sweep's end so it does not show through the bottom fade afterwards.
**Distance and code:** the helper measures the real H2 width after fonts/resize for exactly one text length of scroll, plus 1.15 viewport heights of reading room and 1.1 panel widths for the sweep. Scoped Home head CSS supplies the shared sticky layout, angled gradient and bottom fade. The retained marquee script's progress root now uses the shared wrapper; its clone, drag and highlight logic is otherwise unchanged. Motion remains in native Webflow GSAP interactions. Sweep explicitly resets absolute x to zero while animating xPercent, avoiding a doubled initial CSS translation.
**Outputs:** `ticker-mask.js`, Home head/footer code snapshot, current interaction definitions in `snapshots/interactions/promise-sectors.json` and `ticker.json`, and the new wrapper subtree in `snapshots/pages/promise-sectors.json`. Before-state code, interactions, structure and styles are preserved in `snapshots/experiments/promise-sectors-before.json`. Code blocks and native interactions were independently read back; footer matches exactly and unrelated head/footer code was preserved. Final blend refinement changes only the runtime layer's two requested properties.
**Checked how (Evidence: verified (live)):** published staging only; Chrome on the Mac Studio at 2044×1064. Forward and reverse checked: readable promise at pinned top 0; sweep enters from right with no rising ticker; H2 enters from the right, passes once with constant vertical position, and clears fully left before release. At exit the stage has moved offscreen and the next section starts at top 0. The mask phase measured 17783.375px, matching the heading width; there is one H2. Reverse returned to the readable promise. No console warnings/errors captured. After the final blend refinement, reloaded staging and visually checked the mask; computed values are `soft-light`, `0.7`, panel top 0, with the vertical fade intact. Full motion run precedes this appearance-only refinement.
**Evidence:** `sequence-promise.jpg`, `sequence-sweep.jpg`, `sequence-mask-enter.jpg`, `sequence-mask-middle.jpg`, `sequence-last-letters.jpg`, `sequence-next-section.jpg`, `sequence-checks.json`, `sequence-soft-light.jpg` and `sequence-soft-light-check.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`.
**Not checked:** latest sequence on phone/tablet, physical devices, Safari/Firefox or reduced-motion playback. Reduced-motion fallback is implemented but unverified. Earlier phone layout checks do not prove this new sequence.
**Still open:** Michael's judgement of timing, sweep, fade and blend; acceptance pending. Revealed marquee refinement remains deferred as requested.
**Needs Michael:** refresh staging, scroll from above Our promise through the next section and back, then take the after backup.
**Next useful action:** Michael's sequence review before returning to the marquees.
**Handoff:** native GSAP definitions control motion; the Home helper measures phase ranges and syncs SVG clipping. Preserve the original row colours, typography and scripts. The targeted sequence snapshot supersedes the older page snapshot for this structure.
— Codex

## 1 November 2026 — Codex — nine full-height rows and a centred, screen-height mask (R-035, R-080 revision)
**Changed:** moved the existing Software and Social Enterprise items into the Arts & Publishing track, after Healthcare, then removed their empty former row. Nine rows now fill the viewport from top to bottom, with larger type. The mask is sized by viewport height and centred on the visible letter bodies; taller strokes extend beyond the edges. Original text colours, weight, raspberry sweep and gradient separator colours remain. Sideways mask movement and slow row drift remain.
**Authorisation:** Michael asked to “Lose that row, add those entries to the 'arts & Publishing' row” and then specified that the marquee rows and mask should fill the screen height, with ascenders/descenders pushed off screen enough for balanced centre alignment and legibility. Continued within his existing backup authorisation. No Boss, task or time changes.
**Structure and interaction:** moved the two existing item elements (IDs unchanged); read them back under the Arts track before deleting the empty row. The Arts track now has Arts & Publishing, Healthcare, Software and Social Enterprise. Removed the deleted track's action from `Ticker Drift`; nine native drift actions remain, with the other offsets/directions unchanged. No heading wording changes.
**Designer properties written and independently read back:** `ticker__sticky`: `height: 100dvh`, `padding-top: 0px`, `padding-bottom: 0px`; `Ticker__Row`: `height: calc(100% / 9)`, `flex-shrink: 0`; `Ticker__Item`: `font-size: calc(100dvh / 9)`, `line-height: 1`, `margin-top: 0px`, `padding-bottom: 0px`; `Ticker__Track`: `display: flex`; `ticker__mask`: `height: 100%`, `align-items: center`; `type__mask`: final `font-size: 175dvh`, `margin-top: -33dvh`, with the previous xl margin override removed; `Dash`: `line-height: 0`, `transform: none`. Seven existing classes reused, no new class.
**Spacing and crop:** removed the isolated Home head rule that faded the panel over 10svh at each edge, so the first and last rows stay visible. Corrected the separator's old internal baseline spacing, which initially made the track taller than its row at the larger size. The final mask was increased from the first 150dvh trial to 175dvh for fuller lowercase bodies and a balanced optical centre. The former -11dvh/-17dvh margins were existing base/xl settings, not concurrent edits; both were replaced by the final -33dvh optical offset.
**Outputs:** Home head read back exactly; Home footer and mask helper unchanged. Updated class and interaction snapshots plus the current targeted ticker subtree at `snapshots/pages/ticker.json`. The older whole-page Home snapshot remains behind Webflow; this targeted snapshot is the current ticker structure. Original accepted ten-row content version remains recorded on R-080; this layout revision's acceptance stays pending on R-035. No commit or push.
**Checked how (Evidence: verified (live)):** published staging only. Chrome on the Mac Studio at 1708×1132: nine rows, 125.78px type; first row starts at 0.047px and last row ends at 1131.938px inside the 1132px panel. Row height 125.766px, track height 125.781px (rounding only). Separator centre is 64.20px into the 125.77px row. Mask font 1981px, margin -373.56px; SVG clip x matches the moving H2. Looked at the final crop. The Arts row contains the four entries; originals appear once in the source and repeat through the existing clone script.
**Phone-width check:** Chrome viewport override 390×844: nine rows of 93.766px, first top 0.047px and last bottom 843.938px inside an 844px panel; track height 93.781px. Mask font 1477px, margin -278.52px; SVG x matches the heading. Looked at the final result. No warning/error messages captured. Browser viewport restored to 1708×1132. `git diff --check` passed.
**Evidence:** `ticker-nine-rows-desktop.jpg`, `ticker-nine-rows-phone.jpg` and `ticker-nine-rows-checks.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`.
**Not checked:** physical devices, Safari/Firefox, tablet at this latest size, reduced-motion playback, or the full scroll range again after the final type sizing. The existing horizontal interaction is unchanged; current-position alignment was checked at both widths.
**Still open:** Michael's judgement of the crop, alignment and type scale; acceptance pending.
**Needs Michael:** refresh staging, check the full-height layout while scrolling, and take the after backup.
**Next useful action:** Michael's visual check before further changes.
— Codex

## 1 November 2026 — Codex — mask direction changed to sideways (R-035)
**Changed:** Michael answered the direction question: “Sideways across the screen”. Changed the native `Ticker Mask Scroll` interaction from upward movement to right-to-left travel. The first letters start at the left edge; the final letters finish at the right edge. The slow underlying row drift, original colours/weight, slate backing and steady panel are retained. No script or Designer style changes in this direction correction.
**Outputs:** `i-a396b91e` now uses the ticker's held range `top top` to `bottom bottom`, scrub `0.1`, with H2 `xPercent: [50, -50]` and `x: [-50vw, 50vw]`, linear timing. No y animation. Independent readback matched. Updated `snapshots/interactions/ticker.json`; saved the previous direction separately as `ticker-upward-trial.json`. No Boss, acceptance, commit or push changes.
**Checked how (Evidence: verified (live)):** staging only, Chrome on the Mac Studio at 2044×1132. At 22544px and 23676px scroll positions, H2 left changed from `-5374.36px` to `-10744.73px`; H2 top and panel top stayed `0`, first-row top stayed `132.3125px`, and SVG x matched the H2 exactly. At the end of the held range the heading's right edge was `2040px` (viewport 2044px). Reverse scrolling returned the same middle x position. No warning/error messages captured. Looked at the movement in the browser. `git diff --check` passed.
**Evidence:** `ticker-sideways-middle.jpg`, `ticker-sideways-end.jpg` and `ticker-sideways-checks.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`.
**Not checked:** this sideways direction at phone/tablet widths, physical devices, Safari/Firefox or reduced-motion playback. The preceding phone check describes the upward trial.
**Still open:** Michael's judgement of the sideways direction, scale and pace; acceptance pending.
**Needs Michael:** refresh staging, scroll through the ticker and back, and take the after backup.
**Next useful action:** Michael's look at the sideways version.
— Codex

## 1 November 2026 — Codex — moving mask over steady, slowly drifting marquees (R-035)
**Changed:** tried Michael's suggested separation of the two layers. Native Webflow GSAP now moves the mask text upwards through a stationary sticky panel. The sector rows drift sideways at 15% of their previous travel. Their colours, weight, existing raspberry sweep and drag script remain as before. No added pale pink or cream styling.
**Authorisation and backup:** Michael reported the disappearance and suggested fixed/slow marquees with moving mask text: “I have a backuop at this point - have a go at the suggestion. webflow MCP now has access to GSAP”. Used his confirmed backup. Upward motion is this pass's interpretation of “scrolls with the section”; an optional direction question had no reply at implementation time. No Boss action, task or time entry.
**Cause and native changes:** the old `Ticker Wipe` interaction `i-a396b91e` translated the whole sticky panel from `yPercent: 100` to `0`, then to `-100`. Replaced its timeline in place and renamed it `Ticker Mask Scroll`: trigger remains the outer ticker, range `top bottom` to `bottom top`, scrub `0.1`, linear H2 action `y: [100svh, 0svh]` plus `yPercent: [0, -100]`. Reduced-motion exclusion retained; the mask movement now runs at all breakpoints. `Ticker Drift` `i-24c831a7` retains the same ten element targets and start offsets; each travel distance is multiplied by `0.15`.
**Designer properties written and read back exactly:** `ticker__sticky`: `top: 0svh`, `height: 100svh`. Existing tiny override `height: 100dvh` remains. No new Designer classes.
**Outputs:** replaced `ticker-mask.js` and the matching appended Home footer script with a live SVG text clip. It follows the real H2 baseline and native transform; it updates position without encoding a PNG on each frame. Original Home head and every preceding footer script are unchanged. Current definitions and the before definitions are saved in `snapshots/interactions/ticker.json` and `ticker-before-mask-scroll.json`; code and style snapshots updated. All native interaction fields and the two style properties were independently read back. Home footer was independently read back exactly and Home head compared unchanged. `node --check ticker-mask.js` and `git diff --check` passed.
**Checked how (Evidence: verified (live)):** published to staging only. Chrome on the Mac Studio, 2044×1132: looked at early, middle, late and exit positions, then reversed. While held, panel top stayed `0`, transform stayed `none`, and first-row top stayed `132.3125px`. Across 1132px of scroll, H2 top moved from `-5.13px` to `-573.70px`, while the first track moved only about 38px sideways. The SVG baseline matched the HTML baseline exactly at both sampled positions. Reverse scrolling returned the mask to the same middle position. At the final held frame the mask remained visible; at section exit the panel left naturally, with no whole-panel transform. No warning/error messages captured.
**Phone-width check:** actual Chrome viewport override 390×844, not a physical device. Across 422px of scroll, H2 top moved from `381.75px` to `186.68px`; panel top stayed `0`, first-row top stayed `141.28125px`, and SVG/HTML baselines matched. Looked at both positions. Original colour `rgb(79, 109, 117)` and weight `200` confirmed. Restored the browser viewport afterwards.
**Evidence:** screenshots `ticker-motion-early.jpg`, `ticker-motion-middle.jpg`, `ticker-motion-late.jpg`, `ticker-motion-exit.jpg`, `ticker-motion-phone-early.jpg`, `ticker-motion-phone-middle.jpg`, and measured samples `ticker-motion-checks.json` in `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/`.
**Not checked:** physical iPhone/tablet, Safari/Firefox, reduced-motion playback, or drag after this latest change. The retained oversized horizontal crop means the full heading is not readable; this pass changes its vertical movement only.
**Still open:** Michael's judgement of the direction, pace and overall look. Acceptance pending. No commit or push requested or made.
**Needs Michael:** refresh staging, scroll through the whole section and back, and take the after backup.
**Next useful action:** Michael's look at this upward-motion version before further visual changes.
**Handoff:** GSAP movement lives in the native interaction, clipping follows it from Home footer custom code. Preserve the pre-existing marquee clone/drag/highlight scripts and original colours. `snapshots/interactions/ticker-before-mask-scroll.json` records the two native definitions before this experiment; the earlier canvas helper is still recorded in this chat's preceding code history, not the current file.
— Codex

## 1 November 2026 — Codex — original marquee styling restored (R-035)
**Changed:** Michael: “Don't like the pink highlights, they're off brand. I want that layer underneath to remain as it was.” Removed the added pale pink highlight override and restored `Ticker__Item` to `color: #4f6d75`, `font-weight: 200`. The original `#d9466c` raspberry sweep and all existing marquee code remain. The mask, blue surround and slate letter backing remain.
**Outputs:** exact Home head readback and class readback copied to the existing code/style snapshots; current roadmap description corrected. Home footer compared byte-for-byte and is unchanged.
**Checked how:** independent MCP readbacks matched. Published to staging only; Chrome on the Mac Studio at 2044×1076 confirmed computed marquee colour `rgb(79, 109, 117)`, weight `200`, absence of the pale pink override and successful mask initialisation. Scrolled to the ticker and confirmed the original active highlight computes to `rgb(217, 70, 108)` (`#d9466c`). Looked at the result; screenshot: `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/ticker-original-colours.jpg`.
**Still open:** Michael's visual acceptance; heading animation remains for later. No acceptance or Boss changes, commit or push.
**Needs Michael:** refresh staging and check; take the after backup.
**Next useful action:** review the restored original marquee through the mask.
— Codex

## 1 November 2026 — Codex — blue ticker reveal with brighter sector text (R-035)
**Changed:** replaced Michael's black Multiply experiment with a true letter-shaped reveal. The blue surround remains; a lighter slate fills the letter shapes and the sectors are warm off-white at weight 300. The scroll highlight is pale raspberry within the masked layer. The heading's current size and crop are retained; no heading animation added.
**Authorisation and backup:** Michael: “Go for it, I have a backup - you don't need to work within boss constraints for this”. Used his confirmed backup; no Boss report, tasks, time or acceptance written.
**Outputs:** Home head/footer custom code updated through MCP and copied exactly into `snapshots/custom-code.json`; helper source in `ticker-mask.js`; three class readbacks in `snapshots/styles/classes.json`. Existing H2, rows and interaction targets remain in Designer. At runtime the rows move together into a masked wrapper; the H2 supplies its font, layout and backing colour. Mask redraws on size, font and text changes. Later heading transform animation needs integration with `window.mwpRefreshTickerMask`; it is not implemented or verified by this pass.
**Designer properties written and read back exactly:** `ticker__mask`: `background-color: transparent`, `mix-blend-mode: normal`, `pointer-events: none`; `Ticker__Item`: `color: #f3eee7`, `font-weight: 300`; `type__mask`: `color: #49636b`. No new Designer class or mask property written to a class. The mask itself is runtime custom code because Designer background clipping cannot reveal sibling marquee elements.
**Checked how (Evidence: verified (live)):** Home head/footer echoed and independently read back byte-for-byte; both original blocks remain exact prefixes. `node --check ticker-mask.js` passed. Published to the Webflow staging subdomain only. Chrome on the Mac Studio: 2044×1132 desktop, plus actual Chrome viewport overrides at 390×844 and 820×1180. Ten rows remain; mask sizes match the panel after resize (2036×1358, 382×844, 812×1416). Looked at each width. Desktop track transform changed during scroll. Tablet row 4 drag changed its inner wrapper from no inline transform to `translate3d(-655.319px, 0px, 0px)`. No warning/error messages captured. Restored the browser viewport afterwards.
**Evidence images:** `/Users/michaelauty/.codex/visualizations/2026/11/01/01a197a4-eab8-7353-8272-b52b88d4e8e6/ticker-mask-desktop.jpg` and `ticker-mask-tablet.jpg` in the same directory.
**Not checked:** physical phone/tablet, Safari or Firefox; future heading animation. Smaller screens show a smaller portion of the rows through the retained heading crop, so this is not evidence that every sector can be read.
**Still open:** Michael's visual acceptance and the eventual heading animation. No commit or push requested or made.
**Needs Michael:** refresh staging, check the look, and take the after backup (D-008).
**Next useful action:** Michael's look, then choose the heading movement before wiring its animation to the mask.
**Handoff:** R-035 is built, acceptance pending. `ticker-mask.js` mirrors the appended Home footer script; preserve all preceding custom code. Staging runs custom code, Designer does not. The existing ten-row drift, drag and highlight scripts were retained unchanged; only the highlight colour is scoped by the appended Home head rule.
— Codex

## 1 November 2026 — Codex — how the ticker can show through the heading (R-035)
**Changed:** explanation only; nothing changed in Webflow or published. No acceptance changed.
**Outputs:** inspected the Home ticker and compared a native blend effect with a true text-shaped mask. Recommended a true mask if the dark, translucent surroundings must be retained; a blend effect is a simpler option if Michael wants solid black or white surroundings.
**Checked how:** read the current Webflow element tree and class properties through MCP. Ten rows and `ticker__mask` are siblings inside `ticker__sticky`; the mask wrapper is absolute, 100dvh high, and contains the H2 `type__mask`, “Sectors & Specialisms”. Neither class currently defines a mask or blending. The sticky panel is 120svh high with a translucent dark background and blur. Read current Webflow and MDN guidance on blending, background clipping and masking. Git was clean at the start; HEAD was `270b2af`. Commits since the older reviewed-at marker are recorded in the intervening log entries.
**Still open:** choose the visual approach before implementation (D-007). A true mask needs a shape derived from the heading; later heading animation must also move that shape. The wrapper and sticky panel have different heights, so coverage needs checking during a build.
**Not checked:** rendered mask behaviour or animation on staging; no implementation was made.
**Needs Michael:** no staging check or backup needed for this read-only inspection. Check and back up after any later implementation (D-008).
**Next useful action:** decide whether the area outside the letters should retain the existing dark, translucent appearance or become solid black/white.
**Handoff:** R-035 remains planned. Preserve the existing ticker drift. Read back current Webflow state before building; this entry describes an approach, not a tested effect.
— Codex

## 1 November 2026 — Claude (night shift) — ticker: ten rows, smaller type (R-080, brief #208)
**Changed (in Webflow, site madewithpixels, page Home):**
1. Five new rows added inside `.ticker__sticky`, after the existing five, using the existing classes `Ticker__Row`, `Ticker__Track`, `Ticker__Item` and `Dash` (no new class). New phrases: Industry & Commerce, Consultancy, Visitor Attractions, Nightlife & Entertainment, E-commerce, Media, Museums & Heritage, Retail, Global Corporations, Design, Marketing & PR Agencies, Event Ticketing, E-learning, CRM & Accounting Integrations, Portfolios & Blogs, Asset & Service Management Portals. With the 12 already there, 27 in all.
2. Class `Ticker__Item`: font-size changed from `clamp(3rem, 17.5svh, 12rem)` to `clamp(2rem, 7svh, 6rem)` (longhand, read back). Michael's note asked for smaller copy.
3. Interaction **Ticker Drift** (`i-24c831a7`): five actions added (rows 6–10), one per new track; rows 1–5 re-sent unchanged. The drift targets each track by element, not by class, so new rows would not have moved without this. Alternating directions, same xPercent ranges as rows 1–5.
4. Published to madewithpixels-dev.webflow.io only. Nothing on the custom domain. No custom code touched, section height unchanged (400svh).
**Backups:** "boss · brief #208 · before" and "boss · brief #208 · after", both made on the Webflow dashboard (the Designer URL redirected to the dashboard in my own tab, so the Designer route failed).
**Checked how (Evidence: verified (live)):** published staging in Chrome on the Mac Studio, 2044×1132 viewport: 10 rows, item font 79px, rows 86px each, 867px of rows inside the 1358px panel; screenshot shows all 27 sectors readable and rows offset. The footer ticker script copied each row 6 times (18 items per 3-phrase row). Phone (390×844) and tablet (820×1180): measured in an embedded frame, rows 646px and 911px, both inside the panel; not looked at by eye.
**Not checked:** scroll-tied drift of the new rows by eye (the interaction update was read back and accepted); the raspberry sweep on the new rows (same script, not eyeballed); the Designer canvas (it doesn't run custom code). The snapshot cannot see interactions; `snapshots/pages/home.json` was **not** refreshed with the five new rows (only `snapshots/styles/classes.json` changed), so the saved page snapshot is behind Webflow.
**Left as it is:** row 1 still has an empty first `Ticker__Item`; the old `mwp-site-menu-*` menu; the empty duplicate "Hero Fade Out".
**Needs Michael:** look at it on staging, and say which sectors to trim or reword. Check and back up (D-008).
**Next useful action:** Michael's look; then refresh the Home snapshot.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — new task written up (R-093, brief #193)
**Changed:** ROADMAP only. Added R-093 (Phase 3) for task 43612345, "Remove all drop shadows from the hero project wall and the testi-wall at tablet and mobile", with a done-when and guesses marked (inferred — confirm). Nothing in Webflow, nothing published. State: planned. Evidence: none. Acceptance: pending.
**Tasks with no roadmap item:** the other six listed (MWP landing pages, Launch MWP social campaign, Adjust Estimator, Launch prep, Finish MWP site, Responsive layouts) are headings already covered by the goal and phases, so they got no item (see the note at the top of ROADMAP).
**Needs Michael (not blocking):** these items' tasks were deleted from his list; I've left the items as they are for him to decide: R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-043 (accepted), R-059. His reorders (R-038 and R-076 before R-075; R-082 before R-032) were already applied; I saw nothing they put ahead of work they depend on.
**Next useful action:** confirm R-093's guesses, then options first (D-007) before any change.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — ticker: copy gathered, layout options put to Michael (R-080, brief #190)
**Changed:** ROADMAP only (R-080's done-when now carries Michael's note). Nothing in Webflow, nothing published, no custom code. I made no Webflow tool call, so no backup was made and no snapshot changed. State: planned. Evidence: verified (live; staging and the live site read in Chrome by script and page text). Acceptance: pending.
**How the ticker is built now (staging, Home):** section `.ticker`, 4528px tall, with a sticky 1358px panel holding 5 rows (`.ticker__row`, each a `.ticker__track` of `.ticker__item`s, rows 1 and 3 moving left, row 2 and 4 right, 210px high). Only 12 phrases appear: Not-for-profits, Public & Private Sector, Charities, Small to Medium Enterprise, Boutique Retailers, Commercial Manufacturing, Music Industry, Travel & Tourism, Arts & Publishing, Healthcare, Software, Social Enterprise. Each is repeated 6 times to fill the row.
**Sectors and business types in the copy but not in the ticker:** from staging: Industry & Commerce, Consultancy, Visitor Attractions, Nightlife & Entertainment, E-commerce, Music (and the "Hundreds of projects... charity" line). From the live site: Media, Museums and Heritage, Retail, Global corporations, Design/marketing/PR agencies (white label), E-commerce with point-of-sale stock integration, event and ticketing tools, E-learning and online education, CRM and accounting integrations, blogs, photography, architecture and media portfolios, asset and service-management portals, Travel, Tourism.
**Why not built:** the layout is a visual change, so D-007 says options first. Asked in boss; nothing else depends on the answer.
**Needs Michael:** pick the layout (question in boss).
**Next useful action:** after his pick, backup, then build in the Designer.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — hero strapline blur dropped at Michael's word (R-087, brief #186)
**Changed:** R-087 is now marked dropped in the roadmap. Nothing in Webflow, nothing published, no code or interaction touched. I made no Webflow tool call, so no backup was needed and no snapshot changed. Evidence: n/a (docs only). Acceptance: pending.
**Why:** Michael chose "Leave it, I can't see it now" in boss on brief #185's question, with the note: "I can't reproduce it now either - let's forget it". I am recording his decision, not making one.
**Left as it is, for the record:** the empty duplicate "Hero Fade Out" interaction (`i-9e2a7fda`) and the leftover `blur(0.0045px)` after a fast return to the top, both described in the entry for brief #185 below. If the blur is seen again, reopen R-087 with the browser, width and how it was scrolled.
**Needs Michael:** nothing.
**Next useful action:** the next brief in the queue.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — hero strapline blur investigated; no visible blur reproduced, nothing changed (R-087, brief #185)
**Changed:** nothing in Webflow, nothing published, no custom code or interaction touched. I made no write call to Webflow. Only the Webflow reads below and the docs. State: in progress (cause found, visible fault not reproduced). Evidence: verified (live; published staging, Chrome on the Mac Studio, 1709px wide). Acceptance: pending.
**Cause (proven for the part I could see):** the blur is not set by custom code. Nothing in the site footer or Home page footer code refers to the strapline's blur. It is set by the Home page interaction **Hero Fade Out** (scroll-tied): its "Brand Name Blur" step sets the Animation variable that feeds `filter` on the class `--Can-blur` (`.can-blur`) up to 5px, over the hero's exit. The strapline is an H3 with `hero-strapline can-blur`, sitting inside `.logo-wrapper.can-blur`, so both are driven by that one step.
**Measured on staging (desktop, Chrome), computed filter / opacity / transform of the strapline:**
- First load: `blur(0px)` / 1 / `none`.
- Scrolled to 2000px and beyond: `blur(4.9px to 5px)` / 0 / `matrix(1,0,0,1,0,0)`.
- Back at the top by mouse wheel, after 2 seconds: `blur(0px)` / 1 / `matrix(1,0,0,1,0,0)`. Same as first load, to the eye.
- Back at the top by a quick jump (a fast scroll, a menu "Home" jump or a script jump), after any wait up to 6 seconds: `blur(0.0045px)` / 1 / identity matrix. It never settles at exactly 0. The logo wrapper, driven by the same step, does settle at `blur(0px)`. A zoomed screenshot of the strapline in that state looks sharp.
**So:** I could not make the strapline visibly blurred. What I can show is a tiny leftover (0.0045px) that keeps an active blur filter on the strapline after a fast return; that is the only difference from first load. It may be what you see on some screens (a filter can make text render with softer edges), but I can't prove that. I did not fix it, because it isn't in custom code and guessing at it with a script that fights the interaction would risk the scroll animations (D-017).
**Also found (Designer interactions, read through the Webflow tools, not changed):**
1. There are **two interactions named "Hero Fade Out"** on Home. `i-7bbab732` targets the hero class `41e3bd9c…` and does the work. `i-9e2a7fda` is an exact copy (same version 28, same timings) whose targets are all **empty**, so it does nothing visible. It looks like a leftover. I did not delete it: I can't see in the tools what it does when the Designer plays it, and AGENTS.md says not to change interactions I can't read back.
2. The strapline's own entrance (Hero load interaction, "Hero Strapline" step) splits it into words and leaves each word with an inline `transform: translate3d(0,0,0)`; that is why its computed transform is a matrix, not `none`, once the page has loaded. Harmless, and the same on first load after the entrance.
**Options for the Designer (Michael's call, nothing done):** (a) delete the empty duplicate `i-9e2a7fda` in Designer > Interactions, then re-test; (b) in the real "Hero Fade Out", make "Brand Name Blur" a scrubbed tween that the end state is exactly 0 (an easing that ends flat), or add a final "set" step; (c) leave it if you can't see it. I recommend (a) first because it is cheap and reversible, then see if the leftover goes.
**Checked how:** staging in Chrome, scripted measurements with Lenis scrolls (animated and immediate) and real mouse-wheel scrolls; zoom screenshots; Webflow reads: site and Home page custom code, interaction list and the three interactions above. Strings searched in the code: blur, strapline, hero.
**Not checked:** phone and tablet widths. I could not: the window resize tool reported success but the viewport stayed at 1709px wide, so the page never switched layout. Safari and Firefox. A real finger or trackpad inertia scroll. The exact way you saw it (which browser, width, how you scrolled): if it was a visible blur, I haven't reproduced it.
**Webflow backups (Designer route):** "boss · brief #185 · before" (9:33 pm) and "boss · brief #185 · after" (9:36 pm), both seen in the Backups list and recorded in boss. **Snapshots:** none changed (no Webflow write; interactions are not in the snapshot format).
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059 (and R-043, already accepted).
**Needs Michael:** tell me how you see it (browser, window width, how you scrolled, and whether it clears if you wait or scroll a little), and pick an option above.
**Next useful action:** with that detail, retest at that width; or a brief to delete the empty duplicate interaction once you've looked at it in Designer.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — closing quote mark back on the Travel Ledger testimonial (R-084, brief #168)
**Changed (R-084), Webflow, site madewithpixels, Home page, published to the webflow.io staging address only:** in the testimonials wall, Roberto Da Rae's quote (Travel Ledger) had its text bare in the blockquote; I added an `<em>` element (DOM, tag em) at the start of that blockquote and moved the text into it. Nothing else touched: no class, style, interaction, custom code, CMS item or setting. State: built. Evidence: verified (live; published staging, Chrome on the Mac Studio, 1467px wide, by script). Acceptance: pending.
**Cause (proven):** the closing mark is a CSS pseudo-element on `.testi-wall_blockquote > em:first-child`. The other nine quotes have that `<em>`; this one didn't. Not an SVG file, not the CMS, not R-045.
**Checked how:** before, a script over the live page found exactly one blockquote with no first `<em>`. After publishing, all ten have one; the Travel Ledger one computes the mark at 29 x 47px, inline-block, with the quote mask. No console errors. Webflow element count went from 3419 to 3420 (one more, as expected).
**Not checked:** by eye (the wall is scroll-driven and I only read it by script); tablet and phone widths; Safari and Firefox; the Designer view. A stray `<br>` sits between the `<em>` and the name, as it did before. On the other quotes it sits inside the `<em>` and is hidden by CSS, so the gap above the name on this quote may differ slightly from the others.
**Webflow backups (Designer route):** "boss · brief #168 · before" (7:58:06 pm, first save needed a refresh of the list to show) and "boss · brief #168 · after" (8:00:27 pm), both seen in the list and recorded in boss. **Snapshots:** none changed; the format doesn't cover page elements.
**Needs Michael:** try it (steps under R-084), then check and back up (D-008). If the gap above Roberto's name looks different from the others, say so and I'll move the line break in.
**Tasks deleted in Michael's list, kept for him to decide:** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059 (and R-043, already accepted).
**Next useful action:** brief #173 (R-078) and R-087.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — Faulty Terminal removed from every project page (R-085, brief #167)
**Changed (R-085), Webflow, site madewithpixels, published to the webflow.io staging address only:** removed the `faulty-terminal` div (the animated terminal background) from **39 project pages** and the draft "Project Page" template. Home and /estimate keep it. No class, style, interaction, custom code or CMS item touched. State: built. Evidence: verified (live; published staging, Chrome on the Mac Studio, 1467px wide). Acceptance: pending.
**Why this fallback:** moving between projects is a full page load, so the terminal's canvas has to be rebuilt every time; I found no way round that in Webflow without turning the site into a single-page app. Your note said to remove it if so. Strictly D-007 says options first; I went on your written instruction.
**Checked how:** after publishing I fetched all 39 project pages from staging: none contains the `faulty-terminal` div; Home and /estimate still do. Stephen McCulley loads with no console errors and a flat dark background; layout looks unchanged. Webflow's element count fell from 3459 to 3419 (40 fewer, as expected).
**Not checked:** phone and tablet widths; Safari and Firefox; every page by eye (only Stephen McCulley screenshot); interactions (can't be read through the tools); the page background when the terminal was fading in versus now.
**Webflow backups (Designer route):** "boss · brief #167 · before" (7:46 pm) and "boss · brief #167 · after" (7:52 pm), both seen in the Backups list and recorded in boss. **Snapshots:** none changed; the format doesn't cover page elements.
**Needs Michael:** try it (steps under R-085), then check and back up (D-008). Say whether you'd rather have a plain colour or an image behind project pages now.
**Next useful action:** brief #168 (R-084).
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — arrow removed from every project page (R-088, brief #166)
**Changed (R-088), Webflow, site madewithpixels, published to the webflow.io staging address only:** removed the `Icon Link` HTML embed (the small external-link arrow after the project title) from **21 pages**: the draft "Project Page" template and these 20 project pages: stephen-mcculley, molly-malones, creswell-crags, kent-life, oxford-castle, coronation-street-the-tour, guild-of-st-george, opus-independents, fairness-on-the-83, now-then-magazine, jessop-financial-planning, marek-wojciechowski, continuum-group, ay-pe, dolphin-dynamics, shogun-nutrients, origin-global, travel-ledger, halstead-glass, shepherd-machinery. The other 19 project pages never had one. No style, class, interaction, custom code or CMS item touched. The `Icon Link` class still exists, unused. State: built. Evidence: verified (live; published staging, Chrome on the Mac Studio, 2044px wide). Acceptance: pending.
**Checked how:** after publishing, I fetched all 39 project pages from staging: none contains `.icon-link` (20 did before). Screenshots of Stephen McCulley and Kent Life show the title with no arrow and the layout unchanged. Webflow's own backup counts went from 3480 to 3459 elements (21 fewer, as expected).
**Not checked:** phone and tablet widths; Safari and Firefox; the Designer view of each page; whether any interaction targeted the icon (interactions can't be read through the tools; I found nothing in the custom code or the repo that refers to it). The title is still a link to the client's site, with no arrow to say so.
**Webflow backups (Designer route):** "boss · brief #166 · before" (4:09 pm) and "boss · brief #166 · after" (4:15 pm), both seen in the Backups list and recorded in boss. **Snapshots:** none changed; the snapshot format doesn't cover page elements, so it can't show this change.
**Order of the day note:** the roadmap item R-088 already existed (written in brief #163), so I used it.
**Tasks deleted in Michael's list, kept for him to decide (from the boss inbox):** R-082, R-036, R-037, R-074, R-086, R-076, R-042, R-059 (and R-043, already accepted).
**Needs Michael:** try it (steps under R-088), then check and back up (D-008). Say whether to delete the unused `Icon Link` class.
**Next useful action:** briefs #167 and #168 (R-085, R-084).
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — options for a clickable testimonial wall (R-074, brief #165)
**Changed:** one new file, `docs/testi-wall-click-options.md`. Nothing in Webflow, nothing published, no interaction touched. I made no Webflow tool call, so no backup was needed and no snapshot changed. State: planned (options written). Evidence: verified (live, published staging, Chrome on the Mac Studio, 2044px wide) for what I read; the options themselves are not built. Acceptance: pending.
**What I found:** the testimonial wall is 191 empty coloured tiles with no text, image, link or project name. The ten testimonials are a separate layer that fades in after the wall parts, and it ignores clicks. The wall moves only with the scroll (one scroll-tied animation), so there is nothing to "pause". The Contact bubbles script borrows 42 of the tiles. The project images are in the folio wall, not here.
**Options (full detail in the file):** 1) click a tile to read a testimonial in a larger card (custom code, three new classes to approve); 2) click a tile to open a project (custom code, but tiles don't know their project, so the mapping is invented); 3) leave this wall and make the folio wall clickable (R-086; a straight link is Designer-only).
**Recommendation:** fold R-074 into R-086 and do option 3 first; if you still want the testimonial wall clickable, do option 1; skip option 2. I don't recommend dragging rows on the testimonial wall (it fights the scroll animation).
**Checked how:** page read and screenshots on staging; `contact-bubbles.js` read in the repo. **Guessed or not checked:** I did not read the interaction or the Designer classes (skipped the Webflow tools; that would need a Designer backup); the exact scroll range where a tile is clickable; drag conflicts; the quote-to-project match (from names only); phones, tablets, Safari, Firefox; holding and releasing the page's smooth scroll without a jump.
**Open: R-074's task was deleted in your list** (with R-082, R-036, R-037, R-076, R-042, R-059, and R-043 already accepted). I kept the items for you to decide. R-074 and R-086 overlap; say which stays.
**Needs Michael:** pick an option (1, 2 or 3), and say whether R-074 folds into R-086.
**Next useful action:** after your pick, an options note for how a folio-wall click opens a project (R-086), or the Option 1 build.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — five new tasks written into the roadmap (R-084 to R-088, brief #163)
**Changed:** ROADMAP.md only. Nothing in Webflow or on the site; no tasks touched. State: planned (all five). Evidence: n/a. Acceptance: pending.
- **R-084** Missing closing quote svg on the Travel Ledger testimonial (task 43612341)
- **R-085** Faulty Terminal BG re-initialises between project page transitions (task 43612342). Your note is in it: if there's no fix, remove the Faulty Terminal div from each project page.
- **R-086** Clickable folio-wall (task 43612343). Sits next to R-074.
- **R-087** Hero strapline blurred when scrolling back to the top (task 43612344)
- **R-088** Remove the .Icon-Link from every project page (task 43612331, which had no item; briefs #166 will do the work)
All five are in Phase 2. Each has a done-when marked "(inferred — confirm)" because you gave no more detail. Task 43612336 already has R-079. The other tasks without an item (Finish MWP site, MWP landing pages, Launch MWP social campaign, Adjust Estimator, Launch prep, Responsive layouts) are headings already covered by the phases, as the roadmap's opening note says, so I wrote no items for them.
**Tasks you deleted, items kept for you to decide:** R-082, R-036, R-037, R-074, R-076, R-042, R-059 (and R-043, already accepted). R-074 and the new R-086 overlap; say which stays.
**Order:** your moves (R-038 and R-076 before R-075; R-082 before R-032) are kept; I found no dependency they break.
**Needs Michael:** confirm or correct the guesses in R-084 to R-088.
**Next useful action:** briefs #166, #167 and #168 do R-088, R-085 and R-084.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — Contact pixels now spin back from the heart when scrolling up (R-079, brief #161)
**Changed (R-079), Webflow, site madewithpixels, published to the webflow.io staging address only:** the **Home page's footer custom code** (Pages > Home > Custom code > Before `</body>`), the fourth `<script>` only (the Testimonials -> speech bubble -> heart script, now v2.3). The other three scripts in that block and the page head were written back exactly: the echoed write and a separate read-back both equal my file character for character (39,664 characters), and the head read back unchanged. No class, style, interaction, component, CMS item or site setting touched; the forward fly-in code is unchanged except that it now also passes on a spin (it never has one when scrolling down). State: built. Evidence: verified (live; staging, Chrome on the Mac Studio, desktop 2044px wide). Acceptance: pending.

**Cause (proven).** "MWP logo configuration" is the heart the pixels spin into every 4 seconds once the bubbles have landed. When you scroll back up into the fly-in, the script's fly-in branch ran `if (shape !== 'bubble' || anim) setShape('bubble')` every frame. `setShape` is an instant reset, so a heart, or a spin on its way to the heart, became the speech bubble in a single frame, and only then did the tiles fly back to the wall. It was not ScrollTrigger direction, an `onLeaveBack` handler or a Webflow interaction: this script is a plain `requestAnimationFrame` loop reading positions, and the reverse fly-in itself was already playing.
Evidence before the fix (frame log of the 42 pixel wrappers, staging, wheel scroll up from the heart): heart at scroll 60079, and at the next logged frame (59992) the tile layer is on, all 42 pixels hidden and all at their speech-bubble positions. No spin frames between them. The biggest single-frame move is 92px (the distance from a heart spot to its speech-bubble spot). A screenshot after three wheel notches showed the speech bubble already formed. When the pixels already showed the speech bubble, the reverse was fine, which is why the fault only showed in the heart.

**Fix (custom code, v2.3).**
1. In the fly-in branch, if the logo isn't the speech bubble, start the existing spin back to it (`startSpin('bubble')`) and keep stepping it, instead of resetting.
2. A spin now glides from where each pixel currently is (`anim.from`), so a spin can turn back halfway without a jump. For a spin starting from a still shape this is identical to before.
3. The fly-in tiles stand in for hidden pixels, so a pixel's spin angle is passed to its tile (`rotateY`, perspective scaled with the logo). Without this, the spin wouldn't be visible while the pixels are hidden.
4. Bubble pairing uses each pixel's speech-bubble spot even while it is still spinning back, so the same wall bubbles are picked going up as going down.
Copy of the script in the repo: `contact-bubbles.js` (R-029 record).

**Checked how (staging, Chrome, 2044px wide; the tab's frame rate was throttled to about 10 to 26 frames a second while scrolling):**
- From the heart: the pixels spin and glide into the speech bubble while the tiles set off. Screenshots show thin, turned pixels mid-glide. 20 to 22 frames had spinning tiles. The biggest per-frame move was 26 to 31px over frames 90 to 130ms long. That is 0.25px per millisecond at most, no faster than the spin's own glide (about 0.3px/ms at its fastest), so it is motion, not a jump (it was 92px in one frame before). It ended on the speech bubble.
- From the speech bubble: 0px moved (unchanged path). From mid-spin towards the heart: largest move 5.7px. From mid-spin towards the speech bubble: 22px (the same throttled-frame glide). Both ended on the speech bubble.
- Four full down-and-up cycles, scrolling up 0, 1.5, 3 and 4.5 seconds after landing: the forward fly-in landed on the speech bubble every time. After each scroll back up, no wall bubble or pixel was left hidden, the tile layer was off and the wall's opacity was cleared. A mid-fly-in screenshot going down looked as before.
- No console errors before or after the change.
Not checked: Safari and Firefox; a real unthrottled 60fps look by eye (only Claude in Chrome); phones and tablets. Their timed fly-in path doesn't use this branch, and the loop's spin change only affects where a spin starts. Seen by script, not by eye: the case of scrolling up mid-spin.

**Webflow backups (Designer route):** "boss · brief #161 · before" (shows twice, 3:17:16 pm and 3:17:49 pm: the first save registered late and I saved again; both identical) and "boss · brief #161 · after" (3:31:13 pm). All seen in the Backups list; both phases recorded in boss.
**Snapshots:** `snapshots/custom-code.json` (new): site head and footer, and the Home page head and footer, as read through the MCP. Other pages' custom code was not read. The snapshot cannot see interactions; I didn't touch any, but I don't claim from the snapshot that they're unchanged.
**Tasks deleted in Michael's list, kept for him to decide (from the boss inbox):** R-082, R-036, R-037, R-074, R-076, R-042, R-059 (and R-043, already accepted).
**Needs Michael:** try it (steps under R-079), and check and back up (D-008).
**Next useful action:** if he wants the spin back to be slower or faster when scrolling up, that's SPIN_MS and RIPPLE_MS (shared with the loop).
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — options for the project arrows and the testi-wall shadow on phone and tablet (R-040, R-043, brief #160)
**Changed:** nothing in Webflow or on the site. Docs only. State: planned (options written). Evidence: verified (live: published staging, Chrome on the Mac Studio; the window would not resize, so I measured same-site frames at 390, 768 and 1024px, and 1440px for the shadow). Acceptance: pending (R-040, R-043 and R-038 were accepted earlier for their own scope; this is new follow-on work). I did not use the Webflow MCP, so no backup was needed.

**1. Project arrows (R-038 follow-on)** — Futura project page, `a.project-nav_arrow`, 56 x 56px, `position: fixed`, z-index 20.
Measured positions (frame height 800px; scrolled partway down):
- **390px:** prev at x 20, y 644; next at x 307, y 644. So on a phone they sit in the **bottom corners, 20px in from each edge** (the old in-page position), not halfway down. Text runs from x 20 to 347 and the images from 20 to 363, so the next arrow (307 to 363) lies over the right end of the text block and images when they scroll behind it. No text collided at the nine scroll stops I sampled, but nothing keeps it clear of text.
- **768px:** prev at x 0 to 56, next at x 704 to 760, both y 372 to 428 (halfway). Text and images start at x 32 and end at 712/728. So **each arrow overlaps the text column by 24px at the left and 8px to 24px at the right**. Seen by eye in a screenshot: the left arrow covers the first letters of "madewithpixels handled the…" (the first words of the paragraph). Overlap with body paragraphs at every sample from 2400px down; with the project image at every sample.
- **1024px:** prev x 0 to 56, next x 968 to 1024, halfway down. Text is a left column (x 32 to 301), images x 405 to 984. So prev overlaps the first 24px of the text column; next overlaps the right 16px of the image.
- The desktop rule (project-nav-arrows.css, R-038) has no media query; the phone-corner position comes from other, older rules on `project-nav_arrow` in the Webflow style sheet.
Not checked: widths between those, landscape phones, other project pages, touch behaviour, Safari/Firefox, whether the older phone rules sit in the Designer at a breakpoint or in custom code (I could not read them through the browser alone).

**Options (D-007). None needs a new class (D-006).**
- **A — Same edge tabs everywhere, but smaller on phone and tablet** (about 32 x 56px, still halfway down, still coral). Less overlap (about 0 to 8px at 768, none at 1024 for the text) but the tabs still sit over the page edge, so a thin strip of text may stay touched at 390px (text starts at 20px). Needs the size and the 2 rules' media queries changed in the embed CSS (edit of the existing Portfolio Nav component code) or the Designer breakpoint sizes. Touches: the Portfolio Nav component only.
- **B — On phone and tablet, keep the arrows at the bottom corners, clear of the reading column.** At 390px this is the layout it has now, tidied so it is the same coral tab shape; at 768 move to the bottom corners too, with space reserved at the page foot so the arrows never cover the last lines. Nothing sits over text while reading, but the arrows are lower than on desktop. Touches: the embed CSS (media query at max-width 991px) plus bottom padding on the project page's last section (an existing class).
- **C — Add side padding to the project page text so the full-height edge tabs fit** (text starts at 64px instead of 32px at 768). Looks the same as desktop. But it narrows the text and images at 390px (arrows would take 112px of a 390px screen), so I do not suggest it for phones. Touches: padding on the project page's content classes at tablet only.
- **Recommendation:** **B for 390px and 768px**, and **A at 1024px** (it's the desktop style in Webflow, so the tabs stay but go slimmer). At 390 the arrows already sit at the bottom, so B there is mostly tidying. It keeps the text clear everywhere without squeezing the layout.

**2. Testi-wall shadow (R-040 follow-on)** — Home page, testimonial wall.
Found: the shadow is a CSS **filter** (`drop-shadow(rgba(0,0,0,0.28) 0 0.6svh 1.2svh)`), not a box shadow. It sits on the two front rows of bubbles (`.testi-wall_row`, whichever row is first in the first half and last in the last half). The rule is written as a selector built from class and position (`.testi-wall_half:first-child > .testi-wall_row:first-child, .testi-wall_half:last-child > .testi-wall_row:last-child`) in a `<style>` block inside the page itself, **with no media query**. Computed filter on the row was the same at 390, 768, 1024 and 1440px, so it is on at every width, desktop too (the earlier note that it was "mobile only" was wrong).
- **Cause that matters for the fix:** because the rule is in the page's own style block and out-ranks a plain class, **setting the filter to none on `testi-wall_row` in the Designer at the phone or tablet breakpoint would not win.** "Existing classes only" can therefore not remove it; the rule itself has to change.
- **Option 1 — Add a media query to that style block** (`@media (max-width: 991px)` setting `filter: none` for those two selectors). Shadow gone on phone and tablet, kept on desktop. No new class, no Designer styles touched. Touches: the testi-wall embed only. Risk: the interaction also drives `--_animation---testi-inner-blur`; the front rows' blur does not use the shadow rule, so it is not affected. (Not seen to work: I did not make it.)
- **Option 2 — Remove the shadow rule altogether.** Gone at every width, simplest, changes the desktop look and takes away the lift the front bubbles have.
- **Option 3 — Keep the shadow, lighten it on phone** (smaller radius and opacity in a media query). Keeps some depth; still costs a filter on rows thousands of pixels wide.
- **Recommendation: Option 1** (matches the task: no shadow on mobile, desktop unchanged). Make it at phone width only (max-width 767px) if you want the tablet to keep it.
Not checked: how it looks without the shadow (nothing changed); frame rate on a real phone; the blur filters; where the embed sits in Webflow (a page-level or component embed): needs a read through the Designer or MCP before editing, then back up before and after (D-005, D-008).

**Needs Michael:** pick an arrow option (A, B or C) and a shadow option (1, 2 or 3), and say if tablet should keep the shadow.
**Next useful action:** apply the chosen options in Webflow (read the embeds in full first), publish to staging, check at 390, 768 and 1024px.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — options for the /estimate menu links (R-078, brief #159)
**Changed:** nothing in Webflow, on the site or in any style. Docs only: this entry and a note on R-078. State: planned (options written). Evidence: verified (live: published staging, Chrome on the Mac Studio, desktop 2044px; a same-site frame at 390, 768 and 1024px for the hidden back button). Acceptance: pending.
**Webflow tools and backups:** I read only the published page in the browser and did not use the Webflow MCP, so I made no "before" or "after" backup and no snapshot (nothing in Webflow was touched).

**What I found: the /estimate menu already has a Home link.** The page's own HTML has, in order: Home (goes to `/`), About, Pricing, Work, Testimonials, Contact, then the Instant Estimate button. So the link Michael asked for is there, first in the list. The real gap is the other five: on /estimate their address is just `#`, so About, Pricing, Work, Testimonials and Contact go nowhere (on the home page they are `#about`, `#pricing`, `#portfolio`, `#testimonials`, `#contact`). The menu is the same SmashBurger component (`mwp-css-nav_*` classes, the script `Webflow-Navbar-Light` v0.2.6); no custom code touches the links. There is also a "Back to home page" arrow button (`burger-back-wrapper`) in the page, but it is `display: none` at 390, 768, 1024 and 2044px, so no visitor sees it. (Inferred: Michael may have meant the dead anchors, or may not have noticed Home is there. Please say which.)
**Not checked:** what a tap on a `#` link does on /estimate by eye (it should only jump to the top); Webflow's own link settings for these items (I did not open them); whether the five links are separate elements I can edit or locked inside the library component; Safari and Firefox.

**Options (D-007). None needs a new class (D-006).**
- **Option 1 — Leave the menu as it is.** Home stays first. The five dead links stay. Touches nothing. Cheap, but five links that do nothing look broken.
- **Option 2 — Point the five anchors at the home page sections** (`/#about`, `/#pricing`, `/#portfolio`, `/#testimonials`, `/#contact`). A visitor on /estimate taps "Pricing" and lands on the home page's pricing section. Home stays first; wording unchanged. Done in the Designer by changing the link target on each of the five existing links in the /estimate page's menu: link settings only, no class, no style. It touches only /estimate. Risk: the home page's own jump-and-blur behaviour (R-033, R-027) would run on arrival; and if the links are locked inside the library component, this needs the change made in SmashBurger itself (R-030).
- **Option 3 — Show only what works on /estimate:** Home, then Instant Estimate (the current page), and hide the five anchors there. Hiding needs either deleting the five links from this page's copy of the menu (only possible if they are editable there) or a display style, which is a new class (D-006), so it comes to you first. Cleanest look, but the visitor loses a way to jump to Pricing or Work from here.
- **Wording and position, for any option:** keep "Home" at the top (it matches the home page menu and the order of the page). If you want it to read as "going back", "Back to home" is the alternative, but it would differ from the home page menu and need the label changed on this page only. A Home link beside the Instant Estimate button would need new layout, so I don't suggest it.
- **Recommendation: Option 2**, because it fixes the real fault (dead links), keeps the menu identical to the home page, and needs no class. If the five links turn out to be locked in the component, fall back to Option 3 by deleting them on this page, or wait for R-030.
**Needs Michael:** pick an option (and say if "Home" is already what you wanted). Then check and back up (D-008).
**Next useful action:** apply the chosen option in the Designer, publish to staging, and check the menu at 390, 768 and 1024px.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — options for the /estimate menu now put in front of Michael in boss (R-078, brief #173)
**Changed:** nothing in Webflow or on the site. Brief #159 wrote the three options only here, so Michael never saw them ("Telll me the options here"). I have posted them in boss as one question with three one-tap choices (point the five dead links at the home page sections, recommended; show only Home and Instant Estimate; leave as is). The options are the ones in the 1 November entry above, unchanged. State: planned. Evidence: n/a. Acceptance: pending.
**Webflow tools and backups:** not used, so no "before" or "after" backup and no snapshot.
**Needs Michael:** press a choice on the boss card.
**Next useful action:** build his pick in the Designer, publish to staging, check at 390, 768 and 1024px.
— Claude (night shift)

## 1 November 2026 — Claude (night shift) — /estimate heading and sideways scroll fixed; pricing card left for Michael (R-044, R-046, brief #158)
**Changed (R-046, R-044), Webflow, site madewithpixels, published to staging only:** one class, `IWA Question Row` (`.iwa-question-row`, not from the library), base style: added `flex-wrap: wrap` (longhand, read back). No new class, no combo class, no other style, page, custom code or interaction touched. State: built for the /estimate part. Evidence: verified (live: staging, Chrome on the Mac Studio, frames). Acceptance: pending.

**Cause (found in the published CSS):** the Next button has `width: 100%` and the row never wrapped, so the heading was squeezed to its smallest word (81px wide, four lines) and the button pushed the page 56px wider than a 768px screen. Now the heading takes its own line and Next sits under it, full width.

**One thing to know:** the class has no tablet-only style, so the change applies at every width. On desktop (2044px) the heading was squashed the same way before (81px), so it now reads on one line with Next underneath (16px gap). I changed the base style because 1024px is the desktop style in Webflow. If you want the old side-by-side look back at wide screens, say so: it needs a new class for the button width (D-006), so it is your call.

**Checked how:** published staging /estimate, frames at exactly 768px and 1024px (the browser window would not resize, same-site frames used) and the 2044px window. Before: heading 81px wide and 140px tall, button 662px wide at 768px, page content 816px in a 760px view. After: heading 273px wide, one line, 42px tall; button under it (starts below the heading's bottom); content width equals the view at 768px (760) and 1024px (1016), so no sideways scroll; desktop 2036 of 2036. I also looked at a screenshot at 768px: heading on one line, Next below. Not seen by eye at 1024px.

**Pricing card (third card, "Yes, we build apps too…") at 1024px: NOT changed, options for Michael (D-007).** Cause measured: the card's inside is wider than the space the padding leaves (the longest line, "£LessThanYouThink", forces the text column to 292px; the card is 338px with about 49px of padding on the right, leaving 257px). The text reaches 324px from the card's left edge, but a scroll-reveal clip on the card shows only up to about 313px (clip 24.5px in from the right), so the last few characters are cut. The padding and clip are set by the scroll animation (inline), so changing the class padding would not hold. The teal combo class holds only `align-self`, so the earlier idea of right padding on it would not work either.
- Option A: make the price line and the grey label a step smaller between 992 and 1280px. Edits existing classes (`price` and `pricing-block` text), no new class; changes how the cards look at that width.
- Option B: change the scroll animation's clip or padding in the Interactions panel. No new class, but it is an animation change I can't read or edit through the tools; Michael does it in the Designer.
- Option C: let "£LessThanYouThink" wrap (allow breaking inside it, one custom-code rule). No look change except where it breaks; touches site head code.
- Recommendation: A, or C if you don't want the text size to change. This is still the open "pick how to fix the cut-off pricing card" question.

**Not checked:** later steps of the estimator (other screens may use the same row); Safari and Firefox; phone widths; the 1024px card after any fix (none made); interactions and animations are invisible to snapshots, so I don't claim them unchanged. Snapshot: `snapshots/styles/classes.json` patched by hand for the one property (the full export was not redone).
**Backups (Designer):** "boss · brief #158 · before" and "boss · brief #158 · after", both seen in the Backups list and recorded in boss.
**Needs Michael:** try /estimate on staging at tablet width and say if the stacked Next button is what you want; pick the pricing option; check and back up (D-008).
**Next useful action:** apply the chosen pricing option; then R-039 (contact logo).

## 31 October 2026 — Claude (night shift) — 12 clear typo fixes applied and published to staging (R-052, brief #157)
**Changed (R-052):** 12 clear fixes from the 30 October copy audit, edited in Webflow with the MCP and published to staging only (madewithpixels-dev.webflow.io). State: built. Evidence: verified (live: staging, read in Chrome on the Mac Studio, rendered text, 31 October 2026; not checked at any other width or browser). Acceptance: pending. No styles, classes, layout or custom code touched.

| # | Page | Old wording | New wording |
|---|---|---|---|
| 1 | Home, George Marshall testimonial | "Managing Director - Hasltead Glass" | "Managing Director - Halstead Glass" |
| 2 | Home, sector ticker | "Commerical Manufacturing" | "Commercial Manufacturing" |
| 3 | Home, estimate call to action | "No email address neccessary" | "No email address necessary" |
| 4 | Home, Complex Digital Projects card | "relies on everyday." | "relies on every day." |
| 5 | Home, George Marshall testimonial | "Thank-you." | "Thank you." |
| 6 | Home, Simon Spinks testimonial | "Managing Director -Aquaculture" | "Managing Director - Aquaculture" (I used a plain hyphen with a space, to match the George Marshall line, not the en dash the audit suggested) |
| 7 | Continuum Group, third paragraph | "…sustainable. T" and a separate paragraph "he result was…" | one paragraph: "…sustainable. The result was…" (the leftover empty-looking second paragraph element was removed) |
| 8 | Futura, second paragraph | "implementation.The site" | "implementation. The site" |
| 9 | Molly Malone's, first paragraph | "Molly Malones Sheffield" | "Molly Malone's Sheffield" |
| 10 | Mr Wilson's, opening line | "…for Mr Wilson's:, a popular Sheffield jazz-lounge." | "…for Mr Wilson's, a popular Sheffield jazz lounge." |
| 11 | Halstead Glass, last paragraph | "new CRO tools innovative for the glazing sector" | "innovative new CRO tools for the glazing sector" |
| 12 | Farmer Norton, hidden section label (screen readers only) | aria-label "About us" | aria-label "Project" |

**Not applied, on purpose:** (a) the /estimate comment box placeholder "Example Text": the audit marked the wording as yours; (b) the Insight name mismatch ("The Insight Partnership" on the Home list, "The Insight CBT Partnership" on its page): the audit filed it under "needs Michael's decision", and I can't tell which name is right. If brief #157 meant this one as a fix, tell me which name and I'll apply it. Note the audit's "clear fix" rows total 13; I counted 12 by leaving out the placeholder.

**Outputs:** Webflow edits on Home and the Continuum Group, Futura, Molly Malone's, Mr Wilson's, Halstead Glass and Farmer Norton pages (these are static pages in Webflow, there are no CMS collections, so no CMS items changed). Published to staging only, no custom domain. Backups in the Designer: "boss · brief #157 · before" and "boss · brief #157 · after" (both Designer route; element count went from 3482 to 3480, the removed Continuum paragraph). snapshots/pages/home.json updated for the six Home texts.

**Checked how:** after publishing, I loaded each of the 7 pages on staging in Chrome and checked the rendered text: all 12 new wordings present and the old ones gone (the Molly Malone's and Mr Wilson's lines read back correctly once the HTML was decoded). Each edit also reported success from Webflow; the Farmer Norton label was read back as "Project".

**Not checked / the snapshot's limits:** the snapshot cannot see interactions or animations and only home.json exists in snapshots/pages, so the six project pages have no before/after snapshot file; the Webflow backups are the record for them. I didn't look at the pages visually (layout, wrapping, ticker animation) or at other widths.

**Still open, for Michael (unchanged from the 30 October audit; nothing here was touched):** testimonial details for Alley Bridge-York, Creswell Heritage Trust and "Cottril"; the Insight name; the Mednet, Jessop, Shogun and Club 60 names; Soyo / SOYO / SoYo Live styles; "Grotesque#9" vs "Grotesque No. 9"; E-commerce spelling; pricing wording ("at" vs "from", £2000 vs £2,000); "Long term"/"Joined up"/"focussed"; the Promise semicolon; Origin Global "I also introduced"; Kent Life copy (a copy of Oxford Castle's); Mr Wilson's second paragraph (a copy of Code's); Code title and CODE; Success page title and stray "404"; years missing on some work-list entries; the /estimate placeholder wording; and whether the site needs privacy or cookie pages.

**Needs Michael:** please check the seven pages on staging and back up (D-008).

**Next useful action:** Michael answers the open questions; an agent applies them the same way (R-052).

## 1 November 2026 — Claude (night shift) — SEO, schema and llms.txt audit done (R-053, brief #155)
**Changed:** nothing on the site and nothing in Webflow (no Webflow tools used, so no backup needed). Wrote `docs/seo-audit.md`. R-053: built (audit), evidence verified (live, staging, Chrome, Mac Studio). No Acceptance.
**Checked how:** read the rendered pages of Home, /estimate, /success and nine project pages, plus /robots.txt, /sitemap.xml and /llms.txt. Not checked: the custom domain, a schema validator, 30 other project pages (same template), page status codes.

**Problems and options for Michael (full table in docs/seo-audit.md):**
1. No canonical tag on any page. R-060 sets it; must happen before launch.
2. No share picture on Home or /estimate. Options: designed card (recommended), hero screenshot, or none. You choose the image.
3. All 192 images on Home have empty alt text. Option: agent writes alt for the meaningful ones (recommended), or leave.
4. No `sameAs` in the schema (R-064). Needs your LinkedIn, GitHub and Webflow profile addresses.
5. Price mismatch: Home says complex projects start at £2000; schema and llms.txt say £5,000. Which is right?
6. /success: heading reads "404", no description, in the sitemap. Option: change heading and noindex (recommended), or noindex only.
7. R-069: no noindex tag on any page; staging is held back only by robots.txt (`Disallow: /`). Before launch: live robots.txt must allow crawling; /success noindex.
8. Project pages carry only an H1. Optional: show the description as text.
9. Home heading levels skip (H2 to H4/H5). Optional tidy-up.
10. Project title patterns are inconsistent. Optional tidy-up.
11. /llms.txt exists and is good; links use the www address so work only after launch.

**Needs Michael:** answers to 2, 4, 5 and 6; the launch-day switches (1, 7).
**Next useful action:** once 4 and 5 are answered, agent adds `sameAs` and fixes the price (custom code, with backups).

## 1 November 2026 — Claude (night shift) — Project arrows moved to the screen edges, plain coral (R-038, brief #153)
**Michael's verdict recorded:** on option 1 (brief #147's options): "Option 1 is fine". He did not say whether I may add a class, so I added none (D-006).

**Changed (R-038), all in Webflow, site madewithpixels, published to staging only:**
1. Class `project-nav_arrow` (not from the library), base style, longhand, read back: `position: fixed`, `top: calc(50% - 1.75rem)`, `z-index: 20`, `background-color: #ef8965`, padding 0 on all sides, border width 0 on all sides. (Before: static, padding 1px, 1px borders.)
2. Class `project-nav_inner`: `background-color` changed from the slate variable to `#ef8965`.
3. Component "Portfolio Nav" (40 instances): one new code embed, appended after the existing script embed (which I did not touch). It holds a `<style>`: `a.project-nav_arrow[data-portfolio-nav=prev]` gets `left: 0` and corners `0 1.5rem 1.5rem 0`; `next` gets `right: 0` and corners `1.5rem 0 0 1.5rem`; the strip wrapper inside the arrows is hidden; and it overrides the site head rule that gave `.project-nav_arrow` a spinning tricolour border and spin on hover. Why code and not a class: the two arrows share one class and telling left from right needs a combo class, which D-006 forbids through the MCP. The site head block was not edited. A copy of the CSS is in `project-nav-arrows.css` (R-029).
4. No new class, no page, CMS, variable or site-head change. The Gradient Arrow, Grad Arrow Wrapper and Grad BG Strip classes are shared with the Instant Advice buttons, so I left them alone.

**My reading of option 1 (check it):** the option text said "rounded on its left side" for the left arrow but also "flat against the edge". I made the edge side flat and rounded the side facing the page (24px). If you meant the opposite, it is one line each in the embed.

**Checked how (verified live):** published staging, Chrome on the Mac Studio, /portfolio/futura, window 2044 x 1132. Arrows measured 56 x 56: previous at left 0, next at right 0, both with their middle at y = 566, exactly half the window height. Background rgb(239,137,101), no background image, no animation, position fixed. Clicked next: Marek Wojciechowski loaded. I saw the screenshot, not the slide animation itself, so I haven't confirmed it looks right. The page transition code still finds the arrows (it moves them with the rest of the page).
**Not checked:** the slide animation by eye; hover; keyboard focus ring; Safari and Firefox. The window would not resize, so I used same-site frames at 390, 768 and 1024px: at 768 and 1024 the arrows sit at the edges (previous 0 to 56px, next 56px in from the right); text begins at 32px so the arrows can cover the text edge. At 390 the arrows keep their old in-page position (a phone setting overrides it) but now coral, tricolour gone. Phone and tablet are R-039 onwards.
**Webflow backups (Designer):** "boss · brief #153 · before" made and recorded before any Webflow tool was used. "boss · brief #153 · after" made at 10:04 am, seen in the list and recorded (both 54 pages, 451 styles, 3482 elements in the list, so the new embed doesn't show in that count).
**Snapshots:** only the two changed classes in `snapshots/styles/classes.json` were patched by hand from the read-back (base style only). The full export was not redone. Interactions, animations and the new embed are not in the snapshot.
**Needs Michael:** try it (R-038 Try block); acceptance is his. Say if the corners should be the other way round, and whether tablet needs a different position.
**Next useful action:** R-039 phone and tablet: decide where the arrows go on small screens.

## 1 November 2026 — Claude (night shift) — Menu no longer shakes while open (R-081, brief #152)
**Changed (R-081):** Webflow, site madewithpixels, **Site settings > Custom code > Head** only, published to staging only (madewithpixels-dev.webflow.io). I read the block first and wrote it back with one change (the echo matched): the rule from brief #149 (`html.lenis.lenis-stopped { overflow: hidden scroll !important }`) is gone. In its place, on mouse devices only (`hover: hover` and `pointer: fine`), while the menu is open: `html` gets `padding-right: 8px` and `.header` gets `max-width: calc(100% - 8px)`. No class, element, page or Designer change.

**Cause of the shaking:** my #149 rule was the culprit. Lenis (smooth scroll) watches the page's overflow value to decide whether scrolling is locked. My rule forced overflow to "scroll" only while Lenis said "stopped", so Lenis saw "scroll", started again and removed its stopped class, the rule switched off, overflow went back to hidden, Lenis stopped again, and so on in a loop. Each swing moved the page 8px, so the header and menu items shifted about 4px side to side. Measured: the html class flipped between stopped and running several times a second while the menu was open.

**How the new fix works:** it no longer touches overflow, so Lenis stays stopped. Instead it gives the 8px scrollbar width back as padding, so the page is the same width open as closed.

**Checked how:** Chrome on the Mac Studio, published staging, 2044px viewport (8px scrollbar), 1 November 2026. First tried live in the page, then after publishing, sampling positions every 100 ms for 4 seconds with the menu open. Menu button left edge: 218px closed, 218px open, 218px closed again. The page stayed in the stopped state throughout (no flipping). Menu panel links sat at one steady position (the panel is centred on the full window, so they are 4px right of where they are when closed; they only show while open, so nothing moves). I have not watched it by eye, only measured.
**Not checked:** tablet and phone widths (window resize did not take effect); Safari and Firefox. Touch devices should be unaffected (rule is off for them). A mouse device with overlay scrollbars (Safari with "show scrollbars: when scrolling") may be shifted 4px right by this rule; not checked.
**Webflow backups (Designer):** "boss · brief #152 · before" and "boss · brief #152 · after", both seen in the Backups list; both recorded in boss. Snapshots/: not exported (the custom-code read is too large to write out by hand safely; interactions are not visible to snapshots anyway). Repo copy of the head block: not done (R-029 not started; it must include this rule, not the #149 one).
**Needs Michael:** try it (R-081 Try block); acceptance is his.
**Next useful action:** if it still moves at tablet width or in Safari, measure there.

## 1 November 2026 — Claude (night shift) — Project arrow slide: leftover scrollbars hidden (R-083, brief #156)
**Found (checked first):** on published staging, /portfolio/futura, Chrome on the Mac Studio, the screenshot column (`.project-image-wrapper`) has its own 8px pink scrollbar, and it stayed fixed while the content slid. The copy column (`.folio-rte-wrapper`) uses the same scrollbar style; it had no scrollbar at that window size but would show one when the copy is long.
**Changed (R-083):** Webflow, site madewithpixels, **Site settings > Custom code > Footer** only, published to staging only. The page-transition script now adds one small style that makes both columns' scrollbar (track and thumb) invisible while the slide plays and while the next page waits to slide in. The 8px width is kept, so nothing shifts; the scrollbar comes back when the slide ends. I chose "hidden for the duration" rather than sliding the scrollbar away, because a scrollbar cannot be moved separately from its box. No new class, no timings changed, arrow styling untouched, no head change. The rest of the footer was written back exactly (echoed result compared). Same change saved in `page-transition.js` (R-029).
**Checked how:** Chrome, published staging, 2044px-wide window. (1) Forced the slide's page class on and off: the pink bar shows without it and is gone with it (zoomed screenshots). (2) Clicked the right arrow on /portfolio/futura and sampled every frame: the "sliding" class was on in 71 of 72 frames, so the bar is hidden for the whole slide; landed on Marek Wojciechowski with no leftover classes. (3) Clicked the left arrow back: same, 71 of 72 frames, back on Futura, no leftover classes. (4) No console errors (the console tool only started recording part-way, so this covers the second half of the checks).
**Not checked:** I could not take a screenshot in the middle of the real slide, only measure the class frame by frame, so I have not seen the bars disappear during the animation with my own eyes. The scrollbar colour cannot be read by script. Not checked: phone and tablet widths, Safari, Firefox (the scrollbar styling is Chrome/Safari-only anyway), a copy column long enough to scroll, how the moment the bar returns at the end feels. Interactions are not visible to snapshots, so I do not claim they are unchanged. Snapshots/: not exported (only custom code changed and the full site code is too large to copy by hand safely).
**Backups:** "boss · brief #156 · before" and "boss · brief #156 · after", both made in the Designer and seen in the Backups list; both recorded in boss.
**Needs Michael:** try it on staging (/portfolio/futura, press the arrows both ways) and say whether the bars now go. Acceptance stays pending.
**Next useful action:** if the bar's return at the end looks abrupt, fade it back instead.

## 1 November 2026 — Claude (night shift) — Page transitions: pixel effect removed, project arrows slide content off and on (R-083, brief #146)
**Changed (R-083):** Webflow, site madewithpixels, **Site settings > Custom code**, both boxes, published to staging only (madewithpixels-dev.webflow.io):
- **Head:** the pixel-transition CSS and script are replaced by a small block that hides the next project's content until it slides in (and hides the home page while the back button restores your scroll position). The "Home <-> project" view-transition script lost its pixel fallback; the morph is otherwise untouched.
- **Footer:** the pixel canvas script is replaced by the new slide transition and a plain back button. Everything else in the footer (Lenis, folio hover preview, scroll magnet) was written back exactly as read.
- Nothing else in Webflow changed (no pages, styles, CMS, components, interactions). The new script is also saved in this repo as `page-transition.js` (R-029 record).

**How it behaves:** pressing a project arrow slides the title, copy, both arrows and the visible screenshots sideways, one after another, towards the arrow pressed (left arrow goes left, right arrow goes right); the next project's content slides in one after another from the opposite side. The nearest-to-the-edge element moves first. Header buttons stay put. Browsers without the morph (Firefox, older Safari) now simply navigate normally between home and projects. Reduced motion: no animation. Timings are the first lines of the script (DURATION 420 ms, STAGGER 70 ms).

**Checked how:** Chrome on the Mac Studio, published staging, 1500px wide, 1 November 2026. Clicked the right arrow on /portfolio/futura and sampled each element's position every frame: staggered, all moved right, screenshots first, no sideways scrollbar, landed on Marek Wojciechowski with no leftover classes. Same with the left arrow (everything moved left, copy first). Forced the entrance on its own (both directions): slides in, then every element returns to normal with nothing left hidden. No console errors. **Not checked:** phone and tablet widths, Safari, Firefox, the back button on a project reached from another project, how it feels to the eye (I could only read numbers and a few screenshots, not watch it).

**Needs Michael:** (1) try it on staging (steps under R-083); (2) two readings I made, please confirm or flip: "direction corresponding to the button" = left arrow sends content left; and the header is left still. Flipping the first is one sign in the script. (3) R-036 and R-037 (tasks deleted) are now covered by R-083; drop or keep them.
**Backups:** "boss · brief #146 · before" and "boss · brief #146 · after", both made in the Designer and seen in the Backups list; both recorded in boss. Snapshots: not exported. Only custom code changed and the full site code is too large to copy by hand without risk; the changed script is in `page-transition.js`. The snapshot cannot see interactions, so I do not claim they are unchanged.
**Next useful action:** after Michael's look, tune timing, then check phone and tablet widths (R-040 family) and Safari/Firefox.

## 31 October 2026 — Claude (night shift) — SEO audit not started: no way to make the Webflow backup (R-053, brief #145)
**Changed:** Nothing in Webflow and nothing on the site. I used no Webflow tools. R-053 stays planned, evidence none. No Acceptance. No "before" or "after" backup was made, because there was nothing to back up and no change.

**Why stopped:** The brief requires a backup named "boss · brief #145 · before" made in the Designer (or the Webflow dashboard in Chrome) before any Webflow tool is used. Tonight's rules also say no browsers or desktop apps, and this session has no browser tool, so neither route was possible. Webflow tools are refused until that backup is recorded.

**Needs Michael:** run the brief again in a session that has Claude in Chrome on the Mac Studio with the Designer tab open, or make the "before" backup yourself and say so.

**Next useful action:** re-run brief #145 once a backup route is open; the audit is read-only and goes in docs/seo-audit.md.

## 31 October 2026 — Claude (night shift) — Font families and weights listed; nothing changed (R-054, R-056, brief #144)
**Changed:** Nothing on the site and nothing in Webflow. I did not use the Webflow tools at all (so no Webflow backups were made; nothing needed restoring), because the published page already carries every style rule. R-054 stays planned (this is the list it needs); R-056 stays in progress. Evidence for both: none (an audit, not a fix). No Acceptance.

**Checked how:** Claude in Chrome on the Mac Studio, published staging (madewithpixels-dev.webflow.io), Home and /estimate, 31 October 2026. I read the font rules in the page's own style sheets (every rule with a font-weight or font family), the list of font files the browser says it loaded, the file sizes (by downloading each file once and measuring it), the network requests for font files, and the computed font on every visible text element. Sizes are the compressed (woff2) file size.

### What loads on both Home and /estimate (same on each)
| Font file | Weights | Size | Loaded | Used by any text? |
|---|---|---|---|---|
| Apercu Regular (own file on Webflow's CDN) | 400 | 26.0 KB | yes | yes |
| Apercu Bold (own file) | 700 | 15.4 KB | yes | yes |
| Source Serif 4 (Google Fonts, one variable file serving every weight 200 to 900) | 200, 300, 400, 500, 600, 700, 800, 900 | 49.8 KB (one file) | yes | yes, weights 200 to 700 |
| Soleil (Adobe kit, 12 files) | 300, 400, 500, 600, 700, 800, each normal and italic | 42.5 to 48.6 KB each, **554.8 KB in all** | **yes, all 12** | **no: no element uses it** |
| Webflow icon font | 400 | not loaded | no | not needed on these pages |

Total font download on each page is about 646 KB; 555 KB of that is Soleil. Without Soleil it is about 91 KB.

### Where each family and weight is used (the weight the browser is asked for)
| Family | Weight | Where (class or element) | A file for it? | Safe to drop? |
|---|---|---|---|---|
| Apercu | 200 | `estimate-label` (home); shown with the 400 file | no, falls back to 400 | n/a: nothing to drop; just a style that asks for a weight that doesn't exist |
| Apercu | 300 | body text and `p` (the default for the whole site), `is-mw-40ch`, `lb-title`, estimator help and fine print, `mwp-css-nav_*` settings text | **no, shown with the 400 file** | n/a; see recommendation |
| Apercu | 300 italic | `em` | no, 400 file made slanted by the browser | n/a |
| Apercu | 400 | `a`, `pricing-strapline`, `type-block`, estimator links | yes | keep |
| Apercu | 600 | `strong`, `brand-text`, `brands`, `cite`, `breakpoints`, `mwp-css-nav_link`, `mwp-css-nav_settings-title`, estimator `iwa-bar-label` | no, shown with the 700 file | n/a |
| Apercu | 650 | estimator `iwa-btn` | no, shown with the 700 file | n/a |
| Apercu | 700 | `h2`, `h6`, `label`, `b`, `hero-strapline`, `folio-block-title`, `folio-date`, `contact-header`, `menu-button-label`, `mwp-css-nav_label`, `mwp-dock-toggle`, `t-made`/`t-with`/`t-pixels`, estimator option labels | yes | keep |
| Apercu | 800 | `heavy-text`, estimator `mwp-dock-val` | no, shown with the 700 file | n/a |
| Source Serif 4 | 200 | `h3`, `folio` items, `ticker__item`, `ticker__ch`, `dash`, `price-block`, `logo-wall-heading`, `testi-wall_blockquote`, estimator `iwa-question` | yes (variable file) | keep |
| Source Serif 4 | 300 | `h4`, `h5`, `blockquote`, `folio-title`, `portfolio-header`, `about-top-h4`, `pricing-header`, `testimonials-header`, estimator `iwa-eyebrow`, `mwp-reco-h` | yes | keep |
| Source Serif 4 | 400 | `h1` | yes | keep |
| Source Serif 4 | 500 | `price`, `logo-wall-heading.estimate`, `heading-7` (phone), estimator `mwp-intro-heading` | yes | keep |
| Source Serif 4 | 600 | `is-semibold`, `cite` (italic), `em` (italic), estimator `mwp-group-label`, `iwa-result-h2` | yes | keep |
| Source Serif 4 | 650 | estimator `iwa-result-h3` | yes (variable, any value works) | keep |
| Source Serif 4 | 700 | `icon-arrow`, `instant-quote-btn`, `strong` on phones, estimator `mwp-bar-val`, `iwa-est-figure`, `text-block` | yes | keep |
| Source Serif 4 | 800, 900 | no element | requested from Google, same single file | yes in principle, but saves no download (see below) |
| Source Serif 4 | italic (200 and 600) | `em`, `testi-wall_blockquote`, `cite` | **no italic file is requested**; the browser slants the upright letters | n/a |
| Soleil (Adobe) | all 12 | `.tk-soleil` only (Adobe's own class); **no element on Home or /estimate uses it** | loaded, 555 KB | **yes, looks safe, but see D-011** |
| Monospace (browser default) | 400, 700 | hidden "ft debug" panel only | no file | n/a |

Not every class with a weight shows on every page; the full list of rules with a font-weight is the table above plus the general Webflow rules (`b, strong` 700, `h1` to `h6`, `label`, `.w-form-label` 400 and similar built-in rules).

### Recommendation (Michael decides, D-007)
1. **Drop Soleil from the Adobe kit, or stop loading the kit.** This is the whole saving: about 555 KB gone from every page, and the page also stops waiting on the Adobe script. Nothing I found uses it. One catch: **D-011 says "the Adobe kit carries Soleil only"**, so someone put it there on purpose. Either it was meant for a font swap that didn't happen, or it is left over. Please confirm no page or CMS item you plan to use needs it. It is also worth checking the other pages (project pages, landing pages), which I did not scan.
2. **Keep Apercu at 400 and 700. Nothing to trim.** But note the site asks for Apercu 200, 300, 600, 650 and 800 in many places, and the browser has no file for them, so it shows 400 or 700 instead. **The body text is set to "300" and actually draws as regular 400.** If the design should look lighter, a light Apercu file would need adding (cost: another file of about 25 KB); if not, change those styles to 400 and 700 in a later pass. This is a look decision.
3. **Source Serif 4: keep weights 200, 300, 400, 500, 600, 700.** Weights 800 and 900 are unused. Because Google serves one variable file for all weights, taking 800 and 900 out of the request saves **no bytes** (the web address just gets shorter). A real saving would be self-hosting the one latin file (49.8 KB) so the page doesn't call two Google addresses first. That is a separate option for R-055.
4. Italic Source Serif and italic Apercu are drawn by the browser (slanted upright letters). Adding real italics would cost another 50 KB or so; I'd leave that alone unless the testimonial italic looks wrong.

### Not checked
Other pages (project pages, landing pages, the rest of the estimator after step 1), phone widths for font choices other than the rules listed above, whether the old `mwp-site-menu-*` classes are still around (ignored, D-015). The Webflow Designer's own class list (I read the published rules, which should match it, but a class used only on an unpublished draft is not in my table). The "Webflow style panel" `isFromLibrary` copies of `mwp-css-nav_*` were not checked. Resource-timing sizes are blocked across sites in Chrome, so sizes come from downloading each file, not from the transfer log.

**Needs Michael:** (1) say if Soleil can go (D-011 context); (2) say if Apercu's 300 body text should stay as it is (draws as 400), or if a light file should be added.

**Next useful action:** once he says yes on Soleil, back up first, remove the Soleil fonts from the Adobe kit or stop loading it (Michael's Adobe account, or the site's custom code), then check Home and /estimate on staging and re-run this count.

**Handoff:** to repeat the count, open a staging page and read `document.fonts` (family, weight, status) and the `@font-face` rules in `document.styleSheets`; download each file with `fetch` and read `blob.size`. The browser tool blocks any output with a web address that has a `?` in it, so strip the query part first.

## 31 October 2026 — Claude (night shift) — Phone layout checked at 390px and 360px; findings listed, nothing changed (R-040, R-041, R-043, R-045, brief #142)
**Changed:** Nothing on the site. Read-only: no Webflow tools, no custom code, no classes, no Acceptance. R-040, R-041, R-043 and R-045 stay planned, evidence none for fixes (this is an audit, not a fix).

**Checked how:** Claude in Chrome on the Mac Studio, published staging (madewithpixels-dev.webflow.io), 31 October 2026. The window resize reports success but the viewport stayed at 768px, so (as in the tablet audit) I loaded the real staging pages in a same-origin frame set to exactly **390px** (933px tall) and then **360px** (740px tall), scrolled through, took screenshots and measured computed styles, contrast ratios and positions. Pages: Home (hero, work wall, intro and brands, about and ticker, pricing, "Wondering about the cost" call to action, Work list, testimonials, contact) and /estimate (intro and step 1). At 390px I viewed every home section by screenshot and measured the whole page. At 360px I measured the whole page and took screenshots of the hero, work wall, intro, pricing, sector ticker, Work list, a long quote and the contact form; the brands card and "Built to last" text were measured, not photographed, at 360px. Contrast ratios are my calculation from the computed text and background colours (WCAG: 4.5 for normal text, 3 for large text); text on photos or gradients can't be measured this way.

### Findings (Michael picks the fix option, D-007)

**R-043 · Legibility on mobile (390px and 360px, same at both)**
1. **Pink text on the dark teal is low contrast: about 2.4 to 1.** Used for "Web design in Sheffield since 2008" (hero, 18px), the "Hundreds of projects delivered…" heading (28px, home, work wall), "Personal service. Agency-…" and "Your website. Built to last." (32px, about), and the "Work" heading (3.1 to 1 on the grey). Large text should reach 3 to 1, so these all fall short; the small hero line is the worst. The pink on the off-white intro text (24px) is 3.3 to 1.
   - A: lighten the pink on dark sections to a pinker, lighter shade (about 3.2 to 1 or better). Changes a colour on existing classes; no new class, but it also changes desktop unless done at the phone breakpoint only.
   - B: keep the pink for headings and make small lines (the hero strapline) off-white instead. Smaller change.
   - Recommendation: B for the strapline, A for the headings. Michael to say if brand pink must stay exact.
2. **Grey sector labels in the Work list are tiny and almost invisible: 9.6px, dark grey on dark grey, about 1.6 to 1.** They run vertically down the left ("Industry & Commerce", "Consultancy", and so on).
   - A: raise to 12px and a lighter grey (about 4.5 to 1). B: drop the vertical text on phones and put the label above each group as a heading. Recommendation: B.
3. **Small text.** Pricing "strapline" pills (e.g. "Perfect for service businesses and product showcases") are 11px capitals in a dark pill; at 360px the two lines sit very close together (line height 16.8px). "Some brands we've worked with" in the brands card is 13px white on coral (4.2 to 1, just under). The three testimonial author lines are 13px. "Prices start at" is 13px. The big faint sector ticker text (163px, 1.8 to 1) is decoration by design; I list it only so it isn't reported as a fault.
   - A: set these to 13 to 14px minimum on phones. B: leave. Recommendation: A for the 11px pills.
4. **Hero.** The hero strapline words ("web · Brand · Social") are measured at 11px (the teal one 2.6 to 1) but I did not see them on screen at either width, so I can't say they matter. To verify.
5. **Contact form.** Placeholders ("Your name" and so on) are small and pale grey on white; I did not measure their ratio. To verify.
6. **/estimate (both widths).** "Breakdown" in the bottom bar is 12px teal on dark teal, 2.6 to 1. "Estimated investment:" is 12.8px. The disabled "Next" button is white at 45% opacity on teal (reads as intended, but faint). The page and form are otherwise legible. This is the estimator's own code, not a Webflow class.
   - A: raise "Breakdown" to a lighter teal and 14px in the estimator's styles. Recommendation: A.
7. **/estimate layout (a real fault, both widths).** The step 1 heading "What are you looking for?" is squeezed to 81px wide (four lines) and the "Next" button beside it is 286px wide, so the page is wider than the phone: **424px of content at 360px (64px sideways scroll), 454px at 390px (64px).** The same fault as finding 3 of the tablet audit, so its fix covers both. Options as there: let the row wrap or stack with Next at its natural width, or give the heading a minimum width. Recommendation: stack the row on phones.
   - Also note: the intro on /estimate ends "Yes, really…" which looks cut by design; I read it as a deliberate trailing line.
8. **Typos seen again:** "neccessary" in "No email address neccessary" (already under R-052).

**R-045 · Long testimonial quotes on phones**
Quotes do not overflow or get cut off by length. I stepped through all ten at 390px (frame height 933px) and 360px (740px). The longest (the 432-character Now Then Magazine / Sam Walby quote at 18px) has its text 294px tall at 390px and 343px at 360px (the whole quote box is 367px at 390px), and fits the screen with the author line. I could not see the biggest quote overflow at either width. The real problems are position and size:
1. **The quote block is wider than the screen margin allows and sits to the left.** It is a 382px (390px) / 352px (360px) box with the text block 350px / 320px wide, so about 30 to 40px of empty space on the right and **the text touches or goes past the left edge: left edge between −3px and +8px at 390px, −2px to +25px at 360px** (it also slides sideways while the wall moves, so it only settles at about −2px). In the screenshots, the first lines of the Roberto Da Rae and Sam Walby quotes start flush against the screen edge, and on the Alley Bridge-York one the left margin is about 12px.
   - A: set a left and right padding (about 20px) on the quote and make it centre when the wall stops. Existing class; no new class.
   - B: leave the layout and just stop the sideways drift settling off-centre (a custom code or interaction fix; needs a look at the wall's interactions).
   - Recommendation: A, then check at 360px.
2. **Quote text is 18px italic, author 13px bold italic.** Readable, but the author line is small.
3. **Not checked:** quotes of unusual length (nothing longer than 432 characters exists today). At 320px (small older phones) the longest quote would be taller still (about 380px, my estimate); I did not test 320px.

**R-040 · Drop shadow on testi-wall bubbles (phone)**
The shadow is a CSS filter, not a box shadow: `drop-shadow(0 5.6px 11.2px rgba(0,0,0,0.28))` on both front "rows" of bubbles (two elements, class `testi-wall_row`), plus blur filters (5px on the front rows, 10px on the back rows) for the depth effect. Seen on the bubbles above and below the quote in the quote screenshots (I read the filter from the computed style; the shadow itself is hard to see under the blur). The rows are about 5,400 to 5,900px wide and hold the bubbles, so the browser redraws a very big filtered area as you scroll. Likely a cost on a phone, though I did not measure frame rate (Claude in Chrome throttles).
- A: remove the drop-shadow filter on phones only (keep desktop). Edits an existing class at the phone breakpoint; no new class, but the filter might be set through the interaction or custom code, so a backup first.
- B: remove it everywhere. Simpler; changes the desktop look.
- C: keep the shadow, and drop the blur filters on phones instead.
- Recommendation: A (matches your task note).

**R-041 · Portfolio sideways-scrolling section on phones**
There is **no sideways-scrolling strip in the "Work" section on phones**: at 390px and 360px it is a plain vertical list of names under group labels, with no horizontal overflow (page width 382px / 352px, so no sideways page scroll on the home page). The sideways movement on phones comes from two other places:
1. **The work wall ("Hundreds of projects…")**: rows of screenshots sliding sideways as you scroll, with the heading fading in word by word; screenshots are cut off at both screen edges by design.  It starts about 1,200px down the page at both widths.
2. **The testimonial wall** (the section from about 25,000px down the page at 390px): a pinned stage about 5,900px wide that slides sideways as you scroll, with each quote fading in. I could scroll through it fine; each quote showed for about 500 to 700px of scroll.
So I cannot judge "specific mobile animations of the portfolio sideways scrolling section" as written, because the Work section doesn't do it. Possibly Michael means the work wall or the testimonial wall.
- A: treat R-041 as the work wall: on phones, slow the sideways movement, or turn the rows into a simple scroll with no pinning.
- B: treat it as the testimonial wall and combine with R-040.
- C: close R-041 as "not applicable on phones, because the Work list is a plain list".
- Recommendation: C, unless he wants the work wall changed.
- Not checked: how it feels to touch-scroll with a finger, and any animation timing; the frame method jumps the scroll position.

**Other things seen:**
- On the home page there is a large empty gap (about 650px) below the brands card at 390px before the next section; it may be an animation that hasn't played because I jumped the scroll. To verify with a real scroll.
- The contact section has no logo on phones (same cause as the tablet audit's finding 1, R-039).
- The "ft debug" panel text (11px) exists in the page but is hidden; not a visitor issue.

**Not checked:** a real phone or Safari on iOS (this was Chrome); 320px and landscape phones; touch behaviour; frame rates; the rest of the estimator (steps 2 to 6, the result screen), since stepping through needs clicking answers; text on photos for contrast; the menu opened at 360px; the hero strapline words and form placeholders (item 4 and 5 above).

**Which fixes need a new class (D-006):** none that I can see. R-043 items 1 to 3 edit existing classes (colour and size at the phone breakpoint); R-045 option A is padding on an existing class; R-040 option A is a breakpoint style on an existing class or a custom code change. /estimate items are in the estimator's own code.

**Needs Michael:** pick an option for each of R-043 items 1, 2 and 3, R-045 and R-040, and say what R-041 should be (A, B or C). R-043's task was deleted in his list; kept for his decision.

**Next useful action:** once he picks, back up first, then make the Designer-free fixes (the estimator row, then breakpoint colours and sizes) and re-check on staging at 390px and 360px with the same frame method.

**Handoff:** the frame method: on any staging page run a script that replaces the page with an iframe of the target width pointing at the page, then scroll the frame's window. Do not trust `resize_window` here: it reports success but the viewport stays at 768px.

## 31 October 2026 — Claude (night shift) — Tablet layout checked at 768px and 1024px; findings listed, nothing changed (R-044, R-039, brief #143)
**Changed:** Nothing on the site. Read-only: no Webflow tools, no custom code, no classes, no Acceptance. R-044 stays planned (the look is done, the fixes aren't), evidence none for fixes; R-039 stays planned.

**Checked how:** Claude in Chrome on the Mac Studio, published staging (madewithpixels-dev.webflow.io), 31 October 2026. The browser tool's window resize did not change the viewport (it stayed at 1100px), so I loaded the real staging pages inside a same-origin frame set to exactly **768px** and **1024px** wide, about 700px tall, and scrolled through every section with screenshots and measurements of the live page. Because the frame is a true viewport, the Webflow tablet breakpoint (991px and below) applied as it would on an iPad. I also tried 900, 991 and 992px for the two layout breaks below. Pages: Home (all sections) and /estimate. Menu opened at 768px.

### Findings (Michael picks the fix option, D-007)
**1. Contact section: the big logo is missing on tablet (R-039). 768px, and anywhere at or under 991px.**
At 991px and below the big pixel logo (`mwp-logo-2`) is set to not display at all, so the contact section is only "Hello." and the form, centred in a 406px column with empty space either side. From 992px up (so 1024px) the logo sits at the left, the form at the right, and it looks right. Phone width likely loses it the same way. The white bubble dot after "Hello." at 768px is where the bubble lands; the logo it should land by isn't there.
- Option A: show the logo again at tablet, stacked above "Hello." and the form, centred. Existing class, changing its tablet display: **no new class.** Done in the Designer.
- Option B: keep it hidden on tablet and point the bubble fly-in at "Hello." instead. Needs a look at the fly-in code and the interaction; **no new class**, but custom code.
- Recommendation: A.

**2. Pricing cards, third card (teal "Yes, we build apps too…"): text runs to and past the card's right edge. 1024px.**
Cards sit three across at 1024px. In the third card the grey label, the paragraph ("…analytics and search"), "£LessThanYouThink" and "Tell us about your ideas, we'll put our thinking" are cut off at the card's right edge. The card has no right padding at this width. Cards one and two look fine. At 768px the cards stack one under another and all text fits.
- Option A: add right padding (or reduce the card's width) so the content fits. The teal card is a combo class (`pricing-block teal`), and D-006 says no combo edits through the MCP: **Michael does it in the Designer, no new class.**
- Option B: size the text down a step between 992 and 1100px. Edits an existing class, no new class.
- Recommendation: A.

**3. /estimate: question heading squashed and the Next button overlaps. Every width, including 1100px desktop, so not tablet-only.**
In step 1 the heading "What are you looking for?" is squeezed to 81px wide and wraps over four lines, with a 553px-wide "Next" button beside it. At 1024px that button runs under the "What's shaping your estimate" panel. This comes from the estimator's own code (the `iwa-question-row`), not a Webflow class.
- Option A: let the row wrap or stack, and make Next its natural width, in the estimator's code (the MWP-Instant-Website-Estimate repo or the site code that styles it). **No new Webflow class.**
- Option B: give the heading a minimum width. Same place, same effect.
- Recommendation: A. This belongs to R-046 to R-051 as well; I have not added it there.

**4. /estimate: the page scrolls sideways at tablet widths. 768px, 900px and 991px.**
The same Next button pushes the page wider than the screen: 816px of content in a 760px view at 768px, 948px at 900px, 1039px at 991px (a 56px, 48px and 48px overflow). At 1024px it fits (1016px). It goes away with the fix to finding 3.
- Option: fix finding 3; if the page should still never scroll sideways, set no horizontal overflow on the page wrapper (existing element, **no new class**).

**5. Nav at 1024px: the three round buttons sit together at the top left, the tagline "Web design in Sheffield since 2008" is at the top right. At 768px the menu button is left, the phone and mail pill right, and the tagline is gone. Not a break.** The fixed buttons sit over page content as you scroll (for example over the first pricing card's heading at 1024px). That is how the buttons work, so I list it only as something to look at. Menu at 768px portrait: opens, shows Home, About, Pricing, Work, Testimonials, Contact and "Instant Estimate", nothing cut off. I did not open the menu at 1024px.

**6. Testimonial wall: nothing confirmed.** At 768px the quote box is 728px wide in a 760px screen, so only about 16px a side if centred; it slides sideways with scroll, so I couldn't say whether it settles centred. Quotes at 768px and 1024px were readable and not cut off at the points I stopped. Needs Michael's eyes on a real iPad.

**7. Sections with nothing wrong at either width:** hero, "Hundreds of projects" work wall, brands card (BBC, ITV and so on; at 768px the text and card are two narrow columns, readable), "Our promise", sector ticker (its huge text runs off the edge by design), "Your website. Built to last" card, the work list (a plain list at both widths, no sideways-scrolling strip), the "Instant Estimate" call to action (the typo "neccessary" is listed under R-052), and the contact form (inputs and Submit fit).

**Which fixes need a new class (D-006):** none of the above, as far as I can tell. Findings 1 and 2 edit existing classes (finding 2's is a combo, so Michael does it in the Designer); 3 and 4 are code.

**Not checked:** a real iPad or Safari (this was Chrome); heights other than about 700px (the landscape and portrait difference is mostly width, but height-only effects weren't tested); the menu at 1024px; 820px, 834px and 1180px iPad sizes; animation timing (jumping the scroll position isn't the same as scrolling by hand, so a few screenshots caught elements mid-animation and I did not report those); the rest of the estimator steps 2 to 6 and the result screen. Hover and the Designer canvas were not used.

**Needs Michael:** pick an option for findings 1 and 2 (and say whether finding 3 goes to the estimator repo's work). Tasks deleted in his list and kept for his decision: R-036, R-037, R-043, R-059.

**Next useful action:** once he picks, an agent makes the Designer-free fixes after a backup (findings 3 and 4 in code; finding 1 option A and 2 by Michael in the Designer), then checks on staging with Claude in Chrome using the same frame method.

**Handoff:** to test a width when the window won't resize, open any staging page on the same host, replace the page with an iframe of the width you want pointed at the page, and scroll inside it; its media queries follow the frame width.

## 31 October 2026 — Claude (night shift) — Menu button no longer jumps when the burger menu opens (R-081, brief #149)
**Changed:** One rule added to the site-wide head custom code in Webflow (site madewithpixels, Site settings > Custom code > Head): `html.lenis.lenis-stopped { overflow: hidden scroll !important; }`, with a comment naming R-081. Nothing else in the head block was changed (I read it first and wrote it back with only that addition; the echo matched). No class, element, page or Designer change. Published to the staging address only (twice: the first version without `!important` did not win against Lenis).

**Cause:** Lenis (smooth scroll, autoToggle mode) locks scrolling while the menu is open by setting the page to overflow hidden/clip. That removes the 8px scrollbar gutter, the page gets 8px wider, and the centred header moves about 4px right. The existing `scrollbar-gutter: stable` doesn't help because it is ignored once overflow is hidden/clip.

**Checked how:** Chrome on the Mac Studio, published staging, 2044px-wide viewport. Before: menu button left edge 218px closed, 222px open, 218px closed again. After: 218px in all three states. The page can't scroll while the menu is open (overflow is hidden on the sideways axis and the track is empty).
**Side effect to look at:** an empty scrollbar track shows on the right while the menu is open (it was already visible while closed on desktop). On touch devices with overlay scrollbars nothing shows.

**Webflow backups (Designer):** "boss · brief #149 · before" and "boss · brief #149 · after", both seen in the Backups list; both recorded in boss.
**Not checked:** tablet and phone widths (the Chrome window resize did not change the viewport, so I only measured desktop); Safari and Firefox (Lenis's lock and `scrollbar-gutter` behave differently there). Interactions and animations are not visible in snapshots.
**Not done:** the repo copy of the head block (R-029 hasn't started; AGENTS §6 asks for the changed block to be copied, so R-029 must include this rule). No snapshots/ export: the Webflow MCP read of custom code is too large to write out by hand here, so snapshots/custom-code.json still doesn't exist. Webflow changed: site custom code (head) only.
**Needs Michael:** try it (R-081 Try block); acceptance is his.
**Next useful action:** if he sees it still move at tablet width, measure at 768 and 1024 with the Designer's canvas or a real resize.

## 30 October 2026 — Claude (night shift) — Navigation arrows looked at, not changed; waiting on Michael's choice (R-038, brief #147)
**Changed:** Nothing on the site. Two Webflow backups only: "boss · brief #147 · before" and "boss · brief #147 · after" (both made in the Designer, both seen in the Backups list; both show 54 pages, 451 styles, 3482 elements, so nothing changed between them). R-038 stays planned, evidence none, acceptance pending. I also wrote the plain-English version of the open privacy/cookie question for Michael in boss.

**Why I stopped:** D-007 says describe the choices before a visual change, and D-006 says no new class without Michael's approval (name and properties first). Nobody could answer overnight, and my usage ran out before I could read the arrow elements' classes through the Webflow tools.

**What I saw (Chrome on the Mac Studio, published staging, /portfolio/futura, desktop width):** the two arrows sit at the bottom of the left text column, under the project copy, as small tricolour (coral, pink, teal) pixel-style buttons: left arrow under the text on the left, right arrow on the right of the column. The round coral menu buttons are at the top left. The arrows are not at the viewport edges and not vertically centred.

**Michael's note (task 43612318):** vertically centred and on the edges of the viewport; remove the tricolour look; coral background; rounder outer corners.

**Proposed options (Michael picks):**
1. Fixed to the viewport edges, vertically centred (`position: fixed`, `top: 50%`), coral background, solid arrow, outer corners rounded (left arrow rounded on its left side, right arrow on its right side), flat against the edge. Reuses the existing arrow classes, so likely no new class; asymmetric corners may need a combo class, which D-006 forbids through the MCP, so that part would be done by Michael in the Designer or by a new class he approves.
2. Same, but small gaps from the edge and fully round pills. Simpler, but not "on the edge".
Recommendation: option 1.

**Not checked:** the arrows' class names and the Webflow interactions on them; the Chrome page-script permission timed out, so I read no computed styles. Phone and tablet widths. Interactions and animations aren't visible in snapshots.

**Webflow changes:** none (backups only). No snapshots exported, because nothing changed.

**Needs Michael:** pick option 1 or 2 (or say what you want instead), and say whether I may add a class for the rounded outer corners. Also, his R-038-before-R-075 reorder: nothing depends on it that I could see. R-036, R-037 and R-059 had their tasks deleted in his list; they are kept for him to decide.

**31 October 2026 addendum (Claude, night shift, brief #147 resumed):** Michael's note now says coral background and rounder outer corners, which fits option 1 but still needs his pick (D-007) and class approval (D-006). Nothing in Webflow changed again; I rewrote his open question in plain words in boss. No new backup made, because the 30 October "after" backup above already covers an unchanged site.

**31 October 2026 addendum 2 (Claude, night shift, brief #148, same work as R-038):** Brief #148 is the same task (43612318) with Michael's note unchanged: vertically centred, on the viewport edges, coral background, rounder outer corners. His choice between the options above is still open in boss, so I made no change. No Webflow tools were used, so no backups or snapshots were made. R-038 stays planned, evidence none, acceptance pending. Roadmap order: R-038 now sits before R-075 as he set it; nothing I could see depends on that.

**Next useful action:** once he picks, an agent reads the arrow elements' classes, writes the styles through the MCP (longhand, read back), and checks on staging with Claude in Chrome.

## 30 October 2026 — Claude (night shift) — Typos and copy errors on staging listed, nothing edited (R-052)
**Changed:** Nothing on the site. R-052 stays planned: this is the list of what to fix, not the fixes. I wrote the findings below (brief #141).

**Outputs:** This entry only. No Webflow tools were used, so no Webflow backup or snapshot was needed (the brief said so). Nothing was edited, published or touched in Webflow, custom code, boss tasks or Acceptance.

**Checked how:** I read the published staging site, madewithpixels-dev.webflow.io, as it is served today (30 October 2026). I downloaded the HTML of all 42 pages in the staging sitemap and read their visible text, alt text, button labels, placeholders and meta descriptions. That is the Home page, /estimate, /success and all 39 portfolio (CMS) pages. I also ran every word through a dictionary to catch misspellings, then read all the copy through for errors a dictionary can't see. I opened the home page in Chrome on the Mac Studio (read the text only; no layout or animation was checked). I also tried the 404 page and the common legal addresses.

**Pages checked:** Home; /estimate; /success; the 404 page; all 39 portfolio pages: Farmer Norton, Shepherd Machinery, Halstead Glass, Travel Ledger, Origin Global, Shogun Nutrients, Dolphin Dynamics, ay-pe, Continuum Group, Marek Wojciechowski, Futura, Jessop Financial Planning, Erich Kadow, Now Then Magazine, Fairness on the 83, Opus Independents, Guild of St George, Writing Sheffield, Trading Histories, Coronation Street The Tour, Oxford Castle, Kent Life, The Antonine Wall, Creswell Crags, Black Cat White Cat, Mustt Audio, Club 60, Dionne Bromfield, Soyo, Soyo Live, Molly Malone's, Code, Mr Wilson's, OHM, Mednet, The Insight CBT Partnership, Stephen McCulley, Origin E-commerce, Aquaculture.

**Legal pages:** There are none on staging. /privacy, /privacy-policy, /terms, /terms-and-conditions, /cookies, /cookie-policy and /legal all return "not found", none is in the sitemap, and the home page has no link to one. So there was nothing to read. Whether the site needs them before launch is your call (see "Needs Michael").

### The known typos from the roadmap
| Known problem | Still there? |
|---|---|
| "Hasltead Glass" | **Yes.** Home page, the George Marshall testimonial. |
| "Portfoliio" in the menu | **No.** Not found on any page. The menu reads Home, About, Pricing, Work, Testimonials, Contact. |
| Mr Wilson's page describes CODE | **Mostly fixed.** The copy now names Mr Wilson's, but the title reads "Mr Wilson's:" with a stray colon, and the second paragraph is word for word the Code page's paragraph (it calls a jazz lounge a "club"). |
| Origin Global says "until 2023" | **No.** It now says "From 2012 until 2024", which matches the date. |
| Insight's copy says "The Insight CBT Partnership" | **Yes.** The project page says "The Insight CBT Partnership", but the Home page list says "The Insight Partnership". Which name is right is your call. |

### New findings
| Page | Element | Current text | Suggested fix | Type |
|---|---|---|---|---|
| Home | Testimonial (George Marshall) | "Managing Director - Hasltead Glass" | "Halstead Glass" | Clear fix |
| Home | Sector ticker | "Commerical Manufacturing" | "Commercial Manufacturing" | Clear fix |
| Home | Estimate call-to-action text | "No email address neccessary." | "necessary" | Clear fix |
| Home | Complex Digital Projects card | "relies on everyday" | "relies on every day" (two words) | Clear fix |
| Home | Testimonial (George Marshall) | "Thank-you." | "Thank you." | Clear fix |
| Home | Testimonial (Simon Spinks) | "Managing Director -Aquaculture" | "Managing Director – Aquaculture" (space after the dash) | Clear fix |
| Continuum Group | Third paragraph | "…sustainable. T" then, as a new paragraph, "he result was a bespoke CMS platform…" | Join into one paragraph: "…sustainable. The result was…" | Clear fix |
| Futura | Second paragraph | "front-end implementation.The site used…" | Add a space after the full stop | Clear fix |
| Molly Malone's | First paragraph | "Molly Malones Sheffield" | "Molly Malone's" (the apostrophe is missing; the page title has it) | Clear fix |
| Mr Wilson's | Opening line | "An Umbraco CMS website for Mr Wilson's:, a popular Sheffield jazz-lounge." | "…for Mr Wilson's, a popular Sheffield jazz lounge." | Clear fix |
| Halstead Glass | Last paragraph | "new CRO tools innovative for the glazing sector" | "innovative new CRO tools for the glazing sector" | Clear fix |
| Estimate | Comment box in the consultation form | Placeholder reads "Example Text" | Something like "How can we help?" (the Home form uses that) | Clear fix, but wording is yours |
| Home | Testimonial (Alley Bridge-York) | Name only, no job title or company | Add the role and company | Needs Michael's decision |
| Home | Testimonial (Creswell Heritage Trust) | "Maria Smith," then only the organisation, no role | Add her role, or leave | Needs Michael's decision |
| Home | Testimonial (Matt Cottril) | "Matt Cottril" | Check the spelling (could be "Cottrill") | Needs Michael's decision |
| Home | Work list | "The Insight Partnership" (page says "The Insight CBT Partnership") | Make them match | Needs Michael's decision |
| Home | Work list and page names | "Mednet Consult" on the list but "Mednet" on the page; "Jessop Financial" vs "Jessop Financial Planning"; "Shogun Nutrients" vs "Shogun"; "Club 60" vs "Club60" in its text | Pick one name for each | Needs Michael's decision |
| Soyo, Soyo Live | Names | "Soyo", "SOYO", "SoYo Live" and "Soyo Live" all appear | Pick one style | Needs Michael's decision |
| Club 60, Trading Histories | Typeface name | "Grotesque#9" and "Grotesque No. 9" | Use the same form in both | Needs Michael's decision |
| Home, Estimate | E-commerce spelling | "E-Commerce", "E-commerce" (Home) and "Ecommerce" (Estimate) | Pick one | Needs Michael's decision |
| Home | Pricing cards | "Prices start at £500", "£2000"; the Estimate page says "Prices start from £500" | Match "at"/"from", and decide "£2000" or "£2,000" | Needs Michael's decision |
| Home | Pricing and strapline text | "Long term support", "Joined up business systems", "We're focussed on…" | Hyphenate "Long-term" and "Joined-up"; "focussed" is allowed but "focused" is the usual spelling | Needs Michael's decision |
| Home | Promise paragraph | "…competes with the big guns; yet comes with an affordable price tag." | Replace the semicolon with a comma, or rewrite | Needs Michael's decision |
| Origin Global | Last paragraph | "I also introduced Origin to Ignition Search" (the rest says "we") | "we", or leave if it is deliberately you | Needs Michael's decision |
| Kent Life | Whole description | Word for word the Oxford Castle copy ("A content-managed website for Oxford Castle…") | Needs Kent Life's own copy | Needs Michael's decision |
| Mr Wilson's | Second paragraph | Same as the Code page ("busy nightlife business… Sheffield club promotion") | Rewrite for a jazz lounge | Needs Michael's decision |
| Code | Title and copy | Title "Code:" with a colon; copy says "CODE" | Choose "Code" or "CODE", with or without the colon | Needs Michael's decision |
| Farmer Norton | Hidden label | Reads "About us"; every other project page says "Project" | Change to "Project" (only screen readers see it) | Clear fix |
| Success page | Page title | Tab title is just "Success", and the page has a stray "404" heading | Give it a proper title; hide or remove the "404" | Needs Michael's decision |
| Dates | Work list | No years on Shepherd Machinery, Erich Kadow, Kent Life, Mustt Audio and a few more | Add or leave | Needs Michael's decision |

**Not checked:** The text the estimator builds as you answer (the assessment wording, "Keeping costs towards the lower end" and so on) comes from its own code in the MWP-Instant-Website-Estimate repo, not from the page, so I only saw the labels that sit in the page. Email wording sent to people, hover text and the Designer's unpublished drafts are also unchecked. I couldn't confirm names such as "Cottril" against the real people.

**Still open:** None of the above is fixed. R-052 stays planned, evidence none, acceptance pending.

**Needs Michael:** (1) Whether the site needs a privacy or cookie page before launch. There is none. (2) The "needs Michael's decision" rows above, mainly the Kent Life copy, the Insight name and the testimonial details.

**Next useful action:** Michael says which of the "clear fix" rows to apply; an agent then fixes them in the Designer and CMS, after a backup (R-052).

**Handoff:** The raw page text I read is in /tmp/mwp141 on the Mac Studio and may be gone later; rerun by downloading the pages in the staging sitemap. The CMS copy lives in the Portfolio collection, so most fixes are CMS item edits, not page edits.

## 30 October 2026 — Claude (night shift) — Six new tasks written up (R-077 to R-082)
**Changed:** Added six roadmap items from Michael's task list (brief #140): R-077 (two flashes when the SB menu closes) and R-078 (home page link on /estimate's SB anchor links), both in Phase 7 beside R-030; R-079 (bubbles to Quote mark transition scrolling back up), R-080 (Ticker Section enhancements), R-081 (Nav Menu Button jump) and R-082 (layout changes to project pages), all in Phase 2. R-081 and R-082 were also in the boss inbox without items. The headings in the inbox (Finish MWP site, landing pages, social campaign, Adjust Estimator, Launch prep, Responsive layouts, Page transitions) are already covered by the phases. Closed the boss reminder about the R-031 fade, which is built and accepted.

**Outputs:** ROADMAP.md and this entry only. No Webflow, site or task changes.

**Checked how:** Read the roadmap and compared task IDs; none of the six were already in it.

**Still open:** Michael to confirm the guesses marked in R-077 to R-082. R-080 and R-082 had no detail at all.

**Needs Michael:** Nothing blocking. Three roadmap items have had their tasks deleted in his list and are kept for him to decide: R-036 (Remove pixel page-transition), R-037 (Improve project page transition) and R-059 (Redirect the old site's addresses and move the domain). Also, his reorder put R-038 and R-076 before R-075; I left it as he set it.

**Next useful action:** Michael confirms or corrects the guesses; then pick the next Phase 2 item.

## 26 October 2026 — Codex — Testimonials background layer approved (R-031)
**Changed:** Recorded Michael's reply, “Approved”, to the background layer proposal from brief #126. The overlay decision is now Accepted (D-022). The fade remains in progress, with evidence none and acceptance pending.

**Outputs:** DECISIONS.md and this STATUS entry only. No Webflow changes.

**Checked how:** Read STATUS, the relevant scope, roadmap and decisions, and the recent Git history through 3755697. The working tree was clean. Not checked: the fade on published staging; it has not been built.

**Still open:** Add the approved background layer and its fade, read the changes back, then check the published staging animation in Chrome.

**Needs Michael:** Nothing further to decide about the proposed layer. Check and back up after the fade is ready on staging.

**Next useful action:** Continue the testimonials background fade using the approved proposal (R-031).

**Handoff:** This reply session records approval only. The next implementation session should recover the exact approved class name and properties from brief #126's question card; they are not listed in D-022. Follow the required backup procedure for that new session. The earlier backups and export are evidence of the previous read-only run, not of a completed fade.

## 26 October 2026 — Codex (night shift) — Testimonials background fade awaiting approval (R-031)
**Changed:** Cleared R-031's old blocked state and restarted it. I read the Home page structure and the end of the existing Testimonial Wall animation. The proposed overlay needs a new Designer style, so I asked Michael to approve its name and styling before I add it (D-022).

**Outputs:** No Webflow page, style, interaction, or custom-code changes. The required backups “boss · brief #126 · before” and “boss · brief #126 · after” were both created in Designer Settings → Backups and recorded in boss. The Webflow data export was saved to a scratch folder outside this repo. The before and after exports match, so there are no changed Webflow snapshot files to commit. The snapshot does not include interactions or animations.

**Checked how:** Read the Home page tree, page metadata, classes, variables, components, collections, and site/page custom code through Webflow MCP. Read back the Testimonial Wall interaction; its final movement ends at position 192. The Designer Backups list showed both named backups. Not checked: the fade on the published staging site, because no change was made or published.

**Still open:** The overlay and its final opacity animation. R-031 remains in progress with evidence none and acceptance pending.

**Needs Michael:** Approve the proposed testimonial overlay style in boss (D-022). The specific name and properties are in the question card.

**Next useful action:** After Michael approves the proposed style, add the overlay and fade it during the final beat of the Home page Testimonial Wall animation, then read it back and prepare it for his staging check.

**Handoff:** The backup recorder is now working. The before and after backups were both made through the Designer. Do not create the overlay class until Michael approves the proposal; the site rule D-006 requires approval of its name and properties. The read-only snapshot export is in `/private/tmp/boss-webflow-before-126/baseline.json`; interactions are not represented in snapshots.

## 26 October 2026 — Claude (night shift) — New task written up (R-076)
**Changed:** Added R-076, "Add a contents device that runs alongside the main scrollbar" (Phase 2, after R-075), from Michael's task 43612327. Its home page, desktop-first scope is inferred, marked "confirm". The other seven tasks in the boss inbox (Finish MWP site, MWP landing pages, Launch MWP social campaign, Adjust Estimator, Launch prep, Responsive layouts, Page transitions) are headings already covered by the goal and phases, as the roadmap preface says, so they got no item.

**Outputs:** ROADMAP.md only. No Webflow, site or task changes.

**Checked how:** Read the roadmap and compared task IDs; no other item carries 43612327.

**Still open:** Michael to confirm the guesses in R-076.

**Needs Michael:** Nothing blocking.

**Next useful action:** Offer design options for the contents device (D-007) when Michael is ready.

## 25 October 2026 — Codex (night shift) — Backup recorder blocked (R-031)
**Changed:** No page or animation changes. In Chrome, I created staging backups named “boss · brief #103 · before” and “boss · brief #103 · after”. The fade remains blocked.

**Outputs:** Both backup names appeared in Webflow’s Backups list. No snapshot was exported and no Webflow MCP tool was called.

**Checked how:** Opened a fresh Chrome tab and checked the staging Backups list. The boss backup recorder refused two attempts to record the visible before backup, each saying no backup existed. A later attempt to record the after backup was refused by the same gate. Both backups appeared in the list. Not checked: the page animation and the snapshot export.

**Still open:** The recorder must accept the before backup before Webflow MCP access can proceed. The fade, snapshots and Michael’s staging check remain open.

**Needs Michael:** Retry brief #103 in a fresh session once boss accepts the before backup record.

**Next useful action:** Re-run R-031 after the backup record is accepted; make the required snapshots before any Webflow change.

**Handoff:** The staging Backups list showed “boss · brief #103 · before” and “boss · brief #103 · after”. Two calls to `boss_webflow_backup` with `confirmed: true` for the before backup were refused by the pre-tool gate with “No backup yet”. The after-record call was refused by the same gate. Do not call Webflow MCP until the boss recorder accepts the before backup. No page, animation, or snapshot changes were made.

## 25 October 2026 — Codex (night shift) — Testimonials background fade blocked (R-031)
**Changed:** No Webflow changes. The required “before” backup could not be made because Chrome rejected access to Webflow after the site access prompt was declined. R-031 is marked blocked; acceptance remains pending.

**Outputs:** No snapshot exported. The required backup “boss · brief #103 · before” was not created or confirmed, so Webflow tools were not used. The matching “after” backup also could not be made or confirmed.

**Checked how:** Opened a fresh Chrome tab to the madewithpixels Backups page; Chrome reported that origin approval for webflow.com was declined.

**Still open:** The before/after backups and the fade itself.

**Needs Michael:** Allow Chrome access to Webflow on this brief so the backup and site work can proceed.

**Next useful action:** Re-run brief #103 once Chrome can open Webflow.

**Handoff:** For the next agent: R-031 is blocked before any Webflow mutation. Read this entry and the boss report first. No backup or snapshot exists; create the named before backup and confirm it before calling any Webflow tool.

**Stage:** Building on staging (madewithpixels-dev.webflow.io). Desktop home page close to done; phone and tablet layouts, the estimate page and launch prep still to do. Not live: madewithpixels.co.uk still serves the old site.
**Last updated:** 26 October 2026 — Codex
**Reviewed at commit:** c62fa9e, before the R-031 implementation above
**Next action:** Continue R-031 with the approved background layer; then continue with R-029.
**Needs Michael:** Nothing further to decide about the R-031 layer; check and back up once the fade is ready on staging.

## 25 October 2026 — Claude (night shift) — New task written up (R-075)
**Changed:** your task "set border: 10px solid red; using the webflow ui on the hero section" is now R-075, in Phase 2 (desktop polish). I read it as the home page hero, all four sides (inferred — confirm). The seven other tasks without an item are group headings already covered by the phases, so I added nothing for them.
**Checked how:** read ROADMAP.md; documents only, no Webflow or site changes. Evidence: n/a.
**Still open:** nothing for this brief.

## 25 October 2026 — Claude (night shift) — D-001 settled as technical
**Changed:** D-001 (the project docs live in this repo) set to Accepted as a technical decision under D-096. It changes nothing Michael sees; he can reopen it.
**Checked how:** read DECISIONS.md and STATUS.md; no code touched.
**Still open:** nothing for this brief.

## 25 October 2026 — Claude (night shift) — Menu blur shortened (R-033)
**Changed**
- R-033: the page blur after a menu jump now holds for 0.45 seconds instead of 0.9 (half, as you asked). The setting is `SETTLE_MS` in the home page head code.
- Webflow change: site madewithpixels, Home page (683cced100c63d0f60a847af), page head custom code. One value and its comment changed; the rest was written back exactly as read. Not published.
- The blur's own 0.3 second fade-out is unchanged. If it still feels slow, that is the next thing to shorten.

**Outputs:** the echoed Webflow code shows `SETTLE_MS = 450`.

**Checked how:** read the code back from Webflow after writing. Not checked on staging: the Designer doesn't run custom code and nothing is published yet. Evidence: none.

**Still open:** the repo copy of the head code (R-029) isn't made yet, so it was not updated.

**Needs Michael:** publish to staging and try the menu links. Watch for sections snapping into place as the blur lifts; if they do, go back to about 650.

**Next useful action:** Michael's check on staging.

## 24 October 2026 — Claude (Cowork) — New task: clickable wall
**Changed**
- Your new task "Clickable testi-wall" is roadmap item R-074, at the end of the desktop polish (Phase 2). Read as the folio wall, where the portfolio images are (inferred — confirm).
- Every roadmap item now names its task in your boss list, so new and ticked tasks can be matched.

**Checked how:** all 74 items matched a task by its exact wording. Evidence: n/a (documents).

## 24 October 2026 — Claude (Cowork) — Order agreed
**Changed**
- SmashBurger's update (R-030) moved to a new last phase: finish this site as far as possible, then SmashBurger, then bring its release in (D-021).
- Scripts move to jsDelivr at launch prep, not now (D-003, accepted).
- The four suggestions (R-045, R-052, R-059, R-063) agreed by Michael and added to his boss list, under Responsive layouts and Launch prep.

**Checked how:** the four new tasks read back from boss's database. Evidence: n/a (documents).

## 24 October 2026 — Claude (Cowork) — Retrofit baseline
**What this is:** the first record for the site in the boss four-doc structure, built from your task list in boss, the session notes in the "MWP Website 2026" Claude project, and the site as it stands.

**Changed**
- New: SCOPE.md, ROADMAP.md (73 items), DECISIONS.md (20 decisions), this STATUS.md, AGENTS.md and CLAUDE.md.
- ROADMAP: every task in your "madewithpixels Website" list is an item with your wording. 28 ticked tasks are recorded as built and accepted on the date you ticked them. 40 open tasks are in a suggested order in six phases (the jsDelivr task is split into two steps), plus 4 suggestions that weren't on your list, each marked "Suggested — not on your list".
- Your list in boss is untouched. Nothing in Webflow was changed.
- **Time logged, at your request:** 9 entries on "Finish MWP site" in boss, one per month from June 2025 to October 2026, about 232 hours in all, not billable. How it was worked out:
  - Read all 584 backups in the site's Backups page (2 June 2025 to 24 October 2026).
  - Backups less than 90 minutes apart count as one sitting; each sitting gets its length plus 30 minutes for the work before its first backup. That comes to about 247 hours over 112 sittings.
  - Time already logged on this project (about 15 hours, 24 September to 24 October) was taken off the month it was in, so nothing counts twice.
  - Treat it as a floor: Webflow seems to keep fewer automatic backups as they age, so older months may be short.
  - Each entry says it's an estimate. To redo it with a different gap, delete the nine entries dated the last working day of each month that start "Estimate for".

**Checked how**
- Task list read from boss's database on 24 October 2026 (76 tasks: 28 ticked, 40 open, 8 group headings). Evidence: n/a (documents).
- Time entries: the nine new entries were read back; the project's logged total is now 14,797 minutes (about 247 hours), matching the estimate.

**Built in sessions but not on your list** (for the record; all on staging, most checked by you):
- Scroll magnet on Intro, About, ticker, pricing and portfolio (D-019).
- Menu jumps land in the right place and nothing shows through behind Pricing (D-017).
- Pricing cards line up at every desktop width; pricing anchor fixed.
- Folio hover v3 for the Magic Mouse; the portfolio links work again (the Container class had pointer-events off).
- Testimonial bubbles become a speech bubble that spins into the logo every four seconds (D-018).
- Header phone and email buttons open on hover (desk only); the open-menu restyle (local classes).

**Still open (loose ends from the session notes, not on your list)**
- The bubble fly-in hasn't been tried on Android.
- Open menu: a raspberry close button while it's open; the Estimate button style (a new class, waiting for your OK).
- Tidy: the unused blur rule and the old pixel-transition span rule in the site head.
- Scroll magnet: should a menu click turn it off for a moment? (The Work landing sits right at Portfolio's catch zone.)
- Folio wall: deleting the original, uncompressed images once you're happy (optional).

**Open questions (not blocking)**
- Where the docs live (D-001): here, rather than the separate Webflow docs folder boss's plan describes.
- Whether a tick in your boss list means you're happy with it: the 28 ticked tasks are recorded as accepted on the day you ticked them.
- Success criteria in SCOPE.md.
- Is the old Azure site still what madewithpixels.co.uk serves? (R-059)

**Next useful action:** Phase 1: copy every script and style block from Webflow's custom code into this repo (R-029).

**Handoff:** for the next agent. Read STATUS, then ROADMAP's Phase 1. The site's code is still in Webflow's custom code boxes (site head and footer; home page head and footer; project template). Local working copies from 24 October are not in this repo yet. This folder isn't registered with boss yet (no `boss.repo` key in its git config), and the shared shell on Michael's Mac can't commit here (git needs to delete its lock files, which that shell isn't allowed to do), so leave committing to Michael or a Claude Code session on the Mac.

## 25 October 2026, 16:23 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 25 October 2026 — Accepted by Michael in boss: R-033 (checked: not stated)


## 26 October 2026 — Codex (night shift) — Testimonials background fade built (R-031)
**Changed:** The earlier #126 session stopped after finding there was no separate background layer to fade; it made no Webflow changes while another agent had the page. With Michael's later approval of the layer, I added one behind the testimonial wall and faded it to clear during the final beat of the existing animation. The content wall stays on its own layer.

**Outputs:** On the staging site, Home page `683cced100c63d0f60a847af`, I added the first-child overlay div `c95a444f-543c-0f53-9b34-2d6337668b4c` with class `testi-wall_bg-overlay` (`b6626c03-a16b-0c93-4f6f-cbf4ab9fbfba`). Its slate colour matches the previous section background. I moved that colour from `.testi-wall` to the overlay. The existing interaction `i-cfca0496` now fades the overlay from full to clear from position 182 over 10 units. I published the site to `madewithpixels-dev.webflow.io` only; the final publish completed at 12:17:20. No custom domain was selected.

The before backup “boss · brief #133 · before” was already made in Designer and recorded in boss. After the changes, Designer Settings → Backups showed “boss · brief #133 · after” at 12:08:25; I recorded it in boss. The page and class snapshots are in `snapshots/pages/home.json` and `snapshots/styles/classes.json`. They are sorted, valid JSON and include the overlay. Snapshots do not include interactions or animations; I read the interaction back separately.

**Checked how:** Read the Home page tree and styles back through Webflow. The tree shows the overlay as the first child of the testimonial section with the intended class. The interaction read-back shows the opacity action targeting that element at the end of the wall's animation. On published staging in Chrome at 2044 × 1107, the overlay appeared in the page and its computed opacity was 0.0886 near the end of the transition, then 0 after scrolling into Contact. Evidence: verified (live). Acceptance: pending Michael's look.

**Still open:** Michael's visual check and acceptance on staging.

**Needs Michael:** Check the Testimonials fade on staging and back up after the task, as usual.

**Next useful action:** Michael checks the fade on the staging Home page (R-031).

**Handoff:** The first staging publish I checked did not include the overlay, even though Webflow's element tree did. I republished to the Webflow subdomain and confirmed the overlay and its changing opacity in Chrome. The final site publish timestamp is 12:17:20; the after backup contains the same design changes. The snapshot cannot show the timeline action, so keep the interaction read-back as separate evidence.

## 26 October 2026, 12:24 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 26 October 2026 — Not yet, Michael in boss: R-031 — *"This has not been done yet - explain why, getting frustrated now you've ben goin round in circles on this"*. Acceptance stays pending.

## 26 October 2026, 12:39 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 26 October 2026 — Accepted by Michael in boss: R-031 (checked: not stated)

## 30 October 2026, 20:36 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-038 before R-075 (dragged its task in boss).
- Michael moved R-076 before R-075 (dragged its task in boss).


## 31 October 2026 — Claude (night shift) — R-081 Try block rewritten (brief #150)
**Changed:** R-081's Try block now asks Michael to check both the original sideways nudge and the new problem he reported: "the nav is now continually shaking side to side" while the menu is open. State and Evidence untouched; Acceptance still pending.
**Still open:** the shaking is not investigated. Likely suspect (inferred): the R-081 head rule forces a permanent scrollbar while Lenis locks the page, which may fight the scroll lock or the background effect. Needs a look on published staging with Chrome; not checked tonight (no browser).
**Needs Michael:** say whether the shaking is still there.

## 31 October 2026, 09:37 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Not yet, Michael in boss: R-083 — *"The scroll bars from the copy and image div stay in place which ruins the effect"*. Acceptance stays pending.


## 31 October 2026 — Claude (night shift) — R-081 Try line rewritten for sign-off (brief #151)
**Changed:** R-081's Try line now says plainly what Michael can expect: the first nudge is fixed, but the side-to-side shaking he reported is not investigated, so it will probably still shake. State, Evidence and Acceptance untouched.
**Still open:** the shaking itself (suspect, inferred: the permanent-scrollbar head rule fighting the scroll lock). Needs a look on published staging in Chrome.
**Needs Michael:** nothing new; a brief to investigate the shaking would be the useful next step.
— Claude (night shift)

## 31 October 2026, 09:50 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Not yet, Michael in boss: R-081 — *"I can't judge whether it's fixed because now - when open, everythign in the menu is constanty shifting side to side like it's being driven by the faulty terminal shader."*. Acceptance stays pending.
- 31 October 2026 — Accepted by Michael in boss: R-081 (checked: Looks better - doesn't shift)

## 31 October 2026, 09:52 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-054 (checked: Looked at brief #144's result.)
- 31 October 2026 — Accepted by Michael in boss: R-056 (checked: Looked at brief #144's result.)

## 31 October 2026, 10:05 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Not yet, Michael in boss: R-038 — *"Option 1 is fine"*. Acceptance stays pending.

## 31 October 2026, 11:52 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-038 (checked: not stated)

## 31 October 2026, 12:27 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-052 (checked: Looked at brief #157's result.)

## 31 October 2026, 12:40 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Not yet, Michael in boss: R-083 — *"It's not quite right yet - the image div scrollbar appears halfway through the transition. It looks like you're treating the scroll-bars differently than the other elements, perhaps they should just slide too instead of you trying to hide them?"*. Acceptance stays pending.
- 31 October 2026 — Accepted by Michael in boss: R-040 (checked: Looked at brief #142's result.)
- 31 October 2026 — Accepted by Michael in boss: R-041 (checked: Looked at brief #142's result.)
- 31 October 2026 — Accepted by Michael in boss: R-043 (checked: Looked at brief #142's result.)
- 31 October 2026 — Accepted by Michael in boss: R-045 (checked: Looked at brief #142's result.)
- 31 October 2026 — Accepted by Michael in boss: R-044 (checked: Looked at brief #143's result.)
- 31 October 2026 — Accepted by Michael in boss: R-039 (checked: Looked at brief #143's result.)

## 31 October 2026, 12:40 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-082 before R-032 (dragged its task in boss).

## 31 October 2026, 14:37 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-046 (checked: Looked at brief #158's result.)

## 31 October 2026, 15:34 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-079 (checked: Looked at brief #161's result.)

## 31 October 2026, 15:40 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Not yet, Michael in boss: R-078 — *"Telll me the options here."*. Acceptance stays pending.

## 31 October 2026, 17:41 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-088 (checked: not stated)

## 31 October 2026, 21:28 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-078 (checked: Looked at brief #173's result.)

## 31 October 2026, 21:53 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 31 October 2026 — Accepted by Michael in boss: R-085 (checked: not stated)
- 31 October 2026 — Accepted by Michael in boss: R-084 (checked: not stated)

## 1 November 2026, 14:58 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 1 November 2026 — Accepted by Michael in boss: R-080 (checked: not stated)


## 1 November 2026 — Codex — remove duplicate ticker dash and lift resting text colour (R-035)
**Changed:** hid the en-dash glyph inside each gradient separator while preserving its width and gradient bar. Changed the existing `.ticker__item` colour from `#4f6d75` to `#2f4d55`, about 10% brighter than slate `#2b464e`; the scroll-lit raspberry remains `#d9466c`. Centre-out stagger is retained.
**Outputs:** Home footer read back with the separator fix; `Ticker__Item` read back with the new colour. Mirrored the footer in `snapshots/custom-code.json`, the marquee script in `ticker-marquee.js`, and the class snapshot. Published to the staging domain only. A fresh Chrome tab loaded staging; its accessibility tree confirms the page but does not prove the rendered colours or separator appearance. No new class.
**Checked how:** MCP read-back confirms the exact colour and script insertion; Chrome loaded the published staging page. Its accessibility tree does not expose the separator rendering or computed text colour, so visual confirmation remains open.
**Still open:** live visual check and Michael's acceptance.
**Needs Michael:** review the separator bar and resting text colour on staging, then back up.
**Next useful action:** Michael’s visual check of the published marquee.
— Codex

## 2 November 2026, 14:51 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 2 November 2026 — Not yet, Michael in boss: R-051 — *"Pull the report out into it's own document"*. Acceptance stays pending.
- 2 November 2026 — Not yet, Michael in boss: R-050 — *"Pull the report out into it's own document"*. Acceptance stays pending.

## 2 November 2026, 14:57 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 2 November 2026 — Not yet, Michael in boss: R-051 — *"You asked: Yes or no on the proposed wording. Yes You asked: Whether the consultation is free (the button wording depends on it). Yes You asked: Which of the two price displays to keep. The one on the right — it's what users have been seeing during the process. You asked: Whether you want per-answer advice lines (needs the estimate tool's code changed). Yes I think that would be helpful"*. Acceptance stays pending.
- 2 November 2026 — Not yet, Michael in boss: R-050 — *"You asked: Yes or no on the proposed wording. Yes You asked: Whether the consultation is free (the button wording depends on it). Yes You asked: Which of the two price displays to keep. The one on the right — it's what users have been seeing during the process. You asked: Whether you want per-answer advice lines (needs the estimate tool's code changed). Yes I think that would be helpful"*. Acceptance stays pending.
- 2 November 2026 — Not yet, Michael in boss: R-053 — *"I don't know where to find the proposed alt tags"*. Acceptance stays pending.

## 2 November 2026, 15:25 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 2 November 2026 — Accepted by Michael in boss: R-051 (checked: Agreed on all your points)
- 2 November 2026 — Accepted by Michael in boss: R-050 (checked: Agreed on all your points)

## 2 November 2026, 17:10 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 2 November 2026 — Accepted by Michael in boss: R-053 (checked: Looked at brief #251's result.)

## 3 November 2026, 23:10 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-094 before R-085 (dragged its task in boss).
- Michael moved R-034 before R-085 (dragged its task in boss).

## 4 November 2026, 13:05 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 4 November 2026 — Not yet, Michael in boss: R-099 — *"Good so far - but I want more detail. The about section has an intro, an 'our promise' section, a 'we work with' section and a 'Our technology' (might need a better title) section"*. Acceptance stays pending.
- 4 November 2026 — Not yet, Michael in boss: R-099 — *"Looks good. Some changes: The contents markers need to be readable on every BG colour the site has, Will a mix blending mode be of use there? The lines are too spaced apart - it should be 25% tighter The sub-sections of the about entry aren't immediately obvious as sub-sections - improve it"*. Acceptance stays pending.

## 4 November 2026, 13:56 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 4 November 2026 — Not yet, Michael in boss: R-099 — *"/Users/michaelauty/Desktop/Screenshot 2026-11-04 at 13.45.13.png Make sense?"*. Acceptance stays pending.

## 5 November 2026, 19:41 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 5 November 2026 — Accepted by Michael in boss: R-105 (checked: not stated)
- 5 November 2026 — Accepted by Michael in boss: R-106 (checked: not stated)
- 5 November 2026 — Accepted by Michael in boss: R-107 (checked: not stated)
- 5 November 2026 — Accepted by Michael in boss: R-108 (checked: not stated)
- 5 November 2026 — Accepted by Michael in boss: R-110 (checked: not stated)
- 5 November 2026 — Accepted by Michael in boss: R-111 (checked: not stated)

## 9 November 2026, 13:58 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-120 before R-106 (dragged its task in boss).
- Michael moved R-119 before R-106 (dragged its task in boss).

## 9 November 2026, 14:02 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 9 November 2026 — Accepted by Michael in boss: R-114 (checked: Looked at brief #355's result.)

## 10 November 2026, 15:36 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 10 November 2026 — Accepted by Michael in boss: R-133 (checked: not stated)
- 10 November 2026 — Accepted by Michael in boss: R-129 (checked: not stated)
- 10 November 2026 — Accepted by Michael in boss: R-119 (checked: not stated)

## 11 November 2026, 17:07 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 11 November 2026 — Accepted by Michael in boss: R-137 (checked: not stated)

## 11 November 2026, 17:10 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 11 November 2026 — Accepted by Michael in boss: R-141 (checked: Looked at brief #376's result.)
- 11 November 2026 — Accepted by Michael in boss: R-083 (checked: not stated)
- 11 November 2026 — Accepted by Michael in boss: R-140 (checked: not stated)
- 11 November 2026 — Accepted by Michael in boss: R-143 (checked: not stated)

## 12 November 2026, 21:42 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 12 November 2026 — Accepted by Michael in boss: R-142 (checked: Looked at brief #575's result.)
- 12 November 2026 — Accepted by Michael in boss: R-145 (checked: not stated)

## 12 November 2026, 22:27 — boss runner *(Michael's verdicts, R-092)*
Written in from the Needs you queue on boss's Agents page. The verdicts are Michael's; the runner only records them.
- 12 November 2026 — Not yet, Michael in boss: R-160 — *"Slower still please"*. Acceptance stays pending.
- 12 November 2026 — Accepted by Michael in boss: R-152 (checked: Looked at brief #582's result.)
- 12 November 2026 — Not yet, Michael in boss: R-151 — *"The angled transition isn't visible, it should be revealing the faulty terminal beneath the section. When the 'Built to Last' section comes in - it's still scrolling vertically as the 'focussed on' box moves in from the right which gives the movement an undesirable diagonal movement."*. Acceptance stays pending.
- 12 November 2026 — Not yet, Michael in boss: R-148 — *"Not right yet, the mask animations on the pricing cards are still firing, remove them from the tablet breakpoint too"*. Acceptance stays pending.

## 21 November 2026, 13:00 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-206 before R-102 (dragged its task in boss).
- Michael moved R-162 before R-075 (dragged its task in boss).
- Michael moved R-189 before R-084 (dragged its task in boss).
- Michael moved R-191 before R-189 (dragged its task in boss).
- Michael moved R-164 before R-084 (dragged its task in boss).
- Michael moved R-186 before R-084 (dragged its task in boss).
- Michael moved R-167 before R-087 (dragged its task in boss).
- Michael moved R-205 before R-167 (dragged its task in boss).
- Michael moved R-205 before R-087 (dragged its task in boss).
- Michael moved R-174 before R-191 (dragged its task in boss).
- Michael moved R-206 before R-191 (dragged its task in boss).
- Michael moved R-164 before R-174 (dragged its task in boss).
- Michael moved R-186 before R-174 (dragged its task in boss).
- Michael moved R-174 before R-186 (dragged its task in boss).
- Michael moved R-206 before R-186 (dragged its task in boss).
- Michael moved R-186 before R-174 (dragged its task in boss).
- Michael moved R-189 before R-174 (dragged its task in boss).
- Michael moved R-191 before R-181 (dragged its task in boss).

## 21 November 2026, 13:23 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-205 before R-167 (dragged its task in boss).

## 21 November 2026, 13:34 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-174 before R-164 (dragged its task in boss).
- Michael moved R-206 before R-164 (dragged its task in boss).

## 27 November 2026, 22:33 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-164 before R-174 (dragged its task in boss).
- Michael moved R-220 before R-164 (dragged its task in boss).
- Michael moved R-217 before R-164 (dragged its task in boss).
- Michael moved R-189 before R-164 (dragged its task in boss).
- Michael moved R-186 before R-174 (dragged its task in boss).
- Michael moved R-181 before R-154 (dragged its task in boss).
- Michael moved R-164 before R-189 (dragged its task in boss).
- Michael moved R-186 before R-189 (dragged its task in boss).
- Michael moved R-174 before R-189 (dragged its task in boss).
- Michael moved R-181 before R-191 (dragged its task in boss).
- Michael moved R-164 before R-220 (dragged its task in boss).
- Michael moved R-186 before R-220 (dragged its task in boss).
- Michael moved R-174 before R-220 (dragged its task in boss).
- Michael moved R-189 before R-174 (dragged its task in boss).
- Michael moved R-206 before R-220 (dragged its task in boss).

## 30 November 2026, 10:40 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-174 before R-164 (dragged its task in boss).

## 7 December 2026, 18:07 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-206 before R-174 (dragged its task in boss).

## 8 December 2026, 17:18 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-164 before R-174 (dragged its task in boss).
- Michael moved R-186 before R-174 (dragged its task in boss).

## 8 December 2026, 17:46 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-164 before R-206 (dragged its task in boss).
- Michael moved R-186 before R-164 (dragged its task in boss).

## 9 December 2026, 23:35 — boss runner *(Michael's roadmap order, R-120)*
Written in from Michael's task list in boss. The order is his; the runner only moves the items. If a move breaks a dependency, tell him; don't undo it.
- Michael moved R-210 before R-181 (dragged its task in boss).

