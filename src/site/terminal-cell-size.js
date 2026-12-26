// Terminal character size: the Webflow variable "FT cell size" (Logo collection, breakpoint modes). The terminal starts at DOMContentLoaded,
// after this bundle. A terminal with its own data-ft-cell-px keeps it (the 404).
document.querySelectorAll('[data-faulty-terminal],[class*="faulty-terminal"]').forEach(function (el) {
  if (!el.hasAttribute('data-ft-cell-px')) el.setAttribute('data-ft-cell-px', 'var(--_logo---ft-cell-size)');
});
