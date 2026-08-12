# Repository Guidelines

## Project Structure & Module Organization

This repository is currently an empty project scaffold. Keep the root limited to project configuration and top-level documentation. As the site is implemented, use a predictable layout:

- `src/` for application or site source code.
- `public/` for files served unchanged, such as icons and static images.
- `assets/` for source media, styles, and design resources that are processed by the build.
- `tests/` for automated tests, mirroring paths in `src/` where practical.
- `docs/` for contributor-facing design notes or deployment instructions.

Do not commit generated build output unless the deployment workflow specifically requires it.

## Build, Test, and Development Commands

No package manager, build system, or test runner is configured yet. Before adding commands, document the canonical workflow in the project `README.md` and add matching scripts to the selected tool's configuration (for example, `package.json`). A typical JavaScript workflow would expose:

```sh
npm run dev     # start local development server
npm run build   # create production output
npm test        # run automated tests
npm run lint    # check formatting and static analysis
```

Use the repository-defined commands once they exist; do not rely on globally installed tools for repeatable checks.

## Coding Style & Naming Conventions

Follow the formatter and linter configured for the chosen stack. Use two spaces for JSON, YAML, CSS, and Markdown indentation unless the formatter overrides it. Prefer descriptive, lowercase, hyphen-separated filenames such as `research-highlights.md`; name components and classes according to the language ecosystem's standard conventions. Keep source files focused and avoid unrelated formatting changes in feature commits.

## Testing Guidelines

Add tests alongside each feature or bug fix once a test framework is selected. Use behavior-focused test names, for example, `shows a fallback message when the profile is unavailable`. Run the full test and lint commands before requesting review. Document any coverage threshold when the test tooling is introduced.

## Commit & Pull Request Guidelines

There is no Git history yet, so no established commit convention exists. Use short, imperative summaries such as `Add group member profile layout` or `Fix mobile navigation spacing`. Keep commits single-purpose. Pull requests should explain the change, link relevant issues, list validation performed, and include screenshots for visible site changes. Flag configuration, dependency, or deployment changes clearly for reviewers.
