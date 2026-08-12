# Adding resources

This is a static website: add files directly to this folder, then add one record to the `resources` list in `../../site-data.js`.

```js
{
  type: "PDF",
  title: "Title of the research note",
  description: "One-sentence description of the material.",
  file: "assets/resources/research-note-title.pdf"
}
```

Use `type: "PPTX"` for a PowerPoint presentation and give files lowercase, hyphen-separated names. For each publication, place the paper PDF in `assets/publications/` and set its `pdf` property in `site-data.js`, for example:

```js
pdf: "assets/publications/paper-title.pdf"
```
