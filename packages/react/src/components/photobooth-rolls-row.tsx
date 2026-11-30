"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothRollsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Prints left on the paper roll. */
  left: number;
  /** Prints on a full roll. */
  roll: number;
}


/** A paper roll row. A roll drawn as a ring with a filled disc sized by the share left, the prints left at the right, and a line in words (Rolls 220 of 400 prints left). Counts are props from the desk, nothing is advised. */
const PhotoboothRollsRow = React.forwardRef<HTMLDivElement, PhotoboothRollsRowProps>(({ left, roll, className, ...props }, ref) => {
  const share = Math.min(1, Math.max(0, left / (roll || 1)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-foreground">
        <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="24" cy="24" r="21" /><circle cx="24" cy="24" r={5 + 14 * share} fill="currentColor" /><circle cx="24" cy="24" r="4" className="stroke-background" /></svg>
        <span className="text-sm font-bold tabular-nums">{`${left} left`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{left <= 0 ? "Rolls empty" : `Rolls ${left} of ${roll} prints left`}</p>
    </div>
  );
});
PhotoboothRollsRow.displayName = "PhotoboothRollsRow";

export { PhotoboothRollsRow };
