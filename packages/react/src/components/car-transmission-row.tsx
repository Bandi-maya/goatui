"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface CarTransmissionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  car?: string;
  note?: string;
  manual?: boolean;
}

/** Car transmission row: whether lessons use a manual or an automatic car. */
export const CarTransmissionRow = React.forwardRef<HTMLDivElement, CarTransmissionRowProps>(function CarTransmissionRow(
  { className, car = "Hatchback for lessons", note = "Same car used for the test", manual = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{car}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", manual ? "border-success/40 bg-success/10 text-success" : "border-primary/40 bg-primary/10 text-primary")}>{manual ? "Manual" : "Automatic"}</span>
    </div>
  );
});
