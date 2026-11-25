/* ==========================================================
   ui/tabs.js — ARIA tabs. Only the selected tab has tabindex 0
   ("roving tabindex"), so Tab jumps from the tab bar into the
   panel; ← → Home End move between tabs.
   ========================================================== */

import { readJSON, writeJSON } from '../logic/storage.js';

export function setupTabs(tabList, storageKey) {
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];

  function select(tab, moveFocus) {
    tabs.forEach(button => {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
    if (moveFocus) tab.focus();
    writeJSON(storageKey, tab.id);            // reopen this tab next visit
  }

  tabs.forEach(tab => tab.addEventListener('click', () => select(tab, false)));

  tabList.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target.closest('[role="tab"]'));
    if (index === -1) return;
    const last = tabs.length - 1;

    let next;
    if (event.key === 'ArrowRight')     next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home')      next = 0;
    else if (event.key === 'End')       next = last;
    else return;

    event.preventDefault();
    select(tabs[next], true);
  });

  const savedId = readJSON(storageKey);
  select(tabs.find(tab => tab.id === savedId) || tabs[0], false);
}
