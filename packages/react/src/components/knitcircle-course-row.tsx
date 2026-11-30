"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleCourseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Course sessions done. */
  done: number;
  /** Course sessions in all. */
  sessions: number;
}


/** A beginners course row. A cell for each session, solid with the session number when done and an outline when not, and a line in words (Course 3 of 6 sessions done). Counts are props from the desk, display only, nothing is advised. */
const KnitcircleCourseRow = React.forwardRef<HTMLDivElement, KnitcircleCourseRowProps>(({ done, sessions, className, ...props }, ref) => {
  const total = Math.min(sessions, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", i < done ? "bg-foreground text-background" : "bg-card text-foreground")}>{i + 1}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Course ${done} of ${sessions} sessions done`}</p>
    </div>
  );
});
KnitcircleCourseRow.displayName = "KnitcircleCourseRow";

export { KnitcircleCourseRow };
