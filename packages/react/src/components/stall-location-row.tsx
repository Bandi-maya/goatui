"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StallLocationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Stall name. */
  stall: string;
  /** Row letter, A to D. */
  row: "A" | "B" | "C" | "D";
  /** Stall number in the row, 1 to 6. */
  number: number;
  /** Landmark text. */
  landmark: string;
  /** Whether the stall is open now. */
  open: boolean;
}

const ROWS = ["A", "B", "C", "D"] as const;

/** A stall location row. A small drawn plan of four rows of six stalls with this one filled, the stall name, row and number, a landmark and Open now or Closed in words. */
const StallLocationRow = React.forwardRef<HTMLDivElement, StallLocationRowProps>(({ stall, row, number, landmark, open, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
    <div role="img" aria-label={`Plan: row ${row}, stall ${number}`} className="grid shrink-0 grid-cols-6 gap-0.5 rounded-md border border-border bg-muted p-1.5">
      {ROWS.flatMap((r) => [1, 2, 3, 4, 5, 6].map((n) => <span key={`${r}${n}`} className={cn("h-2.5 w-2.5 rounded-sm", r === row && n === number ? "bg-foreground ring-2 ring-ring ring-offset-1" : "border border-border bg-card")} />))}
    </div>
    <div className="min-w-0 flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{stall}</p>
      <p className="text-xs font-semibold tabular-nums text-foreground">Row {row}, stall {number}</p>
      <p className="break-words text-xs text-muted-foreground">{landmark}</p>
    </div>
    <span className={cn("shrink-0 whitespace-nowrap rounded-md border-2 px-2 py-0.5 text-xs font-semibold", open ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{open ? "Open now" : "Closed"}</span>
  </div>
));
StallLocationRow.displayName = "StallLocationRow";

export { StallLocationRow };
