// Lite (src/perf) switches the scroll animation off, so the desktop chapters need the plain layout too. Lite is a flag on <html>, which a media
// query can't read, so the same stylesheet goes in here as text.
import flat from './flat.css' with { type: 'text' };

if (document.documentElement.hasAttribute('data-lite')) {
  const style = document.createElement('style');
  style.textContent = '@media (min-width: 992px) {' + flat + '}';
  document.head.appendChild(style);
}
