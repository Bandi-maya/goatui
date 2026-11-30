"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopMarksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces stamped with the maker's mark. */
  stamped: number;
  /** Pieces to stamp. */
  pieces: number;
}


/** A maker mark row. A square for each piece with a small stamp ring in it, solid when stamped and an outline when not, and a line in words (Marks 9 of 14 stamped). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopMarksRow = React.forwardRef<HTMLDivElement, PotteryshopMarksRowProps>(({ stamped, pieces, className, ...props }, ref) => {
  const total = Math.min(pieces, 30);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-md border-2 border-foreground", i < stamped ? "bg-foreground text-background" : "bg-card text-foreground")}><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Marks ${stamped} of ${pieces} stamped`}</p>
    </div>
  );
});
PotteryshopMarksRow.displayName = "PotteryshopMarksRow";

export { PotteryshopMarksRow };
