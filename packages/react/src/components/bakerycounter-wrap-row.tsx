"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterWrapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metres of paper left on the roll. */
  left: number;
  /** Metres on a full roll. */
  roll: number;
}


/** A wrapping paper row. A bar filled to the metres left of a full roll with the metres at the right, and a line in words (Wrap 18 of 50 m left). Lengths are props from the desk, nothing is advised. */
const BakerycounterWrapRow = React.forwardRef<HTMLDivElement, BakerycounterWrapRowProps>(({ left, roll, className, ...props }, ref) => {
  const pct = Math.min(100, Math.max(0, (left / (roll || 1)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></span>
        <span>{`${left} m`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{left <= 0 ? "Wrap none left" : `Wrap ${left} of ${roll} m left`}</p>
    </div>
  );
});
BakerycounterWrapRow.displayName = "BakerycounterWrapRow";

export { BakerycounterWrapRow };
