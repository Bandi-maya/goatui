"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineTrayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces on the display tray. */
  pieces: number;
  /** Pieces the tray holds. */
  capacity: number;
}


/** A display tray row. One cell per place on the tray, filled when a piece sits there, and a line in words (Tray 14 of 20 pieces, 6 to fill, or Tray 20 of 20 pieces, full). Counts are props from the stall, nothing is restocked. */
const ProducelineTrayRow = React.forwardRef<HTMLDivElement, ProducelineTrayRowProps>(({ pieces, capacity, className, ...props }, ref) => {
  const p = Math.min(Math.max(pieces, 0), capacity);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: capacity }, (_, i) => (<span key={i} className={cn("h-5 w-5 rounded-md border-2 border-foreground", i < p ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{p === capacity ? `Tray ${p} of ${capacity} pieces, full` : `Tray ${p} of ${capacity} pieces, ${capacity - p} to fill`}</p>
    </div>
  );
});
ProducelineTrayRow.displayName = "ProducelineTrayRow";

export { ProducelineTrayRow };
