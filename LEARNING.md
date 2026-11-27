# Learning Progress

## Goal and approach

Independently build a polished, accessible, maintainable work-task tracker, using the AI-generated reference application on `main` as the behavioral and architectural target.

Use The Odin Project Foundations and Full Stack JavaScript curricula as learning roadmaps.

- Practice and implement concepts that naturally apply to the Work Task Tracker.
- Explain important concepts that do not naturally apply, using concise examples.
- Separate Odin projects are optional when they provide meaningful additional learning.
- Do not skip important curriculum knowledge simply because it is not immediately applicable.
- Prioritize understanding, independent implementation, debugging, and verification over feature count.
- Do not treat AI-generated reference implementations as evidence of independent programming ability.

Teaching and permission rules: `AGENTS.md`.

Concept reference: `CHEATSHEET.md`.

Long-term roadmap: `ROADMAP.md`.

## Learning status definitions

- **Applied:** Practiced and used in the actual learning application.
- **Experimented:** Tested through a temporary change or focused exercise.
- **Explained:** Covered through explanations or examples, without independent implementation.
- **Deferred:** Not yet covered or scheduled for later study.

These statuses describe learning evidence, not complete mastery.

## Current milestone

**Stage 0 — Foundations**

### M1: Static HTML/CSS task panel

Learning objectives completed. Final documentation and Git checkpoint pending.

- [x] Create a valid HTML document with appropriate metadata.
- [x] Add headings and introductory text.
- [x] Add a labeled task-title input and submit button.
- [x] Add three example tasks with native checkboxes and associated labels.
- [x] Confirm label clicks activate associated controls.
- [x] Link an external stylesheet.
- [x] Practice basic CSS selectors and declarations.
- [x] Apply Box Model properties.
- [x] Create a centered application container using `max-width` and automatic margins.
- [x] Apply `box-sizing: border-box`.
- [x] Use nested Flexbox containers for task rows and form controls.
- [x] Apply flexible input sizing using `flex-grow`, `flex-shrink`, and `min-width`.
- [x] Style inputs and buttons.
- [x] Apply hover, active, and visible-focus states.
- [x] Test keyboard navigation.
- [x] Practice specificity and inheritance.
- [x] Practice temporary CSS experiments and commenting out declarations.
- [x] Inspect elements, CSS declarations, computed values, and the Box Model using Chrome DevTools.
- [x] Review the latest complete HTML and CSS supplied by the learner.
- [x] Briefly review relevant Odin concepts not applied in the application.
- [ ] Confirm the final stylesheet and remove temporary experiment rules.
- [ ] Review and save updated learning documentation.
- [ ] Commit and push the milestone to `learning`.

### M2: JavaScript fundamentals and task behavior

Not started.

- [ ] Introduce JavaScript and the browser console.
- [ ] Connect an external JavaScript file.
- [ ] Learn variables, constants, and data types.
- [ ] Learn operators and expressions.
- [ ] Learn comparisons, logical operators, and conditionals.
- [ ] Learn functions and scope.
- [ ] Learn strings, arrays, objects, and loops.
- [ ] Learn DOM selection and manipulation.
- [ ] Learn browser events and event listeners.
- [ ] Handle form submission.
- [ ] Create tasks dynamically.
- [ ] Represent tasks using JavaScript data.
- [ ] Implement task completion and deletion.
- [ ] Render the interface from application state.
- [ ] Practice debugging and input validation.

The precise order and scope may be adjusted to follow the curriculum and the learner's demonstrated understanding.

### M3: Browser persistence

Not started.

- [ ] Learn JSON serialization and parsing.
- [ ] Learn `localStorage`.
- [ ] Save and restore task state.
- [ ] Understand the state → save → render pattern.
- [ ] Handle missing or invalid stored data.
- [ ] Test persistence after refresh and browser restart.

## Current project state

### Learning application

Branch: `learning`

Application files:

- `index.html`
- `styles.css`

Documentation:

- `AGENTS.md`
- `CHEATSHEET.md`
- `LEARNING.md`
- `ROADMAP.md`

The current application contains:

- A semantic `<main class="app">` container.
- A heading and description.
- A task-entry form with an associated label.
- A `.form-controls` container grouping the input and submit button.
- Three example tasks represented by native checkboxes and labels.
- A centered application layout with a maximum width of 700px.
- Global border-box sizing.
- Nested Flexbox layouts for the form and task list.
- A flexible task input and a non-shrinking Add Task button.
- Styled button hover and active states.
- Visible keyboard focus indicators.
- CSS organized into base, layout, form, interaction, task-list, and accessibility sections.

The latest proposed stylesheet also removes the browser's default body margin and uses `font: inherit` for consistent form typography.

The application is still static. Native HTML controls work, but custom task creation, deletion, rendering, and persistence have not yet been implemented.

### Latest reported Git status

    ## learning...origin/learning
     M styles.css

Only `styles.css` was reported as modified at the final checkpoint before updating the Markdown files.

The latest local files have not been independently inspected through filesystem access. Their state is based on the learner's pasted code, reported browser experiments, and Git output.

## Demonstrated skills

### HTML — applied

- Document boilerplate, doctype, language, metadata, title, body, and nesting.
- Headings, paragraphs, unordered lists, and list items.
- Semantic `<main>` container.
- Generic `<div>` containers.
- Forms, text inputs, submit buttons, and checkboxes.
- Associated labels using matching `for` and `id` attributes.
- External stylesheet linking.
- Class and ID attributes.
- Readable indentation and document organization.

### HTML — experimented or explained

- Anchors and image elements.
- Relative file paths.
- Image formats and alternative text.
- Ordered lists.
- Text emphasis using `<strong>` and `<em>`.
- Generic inline containers using `<span>`.
- Semantic regions including `<header>`, `<section>`, `<nav>`, and `<footer>`.

Earlier link and image exercises were practiced, but complete exercise feedback is not available in the current record.

### CSS — selectors and styling

Applied:

- Universal, type, class, ID, grouped, chained, descendant, and child selectors.
- Named and hexadecimal colors.
- Background colors.
- Font families and line height.
- Borders and rounded corners.
- CSS comments.
- Organized stylesheet sections.

Explained:

- Attribute selectors such as `label[for="task-title"]`.
- Internal and inline CSS.
- The difference between CSS classes and IDs.

Further practice with more complex selector combinations will be useful as the project grows.

### CSS — Box Model and responsive sizing

Applied:

- Margin, padding, border, and border-radius.
- Directional spacing properties.
- Margin and padding shorthand.
- `max-width` and `margin: 0 auto`.
- `box-sizing: border-box`.
- `min-width: 0` for flexible form controls.
- Removal of default list indentation and markers.

Demonstrated understanding:

- Observed that the dashboard shrinks while remaining horizontally centered when the browser becomes narrower.
- Identified `max-width` as an upper size limit rather than a fixed width.
- Distinguished padding inside an element from margin outside it.
- Correctly calculated an element's total width under both `content-box` and `border-box`.
- For a 700px width constraint, 100px padding on each side, and 2px borders, correctly calculated 904px with content-box and 700px with border-box.
- Correctly explained why the application's content width is 652px when its outer width is 700px and horizontal padding is 24px on each side.

### CSS — Flexbox

Applied:

- `display: flex`
- `flex-direction: row`
- `flex-direction: column`
- `align-items: center`
- `gap`
- `flex-grow: 1`
- `flex-shrink: 0`
- Nested Flexbox containers.

Demonstrated understanding:

- Flexbox arranges a container's direct children.
- The task list arranges rows vertically, while each task row arranges its checkbox and label horizontally.
- The form arranges its label and controls vertically.
- The form-controls container arranges its input and button horizontally.
- Items with equal flex-grow factors share positive free space equally, although final item widths may differ.
- The task input can shrink while the Add Task button preserves its size.
- Preserving button size helps maintain readability and usability.

Explained but not independently applied:

- `flex-basis`
- Three-value `flex` shorthand
- Main and cross axes
- `justify-content`
- `flex-wrap`
- Additional alignment values.

### CSS — specificity, cascade, and inheritance

Experimented and demonstrated:

- A class-plus-type selector overrides a type selector regardless of source order when other cascade factors are equal.
- An ID selector has higher specificity than class and type selectors.
- When competing declarations have equal specificity and other cascade factors are equal, the later declaration wins.
- Used DevTools to identify a crossed-out declaration and disable a winning declaration.
- Observed the resulting change in computed background color.
- Tested font inheritance by temporarily applying a monospace font to the body and enabling or disabling `font-family: inherit`.

Explained:

- Specificity comparison using ID, class/attribute/pseudo-class, and type/pseudo-element categories.
- Naturally inherited and non-inherited properties.
- The `inherit` keyword.
- Browser default styles.
- `!important` affects cascade precedence rather than increasing specificity.
- `font` shorthand.

### CSS — interactive states and accessibility

Applied and tested:

- `:hover`
- `:active`
- `:focus-visible`
- `outline`
- `outline-offset`
- `cursor: pointer`

Demonstrated understanding:

- Hover styling applies only when the relevant state is active.
- An outline does not occupy layout space like a border.
- Visible focus indicators support keyboard navigation.
- A standalone `:focus-visible` rule can apply to multiple kinds of focusable elements, rather than only buttons.

Keyboard navigation using Tab and Shift+Tab was practiced.

This does not constitute a full accessibility audit. Screen-reader testing and advanced accessibility techniques remain for later milestones.

### CSS — additional Odin concepts explained

- Normal document flow.
- Block, inline, and inline-block display behavior.
- The distinction between `div` and `span`.
- Additional Flexbox alignment values.
- The purpose and risks of `!important`.

These concepts are included in the cheat sheet even though they have not all been independently implemented.

## Debugging skills

### Chrome DevTools — practiced

- Open DevTools using Inspect.
- Select an element in the Elements panel.
- Locate matching CSS rules in Styles.
- Temporarily edit CSS property values.
- Observe that ordinary live CSS changes disappear after refreshing.
- Identify overridden declarations through crossed-out styles.
- Temporarily disable declarations using checkboxes.
- Inspect final property values in Computed.
- Understand the dimensions displayed in the Box Model diagram.

Demonstrated understanding:

- Ordinary DevTools edits affect the browser's live page, not the original saved stylesheet.
- Specificity conflicts can be investigated without modifying every selector.
- Computed values provide evidence of the final applied styles.
- Padding is included within the specified width under border-box sizing.

### General debugging techniques

- Confirm files are saved and paths are correct.
- Refresh the browser after source changes.
- Temporarily exaggerate property values to make subtle differences visible.
- Comment out declarations to isolate their effects.
- Change one variable at a time.
- Resize the browser to investigate layout behavior.
- Verify keyboard interaction instead of assuming accessibility.

## Development workflow

- Uses VS Code, Chrome, Git, and GitHub.
- Works across home and work computers.
- Local files and remote repository files may differ.
- Check the current branch and working tree before making changes.
- Review staged changes before committing.
- Keep AI-generated reference code separate from independently written learning code.
- Do not commit or push without reviewing the intended changes.

## Topics to reinforce

- More complex CSS selector combinations.
- Complete CSS cascade behavior beyond basic specificity.
- Advanced responsive design and narrow-screen edge cases.
- DevTools proficiency through repeated practical use.
- Earlier image-format and path exercises where feedback is incomplete.
- Independent recall of syntax without relying on provided examples.

## Deferred topics

These are not necessarily unrelated to the application. Many will be applied during later milestones.

- CSS Grid.
- Media queries.
- CSS custom properties.
- Relative units such as `rem` and `em`.
- Pseudo-elements.
- Transitions and animations.
- More advanced semantic HTML and accessibility.
- JavaScript fundamentals.
- DOM manipulation and events.
- Application state and rendering.
- JSON and browser persistence.
- ES modules and separation of concerns.
- Classes, methods, getters, and object reconstruction.
- npm and build tools.
- Asynchronous JavaScript and APIs.
- Automated testing.
- React.
- Databases, servers, and authentication.

## Reference application

`main` contains the AI-generated Stage 1 reference application, v0.2.

Its features and architecture include:

- Vanilla JavaScript with Vite.
- ES modules.
- Separate model, logic, and UI files.
- Tasks, priorities, due dates, notes, and checklists.
- Projects and Inbox.
- Task editing.
- Saved-text library.
- Global search with Unicode normalization.
- Pointer and keyboard-based reordering.
- JSON backup and restore.
- Browser persistence.

The reference demonstrates the intended destination of Stage 1. It does not establish that the learner understands these implementations yet.

Build toward it incrementally. Do not merge the reference into `learning` or copy large implementations as a substitute for learning.

## Safety and privacy

- The repository is public.
- Use synthetic task examples only.
- Never commit actual workplace records, credentials, secrets, or exported backups.
- Never connect the learning project to production data.
- Treat `main` as read-only unless changes are explicitly approved.
- Check repository and local state before making changes.

## Next action

1. Confirm that temporary CSS experiment rules have been removed.
2. Save the updated `LEARNING.md`, `CHEATSHEET.md`, and `ROADMAP.md`.
3. Check Git status.
4. Review and stage the intended files.
5. Inspect the staged diff.
6. Commit and push the M1 checkpoint to `learning`.
7. Begin M2 with JavaScript introduction, variables, constants, data types, and the browser console.

## Checkpoint log

- Initial checkpoint: Created a static HTML task panel and tested native controls.
- Early CSS checkpoint: Linked an external stylesheet and practiced selectors and basic styling.
- 2026-11-24: Practiced the Box Model and nested Flexbox task-list layouts.
- 2026-11-25: Approved the AI-generated Stage 1 reference application on `main`. No independent skill recorded from the reference implementation.
- 2026-11-26 to 2026-11-27: Completed centered layout, box-sizing experiments, flexible form controls, interactive CSS states, specificity, inheritance, and CSS organization.
- 2026-11-27: Completed introductory Chrome DevTools exercises and reviewed unapplied Odin concepts. M1 learning objectives completed; documentation and Git checkpoint pending.
