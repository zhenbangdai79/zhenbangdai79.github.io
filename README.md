# Zhenbang Dai Research Group Website

A dependency-free static website for the Zhenbang Dai Research Group in the Department of Physics at the University of Houston. It is built with HTML, CSS, and browser-side JavaScript, so it can be hosted directly on GitHub Pages or any static web host.

## Project layout

- `index.html` — Home page.
- `news.html`, `research.html`, `people.html`, `publications.html`, `resources.html`, and `openings.html` — Section pages.
- `site.js` — Shared navigation, page rendering, and interactive behavior.
- `styles.css` — Active site-wide visual styles and responsive layout.
- `themes/` — Saved template stylesheets (`themes/dark-original.css` and `themes/light.css`) for easy switching or reverting.
- `data/` — Editable site content, split by section:
  - `site-config.js` — Group name, department, and shared links.
  - `home.js` — Home-page hero content.
  - `news.js` — Recent and archived news.
  - `research.js` — Research topics and figure paths.
  - `people.js` — Principal investigator, group members, subgroups, and portrait paths.
  - `publications.js` — Publication records and PDF paths.
  - `resources.js` — Downloadable notes and presentations.
  - `openings.js` — Openings-page text and contact email.
- `assets/` — Static media served by the site:
  - `assets/images/` — General site and research images.
  - `assets/images/people/` — Group-member portraits.
  - `assets/images/research/` — Research figures.
  - `assets/publications/` — Publication PDFs.
  - `assets/resources/` — Downloadable resource files.

## Updating content

Edit the matching file in `data/`, preserving JavaScript quotation marks, commas, and brackets. Refresh the browser after saving to view the change. The files in `data/README.md` describe the purpose of each content file.

To add or replace a figure, portrait, PDF, or resource, place it in the appropriate `assets/` subdirectory and update the relevant path in the corresponding `data/` file. Use relative paths such as `assets/images/research/example.png`.

Update the page title and description in the `<head>` section of `index.html` if the site's identity or summary changes.

## Switching templates

The active template lives in `styles.css`, and saved snapshots are stored in `themes/`. To revert to the original dark template at any time, run:

```sh
cp themes/dark-original.css styles.css
```

To switch back to the lighter template, run:

```sh
cp themes/light.css styles.css
```

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and the `/(root)` folder, then save.
5. GitHub will show the public site address after deployment completes.

Because this is a static site, no build command or generated output is required.
