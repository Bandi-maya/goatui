"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankFloatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the bag has floated. */
  min: number;
  /** Minutes the desk sets for floating. */
  targetMin: number;
}


/** A bag float row. A bar filled to the minutes gone and a line in words (Floating 12 of 20 min, 8 left, or Floating 20 of 20 min, done). Minutes are props from the desk, nothing is advised. */
const FishtankFloatRow = React.forwardRef<HTMLDivElement, FishtankFloatRowProps>(({ min, targetMin, className, ...props }, ref) => {
  const done = min >= targetMin;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-3 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, (min / Math.max(targetMin, 1)) * 100)}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{done ? `Floating ${targetMin} of ${targetMin} min, done` : `Floating ${min} of ${targetMin} min, ${targetMin - min} left`}</p>
    </div>
  );
});
FishtankFloatRow.displayName = "FishtankFloatRow";

export { FishtankFloatRow };
