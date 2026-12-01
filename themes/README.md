# Saved Website Templates

This folder stores full stylesheet snapshots for the site so you can switch back and forth at any time without changing HTML or `data/*.js` content files.

- `dark-original.css` — Exact backup of the original dark charcoal-and-copper template.
- `light.css` — The warm ivory, deep slate, terracotta, and mineral-teal light template.

## How to switch or revert

From the repository root:

- **Revert to the original dark template:**

  ```sh
  cp themes/dark-original.css styles.css
  ```

- **Switch back to the light template:**

  ```sh
  cp themes/light.css styles.css
  ```

Refresh your browser (hard refresh if cached) to view the change.
