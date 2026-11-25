# LEARNING.md (main branch: reference app)

`main` holds an AI-generated **reference implementation**. It shows what the
finished product can do. It is NOT proof of my independent skill.
My real progress is tracked in `LEARNING.md` on the `learning` branch.

## Reference versions

- v0.1: single-file prototype → split into HTML/CSS/JS (PR #1)
- v0.2 (Stage 1): Vite + ES modules, classes, projects, task editing,
  checklists, saved texts, drag-to-reorder, tabs, search, JSON backup

## Concepts this reference demonstrates (not yet learned by me)

Mapped to The Odin Project's JavaScript course:

- **Organizing code:** ES modules (`import`/`export`), separating logic from DOM (Todo List)
- **Classes:** constructors, methods, getters, `static fromJSON()` (Library)
- **Tooling:** npm, `package.json`, Vite dev server and build (Restaurant Page; Odin uses Webpack)
- **JSON & storage:** `localStorage`, rebuilding class instances from JSON (Todo List)
- **Async:** `async`/`await` for the clipboard and reading files (preview of the Weather App)
- **Validation of untrusted data:** `fromJSON` cleaning, backup parsing with `try`/`catch`

## Questions to study when I reach these topics

- Why can't JSON store methods, and how does `fromJSON` solve it?
- Why must `logic/` never import from `ui/`?
- What does Vite do that opening `index.html` directly can't?
- How does `reorderVisible` keep hidden items in place?

## Next reference stage (not started)

Stage 2: Today dashboard (CSS Grid), weather widget (fetch API), settings form.
