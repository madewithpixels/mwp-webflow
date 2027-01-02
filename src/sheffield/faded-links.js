// Links that Webflow fades out but leaves in place, so an invisible one could still be clicked: the price bubbles (to the estimate) and the circle
// under the logo (to Home). Each is switched off while it is faded out.
function offWhenFaded(faded, link, below) {
  if (!faded || !link) return;
  const check = () => {
    const value = faded.style.opacity !== '' && Number(faded.style.opacity) < below ? 'hidden' : '';
    if (link.style.visibility !== value) link.style.visibility = value; // only when it changes: the circle watches its own style
  };
  new MutationObserver(check).observe(faded, { attributes: true, attributeFilter: ['style'] });
  check();
}
document.querySelectorAll('.case-wall_price').forEach((price) => offWhenFaded(price, price.querySelector('a'), 0.5));
const circle = document.querySelector('a.mwp-logo_circle');
offWhenFaded(circle, circle, 0.05); // its own fade, so it stays until it can't be seen
// the nav is at the right on both pages when this is clicked: tell Home not to slide it in from the left, across the heart (src/home/home-still.js)
if (circle)
  circle.addEventListener('click', () => {
    try {
      sessionStorage.setItem('mwp-nav-right', String(Date.now()));
    } catch (e) {}
  });
