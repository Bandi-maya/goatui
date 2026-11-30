"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingGaugeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gauge number. */
  gauge: number;
  /** Thickness in millimetres. */
  mm: number;
}


/** A jewellery gauge row. A line drawn at the thickness in millimetres with the gauge at the left, and a line in words (Gauge 16 g, 1.2 mm). The numbers are props from the desk, nothing is advised. */
const PiercingGaugeRow = React.forwardRef<HTMLDivElement, PiercingGaugeRowProps>(({ gauge, mm, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-xs font-bold tabular-nums text-foreground">
        <span className="w-10 shrink-0">{`${gauge} g`}</span>
        <span className="flex h-8 flex-1 items-center"><span className="block w-full rounded-md bg-foreground" style={{ height: `${Math.max(2, Math.min(32, mm * 6))}px` }} /></span>
        <span className="w-14 shrink-0 text-right">{`${mm} mm`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Gauge ${gauge} g, ${mm} mm`}</p>
    </div>
  );
});
PiercingGaugeRow.displayName = "PiercingGaugeRow";

export { PiercingGaugeRow };
