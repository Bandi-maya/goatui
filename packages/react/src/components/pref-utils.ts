/** 1536000 becomes "1.5 MB". Uses 1000 steps like most storage UIs. Negative and NaN read as 0 B. */
export function prefFormatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log10(bytes) / 3));
  const v = bytes / 1000 ** i;
  return `${i === 0 || v >= 100 ? Math.round(v) : Math.round(v * 10) / 10} ${units[i]}`;
}

const toMinutes = (hhmm: string): number | null => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm);
  if (!m) return null;
  const h = Number(m[1]), mm = Number(m[2]);
  return h > 23 || mm > 59 ? null : h * 60 + mm;
};

/** True when `now` falls in quiet hours. Handles ranges that cross midnight. Equal times mean never. Bad times mean false. */
export function prefIsQuietNow(start: string, end: string, now: Date = new Date()): boolean {
  const s = toMinutes(start), e = toMinutes(end);
  if (s === null || e === null || s === e) return false;
  const n = now.getHours() * 60 + now.getMinutes();
  return s < e ? n >= s && n < e : n >= s || n < e;
}

/** "22:00" to "07:00" reads "10:00 PM to 7:00 AM (next day)". */
export function prefQuietLabel(start: string, end: string): string {
  const s = toMinutes(start), e = toMinutes(end);
  if (s === null || e === null) return "";
  const f = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
  return `${f(s)} to ${f(e)}${e <= s ? " (next day)" : ""}`;
}

/** Key combo from a keydown event, such as "Ctrl+Shift+K". Returns null for a lone modifier. */
export function prefKeyCombo(e: { key: string; ctrlKey: boolean; metaKey: boolean; altKey: boolean; shiftKey: boolean }): string | null {
  if (["Control", "Meta", "Alt", "Shift"].includes(e.key)) return null;
  const parts: string[] = [];
  if (e.ctrlKey) parts.push("Ctrl");
  if (e.metaKey) parts.push("Meta");
  if (e.altKey) parts.push("Alt");
  if (e.shiftKey) parts.push("Shift");
  parts.push(e.key === " " ? "Space" : e.key.length === 1 ? e.key.toUpperCase() : e.key);
  return parts.join("+");
}

/** Exactly six digits. */
export function prefIsValidOtp(code: string): boolean { return /^\d{6}$/.test(code); }
