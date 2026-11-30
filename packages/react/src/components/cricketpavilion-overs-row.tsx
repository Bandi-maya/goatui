"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionOversRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Overs completed. */
  overs: number;
  /** Balls bowled in the current over, 0 to 5. */
  balls?: number;
  /** Overs in the innings. */
  limit: number;
}


/** An overs bowled row. A cell for each over up to fifty, solid when complete and dashed when to come, and a line in words (Overs 14.3 of 20, or Overs 20 of 20 done). Numbers are props from the desk, nothing is advised. */
const CricketpavilionOversRow = React.forwardRef<HTMLDivElement, CricketpavilionOversRowProps>(({ overs, balls = 0, limit, className, ...props }, ref) => {
  const done = overs >= limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-0.5">{Array.from({ length: Math.min(limit, 50) }, (_, i) => (<span key={i} className={cn("h-4 w-3 rounded-md border-2 border-foreground", i < overs ? "bg-foreground" : i === overs && balls > 0 ? "bg-muted" : "border-dashed")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done ? `Overs ${limit} of ${limit} done` : `Overs ${overs}.${balls} of ${limit}`}</p>
    </div>
  );
});
CricketpavilionOversRow.displayName = "CricketpavilionOversRow";

export { CricketpavilionOversRow };
