"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NotarydeskCopiesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Certified copies made. */
  made: number;
  /** Copies asked for. */
  asked: number;
}


/** A copies made row. A stack of sheet shaped cells, one for each copy asked for, filled as they are made, and a line in words (Copies 2 of 3 made, 1 to go, or Copies 3 of 3 made). Counts are props from the desk, nothing is advised. */
const NotarydeskCopiesRow = React.forwardRef<HTMLDivElement, NotarydeskCopiesRowProps>(({ made, asked, className, ...props }, ref) => {
  const m = Math.min(made, asked);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: Math.min(asked, 10) }, (_, i) => (<span key={i} className={cn("h-8 w-6 rounded-md border-2 border-foreground", i < m ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{m >= asked ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{m >= asked ? `Copies ${asked} of ${asked} made` : `Copies ${m} of ${asked} made, ${asked - m} to go`}</p>
    </div>
  );
});
NotarydeskCopiesRow.displayName = "NotarydeskCopiesRow";

export { NotarydeskCopiesRow };
