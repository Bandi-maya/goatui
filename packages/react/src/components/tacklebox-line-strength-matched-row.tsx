"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TackleboxLineStrengthMatchedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  matched?: boolean;
}

/** Tacklebox line strength matched row: the line strength and whether it is matched. */
export const TackleboxLineStrengthMatchedRow = React.forwardRef<HTMLDivElement, TackleboxLineStrengthMatchedRowProps>(function TackleboxLineStrengthMatchedRow(
  { className, item = "Line, ten pound breaking strain", note = "Matched to the rod", matched = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", matched ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{matched ? "Matched" : "Not matched"}</span>
    </div>
  );
});
