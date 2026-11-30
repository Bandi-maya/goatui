/** Shared date-grid helpers for the calendar family. Internal, not exported from the package index. */

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const MONTHS_SHORT = MONTHS.map((m) => m.slice(0, 3));
export const WEEKDAYS_MIN = ["S", "M", "T", "W", "T", "F", "S"];
export const WEEKDAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
export const WEEKDAYS_MONDAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date: Date, n: number) {
  return new Date(date.getTime() + n * 86400000);
}

export function addMonths(year: number, month: number, delta: number) {
  const total = month + delta;
  return { year: year + Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}

export function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export interface GridCell {
  date: Date;
  inMonth: boolean;
}

/** 7-column month matrix padded with the neighbouring months' days. */
export function monthMatrix(year: number, month: number): GridCell[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const cells: GridCell[] = [];
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: startOfDay(new Date(year, month - 1, prevDays - i)), inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: startOfDay(new Date(year, month, d)), inMonth: true });
  }
  let next = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ date: startOfDay(new Date(year, month + 1, next++)), inMonth: false });
  }
  return cells;
}

/** Event accent tones, mapped onto semantic tokens (no raw palette colours). */
export type CalendarEventTone = "primary" | "success" | "warning" | "destructive";

export const EVENT_TONE_CHIP: Record<CalendarEventTone, string> = {
  primary: "border-primary",
  success: "border-success",
  warning: "border-warning",
  destructive: "border-destructive",
};
export const EVENT_TONE_DOT: Record<CalendarEventTone, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};
