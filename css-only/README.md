# madewithpixels, CSS only

The madewithpixels Home page with no JavaScript: every scroll animation is CSS. A test and a demo, separate from the live site. Nothing here is loaded by Webflow, and `npm run ship` doesn't build it.

**So far:** all of Home, with a menu, hover previews and a CSS version of the terminal. Only Home is here: other links go to the live site.

## Run it

Needs Node 22.23.4 or newer.

1. In Terminal, go to this folder inside the repo: `cd css-only`
2. First time only: `npm install`
3. `npm run dev`, then open the address it prints (usually http://localhost:4321)

While you work, Astro adds a small script that reloads the page when a file changes. The built page has none. To see that one: `npm run build`, then `npm run preview`.

## Put it online

It lives at `https://nojs.madewithpixels.co.uk`, on Cloudflare Pages, in a project called `madewithpixels-nojs`. That is separate from the live site and from the mirror of its code. Nothing publishes it automatically.

1. In Terminal, go to this folder inside the repo: `cd css-only`
2. `npm run deploy`. It builds the page and uploads it.
3. If it asks you to log in: `npx wrangler login`, then step 2 again.

First time only, in this order:

1. `CLOUDFLARE_ACCOUNT_ID=869e7e408b10dce7ee9620c38abbc315 npx --yes wrangler@4 pages project create madewithpixels-nojs --production-branch main`, then `npm run deploy`.
2. In the Cloudflare dashboard: **Workers & Pages**, **madewithpixels-nojs**, **Custom domains**, **Set up a custom domain**, `nojs.madewithpixels.co.uk`.
3. At LCN, add a CNAME record: host `nojs`, pointing to `madewithpixels-nojs.pages.dev`. Doing this before step 2 gives a 522 error.
4. Once it works, delete the first version, the `mwp-css-only` Worker.

It is Pages and not a Worker because a Worker can only use a domain whose DNS is at Cloudflare.

`public/_headers` tells search engines not to index it. Don't also block it with a robots.txt: a search engine that can't open the page never sees that instruction. The address is still public, so anyone who has it can open it.

`public/share.jpg` and the tags in `src/layouts/Layout.astro` are what a shared link shows.

## Open it in Stacki

Open the `css-only` folder itself as the project, not the whole repo. Stacki runs the page for you, so skip the steps above.

## CSS Timeline: drag the timings

A Stacki app that comes with this folder. It shows each section's timings as bars, edits the CSS directly, and moves the page to match.

1. In Stacki, open `css-only`.
2. At the top, pick one screen size, not the view with all of them side by side.
3. In the strip of icons on the left, click **Apps**.
4. Next to **CSS Timeline**, click **Open**.

| To | Do this |
|---|---|
| Change section | The list at the top, in the order they come on the page |
| Scrub the page | Drag along the numbers at the top, or just scroll the page |
| Play it | **Play**, or the space bar |
| Move a bar | Drag it. Hold Alt (Option) to stop it snapping |
| Change its length | Drag either end |
| Move one row of the wall | Click the arrow by **Fold**, **Unfold** or **Tiles**, then drag that row |
| Nudge | Arrow keys. Shift moves ten times as far, Alt changes the length |
| Change an ease or type a value | Click the bar, then use the strip along the bottom |
| Undo | Stacki's own undo. One drag is one step |
| Edit phone or tablet timings | Pick that size in Stacki. If the section has its own numbers there, those are the ones you see and change |

It can't add a new movement yet, only change the ones in the file. Its code is in `.stacki/apps/css-timeline/`. `npm test` checks the part that reads and writes the CSS.

## What's where

| File | What it holds |
|---|---|
| `src/pages/index.astro` | The page: the sections in order |
| `src/components/` | One file per section, and the small parts they share |
| `src/data/` | The wall's screenshots, the project list, the quotes, the wall of bubbles and the heart's pixels |
| `src/styles/tokens.css` | Colours, fonts and spacing, copied from Webflow |
| `src/styles/NAME.css` | A section at rest |
| `src/styles/NAME-timeline.css` | Its movement. **All the timings are named values at the top** |
| `src/styles/base.css`, `shared.css` | Tag styles, and parts used by more than one section |
| `src/styles/eases.css` | GSAP's eases as CSS, by name: `var(--ease-power2-in-out)` |
| `src/styles/terminal.css` | The terminal: dot size, speed and strength at the top |
| `tools/make-terminal-field.py` | Draws the terminal's image. Only needed to change its pattern |

## How the timeline works

The timings come from the Webflow interactions and the Tuning variables. Each animation has a start and a length in beats, and one line of CSS turns those into a stretch of the scroll. On the folio wall and the testimonials a beat is one unit of the Webflow timeline. In the other sections it is one screen of scrolling.

The names follow a pattern, which is how CSS Timeline finds them. Any stylesheet in `src/styles/` that uses it will show up there.

| Name | Means |
|---|---|
| `--beats` | This rule is a timeline, this many beats long |
| `--timeline-range: cover` | Beats are counted from the moment the section appears at the bottom of the screen. Without it, from when it fills the screen |
| `--scroll-length` | How tall the section is, so how much scrolling it takes |
| `--fold-at`, `--fold-for` | A movement called Fold: its start and its length |
| `--fold-stagger`, `--fold-count` | The gap between its parts, and how many there are |
| `--fold-ease` | Its ease |
| `--fold-` anything else | A setting, such as `--zoom-in-tilt` |

Set `--fold-at` in several rules and each becomes a row of its own. Set it again inside `@media` and that size of screen gets its own number.

The wall's folding needs no measuring script. The copy sits below a flexible space, that space is a size container, and the wall reads its height (`100cqh`) to know where to stop.

Some things run on the clock but wait for the scroll: the buttons sliding across, the letters of Work, the estimate arrow. There the scroll only flips a number from 0 to 1, and a transition does the moving.

## Differences from the live page

**Everywhere**
- No Lenis, no scrub lag and no scroll catcher, so the page follows the scroll exactly.
- No page transitions, cookie banner, analytics or easter eggs.
- Reduced motion, and browsers without scroll-driven animation, get a plain page: everything in order, nothing held still.

**Section by section**
- **Terminal:** a six-second loop of 40 frames. It has no curve, ripple or pointer response. After the folio wall it is fainter, so the text over it stays easy to read. HOW? and TECH are a little lighter than on the live site, to show up against it.
- **Menu:** open while the address ends in `#menu`, so the browser's Back button closes it. Escape doesn't.
- **Folio wall:** the one-line heading on short screens is chosen by screen size, not by measuring. The strapline leaves as one piece.
- **We Work With:** the sectors can't be dragged.
- **Pricing:** held still only on desktop screens at least 750px tall, like the live site. It uses anchor positioning; browsers without it get the cards in a row.
- **Phones on their side:** Our promise and We Work With are held still, as on the live site. The live site also fits its page to 760px wide on any sideways phone; without a script this one can't, so the largest phones (768px and wider) get the tablet layout.
- **Upright phones and tablets:** Our promise and Our expertise scroll by. On tablets the sectors are a plain list; upright phones leave them out, as the live site does. On upright phones the pricing cards stack as they do live.
- **Work:** the preview opens beside its row instead of following the pointer.
- **Testimonials to Contact:** the bubbles' flight is set in advance, not matched to the bubbles on screen at that moment.
- **Contact form:** with no script or server it opens the visitor's email app with the answers in it.

## Keep out of this folder

The repo is public.

- **Apercu font files.** The page loads them from the site's own address.
- **Faulty Terminal's shader, or a port of it.** Its licence (React Bits, MIT with Commons Clause) doesn't allow that. The pattern here was written from scratch.
