"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperWindlassesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Windlasses out on loan. */
  out: number;
  /** Windlasses in the box. */
  windlasses: number;
}


/** A windlasses row. A cranked key for each windlass in the box, solid for one out on loan and an outline for one in, and a line in words (Windlasses 2 of 5 windlasses out). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperWindlassesRow = React.forwardRef<HTMLDivElement, LockkeeperWindlassesRowProps>(({ out, windlasses, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(windlasses, 24) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7" fill={i < out ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 21l9-9" /><circle cx="16" cy="8" r="4.5" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Windlasses ${out} of ${windlasses} windlasses out`}</p>
    </div>
  );
});
LockkeeperWindlassesRow.displayName = "LockkeeperWindlassesRow";

export { LockkeeperWindlassesRow };
