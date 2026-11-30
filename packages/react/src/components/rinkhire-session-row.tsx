"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireSessionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes skated so far. */
  skated: number;
  /** Minutes in the session. */
  sessionMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A skate session row. A bar for the session with a tick every ten minutes and the minutes skated filled, and a line in words (Skated 40 of 90 min, 50 left, or Skated 100 min, 10 over the 90 min session). The frame turns to the warning token past the session. Minutes are props from the counter, nothing is advised. */
const RinkhireSessionRow = React.forwardRef<HTMLDivElement, RinkhireSessionRowProps>(({ skated, sessionMin, className, ...props }, ref) => {
  const over = skated > sessionMin;
  const span = Math.max(skated, sessionMin, 1);
  const ticks = Math.max(0, Math.ceil(sessionMin / 10) - 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-5 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(skated / span) * 100}%` }} />{Array.from({ length: ticks }, (_, i) => (<span key={i} className="absolute bottom-0 h-1.5 w-0.5 bg-card mix-blend-difference" style={{ left: `${(((i + 1) * 10) / span) * 100}%` }} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Skated ${skated} min, ${skated - sessionMin} over the ${sessionMin} min session` : `Skated ${skated} of ${sessionMin} min, ${sessionMin - skated} left`}</p>
    </div>
  );
});
RinkhireSessionRow.displayName = "RinkhireSessionRow";

export { RinkhireSessionRow };
