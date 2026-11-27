# Learning Cheat Sheet

A reusable programming reference for the Work Task Tracker learning project.

This document includes concepts that have been applied, experimented with, or explained. It is not a checklist of mastered skills.

See `LEARNING.md` for demonstrated progress and `ROADMAP.md` for future topics.

---

# 1. Web and development fundamentals

## Internet and web

- **Internet:** The network infrastructure connecting devices.
- **Web:** A service built on the internet through which browsers retrieve and display resources.
- **Client:** A device or program requesting resources.
- **Server:** A device or program providing resources or responding to requests.
- **DNS:** Helps resolve domain names to IP addresses.
- **Browser:** Software that retrieves, interprets, and displays web pages.
- **Search engine:** A service that helps find web resources.

A local HTML document can be opened directly in a browser without hosting it on a server.

## Roles of web technologies

| Technology | Responsibility |
|---|---|
| HTML | Structure and semantic meaning |
| CSS | Presentation and layout |
| JavaScript | Behavior and application logic |

Native HTML controls provide some functionality without JavaScript. Custom application behavior generally requires JavaScript.

---

# 2. HTML fundamentals

## Tags, elements, and attributes

    <p class="description">Hello</p>

- `<p>` is the opening tag.
- `</p>` is the closing tag.
- `Hello` is the content.
- `class="description"` is an attribute.
- The complete structure is an HTML element.

A void element does not have a closing tag. Examples include `<input>`, `<img>`, `<meta>`, and `<link>`.

## Document boilerplate

    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Work Tasks</title>
        <link rel="stylesheet" href="styles.css">
      </head>
      <body>
        <!-- Visible page content -->
      </body>
    </html>

- `<!DOCTYPE html>` enables modern HTML rendering.
- `lang` identifies the document language.
- `<head>` contains metadata and resource links.
- `charset` declares character encoding.
- The viewport declaration helps mobile browsers size the page appropriately.
- `<title>` identifies the document in the browser tab.
- `<body>` contains visible page content.
- `index.html` is a conventional website entry filename.

## Parent-child relationships

    <main class="app">
      <h1>Work Tasks</h1>
      <p>Manage your tasks.</p>
    </main>

- `main` is the parent.
- `h1` and `p` are direct children of `main`.
- Elements nested at any depth are descendants.
- Elements sharing the same parent are siblings.

Indentation improves readability but does not determine HTML nesting. Opening and closing tags determine the structure.

## Text elements

| Element | Purpose |
|---|---|
| `<h1>`–`<h6>` | Heading hierarchy |
| `<p>` | Paragraph |
| `<strong>` | Strong importance |
| `<em>` | Emphasis |
| `<span>` | Generic inline container |
| `<div>` | Generic block container |

Use semantic elements when they communicate the purpose of the content.

`strong` and `em` have semantic meaning beyond their usual bold or italic appearance.

## Lists

Unordered list:

    <ul>
      <li>Write report</li>
      <li>Review document</li>
    </ul>

Ordered list:

    <ol>
      <li>Open application</li>
      <li>Enter task</li>
      <li>Save task</li>
    </ol>

- `ul` represents a list without meaningful ordering.
- `ol` represents a list where order matters.
- `li` represents a list item.

## Semantic page regions

| Element | Purpose |
|---|---|
| `<main>` | Primary page content |
| `<header>` | Introductory or heading content |
| `<nav>` | Major navigation links or controls |
| `<section>` | Thematically related content |
| `<article>` | Self-contained content |
| `<footer>` | Supporting or closing information |
| `<div>` | Generic grouping when no semantic element fits |

Current application: `<main class="app">` contains the main task panel.

Future reference application: a generic `.app` wrapper contains a header, main content, and other sections.

Do not introduce extra containers without a meaningful layout or structural purpose.

## Forms

    <form>
      <label for="task-title">Task Title:</label>

      <div class="form-controls">
        <input
          type="text"
          id="task-title"
          name="task-title"
          placeholder="Enter a new task"
        >
        <button type="submit">Add Task</button>
      </div>
    </form>

| Attribute | Purpose |
|---|---|
| `type` | Determines the control's behavior |
| `id` | Uniquely identifies an element |
| `name` | Identifies submitted form data |
| `for` | Associates a label with a control ID |
| `placeholder` | Displays a temporary input hint |

- A label is not the same element as its associated input.
- Clicking a label can focus or activate its control.
- A placeholder is not a replacement for a label.
- A submit button can trigger form submission.
- Pressing Enter in a text field can also submit a form.
- A static HTML form does not automatically create application tasks.
- JavaScript will later handle submission and prevent unwanted page navigation.

## Checkboxes

    <input type="checkbox" id="report">
    <label for="report">Prepare report</label>

The matching `for` and `id` values allow the label to activate the checkbox.

Native checkbox state can change without JavaScript. Application-level persistence is a separate concern.

## Links

    <a href="https://example.com">Example website</a>

- `href` specifies a destination.
- `target="_blank"` opens a new browsing context.
- `rel="noopener noreferrer"` can be used with external links opened in a new context.

## Images

    <img
      src="./images/logo.png"
      alt="Application logo"
      width="200"
      height="200"
    >

- `src` specifies the image location.
- `alt` describes the image's purpose or meaningful content.
- Decorative images can use empty alternative text when appropriate.
- Width and height attributes can help the browser reserve layout space.

### Image formats

| Format | Typical use |
|---|---|
| SVG | Scalable vector graphics, icons, logos |
| JPEG/JPG | Photographs and lossy image compression |
| PNG | Lossless raster images and transparency |
| GIF | Simple animation and limited-color graphics |

## Relative and absolute paths

    ./images/logo.png
    ../images/logo.png
    https://example.com/logo.png

- `./` refers to the current directory.
- `../` moves one directory upward.
- An absolute URL specifies a complete network resource location.

## HTML comments

    <!-- This is an HTML comment -->

Comments are ignored when rendering visible page content but can still be inspected in source code.

Never store secrets in comments.

---

# 3. CSS fundamentals

## Anatomy of a CSS rule

    p {
      color: navy;
    }

- `p`: selector.
- `color`: property.
- `navy`: value.
- `color: navy;`: declaration.
- Braces contain the declaration block.

## Ways to include CSS

### External CSS

    <link rel="stylesheet" href="styles.css">

Styles are stored in a separate file.

This is the approach used by the learning application.

### Internal CSS

    <style>
      p {
        color: navy;
      }
    </style>

Styles are written inside the HTML document.

### Inline CSS

    <p style="color: navy;">Example</p>

Styles are written directly on an element.

Inline styles can make larger applications repetitive and difficult to maintain.

## CSS comments

    /* This is a CSS comment */

Commenting out a declaration:

    button {
      /* background-color: red; */
      color: white;
    }

CSS does not use `//` for ordinary stylesheet comments.

VS Code Windows shortcuts:

- `Ctrl + /`: Toggle line comment.
- `Shift + Alt + A`: Toggle block comment.
- `Shift + Alt + F`: Format document when a suitable formatter is available.

---

# 4. CSS selectors

## Basic selectors

| Selector | Meaning |
|---|---|
| `*` | Every element |
| `p` | Every paragraph |
| `.description` | Elements with class `description` |
| `#task-title` | Element with ID `task-title` |
| `button` | Every button |

Classes can be reused across elements. IDs should uniquely identify elements in a document.

## Grouped selectors

    #task-title,
    button {
      font: inherit;
    }

A comma separates selectors.

This matches the task-title input and all buttons independently.

## Chained selectors

    p.description {
      color: #64748b;
    }

Matches paragraphs that also have the `description` class.

    .task.completed {
      color: gray;
    }

Matches an element that has both classes.

    <li class="task completed">Write report</li>

## Descendant selectors

    .form-controls button {
      cursor: pointer;
    }

Matches buttons anywhere inside an element with class `form-controls`.

The space means descendant.

## Child selectors

    ul > li {
      padding: 12px;
    }

Matches only list items that are immediate children of a `ul`.

The `>` symbol is the child combinator.

## Attribute selectors

    label[for="task-title"] {
      font-weight: 600;
    }

Matches labels whose `for` attribute has the specified value.

Unlike `#task-title`, this selector targets the associated label instead of the input itself.

## Selector comparison

| Selector | Interpretation |
|---|---|
| `p.description` | Paragraph with the class |
| `p .description` | Element with the class somewhere inside a paragraph |
| `.description.highlight` | Element with both classes |
| `.description, .highlight` | Elements with either class |
| `div p` | Paragraphs anywhere inside a div |
| `div > p` | Paragraphs directly inside a div |

Use simple, meaningful selectors. Unnecessarily complicated selectors can make styling difficult to override.

---

# 5. Common CSS properties

## Colors and backgrounds

    body {
      background-color: #f4f6f9;
      color: #1e293b;
    }

- `color`: foreground text color.
- `background-color`: element background color.

CSS supports named colors, hexadecimal values, RGB, HSL, and other color formats.

Examples:

    color: red;
    color: #ff0000;
    color: rgb(255, 0, 0);
    color: hsl(0, 100%, 50%);

## Typography

    body {
      font-family: system-ui, sans-serif;
      line-height: 1.5;
    }

| Property | Purpose |
|---|---|
| `font-family` | Font selection and fallbacks |
| `font-size` | Text size |
| `font-weight` | Text weight |
| `font-style` | Normal or italic appearance |
| `line-height` | Vertical line-box height |
| `text-align` | Horizontal text alignment |

`system-ui` uses the system interface font.

`sans-serif` is a generic fallback font category.

`monospace` uses a font in which characters generally have equal advance widths.

A unitless `line-height: 1.5` sets line height relative to the element's font size.

## Font shorthand

    input,
    button {
      font: inherit;
    }

This requests inherited values for the font properties covered by the shorthand, including font family, size, weight, style, and line height.

It is broader than:

    font-family: inherit;

## Borders and rounded corners

    border: 1px solid #e2e8f0;
    border-radius: 8px;

- `border` combines width, style, and color.
- `border-radius` rounds corners.
- Rounded corners can exist without a visible border.

---

# 6. CSS Box Model

Every ordinary CSS box has four layers.

1. Content: actual text, images, or other content.
2. Padding: internal spacing around content.
3. Border: boundary surrounding content and padding.
4. Margin: external spacing beyond the border.

    .description {
      margin: 24px 0;
      padding: 16px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
    }

Margin and padding serve different purposes.

## Directional properties

    margin-top: 16px;
    margin-bottom: 24px;
    padding-left: 12px;
    padding-right: 12px;

These declarations target individual sides.

## Margin and padding shorthand

| Values | Example | Meaning |
|---|---|---|
| One | `24px` | All four sides |
| Two | `24px 0` | Top/bottom, left/right |
| Three | `10px 20px 30px` | Top, left/right, bottom |
| Four | `10px 20px 30px 40px` | Top, right, bottom, left |

Four-value order follows clockwise direction, starting from the top.

## Box sizing

### content-box

    .app {
      box-sizing: content-box;
      max-width: 700px;
      padding: 24px;
      border: 2px solid red;
    }

When sufficient space is available:

Total border-box width:

    700 + 24 + 24 + 2 + 2 = 752px

The specified maximum content width excludes padding and borders.

### border-box

    .app {
      box-sizing: border-box;
      max-width: 700px;
      padding: 24px;
      border: 2px solid red;
    }

Total border-box width:

    700px

Content width:

    700 - 24 - 24 - 2 - 2 = 648px

The specified maximum width includes padding and borders.

### Global box-sizing reset

    * {
      box-sizing: border-box;
    }

Applied in the learning project.

An expanded reset may include pseudo-elements:

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

Pseudo-elements will be studied later.

### Important distinction

Neither content-box nor border-box includes external margins in the specified width.

---

# 7. Width and responsive layout

## Width properties

| Property | Purpose |
|---|---|
| `width` | Requests an element's width |
| `max-width` | Limits the maximum width |
| `min-width` | Limits the minimum width |

    width: 700px;

Requests a fixed width, subject to other layout constraints.

    max-width: 700px;

Allows the element to be narrower but limits its maximum width.

## Centering a block

    .app {
      max-width: 700px;
      margin: 0 auto;
      padding: 24px;
    }

- `max-width` limits application width.
- `margin: 0 auto` uses zero vertical margins and automatic horizontal margins.
- When there is extra horizontal space, the automatic margins center the block.
- Padding creates breathing room inside the container.

With border-box sizing and no borders:

    Maximum outer width = 700px
    Horizontal padding = 48px
    Content width = 652px

## Browser default spacing

Browsers commonly give the body an 8px margin.

    body {
      margin: 0;
    }

This removes the default body margin so the application can control its own spacing.

## Responsive web design

Responsive design allows an interface to adapt to different viewport sizes.

Basic techniques already applied:

- Maximum widths rather than unnecessarily fixed widths.
- Automatic horizontal margins.
- Flexible form controls.
- Padding within application containers.

Media queries, CSS Grid, and advanced responsive layout are deferred.

---

# 8. Normal flow and display

Normal flow is the browser's default layout behavior before introducing other layout mechanisms such as Flexbox or positioning.

## Block

    display: block;

- Normally starts on a new line.
- Usually occupies available horizontal space when width is automatic.
- Supports width, height, padding, and margins.

Examples: `div`, `p`, headings.

## Inline

    display: inline;

- Flows within surrounding text.
- Ordinary non-replaced inline elements do not accept width and height in the same way as block elements.
- Vertical box spacing behaves differently from block layout.

Examples: `span`, `a`, `strong`.

## Inline-block

    display: inline-block;

- Participates in surrounding inline layout.
- Can have width, height, padding, and borders like a box.
- Useful for small labels, indicators, and controls.

## Flex

    display: flex;

Creates a Flexbox container and arranges its direct children as flex items.

## None

    display: none;

Removes an element from layout and normally from the accessibility tree.

## div and span

Both are generic HTML containers.

- `div` is block-level by default.
- `span` is inline by default.

Future task-priority example:

    <p>
      Prepare report
      <span class="priority">High</span>
    </p>

    .priority {
      color: red;
      font-weight: bold;
    }

This styles only the priority text without introducing a separate paragraph.

---

# 9. Flexbox

Flexbox arranges and aligns a container's direct children.

It does not automatically control every nested descendant.

## Flex container and items

    .form-controls {
      display: flex;
      gap: 12px;
    }

The element with class `form-controls` becomes the flex container.

Its direct input and button children become flex items.

## Flex direction

    flex-direction: row;

Arranges items horizontally under the usual horizontal writing mode.

    flex-direction: column;

Arranges items vertically.

`row` is the default.

## Main and cross axes

| Direction | Main axis | Cross axis |
|---|---|---|
| Row | Horizontal | Vertical |
| Column | Vertical | Horizontal |

The table assumes the normal horizontal writing mode used by the application.

## Main-axis alignment

`justify-content` controls alignment and distribution along the main axis.

| Value | Behavior |
|---|---|
| `flex-start` | Items toward the beginning |
| `flex-end` | Items toward the end |
| `center` | Items centered |
| `space-between` | Extra space between items |
| `space-around` | Space around each item |
| `space-evenly` | Equal gaps between and around items |

## Cross-axis alignment

`align-items` controls alignment along the cross axis.

| Value | Behavior |
|---|---|
| `stretch` | Stretches eligible items |
| `flex-start` | Aligns toward cross-start |
| `flex-end` | Aligns toward cross-end |
| `center` | Centers items |
| `baseline` | Aligns text baselines |

Example:

    ul > li {
      display: flex;
      align-items: center;
      gap: 12px;
    }

The checkbox and label are horizontally arranged and vertically centered.

## Gap

    gap: 12px;

Creates spacing between flex items.

It does not create spacing outside the container.

## Flex wrapping

    flex-wrap: nowrap;

Keeps items on one flex line. This is the default.

    flex-wrap: wrap;

Allows items to wrap onto additional lines when needed.

The concept has been explained but is not yet used in the learning application.

## Nested Flexbox

    form {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-controls {
      display: flex;
      flex-direction: row;
      gap: 12px;
    }

The outer container arranges the label and control group vertically.

The inner container arranges the input and button horizontally.

The same principle is used for the task list:

    ul {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    ul > li {
      display: flex;
      align-items: center;
      gap: 12px;
    }

## Flex item sizing

| Property | Default | Purpose |
|---|---|---|
| `flex-grow` | 0 | Distributes positive free space |
| `flex-shrink` | 1 | Controls shrinking when space is insufficient |
| `flex-basis` | auto | Initial main-axis sizing basis |

### flex-grow

    #task-title {
      flex-grow: 1;
    }

The input can grow to occupy available extra space.

If two items have grow factors of 1, they share positive free space equally.

If two items have grow factors of 1 and 2, their shares of positive free space are proportional to those factors.

This does not mean their final widths have the same ratio.

### flex-shrink

    .form-controls button {
      flex-shrink: 0;
    }

Prevents the button from shrinking through the flex-shrink mechanism.

Other flexible items can adapt to the available space.

Actual shrink distribution also depends on initial sizes and minimum-size constraints.

### min-width

    #task-title {
      min-width: 0;
    }

Allows the input flex item to shrink below its automatic minimum width.

This is useful when an input would otherwise prevent its container from fitting a narrow viewport.

### flex-basis

    flex-basis: 300px;

Sets the initial main-axis sizing basis before free-space distribution.

It is not necessarily the final size.

### Flex shorthand

    flex: 1 1 300px;

Equivalent to:

    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 300px;

Order:

    grow → shrink → basis

A common shorter form is:

    flex: 1;

This is useful for making an item flexible, but its basis differs from simply setting `flex-grow: 1`.

### Current application pattern

    #task-title {
      flex-grow: 1;
      min-width: 0;
    }

    .form-controls button {
      flex-shrink: 0;
    }

The input adapts to the available space while the button retains its size.

Extremely narrow screens may eventually require wrapping or a different layout.

## List styling

    ul {
      list-style: none;
      padding-left: 0;
    }

- `list-style: none` removes default list markers.
- `padding-left: 0` removes the common default indentation.
- Changing a list item's display to flex also changes its normal list-item presentation.

---

# 10. Interactive CSS states

A pseudo-class selects an element based on a state or condition.

## Hover

    .form-controls button:hover {
      background-color: #24439f;
    }

Matches while the pointer is hovering over the button.

Hover should not be the only way to communicate essential information because touch and keyboard users may not have the same interaction.

## Active

    .form-controls button:active {
      background-color: #1a327a;
    }

Matches while an element is being activated, such as while a mouse button is held down.

This does not mean the element is permanently selected.

## Focus and focus-visible

    :focus-visible {
      outline: 2px solid #2f55d4;
      outline-offset: 3px;
    }

- `:focus` matches a focused element.
- `:focus-visible` matches focused elements when the browser determines that a visible focus indicator is appropriate.

Keyboard navigation commonly triggers visible focus indicators.

A standalone `:focus-visible` selector can match many different types of focusable controls.

## Outline

    outline: 2px solid #2f55d4;
    outline-offset: 3px;

- `outline` draws a line around an element.
- `outline-offset` controls the distance from the border edge.
- An outline does not occupy layout space like a border.

Do not remove focus indicators without providing an accessible replacement.

## Cursor

| Value | Typical purpose |
|---|---|
| `default` | Standard arrow |
| `pointer` | Indicates a clickable action |
| `text` | Indicates text selection or editing |
| `not-allowed` | Indicates an unavailable action |
| `grab` | Suggests draggable content |
| `grabbing` | Suggests an active drag |

    cursor: pointer;

Changes the cursor appearance. It does not create application functionality.

---

# 11. Cascade, specificity, and inheritance

## Cascade

The cascade determines which CSS declaration applies when multiple declarations compete.

Factors include:

- Stylesheet origin and importance.
- Cascade layers.
- Selector specificity.
- Source order.

Our beginner exercises focus on ordinary author CSS declarations in the same layer.

## Specificity

Specificity is compared using three categories:

- A: ID selectors.
- B: Classes, attribute selectors, and most pseudo-classes.
- C: Type selectors and pseudo-elements.

| Selector | Specificity |
|---|---|
| `*` | (0, 0, 0) |
| `button` | (0, 0, 1) |
| `ul > li` | (0, 0, 2) |
| `.description` | (0, 1, 0) |
| `p.description` | (0, 1, 1) |
| `.form-controls button` | (0, 1, 1) |
| `.form-controls button:hover` | (0, 2, 1) |
| `label[for="task-title"]` | (0, 1, 1) |
| `#task-title` | (1, 0, 0) |

Compare the categories from left to right, not by adding the numbers together.

Combinators such as spaces and `>` do not add specificity.

### Example 1

    button {
      background-color: red;
    }

    .form-controls button {
      background-color: blue;
    }

The class-plus-type selector wins for matching buttons when other cascade factors are equal.

Reversing these two rules does not change that result.

### Example 2

    #task-title {
      border-color: red;
    }

    .form-controls input {
      border-color: blue;
    }

The ID selector wins when other cascade factors are equal.

### Equal specificity

    button {
      background-color: red;
    }

    button {
      background-color: blue;
    }

The later declaration wins when all higher-priority cascade factors are equal.

## !important

    button {
      background-color: red !important;
    }

`!important` changes declaration precedence in the cascade.

It does not increase selector specificity.

Avoid using it routinely to solve styling conflicts. Investigate the conflicting declarations first.

## Inheritance

Some CSS properties naturally inherit from their parent elements.

| Generally inherited | Not inherited by default |
|---|---|
| `color` | `background-color` |
| `font-family` | `margin` |
| `font-size` | `padding` |
| `font-weight` | `border` |
| `line-height` | `display` |

Example:

    body {
      color: #1e293b;
      font-family: system-ui, sans-serif;
    }

Descendant text generally inherits these properties unless other declarations apply.

## Explicit inheritance

    #task-title,
    button {
      font: inherit;
    }

Form controls may have browser-defined font styles. Explicit inheritance makes their typography consistent with surrounding content.

## Browser default stylesheet

The user agent stylesheet contains styles supplied by the browser.

Common examples include:

- Body margin.
- Heading font sizes and margins.
- List indentation and markers.
- Native button and input appearance.

Inspect browser defaults before assuming that unexpected styling comes from your own code.

---

# 12. Accessibility fundamentals

Accessibility means designing software that can be used by people with different abilities and interaction methods.

Current practices:

- Semantic HTML.
- Logical heading hierarchy.
- Associated input labels.
- Native buttons and checkboxes.
- Visible keyboard focus.
- Readable text and button sizing.

## Keyboard navigation

| Key | Typical behavior |
|---|---|
| Tab | Move to the next sequentially focusable control |
| Shift + Tab | Move to the previous control |
| Enter | Activate appropriate controls or submit a form |
| Space | Activate appropriate buttons or toggle checkboxes |

Behavior depends on the focused control.

## Accessibility testing

- Navigate the interface without a mouse.
- Confirm visible focus indicators.
- Confirm labels activate their associated inputs.
- Confirm text and controls remain readable at different viewport sizes.
- Preserve native semantics when possible.

Current keyboard testing is introductory. It does not replace full contrast, screen-reader, or assistive-technology testing.

Future topics include ARIA patterns, accessible status messages, focus management, and keyboard-based drag reordering.

---

# 13. Chrome DevTools

DevTools allows developers to inspect, experiment with, and debug the browser's live page.

## Opening DevTools

Windows Chrome:

- `F12`: Open DevTools.
- `Ctrl + Shift + I`: Open DevTools.
- `Ctrl + Shift + C`: Activate element inspection.
- Right-click an element and choose Inspect.

## Elements panel

Displays the current DOM tree.

The DOM is the browser's object-based representation of the document.

The live DOM can differ from the original HTML source after browser parsing or JavaScript changes.

## Styles panel

Displays CSS rules matching the selected element.

Useful features:

- Inspect selectors.
- Inspect stylesheet locations.
- Edit property values temporarily.
- Identify crossed-out declarations.
- Enable or disable individual declarations.
- Inspect inherited styles.
- Identify browser default styles.

A crossed-out declaration can indicate that another declaration overrides it. Other inactive or invalid styles can have different indicators.

## Computed panel

Displays final computed property values.

Use this to answer questions such as:

- What background color is actually applied?
- Which font is used?
- How wide is the selected element?
- What padding and margin values apply?

Colors may appear in computed RGB notation even if authored using hexadecimal values.

## Box Model diagram

Displays the selected element's content dimensions, padding, border, and margin.

Hovering over regions can highlight the corresponding areas on the page.

Example for the current application:

    Outer width: 700px
    Left padding: 24px
    Right padding: 24px
    Border: 0px
    Content width: 652px

## Temporary live editing

Ordinary edits in the Styles panel affect the live browser page.

They do not normally modify the original source file.

Refreshing restores saved source styles unless special persistence or workspace features are configured.

## Debugging specificity with DevTools

Example:

    .form-controls button {
      background-color: blue;
    }

    button {
      background-color: red;
    }

Workflow:

1. Inspect the button.
2. Locate both matching rules.
3. Observe that the overridden declaration is crossed out.
4. Temporarily disable the winning declaration.
5. Observe the resulting appearance.
6. Inspect the final value in Computed.
7. Restore the experimental change.

This provides evidence instead of guessing why a style is not applying.

## General debugging techniques

- Verify that the correct file is linked.
- Save source files.
- Refresh the browser.
- Inspect actual applied styles.
- Change one property at a time.
- Temporarily comment out declarations.
- Exaggerate a value when its effect is difficult to observe.
- Compare expected behavior with actual behavior.
- Resize the browser.
- Restore temporary experiment values afterward.

JavaScript Console and Sources debugging will be introduced during M2.

---

# 14. CSS organization and maintainability

Organize the stylesheet from general rules toward more specific components.

Current stylesheet sections:

1. Base styles.
2. Application layout.
3. Form controls.
4. Button states.
5. Task list.
6. Accessibility.

Example:

    /* 1. Base styles */

    * {
      box-sizing: border-box;
    }

    /* 2. Application layout */

    .app {
      max-width: 700px;
      margin: 0 auto;
      padding: 24px;
    }

Consistent indentation, meaningful selectors, and section comments make files easier to maintain.

The order of sections is mainly organizational, but source order can affect the cascade when otherwise equal declarations compete.

Do not split small stylesheets into many files without a practical reason.

As the application grows, prefer appropriately scoped component selectors over broad selectors that accidentally affect unrelated controls.

---

# 15. Git and development workflow

## Basic terminology

- **Git:** Local version-control system.
- **GitHub:** Remote repository hosting service.
- **Repository:** Project files and version history.
- **Branch:** An independent line of development.
- **Working tree:** Current project files.
- **Staging area:** Changes selected for the next commit.
- **Commit:** Recorded snapshot of staged changes.
- **Push:** Send local commits to a remote repository.
- **Pull:** Fetch and integrate remote changes.

Saving an editor file is not the same as committing or pushing.

## Project branches

- `learning`: Independently developed learning application.
- `main`: AI-generated reference application.

Do not automatically merge the reference into the learning branch.

## Useful commands

Check current branch and changes:

    git status -sb

View unstaged changes:

    git diff

View staged changes:

    git diff --staged

Stage specific files:

    git add styles.css LEARNING.md CHEATSHEET.md ROADMAP.md

Create a commit:

    git commit -m "Complete static task panel milestone"

Push the learning branch:

    git push origin learning

Retrieve remote changes:

    git pull

Only pull when the current branch and working-tree situation are understood.

## Reading status output

    ## learning...origin/learning
     M styles.css

- The current branch is `learning`.
- It tracks `origin/learning`.
- ` M styles.css` means the file has unstaged modifications.

Other common short-status indicators:

- `??`: Untracked file.
- `M `: Staged modification.
- `MM`: Staged and additional unstaged modifications.

## Safe checkpoint workflow

1. Check current branch and working tree.
2. Review unstaged changes.
3. Stage only intended files.
4. Review staged changes.
5. Commit with a meaningful message.
6. Push to the intended remote branch.
7. Confirm status afterward.

Avoid indiscriminate staging when unrelated or sensitive files may exist.

Never commit secrets, workplace records, or private backups.

---

# 16. Odin curriculum coverage

The learning project follows The Odin Project as a curriculum roadmap.

Relevant concepts are practiced within the application.

Other important concepts are explained with examples. Separate projects can be completed when they provide useful additional learning.

## Applied or experimented during the static milestone

- HTML document structure.
- Text and lists.
- Forms and associated labels.
- CSS selectors.
- External CSS.
- Box Model.
- Responsive width constraints.
- Flexbox.
- Flex growing and shrinking.
- Specificity and inheritance.
- Interactive pseudo-classes.
- Keyboard focus.
- Chrome DevTools.

## Explained or reviewed without current application implementation

- Internal and inline CSS.
- Ordered lists.
- Normal flow.
- Inline-block.
- Span elements.
- Attribute selectors.
- Additional Flexbox alignment values.
- Flex wrapping.
- Flex-basis.
- Flex shorthand.
- `!important`.

Some concepts have also received earlier separate practice, including links and images.

See `LEARNING.md` for precise evidence.

## Curriculum references

- Foundations: https://www.theodinproject.com/paths/foundations/courses/foundations
- Intro to CSS: https://www.theodinproject.com/lessons/foundations-intro-to-css
- CSS exercises: https://github.com/TheOdinProject/css-exercises

Completion of all official Odin assignments has not been established.

---

# 17. Preview of the Stage 1 reference architecture

Reference only. These JavaScript concepts have not yet been independently learned.

The `main` branch contains an AI-generated reference implementation.

    index.html
    package.json
    src/
      main.js
      styles.css
      models/
      logic/
      ui/

## Separation of concerns

- `models/`: Definitions of application data.
- `logic/`: Application rules, data operations, and storage.
- `ui/`: DOM rendering and interaction.
- `main.js`: Application initialization and coordination.

Keeping application rules independent of the DOM makes them easier to reuse and test.

The intended dependency direction is UI → logic → models. Some reference model files currently import shared utilities from logic; the exact architectural boundaries can be improved later.

## ES modules

Modules allow code to be divided into files and shared using `import` and `export`.

## Classes

A class describes a type of object containing data and behavior.

Preview:

    class Task {
      constructor(title) {
        this.title = title;
        this.done = false;
      }

      toggleDone() {
        this.done = !this.done;
      }
    }

    const task = new Task("Write report");

This will be studied after JavaScript objects, functions, and other fundamentals.

## JSON

JSON is a text format for structured data.

It cannot directly preserve JavaScript methods as executable methods.

Parsed data may need to be reconstructed into class instances.

## npm

A package-management tool used to install and manage JavaScript dependencies.

`package.json` describes project dependencies and scripts.

`node_modules` contains installed dependencies and is normally excluded from Git.

## Vite

A development server and build tool used in the Stage 1 reference.

Common reference commands:

    npm install
    npm run dev
    npm run build

Do not add Vite to the learning branch until the relevant lessons.

## Browser storage

`localStorage` stores string-based data in the browser.

Structured data can be converted to JSON for storage.

Storage is scoped by origin. An application opened through a different address or port may use different storage.

Storage behavior for directly opened `file:` URLs is not reliably standardized across browsers.

Export and import functionality will later help transfer and protect task data.

---

# 18. Deferred learning topics

## Next: JavaScript Foundations

- Browser console.
- Variables and constants.
- Data types.
- Operators and expressions.
- Strings and numbers.
- Comparisons and logical operators.
- Conditionals.
- Functions and scope.
- Arrays and objects.
- Loops and array methods.
- DOM manipulation.
- Events and event listeners.
- Form handling.
- Application state.
- Rendering and debugging.

## Later CSS

- Relative units.
- Custom properties.
- CSS Grid.
- Media queries.
- Pseudo-elements.
- Transitions and animations.
- Advanced responsive layouts.
- More complex component styling.

## Later application development

- JSON and localStorage.
- ES modules.
- Classes and factories.
- npm and build tools.
- Asynchronous JavaScript.
- Fetch and APIs.
- Automated testing.
- React.
- Data structures and algorithms.
- Databases.
- Node.js and Express.
- Authentication and authorization.
- Deployment and collaboration.

Add detailed explanations as these topics are actually introduced.

Do not mistake a preview for independently demonstrated knowledge.
