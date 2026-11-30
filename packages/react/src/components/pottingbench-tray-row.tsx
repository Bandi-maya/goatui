"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchTrayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rows in the seed tray. */
  rows: number;
  /** Columns in the seed tray. */
  cols: number;
  /** Cells sown. */
  sown: number;
}


/** A seed tray row. A grid of cells filled row by row for each cell sown and a line in words (Tray 18 of 24 cells sown, 6 empty, or Tray full, 24 cells sown). Counts are props from the bench, nothing is advised. */
const PottingbenchTrayRow = React.forwardRef<HTMLDivElement, PottingbenchTrayRowProps>(({ rows, cols, sown, className, ...props }, ref) => {
  const total = rows * cols;
  const s = Math.min(sown, total);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-4 rounded-md border-2 border-foreground", i < s ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{s >= total ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{s >= total ? `Tray full, ${total} cells sown` : `Tray ${s} of ${total} cells sown, ${total - s} empty`}</p>
    </div>
  );
});
PottingbenchTrayRow.displayName = "PottingbenchTrayRow";

export { PottingbenchTrayRow };
