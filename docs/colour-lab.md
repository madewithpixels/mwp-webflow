# Colour lab (R-228, D-030)

A floating panel for trying colour schemes on the staging site, starting from the inverse (light) version of the dark slate design. Built on 27 November 2026 with Michael. It is a design tool, not part of the launch bundles, and it is **not loaded on the site today**.

## What it does
- **Your variables first.** Finds the colours in the Webflow variables on `:root` (ignoring `mwp-component-library*`, private `--_*` variables and transparent ones). Each has a swatch and a picker. Derived colours (`raspberry-dark` and similar) follow their source. Hard-coded colours that aren't variables sit lower down the list; any that match a variable's original value follow that variable.
- **Whole palette.** Hue shift, saturation and lightness sliders. Presets: Inverse (start), Original dark, Swap bg/text, Flip all.
- **Faulty Terminal: not here.** The lab used to carry its own terminal filter and overlay. Those were removed on 2 December 2026: Faulty Terminal v1.14.0 has its own GRADE controls (invert, keep hues, hue, saturation, lightness, contrast, tone, separate background and glyph controls) in its debug panel (`?ft-debug`), and the colour behind the canvas follows the grade. The lab only changes the page's colours.
- **Contrast.** Ratios against the background with AAA / AA / FAIL.
- **Controls.** Own colour picker (square plus hue strip); sliders with Shift for fine steps, mouse wheel, arrow keys, and double-click to reset. Draggable by the header; position remembered. "Copy variables" copies the current values as CSS. "Remove panel" removes it.
- **Pop out (⧉ in the header).** Opens the panel in its own browser window so it can sit beside the Faulty Terminal debug panel (a different window name, `mwp-lab-panel`, so both can be popped out at once). Copied from that panel's approach: the panel element moves into a named popup and the code keeps running in the page; a session flag (`mwp-lab-popped`) records it; when the page reloads or you go to another page, the popup shows "reconnecting…" and the next page finds the window by name and moves the panel back in, no click needed; closing the popup puts the panel back in the page. Shift-click opens Document Picture-in-Picture instead (Chrome and Edge only): always on top, but the browser closes it on every reload. Dragging is switched off while popped out. The first pop-out needs the click (browsers block popups without one).
- **Keep changes on refresh** (tick-box, on by default). Saves the colours and sliders in this browser (localStorage `mwp-lab-state`; the tick-box is `mwp-lab-keep`). Unticking clears what was saved.

It only previews. Nothing is written to Webflow: to use a scheme, copy the values into the Webflow variables.

## When it runs
Only on a `*.webflow.io` host, and only with `?lab` in the address. `?lab` sets a session flag so it survives navigation and refresh in the tab; `?lab=0` clears the flag. On the custom domain it does nothing even if loaded.

## Where the code lives
- Source: `src/lab/index.js` (plain ES5, no dependencies).
- Built: `dist/lab.min.js` (about 18.7 kB, 7 kB gzipped), built with the same esbuild settings as `build.cjs`. Note `npm run build` rebuilds every bundle, so run it as normal and this one comes out with the rest.
- It is its own bundle on purpose: it never joins the site or home bundles.

## How to switch it on (phase 2)
**Done on 2 December 2026:** registered inline script MWPLab 1.0.0, applied in the site footer, pinned to commit `282afdc`. To ship a change to the lab, push it, then re-register MWPLab with the new commit and a new version number. Delete MWPLab in Webflow when the lab is no longer wanted.

Add one registered inline script, in the footer, with this body (change the commit to the one that holds the `dist/lab.min.js` you want; pin to a commit, not `@main`, because jsDelivr caches branch names for hours):

```js
try{if(/\.webflow\.io$/.test(location.hostname)&&(/[?&]lab(=|&|$)/.test(location.search)||sessionStorage.getItem('mwp-lab'))){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/madewithpixels/mwp-webflow@COMMIT/dist/lab.min.js';document.head.appendChild(s)}}catch(e){}
```

The loader is about 300 characters, so it fits a registered script (2,000 character limit) and the custom code boxes. The check runs before anything is fetched, so visitors on the live domain download nothing. Delete the loader before launch, or leave it; it is inert on the live domain.

## History
- 27 November 2026: first built as a pasted `<script>`, which pushed the Site footer over its character limit, so it was compressed into six registered inline scripts plus a loader on staging. Michael held it back to avoid delaying launch; those scripts were deleted and the code moved here.
- The panel reads the colour variables on `:root` and the stylesheets' hard-coded colours. If the site's CSS is restructured (R-117 consolidation), re-check the hard-coded colour list.

## 2 December 2026
- Faulty Terminal filter and overlay removed (see above). Pop-out window added. Tested in headless Chromium: pop out, edit colours and sliders in the popup, reload the page (panel comes back into the popup with the values kept), close the popup (panel returns). Not yet tried in Safari or Firefox, or with the FT debug panel popped out at the same time.

## Known limits
- Hard-coded colours are found by scanning the stylesheets; ones set by script (for example the contact bubbles reading computed colours) follow only if they read the variables at the time.
- The terminal's own look is set in the Faulty Terminal library (its GRADE controls), not here. The site has had the version with those controls (v1.14.0) since December 2026; it is on v1.18.1 as of 27 December 2026.
- Accessibility: the contrast readout covers text against the background variable only; check real pairings (buttons, the ticker bands, pricing cards) by eye.
