"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandTimeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hour the venue opens for setup, on the 24 hour clock. */
  accessAt: number;
  /** Hours the setup takes. */
  setupHours: number;
  /** Hour of the ceremony, on the 24 hour clock. */
  ceremonyAt: number;
}

const hm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;
const dur = (h: number) => { const m = Math.round(Math.abs(h) * 60); return `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim() || "0 min"; };
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A setup time row. A line from the venue opening to the ceremony with a solid block for the setup and a mark at the ceremony, and the margin in words (Ready 12:00, ceremony 13:00, 1 h to spare, or short by 30 min, or no time to spare). The frame turns to the warning token when short. Times are props from the plan, nothing is advised. */
const GarlandTimeRow = React.forwardRef<HTMLDivElement, GarlandTimeRowProps>(({ accessAt, setupHours, ceremonyAt, className, ...props }, ref) => {
  const ready = accessAt + setupHours;
  const margin = ceremonyAt - ready;
  const lo = Math.min(accessAt, ceremonyAt);
  const hi = Math.max(ceremonyAt, ready);
  const span = Math.max(hi - lo, 0.5);
  const at = (v: number) => `${((v - lo) / span) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[margin < 0 ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute top-0 h-full bg-foreground" style={{ left: at(accessAt), width: `${(setupHours / span) * 100}%`, maxWidth: "100%" }} /><span className="absolute -top-1 h-6 w-1 rounded-md bg-foreground" style={{ left: `calc(${at(ceremonyAt)} - 2px)` }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>{hm(lo)}</span><span>{hm(lo + span)}</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{margin < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Ready ${hm(ready)}, ceremony ${hm(ceremonyAt)}, ${margin === 0 ? "no time to spare" : margin > 0 ? `${dur(margin)} to spare` : `short by ${dur(margin)}`}`}</p>
    </div>
  );
});
GarlandTimeRow.displayName = "GarlandTimeRow";

export { GarlandTimeRow };
