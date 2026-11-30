"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperPoundsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pounds at level. */
  atlevel: number;
  /** Pounds on the flight. */
  pounds: number;
}


/** A pounds row. A stepped pound for each pound on the flight, solid for one at level and an outline for one not, and a line in words (Pounds 3 of 5 pounds at level). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperPoundsRow = React.forwardRef<HTMLDivElement, LockkeeperPoundsRowProps>(({ atlevel, pounds, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(pounds, 24) }, (_, i) => (<li key={i} className={cn("block h-6 w-8 rounded-sm border-2 border-foreground", i < atlevel ? "bg-foreground" : "bg-card")} style={{ marginTop: `${(i % 4) * 4}px` }} />))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pounds ${atlevel} of ${pounds} pounds at level`}</p>
    </div>
  );
});
LockkeeperPoundsRow.displayName = "LockkeeperPoundsRow";

export { LockkeeperPoundsRow };
