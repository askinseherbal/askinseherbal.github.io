# Aşkın Seher Bal — Photonics portfolio

An English portfolio covering photonics, optical design, physics research, education and engineering experience. Built with accessible, responsive HTML, CSS and JavaScript. No build step or runtime dependencies are required.

## Editing

- `index.html`: content, project details, contact links and search metadata.
- `styles.css`, `hero.css`, `reports.css` and `figures.css`: responsive layout, hero design, report listings and project-figure styling.
- `script.js`: navigation and email-copy interactions.
- `assets/reports/`: the ten portfolio PDFs, unchanged by the visual updates.
- `assets/surface-study.svg`: bespoke decorative wireframe and laser-surface artwork for the “Reading the traces of light.” hero.
- `assets/figures/`: six project figures: three user-supplied Project Study figures, a Cassegrain ray-trace layout, measured beam caustics and calculated band alignments from the TÜBİTAK final report.
- `assets/figures/sources.json`: figure provenance, measurement/model distinctions and extraction notes.

Open `index.html` in a browser to preview the site. PDF links work without JavaScript. The original CV is not included.

## GitHub Pages

Live at [askinseherbal.github.io](https://askinseherbal.github.io/), published on 1 December 2026. Editable source: [askinseherbal/askinseherbal.github.io](https://github.com/askinseherbal/askinseherbal.github.io). The site and all ten PDFs were verified publicly accessible.

GitHub Pages publishes from the `main` branch and repository root. HTTPS is enforced. To update the site, edit the files and commit to `main`; GitHub automatically republishes the site. Keep `index.html` and `.nojekyll` at the repository root, with the PDFs in `assets/reports/`.

After an update, wait for the Pages deployment to finish and check the live page and affected PDF links.

No custom domain, build command or paid hosting plan is required. Keep `.nojekyll` in the root.

The canonical URL, Open Graph URL and structured data in `index.html`, the sitemap URL in `robots.txt`, and the page location in `sitemap.xml` are set to `https://askinseherbal.github.io/`. Update them together if the GitHub username or hosting address changes.

Project figures show experimental measurements, simulations, theoretical calculations and optical layouts, identified in their captions and source notes. The hero artwork is decorative, not a measured result or simulation output. Reports retain their author credits. No license to reuse the reports or figures is granted by their inclusion in this portfolio.
