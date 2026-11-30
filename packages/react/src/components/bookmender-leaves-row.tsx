"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderLeavesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Loose leaves set back. */
  set: number;
  /** Loose leaves found. */
  leaves: number;
}


/** A loose leaves row. A narrow leaf for each loose leaf found, solid for one set back and an outline for one still loose, and a line in words (Leaves 9 of 14 set back). Counts are props from the bench, display only, nothing is advised. */
const BookmenderLeavesRow = React.forwardRef<HTMLDivElement, BookmenderLeavesRowProps>(({ set, leaves, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(leaves, 30) }, (_, i) => (<li key={i} className={cn("block h-8 w-4 rounded-sm border-2 border-foreground", i < set ? "bg-foreground" : "bg-card")} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Leaves ${set} of ${leaves} set back`}</p>
    </div>
  );
});
BookmenderLeavesRow.displayName = "BookmenderLeavesRow";

export { BookmenderLeavesRow };
