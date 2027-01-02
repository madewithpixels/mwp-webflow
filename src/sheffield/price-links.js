// The price bubbles link to the estimate. Webflow fades a bubble out but leaves it in place, so without this an invisible one could still be clicked.
document.querySelectorAll('.case-wall_price').forEach((price) => {
  const link = price.querySelector('a');
  if (!link) return;
  const check = () => {
    const faded = price.style.opacity !== '' && Number(price.style.opacity) < 0.5;
    link.style.visibility = faded ? 'hidden' : '';
  };
  new MutationObserver(check).observe(price, { attributes: true, attributeFilter: ['style'] });
  check();
});
