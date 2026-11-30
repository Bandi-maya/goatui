"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopTilesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tile sheets boxed. */
  boxed: number;
  /** Tile sheets to box. */
  sheets: number;
}


/** A tile boxes row. A grid with a tile for each sheet, solid when boxed and an outline when not, and a line in words (Tiles 10 of 16 sheets boxed). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopTilesRow = React.forwardRef<HTMLDivElement, PotteryshopTilesRowProps>(({ boxed, sheets, className, ...props }, ref) => {
  const total = Math.min(sheets, 36);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="grid w-fit grid-cols-8 gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-5 w-5 rounded-sm border-2 border-foreground", i < boxed ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tiles ${boxed} of ${sheets} ${sheets === 1 ? "sheet" : "sheets"} boxed`}</p>
    </div>
  );
});
PotteryshopTilesRow.displayName = "PotteryshopTilesRow";

export { PotteryshopTilesRow };
