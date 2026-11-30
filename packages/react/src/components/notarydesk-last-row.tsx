"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskLastRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Last signing time in minutes after midnight. */
  lastMin: number;
  /** Clock now in minutes after midnight. */
  nowMin: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** A last signing row. Two time chips for now and the last signing joined by a line with a chevron, and a line in words (Last signing 16:30, now 15:45, 45 min left, or Last signing 16:30, now 16:40, closed 10 min ago). The frame turns to the warning token once closed. The clock is a prop from the desk, nothing is advised. */
const NotarydeskLastRow = React.forwardRef<HTMLDivElement, NotarydeskLastRowProps>(({ lastMin, nowMin, className, ...props }, ref) => {
  const closed = nowMin > lastMin;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[closed ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex items-center gap-1 text-xs font-bold text-foreground"><span className="rounded-md border-2 border-foreground px-2 py-0.5">{`Now ${clock(nowMin)}`}</span><span className="h-0.5 flex-1 bg-foreground" /><svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg><span className={cn("rounded-md border-2 border-foreground px-2 py-0.5", closed ? "border-dashed" : "bg-foreground text-card")}>{`Last ${clock(lastMin)}`}</span></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{closed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{closed ? `Last signing ${clock(lastMin)}, now ${clock(nowMin)}, closed ${nowMin - lastMin} min ago` : `Last signing ${clock(lastMin)}, now ${clock(nowMin)}, ${lastMin - nowMin} min left`}</p>
    </div>
  );
});
NotarydeskLastRow.displayName = "NotarydeskLastRow";

export { NotarydeskLastRow };
