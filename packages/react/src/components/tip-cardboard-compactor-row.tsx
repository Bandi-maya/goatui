"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TipCardboardCompactorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  working?: boolean;
}

/** Tip cardboard compactor row: the cardboard compactor and whether it is working. */
export const TipCardboardCompactorRow = React.forwardRef<HTMLDivElement, TipCardboardCompactorRowProps>(function TipCardboardCompactorRow(
  { className, item = "Cardboard compactor", note = "Flatten boxes before loading", working = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", working ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive")}>{working ? "Working" : "Out of order"}</span>
    </div>
  );
});
