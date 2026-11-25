# Learning progress

## Goal and approach

Independently build a polished, accessible work-task tracker, using the working prototype as a behavioral and visual reference. A text-snippet library may come later.

Current approach: build useful parts of the real product while learning the relevant concepts. Use Odin Foundations as a supplementary roadmap:
- Concepts that will be applied to the real project are practiced and implemented.
- Concepts that are not relevant to the project are explained with examples, without requiring unrelated exercises.
- Distinguish concepts explained from concepts independently practiced and applied.

Teaching and permission rules: see `AGENTS.md`.
Reference notes: see `CHEATSHEET.md`.
Long-term stage plan: see `ROADMAP.md`.

## Current milestone

**M1: static task panel**, followed later by JavaScript behavior and browser persistence.

- [x] Wrote an HTML document with headings and description.
- [x] Added a labeled task-title input and Add button.
- [x] Added three example tasks with native checkboxes and labels.
- [x] Confirmed task-label clicks toggle checkboxes.
- [x] Confirmed keyboard focus was visible with browser defaults.
- [x] Observed that checkbox changes don't survive refresh.
- [x] Linked an external stylesheet and added initial practice styling.
- [x] Applied Box Model properties to the description panel.
- [x] Applied Flexbox to arrange task rows and their contents.
- [x] Removed list markers and default left indentation.
- [x] Added vertical spacing between task rows.
- [ ] Develop the polished overall layout and intentional focus treatment.
- [ ] Review the finished static milestone and commit it.
- [ ] Later: add task actions, rendering, persistence, and status feedback.

Existing browser focus indicators are a starting point, not a substitute for testing the final design.

## Current project state

The learner's latest reported local CSS on the `learning` branch:

```css
p.description {
    color: #64748b;
    margin: 24px;
    padding: 16px;
    border-radius: 8px;
    border: 1px solid #000000;
    background-color: white;
}

body {
    background-color: #f4f6f9;
    color: #1e293b;
}

#task-title, button {
    font-family: inherit;
}

ul {
    display: flex;
    flex-direction: column;
    gap: 8px;
    list-style: none;
    padding-left: 0;
}

ul > li {
    background-color: white;
    padding: 12px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 12px;
}
```

The learner reported that:
- Removing the `ul` left padding moved the task rows to the left.
- Applying Flexbox to `ul` with `flex-direction: column` and `gap: 8px` spread the rows vertically and aligned their spacing.
- Applying a white background, padding, and rounded corners to each `li` made the rows more spacious. The visual contrast was subtle because the page background is already light gray.

The description panel still has a black border (`#000000`). A softer border was suggested as an optional design improvement, not an agreed change.

The CSS above is based on code pasted by the learner during the session. The complete local HTML file was not re-inspected at this checkpoint.

## Demonstrated and practiced

### HTML

- Document structure, doctype, language, metadata, title, body, and nesting.
- Headings, paragraphs, unordered lists, list items, forms, text inputs, buttons, checkbox inputs, and associated labels.
- Separate practice with anchors, images, and relative paths. Full exercise feedback was not available during handoff.

### CSS: previously practiced

- Linked an external stylesheet and fixed a filename mismatch.
- Wrote declarations with named colors, RGB colors, fonts, and padding.
- Practiced universal, type, class, ID, grouped, chained, and descendant selectors.
- Confirmed a class selector applied italic styling.
- Practiced chaining a type and class; attempted chaining two classes.
- Tested `font-family` using a temporary monospace value.

### CSS: latest checkpoint

**Box Model — practiced and applied**
- Used `margin` to create space outside the description panel.
- Used `padding` to create space inside the panel.
- Used `border` to create an outline.
- Used `border-radius` to round corners.
- Distinguished `border` from `border-radius`.
- Observed the difference between internal and external spacing.
- Used `padding-left: 0` to remove the list's default left indentation.

**Selectors — practiced and reviewed**
- Used `ul > li` to target direct list children.
- Learned the distinction between a descendant selector (`ul li`) and a child selector (`ul > li`).
- Correctly identified that `div p` selects both a direct paragraph child and a paragraph nested inside another element.
- Still benefit from further practice with selector combinations and specificity.

**Flexbox — practiced and applied**
- Used `display: flex` on each `li` to arrange its checkbox and label horizontally.
- Used `align-items: center` to align the contents vertically.
- Used `gap: 12px` for spacing between the checkbox and label.
- Used `display: flex` on the parent `ul`.
- Used `flex-direction: column` to keep task rows vertically stacked.
- Used `gap: 8px` on `ul` to create space between task rows.
- Understood that Flexbox controls the direct children of its container.
- Applied Flexbox at two levels: `ul` controls task-row arrangement; each `li` controls its own contents.

**Explained and checked through examples, but not independently applied**
- `justify-content`, including `space-between`.
- `flex-wrap`, including the difference between `nowrap` and `wrap`.
- `flex-direction: row` as the default direction.
- The main axis and cross axis.

### Workflow

- Uses Windows, Chrome, VS Code, and Git.
- Familiar with committing, pushing, and pulling; wants more confidence with terminal navigation and choosing commands.
- Confirmed the work PC's local branch was `learning` and its working tree was clean before this session's CSS changes.
- Confirmed the local branch was tracking `origin/learning` at the beginning of this checkpoint.
- Works on a home PC and work laptop using different GitHub accounts.

## To review or clarify

- Difference between grouping with a comma, chaining without a space, and descendant/child combinators.
- Difference between selecting a checkbox by ID and styling its associated label; when properties inherit.
- Cascade, specificity, browser defaults, and Chrome DevTools inspection.
- SVG/JPG/PNG exercise feedback: original question was not available.
- Whether Odin's Recipes project or earlier optional exercises were completed.
- Full Intro to CSS properties, internal/inline CSS, and Odin's exercises were not all independently demonstrated. See `CHEATSHEET.md` for reference only.

## Later learning, not yet demonstrated independently

- CSS width, max-width, centering with automatic margins, and responsive layout.
- `:focus-visible` and intentional keyboard focus styling.
- JavaScript state, objects and arrays, DOM creation and events.
- `preventDefault()`, `.find()`, `.filter()`, and rendering the UI from state.
- `localStorage`, `JSON.parse()` and `JSON.stringify()`.
- The prototype's state → save → render pattern and its limitations.
- Why clear and rebuild a list versus update only the changed element.
- Local storage lifetime versus a database.
- Semantic regions, accessible status updates, and final focus styling.
- ES modules (`import`/`export`) and splitting code by responsibility.
- Classes, methods, getters, and restoring class instances from JSON.
- npm, `package.json`, and a build tool (Vite; Odin teaches Webpack).
- Projects, editing, and checklists in a todo app (Odin Todo List requirements).

## Reference and safety

- Read-only reference app on `main` (Stage 1, AI-generated): Vite + ES modules
  under `src/`. Use it as a behavioral reference, not code to copy.
- Learning work: `learning` branch; verify before editing.
- Larger behavioral reference: RPG-SuperAPP, Quest Board section. Inspect the relevant source before making claims or using it as an exercise.
- Never connect this learning project to production data.
- The repository is public: use synthetic task examples and no secrets.

## Next action

1. Review and approve the documentation updates for this checkpoint.
2. Stage the intended application and documentation changes.
3. Inspect the staged diff before committing.
4. Commit and push to `learning` after reviewing the staged files.
5. Continue the static panel layout: introduce `width`, `max-width`, and `margin: auto` to create a centered dashboard.
6. Improve spacing and hierarchy, then add and test intentional keyboard focus styling.

## Checkpoint log

- Initial HTML panel and native-control behavior built and tested.
- External CSS linked; practiced selectors and basic styling.
- 2026-11-24: Practiced the Box Model and applied margin
- 2026-11-25: Approved an AI-generated Stage 1 reference on `main` (Vite, modules, classes, projects, checklists, backup). No independent skill recorded from it.
