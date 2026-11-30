"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterStarterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours since the starter was fed. */
  hours: number;
  /** Hours between feeds. */
  interval: number;
}


/** A sourdough starter row. A bar filled to the hours since the feed with a tall mark at the feed interval, a dashed part past the mark, and a line in words (Starter fed 5 of 12 h ago). The interval is a prop from the desk, nothing is advised. */
const BakerycounterStarterRow = React.forwardRef<HTMLDivElement, BakerycounterStarterRowProps>(({ hours, interval, className, ...props }, ref) => {
  const max = Math.max(hours, interval) * 1.1 || 1;
  const over = hours > interval;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: `${(Math.min(hours, interval) / max) * 100}%` }} />
        {over ? <div className="absolute inset-y-0 border-2 border-dashed border-foreground" style={{ left: `${(interval / max) * 100}%`, width: `${((hours - interval) / max) * 100}%` }} /> : null}
        <span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(interval / max) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{over ? `Starter fed ${hours} h ago, ${hours - interval} h past the ${interval} h interval` : `Starter fed ${hours} of ${interval} h ago`}</p>
    </div>
  );
});
BakerycounterStarterRow.displayName = "BakerycounterStarterRow";

export { BakerycounterStarterRow };
