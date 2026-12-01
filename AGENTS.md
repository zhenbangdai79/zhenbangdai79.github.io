# Repository Guidelines

## Project Structure & Module Organization

This repository is a dependency-free static website for the Zhenbang Dai Research Group (Department of Physics, University of Houston), deployed directly via GitHub Pages from `main` with custom domain `dai-group.site` (`CNAME`).

- Root HTML pages (`index.html`, `news.html`, `research.html`, `people.html`, `publications.html`, `resources.html`, `openings.html`) define page structure and metadata.
- `site.js` handles shared navigation, header/footer text, and client-side rendering from `window.siteData`.
- `styles.css` defines the site-wide design tokens, layout, and responsive styles.
- `data/` holds editable content scripts loaded onto `window.siteData`: `site-config.js`, `home.js`, `news.js`, `research.js`, `people.js`, `publications.js`, `resources.js`, and `openings.js`.
- `assets/` holds static media served directly by the site (`assets/images/`, `assets/images/people/`, `assets/images/research/`, `assets/publications/`, and `assets/resources/`).

## Build, Test, and Development Commands

No package manager or build step is required. To preview the site locally from the repository root:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Verify edited pages in a browser and confirm that all relative paths to images, PDFs, and resources resolve cleanly before committing.

## Coding Style & Naming Conventions

Use two spaces for HTML, CSS, JavaScript, and Markdown indentation unless an existing block intentionally uses another style. Prefer descriptive, lowercase, hyphen-separated filenames for new pages and assets. Keep edits focused and avoid unrelated formatting changes in content or feature commits.

When adding or replacing files in `assets/`, update the matching relative path in `data/*.js` (for example, `assets/publications/paper.pdf`) and verify the exact filename and extension on disk.

## Commit & Pull Request Guidelines

Use short, imperative commit messages such as `Add 2026 PRB publication PDF` or `Update group member profile layout`. Keep commits single-purpose, and do not commit OS metadata files such as `.DS_Store`. When reviewing visible site changes, include a quick verification pass across desktop and mobile viewports.
