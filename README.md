# Mohsen Safari — Portfolio

A responsive English portfolio built with HTML, CSS, and vanilla JavaScript. Includes persistent light / dark themes, active section navigation, and motion graphics with pause and reduced-motion support. No build step or runtime dependencies.

Run `npm run dev`, then open http://127.0.0.1:4173. Deploy `dist/` to a static host. The Sites identity is in `.openai/hosting.json`.

## GitHub Pages

The repository root contains `index.html`, which loads the application from `dist/`. Enable **Settings → Pages → Deploy from a branch → main → / (root)**. `.nojekyll` keeps the site as plain static files. The published portfolio is at https://mohsensafari83.github.io/portfolio/.

Asset URLs resolve relative to `dist/app.js`, so images and the CV work both from the repository root and when `dist/` is hosted on its own. If the title, metadata, or page shell changes in `dist/index.html`, update the matching root `index.html` and keep its `dist/` asset paths.

Content is based on the provided CV and public GitHub repositories, reviewed on 3 December 2026. Project descriptions are in `dist/app.js`; appearance is in `dist/styles.css` and `dist/refinements.css`. `dist/theme-init.js` restores the saved theme before the page renders. Replace `dist/assets/Mohsen-Safari-CV.pdf` to update the downloadable CV.

The FPGA drawing and optical grid are illustrative schematics. Project screenshots are from Mohsen Safari's public repositories. CubeOCC is a collaboration with Armin Mashhadi Ebrahim; hardware simulation and software classifier calibration are described separately.

The downloadable CV is the original supplied PDF. The education section on the site lists the degree, university, and dates.
