// npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import '../.stacki/apps/css-timeline/timeline-css.js';

const { read, write, eases, declarations } = globalThis.TimelineCSS;
const css = readFileSync(new URL('../src/styles/folio-wall-timeline.css', import.meta.url), 'utf8');
const [wall] = read(css);
const track = (name) => wall.tracks.find((t) => t.name === name);

test('finds every movement of the folio wall, in order', () => {
  assert.equal(wall.selector, '.folio-wall');
  assert.equal(wall.beats, 25.2);
  assert.deepEqual(new Set(wall.tracks.map((t) => t.name)), new Set(['slate', 'tiles', 'zoom-in', 'fold', 'words', 'strapline', 'copy-out', 'unfold', 'zoom-out']));
  assert.equal(track('tiles').lanes.length, 7);
  assert.equal(track('fold').lanes.length, 5);
  assert.equal(track('fold').lanes[0].name, 'Folio row 3');
});

test('a lane that follows another value reads and changes that value', () => {
  const front = track('fold').lanes[4];
  assert.equal(front.follows, '--front-fold-at');
  assert.equal(front.start.value, 5.52);
  const next = write(css, [{ address: front.start.address, value: '6' }]);
  assert.match(next, /--front-fold-at: 6;/);
  assert.match(next, /--fold-at: var\(--front-fold-at\)/);
});

test('changing a value touches nothing else', () => {
  const next = write(css, [{ address: track('fold').lanes[1].start.address, value: '5.9' }, { address: track('zoom-out').length.address, value: '9' }]);
  const before = css.split('\n'), after = next.split('\n');
  assert.equal(before.length, after.length);
  const changed = before.flatMap((l, i) => (l === after[i] ? [] : [[l, after[i]]]));
  assert.equal(changed.length, 2);
  assert.equal(read(next)[0].tracks.find((t) => t.name === 'fold').lanes[1].start.value, 5.9);
  assert.equal(write(next, [{ address: track('fold').lanes[1].start.address, value: '5.28' }, { address: track('zoom-out').length.address, value: '10.12' }]), css);
});

test('settings, eases and stagger belong to the right movement', () => {
  assert.deepEqual(track('zoom-in').settings.map((s) => [s.label, s.value]), [['Scale', '0.55'], ['Tilt', '-12deg']]);
  assert.equal(track('words').stagger.value, 0.25);
  assert.equal(track('words').count, 4);
  assert.equal(track('zoom-in').ease.value, 'var(--ease-power2-in-out)');
  const list = eases(readFileSync(new URL('../src/styles/eases.css', import.meta.url), 'utf8'));
  assert.equal(list.length, 27);
});

test('awkward CSS: comments, strings, brackets, nesting, no last semicolon', () => {
  const t = `/* --beats: 9; } */ .a { --beats: 10; content: "};--x-at: 3"; background: url(data:a;b{c}); /* c */ --x-at: 1; --x-for:2;--x-ease:cubic-bezier(0,0,1,1);
  .b & { --x-at : 4 } }`;
  const [line] = read(t);
  assert.equal(line.beats, 10);
  assert.deepEqual(line.tracks[0].lanes.map((l) => l.start.value), [1, 4]);
  assert.equal(line.tracks[0].ease.value, 'cubic-bezier(0,0,1,1)');
  assert.equal(write(t, [{ address: line.tracks[0].lanes[1].start.address, value: '7' }]), t.replace('--x-at : 4', '--x-at : 7'));
});

test('refuses values that would break the stylesheet', () => {
  const a = track('zoom-in').settings[0].address;
  for (const bad of ['1; color: red', '1 }', '', 'calc(1', '1)', '/* x', "url('x')"]) assert.equal(write(css, [{ address: a, value: bad }]), undefined, bad);
  assert.equal(write(css, [{ address: { ...a, prop: '--gone' }, value: '1' }]), undefined);
});

test('every declaration it reports is exactly the text at that place', () => {
  for (const d of declarations(css)) assert.equal(css.slice(d.start, d.end), d.value);
});
