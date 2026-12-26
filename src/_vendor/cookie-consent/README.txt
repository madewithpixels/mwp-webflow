Cookie consent banner, consent version mwp-1. The master copy is the banner project:
~/Work on MacStudio/MWP-Cookie-Consent-Banner, pack sites/madewithpixels/.

Copied unchanged from the code that was in the Webflow Site head and Site footer on 26 December 2026.
Do not edit these two files here. Change the banner project, build the pack, then copy the new code in:
  cookie-consent.css   the contents of the <style> blocks in head.html
  cookie-consent.js    the contents of the <script> in footer-additions.html

Still in the Webflow boxes on purpose:
  Site head     window.CookieConsentConfig (wording, categories, version) and the "denied by default" consent signal,
                which must run before anything else
  Site footer   the two held-back Google Analytics tags (type="text/plain")
