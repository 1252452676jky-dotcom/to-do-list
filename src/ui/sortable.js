/* ==========================================================
   ui/sortable.js — drag-to-reorder for any <ul>.

   Pointer Events, not the built-in drag-and-drop API, because
   built-in drag-and-drop doesn't work with touch on most phones.

   Contract: each <li> has data-id, data-group and a
   <button class="drag-handle">. Items move only among siblings
   with the same data-group. When a move ends we call
   onReorder(ids) with the new on-screen order.

   Keyboard: focus a handle, press ↑ / ↓.
   ========================================================== */

export function makeSortable(listElement, onReorder) {
  let dragged = null;                         // the <li> being dragged

  const currentIds = () => [...listElement.children].map(li => li.dataset.id);
  const groupOf = item =>
    [...listElement.children].filter(li => li.dataset.group === item.dataset.group);

  // --- Pointer (mouse / touch / pen) ---
  listElement.addEventListener('pointerdown', event => {
    const handle = event.target.closest('.drag-handle');
    if (!handle || event.button !== 0) return;  // primary button / finger only

    dragged = handle.closest('li');
    dragged.classList.add('is-dragging');
    document.body.classList.add('is-sorting');

    // Listen on document so we keep getting events even if the
    // pointer leaves the list.
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onEnd);
    document.addEventListener('pointercancel', onEnd);
  });

  function onMove(event) {
    if (!dragged) return;
    const others = groupOf(dragged).filter(li => li !== dragged);
    if (others.length === 0) return;

    // First sibling whose middle is below the pointer: go before it.
    const next = others.find(li => {
      const box = li.getBoundingClientRect();
      return event.clientY < box.top + box.height / 2;
    });

    if (next) {
      if (dragged.nextElementSibling !== next) next.before(dragged);
    } else {
      const last = others[others.length - 1];
      if (last.nextElementSibling !== dragged) last.after(dragged);
    }
  }

  function onEnd() {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onEnd);
    document.removeEventListener('pointercancel', onEnd);
    document.body.classList.remove('is-sorting');
    if (!dragged) return;
    dragged.classList.remove('is-dragging');
    dragged = null;
    onReorder(currentIds());
  }

  // --- Keyboard ---
  listElement.addEventListener('keydown', event => {
    const handle = event.target.closest('.drag-handle');
    if (!handle || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();                   // don't scroll the page

    const item = handle.closest('li');
    const group = groupOf(item);
    const step = event.key === 'ArrowUp' ? -1 : 1;
    const target = group[group.indexOf(item) + step];
    if (!target) return;                      // already at the edge of its group

    if (step === -1) target.before(item); else target.after(item);

    const id = item.dataset.id;
    onReorder(currentIds());                  // the app re-renders (new elements)
    listElement.querySelector('li[data-id="' + CSS.escape(id) + '"] .drag-handle')?.focus();
  });
}
