"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhousePlanksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Deck planks replaced. */
  replaced: number;
  /** Planks in the deck. */
  planks: number;
}


/** A deck planks row. A plank mark for each plank, solid for one replaced and an outline with a grain line for an old one, and a line in words (Planks 8 of 30 replaced). Counts are props from the log, display only, nothing is advised. */
const TollhousePlanksRow = React.forwardRef<HTMLDivElement, TollhousePlanksRowProps>(({ replaced, planks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-6 gap-1">{Array.from({ length: Math.min(planks, 36) }, (_, i) => (<li key={i} className={cn("flex h-4 items-center rounded-sm border-2 border-foreground px-0.5", i < replaced ? "bg-foreground" : "bg-card")}>{i < replaced ? null : <span className="block h-px w-full bg-foreground" />}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Planks ${replaced} of ${planks} replaced`}</p>
    </div>
  );
});
TollhousePlanksRow.displayName = "TollhousePlanksRow";

export { TollhousePlanksRow };
