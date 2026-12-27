# madewithpixels, CSS only

The madewithpixels Home page with no JavaScript: every scroll animation is CSS. A test and a demo, separate from the live site. Nothing here is loaded by Webflow, and `npm run ship` doesn't build it.

**So far:** the folio wall, with a CSS version of the terminal behind it.

## Run it

Needs Node 22.23.4 or newer.

1. In Terminal, go to this folder inside the repo: `cd css-only`
2. First time only: `npm install`
3. `npm run dev`, then open the address it prints (usually http://localhost:4321)

While you work, Astro adds a small script that reloads the page when a file changes. The built page has none. To see that one: `npm run build`, then `npm run preview`.

## Open it in Stacki

Open the `css-only` folder itself as the project, not the whole repo. Stacki runs the page for you, so skip the steps above.

## What's where

| File | What it holds |
|---|---|
| `src/pages/index.astro` | The page |
| `src/components/` | Terminal, folio wall, its rows, copy and colour line |
| `src/data/folio-wall.json` | The screenshots in each row, left to right |
| `src/styles/tokens.css` | Colours, fonts and spacing, copied from Webflow |
| `src/styles/folio-wall.css` | The wall at rest: folded, with its copy showing |
| `src/styles/folio-wall-timeline.css` | The movement. **All the timings are named values at the top** |
| `src/styles/terminal.css` | The terminal: dot size, speed and strength at the top |
| `tools/make-terminal-field.py` | Draws the terminal's image. Only needed to change its pattern |

## How the timeline works

The timings are the Webflow interaction's own: 25.2 units, called beats here. Each animation has a start (`--at`) and a length (`--for`) in beats, and one line of CSS turns those into a stretch of the scroll.

Folding needs no measuring script. The copy sits below a flexible space, that space is a size container, and the wall reads its height (`100cqh`) to know where to stop.

## Differences from the live wall

- No Lenis and no scrub lag, so the wall follows the scroll exactly.
- The one-line heading on short screens is chosen by screen size, not by measuring.
- As the copy leaves, the strapline goes as one piece, not line by line.
- The terminal is a six-second loop of 40 frames. It has no curve, ripple or pointer response.
- Reduced motion, and browsers without scroll-driven animation, get one still screen: folded, copy showing.

## Keep out of this folder

The repo is public.

- **Apercu font files.** The page loads them from the site's own address.
- **Faulty Terminal's shader, or a port of it.** Its licence (React Bits, MIT with Commons Clause) doesn't allow that. The pattern here was written from scratch.
