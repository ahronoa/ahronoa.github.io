# Ahron Ehrman: portfolio

My personal portfolio site: the IT projects I've built, each with a short video, the story behind it and how it works.

Live site: https://ahronoa.github.io (English) and https://ahronoa.github.io/he/ (Hebrew)

## How it's built
- Plain HTML, CSS and JavaScript, with no build step.
- `index.html` is the English page and `he/index.html` is the Hebrew page (right to left). Both load the same three files in `assets/`:
  - `site.css`: the design.
  - `site.js`: builds the project cards and project pages, in the page's language.
  - `projects.js`: the projects' data, one line per project; each project's Hebrew text is in its `he` object.
- Each project lives in `projects/<slug>/`: video, cover image, flow diagram and screenshots.
- Hosted on GitHub Pages from the `main` branch.
