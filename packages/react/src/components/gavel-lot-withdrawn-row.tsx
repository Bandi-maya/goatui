"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GavelLotWithdrawnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  withdrawn?: boolean;
}

/** Gavel lot withdrawn row: the lot and whether it is withdrawn. */
export const GavelLotWithdrawnRow = React.forwardRef<HTMLDivElement, GavelLotWithdrawnRowProps>(function GavelLotWithdrawnRow(
  { className, item = "Lot ninety eight, pulled by the vendor", note = "Marked on the lot board", withdrawn = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", withdrawn ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{withdrawn ? "Withdrawn" : "Not withdrawn"}</span>
    </div>
  );
});
