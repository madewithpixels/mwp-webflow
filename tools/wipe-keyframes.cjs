// Writes the single-pass wipe rules into src/site/index.css, between the two "single-pass wipe" marker comments.
// Change the numbers below, then:  node tools/wipe-keyframes.cjs && npm run build
// The movement is the old two-part wipe's (each colour on its own, one after another), run as one crossing.
const MOVE = 550; // ms for a layer to come in, and again to leave
const STAGGER = 100; // ms between one colour and the next
const TURN = 600; // ms at which the first colour to leave (the top one) starts going
const STEP = 25; // ms between keyframe samples
const fs = require('fs');
const path = require('path');

// cubic-bezier(.65,0,.35,1), as in page-wipe-core.js
const ease = (x) => {
  let lo = 0, hi = 1, t = 0;
  for (let i = 0; i < 30; i++) {
    t = (lo + hi) / 2;
    if (3 * (1 - t) ** 2 * t * 0.65 + 3 * (1 - t) * t * t * 0.35 + t ** 3 < x) lo = t;
    else hi = t;
  }
  return 3 * (1 - t) * t * t + t ** 3;
};
const clamp = (v) => Math.max(0, Math.min(1, v));
const TOTAL = TURN + STAGGER * 2 + MOVE; // the bottom colour leaves last
const SWITCH = TOTAL / 2; // the new project replaces the old one here, while the screen is covered
if (!(MOVE <= SWITCH && SWITCH <= TURN + STAGGER * 2)) throw new Error('Screen would not be covered when the project changes');
const n = (v) => +v.toFixed(2);
// layer 0 is raspberry (first in, underneath, last out); layer 2 is teal (last in, on top, first out)
const at = (i, ms) => 101 * (1 - ease(clamp((ms - STAGGER * i) / MOVE))) - 101 * ease(clamp((ms - TURN - STAGGER * (2 - i)) / MOVE));
const times = Array.from({ length: Math.ceil(TOTAL / STEP) + 1 }, (_, k) => Math.min(TOTAL, k * STEP));
const keyframes = (i) =>
  `@keyframes mwp-bar-${i + 1} {\n` + times.map((ms) => `  ${n((ms / TOTAL) * 100)}% { transform: translateX(${n(at(i, ms))}vw); }`).join('\n') + '\n}';
const each = (fn) => [1, 2, 3].map(fn).join(',\n');

const css = `/* single-pass wipe: start (written by tools/wipe-keyframes.cjs; change the numbers there, not here) */
/* Project arrows and swipe: raspberry, coral and teal screens cross once, ${STAGGER}ms apart, each easing in and out on its own.
   The project changes underneath while the screen is covered. The layer elements and html[data-mwp-single] come from the
   pagereveal hook in the Site head; the click half is page-wipe-click.js. "prev" is the same movement mirrored. */
.mwp-bar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  width: 100vw;
  z-index: 2147483647;
  pointer-events: none;
}
.mwp-bar-1 {
  view-transition-name: mwp-bar-1;
  background: var(--raspberry);
}
.mwp-bar-2 {
  view-transition-name: mwp-bar-2;
  background: var(--coral);
}
.mwp-bar-3 {
  view-transition-name: mwp-bar-3;
  background: var(--teal);
}
html[data-mwp-single]::view-transition-group(root),
html[data-mwp-single]::view-transition-old(root),
${each((i) => `html[data-mwp-single]::view-transition-group(mwp-bar-${i})`)} {
  animation: none;
  mix-blend-mode: normal;
}
${each((i) => `html[data-mwp-single='prev']::view-transition-group(mwp-bar-${i})`)} {
  scale: -1 1;
}
html[data-mwp-single]::view-transition-new(root),
${each((i) => `html[data-mwp-single]::view-transition-new(mwp-bar-${i})`)} {
  mix-blend-mode: normal;
  animation-duration: ${TOTAL}ms;
  animation-timing-function: linear;
  animation-fill-mode: both;
}
html[data-mwp-single]::view-transition-new(root) {
  animation-name: mwp-switch;
}
${[1, 2, 3].map((i) => `html[data-mwp-single]::view-transition-new(mwp-bar-${i}) {\n  animation-name: mwp-bar-${i};\n}`).join('\n')}
${[0, 1, 2].map(keyframes).join('\n')}
@keyframes mwp-switch {
  0%,
  49.99% { opacity: 0; }
  50%,
  100% { opacity: 1; }
}
/* single-pass wipe: end */
`;

const file = path.join(__dirname, '..', 'src', 'site', 'index.css');
let src = fs.readFileSync(file, 'utf8');
const re = /\/\* single-pass wipe: start[\s\S]*\/\* single-pass wipe: end \*\/\n/;
if (!re.test(src)) throw new Error('Markers not found in src/site/index.css');
fs.writeFileSync(file, src.replace(re, () => css));
console.log(`Wrote the wipe rules to src/site/index.css (${TOTAL}ms)`);
