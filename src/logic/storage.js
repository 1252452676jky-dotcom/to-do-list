/* ==========================================================
   logic/storage.js — the ONLY file that touches localStorage.
   localStorage stores strings, so we convert with JSON.
   Keys are unchanged from earlier versions, so old data loads.
   ========================================================== */

export const KEYS = {
  tasks:    'workTasks.v1',
  projects: 'workTasks.projects.v1',
  snippets: 'savedTexts.v1',
  tab:      'workTasks.tab',       // last open tab
  project:  'workTasks.project'    // last selected project
};

export function readJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key));   // missing key → null
  } catch {
    return null;                                    // corrupted or blocked storage
  }
}

// Returns false if saving failed (storage full, or blocked in private mode).
export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function readArray(key) {
  const saved = readJSON(key);
  return Array.isArray(saved) ? saved : [];
}
