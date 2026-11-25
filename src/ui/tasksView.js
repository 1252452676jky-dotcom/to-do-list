/* ==========================================================
   ui/tasksView.js — everything in the Tasks tab: project chips,
   the add/edit form, and the three lists.
   It READS the board to draw and CALLS board methods on clicks.
   It never saves tasks itself — that's the board's job.
   ========================================================== */

import { PRIORITY_LABEL } from '../models/Task.js';
import { INBOX_ID, ALL_PROJECTS } from '../models/Project.js';
import { compareTasks } from '../logic/taskBoard.js';
import { describeDue } from '../logic/dates.js';
import { KEYS, readJSON, writeJSON } from '../logic/storage.js';
import { byId, el, makeButton, createDragHandle, focusIn, fillList, showError, hideError } from './dom.js';
import { makeSortable } from './sortable.js';

export function createTasksView(board, app) {
  // --- DOM references -------------------------------------------
  const panel               = byId('panel-tasks');
  const summary             = byId('summary');
  const projectNav          = byId('projects');
  const projectList         = byId('project-list');
  const projectForm         = byId('project-form');
  const projectNameInput    = byId('project-name');
  const projectActions      = byId('project-actions');
  const renameButton        = byId('project-rename');
  const deleteProjectButton = byId('project-delete');

  const form           = byId('task-form');
  const formTitle      = byId('task-form-title');
  const titleInput     = byId('task-title');
  const projectSelect  = byId('task-project');
  const priorityInput  = byId('task-priority');
  const dueInput       = byId('task-due');
  const noteInput      = byId('task-note');
  const checklistInput = byId('task-checklist');
  const formError      = byId('task-error');
  const submitButton   = byId('task-submit');
  const cancelButton   = byId('task-cancel');

  const sections = {
    active: { list: byId('active-list'), empty: byId('active-empty'), count: byId('active-count') },
    low:    { list: byId('low-list'),    empty: byId('low-empty'),    count: byId('low-count') },
    done:   { list: byId('done-list'),   empty: byId('done-empty'),   count: byId('done-count') }
  };
  const folds = [byId('low-fold'), byId('done-fold')];

  // --- View state: only about the screen, so it lives here --------
  let currentProjectId = ALL_PROJECTS;
  let editingTaskId = null;
  let searching = false;
  let wasSearching = false;
  let lastMatcher = null;
  let foldsBeforeSearch = null;

  const savedProject = readJSON(KEYS.project);
  if (savedProject === ALL_PROJECTS || board.getProject(savedProject)) {
    currentProjectId = savedProject;
  }

  // --- Render ------------------------------------------------------
  // Returns how many tasks match the search (or are visible).
  function render(matcher) {
    searching = matcher.active;
    const queryChanged = matcher !== lastMatcher;
    lastMatcher = matcher;

    // The selected project may have been deleted (or replaced by an import).
    if (currentProjectId !== ALL_PROJECTS && !board.getProject(currentProjectId)) {
      currentProjectId = ALL_PROJECTS;
    }

    renderProjectChips();
    renderProjectOptions();

    // Search always looks in every project; otherwise show the chosen one.
    const scope = searching ? board.tasks : board.tasksIn(currentProjectId);
    const visible = scope.filter(task => matcher.test(...task.searchFields()));
    const showProject = searching || currentProjectId === ALL_PROJECTS;

    renderSection('active', visible.filter(t => !t.done && t.priority !== 'low'), showProject);
    renderSection('low',    visible.filter(t => !t.done && t.priority === 'low'), showProject);
    renderSection('done',   visible.filter(t => t.done), showProject);

    updateSummary();
    syncFolds(queryChanged);
    return visible.length;
  }

  function renderSection(name, tasks, showProject) {
    const { list, empty, count } = sections[name];   // "destructuring": pull out 3 fields
    tasks.sort(compareTasks);                        // filter() made a copy, so sorting is safe
    fillList(list, empty, tasks.map(task => createTaskItem(task, showProject)), searching);
    count.textContent = tasks.length;
  }

  function renderProjectChips() {
    projectNav.hidden = searching;
    const isCustom = currentProjectId !== ALL_PROJECTS && currentProjectId !== INBOX_ID;
    projectActions.hidden = searching || !isCustom;

    const entries = [{ id: ALL_PROJECTS, name: 'All' }, ...board.projects];
    projectList.replaceChildren(...entries.map(project => {
      const chip = makeButton(project.name, 'project-chip');
      chip.dataset.projectId = project.id;
      chip.setAttribute('aria-pressed', String(project.id === currentProjectId));
      chip.append(el('span', 'count', String(board.openCount(project.id))));
      chip.addEventListener('click', () => selectProject(project.id));

      const item = el('li');
      item.append(chip);
      return item;
    }));
  }

  // Rebuild the <select> options, keeping the current choice if still valid.
  function renderProjectOptions() {
    const wanted = projectSelect.value;
    projectSelect.replaceChildren(...board.projects.map(p => new Option(p.name, p.id)));
    projectSelect.value = board.getProject(wanted) ? wanted : defaultProjectId();
  }

  function createTaskItem(task, showProject) {
    const item = el('li', 'task priority-' + task.priority
      + (task.done ? ' is-done' : '')
      + (task.id === editingTaskId ? ' is-editing' : ''));
    item.dataset.id = task.id;
    item.dataset.group = task.priority;              // drag only within the same priority

    const checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'task-' + task.id;
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      board.toggleDone(task.id);
      app.render();
    });

    const body = el('div', 'task-body');
    const title = el('label', 'task-title', task.title);  // click title = toggle
    title.htmlFor = checkbox.id;
    body.append(title);
    if (task.note !== '') body.append(el('p', 'task-note', task.note));
    if (task.checklist.length > 0) body.append(createChecklist(task));
    body.append(createMeta(task, showProject));

    const editButton = makeButton('✎', 'icon-btn edit-btn', 'Edit task: ' + task.title);
    editButton.addEventListener('click', () => startEdit(task.id));

    const deleteButton = makeButton('×', 'icon-btn delete-btn', 'Delete task: ' + task.title);
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    item.append(createDragHandle(task.title), checkbox, body, editButton, deleteButton);
    return item;
  }

  function createChecklist(task) {
    const list = el('ul', 'checklist');
    task.checklist.forEach(entry => {
      const row = el('li', 'checklist-item' + (entry.done ? ' is-done' : ''));
      const box = el('input');
      box.type = 'checkbox';
      box.id = 'check-' + task.id + '-' + entry.id;
      box.checked = entry.done;
      box.addEventListener('change', () => {
        board.toggleChecklistItem(task.id, entry.id);
        app.render();
        byId(box.id)?.focus();                       // focus the re-created checkbox
      });
      const label = el('label', null, entry.text);
      label.htmlFor = box.id;
      row.append(box, label);
      list.append(row);
    });
    return list;
  }

  function createMeta(task, showProject) {
    const meta = el('div', 'task-meta');
    meta.append(el('span', 'badge badge-' + task.priority, PRIORITY_LABEL[task.priority]));

    if (showProject) {
      const project = board.getProject(task.projectId);
      meta.append(el('span', 'tag', project ? project.name : 'Inbox'));
    }

    if (task.dueDate !== '') {
      const due = describeDue(task.dueDate);
      // A finished task is no longer urgent, so skip the late/soon color.
      meta.append(el('span', 'due' + (!task.done && due.state ? ' ' + due.state : ''), due.text));
    }

    const progress = task.checklistProgress();
    if (progress.total > 0) {
      meta.append(el('span', 'tag', 'Checklist ' + progress.done + '/' + progress.total));
    }
    return meta;
  }

  // The summary describes the selected project (ignores search).
  function updateSummary() {
    const scope = board.tasksIn(currentProjectId);
    const name = currentProjectId === ALL_PROJECTS
      ? 'All projects'
      : board.getProject(currentProjectId).name;

    if (scope.length === 0) {
      summary.textContent = name + ' · no tasks yet';
      return;
    }
    const open = scope.filter(t => !t.done).length;
    const overdue = scope.filter(t => t.isOverdue()).length;
    let text = name + ' · ' + open + ' open · ' + (scope.length - open) + ' done';
    if (overdue > 0) text += ' · ' + overdue + ' overdue';
    summary.textContent = text;
  }

  // While searching, open closed folds that contain matches (only when
  // the search text changes). When search ends, restore them.
  function syncFolds(queryChanged) {
    if (searching && !wasSearching) foldsBeforeSearch = folds.map(fold => fold.open);

    if (searching && queryChanged) {
      folds.forEach(fold => {
        if (fold.querySelector('.task-list').children.length > 0) fold.open = true;
      });
    } else if (!searching && wasSearching && foldsBeforeSearch) {
      folds.forEach((fold, i) => { fold.open = foldsBeforeSearch[i]; });
      foldsBeforeSearch = null;
    }
    wasSearching = searching;
  }

  // --- Projects ------------------------------------------------------
  function defaultProjectId() {
    return currentProjectId === ALL_PROJECTS ? INBOX_ID : currentProjectId;
  }

  // Change the selected project (state only — caller renders).
  function setProject(id) {
    currentProjectId = id;
    writeJSON(KEYS.project, id);
    if (editingTaskId === null) projectSelect.value = defaultProjectId();
  }

  function selectProject(id) {
    setProject(id);
    app.render();
    projectList.querySelector('[data-project-id="' + CSS.escape(id) + '"]')?.focus();
  }

  projectForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = projectNameInput.value.trim();
    if (name === '') {
      projectNameInput.focus();
      return;
    }
    const project = board.addProject(name);          // returns the existing one if the name is taken
    projectNameInput.value = '';
    setProject(project.id);
    app.render();
    projectNameInput.focus();
  });

  renameButton.addEventListener('click', () => {
    const project = board.getProject(currentProjectId);
    if (!project) return;
    // prompt(): the simplest dialog. Fine for learning; can't be styled.
    const name = prompt('New name for this project:', project.name);
    if (name === null || name.trim() === '') return;  // cancelled or empty
    board.renameProject(project.id, name.trim());
    app.render();
    renameButton.focus();
  });

  deleteProjectButton.addEventListener('click', () => {
    const project = board.getProject(currentProjectId);
    if (!project || !confirm('Delete project "' + project.name + '"? Its tasks move to Inbox.')) return;
    board.deleteProject(project.id);
    setProject(INBOX_ID);
    app.render();
    projectList.querySelector('[data-project-id="' + INBOX_ID + '"]')?.focus();
  });

  // --- Task form (Add and Edit) ----------------------------------------
  function readForm() {
    return {
      title: titleInput.value.trim(),
      note: noteInput.value.trim(),
      priority: priorityInput.value,
      dueDate: dueInput.value,
      projectId: projectSelect.value,
      checklistLines: checklistInput.value
        .split('\n')
        .map(line => line.trim())
        .filter(line => line !== '')
    };
  }

  function resetForm() {
    editingTaskId = null;
    form.reset();                                    // also resets <select> to its first option…
    projectSelect.value = defaultProjectId();        // …so choose the right project again
    formTitle.textContent = 'Add a task';
    submitButton.textContent = 'Add task';
    cancelButton.hidden = true;
    hideError(formError);
  }

  function startEdit(id) {
    const task = board.getTask(id);
    if (!task) return;
    editingTaskId = id;
    titleInput.value = task.title;
    projectSelect.value = task.projectId;
    priorityInput.value = task.priority;
    dueInput.value = task.dueDate;
    noteInput.value = task.note;
    checklistInput.value = task.checklist.map(entry => entry.text).join('\n');
    formTitle.textContent = 'Edit task';
    submitButton.textContent = 'Save changes';
    cancelButton.hidden = false;
    hideError(formError);
    app.render();                                    // highlight the task being edited
    titleInput.focus();                              // focusing also scrolls the form into view
  }

  function cancelEdit() {
    const id = editingTaskId;
    resetForm();
    app.render();
    if (id) focusIn(panel, id, '.edit-btn');
  }

  function deleteTask(id) {
    const task = board.getTask(id);
    if (!task || !confirm('Delete "' + task.title + '"?')) return;
    if (id === editingTaskId) resetForm();
    board.deleteTask(id);
    app.render();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();                          // stop the page from reloading
    const fields = readForm();
    if (fields.title === '') {
      showError(formError, 'Enter a task title first.');
      titleInput.focus();
      return;
    }

    const editedId = editingTaskId;
    resetForm();

    if (editedId) {
      board.updateTask(editedId, fields);
      app.render();
      focusIn(panel, editedId, '.edit-btn');
    } else {
      const task = board.addTask(fields);
      // Viewing another project? Switch to the new task's project so it doesn't "vanish".
      if (currentProjectId !== ALL_PROJECTS && currentProjectId !== task.projectId) {
        setProject(task.projectId);
      }
      app.clearSearch();                             // clears the search and renders
      titleInput.focus();                            // ready for the next task
    }
  });

  cancelButton.addEventListener('click', cancelEdit);

  form.addEventListener('keydown', event => {
    if (event.key === 'Escape' && editingTaskId) cancelEdit();
  });

  titleInput.addEventListener('input', () => hideError(formError));

  // --- Drag to reorder -------------------------------------------------
  // The <ul>s never change, so the listeners are attached only once.
  Object.values(sections).forEach(({ list }) => {
    makeSortable(list, ids => {
      board.reorder(ids);
      app.render();
    });
  });

  return { render };
}
