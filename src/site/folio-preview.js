// Folio list hover preview (fine pointers only). The row under the pointer is worked out on every pointer move and scroll
// frame (trackpad scrolling never moves the pointer, so the browser's own :hover lags). The row's look is the Designer's
// "is-hovered" combo class on Folio List Link (edit it there); the script only adds / removes that class.
(function () {
  'use strict';

  // Only enable on devices with a hover-capable pointer
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  // ─── SETTINGS ──────────────────────────────────────────────────────────────
  const PREVIEW_W = MWP.tune('folio-preview-width-px', 400);
  const PREVIEW_GAP = MWP.tune('folio-preview-pointer-gap-px', 16);
  const FADE_MS = MWP.tune('folio-preview-fade-ms', 150); // box fade in/out
  const SWAP_MS = MWP.tune('folio-preview-image-swap-ms', 120); // image cross-fade when moving between items
  const SCALE_FROM = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : MWP.tune('folio-preview-start-scale', 0.97);

  // ─── FOLIO LIST ────────────────────────────────────────────────────────────
  const folioItems = document.querySelectorAll('.folio-list-link');
  if (!folioItems.length) return;

  // The one rule Webflow's UI can't express (it needs :not): while the script is in charge, the browser's own :hover on a row
  // the pointer is no longer really over (trackpad scroll) shows nothing. The look itself is the Designer's is-hovered class.
  // The neutral padding is read from a row that isn't hovered (it varies by breakpoint), so it can't go stale if the Designer changes.
  const css = document.createElement('style');
  css.textContent = 'html.mwp-folio-js .folio-list-link:hover:not(.is-hovered){padding-left:var(--mwp-folio-pad,0px);background-color:transparent;font-style:normal}';
  document.head.appendChild(css);
  function syncBasePad() {
    const calm = Array.from(folioItems).find((el) => !el.matches(':hover') && !el.classList.contains('is-hovered'));
    if (calm) document.documentElement.style.setProperty('--mwp-folio-pad', getComputedStyle(calm).paddingLeft);
  }
  syncBasePad();
  window.addEventListener('resize', syncBasePad, { passive: true });
  document.documentElement.classList.add('mwp-folio-js');

  const preview = document.createElement('div');
  preview.style.cssText = ['position:fixed', 'left:0', 'top:0', 'pointer-events:none', 'z-index:9998', `width:${PREVIEW_W}px`, 'box-shadow:0 8px 32px rgba(0,0,0,0.3)', 'overflow:hidden', 'opacity:0', 'visibility:hidden', `transform:scale(${SCALE_FROM})`, 'will-change:opacity,transform'].join(';');

  const previewImg = document.createElement('img');
  previewImg.alt = '';
  previewImg.style.cssText = `width:100%;height:auto;display:block;transition:opacity ${SWAP_MS}ms ease-out;`;
  preview.appendChild(previewImg);
  document.body.appendChild(preview);

  let mouseX = 0;
  let mouseY = 0;
  let known = false; // has the pointer position been seen yet?
  let current = null; // src of the item currently hovered
  let active = null; // the .folio-list-link under the pointer
  let isShown = false;

  // After a menu jump the list lands under a pointer that hasn't moved, so a preview would pop up by itself. Hold the previews
  // (and the row highlight) until the pointer really moves. Wheel / scroll frames and the browser's synthetic post-scroll
  // mousemove (no movement) don't count.
  const RESUME_MOVE_PX = MWP.tune('folio-preview-resume-move-px', 4);
  let paused = false;
  let pauseX = null;
  let pauseY = null;

  function positionPreview() {
    const flipX = mouseX + PREVIEW_GAP + PREVIEW_W > window.innerWidth;
    const x = flipX ? mouseX - PREVIEW_GAP - PREVIEW_W : mouseX + PREVIEW_GAP;

    const previewH = preview.offsetHeight || 200;
    const flipY = mouseY + previewH / 2 > window.innerHeight;
    const y = flipY ? mouseY - previewH : mouseY - previewH / 2;

    preview.style.left = `${x}px`;
    preview.style.top = `${Math.max(0, y)}px`;
  }

  function show() {
    isShown = true;
    preview.style.transition = `opacity ${FADE_MS}ms ease-out, transform ${FADE_MS}ms ease-out, visibility 0s linear 0s`;
    preview.style.visibility = 'visible';
    preview.style.opacity = '1';
    preview.style.transform = 'scale(1)';
    // Insert inside the existing folio preview show(), immediately after scaling it to 1.
    // The preview code calls show() only when opening or swapping to the loaded project image.
    if (location.origin === 'https://madewithpixels-dev.webflow.io' && active) {
      const url = new URL(active.href, location.href);
      const slug = url.origin === location.origin && /^\/portfolio\/([a-z0-9-]+)\/?$/.exec(url.pathname)?.[1];
      const label = active.dataset.track || (slug ? 'project-' + slug : '');
      if (label) {
        const queued = window.__mwpStartupQueue?.emit?.('preview', { label, x: mouseX, y: mouseY });
        if (!queued) window.MWPMaps?.preview(label, active, { x: mouseX, y: mouseY });
      }
    }
  }

  function hide() {
    isShown = false;
    preview.style.transition = `opacity ${FADE_MS}ms ease-in, transform ${FADE_MS}ms ease-in, visibility 0s linear ${FADE_MS}ms`;
    preview.style.opacity = '0';
    preview.style.transform = `scale(${SCALE_FROM})`;
    preview.style.visibility = 'hidden';
  }

  // Resolve once the image is decoded, so it never appears half-loaded
  // (decode() can stall in some browsers, so once the file has loaded it waits at most 150ms for it)
  const loaded = {};
  function load(src) {
    if (!loaded[src]) {
      loaded[src] = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(resolve);
          setTimeout(resolve, 150);
        };
        img.onerror = resolve;
        img.src = src;
      });
    }
    return loaded[src];
  }

  // Warm the cache when the list comes near the viewport
  const list = folioItems[0].closest('.folio-list-container') || folioItems[0];
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        folioItems.forEach((item) => {
          const src = item.closest('li')?.dataset.preview;
          if (src) load(src);
        });
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(list);
  }

  function enter(src) {
    current = src;

    // Same image as last time: just bring the box back
    if (previewImg.getAttribute('src') === src) {
      previewImg.style.opacity = '1';
      positionPreview();
      show();
      return;
    }

    // Moving between items: dip the old image out while the new one decodes
    if (isShown) previewImg.style.opacity = '0';

    load(src).then(() => {
      if (current !== src) return; // pointer has already moved on
      previewImg.src = src;
      previewImg.style.opacity = '1';
      positionPreview();
      show();
    });
  }

  function leave() {
    current = null;
    hide();
  }

  function setActive(link) {
    if (link === active) return;
    if (active) active.classList.remove('is-hovered');
    active = link;
    if (!link) return leave();
    link.classList.add('is-hovered');
    const src = link.closest('li')?.dataset.preview;
    src ? enter(src) : leave();
  }

  // Only while a list is within a screen of the viewport: finding what's under the pointer is the dearest thing here
  let near = !('IntersectionObserver' in window);
  if (!near) {
    const seen = new Set();
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        near = seen.size > 0;
        queue(); // a jump can land the list under a still pointer
      },
      { rootMargin: '100% 0px' },
    );
    new Set(Array.from(folioItems, (el) => el.closest('.folio-list-container') || el)).forEach((el) => watch.observe(el));
  }

  // What's under the pointer right now (the preview itself ignores the pointer)
  function hitTest() {
    if (!known || paused) return;
    if (!near) return setActive(null);
    const el = document.elementFromPoint(mouseX, mouseY);
    setActive((el && el.closest('.folio-list-link')) || null);
    if (isShown) positionPreview();
  }
  let queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      hitTest();
    });
  }
  function track(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    known = true;
    queue();
  }
  function onMove(e) {
    if (paused) {
      if (pauseX === null) {
        pauseX = e.clientX;
        pauseY = e.clientY;
        return;
      }
      if (Math.hypot(e.clientX - pauseX, e.clientY - pauseY) < RESUME_MOVE_PX) return;
      paused = false;
    }
    track(e);
  }
  function onWheel(e) {
    if (paused) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      known = true;
      return;
    }
    track(e);
  }
  function pauseUntilMove() {
    paused = true;
    pauseX = known ? mouseX : null;
    pauseY = known ? mouseY : null;
    setActive(null);
  }
  // Menu links that jump (capture phase, so it runs before the nav handler stops the event), a hash landing from another page,
  // and the heatmap's own jump event (dev origin only)
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest && e.target.closest('.mwp-css-nav_link[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href === '/' || href.charAt(0) === '#' || href.indexOf('/#') === 0) pauseUntilMove();
    },
    true,
  );
  window.addEventListener('mwp:navigation-jump', pauseUntilMove);
  if (location.hash) pauseUntilMove();

  document.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('wheel', onWheel, { passive: true }); // trackpad scrolls don't move the pointer, but say where it is
  MWP.onScroll(queue);
  // Pointer left the window
  document.addEventListener('mouseout', (e) => {
    if (e.relatedTarget) return;
    known = false;
    setActive(null);
  });
})();
