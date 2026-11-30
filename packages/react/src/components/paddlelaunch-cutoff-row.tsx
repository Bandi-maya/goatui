"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchCutoffRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Last launch time in minutes after midnight. */
  lastMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A last launch row. Six cells, one for each quarter hour before the last launch, filled as the clock passes them, and a line in words (Last launch 16:30, 45 min left, or Last launch 16:30, closed 10 min ago). The frame turns to the warning token once closed. The clock is a prop from the desk, nothing is advised. */
const PaddlelaunchCutoffRow = React.forwardRef<HTMLDivElement, PaddlelaunchCutoffRowProps>(({ lastMin, nowMin, className, ...props }, ref) => {
  const closed = nowMin > lastMin;
  const n = Math.min(6, Math.max(0, Math.floor((nowMin - (lastMin - 90)) / 15)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[closed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 6 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{closed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{closed ? `Last launch ${clock(lastMin)}, closed ${nowMin - lastMin} min ago` : `Last launch ${clock(lastMin)}, ${lastMin - nowMin} min left`}</p>
    </div>
  );
});
PaddlelaunchCutoffRow.displayName = "PaddlelaunchCutoffRow";

export { PaddlelaunchCutoffRow };
