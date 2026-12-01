# Adding resources

This is a static website: add files directly to this folder (or a subfolder such as `notes/`), then add a record to `window.siteData.resources` in `../../data/resources.js`:

```js
{
  category: "Notes",
  type: "PDF",
  title: "Title of the research note",
  description: "One-sentence description of the material.",
  file: "assets/resources/notes/research-note-title.pdf"
}
```

Supported categories are `"Notes"`, `"Books"`, and `"Software"`. Use `file` for local downloads (e.g., `type: "PDF"` or `type: "PPTX"`) and `url` for external links. Give local files lowercase, hyphen-separated names.
