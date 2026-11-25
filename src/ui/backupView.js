/* ==========================================================
   ui/backupView.js — Export / Import buttons.
   localStorage belongs to one browser + one address, so a
   backup file is how you move data or keep it safe.
   ========================================================== */

import { createBackup, parseBackup } from '../logic/backup.js';
import { todayISO } from '../logic/dates.js';
import { byId } from './dom.js';

export function setupBackup(board, library, app) {
  const exportButton = byId('export-btn');
  const importButton = byId('import-btn');
  const fileInput    = byId('import-file');
  const status       = byId('backup-status');

  // Export: turn the data into a file and "click" a hidden download link.
  exportButton.addEventListener('click', () => {
    const json = JSON.stringify(createBackup(board, library), null, 2);
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'work-tasks-backup-' + todayISO() + '.json';
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);                        // free the memory
    status.textContent = 'Backup downloaded. Keep it out of public repos.';
  });

  importButton.addEventListener('click', () => fileInput.click());

  // async/await: wait for the file to be read without freezing the page.
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';                            // allows choosing the same file again
    if (!file) return;

    try {
      const parts = parseBackup(await file.text());
      if (!confirm('Replace your current data with this backup? This cannot be undone.')) return;

      if (parts.tasks || parts.projects) {
        // Parts missing from the file keep their current data.
        board.setData(parts.tasks ?? board.tasks, parts.projects ?? board.projects);
        board.save();
      }
      if (parts.snippets) {
        library.setData(parts.snippets);
        library.save();
      }
      app.render();
      status.textContent = 'Imported ' + board.tasks.length + ' tasks and '
        + library.snippets.length + ' saved texts.';
    } catch (error) {
      status.textContent = 'Import failed: ' + error.message;
    }
  });
}
