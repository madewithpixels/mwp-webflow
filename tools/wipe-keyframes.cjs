// Writes the single-pass wipe rules into src/site/index.css, between the two "single-pass wipe" marker comments.
// Change the numbers below, then:  node tools/wipe-keyframes.cjs && npm run build
const CENTRE = 55; // width of a bar at the middle of the screen, % of screen width
const EDGE = 3; // width of a bar at and beyond the edges
const SECONDS = 1.2;
const STEPS = 30; // keyframe samples; the easing is built into them, so the animation itself runs linear
const fs = require('fs');
const path = require('path');

const widthAt = (x) => {
  const q = Math.max(-1, Math.min(1, (x - 50) / 60));
  return EDGE + (CENTRE - EDGE) * Math.cos((q * Math.PI) / 2) ** 2;
};
// centre of the neighbouring bar whose near side sits at `edge` (side -1: bar to the left of it, 1: to the right)
const solve = (edge, side) => {
  let a = edge - 150, b = edge + 150;
  for (let i = 0; i < 50; i++) {
    const x = (a + b) / 2;
    if (x - (side * widthAt(x)) / 2 < edge) a = x;
    else b = x;
  }
  return a;
};
const ease = (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const START = 112 + EDGE * 1.5; // middle bar's centre: all three are off screen here and at 100 - START
const n = (v) => +v.toFixed(2);
const OVERLAP = 0.15; // hides hairline gaps between bars

const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
  const x = START + (100 - 2 * START) * ease(i / STEPS);
  const w = widthAt(x), l = x - w / 2, r = x + w / 2;
  const bars = [[l - widthAt(solve(l, -1)), l], [l, r], [r, r + widthAt(solve(r, 1))]];
  return { at: n((i / STEPS) * 100) + '%', x, bars };
});
const keyframes = (name, rule) => `@keyframes ${name} {\n` + frames.map((f) => `  ${f.at} { ${rule(f)} }`).join('\n') + '\n}';
const barRule = (i) => (f) => {
  const [a, z] = f.bars[i];
  return `transform: translateX(${n(a)}vw) scaleX(${+((z - a + OVERLAP) / 100).toFixed(4)});`;
};
const each = (fn) => [1, 2, 3].map(fn).join(',\n');

const css = `/* single-pass wipe: start (written by tools/wipe-keyframes.cjs; change the numbers there, not here) */
/* Project arrows and swipe: raspberry, coral and teal bars cross once, ${EDGE}% of a screen wide at the edges and ${CENTRE}% in the middle. The old
   project is ahead of them, the new one appears behind the middle bar. The bar elements and html[data-mwp-single] come from the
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
  transform-origin: 0 0;
  animation-duration: ${SECONDS}s;
  animation-timing-function: linear;
  animation-fill-mode: both;
}
html[data-mwp-single='next']::view-transition-new(root) {
  animation-name: mwp-reveal-next;
}
html[data-mwp-single='prev']::view-transition-new(root) {
  animation-name: mwp-reveal-prev;
}
${[1, 2, 3].map((i) => `html[data-mwp-single]::view-transition-new(mwp-bar-${i}) {\n  animation-name: mwp-bar-${i};\n}`).join('\n')}
${[0, 1, 2].map((i) => keyframes('mwp-bar-' + (i + 1), barRule(i))).join('\n')}
${keyframes('mwp-reveal-next', (f) => `clip-path: inset(0 0 0 ${n(f.x)}vw);`)}
${keyframes('mwp-reveal-prev', (f) => `clip-path: inset(0 ${n(f.x)}vw 0 0);`)}
/* single-pass wipe: end */
`;

const file = path.join(__dirname, '..', 'src', 'site', 'index.css');
let src = fs.readFileSync(file, 'utf8');
const re = /\/\* single-pass wipe: start[\s\S]*\/\* single-pass wipe: end \*\/\n/;
if (!re.test(src)) throw new Error('Markers not found in src/site/index.css');
fs.writeFileSync(file, src.replace(re, () => css));
console.log('Wrote the wipe rules to src/site/index.css');
