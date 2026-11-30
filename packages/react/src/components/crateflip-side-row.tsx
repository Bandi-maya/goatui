"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipSideRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Side as written, for example A. */
  side: string;
  /** Playing time of the side in minutes. */
  min: number;
  /** Minutes the side can hold. */
  capMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A record side time row. A bar filled to the playing time with a mark at the capacity and a line in words (Side A 21 min of 22 min, 1 min spare, or Side B 24 min of 22 min, 2 min over). The frame turns to the warning token when over. Minutes are props from the counter, nothing is advised. */
const CrateflipSideRow = React.forwardRef<HTMLDivElement, CrateflipSideRowProps>(({ side, min, capMin, className, ...props }, ref) => {
  const over = min > capMin;
  const top = Math.max(min, capMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(min / top) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(capMin / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Side ${side} ${min} min of ${capMin} min, ${min - capMin} min over` : `Side ${side} ${min} min of ${capMin} min, ${capMin - min} min spare`}</p>
    </div>
  );
});
CrateflipSideRow.displayName = "CrateflipSideRow";

export { CrateflipSideRow };
