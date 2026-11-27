# Work Task Tracker — Learning Roadmap

Long-term plan for developing the Work Task Tracker into a personal work-management hub while learning programming through The Odin Project Foundations and Full Stack JavaScript curricula.

Current progress: `LEARNING.md`.

Concept reference: `CHEATSHEET.md`.

Teaching and permission rules: `AGENTS.md`.

## 1. Learning approach

### Product-first curriculum

Use The Odin Project as a curriculum roadmap, rather than requiring every official assignment to be completed independently before advancing.

- Practice concepts directly in the Work Task Tracker when they have a meaningful application.
- Explain important concepts that do not naturally fit the project.
- Include unapplied but explained concepts in `CHEATSHEET.md`.
- Complete separate exercises or Odin projects when they provide meaningful additional learning.
- Do not force unrelated features into the application simply to demonstrate a curriculum topic.
- Do not skip important knowledge simply because it is not immediately applicable.
- Distinguish curriculum requirements from project-specific engineering recommendations.

The goal is to learn programming independently, not merely reproduce a working reference application.

### Two development tracks

**Reference track — `main`**

- Contains AI-generated reference implementations.
- May advance ahead of the learning application.
- Defines the intended product behavior and architectural direction.
- Does not count as evidence of independent programming ability.

**Learning track — `learning`**

- Built incrementally by the learner.
- Follows the relevant programming curriculum.
- Prioritizes understanding, maintainability, and testing.
- Does not automatically merge or copy the reference implementation.

### Completion criteria

A milestone is complete when:

- The learner has implemented or meaningfully practiced the relevant concepts.
- The learner can explain the essential behavior.
- Important functionality has been tested with evidence.
- Remaining uncertainties are documented.
- Learning records have been updated.
- Intended changes have been reviewed and committed.

Stages are proposals rather than permanently fixed requirements. Discuss scope and technology changes before beginning each stage.

## 2. Roadmap overview

| Stage | Theme | Related Odin projects | Reference track | Learning track |
|---|---|---|---|---|
| 0 | Foundations | Recipes, Landing Page, Rock Paper Scissors, Etch-a-Sketch, Calculator | v0.1 completed | M1 learning objectives complete; Git checkpoint pending |
| 1 | Modular task tracker | Library, Tic Tac Toe, Restaurant Page, Todo List | v0.2 implemented | Not started |
| 2 | Daily work dashboard | Sign-up Form, Admin Dashboard, Weather App, Homepage | Not started | Not started |
| 3 | Reports and React | CV Application, Memory Card, Shopping Cart | Not started | Not started |
| 4 | Testing and computer science | Testing Practice, Battleship, Recursion, Linked Lists, HashMap, Binary Search Trees, Knights Travails | Not started | Not started |
| 5 | Server and synchronization | SQL Zoo, Basic Informational Site, Mini Message Board, Inventory Application, Members Only, File Uploader, Blog API | Not started | Not started |
| 6 | Collaboration | Where's Waldo, Messaging App, Odin-Book | Not started | Not started |

Related Odin projects indicate curriculum connections, not completed assignments.

The ordering of later project stages may differ from the precise Odin course order. Introduce foundational knowledge when prerequisites are needed.

---

## 3. Stage 0 — Foundations

### Goal

Independently build a working version of the original task tracker using HTML, CSS, and vanilla JavaScript.

The application should support creating, completing, deleting, and saving tasks in the browser.

### M1: Static HTML/CSS task panel

Learning objectives completed.

Features:

- Semantic HTML structure.
- Application heading and description.
- Labeled task-entry input.
- Add Task button.
- Native task checkboxes.
- Centered responsive layout.
- Styled task rows.
- Flexible form controls.
- Hover and active states.
- Visible keyboard focus.

Skills:

- HTML elements, attributes, nesting, and semantics.
- CSS selectors and declarations.
- Box Model and box-sizing.
- Flexbox.
- Width constraints and automatic margins.
- Growing and shrinking flex items.
- Specificity, cascade, and inheritance.
- Accessibility fundamentals.
- Chrome DevTools.
- CSS organization and debugging.

Other curriculum concepts reviewed:

- Links and images.
- Ordered lists.
- Internal and inline CSS.
- Normal flow.
- Block, inline, and inline-block.
- Generic inline containers.
- Attribute selectors.
- Flex wrapping and additional alignment values.
- Flex-basis and shorthand.
- `!important`.

Remaining administrative work:

- Verify final CSS.
- Update documentation.
- Review, commit, and push the checkpoint.

### M2: JavaScript fundamentals and task behavior

Next milestone.

Curriculum topics:

- Introduction to JavaScript.
- Browser console.
- Variables and constants.
- Data types.
- Numbers and strings.
- Operators and expressions.
- Comparisons and logical operators.
- Conditionals.
- Functions and scope.
- Arrays and objects.
- Loops and array methods.
- DOM manipulation.
- Browser events.
- Debugging.

Application features:

- Handle form submission.
- Create tasks dynamically.
- Store tasks in JavaScript data structures.
- Toggle completion.
- Delete tasks.
- Render tasks from application state.
- Validate input.
- Display appropriate empty states and feedback.

Approach:

Begin with simple expressions and task-related examples. Introduce DOM manipulation and interactive features after the relevant language fundamentals.

Avoid immediately implementing the entire task system.

### M3: Browser persistence

Features:

- Save task data in localStorage.
- Restore tasks after a page refresh.
- Handle absent or invalid stored data.
- Preserve completion status.
- Establish consistent application state and rendering.

Skills:

- JSON.
- Serialization and parsing.
- Browser storage.
- Error handling.
- State → save → render.
- Persistence testing.

### Stage 0 completion criteria

- Tasks can be created, completed, deleted, and restored after refresh.
- The learner understands the core data structures and event flow.
- The interface remains usable with keyboard interaction.
- The learner can investigate basic JavaScript and CSS problems.
- No unnecessary frameworks or dependencies have been introduced.

---

## 4. Stage 1 — Modular task tracker

### Goal

Build toward the v0.2 reference application currently on `main`.

Transform the Stage 0 application into a more maintainable, feature-rich vanilla JavaScript project.

### Reference architecture

    index.html
    package.json
    src/
      main.js
      styles.css
      models/
      logic/
      ui/

The reference separates data definitions, application rules, and user-interface code.

The learning implementation does not need to duplicate every reference line or architectural decision. It should achieve comparable behavior while preserving clear responsibilities.

### Application features

#### Task management

- Create, edit, complete, and delete tasks.
- Add priority levels.
- Add due dates.
- Add notes.
- Add task checklists.
- Display checklist progress.
- Organize tasks by relevant status.

#### Projects

- Default Inbox project.
- Create custom projects.
- Rename and delete projects.
- Filter tasks by project.
- Move tasks from deleted projects to Inbox.
- Preserve valid task-to-project relationships.

#### Saved-text library

- Create reusable text snippets.
- Edit and delete snippets.
- Pin important snippets.
- Copy snippets to the clipboard.
- Keep saved texts separate from task records.
- Reuse appropriate shared application logic.

#### Search

- Search tasks and saved texts.
- Match multiple search terms.
- Support case-insensitive matching.
- Normalize full-width and half-width text where appropriate.
- Display useful search results and feedback.

#### Ordering

- Sort tasks by priority and other relevant rules.
- Support manual reordering.
- Support pointer-based and keyboard-based reordering.
- Preserve the ordering of hidden items when filters are active.

#### Persistence and backups

- Continue storing data locally.
- Export structured JSON backups.
- Import valid backups.
- Handle invalid or unsupported backup files.
- Preserve or migrate earlier application data.
- Avoid silently losing data when storage operations fail.

#### Interface improvements

- Task and saved-text tabs.
- Accessible navigation.
- Project controls.
- Editing forms.
- Task counts.
- Responsive layout.
- Empty states and status feedback.
- Appropriate keyboard interaction.

### Programming skills

- Objects, constructors, factory functions, and classes.
- Methods, getters, and static methods.
- Object reconstruction from stored JSON.
- ES modules using `import` and `export`.
- Separation of concerns.
- Application architecture.
- Array transformations and sorting.
- String normalization.
- Date handling.
- Error handling and validation.
- Clipboard API.
- File reading and JSON export/import.
- DOM rendering and event delegation.
- Pointer events.
- Accessible interaction patterns.
- npm and `package.json`.
- Development servers and build tools.

### Proposed implementation sequence

1. Refactor the working Stage 0 application into clearer responsibilities.
2. Introduce modules and appropriate development tooling.
3. Expand task data and editing behavior.
4. Add projects and task relationships.
5. Add checklists and date-related logic.
6. Introduce the saved-text library.
7. Implement search and filtering.
8. Add sorting and accessible manual reordering.
9. Implement backup, import, and data migration.
10. Review accessibility, architecture, and failure handling.

Adjust the sequence according to curriculum prerequisites and demonstrated understanding.

### Reference technology decisions

- Vite instead of Webpack for the current reference.
- Vanilla JavaScript rather than React.
- No date library for the reference's relatively small date-handling requirements.
- Browser storage rather than a backend.
- JSON backups for portability.
- Separate UI and application logic.

Odin teaches Webpack in parts of its JavaScript course. Explain the relevant bundling concepts even if Vite is chosen for the learning application.

### Reference issues to revisit

- Clarify the intended dependency direction because some model files import utilities from the logic directory.
- Consider a shared utility directory if necessary.
- Handle storage-write failures visibly.
- Strengthen backup validation, including duplicate IDs and malformed records.
- Add automated tests when the learner reaches relevant testing concepts.

These are improvement opportunities identified from source review, not confirmed runtime failures.

### Stage 1 completion criteria

- Comparable core behavior to the v0.2 reference.
- Clear separation between application logic and DOM interaction.
- The learner can explain how data moves through the application.
- Reusable logic is not unnecessarily duplicated.
- Data remains usable across application updates and backup restoration.
- Important interaction and failure cases have been tested.

---

## 5. Stage 2 — Daily-use dashboard

### Goal

Expand the task tracker into a useful personal daily-work dashboard.

### Proposed features

- Today dashboard.
- Today's tasks and upcoming deadlines.
- Weather widget.
- Settings form.
- Default task priority.
- Language settings for English, Japanese, and Chinese.
- Theme preferences.
- Improved mobile layout.

### Skills

- Intermediate and advanced HTML/CSS.
- CSS Grid combined with Flexbox.
- Media queries.
- CSS custom properties.
- Responsive design.
- Form validation.
- Constraint Validation API.
- Asynchronous JavaScript.
- Promises.
- `async` and `await`.
- Fetch API.
- Loading, success, empty, and error states.
- External API integration.

### Open decisions

- Visual Crossing, as used in Odin's Weather App project, or an alternative such as Open-Meteo.
- Whether localization requires a dedicated translation structure.
- Which settings genuinely improve the application.
- Whether additional dashboard features are useful or unnecessary.

Prefer storing a city name for weather functionality rather than unnecessary precise location data.

Introduce asynchronous JavaScript prerequisites earlier when required by Stage 1 features such as clipboard access and file reading.

### Stage 2 completion criteria

- The dashboard adapts to different screen sizes.
- External data is handled gracefully.
- Settings persist appropriately.
- The learner understands asynchronous operations and API failure handling.

---

## 6. Stage 3 — Report generator and React

### Goal

Develop reporting features and learn modern component-based frontend development.

### Proposed features

- Daily work report generator.
- Weekly work report generator.
- Reports derived from completed tasks.
- Editable live report preview.
- Saved-text templates.
- Template variables such as `{{today}}`.
- Reusable report formatting.

### Skills

- React components.
- JSX.
- Props.
- State.
- Events.
- Conditional rendering.
- Rendering lists and keys.
- Effects.
- Component composition.
- Shared state.
- Context.
- Reducers.
- React Router.
- React testing.
- API integration.

### Open decisions

- Full React rewrite or gradual migration.
- Whether React provides sufficient benefits for this application.
- Whether the report generator should initially be built in vanilla JavaScript.
- Which existing logic modules can be reused independently of the UI framework.

Do not introduce React merely because it is popular. Study the problems that components and state management are designed to solve.

### Stage 3 completion criteria

- The learner understands how React differs from direct DOM manipulation.
- Reporting features are implemented using maintainable data transformations.
- Components have understandable responsibilities.
- Important behavior is tested.

---

## 7. Stage 4 — Testing and useful computer science

### Goal

Improve reliability and learn the computer science concepts included in the Full Stack JavaScript curriculum.

Testing should be introduced progressively before this stage whenever useful. This stage provides more systematic coverage.

### Proposed application features

- Automated tests for date handling.
- Tests for search and normalization.
- Tests for ordering.
- Tests for backup parsing.
- Tests for task and project operations.
- Undo for task deletion.
- Task dependency relationships.
- Detection of invalid or circular dependencies.

### Testing skills

- Unit tests.
- Integration tests.
- Test-driven development.
- Assertions.
- Test cases and edge cases.
- Mocking.
- Regression testing.
- Browser behavior testing where appropriate.

### Computer science topics

- Recursion.
- Time and space complexity.
- Big O notation.
- Arrays and linked lists.
- Stacks and queues.
- Hash maps.
- Trees and binary search trees.
- Graphs.
- Breadth-first search.
- Depth-first search.
- Sorting algorithms.
- Searching algorithms.

### Potential practical applications

| Concept | Application |
|---|---|
| Stack | Undo history |
| Hash map | Efficient lookup by task ID |
| Graph | Task dependencies |
| Topological sorting | Ordering dependent tasks |
| Sorting algorithms | Understanding task ordering |
| Complexity analysis | Assessing scalability |

Do not implement custom data structures in production code when built-in JavaScript structures provide a simpler appropriate solution.

Use separate examples or focused exercises for concepts that do not naturally fit the tracker.

Official Odin data-structure projects can be used when hands-on practice would meaningfully improve understanding.

### Stage 4 completion criteria

- The learner can write and interpret automated tests.
- Core business logic has meaningful regression coverage.
- The learner understands fundamental data structures and complexity.
- Selected computer science concepts have practical application examples.

---

## 8. Stage 5 — Server and synchronization

### Goal

Learn full-stack development by introducing a server and database.

### Proposed features

- Persistent server-side task records.
- User accounts.
- Login and logout.
- Synchronization between authorized devices.
- Task attachments.
- REST API.
- Server-side input validation.
- Backup and recovery improvements.

### Proposed technologies

- Node.js.
- Express.
- PostgreSQL.
- Prisma, if appropriate when this stage begins.

Technology choices must be reviewed before implementation.

### Skills

- HTTP requests and responses.
- Client-server architecture.
- Routing.
- Controllers.
- Middleware.
- REST APIs.
- SQL.
- Relational database design.
- Database migrations.
- ORM concepts.
- Authentication.
- Password hashing.
- Sessions.
- Authorization.
- File uploads.
- API security.
- Backend testing.
- Deployment.

### Open decisions

- Local-first synchronization versus an always-online design.
- Session-based authentication versus token-based approaches for specific API clients.
- Conflict handling when multiple devices edit the same task.
- Hosting and operational costs.
- Attachment storage.

Prefer local development and local databases initially. Consider Docker when relevant.

Verify actual hosting prices and service limits when this stage begins.

### Security and privacy

- Never use actual workplace data without appropriate authorization.
- Keep credentials outside committed source code.
- Use environment variables where appropriate.
- Validate data on the server.
- Authenticate users and authorize individual operations.
- Do not assume client-side validation provides security.
- Do not expose private data through public deployments.

### Stage 5 completion criteria

- Authorized users can store and retrieve their own task records.
- The learner understands frontend, backend, and database responsibilities.
- Relevant API and authentication behavior has been tested.
- Deployment and data-handling risks have been reviewed.

---

## 9. Stage 6 — Collaboration

### Goal

Explore multi-user features after establishing reliable single-user functionality.

### Proposed features

- Shared saved-text libraries.
- Shared tasks or projects where useful.
- Team permissions.
- Activity history.
- Screenshot annotation or contextual comments.
- Basic collaborative workflows.

### Skills

- Relationships between users and resources.
- Role-based permissions.
- Multi-user authorization.
- Shared application state.
- Concurrent updates.
- Full-stack integration.
- Collaborative interface design.

### Open decisions

- Whether real-time synchronization is necessary.
- Whether WebSockets provide practical benefits.
- How shared resources are owned and permissioned.
- How changes and deletions affect other users.
- Whether the application should remain primarily personal.

Avoid expanding into a large enterprise project-management system unless the learning benefits and maintenance costs justify it.

### Stage 6 completion criteria

- Shared resources have explicit ownership and permissions.
- Unauthorized users cannot access protected resources.
- Important multi-user scenarios have been tested.
- The learner can explain the overall full-stack architecture.

---

## 10. Portfolio and career preparation

The Odin Project's Getting Hired material is not tied to a single application milestone.

Revisit it when sufficient independent development experience has been demonstrated.

Potential outputs:

- Clear portfolio README.
- Screenshots and demonstration data.
- A deployable application demo.
- Architecture explanation.
- Testing documentation.
- Meaningful Git history.
- Explanation of design decisions and trade-offs.
- Honest distinction between independently developed and AI-assisted work.

The project should demonstrate understanding and engineering ability, not just feature count.

## 11. Documentation policy

### LEARNING.md

Tracks:

- Current milestone.
- Application state.
- Demonstrated skills.
- Experiments and observations.
- Knowledge gaps.
- Next learning action.
- Checkpoint history.

### CHEATSHEET.md

Contains:

- Practiced concepts.
- Concepts explained without implementation.
- Reusable syntax examples.
- Programming terminology.
- Debugging techniques.
- References and later-topic previews.

### ROADMAP.md

Tracks:

- Product direction.
- Curriculum connections.
- Stage scope.
- Reference and learning-track status.
- Open technology decisions.

### AGENTS.md

Contains stable teaching rules, permission boundaries, and repository workflow instructions.

Do not change it without approval.

## 12. Repository and privacy rules

- The repository is public.
- Use synthetic task and snippet examples.
- Never commit workplace information, secrets, credentials, or private backups.
- Verify the current branch before modifying files.
- Check for uncommitted changes.
- Treat `main` as read-only unless changes are explicitly approved.
- Do not merge `main` into `learning` automatically.
- Review staged changes before committing.
- Keep learning records accurate.

## 13. Change log

- 2026-11-25: Initial long-term roadmap created. Stage 1 reference implementation added to `main` with Vite, modules, classes, and expanded task-management functionality.
- 2026-11-26: Confirmed that the v0.2 reference is the intended Stage 1 destination while retaining incremental beginner lessons.
- 2026-11-27: Completed M1 introductory HTML/CSS learning objectives and DevTools exercises. Revised the roadmap to reflect the product-first Odin learning agreement. Expanded the Stage 1 scope to include all major reference features. JavaScript Foundations is the next milestone.
