/* The timeline panel. timeline-css.js understands the stylesheet; this draws it, and talks to Stacki. */
(() => {
  'use strict';
  const T = window.TimelineCSS;
  const $ = (id) => document.getElementById(id);
  const STYLES = 'src/styles';
  const SNAP = 0.05; // beats
  const MAGNET = 6; // px: how close an edge must be to catch another bar's edge or the playhead
  const SAVE_EVERY = 450; // ms between saves while a bar is being dragged, so the canvas follows
  const SAVES_A_MINUTE = 90; // Stacki allows an app 120 file changes a minute; the last save of a drag must always fit

  let files = []; // [{ path, css, timelines }]
  let eases = [];
  let current = 0; // which timeline
  let selected; // { track, lane } by name and number; lane -1 = every lane together
  let open = new Set(); // tracks showing their lanes
  let zoom = 1;
  let drag;
  let head = 0; // playhead, beats
  let following = false; // the canvas position is known
  let playing;
  let step = 0; // names each run of key presses, so it is one undo step
  const saves = [];

  let screen; // the canvas's size: a stylesheet can hold other numbers for smaller screens
  let tops = new Map(); // how far down the page each section is, to list them in that order

  const topOf = (t) => tops.get(t.line.selector) ?? Infinity;
  const all = () => files.flatMap((f) => f.timelines.map((t, n) => ({ file: f, line: t, n }))).sort((a, b) => (topOf(a) === topOf(b) ? 0 : topOf(a) - topOf(b)));
  const now = () => all()[current];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const say = (message) => stacki.ui.notify({ message, kind: 'error' });

  // ---------------------------------------------------------------- reading

  async function cssFiles(dir) {
    const { entries } = await stacki.files.list({ dir });
    const inside = await Promise.all(entries.filter((e) => e.kind === 'directory').map((e) => cssFiles(e.path)));
    return [...entries.filter((e) => e.kind === 'file' && e.path.endsWith('.css')).map((e) => e.path), ...inside.flat()];
  }

  async function load() {
    const was = now()?.line.selector;
    trees.clear();
    try {
      const paths = await cssFiles(STYLES);
      const texts = await Promise.all(paths.map(async (path) => ({ path, css: (await stacki.files.read({ path })).content })));
      eases = texts.flatMap((f) => T.eases(f.css));
      files = texts.map((f) => ({ ...f, timelines: T.read(f.css, screen) })).filter((f) => f.timelines.length > 0);
    } catch (error) {
      files = [];
      show(`The styles couldn't be read: ${error.message}`);
    }
    const onScreen = await arrange();
    current = Math.max(0, all().findIndex((t) => t.line.selector === (was ?? onScreen)));
    if (selected && !trackOf(selected.track)) selected = undefined;
    draw();
    await place(true);
  }

  /** Finds how far down the page each timeline's section is. Gives back the one that is on screen. */
  async function arrange() {
    const found = [];
    try {
      const view = await stacki.canvas.getViewport();
      if (view.device === 'canvas') return undefined;
      for (const { line } of all()) {
        const place = await findSection(line);
        const rects = place ? (await stacki.node.measure({ nodeId: place.nodeId })).rects : [];
        if (rects.length) found.push({ selector: line.selector, top: Math.min(...rects.map((r) => r.y)) });
      }
      tops = new Map(found.map((f) => [f.selector, f.top]));
      found.sort((a, b) => a.top - b.top);
      return (found.filter((f) => f.top <= view.heightPx / 2).at(-1) ?? found[0])?.selector;
    } catch {
      return undefined; // the page is still loading: the order can wait
    }
  }

  /** The canvas changed size: some numbers may be different there. */
  function resized(view) {
    if (screen?.width === view.widthPx && screen?.height === view.heightPx) return;
    screen = { width: view.widthPx, height: view.heightPx };
    const selector = now()?.line.selector;
    files = files.map((f) => ({ ...f, timelines: T.read(f.css, screen) }));
    current = Math.max(0, all().findIndex((t) => t.line.selector === selector));
    if (selected && !trackOf(selected.track)) selected = undefined;
    draw();
  }

  const trackOf = (name) => now()?.line.tracks.find((t) => t.name === name);

  // ---------------------------------------------------------------- saving

  /** Changes values in the file as it is on disk now, as one undo step (quick key presses pass the same `merge`). */
  let queue = Promise.resolve();
  function save(changes, label, merge) {
    const path = now().file.path;
    queue = queue.then(async () => {
      const { content } = await stacki.files.read({ path });
      const next = T.write(content, changes);
      if (next === undefined) return say("That value can't be used here, so nothing was changed.");
      if (next === content) return undefined;
      saves.push(Date.now());
      const done = await stacki.history.step(label, async () => {
        const out = await stacki.files.write({ path, content: next, label });
        if (!out.applied) throw new Error(out.reason);
      }, merge ? { merge } : undefined);
      if (!done.applied) return say(done.reason);
      saved(path, next);
      return undefined;
    }).catch((error) => say(error.message));
    return queue;
  }
  function saved(path, css) {
    const file = files.find((f) => f.path === path);
    if (!file || drag) return;
    file.css = css;
    file.timelines = T.read(css, screen);
    draw();
  }

  /** Saves a drag as it goes, so the canvas follows. However long it takes, it is all one undo step, which stays open until the
      bar is let go of (d.done) or the drag is cancelled, when Stacki puts the file back. */
  function saveDrag(d) {
    const path = now().file.path;
    queue = queue.then(async () => {
      let css;
      let last;
      const done = await stacki.history.step(dragLabel(d), async () => {
        for (;;) {
          if (d.cancelled) throw new Error('Cancelled');
          const finished = d.done;
          const changes = JSON.stringify(d.changes);
          if (changes !== last && (finished || canSave())) {
            const { content } = await stacki.files.read({ path });
            css = T.write(content, d.changes);
            if (css === undefined) throw new Error("That value can't be used here, so nothing was changed.");
            if (css !== content) {
              saves.push(Date.now());
              const out = await stacki.files.write({ path, content: css, label: dragLabel(d) });
              if (!out.applied) throw new Error(out.reason);
            }
            last = changes;
          }
          if (finished) return;
          await new Promise((wake) => {
            d.wake = wake;
            setTimeout(wake, SAVE_EVERY);
          });
        }
      });
      if (d.cancelled) return load();
      if (!done.applied) {
        say(done.reason);
        return load();
      }
      return saved(path, css);
    }).catch((error) => (d.cancelled ? load() : say(error.message)));
  }
  const canSave = () => {
    const minute = Date.now() - 60000;
    while (saves.length && saves[0] < minute) saves.shift();
    return saves.length < SAVES_A_MINUTE;
  };

  // ---------------------------------------------------------------- drawing

  const width = () => $('lanes').clientWidth;
  const x = (beat) => `${(beat / now().line.beats) * 100}%`;
  const tailOf = (track) => (track.stagger ? track.stagger.value * Math.max(0, (track.count ?? 1) - 1) : 0);

  function show(message, action) {
    const note = $('note');
    if (!note.hidden && note.dataset.message === message) return; // redrawing it would take the button from under the pointer
    note.dataset.message = message ?? '';
    note.hidden = !message;
    note.replaceChildren(message ?? '');
    if (message && action) {
      const b = el('stacki-button', '', action.label);
      b.setAttribute('variant', 'ghost');
      b.addEventListener('click', action.run);
      note.append(' ', b);
    }
  }

  function draw() {
    const t = now();
    const names = $('names');
    const lanes = $('lanes');
    const held = document.activeElement?.closest?.('.clip')?.dataset; // redrawing must not drop the keyboard's place
    names.replaceChildren();
    lanes.querySelectorAll('.lane').forEach((l) => l.remove());
    document.querySelector('.empty')?.remove();
    $('scroller').hidden = names.hidden = !t;
    if (!t) {
      const empty = el('p', 'empty');
      empty.append('No timeline found in ', el('code', '', STYLES), '. A timeline is a rule with ', el('code', '', '--beats'), ', and pairs like ', el('code', '', '--fold-at'), ' and ', el('code', '', '--fold-for'), '.');
      $('stage').append(empty);
      $('inspector').replaceChildren();
      return;
    }
    const { line } = t;
    const which = $('which');
    which.hidden = all().length < 2;
    which.options = all().map((a, i) => ({ value: String(i), label: a.line.selector }));
    which.value = String(current);
    $('total').textContent = `of ${T.format(line.beats)} beats`;
    $('scroll-field').hidden = !line.scrollLength;
    if (line.scrollLength && document.activeElement !== $('scroll-length')) $('scroll-length').value = line.scrollLength.value;

    lanes.style.width = `${zoom * 100}%`;
    ruler(line.beats);

    for (const track of line.tracks) {
      const many = track.lanes.length > 1;
      const isOpen = many && open.has(track.name);
      const row = el('div', `name ${many ? '' : 'is-plain'}`);
      if (many) {
        const b = el('button');
        b.append(el('span', 'arrow', '›'), track.label);
        b.setAttribute('aria-expanded', String(isOpen));
        b.addEventListener('click', () => {
          if (isOpen) open.delete(track.name);
          else open.add(track.name);
          draw();
        });
        row.append(b);
      } else row.textContent = track.label;
      row.classList.toggle('is-selected', selected?.track === track.name);
      names.append(row);
      lanes.append(laneFor(track, many ? -1 : 0));
      if (isOpen) {
        track.lanes.forEach((lane, i) => {
          const child = el('div', 'name is-child', lane.name);
          child.classList.toggle('is-selected', selected?.track === track.name && selected.lane === i);
          names.append(child);
          lanes.append(laneFor(track, i));
        });
      }
    }
    inspect();
    movePlayhead();
    if (held) clipFor(held.track, held.lane)?.focus({ preventScroll: true });
  }
  const clipFor = (track, lane) => document.querySelector(`.clip[data-track="${CSS.escape(track)}"][data-lane="${lane}"]`);

  function ruler(beats) {
    const each = [1, 2, 5, 10, 20, 50, 100].find((n) => (n / beats) * width() >= 34) ?? 100;
    const minor = each === 1 ? 0.5 : each / (each === 2 ? 2 : 5);
    const ticks = [];
    for (let i = 0; i * minor <= beats + 1e-6; i++) {
      const at = i * minor;
      const major = Math.abs(at / each - Math.round(at / each)) < 1e-6;
      const tick = el('div', major ? 'tick is-major' : 'tick');
      tick.style.left = `${(at / beats) * 100}%`;
      if (major) tick.append(el('span', '', T.format(at)));
      ticks.push(tick);
    }
    $('ruler').replaceChildren(...ticks);
  }

  /** Where a clip sits: one lane, or (-1) the stretch every lane covers. */
  function span(track, lane) {
    const starts = lane < 0 ? track.lanes.map((l) => l.start.value) : [track.lanes[lane].start.value];
    const from = Math.min(...starts);
    return { from, to: Math.max(...starts) + track.length.value };
  }

  function laneFor(track, lane) {
    const row = el('div', 'lane');
    const clip = el('div', 'clip');
    clip.tabIndex = 0;
    clip.dataset.track = track.name;
    clip.dataset.lane = lane;
    clip.setAttribute('role', 'slider');
    clip.classList.toggle('is-selected', selected?.track === track.name && selected.lane === lane);
    if (lane < 0) clip.classList.add('is-group');
    else clip.append(el('div', 'edge is-start'), el('div', 'edge is-end'));
    row.append(clip);
    placeClip(clip, track, lane);
    return row;
  }

  function placeClip(clip, track, lane) {
    const { from, to } = span(track, lane);
    clip.style.left = x(from);
    clip.style.width = x(to - from);
    const label = lane < 0 ? `${track.label}, all ${track.lanes.length}` : track.lanes.length > 1 ? `${track.label}, ${track.lanes[lane].name}` : track.label;
    clip.setAttribute('aria-label', label);
    clip.setAttribute('aria-valuemin', '0');
    clip.setAttribute('aria-valuemax', String(now().line.beats));
    clip.setAttribute('aria-valuenow', T.format(from));
    clip.setAttribute('aria-valuetext', `starts at ${T.format(from)}, ends at ${T.format(to)}`);
    clip.querySelectorAll('.part, .tail').forEach((p) => p.remove());
    if (lane < 0) {
      const n = track.lanes.length;
      track.lanes.forEach((l, i) => {
        const part = el('div', 'part');
        part.style.left = `${((l.start.value - from) / (to - from)) * 100}%`;
        part.style.width = `${(track.length.value / (to - from)) * 100}%`;
        part.style.top = `${n > 1 ? 1 + (i / (n - 1)) * 14 : 8}px`;
        if (n > 5) part.style.height = '2px';
        clip.append(part);
      });
    }
    const tail = tailOf(track);
    if (tail > 0) {
      const t = el('div', 'tail');
      t.style.width = `${(tail / (to - from)) * 100}%`;
      clip.append(t);
    }
  }

  const redrawClips = () =>
    document.querySelectorAll('.clip').forEach((c) => {
      const track = trackOf(c.dataset.track);
      if (track) placeClip(c, track, Number(c.dataset.lane));
    });

  // ---------------------------------------------------------------- the strip under the timeline

  function field(label, value, commit, wide) {
    const f = el('label', `field ${wide ? 'is-wide' : ''}`, `${label} `);
    const input = el('stacki-input');
    input.setAttribute('label', label);
    input.setAttribute('value', value);
    input.addEventListener('change', () => {
      if (input.value.trim() !== value) commit(input.value.trim(), () => { input.value = value; });
    });
    f.append(input);
    return f;
  }

  function inspect() {
    const box = $('inspector');
    const track = selected && trackOf(selected.track);
    if (!track) {
      box.replaceChildren(el('span', 'faint', 'Drag a bar to move it, or its ends to change its length. Drag along the top to scrub the page.'));
      return;
    }
    const lane = selected.lane;
    const { from } = span(track, lane);
    const asNumber = (run) => (text, undo) => {
      const n = Number(text);
      if (text === '' || !Number.isFinite(n) || n < 0) {
        undo();
        return say('Use a number of beats, 0 or more.');
      }
      return run(n);
    };
    const title = el('strong', '', track.label);
    if (track.lanes.length > 1) title.append(el('span', 'faint', lane < 0 ? ` all ${track.lanes.length}` : ` ${track.lanes[lane].name.toLowerCase()}`));
    const parts = [
      title,
      field('Start', T.format(from), asNumber((n) => save(moved(track, lane, n - from), `Move ${track.label.toLowerCase()}`))),
      field('Length', T.format(track.length.value), asNumber((n) => (n > 0 ? save([{ address: track.length.address, value: T.format(n) }], `${track.label} length`) : say('The length must be more than 0.')))),
    ];
    if (track.upTo) parts.splice(1, 0, el('span', 'faint', `on screens up to ${track.upTo}`));
    if (track.stagger) parts.push(field('Stagger', T.format(track.stagger.value), asNumber((n) => save([{ address: track.stagger.address, value: T.format(n) }], `${track.label} stagger`))));
    if (track.ease) parts.push(easeField(track));
    for (const s of track.settings) {
      parts.push(field(s.label, s.value, (text, undo) => {
        if (!T.safe(text)) {
          undo();
          return say("That value can't be used here.");
        }
        return save([{ address: s.address, value: text }], `${track.label} ${s.label.toLowerCase()}`);
      }, true));
    }
    box.replaceChildren(...parts);
  }

  function easeField(track) {
    const f = el('span', 'field', 'Ease ');
    const pick = el('stacki-dropdown');
    pick.setAttribute('label', 'Ease');
    pick.setAttribute('searchable', '');
    const options = eases.map((e) => ({ value: `var(${e.name})`, label: e.label }));
    if (!options.some((o) => o.value === track.ease.value)) options.unshift({ value: track.ease.value, label: 'Custom' });
    pick.options = options;
    pick.value = track.ease.value;
    const curve = el('span');
    const draws = (value) => { curve.innerHTML = curveOf(value); };
    draws(track.ease.value);
    pick.addEventListener('highlight', (e) => draws(e.detail.value ?? pick.value));
    pick.addEventListener('change', () => save([{ address: track.ease.address, value: pick.value }], `${track.label} ease`));
    f.append(pick, curve);
    return f;
  }

  /** Draws an ease by asking the browser to run it. */
  function curveOf(value) {
    const name = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
    const easing = name ? eases.find((e) => e.name === name)?.value : value;
    let d = '';
    try {
      const effect = new KeyframeEffect(null, null, { duration: 1000, fill: 'both', easing });
      const run = new Animation(effect);
      for (let i = 0; i <= 60; i++) {
        run.currentTime = (i / 60) * 1000;
        d += `${i ? 'L' : 'M'}${(i / 60) * 44} ${28 - effect.getComputedTiming().progress * 24}`;
      }
    } catch {
      return '';
    }
    return `<svg class="curve" viewBox="0 0 44 32" aria-hidden="true"><rect width="44" height="32" rx="4"/><path d="${d}"/></svg>`;
  }

  // ---------------------------------------------------------------- moving bars

  /** The changes that shift a lane, or every lane, by some beats. Lanes that follow the same value move it once. */
  function moved(track, lane, by) {
    const lanes = lane < 0 ? track.lanes : [track.lanes[lane]];
    const changes = new Map();
    for (const l of lanes) changes.set(JSON.stringify(l.start.address), { address: l.start.address, value: T.format(Math.max(0, l.start.value + by)) });
    return [...changes.values()];
  }

  /** Edges a dragged edge can catch: the playhead, the ends, and every other bar on show. */
  function edges(track, lane) {
    const list = [0, now().line.beats, head];
    for (const t of now().line.tracks) {
      t.lanes.forEach((l, i) => {
        if (t === track && (lane < 0 || i === lane)) return;
        list.push(l.start.value, l.start.value + t.length.value);
      });
    }
    return list;
  }
  function snap(value, targets, free) {
    if (free) return Math.round(value * 1000) / 1000;
    const reach = (MAGNET / width()) * now().line.beats;
    const near = targets.reduce((best, t) => (Math.abs(t - value) < Math.abs(best - value) ? t : best), Infinity);
    if (Math.abs(near - value) <= reach) return near;
    return Math.round(value / SNAP) * SNAP;
  }

  $('lanes').addEventListener('pointerdown', (e) => {
    const clip = e.target.closest('.clip');
    if (!clip || e.button !== 0) return;
    e.preventDefault();
    clip.focus({ preventScroll: true });
    const track = trackOf(clip.dataset.track);
    const lane = Number(clip.dataset.lane);
    select(track.name, lane);
    const live = clipFor(track.name, lane);
    live.classList.add('is-dragging');
    live.setPointerCapture(e.pointerId);
    const was = { starts: track.lanes.map((l) => l.start.value), length: track.length.value, ...span(track, lane) };
    drag = { id: e.pointerId, track, lane, clip: live, was, edge: e.target.classList.contains('is-start') ? 'start' : e.target.classList.contains('is-end') ? 'end' : 'move', x: e.clientX, targets: edges(track, lane), changes: [] };
  });

  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { track, lane, was } = drag;
    if (!drag.moved && Math.abs(e.clientX - drag.x) < 3) return; // a click, not a drag
    drag.moved = true;
    const beats = now().line.beats;
    const by = ((e.clientX - drag.x) / width()) * beats;
    const free = e.altKey;
    const setStart = (i, v) => {
      const target = JSON.stringify(track.lanes[i].start.address);
      for (const t of now().line.tracks) for (const l of t.lanes) if (JSON.stringify(l.start.address) === target) l.start.value = v;
    };
    if (drag.edge === 'move') {
      const startAt = snap(was.from + by, drag.targets, free);
      const endAt = snap(was.to + by, drag.targets, free);
      const caught = (v) => drag.targets.includes(v);
      let shift = !caught(startAt) && caught(endAt) ? endAt - was.to : startAt - was.from;
      shift = clamp(shift, -was.from, Math.max(0, beats - was.to));
      (lane < 0 ? track.lanes.keys() : [lane]).forEach((i) => setStart(i, was.starts[i] + shift));
      drag.changes = (lane < 0 ? track.lanes : [track.lanes[lane]]).map((l) => ({ address: l.start.address, value: T.format(l.start.value) }));
    } else if (drag.edge === 'end') {
      track.length.value = clamp(snap(was.to + by, drag.targets, free), was.from + SNAP, beats) - was.from;
      drag.changes = [{ address: track.length.address, value: T.format(track.length.value) }];
    } else {
      const startAt = clamp(snap(was.from + by, drag.targets, free), 0, was.to - SNAP);
      setStart(lane, startAt);
      track.length.value = was.to - startAt;
      drag.changes = [{ address: track.lanes[lane].start.address, value: T.format(startAt) }, { address: track.length.address, value: T.format(track.length.value) }];
    }
    redrawClips();
    inspect();
    if (!drag.saving) {
      drag.saving = true;
      saveDrag(drag);
    }
  });

  const dragLabel = (d) => `${d.edge === 'move' ? 'Move' : 'Resize'} ${d.track.label.toLowerCase()}`;

  function drop(cancelled) {
    if (!drag) return;
    const d = drag;
    d.clip.classList.remove('is-dragging');
    drag = undefined;
    d.cancelled = cancelled;
    d.done = true;
    d.wake?.();
    if (cancelled && !d.saving) load();
  }
  window.addEventListener('pointerup', (e) => { if (e.pointerId === drag?.id) drop(false); });
  window.addEventListener('pointercancel', (e) => { if (e.pointerId === drag?.id) drop(true); });

  function select(track, lane) {
    selected = track ? { track, lane } : undefined;
    document.querySelectorAll('.clip').forEach((c) => c.classList.toggle('is-selected', c.dataset.track === track && Number(c.dataset.lane) === lane));
    const names = [...document.querySelectorAll('.name')];
    const clips = [...document.querySelectorAll('.clip')];
    names.forEach((n, i) => n.classList.toggle('is-selected', clips[i]?.dataset.track === track && (Number(clips[i].dataset.lane) === lane || lane < 0 && Number(clips[i].dataset.lane) < 0)));
    inspect();
  }
  $('lanes').addEventListener('focusin', (e) => {
    const clip = e.target.closest('.clip');
    if (clip && !drag) select(clip.dataset.track, Number(clip.dataset.lane));
  });

  // arrows nudge the selected bar; with Shift, ten times as far; with Alt, they change its length
  let nudge;
  $('lanes').addEventListener('keydown', (e) => {
    const clip = e.target.closest('.clip');
    const dir = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!clip || !dir || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const track = trackOf(clip.dataset.track);
    const lane = Number(clip.dataset.lane);
    const by = dir * SNAP * (e.shiftKey ? 10 : 1);
    const { from, to } = span(track, lane);
    nudge = nudge && Date.now() - nudge.at < 1000 && nudge.id === clip.dataset.track + clip.dataset.lane ? { ...nudge, at: Date.now() } : { at: Date.now(), id: clip.dataset.track + clip.dataset.lane, merge: `nudge-${++step}` };
    let changes;
    if (e.altKey) {
      track.length.value = clamp(track.length.value + by, SNAP, now().line.beats - from);
      changes = [{ address: track.length.address, value: T.format(track.length.value) }];
    } else {
      const shift = clamp(by, -from, Math.max(0, now().line.beats - to));
      changes = moved(track, lane, shift);
      for (const c of changes) for (const t of now().line.tracks) for (const l of t.lanes) if (JSON.stringify(l.start.address) === JSON.stringify(c.address)) l.start.value = Number(c.value);
    }
    redrawClips();
    inspect();
    const merge = nudge.merge;
    clearTimeout(nudge.timer);
    nudge.timer = setTimeout(() => save(changes, `${e.altKey ? 'Resize' : 'Move'} ${track.label.toLowerCase()}`, merge), 180);
  });

  // ---------------------------------------------------------------- the playhead and the canvas

  let section; // the scrolled section on the canvas: { nodeId, page }
  let ground; // how far down the page it starts, for one size of canvas

  const trees = new Map(); // the classes on each component's outermost element

  /** Finds a timeline's section on the open page: an element with its class, or a component whose root has it. */
  async function findSection(line) {
    const cls = /\.([\w-]+)$/.exec(line?.selector ?? '')?.[1];
    const page = cls && (await stacki.page.get());
    if (!page) return undefined;
    const flat = [];
    const walk = (nodes) => nodes.forEach((n) => { flat.push(n); walk(n.children); });
    walk(page.nodes);
    const direct = flat.find((n) => n.classes.includes(cls));
    if (direct) return { nodeId: direct.id };
    let components;
    for (const n of flat.filter((f) => f.kind === 'component')) {
      components ??= await astroFiles('src/components');
      const path = components.find((p) => p.endsWith(`/${n.name}.astro`));
      if (path && !trees.has(path)) trees.set(path, (await stacki.page.getTree({ path })).nodes.flatMap((c) => c.classes));
      if (path && trees.get(path).includes(cls)) return { nodeId: n.id };
    }
    return undefined;
  }
  async function astroFiles(dir) {
    const { entries } = await stacki.files.list({ dir }).catch(() => ({ entries: [] }));
    const inside = await Promise.all(entries.filter((e) => e.kind === 'directory').map((e) => astroFiles(e.path)));
    return [...entries.filter((e) => e.path.endsWith('.astro')).map((e) => e.path), ...inside.flat()];
  }

  async function measure() {
    const view = await stacki.canvas.getViewport();
    if (view.device === 'canvas') return { view }; // every size side by side: nothing to scroll
    const { rects } = await stacki.node.measure({ nodeId: section.nodeId });
    if (!rects.length) return undefined;
    const top = Math.min(...rects.map((r) => r.y));
    const height = Math.max(...rects.map((r) => r.y + r.height)) - top;
    const cover = now().line.range === 'cover';
    return { view, top: cover ? top - view.heightPx : top, height, travel: height + (cover ? view.heightPx : -view.heightPx), size: `${view.widthPx}/${view.heightPx}/${Math.round(height)}` };
  }

  /** Reads where the canvas is scrolled to, and moves the playhead there. */
  let looking = false;
  let lookAgain = false;
  async function place(again) {
    if (looking || drag) {
      lookAgain ||= again;
      return;
    }
    looking = true;
    try {
      if (again || !section) section = await findSection(now()?.line);
      const m = section && (await measure());
      const stretched = m?.view.device === 'canvas';
      if (m && !stretched) resized(m.view);
      following = Boolean(m) && !stretched && m.travel > 0;
      if (!now()) show();
      else if (stretched) show('The playhead needs one screen size at a time.', { label: 'Show desktop', run: () => stacki.canvas.setDevice({ device: 'desktop' }).then(() => setTimeout(() => place(true), 600)) });
      else if (!section) show(`Open a page that uses ${now().line.selector} to scrub it. You can still move the bars.`);
      else show();
      if (following && !scrubbing && !playing) {
        head = clamp(-m.top / m.travel, 0, 1) * now().line.beats;
        movePlayhead();
      }
      $('playhead').hidden = !following;
    } catch {
      section = undefined; // the page was mid-change; the next look finds it again
    } finally {
      looking = false;
    }
    if (lookAgain) {
      lookAgain = false;
      await place(true);
    }
  }
  setInterval(() => { if (!document.hidden && !scrubbing && !playing) place(false); }, 250);

  function movePlayhead() {
    if (!now()) return;
    $('playhead').style.left = x(head);
    $('time').textContent = head.toFixed(2);
  }

  /** Measures after a scroll. A long page takes a moment to arrive, so this waits until two looks agree. */
  async function settled(before) {
    let last = await measure();
    for (let tries = 0; tries < 12; tries++) {
      await new Promise((done) => setTimeout(done, 40));
      const next = await measure();
      if (Math.abs(next.top - last.top) < 0.5 && (Math.abs(next.top - before) > 0.5 || tries > 6)) return next;
      last = next;
    }
    return last;
  }

  /** Scrolls the canvas to a beat. */
  let sending = false;
  let wanted;
  async function goTo(beat) {
    head = clamp(beat, 0, now().line.beats);
    movePlayhead();
    wanted = head;
    if (sending || !following) return;
    sending = true;
    try {
      while (wanted !== undefined) {
        const to = wanted;
        wanted = undefined;
        if (!ground) {
          // Stacki doesn't say how far the page is scrolled: go to a known place and see where the section is from there
          const m = await measure();
          if (!m) break;
          const y = Math.round(m.travel / 3);
          await stacki.canvas.scrollTo({ x: 0, y, block: 'start' });
          const after = await settled(m.top);
          ground = { top: after.top + y, travel: after.travel, size: after.size };
        }
        await stacki.canvas.scrollTo({ x: 0, y: Math.max(0, Math.round(ground.top + (to / now().line.beats) * ground.travel)), block: 'start' });
      }
    } catch (error) {
      ground = undefined;
      say(error.message);
    } finally {
      sending = false;
    }
  }

  let scrubbing = false;
  $('ruler').addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stop();
    ground = undefined; // the page may have changed size since last time
    scrubbing = true;
    $('ruler').setPointerCapture(e.pointerId);
    const at = (ev) => ((ev.clientX - $('lanes').getBoundingClientRect().left) / width()) * now().line.beats;
    goTo(at(e));
    const move = (ev) => goTo(at(ev));
    const up = () => {
      scrubbing = false;
      $('ruler').removeEventListener('pointermove', move);
    };
    $('ruler').addEventListener('pointermove', move);
    $('ruler').addEventListener('pointerup', up, { once: true });
    $('ruler').addEventListener('pointercancel', up, { once: true });
  });

  function play() {
    if (!following) return;
    const { beats } = now().line;
    const from = head >= beats - 0.01 ? 0 : head;
    const start = performance.now();
    const speed = beats / Number($('speed').value); // beats a second
    ground = undefined;
    playing = true;
    $('play').textContent = 'Pause';
    const tick = (time) => {
      if (!playing) return;
      const beat = from + (Math.max(0, time - start) / 1000) * speed;
      goTo(beat);
      if (beat >= beats) stop();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function stop() {
    playing = undefined;
    $('play').textContent = 'Play';
  }
  $('play').addEventListener('click', () => (playing ? stop() : play()));
  window.addEventListener('keydown', (e) => {
    if (e.key === ' ' && (e.target === document.body || e.target.closest?.('.clip'))) {
      e.preventDefault();
      if (playing) stop();
      else play();
    }
  });

  // ---------------------------------------------------------------- the bar at the top

  $('zoom').addEventListener('change', (e) => {
    zoom = Number(e.target.value);
    draw();
    const s = $('scroller');
    s.scrollLeft = (head / now().line.beats) * width() - s.clientWidth / 2;
  });
  $('which').addEventListener('change', (e) => {
    current = Number(e.target.value);
    selected = undefined;
    section = ground = undefined;
    following = false;
    draw();
    place(true);
  });
  $('scroll-length').addEventListener('change', (e) => {
    const { scrollLength } = now().line;
    const text = e.target.value.trim();
    if (text === scrollLength.value) return;
    if (!CSS.supports('height', text) || !T.safe(text)) {
      e.target.value = scrollLength.value;
      say('Use a length, like 1370svh.');
      return;
    }
    ground = undefined;
    save([{ address: scrollLength.address, value: text }], 'Scroll length');
  });
  new ResizeObserver(() => { if (now()) ruler(now().line.beats); }).observe($('scroller'));

  // ---------------------------------------------------------------- changes made elsewhere (undo, the code editor, Git)

  let reload;
  stacki.on('project.change', ({ origin, paths }) => {
    if (origin === 'self' || drag || (paths && !paths.some((p) => p.startsWith(`${STYLES}/`) && p.endsWith('.css')))) return;
    clearTimeout(reload);
    reload = setTimeout(load, 80);
  });
  stacki.on('page.change', () => { section = ground = undefined; load(); });
  stacki.on('canvas.change', () => { ground = undefined; place(false); });

  load();
})();
