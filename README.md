# Aşkın Seher Bal — Photonics portfolio

An English portfolio covering photonics, optical design, physics research, education and engineering experience. Built with accessible, responsive HTML, CSS and JavaScript. No build step or runtime dependencies are required.

## Editing

- `index.html`: content, project details, contact links, search metadata and the decorative inline SVG motion overlay.
- `styles.css`, `hero.css`, `reports.css` and `figures.css`: responsive layout, hero design, report listings and project-figure styling.
- `script.js`: navigation, email copying and optional hero-motion controls.
- `assets/reports/`: the ten portfolio PDFs, unchanged by the visual updates.
- `assets/surface-study.svg`: static decorative wireframe and laser-surface artwork beneath the “Reading the traces of light.” hero's motion overlay.
- `assets/figures/`: six project figures: three user-supplied Project Study figures, a Cassegrain ray-trace layout, measured beam caustics and calculated band alignments from the TÜBİTAK final report.
- `assets/figures/sources.json`: figure provenance, measurement/model distinctions and extraction notes.

Open `index.html` in a browser to preview the site. PDF links work without JavaScript. The original CV is not included.

Optional CSS motion adds a subtle beam pulse, travelling light, a wave following the surface and a brief text entrance. Click or tap the artwork to pause the loop, then activate it again to resume. The artwork is a native button with no separate visible control; keyboard users can focus it and press Enter or Space. Motion also pauses when the hero is offscreen or the tab is in the background. Reduced-motion preferences and disabled JavaScript keep the artwork visible and static, with interaction disabled. No animation dependencies are required. The `hero.css` and `script.js` version query strings in `index.html` intentionally refresh browser caches; the underlying filenames stay unchanged.

## GitHub Pages

Live at [askinseherbal.github.io](https://askinseherbal.github.io/), published on 1 December 2026. Editable source: [askinseherbal/askinseherbal.github.io](https://github.com/askinseherbal/askinseherbal.github.io). The site and all ten PDFs were verified publicly accessible.

GitHub Pages publishes from the `main` branch and repository root. HTTPS is enforced. To update the site, edit the files and commit to `main`; GitHub automatically republishes the site. Keep `index.html` and `.nojekyll` at the repository root, with the PDFs in `assets/reports/`.

After an update, wait for the Pages deployment to finish and check the live page and affected PDF links.

No custom domain, build command or paid hosting plan is required. Keep `.nojekyll` in the root.

The canonical URL, Open Graph URL and structured data in `index.html`, the sitemap URL in `robots.txt`, and the page location in `sitemap.xml` are set to `https://askinseherbal.github.io/`. Update them together if the GitHub username or hosting address changes.

Project figures show experimental measurements, simulations, theoretical calculations and optical layouts, identified in their captions and source notes. The hero artwork is decorative, not a measured result or simulation output. Reports retain their author credits. No license to reuse the reports or figures is granted by their inclusion in this portfolio.

The crater height-map/profile was replaced on 4 December 2026 with a newly supplied measurement at 20% laser power and 200 ns. The original PNG is preserved byte-for-byte, with matching dimensions, caption and accessible description. The plot reports pit 1,316 µm³, rim 410 µm³ and pit-minus-rim volume 906 µm³ within 1.7 r; mean floor depth is 2.43 µm. This replacement does not claim that the earlier measurement uncertainty was resolved.
