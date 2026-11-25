# Work Tasks

A browser-based work task tracker with projects, checklists, drag-to-reorder,
search, and a library of reusable saved texts.

> **Status:** reference implementation (Stage 1), written with AI assistance.
> My own step-by-step version is being built on the `learning` branch.
> Roadmap: [ROADMAP.md on the learning branch](https://github.com/1252452676jky-dotcom/to-do-list/blob/learning/ROADMAP.md)

## Features

- Tasks with priority, due date, note, and checklist; add, edit, complete, delete
- Projects (Inbox is the default); filter by project
- Saved texts: copy with one click, pin, edit, delete
- Drag to reorder (mouse, touch, keyboard ↑/↓)
- One search box for tasks and saved texts (full-width/half-width tolerant)
- Export/import a JSON backup

## Run it

Requires Node.js 20.19+ or 22.12+.

```bash
npm install      # first time only
npm run dev      # open the printed http://localhost:5173 address
npm run build    # production files go to dist/
```

## Project structure

```
index.html            page structure (entry point)
src/main.js           wires everything together; render()
src/models/           what a Task / Project / Snippet is (classes)
src/logic/            rules and storage — no DOM
src/ui/               what you see and click
```

Imports only point downward: `ui → logic → models`.

## Data and privacy

Data is stored in this browser's `localStorage` only, separately for each
address (`localhost:5173` and a file:// page do not share data). Nothing is
sent anywhere. Use **Export backup** regularly. This repo is public: never
commit backup files or real work data.
