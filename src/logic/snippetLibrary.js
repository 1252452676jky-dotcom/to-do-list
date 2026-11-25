/* ==========================================================
   logic/snippetLibrary.js — saved texts and their rules.
   ========================================================== */

import { Snippet } from '../models/Snippet.js';
import { KEYS, readArray, writeJSON } from './storage.js';
import { topOrder, renumber, reorderVisible } from './order.js';

// Pinned first → your dragged order → newest first.
export function compareSnippets(a, b) {
  if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
  if (a.order !== b.order) return a.order - b.order;
  return b.createdAt - a.createdAt;
}

export class SnippetLibrary {
  constructor() {
    this.snippets = [];
  }

  load() {
    this.setData(readArray(KEYS.snippets));
  }

  setData(raw) {
    this.snippets = raw
      .filter(s => s && typeof s.text === 'string' && s.text !== '')
      .map(s => Snippet.fromJSON(s));
    renumber(this.snippets, compareSnippets);
  }

  save() {
    writeJSON(KEYS.snippets, this.snippets);
  }

  get(id) {
    return this.snippets.find(s => s.id === id);
  }

  add(fields) {
    const snippet = new Snippet({ label: fields.label, text: fields.text, order: topOrder(this.snippets) });
    this.snippets.push(snippet);
    this.save();
    return snippet;
  }

  update(id, fields) {
    const snippet = this.get(id);
    if (!snippet) return;
    snippet.update(fields);
    this.save();
  }

  togglePin(id) {
    const snippet = this.get(id);
    if (!snippet) return;
    snippet.togglePin();
    snippet.order = topOrder(this.snippets);          // top of its new group
    this.save();
  }

  remove(id) {
    this.snippets = this.snippets.filter(s => s.id !== id);
    this.save();
  }

  reorder(ids) {
    reorderVisible(this.snippets, ids, snippet => snippet.pinned);
    this.save();
  }
}
