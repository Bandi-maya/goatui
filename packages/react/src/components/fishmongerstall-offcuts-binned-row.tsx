"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FishmongerstallOffcutsBinnedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  binned?: boolean;
}

/** Fishmongerstall offcuts binned row: the offcuts and whether it is binned. */
export const FishmongerstallOffcutsBinnedRow = React.forwardRef<HTMLDivElement, FishmongerstallOffcutsBinnedRowProps>(function FishmongerstallOffcutsBinnedRow(
  { className, item = "Offcuts, heads and bones", note = "Tipped into the lidded bin", binned = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", binned ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{binned ? "Binned" : "Not binned"}</span>
    </div>
  );
});
