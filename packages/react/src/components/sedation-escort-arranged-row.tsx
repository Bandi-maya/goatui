"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SedationEscortArrangedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  escort?: string;
  note?: string;
  confirmed?: boolean;
}

/** Sedation escort arranged row: the named escort and whether they are confirmed (status only). */
export const SedationEscortArrangedRow = React.forwardRef<HTMLDivElement, SedationEscortArrangedRowProps>(function SedationEscortArrangedRow(
  { className, escort = "Escort: Ravi Kumar", note = "Contact number on file", confirmed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{escort}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", confirmed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{confirmed ? "Confirmed" : "Not named"}</span>
    </div>
  );
});
