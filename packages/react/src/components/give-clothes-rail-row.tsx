"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface GiveClothesRailRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rail?: string;
  note?: string;
  full?: boolean;
}

/** Give clothes rail row: the clothes rail and whether it is full. */
export const GiveClothesRailRow = React.forwardRef<HTMLDivElement, GiveClothesRailRowProps>(function GiveClothesRailRow(
  { className, rail = "Clothes rail, coats and jackets", note = "Hung by size", full = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{rail}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", full ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{full ? "Full" : "Space free"}</span>
    </div>
  );
});
