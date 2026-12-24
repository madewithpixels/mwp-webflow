/* Ticker (was Home footer inline script). Cut unchanged. */
  // Ticker: row copies, drag/flick, scroll-tied highlight (the drift is the native "Ticker Drift" interaction)
  (function () {
    'use strict';

    const SETS = 6; // copies per row (Ticker Drift assumes 6)
    const FRICTION = MWP.tune('ticker-flick-glide', 0.94); // flick glide (0-1)
    const DRAG_THRESHOLD = MWP.tune('ticker-drag-start-distance-px', 4); // px before a press is a drag
    // the highlight runs over this part of the section's scroll (0-1)
    const SWEEP_DESKTOP = [MWP.tune('ticker-highlight-start-desktop', 0.3), MWP.tune('ticker-highlight-end-desktop', 0.7)];
    const SWEEP_SMALLER = [MWP.tune('ticker-highlight-start-smaller', 0.1), MWP.tune('ticker-highlight-end-smaller', 0.9)]; // below 992px

    const section = document.querySelector('[data-mwp-sequence]') || document.querySelector('.ticker');
    const rows = Array.from(document.querySelectorAll('.ticker__row'));
    if (!section || !rows.length) return;
    const desktop = window.matchMedia('(min-width: 992px), (min-width: 480px) and (max-width: 767px)'); // the full About sequence: desktop and landscape phones

    // hide the separator dash glyph (the bar stays)
    document.querySelectorAll('.ticker__item .dash').forEach((dash) => {
      dash.style.color = 'transparent';
    });

    document.querySelectorAll('.ticker__item > div').forEach((word) => {
      word.classList.add('ticker__word');
      Array.from(word.childNodes).forEach((n) => {
        if (n.nodeType !== 3) return;
        const frag = document.createDocumentFragment();
        for (const c of n.textContent) {
          const s = document.createElement('span');
          s.className = 'ticker__ch';
          s.textContent = c;
          frag.appendChild(s);
        }
        n.replaceWith(frag);
      });
    });

    const state = rows.map((row) => {
      const drag = row.firstElementChild;
      const track = row.querySelector('.ticker__track');
      const originals = Array.from(track.children);
      for (let k = 1; k < SETS; k++) {
        originals.forEach((el) => {
          const c = el.cloneNode(true);
          c.setAttribute('aria-hidden', 'true');
          track.appendChild(c);
        });
      }
      drag.style.willChange = 'transform';
      const chars = Array.from(track.querySelectorAll('.ticker__ch'))
        .filter((c) => c.textContent.trim())
        .map((el) => ({ el, x: 0, on: false }));
      return { row, drag, track, chars, x: 0, vel: 0, setW: 0 };
    });

    function measure() {
      state.forEach((s) => {
        s.setW = s.track.scrollWidth / SETS;
        const t = s.track.getBoundingClientRect().left;
        s.chars.forEach((c) => {
          const r = c.el.getBoundingClientRect();
          c.x = r.left + r.width / 2 - t;
        });
      });
    }
    function wrap(s) {
      if (!s.setW) return;
      const h = s.setW / 2;
      s.x = ((((s.x + h) % s.setW) + s.setW) % s.setW) - h;
    }
    function render(s) {
      s.drag.style.transform = 'translate3d(' + s.x + 'px,0,0)';
    }

    state.forEach((s) => {
      let pressed = false,
        dragging = false,
        startX = 0,
        lastX = 0,
        lastT = 0;
      s.press = (e) => {
        pressed = true;
        startX = lastX = e.clientX;
        lastT = performance.now();
        s.vel = 0;
      };
      window.addEventListener('pointermove', (e) => {
        if (!pressed) return;
        if (!dragging && Math.abs(e.clientX - startX) > DRAG_THRESHOLD) {
          dragging = s.dragging = true;
          s.row.setPointerCapture && s.row.setPointerCapture(e.pointerId);
          s.row.classList.add('is-dragging');
        }
        if (!dragging) return;
        const now = performance.now();
        const dx = e.clientX - lastX;
        s.x += dx;
        s.vel = (dx / Math.max(now - lastT, 1)) * 16.67;
        lastX = e.clientX;
        lastT = now;
        wrap(s);
        render(s);
      });
      const release = () => {
        pressed = false;
        if (!dragging) return;
        dragging = s.dragging = false;
        s.row.classList.remove('is-dragging');
        if (performance.now() - lastT > 80) s.vel = 0;
      };
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
    });
    // The rows are seen through the heading's letters (About sequence), and that clip also stops them catching the pointer:
    // the panel takes the press and drags the row at that height. Nothing to drag until the rows are showing.
    const panel = rows[0].closest('.ticker__sticky') || section;
    panel.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const layer = panel.querySelector('[data-ticker-mask-content]');
      if (layer && layer.style.visibility === 'hidden') return;
      const s = state.find((s) => {
        const r = s.row.getBoundingClientRect();
        return e.clientY >= r.top && e.clientY < r.bottom;
      });
      if (s) s.press(e);
    });

    function sweepProgress() {
      const r = section.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0;
      const [a, b] = desktop.matches ? SWEEP_DESKTOP : SWEEP_SMALLER;
      return Math.min(1, Math.max(0, (p - a) / (b - a))) * state.length;
    }
    function sweep() {
      const P = sweepProgress(),
        vw = window.innerWidth;
      const middle = (state.length - 1) / 2;
      state.forEach((s, k) => {
        const distance = Math.abs(k - middle);
        const rank = k === middle ? 0 : k < middle ? distance * 2 - 1 : distance * 2 - 2;
        const rowP = Math.min(1, Math.max(0, P - rank));
        const reach = (rowP * vw) / 2;
        const t = s.track.getBoundingClientRect().left;
        s.chars.forEach((c) => {
          const on = Math.abs(t + c.x - vw / 2) <= reach;
          if (on !== c.on) {
            c.on = on;
            c.el.classList.toggle('is-on', on);
          }
        });
      });
    }

    let visible = false;
    let prev = performance.now();
    function tick(now) {
      const dt = Math.min(now - prev, 50) / 1000;
      prev = now;
      if (visible) {
        state.forEach((s) => {
          if (!s.dragging && s.vel) {
            s.x += s.vel * dt * 60;
            s.vel *= Math.pow(FRICTION, dt * 60);
            if (Math.abs(s.vel) < 0.05) s.vel = 0;
            wrap(s);
            render(s);
          }
        });
        sweep();
      }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => (visible = entries[0].isIntersecting)).observe(section);
    } else visible = true;

    MWP.onResize(measure);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
      measure();
      MWP.loop(section, tick); // sleeps while the section is more than a screen away
    });
  })();
