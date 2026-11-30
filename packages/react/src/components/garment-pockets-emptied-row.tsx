"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GarmentPocketsEmptiedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  check?: string;
  note?: string;
  emptied?: boolean;
}

/** Garment pockets emptied row: the pocket check at drop off and whether the pockets are emptied. */
export const GarmentPocketsEmptiedRow = React.forwardRef<HTMLDivElement, GarmentPocketsEmptiedRowProps>(function GarmentPocketsEmptiedRow(
  { className, check = "Pockets checked at drop off", note = "Items handed back to the customer", emptied = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{check}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", emptied ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{emptied ? "Emptied" : "Not emptied"}</span>
    </div>
  );
});
