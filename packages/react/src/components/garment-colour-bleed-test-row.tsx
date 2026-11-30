"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GarmentColourBleedTestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  test?: string;
  note?: string;
  done?: boolean;
}

/** Garment colour bleed test row: the colour test on a hidden seam and whether it is done. */
export const GarmentColourBleedTestRow = React.forwardRef<HTMLDivElement, GarmentColourBleedTestRowProps>(function GarmentColourBleedTestRow(
  { className, test = "Colour test on the red scarf", note = "Done on a hidden seam", done = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{test}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", done ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{done ? "Done" : "To do"}</span>
    </div>
  );
});
