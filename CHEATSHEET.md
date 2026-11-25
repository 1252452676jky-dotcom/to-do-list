# Learning cheat sheet

This is a reference, not a checklist of mastered skills. See `LEARNING.md` for what I have actually practiced and what still needs review.

## Web and development basics

- **Internet:** the network infrastructure connecting devices.
- **Web:** a service built on the internet; browsers retrieve and display web resources.
- **Client:** software or a device requesting a resource, such as a browser.
- **Server:** software or a computer providing resources or responding to requests.
- **DNS:** helps resolve domain names to IP addresses.
- **Browser:** displays web pages. A search engine helps find them.
- A local HTML file can be opened directly without first hosting it on a server.

### Roles of the languages

- **HTML:** structures content and gives it meaning.
- **CSS:** controls presentation, including color, typography, and layout.
- **JavaScript:** adds custom behavior and application logic.
- HTML controls have some native behavior even without JavaScript.

## HTML foundations

### Tags, elements, and attributes

- `<p>` is an opening tag; `</p>` is a closing tag.
- `<p>Hello</p>` is a complete paragraph element.
- Elements can be nested: an element inside another is its descendant.
- An **attribute** adds information to an opening tag, such as `class="description"` or `lang="en"`.
- A **void element**, such as `<input>`, `<img>`, `<meta>`, or `<link>`, has no closing tag.
- Browsers may recover from some missing tags, but correct, clear markup is easier to understand and maintain.

### Document structure

- `<!DOCTYPE html>` tells the browser to use modern HTML rendering.
- `<html lang="en">` contains the document and identifies its language.
- `<head>` contains metadata, such as character encoding and the page title.
- `<meta charset="UTF-8">` declares the text encoding.
- The viewport meta tag helps pages size appropriately on mobile screens.
- `<title>` supplies the document title, commonly shown in the browser tab.
- `<body>` contains the visible page content.
- `index.html` is commonly used as a website's main entry file.

### Meaningful content

- `<h1>` is a top-level heading; `<h2>` introduces a section beneath it.
- `<p>` is a paragraph.
- `<ul>` is an unordered list; `<ol>` is an ordered list.
- `<li>` is an item inside a list.
- `<div>` is a generic container. Prefer a meaningful element when one fits.
- `<strong>` indicates strong importance; `<em>` indicates emphasis.
- HTML comments use `<!-- comment -->`.

### Forms and accessibility

- `<form>` groups controls and can submit; Enter can trigger submission.
- `<input type="text">` creates a text field.
- `<input type="checkbox">` creates a native checkbox.
- `<button type="submit">` is a submit button.
- `<label for="task-title">` connects to an input with `id="task-title"`. Clicking the label focuses or activates its control.
- IDs should be unique in a document. The label is a separate element from the input, even though `for` and `id` associate them.
- A placeholder is not a replacement for a label.
- Native controls work with keyboard interaction, but final focus appearance and accessible names still need testing.
- A static form does not automatically create tasks or save them. Without custom handling, submission may navigate or reload the page.

### Links, images, and paths

- `<a href="...">Text</a>` creates a link.
- `href` identifies a destination; `target="_blank"` opens a new browsing context. `rel="noopener noreferrer"` can be used with such links.
- `<img src="..." alt="...">` embeds an image. `alt` should communicate the image's purpose; decorative images can use empty alt text when appropriate.
- `./images/logo.png` is relative to the current file's folder.
- `../images/logo.png` goes up one folder, then into `images`.
- HTML `width` and `height` attributes provide image dimensions and help the browser reserve space.
- **SVG:** vector graphics, useful for scalable logos and icons.
- **JPG/JPEG:** commonly used for photographs.
- **PNG:** useful for images needing lossless compression or transparency.
- **GIF:** supports simple animation and a limited color palette.
- The image-format exercise question from the prior chat still needs review.

## CSS: Intro to CSS reference

Source:
https://www.theodinproject.com/lessons/foundations-intro-to-css

### CSS rules

`p { color: navy; }` means:
- `p`: selector, matching paragraph elements.
- `color`: property.
- `navy`: value.
- `color: navy;`: declaration.
- Braces contain the declarations belonging to the rule.

Comments use `/* comment */`.

### Ways to add CSS

1. **External:** put rules in a `.css` file and link it from the HTML head:
   `<link rel="stylesheet" href="styles.css">`.
   The path must point to the actual file.
2. **Internal:** put rules inside `<style>` in the document's `<head>`.
3. **Inline:** put declarations in an element's `style` attribute.
   Inline styles can become repetitive and harder to maintain.

The learning project currently uses external CSS. The prototype uses internal CSS. Either organization can work; decide deliberately before changing it.

### Selectors

- `*` — every element.
- `p` — every paragraph element.
- `.description` — elements with class `description`.
- `#task-title` — the element with ID `task-title`.
- `#task-title, button` — the input AND all buttons, as separate selections.
- `p.description` — one element that is a paragraph AND has that class.
- `.description.highlight` — one element with BOTH classes.
- `.description#intro` — one element with that class AND that ID.
- `ul label` — labels anywhere inside a `ul`; the space means descendant.
- `ul > li` — `li` elements that are immediate children of a `ul`.
- `div p` — paragraphs anywhere inside a `div`, including inside nested elements.
- `div > p` — paragraphs that are direct children of a `div`.
- `p .description` — a descendant with that class inside a paragraph, not the paragraph itself.

A single element can have multiple space-separated classes:
`class="description highlight"`. Use one `class` attribute per element.

Class and ID selector names are case-sensitive in normal HTML/CSS usage. Avoid starting them with digits for simple unescaped selectors; CSS escaping exists but is beyond this starting reference.

**Combinator distinction:**

- A comma groups separate selectors: `h1, p` selects all headings and paragraphs.
- No space chains conditions on the same element: `p.description` selects paragraphs with the `description` class.
- A space selects descendants: `ul li` selects `li` elements anywhere inside a `ul`.
- `>` selects direct children only: `ul > li`.

### Common properties

- `color`: text color.
- `background-color`: element background.
- Colors can use names, hexadecimal values such as `#2f55d4`, RGB, or HSL. Some forms support alpha transparency.
- `font-family`: preferred fonts followed by fallbacks, for example `system-ui, sans-serif`.
- `font-size`: text size, for example `16px`.
- `font-weight`: text weight, for example `bold` or `700`.
- `font-style`: style such as `italic`.
- `text-align`: horizontal text alignment, such as `center`.
- `width` and `height`: dimensions. For an image, setting one dimension and the other to `auto` can preserve its aspect ratio.
- `border`: shorthand for border width, style, and color. Example: `border: 1px solid #e2e8f0;`.
- `border-radius`: rounds an element's corners. It can be used even without a visible border.
- `background-color`: fills the element's background, including its content and padding area.

### Box Model

The CSS Box Model describes the space occupied by an element:

1. **Content:** the actual text, image, or other content.
2. **Padding:** space between the content and border.
3. **Border:** the outline surrounding the padding and content.
4. **Margin:** space outside the border, separating the element from other elements.

Example:

```css
.description {
    margin: 24px;
    padding: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
}
```

- `margin: 24px` adds 24px outside the element on all four sides.
- `padding: 16px` adds 16px inside the border on all four sides.
- `border` creates the outline.
- `border-radius` rounds the corners.

Shorthand examples:

```css
padding: 16px;
margin: 24px;
```

These apply the same value to all four sides.

Directional properties are also available:

```css
padding-bottom: 16px;
margin-left: 24px;
```

Padding and margin are not interchangeable. Padding is internal spacing; margin is external spacing.

### Display and layout

The `display` property controls how an element participates in layout.

- **`block`:** normally starts on a new line and occupies the available width. Examples include `<div>`, `<p>`, and headings.
- **`inline`:** flows within surrounding text. Examples include `<span>`, `<a>`, and `<strong>`. Width and height do not work on inline elements in the same way as block elements.
- **`flex`:** creates a Flexbox container that arranges its direct children.

Changing an element's `display` value changes its layout behavior. For example, changing an `li` from its default `list-item` behavior to `flex` removes its normal list marker in the current browser behavior. `list-style: none` is the explicit way to remove list markers.

### Flexbox

Flexbox is a CSS layout system for arranging and aligning an element's direct children.

Example HTML:

```html
<div class="task">
    <input type="checkbox">
    <label>Prepare monthly report</label>
    <span>Pending</span>
</div>
```

Example CSS:

```css
.task {
    display: flex;
    align-items: center;
    gap: 12px;
}
```

The `.task` element becomes a **flex container**. Its direct children become **flex items**.

Important properties:

- `display: flex` — enables Flexbox.
- `flex-direction` — controls the main direction.
  - `row` is the default and arranges items horizontally.
  - `column` arranges items vertically.
- `justify-content` — distributes or aligns items along the main axis.
  - `flex-start`, `center`, `flex-end`, and `space-between` are common values.
- `align-items` — aligns items along the cross axis.
  - `center` vertically centers items when the main direction is a row.
- `gap` — controls spacing between flex items, not the space outside the container.
- `flex-wrap` — controls whether items can move onto additional rows when they cannot fit.
  - `nowrap` is the default.
  - `wrap` allows wrapping.

The main axis depends on `flex-direction`. With `row`, the main axis is horizontal and the cross axis is vertical. With `column`, these directions switch.

`justify-content: space-between` distributes available space between flex items. If `gap` is also set, the final distance between items can be greater than the gap value because Flexbox distributes additional free space.

Flexbox can be used at multiple levels of an HTML structure. For example:

```css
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
```

- The `ul` controls the vertical arrangement and spacing of its task rows.
- Each `li` controls the horizontal arrangement of its checkbox and label.
- Flexbox controls the direct children of the element on which it is applied, not every descendant automatically.

### Lists and spacing

- `list-style: none` removes the default list markers.
- Browsers give lists default spacing and indentation.
- `padding-left: 0` removes the left padding that commonly creates list indentation.
- `gap` on a flex container can create consistent spacing between its direct children.

### Inheritance and early box-model preview

- Some properties, such as font and color, can be inherited from a parent.
- `inherit` explicitly requests the parent's computed value for a property.
- A rule applying directly to a label can give it a different color from its parent list item.
- Browsers supply default styles. Cascade, specificity, and the complete box model need their own later walkthroughs.

### Odin exercises

Odin lists exercises for CSS methods, class/ID selectors, grouping, chaining, and the descendant combinator. We may use a brief review or selected exercises when useful, but completing them has not been established.

https://github.com/TheOdinProject/css-exercises/tree/main/foundations/intro-to-css

## Git and debugging

- **Git** records project history locally; **GitHub** hosts remote repositories.
- Editor save ≠ Git commit ≠ push.
- A commit records a snapshot of staged changes; push sends commits to a remote.
- `git add .` can stage multiple changes under the current directory, including files not intended for a commit. Review the staged diff.
- `learning` is the intended learning branch; check before working.
- For unexpected output: confirm files are saved, refresh, inspect paths and filenames, then use browser tools and evidence rather than guessing.
- Later, learn Chrome DevTools to inspect elements and applied CSS.

## Preview: how the reference app on `main` is organized

Reference only — not yet learned. Read it when I reach Odin's JavaScript course.

- **Module:** one file that shares code with `export` and uses others' code with `import`.
- **Layers:** `models/` (what things are) → `logic/` (rules + storage, no DOM) → `ui/` (screen).
  Arrows point one way, so logic can be tested without a web page.
- **Class:** a blueprint for objects with data and methods.

```js
class Task {
  constructor(title) { this.title = title; this.done = false; }
  toggleDone() { this.done = !this.done; }
}
const t = new Task('Write report');
t.toggleDone();
```

- **JSON can't store methods:** after `JSON.parse`, objects are plain. A
  `static fromJSON(raw)` method rebuilds real class instances.
- **npm:** downloads tools listed in `package.json` into `node_modules/` (never committed).
- **Vite:** a dev server (`npm run dev`) and bundler (`npm run build`).
- **localStorage scope:** each origin (scheme + host + port) has separate storage.

## Parking lot

Not yet independently learned: JavaScript state, DOM creation and events, rendering, `.find()`, `.filter()`, localStorage, JSON, and `preventDefault()`.

CSS topics still needing deeper review include cascade, specificity, inheritance, browser defaults, and responsive layout.

Add explanations as those topics are actually introduced.
