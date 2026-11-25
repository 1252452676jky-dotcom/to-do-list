/* ==========================================================
   ui/dom.js — small helpers shared by every view.
   ========================================================== */

export const byId = id => document.getElementById(id);

// Create an element. textContent (never innerHTML) shows user text
// as plain text, so typed HTML can't run.
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function makeButton(text, className, ariaLabel) {
  const button = el('button', className, text);
  button.type = 'button';                     // not a form submit button
  if (ariaLabel) button.setAttribute('aria-label', ariaLabel);
  return button;
}

export function createDragHandle(name) {
  const handle = makeButton('⋮⋮', 'drag-handle',
    'Reorder: ' + name + '. Use the up and down arrow keys.');
  handle.title = 'Drag to reorder (or focus and press ↑ / ↓)';
  return handle;
}

// Re-rendering replaces elements and drops keyboard focus. This puts
// focus back on a button inside the item with that id.
// CSS.escape makes any id safe inside a selector. `?.` = "only if found".
export function focusIn(container, id, selector) {
  container.querySelector('li[data-id="' + CSS.escape(id) + '"] ' + selector)?.focus();
}

// Fill a <ul> and show/hide its "empty" message. The original message
// is remembered once (data-text) so "No matches." can swap in and out.
export function fillList(listElement, emptyElement, nodes, searching) {
  listElement.replaceChildren(...nodes);
  if (emptyElement.dataset.text === undefined) {
    emptyElement.dataset.text = emptyElement.textContent;
  }
  emptyElement.textContent = searching ? 'No matches.' : emptyElement.dataset.text;
  emptyElement.hidden = nodes.length > 0;
}

export function showError(element, message) {
  element.textContent = message;
  element.hidden = false;
}

export function hideError(element) {
  element.hidden = true;
}

// "1 task", "3 tasks"
export function countText(n, word) {
  return n + ' ' + word + (n === 1 ? '' : 's');
}
