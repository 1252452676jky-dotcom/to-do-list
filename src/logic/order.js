/* ==========================================================
   logic/order.js — drag order, shared by tasks and saved texts.
   Each item has an `order` number: smaller = higher in its list.
   ========================================================== */

// A number smaller than every existing order → item sorts first.
export function topOrder(items) {
  return items.reduce((min, item) => Math.min(min, item.order), 0) - 1;
}

// Give every item a unique order 0, 1, 2… following `compare`.
// Run on load, so no two items ever share an order number.
export function renumber(items, compare) {
  [...items].sort(compare).forEach((item, index) => { item.order = index; });
}

// Apply a drag result when some items may be HIDDEN (search or
// project filter). Think of seats in a theatre: the visible items
// swap among the seats they already hold; hidden items keep theirs.
// ids = the visible items in their new on-screen order.
// groupOf = which group an item belongs to (e.g. its priority);
// items only trade seats inside their own group.
export function reorderVisible(items, ids, groupOf) {
  const groups = new Map();
  ids.forEach(id => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    const key = groupOf(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  groups.forEach(group => {
    const seats = group.map(item => item.order).sort((a, b) => a - b);
    group.forEach((item, index) => { item.order = seats[index]; });
  });
}
