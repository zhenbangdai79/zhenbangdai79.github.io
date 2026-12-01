# Research figures

Store research figures (`.svg`, `.png`, `.jpg`, or `.webp`) in `assets/images/research/` (or `assets/images/` for general site visuals) and update the matching `figure` entry in `../../data/research.js`:

```js
figure: {
  src: "assets/images/research/my-figure.webp",
  alt: "What the figure shows",
  caption: "Short context for the figure."
}
```

Keep image filenames lowercase and hyphen-separated. Use meaningful `alt` text; if an image is purely decorative, use `alt: ""`.
