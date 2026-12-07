/* Testimonial back rows (was Home head inline script). Cut unchanged. */
  // Testimonial back rows: copy each inner row's tiles into a .testi-wall_backrow
  document.addEventListener('DOMContentLoaded', function () {
    var inner = document.querySelectorAll('.testi-wall_half:first-child > .testi-wall_row:last-child, .testi-wall_half:last-child > .testi-wall_row:first-child');
    Array.prototype.forEach.call(inner, function (row) {
      var back = document.createElement('div');
      back.className = 'testi-wall_backrow';
      back.setAttribute('aria-hidden', 'true');
      Array.prototype.forEach.call(row.querySelectorAll(':scope > .testi-wall_chip'), function (chip) {
        back.appendChild(chip.cloneNode(true));
      });
      // offset by half a tile
      back.style.marginLeft = '-11svh';
      row.appendChild(back);
    });
  });
