import { initNav } from './nav.js?v=8';
import { initForms } from './forms.js?v=8';
import { initAnimations } from './animations.js?v=8';
import { initHeroVideo } from './hero-video.js?v=8';
initNav();
initForms();
initHeroVideo();
// Defer motion until all deferred vendor scripts have had a chance to load.
if (document.readyState === 'complete') initAnimations();
else window.addEventListener('load', initAnimations, { once: true });
