# Aşkın Seher Bal — Photonics portfolio

An English and German portfolio covering photonics, optical design, physics research, education and engineering experience. Built with accessible, responsive HTML, CSS and JavaScript. No build step or runtime dependencies are required.

## Editing

- `index.html`: content, project details, contact links, search metadata, beam-explorer controls and the static SVG fallback.
- `styles.css`: the active stylesheet for the responsive layout, dark/light themes, beam explorer, report listings and project-figure dialog.
- `script.js`: theme preference, mobile navigation, email copying and the enlarged-figure dialog.
- `beam.js`: ideal Gaussian-beam calculations, canvas rendering, range controls and optional phase animation. The pure `calculateGaussianBeam` function is also exported for Node checks.
- `hero.css`, `reports.css` and `figures.css`: retained legacy stylesheets; the current `index.html` does not load them.
- `assets/reports/`: thirteen portfolio PDFs, including the literature-based LDA presentation.
- `assets/surface-study.svg`: retained legacy decorative laser-surface artwork; the current hero does not display it.
- `assets/figures/`: eleven project and presentation figures: seven user-supplied Project Study figures, a Cassegrain ray-trace layout, measured beam caustics, calculated band alignments from the TÜBİTAK final report and the cited LDV system schematic.
- `assets/figures/sources.json`: figure provenance, measurement/model distinctions and extraction notes.

Open `index.html` in a browser to preview the site. A local HTTP server is useful for checking the same behavior as hosting; email copying requires a secure browser context and clipboard support. The original CV is not included, and there is no CV download link.

The site starts in the dark theme. The theme button switches between dark and light, saving the choice in local storage when available. Navigation switches to a mobile menu at 1,080 px. Figure thumbnails open a native modal dialog with a close button, Escape support and focus restored to the originating link; the original image remains available through a separate link.

All content, navigation, expandable project details, original image links and PDF links remain available without JavaScript. The no-JavaScript mobile header stays in normal document flow, the beam uses a static SVG fallback, and interactive-only buttons and range controls remain hidden or disabled. The `styles.css`, `script.js` and `beam.js` version query strings in `index.html` refresh browser caches without changing the underlying filenames.

## Gaussian beam explorer

The hero illustrates an ideal Gaussian beam with M² = 1. Its controls vary wavelength from 400 to 1,100 nm and waist radius from 10 to 40 µm, starting at 800 nm and 16 µm. The beam radius is defined at 1/e² of peak intensity. The displayed Rayleigh range and far-field half-angle divergence update with the sliders.

The implementation uses `zR = π w₀² / λ`, `θ = λ / (π w₀)` and `w(z) = w₀ √(1 + (z/zR)²)`, with SI units internally. Formula reference: [Edmund Optics — Gaussian Beam Propagation, equations 2–5](https://www.edmundoptics.com/knowledge-center/application-notes/lasers/gaussian-beam-propagation/). The transverse and axial axes use different scales. Animated phase markers are illustrative; their speed and spacing are not an optical-frequency simulation.

Click or tap the plot to pause or resume animation. Keyboard users can focus the plot button and press Enter or Space, and adjust the range controls with the keyboard. Animation stops while the plot is offscreen or the tab is in the background. A reduced-motion preference keeps the plot static while leaving the sliders usable. Without JavaScript, the static fallback shows the same default ideal Gaussian envelope and the initial readouts remain visible.

This explorer is an educational mathematical model, not an experimental result, a reconstruction of a project figure or evidence that the laser surface processing model has been validated. The measured beam caustics in the research section are a separate laboratory result.

## GitHub Pages

Production site: [askinseherbal.github.io](https://askinseherbal.github.io/), first published on 1 December 2026. Editable source: [askinseherbal/askinseherbal.github.io](https://github.com/askinseherbal/askinseherbal.github.io). Local edits and delivery copies do not publish themselves.

GitHub Pages publishes from the `main` branch and repository root. HTTPS is enforced. To update the site, edit the files and commit to `main`; GitHub automatically republishes the site. Keep `index.html` and `.nojekyll` at the repository root, with the PDFs in `assets/reports/`.

After an update, wait for the Pages deployment to finish and check the live page and affected PDF/image links. Check narrow and desktop layouts, both themes, keyboard navigation, the figure dialog, beam controls, reduced motion and the no-JavaScript fallback.

No custom domain, build command or paid hosting plan is required. Keep `.nojekyll` in the root.

The canonical URL, Open Graph URL and structured data in `index.html`, the sitemap URL in `robots.txt`, and the page location in `sitemap.xml` are set to `https://askinseherbal.github.io/`. Update them together if the GitHub username or hosting address changes.

## Research assets and provenance

The portfolio includes thirteen PDFs and eleven scientific figures. Project figures show experimental measurements, simulations, theoretical calculations and optical layouts, identified in their captions and `assets/figures/sources.json`. Scientific colours, labels and data are preserved. The hero explorer is separate from these research assets. Reports retain their author credits, including collaborative laboratory work and the co-authored presentation. The TÜBİTAK report remains the English portfolio copy with the administrative invoice page omitted. No license to reuse the reports or figures is granted by their inclusion in this portfolio.

The crater height-map/profile was replaced on 4 December 2026 with a newly supplied measurement at 20% laser power and 200 ns, after tilt and waviness removal. The original supplied PNG is preserved byte-for-byte, with matching dimensions, caption and accessible description. The plot reports pit 1,316 µm³, rim 410 µm³ and pit-minus-rim volume 906 µm³ within 1.7 times the pit radius; mean floor depth is 2.43 µm. This is a new measurement, not a recalculation of the earlier dataset. No quantitative uncertainty was supplied; the pit-minus-rim volume is not claimed as removal yield or simulation validation. Calibration and validation of the surface processing model remain ongoing.

## Languages

English is served at /; German at /de/. The EN / DE links are in the main navigation (inside the Menu on narrow screens). They work without JavaScript; with JavaScript, the current section anchor is preserved. Each URL renders its own full-language HTML, title, description, canonical URL, Open Graph locale and JSON-LD. Reciprocal hreflang links and sitemap entries describe both editions. There is no browser-language redirect.

The shared `script.js` and `beam.js` select interface copy from the document language. German beam readouts use decimal commas. The theme preference is shared across editions. Scientific figures and all thirteen report PDFs retain their original languages; the German page translates the surrounding descriptions and captions only. Translating the website does not add German to the owner’s stated language proficiency.

## Star background

Both language editions share an original decorative star field. `stars.js` draws deterministic stars with subtle shimmer and slow depth-dependent drift, while `styles.css` adds faint turquoise/violet atmospheric gradients. This is decorative artwork, not an astronomical map or research result. `assets/starfield.svg` provides a static no-JavaScript fallback.

The star button in the lower-right corner pauses/resumes the background and remembers the preference across pages. Its accessible label follows the page language. Reduced-motion preferences and the light theme use a static drawing; the control is hidden when there is no animation to pause. Hidden tabs stop the animation. Drawing is capped at 30 frames per second, with fewer stars and a lower pixel-density cap on narrow screens. The background ignores pointer input, stays out of the accessibility tree and is omitted when printing. Scientific figures and the separate Gaussian beam explorer remain unchanged.

## Laser Doppler Anemometry presentation

The ten-slide presentation *Laser Anemometry by Interference* by Aşkın Seher Bal uses published measurements to explain how the velocity profile develops in laminar pipe flow. This portfolio edition preserves the slides of the PDF supplied on 12 December 2026. Only the embedded document properties were updated to reflect the title and author on the cover and remove template keywords.

The preview under `#coursework` shows the author’s own schematic based on Molki et al. (2013) and links to slide 2. Both language editions use the same English PDF.

## Project Study figures

The main image under `#laser-study` compares measured and modelled 200 ns craters. Expand the two galleries for radial profiles and melt-flow models, or for ablation depth and surface roughness. The 30 ns depth plot shows model sensitivity to a ±25% change in absorptivity. The 200 ns pocket roughness plot is a separate measurement series. The expanded `#droplet-study` section compares measured roughness with predictions with and without droplet deposition in Figure 10. The full image includes the original caption. The table shows the two selected pocket floor samples. Original PNGs and captions are preserved. See `assets/figures/sources.json` for provenance.

## Group projects

Both editions link to the complete reports in English at `#team-projects`. The two entries have permanent anchors `#6g-greenwave` and `#smart-medicine-box`. The chapter link opens physical PDF page 11 (printed page 8), and the design link opens physical page 12. The view and download links point to the full documents. All pages are retained. For new editions, use the public copies and avoid replacing them with private source files.
