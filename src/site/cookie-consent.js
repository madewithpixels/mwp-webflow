// Cookie banner (src/_vendor/cookie-consent, from the banner project). First in the bundle, so no other script can hold it up.
// If it ever fails, the rest of the bundle still runs and Google Analytics stays blocked: only the banner can release it.
(function () {
  // Optional tags only run on the live domain. This must come before the banner, which releases them at once for returning visitors.
  if (['madewithpixels.co.uk', 'www.madewithpixels.co.uk'].indexOf(location.hostname) < 0) {
    document.querySelectorAll('script[type="text/plain"][data-cc-category]:not([data-cc-category="necessary"])').forEach(function (tag) {
      tag.remove();
    });
  }
  try {
    require('../_vendor/cookie-consent/cookie-consent.js');
  } catch (e) {
    console.error('Cookie banner', e);
  }
})();
