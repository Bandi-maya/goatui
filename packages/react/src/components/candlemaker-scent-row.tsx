"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerScentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fragrance load in the wax, as a percentage. */
  load: number;
  /** Load limit set for the wax, as a percentage. */
  limit: number;
}


/** A scent load row. A bar for the fragrance load with a tall mark at the limit, an over part ending in a cross, and a line in words (Scent 8% of 10% limit). The limit is a prop from the desk, nothing is advised. */
const CandlemakerScentRow = React.forwardRef<HTMLDivElement, CandlemakerScentRowProps>(({ load, limit, className, ...props }, ref) => {
  const max = Math.max(load, limit) * 1.1 || 1;
  const over = load > limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: `${(Math.min(load, limit) / max) * 100}%` }} />
        {over ? <div className="absolute inset-y-0 border-2 border-dashed border-foreground" style={{ left: `${(limit / max) * 100}%`, width: `${((load - limit) / max) * 100}%` }} /> : null}
        <span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(limit / max) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{over ? `Scent ${load}%, ${Math.round((load - limit) * 10) / 10}% over the ${limit}% limit` : `Scent ${load}% of ${limit}% limit`}</p>
    </div>
  );
});
CandlemakerScentRow.displayName = "CandlemakerScentRow";

export { CandlemakerScentRow };
