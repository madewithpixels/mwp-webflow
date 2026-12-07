/* Hero scroll cue letter roll (was Home head inline script). Cut unchanged. */
  // Hero scroll cue: split "Scroll" into masked letters, each with an identical copy above it, then start the roll and the sweep on the same frame
  document.addEventListener('DOMContentLoaded', function () {
    var word = document.querySelector('.scroll-cue-text.is-roll');
    var wrap = word && word.closest('.scroll-wrapper');
    if (!wrap) return;
    var text = word.textContent.trim();
    word.textContent = '';
    var sr = document.createElement('span');
    sr.className = 'mwp-sr';
    sr.textContent = text;
    word.appendChild(sr);
    Array.from(text).forEach(function (ch, i) {
      var mask = document.createElement('span');
      mask.className = 'mwp-roll-l';
      mask.setAttribute('aria-hidden', 'true');
      mask.style.setProperty('--i', i);
      var inner = document.createElement('span');
      inner.className = 'mwp-roll-i';
      for (var k = 0; k < 2; k++) {
        var c = document.createElement('span');
        c.textContent = ch;
        inner.appendChild(c);
      }
      mask.appendChild(inner);
      word.appendChild(mask);
    });
    requestAnimationFrame(function () {
      wrap.classList.add('is-running');
    });
  });
