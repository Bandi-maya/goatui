"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface AlterationMeasurementNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  garment?: string;
  change?: string;
  measurement?: string;
  confirmed?: boolean;
}

/** Alteration measurement note row: the change agreed for a garment, the measurement and whether the customer confirmed it. */
export const AlterationMeasurementNoteRow = React.forwardRef<HTMLDivElement, AlterationMeasurementNoteRowProps>(function AlterationMeasurementNoteRow(
  { className, garment = "Grey wool trousers", change = "Hem taken up", measurement = "3 cm, finished inseam 78 cm", confirmed = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{garment}</p>
        <p className="break-words text-xs text-muted-foreground">{change}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{measurement}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", confirmed ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{confirmed ? "Confirmed" : "To confirm"}</span>
    </div>
  );
});
