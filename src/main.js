/* ==========================================================
   main.js — the entry point. Vite starts here.

   Jobs: create the data objects, create the views, connect
   the search box, and define render().

   Folder rule (why the code is split this way):
     models/  what a Task, Project, Snippet IS (classes)
     logic/   what the app DOES with them — no DOM, no buttons
     ui/      what you SEE and click — calls logic, then render()
   Imports only point "down": ui → logic → models. logic never
   imports ui, so it can be tested later without a web page.

   Every action still follows:  change STATE → SAVE → RENDER
   ========================================================== */

import './styles.css';                       // Vite injects the CSS for us

import { TaskBoard } from './logic/taskBoard.js';
import { SnippetLibrary } from './logic/snippetLibrary.js';
import { createMatcher } from './logic/search.js';
import { KEYS } from './logic/storage.js';
import { byId, countText } from './ui/dom.js';
import { setupTabs } from './ui/tabs.js';
import { createTasksView } from './ui/tasksView.js';
import { createSnippetsView } from './ui/snippetsView.js';
import { setupBackup } from './ui/backupView.js';

// 1. DATA ---------------------------------------------------
const board = new TaskBoard();               // tasks + projects
const library = new SnippetLibrary();        // saved texts
board.load();
library.load();

// 2. SEARCH STATE --------------------------------------------
// A matcher answers "does this item match the search box?"
let matcher = createMatcher('');

const searchInput      = byId('search');
const searchStatus     = byId('search-status');
const tasksTabCount    = byId('tasks-tab-count');
const snippetsTabCount = byId('snippets-tab-count');

// 3. VIEWS ---------------------------------------------------
// Views get their data object plus `app`: the only two things
// a view may ask main.js to do. (Function declarations are
// "hoisted", so render/clearSearch can be used before they appear.)
const app = { render, clearSearch };
const tasksView = createTasksView(board, app);
const snippetsView = createSnippetsView(library, app);
setupBackup(board, library, app);
setupTabs(document.querySelector('[role="tablist"]'), KEYS.tab);

// 4. RENDER: redraw everything from the data -----------------
function render() {
  const searching = matcher.active;
  document.body.classList.toggle('is-searching', searching);   // CSS hook

  const taskMatches = tasksView.render(matcher);
  const snippetMatches = snippetsView.render(matcher);

  // Tab badges: totals normally, match counts while searching.
  tasksTabCount.textContent = searching ? taskMatches : board.openCount();
  snippetsTabCount.textContent = searching ? snippetMatches : library.snippets.length;
  tasksTabCount.classList.toggle('is-match', searching);
  snippetsTabCount.classList.toggle('is-match', searching);

  searchStatus.textContent = searching
    ? countText(taskMatches, 'task') + ' and ' + countText(snippetMatches, 'saved text')
      + ' found (all projects).'
    : '';
}

// 5. SEARCH BOX ------------------------------------------------
function setSearch(value) {
  matcher = createMatcher(value);
  render();
}

// Also used after adding an item, so the new item can't "vanish"
// behind a search it doesn't match. Always re-renders.
function clearSearch() {
  searchInput.value = '';
  setSearch('');
}

searchInput.addEventListener('input', () => setSearch(searchInput.value));

searchInput.addEventListener('keydown', event => {
  if (event.key === 'Escape' && searchInput.value !== '') {
    event.preventDefault();
    clearSearch();
  }
});

// 6. START ------------------------------------------------------
// Usually '' — but browsers may restore typed text after back/forward.
setSearch(searchInput.value);
