/* ==========================================================
   models/Project.js — a named group of tasks.
   The Inbox always exists and can't be renamed or deleted:
   it's where tasks go by default (Odin's "default project").
   ========================================================== */

import { makeId } from '../logic/id.js';

export const INBOX_ID = 'inbox';
export const ALL_PROJECTS = 'all';   // not a real project: means "show every project"

export class Project {
  constructor(fields) {
    this.id        = fields.id ?? makeId();
    this.name      = fields.name;
    this.createdAt = fields.createdAt ?? Date.now();
  }

  static fromJSON(raw) {
    return new Project({
      id: raw.id != null ? String(raw.id) : makeId(),
      name: String(raw.name).trim(),
      createdAt: Number(raw.createdAt) || 0
    });
  }
}
