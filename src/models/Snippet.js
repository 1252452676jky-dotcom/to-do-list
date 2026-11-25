/* ==========================================================
   models/Snippet.js — a reusable saved text.
   ========================================================== */

import { makeId } from '../logic/id.js';

export class Snippet {
  constructor(fields) {
    this.id        = fields.id ?? makeId();
    this.label     = fields.label ?? '';
    this.text      = fields.text;
    this.pinned    = fields.pinned ?? false;
    this.order     = fields.order ?? 0;
    this.createdAt = fields.createdAt ?? Date.now();
  }

  static fromJSON(raw) {
    return new Snippet({
      id: raw.id != null ? String(raw.id) : makeId(),
      label: typeof raw.label === 'string' ? raw.label : '',
      text: String(raw.text),
      pinned: Boolean(raw.pinned),
      order: Number.isFinite(raw.order) ? raw.order : 0,
      createdAt: Number(raw.createdAt) || 0
    });
  }

  // A getter: used like a field (snippet.name) but computed each time.
  // Getters aren't saved by JSON.stringify — nothing to keep in sync.
  get name() {
    if (this.label !== '') return this.label;
    const firstLine = this.text.split('\n')[0];
    return firstLine.length > 40 ? firstLine.slice(0, 40) + '…' : firstLine;
  }

  togglePin() {
    this.pinned = !this.pinned;
  }

  update(fields) {
    this.label = fields.label;
    this.text = fields.text;
  }
}
