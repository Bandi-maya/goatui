/** Done and total counts and a rounded percent. An empty list is 0 of 0 and 0%. */
export function checklistProgress(tasks: readonly { done?: boolean }[]): { done: number; total: number; percent: number } {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

/** Day of the year in UTC, 1 to 366. */
export function dayOfYear(date: Date): number {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - start) / 86400000);
}

/** The same tip for everyone on the same UTC day. Returns 0 for an empty list. */
export function tipIndexForDate(date: Date, count: number): number {
  return count <= 0 ? 0 : (dayOfYear(date) - 1 + count * 1000) % count;
}

/** "Mod" becomes the platform key. Other tokens pass through. */
export function resolveShortcutKey(key: string, mac: boolean): string {
  if (key === "Mod") return mac ? "⌘" : "Ctrl";
  if (key === "Alt") return mac ? "⌥" : "Alt";
  if (key === "Shift") return mac ? "⇧" : "Shift";
  return key;
}

export interface ShortcutItem { keys: readonly string[]; label: string }
export interface ShortcutGroup { title: string; shortcuts: readonly ShortcutItem[] }

/** Keep shortcuts whose label contains the query (case-insensitive). Drops empty groups. A blank query keeps everything. */
export function filterShortcutGroups(groups: readonly ShortcutGroup[], query: string): ShortcutGroup[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...groups];
  return groups.map((g) => ({ ...g, shortcuts: g.shortcuts.filter((s) => s.label.toLowerCase().includes(q) || g.title.toLowerCase().includes(q)) })).filter((g) => g.shortcuts.length > 0);
}
