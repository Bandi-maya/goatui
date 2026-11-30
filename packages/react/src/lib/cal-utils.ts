/** Small date helpers for the calendar components. Dates are ISO strings (YYYY-MM-DD), times are minutes from midnight. All maths runs in UTC so results do not depend on the machine time zone. */
const DAY = 86400000;

export function parseISO(iso: string): Date {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}
export function toISO(d: Date): string {
  return d.toISOString().slice(0, 10);
}
export function addDays(iso: string, n: number): string {
  return toISO(new Date(parseISO(iso).getTime() + n * DAY));
}
export function diffDays(a: string, b: string): number {
  return Math.round((parseISO(b).getTime() - parseISO(a).getTime()) / DAY);
}
/** 0 = Sunday. */
export function weekday(iso: string): number {
  return parseISO(iso).getUTCDay();
}
export function startOfWeek(iso: string, weekStart: 0 | 1 = 0): string {
  return addDays(iso, -((weekday(iso) - weekStart + 7) % 7));
}
/** 42 ISO dates covering the month, starting on the week start. */
export function monthGrid(month: string, weekStart: 0 | 1 = 0): string[] {
  const first = `${month.slice(0, 7)}-01`;
  const start = startOfWeek(first, weekStart);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
}
export function addMonths(month: string, n: number): string {
  const d = parseISO(`${month.slice(0, 7)}-01`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return toISO(d).slice(0, 7);
}
export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions, locale = "en-US"): string {
  return new Intl.DateTimeFormat(locale, { ...opts, timeZone: "UTC" }).format(parseISO(iso));
}
export function weekdayNames(weekStart: 0 | 1, locale = "en-US", style: "narrow" | "short" = "short"): string[] {
  const sun = "2023-01-01";
  return Array.from({ length: 7 }, (_, i) => fmtDate(addDays(sun, (i + weekStart) % 7), { weekday: style }, locale));
}
export function fmtMinutes(min: number, h24 = false): string {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  if (h24) return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
/** Move focus between day buttons inside a grid with arrow keys. */
export function arrowDelta(key: string): number {
  return key === "ArrowLeft" ? -1 : key === "ArrowRight" ? 1 : key === "ArrowUp" ? -7 : key === "ArrowDown" ? 7 : 0;
}
