/* ==========================================================
   models/Task.js — what a task IS.

   A class bundles data (fields) with behavior (methods).
   Odin's Library/Todo projects practise exactly this.

   JSON can store fields but NOT methods. When tasks come back
   from localStorage they are plain objects, so Task.fromJSON()
   cleans them and turns them back into real Task objects.
   (Saving needs nothing special: JSON.stringify copies the
   fields and skips the methods automatically.)
   ========================================================== */

import { makeId } from '../logic/id.js';
import { daysUntil } from '../logic/dates.js';
import { INBOX_ID } from './Project.js';

export const PRIORITY_RANK  = { high: 3, normal: 2, low: 1 };
export const PRIORITY_LABEL = { high: 'High', normal: 'Normal', low: 'Low' };
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;   // what <input type="date"> gives

export class Task {
  // `??` means "use the right side only if the left is null/undefined".
  constructor(fields) {
    this.id        = fields.id ?? makeId();
    this.title     = fields.title;
    this.note      = fields.note ?? '';
    this.done      = fields.done ?? false;
    this.priority  = fields.priority ?? 'normal';   // 'high' | 'normal' | 'low'
    this.dueDate   = fields.dueDate ?? '';          // 'YYYY-MM-DD' or ''
    this.projectId = fields.projectId ?? INBOX_ID;
    this.checklist = fields.checklist ?? [];        // [{ id, text, done }]
    this.order     = fields.order ?? 0;             // drag position (smaller = higher)
    this.createdAt = fields.createdAt ?? Date.now();
  }

  // Data from storage or a backup file is untrusted: fields may be
  // missing, the wrong type, or edited by hand. Give each a safe value.
  static fromJSON(raw) {
    return new Task({
      id: raw.id != null ? String(raw.id) : makeId(),
      title: String(raw.title),
      note: typeof raw.note === 'string' ? raw.note : '',
      done: Boolean(raw.done),
      // Object.hasOwn: true only for keys we defined ('high', ...),
      // not inherited ones like 'constructor'.
      priority: Object.hasOwn(PRIORITY_RANK, raw.priority) ? raw.priority : 'normal',
      dueDate: DATE_PATTERN.test(raw.dueDate) ? raw.dueDate : '',
      projectId: typeof raw.projectId === 'string' ? raw.projectId : INBOX_ID,
      checklist: Array.isArray(raw.checklist)
        ? raw.checklist
            .filter(entry => entry && typeof entry.text === 'string' && entry.text !== '')
            .map(entry => ({
              id: entry.id != null ? String(entry.id) : makeId(),
              text: entry.text,
              done: Boolean(entry.done)
            }))
        : [],
      order: Number.isFinite(raw.order) ? raw.order : 0,
      createdAt: Number(raw.createdAt) || 0
    });
  }

  toggleDone() {
    this.done = !this.done;
  }

  update(fields) {
    this.title = fields.title;
    this.note = fields.note;
    this.priority = fields.priority;
    this.dueDate = fields.dueDate;
    this.projectId = fields.projectId;
    this.setChecklistFromLines(fields.checklistLines);
  }

  // The form edits the checklist as plain lines of text. Lines that
  // didn't change keep their id and ticked state; new lines start unticked.
  setChecklistFromLines(lines) {
    const unused = [...this.checklist];             // copy, so each old item is reused once
    this.checklist = lines.map(text => {
      const index = unused.findIndex(entry => entry.text === text);
      if (index === -1) return { id: makeId(), text, done: false };
      return unused.splice(index, 1)[0];            // take it out of the pool
    });
  }

  toggleChecklistItem(itemId) {
    const entry = this.checklist.find(e => e.id === itemId);
    if (entry) entry.done = !entry.done;
  }

  checklistProgress() {
    return {
      done: this.checklist.filter(e => e.done).length,
      total: this.checklist.length
    };
  }

  isOverdue() {
    return !this.done && this.dueDate !== '' && daysUntil(this.dueDate) < 0;
  }

  // Everything the search box should look through.
  searchFields() {
    return [this.title, this.note, ...this.checklist.map(e => e.text)];
  }
}
