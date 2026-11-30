"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CabLicenceDisplayedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  displayed?: boolean;
}

/** Cab licence displayed row: the licence and whether it is displayed. */
export const CabLicenceDisplayedRow = React.forwardRef<HTMLDivElement, CabLicenceDisplayedRowProps>(function CabLicenceDisplayedRow(
  { className, item = "Operator licence, plate and badge", note = "Shown on the rear window", displayed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", displayed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{displayed ? "Displayed" : "Not displayed"}</span>
    </div>
  );
});
