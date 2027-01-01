# mwp-webflow

The madewithpixels website's project record (SCOPE, ROADMAP, DECISIONS, STATUS, AGENTS) and its custom code.

## How the site loads its code (7 Dec 2026)

The Webflow page boxes hold almost no code now. The custom JavaScript is built from this repo and served by jsDelivr:

| Where in Webflow | What it loads | Source |
|---|---|---|
| Site settings, header (registered script) | `perf.min.js` (MWPPerf), its own bundle, runs first | `src/perf/` |
| Site settings, header (custom code) | `arrive.min.js`, every page, before first paint | `src/arrive/` |
| Site footer | `site.min.js`, every page | `src/site/` |
| Home page footer | `home.min.js`, Home only | `src/home/` |
| Site settings, header (custom code) | `site.min.css`, every page (a stylesheet link) | `src/site/index.css` |
| Home page, header (custom code) | `home.min.css`, Home only (a stylesheet link) | `src/home/index.css` |

Each tag is pinned to a commit id, for example `.../mwp-webflow@4d73d91/dist/home.min.js`. Never use `@latest` or a branch name. A new commit id means a new
address, so jsDelivr and browsers never serve a stale file. Code that must run before first paint (shared core, opened-scrolled check, page transitions,
arrival cover, logo hide, terminal settings) is in `arrive.min.js`, a plain blocking tag: never add `defer` or `async` to it. The shared core is also in
`site.min.js`, which only uses its copy if `arrive.min.js` failed to load. The cookie banner's settings, its "denied by default" signal and the held-back
Google Analytics tags stay there too; the rest of the banner is in the bundles (`src/_vendor/cookie-consent/README.txt`). The two stylesheets are pinned the same way (to the commit that last changed the
CSS, which can be older than the script pins).

The heatmap/clickmap tool is built separately with Codex. Its loader stays in the Site footer. The hook lines inside `folio-preview.js`, `scroll-magnet.js` and
`scroll-order-and-menu-jump.js` (`MWPMaps`, `mwp:scroll-motion`, `mwp:navigation-jump`) are carried across unchanged: do not edit them.

## The folders

```
src/
  arrive/      every page, before first paint -> dist/arrive.min.js
  perf/        every page            -> dist/perf.min.js
  site/        every page            -> dist/site.min.js
  home/        Home page             -> dist/home.min.js
  estimate/    Estimate page         -> dist/estimate.min.js   (not used yet: the Estimate tool is its own repo)
  portfolio/   project pages         -> dist/portfolio.min.css (not used yet)
  workbench/   SmashBurger page      -> dist/workbench.min.js and .css (/lab/smashburger; built from the Smashburger-Webflow-Navbar repo)
  lab/         colour lab            -> dist/lab.min.js        (only loaded by ?lab on staging)
  _shared/     used by more than one bundle (the shared core)
  _vendor/     unchanged copies from other repos: Lenis, cookie banner, the terminal's Home logo resolve
  _retired/    old source kept for reference, not built (folders starting with _ are skipped)
dist/          the built, minified files (with .map source maps). Committed, because jsDelivr serves them from GitHub.
snapshots/     copies of the Webflow code boxes before and after each change (rollback)
build.cjs      the build script (esbuild)
ship.cjs       build, commit, push and print the new tags
```

A bundle is any folder in `src/` with an `index.js` and/or `index.css`. The index file lists, in order, which files go in (`import './ticker.js';`).
The order is the run order. To add a script: put the file in the folder and add one line to the index.

## The Cloudflare mirror (fallback if jsDelivr is down)

The two stylesheets are render-blocking, so if jsDelivr failed the page would load unstyled. A copy of `dist/` is therefore kept on Cloudflare at
`https://mwp-webflow.madewithpixels.workers.dev` (a Worker named `mwp-webflow` that only serves static files; config in `wrangler.jsonc`).

- **How the fallback works:** each stylesheet link in Webflow has an `onerror` that, if the jsDelivr file does not load, switches the link to the same file on
  the mirror. The scripts have no fallback (only the stylesheets do).
- **Keeping it current:** `npm run ship` uploads `dist/` to the mirror after the push and the jsDelivr check, and prints "mirror updated". If it prints
  "mirror NOT updated", the push is still fine: run `npx wrangler deploy` yourself.
- **First time on a new Mac, or if it asks you to sign in:** run `npx wrangler login` once and approve it in the browser.
- **It serves the latest build, not a pinned commit.** The Webflow links stay pinned to a commit, so if you change CSS and ship but have not yet moved the
  pin in Webflow, the fallback copy is slightly newer than the page expects. Fine for a fallback; move the pins promptly.
- **Check it works:** open `https://mwp-webflow.madewithpixels.workers.dev/site.min.css` in a browser; you should see the minified stylesheet.
- **Test the fallback itself:** in the browser console on a staging page, add a stylesheet link with a wrong jsDelivr commit id and the same `onerror`; it should
  switch to the mirror address and load.
- **If the mirror ever needs recreating:** Cloudflare dashboard, Workers & Pages, Create application, Upload your static files, name `mwp-webflow`, upload the
  `dist` folder (the stylesheets are all that matters), or just run `npx wrangler deploy` here.

## Set-up (once)

Needs Node (check with `node -v`). In Terminal, in this folder: `npm install`.

## Working on the code locally (VS Code or Claude Code)

1. Open this folder in VS Code (or start Claude Code in it).
2. In a terminal run `npm run dev`. It builds everything, rebuilds on every save in `src/`, and serves `dist/` at `http://localhost:5173/`
   (for example `http://localhost:5173/home.min.js`). Leave it running. Stop it with Ctrl+C.
3. Open the staging site with `?local` on the end: `https://madewithpixels-dev.webflow.io/?local`. From then on, in that browser tab session, staging loads
   `site.min.js` (and `home.min.js` on the Home page) from your Mac instead of jsDelivr. Save a file, wait a moment, refresh, and you see the change.
4. Add `?local=off` to go back to the live (jsDelivr) copies. Closing the tab also ends it.

Things to know:
- This only works on `*.webflow.io`, never on the live domain, and only on the machine running `npm run dev`. Other people and your phone still see the jsDelivr copies.
- Use Chrome or Firefox. Safari blocks a secure page loading from `http://localhost`.
- If `npm run dev` isn't running, the page quietly falls back to the jsDelivr copies.
- The built files start with a one-line guard, so if both a local and a deployed copy of the same bundle arrive, only the first one runs.
- The `?local` loader is a tiny registered script (LocalDev) applied to the Site header in Webflow. It does nothing on the live domain.

## Putting a change live (staging first)

1. Edit in `src/`. Check it with `npm run dev` and `?local`.
2. In Terminal, in this folder: `npm run ship -- "what changed"`
   It builds, commits everything, pushes, waits until jsDelivr serves the files, updates the Cloudflare mirror, and prints the commit id and the exact tag lines.
3. Put the new commit id into the Site footer tag and/or the Home footer tag in Webflow (or tell Claude the id and it switches them), publish to staging, and test.
4. Only publish to the live domain once staging has been checked on Safari (Mac, iPad) and a trackpad.

Rollback: put the previous commit id back in the tag. The old code boxes are in `snapshots/` if you ever need to go back to inline code.

Manual alternative to `ship`: `npm run build`, then `git add -A`, `git commit -m "..."`, `git push`, then `git log --oneline -1` for the id.

## Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds everything once into `dist/` (clears `dist/` first) |
| `npm run watch` | Rebuilds each time you save a file in `src/` (no server) |
| `npm run dev` | `watch` plus the local server on port 5173 |
| `npm run ship -- "message"` | Build, commit, push, wait for jsDelivr, update the Cloudflare mirror, print the tags |
| `npx wrangler deploy` | Upload `dist/` to the Cloudflare mirror by hand |

## Staging-only tools

On `*.webflow.io` only (built into `src/site/dev-tools.js`): `?tune` loads the Webflow variable tuner, `?lab` loads the colour lab.

## Notes
- The build targets Safari 15 (the iPad Air 2 runs iOS 15.8), so newer syntax is rewritten for it. Safari 14 and older is not supported.
- Each bundle runs inside its own wrapper, so top-level names don't leak between scripts. Anything one script needs from another must be on `window`.
- The site and home bundles are loaded with `defer`, so they run after the page is parsed and before `DOMContentLoaded`, in page order: Lenis first, then `site`, then the heatmap loader.
- The old table of where each source file originally came from is in `docs/source-provenance-2026-11.md`.
