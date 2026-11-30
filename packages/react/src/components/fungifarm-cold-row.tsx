"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmColdRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cold room shelves in use. */
  used: number;
  /** Shelves in the cold room. */
  shelves: number;
}


/** A cold room shelves row. A rack of slabs stacked from the bottom, solid when used and dashed when free, and a line in words (Cold room 6 of 10 shelves used). Shelf use only, no temperature. Counts are props from the desk, nothing is advised. */
const FungifarmColdRow = React.forwardRef<HTMLDivElement, FungifarmColdRowProps>(({ used, shelves, className, ...props }, ref) => {
  const u = Math.min(used, shelves);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-end gap-3 border-border", className)} {...props}>
      <div aria-hidden className="flex w-20 shrink-0 flex-col-reverse gap-1 rounded-md border-2 border-foreground p-1">{Array.from({ length: Math.min(shelves, 12) }, (_, i) => (<span key={i} className={cn("h-2 rounded-md border-2 border-foreground", i < u ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="text-xs font-semibold text-foreground">{`Cold room ${u} of ${shelves} shelves used`}</p>
    </div>
  );
});
FungifarmColdRow.displayName = "FungifarmColdRow";

export { FungifarmColdRow };
