# BG Plumbing static website

No build step, framework or runtime dependencies. Open index.html to read pages and follow local links, or serve this directory to enable native ES modules and the service form:

    python3 -m http.server 8080 --directory site

From this directory instead, use `python3 -m http.server 8080`.

Original slugs are directory indexes. All local navigation links use explicit relative index.html paths, so file viewing works. Browser security prevents ES modules under file://; use a static server for navigation animation, mobile menu enhancement and form submission. Footer route links remain available in file viewing.

CSS: tokens, base, components, pages. JS: main, nav, forms, animations, plus locally vendored GSAP/ScrollTrigger 3.14.2. Content remains visible when animation libraries fail. All fonts and media are local. Gallery video is user-controlled and does not preload its 5.2 MB payload.

The original email service is wired, but production delivery has not been tested by sending a lead. Do not publish until client verifies endpoint ownership and delivery. Form errors preserve entered details and display direct contact alternatives.

Deployment: set document root to this directory; serve directory indexes, compression and long-lived caching for versioned assets. Serve /404/index.html as your host's custom 404 response. No route rewrites are needed. Canonicals and sitemap assume https://bgplumbing.com.

Recon, evidence, design system and QA reports are in sibling directories. `scripts/build.py` is a maintainers' optional HTML generation helper; running the delivered site never requires Python or a build.

The visual identity follows the project archive: technical pipework motif, Barlow Condensed display type, numbered service index, asymmetric project spreads, and a traced SVG version of the existing badge. Logo conversion details are in ../recon/logo-vectorization.md.

Motion enhancements live in `css/motion.css` and `js/animations.js`: staged hero entrances, scroll reveals, hover and form focus feedback, animated native FAQ disclosures, and a native dialog photo viewer. The viewer supports Escape, arrow keys, touch swipes, focus restoration, and full-resolution source photos. Reduced-motion preferences disable entrance effects and transitions; content stays usable without GSAP. Asset versions are also maintained in `scripts/build.py`.
