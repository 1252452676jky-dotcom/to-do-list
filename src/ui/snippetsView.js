/* ==========================================================
   ui/snippetsView.js — the Saved texts tab.
   ========================================================== */

import { compareSnippets } from '../logic/snippetLibrary.js';
import { byId, el, makeButton, createDragHandle, focusIn, fillList, showError, hideError } from './dom.js';
import { makeSortable } from './sortable.js';

// Modern Clipboard API first (needs https, localhost, or usually file://).
// Falls back to the older execCommand method.
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const helper = el('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';                 // don't scroll the page
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    helper.remove();
    return ok;
  }
}

export function createSnippetsView(library, app) {
  const fold         = byId('snippet-fold');
  const formTitle    = byId('snippet-form-title');
  const form         = byId('snippet-form');
  const labelInput   = byId('snippet-label');
  const textInput    = byId('snippet-text');
  const formError    = byId('snippet-error');
  const submitButton = byId('snippet-submit');
  const cancelButton = byId('snippet-cancel');
  const list         = byId('snippets-list');
  const empty        = byId('snippets-empty');
  const copyStatus   = byId('copy-status');

  let editingId = null;

  // --- Render ----------------------------------------------------
  function render(matcher) {
    const visible = library.snippets
      .filter(s => matcher.test(s.label, s.text))
      .sort(compareSnippets);                        // filter made a copy, so sorting is safe
    fillList(list, empty, visible.map(createItem), matcher.active);
    return visible.length;
  }

  function createItem(snippet) {
    const name = snippet.name;                       // getter from the Snippet class

    const item = el('li', 'task snippet'
      + (snippet.pinned ? ' is-pinned' : '')
      + (snippet.id === editingId ? ' is-editing' : ''));
    item.dataset.id = snippet.id;
    item.dataset.group = snippet.pinned ? 'pinned' : 'other';

    const body = el('div', 'task-body');
    if (snippet.label !== '') body.append(el('p', 'snippet-label', snippet.label));
    body.append(el('p', 'snippet-text', snippet.text));

    const actions = el('div', 'snippet-actions');

    const copyButton = makeButton('Copy', 'btn-small btn-copy', 'Copy: ' + name);
    copyButton.addEventListener('click', () => copy(snippet, copyButton));

    const pinButton = makeButton(snippet.pinned ? 'Unpin' : 'Pin', 'btn-small pin-btn',
      (snippet.pinned ? 'Unpin: ' : 'Pin: ') + name);
    pinButton.addEventListener('click', () => {
      library.togglePin(snippet.id);
      app.render();
      focusIn(list, snippet.id, '.pin-btn');
    });

    const editButton = makeButton('Edit', 'btn-small edit-btn', 'Edit: ' + name);
    editButton.addEventListener('click', () => startEdit(snippet.id));

    actions.append(copyButton, pinButton, editButton);
    body.append(actions);

    const deleteButton = makeButton('×', 'icon-btn delete-btn', 'Delete saved text: ' + name);
    deleteButton.addEventListener('click', () => remove(snippet.id));

    item.append(createDragHandle(name), body, deleteButton);
    return item;
  }

  // --- Actions -----------------------------------------------------
  async function copy(snippet, button) {
    const ok = await copyToClipboard(snippet.text);
    button.focus();                                  // the fallback moves focus; restore it
    button.textContent = ok ? 'Copied!' : 'Copy failed';
    button.classList.toggle('is-copied', ok);
    copyStatus.textContent = ok
      ? 'Copied: ' + snippet.name
      : 'Could not copy. Open Edit and copy the text manually.';

    // No re-render here on purpose: it would wipe the "Copied!" feedback.
    setTimeout(() => {
      button.textContent = 'Copy';
      button.classList.remove('is-copied');
      copyStatus.textContent = '';
    }, 1500);
  }

  function remove(id) {
    const snippet = library.get(id);
    if (!snippet || !confirm('Delete "' + snippet.name + '"?')) return;
    if (id === editingId) resetForm();
    library.remove(id);
    app.render();
  }

  // --- Form (Add and Edit) -------------------------------------------
  function resetForm() {
    editingId = null;
    form.reset();
    formTitle.textContent = 'Add a text';
    submitButton.textContent = 'Save text';
    cancelButton.hidden = true;
    hideError(formError);
  }

  function startEdit(id) {
    const snippet = library.get(id);
    if (!snippet) return;
    editingId = id;
    labelInput.value = snippet.label;
    textInput.value = snippet.text;
    formTitle.textContent = 'Edit text';
    submitButton.textContent = 'Save changes';
    cancelButton.hidden = false;
    hideError(formError);
    fold.open = true;                                // make sure the form is visible
    app.render();
    textInput.focus();
  }

  function cancelEdit() {
    const id = editingId;
    resetForm();
    app.render();
    if (id) focusIn(list, id, '.edit-btn');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = textInput.value.trim();
    if (text === '') {
      showError(formError, 'Enter the text you want to save.');
      textInput.focus();
      return;
    }

    const fields = { label: labelInput.value.trim(), text };
    const editedId = editingId;
    resetForm();

    if (editedId) {
      library.update(editedId, fields);
      app.render();
      focusIn(list, editedId, '.edit-btn');
    } else {
      library.add(fields);
      app.clearSearch();                             // renders
      labelInput.focus();
    }
  });

  cancelButton.addEventListener('click', cancelEdit);
  form.addEventListener('keydown', event => {
    if (event.key === 'Escape' && editingId) cancelEdit();
  });
  textInput.addEventListener('input', () => hideError(formError));

  makeSortable(list, ids => {
    library.reorder(ids);
    app.render();
  });

  return { render };
}
