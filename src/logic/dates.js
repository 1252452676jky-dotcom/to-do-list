/* ==========================================================
   logic/dates.js — date helpers.
   new Date('2025-03-05') is read as UTC and can land on the
   previous day in Japan's time zone. Building the date from its
   parts keeps it local.
   ========================================================== */

export function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);              // months start at 0
}

export function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);                         // midnight today
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((parseLocalDate(dateString) - today) / msPerDay);
}

// Text to show plus a CSS state: 'late' | 'soon' | ''.
export function describeDue(dateString) {
  const days = daysUntil(dateString);
  const shortDate = parseLocalDate(dateString)
    .toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

  if (days < 0) {
    const late = -days;
    return { text: 'Overdue by ' + late + (late === 1 ? ' day' : ' days'), state: 'late' };
  }
  if (days === 0) return { text: 'Due today', state: 'soon' };
  if (days === 1) return { text: 'Due tomorrow', state: 'soon' };
  if (days <= 7)  return { text: 'Due in ' + days + ' days', state: 'soon' };
  return { text: 'Due ' + shortDate, state: '' };
}

// Today as 'YYYY-MM-DD' in local time (used in backup file names).
export function todayISO() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
