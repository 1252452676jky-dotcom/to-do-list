/* ==========================================================
   logic/taskBoard.js — the tasks and projects, and every rule
   for changing them. No DOM here: the board doesn't know there
   is a web page. Each change method SAVES; the UI then renders.
   ========================================================== */

import { Task, PRIORITY_RANK } from '../models/Task.js';
import { Project, INBOX_ID, ALL_PROJECTS } from '../models/Project.js';
import { KEYS, readArray, writeJSON } from './storage.js';
import { topOrder, renumber, reorderVisible } from './order.js';

// For Array.sort(): negative = a first, positive = b first.
// Priority (high first) → your dragged order → newest first.
export function compareTasks(a, b) {
  if (a.priority !== b.priority) {
    return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
  }
  if (a.order !== b.order) return a.order - b.order;
  return b.createdAt - a.createdAt;
}

// The very first version sorted by due date. Used once to give old
// tasks (no `order` yet) the order they used to have.
function legacyCompare(a, b) {
  if (a.priority !== b.priority) {
    return PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
  }
  if (a.dueDate !== b.dueDate) {
    if (a.dueDate === '') return 1;
    if (b.dueDate === '') return -1;
    return a.dueDate < b.dueDate ? -1 : 1;          // ISO dates sort as text
  }
  return b.createdAt - a.createdAt;
}

export class TaskBoard {
  constructor() {
    this.tasks = [];
    this.projects = [];
  }

  // --- Loading and saving -----------------------------------
  load() {
    this.setData(readArray(KEYS.tasks), readArray(KEYS.projects));
  }

  // Shared by load() and backup import. Cleans untrusted data.
  setData(rawTasks, rawProjects) {
    this.projects = rawProjects
      .filter(p => p && typeof p.name === 'string' && p.name.trim() !== '' && p.id !== ALL_PROJECTS)
      .map(p => Project.fromJSON(p));
    if (!this.getProject(INBOX_ID)) {
      this.projects.unshift(new Project({ id: INBOX_ID, name: 'Inbox' }));
    }

    this.tasks = rawTasks.filter(t => t && t.title).map(t => Task.fromJSON(t));
    // A task pointing at a project that no longer exists goes to the Inbox.
    this.tasks.forEach(task => {
      if (!this.getProject(task.projectId)) task.projectId = INBOX_ID;
    });

    const isLegacy = rawTasks.some(t => t && typeof t.order !== 'number');
    renumber(this.tasks, isLegacy ? legacyCompare : compareTasks);
  }

  save() {
    writeJSON(KEYS.tasks, this.tasks);
    writeJSON(KEYS.projects, this.projects);
  }

  // --- Reading -------------------------------------------------
  getTask(id)    { return this.tasks.find(t => t.id === id); }
  getProject(id) { return this.projects.find(p => p.id === id); }

  tasksIn(projectId) {
    return projectId === ALL_PROJECTS
      ? this.tasks
      : this.tasks.filter(t => t.projectId === projectId);
  }

  openCount(projectId = ALL_PROJECTS) {
    return this.tasksIn(projectId).filter(t => !t.done).length;
  }

  validProjectId(id) {
    return this.getProject(id) ? id : INBOX_ID;
  }

  // --- Tasks ---------------------------------------------------
  addTask(fields) {
    const task = new Task({
      title: fields.title,
      note: fields.note,
      priority: fields.priority,
      dueDate: fields.dueDate,
      projectId: this.validProjectId(fields.projectId),
      order: topOrder(this.tasks)                    // new tasks appear at the top
    });
    task.setChecklistFromLines(fields.checklistLines);
    this.tasks.push(task);
    this.save();
    return task;
  }

  updateTask(id, fields) {
    const task = this.getTask(id);
    if (!task) return null;
    // { ...fields, x } copies all of fields, then overrides x.
    task.update({ ...fields, projectId: this.validProjectId(fields.projectId) });
    this.save();
    return task;
  }

  toggleDone(id) {
    const task = this.getTask(id);
    if (!task) return;
    task.toggleDone();
    task.order = topOrder(this.tasks);               // land at the top of its new list
    this.save();
  }

  toggleChecklistItem(taskId, itemId) {
    const task = this.getTask(taskId);
    if (!task) return;
    task.toggleChecklistItem(itemId);
    this.save();
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  reorder(ids) {
    reorderVisible(this.tasks, ids, task => task.priority);
    this.save();
  }

  // --- Projects --------------------------------------------------
  // If the name already exists (ignoring case), return that project.
  addProject(name) {
    const existing = this.projects.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existing) return existing;
    const project = new Project({ name });
    this.projects.push(project);
    this.save();
    return project;
  }

  renameProject(id, name) {
    const project = this.getProject(id);
    if (!project || id === INBOX_ID) return;
    project.name = name;
    this.save();
  }

  // Tasks are never deleted with their project: they move to the Inbox.
  deleteProject(id) {
    if (id === INBOX_ID) return;
    this.tasks.forEach(task => {
      if (task.projectId === id) task.projectId = INBOX_ID;
    });
    this.projects = this.projects.filter(p => p.id !== id);
    this.save();
  }
}
