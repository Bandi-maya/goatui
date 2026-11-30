"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CabCardReaderWorkingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  working?: boolean;
}

/** Cab card reader working row: the card reader and whether it is working. */
export const CabCardReaderWorkingRow = React.forwardRef<HTMLDivElement, CabCardReaderWorkingRowProps>(function CabCardReaderWorkingRow(
  { className, item = "Card reader, car 14", note = "Tested with a small payment", working = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", working ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{working ? "Working" : "Not working"}</span>
    </div>
  );
});
