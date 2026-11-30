"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconCauseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Causeway as written, for example Holy Island. */
  causeway: string;
  /** Start of the crossing window as hours on the 24 hour clock. */
  safeFrom: number;
  /** End of the crossing window as hours on the 24 hour clock. */
  safeTo: number;
  /** The time now as hours on the 24 hour clock. */
  now: number;
}

const hm = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const dur = (h: number) => { const m = Math.round(h * 60); return `${m >= 60 ? `${Math.floor(m / 60)} h ` : ""}${m % 60 ? `${m % 60} min` : ""}`.trim() || "0 min"; };

/** A causeway window row. A day bar with the crossing window as a solid block and the time now as a marker, and the state in words (Window 09:10 to 14:40, open now, closes in 2 h 5 min, or Opens in 1 h 20 min, or Window has closed). The frame turns to the success token while open and the warning token when closed. Times come from the published table as props, nothing is advised. */
const BeaconCauseRow = React.forwardRef<HTMLDivElement, BeaconCauseRowProps>(({ causeway, safeFrom, safeTo, now, className, ...props }, ref) => {
  const open = now >= safeFrom && now < safeTo;
  const before = now < safeFrom;
  const pos = (h: number) => `${Math.min(100, Math.max(0, (h / 24) * 100))}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[open ? "success" : before ? "plain" : "warning"], className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{causeway}</p>
      <div aria-hidden className="relative mt-2 h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute top-0 h-full bg-foreground" style={{ left: pos(safeFrom), width: `${Math.max(0, ((safeTo - safeFrom) / 24) * 100)}%` }} /><span className="absolute -top-1 h-6 w-1 rounded-md border-2 border-foreground bg-card" style={{ left: `calc(${pos(now)} - 2px)` }} /></div>
      <div aria-hidden className="mt-0.5 flex justify-between text-[10px] text-muted-foreground"><span>00:00</span><span>12:00</span><span>24:00</span></div>
      <p role="status" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{open ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{`Window ${hm(safeFrom)} to ${hm(safeTo)}, `}{open ? `open now, closes in ${dur(safeTo - now)}` : before ? `opens in ${dur(safeFrom - now)}` : "closed for this tide"}</p>
    </div>
  );
});
BeaconCauseRow.displayName = "BeaconCauseRow";

export { BeaconCauseRow };
