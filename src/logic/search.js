/* ==========================================================
   logic/search.js — "does this item match the search box?"
   NFKC turns full-width "ＡＢＣ" into "ABC" and half-width "ｶﾅ"
   into "カナ". toLowerCase() ignores upper/lower case.
   Hiragana and katakana are still different (かな ≠ カナ).
   ========================================================== */

export function normaliseForSearch(text) {
  return String(text).normalize('NFKC').toLowerCase();
}

// Returns { active, test(...fields) }. Every typed word must
// appear somewhere in the fields. \s also matches the
// Japanese full-width space.
export function createMatcher(query) {
  const terms = normaliseForSearch(query).split(/\s+/).filter(word => word !== '');

  return {
    active: terms.length > 0,
    test(...fields) {
      if (terms.length === 0) return true;
      const haystack = normaliseForSearch(fields.join('\n'));
      return terms.every(term => haystack.includes(term));
    }
  };
}
