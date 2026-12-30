// The camera zooms each tile up to 40vw, but Webflow picks its image file for the tile's small size on the wall. This tells the browser the size it ends up at,
// so the tiles that have a bigger file use it. Desktop only: phones and tablets don't zoom.
if (matchMedia('(min-width: 992px) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.case-wall .folio-wall_tile img[srcset]').forEach((img) => {
    img.sizes = '40vw';
  });
}
