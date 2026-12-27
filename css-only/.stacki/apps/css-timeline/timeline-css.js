/* Reads timelines out of a stylesheet and changes single values in it. No Stacki and no page in here, so it can be
   tested on its own (test/timeline-css.test.mjs) and reused in another editor.

   The pattern it looks for:
     a rule with --beats                         = a timeline; the rule's selector is the section that is scrolled through
     --NAME-at and --NAME-for                    = a movement called NAME. If several rules set --NAME-at, each is a lane
     --NAME-stagger, --NAME-count, --NAME-ease   = optional
     --NAME-anything                             = shown as a setting of that movement
     --NAME-at: var(--other)                     = follows --other; dragging it changes --other
     --timeline-range: cover                     = beats run from the section's first edge on screen to its last. Without it,
                                                   from when the section fills the screen to when it stops doing so ("contain")
     the same name again inside @media           = used on screens that rule matches, and left out on the others */
(function (root) {
  'use strict';

  /** Every custom property in the text, with where its value sits. Skips comments and strings. */
  function declarations(css) {
    const found = [];
    const open = []; // the rules we are inside, outermost first
    let from = 0; // start of the current selector or declaration
    let clean = ''; // the same text without its comments
    let i = 0;
    let depth = 0; // brackets, so a ; or { inside url() or a value doesn't count

    const reset = () => {
      from = i + 1;
      clean = '';
    };
    const declare = (end) => {
      const text = css.slice(from, end);
      const m = /^((?:\s|\/\*[\s\S]*?\*\/)*)(--[\w-]+)(\s*:\s*)([\s\S]*?)\s*$/.exec(text);
      if (!m || open.length === 0) return;
      const start = from + m[1].length + m[2].length + m[3].length;
      const rule = open.filter((s) => !s.startsWith('@')).join(' ');
      found.push({ prop: m[2], value: m[4], start, end: start + m[4].length, selector: rule, at: open.filter((s) => s.startsWith('@')).join(' ') });
    };

    for (; i < css.length; i++) {
      const c = css[i];
      if (c === '/' && css[i + 1] === '*') {
        const close = css.indexOf('*/', i + 2);
        i = close === -1 ? css.length : close + 1;
        continue;
      }
      if (c === '"' || c === "'") {
        const at = i;
        for (i++; i < css.length && css[i] !== c; i++) if (css[i] === '\\') i++;
        clean += css.slice(at, i + 1);
        continue;
      }
      if (c === '(') depth++;
      else if (c === ')') depth = Math.max(0, depth - 1);
      else if (depth === 0 && c === '{') {
        open.push(clean.trim().replace(/\s+/g, ' '));
        reset();
        continue;
      } else if (depth === 0 && (c === ';' || c === '}')) {
        declare(i);
        if (c === '}') open.pop();
        reset();
        continue;
      }
      clean += c;
    }
    return found;
  }

  const number = (text) => (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : undefined);
  const alias = (text) => /^var\(\s*(--[\w-]+)\s*\)$/.exec(text)?.[1];

  /** The declaration whose number a value comes from, following var() from one to the next. */
  function source(all, declaration) {
    let d = declaration;
    for (let hops = 0; d && hops < 8; hops++) {
      if (number(d.value) !== undefined) return d;
      const name = alias(d.value);
      if (!name) return undefined;
      d = all.find((x) => x.prop === name);
    }
    return undefined;
  }

  const words = (name) => {
    const text = name.replace(/-/g, ' ');
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  function laneName(selector) {
    const last = selector.split(',')[0].trim();
    const nth = /\.([\w-]+):nth-child\((\d+)\)$/.exec(last);
    if (nth) return words(nth[1]) + ' ' + nth[2];
    const cls = /\.([\w-]+)$/.exec(last);
    return cls ? words(cls[1].replace(/_+/g, ' ')) : last;
  }

  const DESKTOP = { width: 1440, height: 900 };
  const px = (n, unit) => Number(n) * (unit === 'px' ? 1 : 16);

  /** Whether the @ rules around a declaration let it through on a screen of this size. What can't be told apart counts as yes. */
  function applies(at, screen) {
    if (/@supports not/.test(at)) return false;
    return [...at.matchAll(/@media ([^@]+)/g)].every(([, list]) =>
      list.split(',').some((query) =>
        [...query.matchAll(/\(([^()]+)\)/g)].every(([, feature]) => {
          const size = /^(min|max)-(width|height)\s*:\s*([\d.]+)(px|em|rem)$/.exec(feature.trim());
          if (size) return size[1] === 'min' ? screen[size[2]] >= px(size[3], size[4]) : screen[size[2]] <= px(size[3], size[4]);
          const [name, value] = feature.split(':').map((t) => t.trim());
          if (name === 'orientation') return value === (screen.width > screen.height ? 'landscape' : 'portrait');
          if (name === 'prefers-reduced-motion') return value === 'no-preference';
          return true;
        }),
      ),
    );
  }

  /** The declarations in force on a screen: the ones whose @media matches, and of the same one twice, the later. */
  function inForce(all, screen) {
    const last = new Map();
    for (const d of all) if (applies(d.at, screen)) last.set(`${d.selector} ${d.prop}`, d);
    return all.filter((d) => last.get(`${d.selector} ${d.prop}`) === d);
  }

  /** "991px" when a value is only used up to that width. */
  const upTo = (at) => /\(max-width:\s*([\d.]+px)\)(?!.*@media)/.exec(at)?.[1];

  /** A declaration's address: stays right when other values in the file change. */
  const address = (all, d) => ({ prop: d.prop, selector: d.selector, at: d.at, nth: all.filter((x) => x.prop === d.prop && x.selector === d.selector && x.at === d.at).indexOf(d) });
  const locate = (all, a) => all.filter((x) => x.prop === a.prop && x.selector === a.selector && x.at === a.at)[a.nth];

  /** The timelines in one stylesheet, as they are on a screen of this size. */
  function read(css, screen = DESKTOP) {
    const every = declarations(css);
    const all = inForce(every, screen);
    return all
      .filter((d) => d.prop === '--beats' && number(d.value) > 0)
      .map((beats) => {
        const names = [...new Set(all.map((d) => /^--(.+)-at$/.exec(d.prop)?.[1]).filter(Boolean))].filter((n) => all.some((d) => d.prop === `--${n}-for`));
        const tracks = names.map((name) => {
          const one = (key) => all.find((d) => d.prop === `--${name}-${key}`);
          const field = (d) => {
            const s = d && source(all, d);
            return s && { value: number(s.value), address: address(every, s) };
          };
          const length = field(one('for'));
          const lanes = all
            .filter((d) => d.prop === `--${name}-at`)
            .map((d) => ({ name: laneName(d.selector), selector: d.selector, start: field(d), follows: alias(d.value) }))
            .filter((l) => l.start);
          const ease = one('ease');
          // "fold" must not claim "fold-in-scale" when "fold-in" is a movement too
          const mine = (d) => d.prop.startsWith(`--${name}-`) && !names.some((n) => n.length > name.length && d.prop.startsWith(`--${n}-`));
          const known = ['at', 'for', 'stagger', 'count', 'ease'].map((k) => `--${name}-${k}`);
          return {
            name,
            label: words(name),
            length,
            upTo: upTo(one('at').at) ?? upTo(one('for').at),
            lanes,
            stagger: field(one('stagger')),
            count: one('count') ? number(one('count').value) : undefined,
            ease: ease && { value: ease.value, address: address(every, ease) },
            settings: all.filter((d) => mine(d) && !known.includes(d.prop)).map((d) => ({ label: words(d.prop.slice(name.length + 3)), value: d.value, address: address(every, d) })),
          };
        });
        const own = (prop) => all.find((d) => d.prop === prop && d.selector === beats.selector);
        const scroll = own('--scroll-length');
        return {
          selector: beats.selector,
          beats: number(beats.value),
          range: own('--timeline-range')?.value === 'cover' ? 'cover' : 'contain',
          scrollLength: scroll && { value: scroll.value, address: address(every, scroll) },
          tracks: tracks.filter((t) => t.length && t.lanes.length).sort((a, b) => Math.min(...a.lanes.map((l) => l.start.value)) - Math.min(...b.lanes.map((l) => l.start.value))),
        };
      });
  }

  /** The eases a stylesheet offers: every --ease-… in it. */
  const eases = (css) => declarations(css).filter((d) => /^--ease-/.test(d.prop)).map((d) => ({ name: d.prop, label: words(d.prop.slice(7)), value: d.value }));

  const format = (n) => String(Math.round(n * 1000) / 1000).replace(/^-0$/, '0');

  /** Values that can't break out of their declaration. */
  function safe(value) {
    if (/[;{}]|\/\*|\*\/|[\r\n"'\\]/.test(value)) return false;
    let depth = 0;
    for (const c of value) {
      if (c === '(') depth++;
      if (c === ')' && --depth < 0) return false;
    }
    return depth === 0 && value.trim() !== '' && value.length <= 2000;
  }

  /** The text with some values replaced and every other character left alone. Undefined if one can't be found or isn't safe. */
  function write(css, changes) {
    const all = declarations(css);
    const edits = [];
    for (const { address: a, value } of changes) {
      const d = locate(all, a);
      if (!d || !safe(String(value))) return undefined;
      edits.push({ start: d.start, end: d.end, value: String(value) });
    }
    edits.sort((a, b) => b.start - a.start);
    return edits.reduce((text, e) => text.slice(0, e.start) + e.value + text.slice(e.end), css);
  }

  root.TimelineCSS = { declarations, read, eases, write, format, safe };
})(typeof window === 'undefined' ? globalThis : window);
