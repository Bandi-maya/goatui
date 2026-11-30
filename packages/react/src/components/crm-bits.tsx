import * as React from "react";

export function initials(name: string) {
  const p = name.trim().split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] ?? "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}
const DAY = 86400000;
function utc(d: Date | string) {
  const x = typeof d === "string" ? new Date(d.length === 10 ? d + "T00:00:00Z" : d) : d;
  return Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate());
}
/** Whole calendar days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: Date | string, to: Date | string) {
  return Math.round((utc(to) - utc(from)) / DAY);
}
export function formatDay(iso: string) {
  const d = new Date(iso.length === 10 ? iso + "T00:00:00Z" : iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
type P = React.SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
export const PhoneIcon = (p: P) => <svg {...base} {...p}><path d="M5 3h3l1.500 4-2 1.200a9 9 0 0 0 4.300 4.300L13 10.500l4 1.500v3a2 2 0 0 1-2 2A12 12 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>;
export const MailIcon = (p: P) => <svg {...base} {...p}><rect x="3" y="4.500" width="14" height="11" rx="3" /><path d="m4 6.500 6 4.500 6-4.500" /></svg>;
export const VideoIcon = (p: P) => <svg {...base} {...p}><rect x="2.500" y="5" width="10.500" height="10" rx="3" /><path d="m13 9 4.500-2.500v7L13 11" /></svg>;
export const TicketIcon = (p: P) => <svg {...base} {...p}><path d="M3 7a2 2 0 0 0 0 6v2h14v-2a2 2 0 0 1 0-6V5H3z" /><path d="M12 5v10" strokeDasharray="1.500 2" /></svg>;
export const CardIcon = (p: P) => <svg {...base} {...p}><rect x="2.500" y="4.500" width="15" height="11" rx="3" /><path d="M2.500 8.500h15" /></svg>;
export const NoteIcon = (p: P) => <svg {...base} {...p}><path d="M5 3h8l3 3v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M7 9h6M7 12.500h4" /></svg>;
export const ChevronRight = (p: P) => <svg {...base} {...p}><path d="m8 5 5 5-5 5" /></svg>;
export const CloseIcon = (p: P) => <svg {...base} {...p}><path d="m6 6 8 8M14 6l-8 8" /></svg>;
export const CheckMark = (p: P) => <svg {...base} {...p}><path d="m4.500 10.500 3.500 3.500 7.500-8" /></svg>;
export const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
