// Unique-enough id: time (base 36) + random letters.
// (crypto.randomUUID() is nicer but needs https or localhost.)
export function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
