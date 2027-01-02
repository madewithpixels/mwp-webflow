// Sheffield page bundle. The movement itself is Webflow interactions (named "Sheffield ..." in the Interactions panel); only what they can't do is here.
import '../home/hero-nav.js'; // measures how far left the nav slides, shared with Home
import './opening.js';
import './lite.js';
import '../home/reload-on-breakpoint.js'; // turning a tablet or phone restarts Webflow's animations, which left the opening stuck on its first frame
import '../home/scroll-cue.js'; // "Scroll to explore", the same as Home's
import './wall-sizes.js'; // sharp screenshots on the tiles the camera lands on
import './faded-links.js'; // price bubbles and the logo's circle can't be clicked once they have faded out
