/* ==========================================================
   logic/backup.js — build and read backup files (no DOM).
   Format: { app, version, exportedAt, tasks, projects, snippets }
   Also accepts a plain array of tasks (the first app's format).
   ========================================================== */

const APP_ID = 'work-tasks';
const VERSION = 1;

export function createBackup(board, library) {
  return {
    app: APP_ID,
    version: VERSION,
    exportedAt: new Date().toISOString(),
    tasks: board.tasks,
    projects: board.projects,
    snippets: library.snippets
  };
}

// Returns only the parts the file contains, e.g. { tasks, snippets }.
// Throws an Error with a readable message if the file is unusable.
export function parseBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file is not valid JSON.');
  }

  if (Array.isArray(data)) return { tasks: data };   // old format: just the tasks array

  if (data && data.app === APP_ID) {
    if (data.version > VERSION) throw new Error('This backup is from a newer version of the app.');
    const parts = {};
    for (const key of ['tasks', 'projects', 'snippets']) {
      if (Array.isArray(data[key])) parts[key] = data[key];
    }
    return parts;
  }

  throw new Error('This file is not a Work Tasks backup.');
}
