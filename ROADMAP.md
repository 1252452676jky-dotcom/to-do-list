# Roadmap

Long-term plan for growing this tracker into a personal work hub while
covering The Odin Project's Foundations and Full Stack JavaScript projects.

Current state and next action: `LEARNING.md`. Rules: `AGENTS.md`.

## How to use this file

- This is a **proposal, not a commitment**. Before starting a stage, discuss
  scope again (see `AGENTS.md`: later features require discussion).
- **Do each official Odin project separately first**, quickly and as specified.
  Then bring the skill into this app. Odin's projects teach starting from a
  blank folder and get community feedback; this app teaches maintaining
  real code over months. I want both.
- **Two tracks:**
  - *Reference* — AI-generated, on `main`. May run ahead. Never counts as my skill.
  - *Mine* — built by me on `learning`.
- A stage is **done on my track** only when I built it, can explain it, and
  tested it with evidence.
- The repo is public: synthetic data only, no secrets, no backup files.

## Status

| Stage | Theme | Odin projects covered | Reference (`main`) | Mine (`learning`) |
|---|---|---|---|---|
| 0 | Foundations panel | Recipes, Landing Page, Rock Paper Scissors, Etch-a-Sketch, Calculator | v0.1 done | In progress (M1 static CSS) |
| 1 | Restructure | Library, Tic Tac Toe, Restaurant Page, Todo List | v0.2 written 2026-11-25 | Not started |
| 2 | Daily-use features | Sign-up Form, Admin Dashboard, Weather App, Homepage | Not started | Not started |
| 3 | Report generator + React | CV Application, Memory Card, Shopping Cart | Not started | Not started |
| 4 | Tests and useful CS | Testing Practice, Battleship, Recursion, Linked Lists, HashMap, BST, Knights Travails | Not started | Not started |
| 5 | Server and sync | SQL Zoo, Basic Informational Site, Mini Message Board, Inventory, Members Only, File Uploader, Blog API | Not started | Not started |
| 6 | Sharing | Where's Waldo, Messaging App, Odin-Book | Not started | Not started |

## Stage 0 — Foundations panel

- **Goal:** my own version of the original app: add, complete, delete, and
  save tasks in the browser.
- **Steps:** static HTML/CSS panel (M1) → JavaScript behavior → localStorage.
- **Skills:** HTML, CSS box model, Flexbox, DOM, events, arrays of objects,
  state → save → render.
- **Done when:** my version matches the v0.1 prototype's behavior without copying it.

## Stage 1 — Restructure

- **Features:** ES modules, classes, Vite build, projects (Inbox default),
  task editing, checklists, JSON export/import.
- **Skills:** `import`/`export`, classes and `fromJSON`, npm, logic separate from DOM.
- **Decisions made in the reference:** Vite instead of Webpack (simpler);
  no date-fns (our date code is small); backup added because localStorage
  is separate for each origin.
- **Done when:** nothing in `logic/` touches the DOM, and old data survives
  the move (export → import).

## Stage 2 — Daily-use features

- **Features:** "Today" dashboard (CSS Grid), weather widget, settings form
  (default priority, language EN/日本語/中文, theme), polished responsive layout.
- **Skills:** Grid with Flexbox, `fetch`, promises/async, loading and error
  states, Constraint Validation API, media queries.
- **Open decisions:** Visual Crossing (Odin's choice) or Open-Meteo (no key).
  Store a city name, not GPS position.

## Stage 3 — Report generator + React

- **Features:** 日報/週報 generator built from completed tasks; editable live
  preview; saved texts as templates with variables like `{{today}}`.
- **Skills:** React components, state, effects, Context, React Router,
  Vitest + React Testing Library.
- **Open decisions:** full React rewrite or gradual migration; whether React
  is worth it for this app. Decide when the stage starts.

## Stage 4 — Tests and useful CS

- **Features:** unit tests for dates, search, ordering, and backup parsing;
  task dependencies ("blocked by") with a topological sort; undo for deletes.
- **Skills:** test-driven development, mocking, graphs/BFS, stacks.
- **Note:** linked lists, hash maps, and trees are done as separate Odin
  exercises. JavaScript's built-in `Map` and arrays already cover them in a real app.

## Stage 5 — Server and sync

- **Features:** Express + PostgreSQL + Prisma; login with sessions; sync
  between PC and phone; task attachments; REST API with JWT for quick-add.
- **Skills:** SQL, MVC, authentication, password hashing, file uploads, API security.
- **Risks:** check company rules before storing any work data on a server.
  Prefer local PostgreSQL (Docker) first. Secrets go in `.env`, never committed.
  Free hosting plans change; check them when I get here.

## Stage 6 — Sharing

- **Features:** shared saved-text library for a team; screenshot annotator
  (click to comment, like Where's Waldo); small team activity feed.
- **Skills:** relational data between users, permissions, full-stack integration.

## Not covered by the stages

- Odin's **Getting Hired** course: portfolio README, deployed demo, job search.
  Revisit after Stage 5.

## Change log

- 2026-11-25: Roadmap created. Stage 1 reference written on `main` (AI-generated, untested by me).
