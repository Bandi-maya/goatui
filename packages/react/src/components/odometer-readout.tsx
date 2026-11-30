"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OdometerReadoutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value: number;
  unit?: string;
  /** Minimum digit cells. Pads with leading zeros. */
  digits?: number;
}

/** A digit-cell odometer. Read out as one number. */
const OdometerReadout = React.forwardRef<HTMLDivElement, OdometerReadoutProps>(({ value, unit = "km", digits = 6, className, ...props }, ref) => {
  const cells = String(Math.max(0, Math.floor(value))).padStart(digits, "0").split("");
  return (
    <div ref={ref} role="img" aria-label={`Odometer ${Math.floor(value).toLocaleString("en-US")} ${unit}`} className={cn("inline-flex items-center gap-1", className)} {...props}>
      {cells.map((c, i) => <span key={i} aria-hidden="true" className="grid h-10 w-7 place-items-center rounded-md border border-border bg-card font-mono text-xl font-bold tabular-nums text-card-foreground">{c}</span>)}
      <span aria-hidden="true" className="ml-1 text-sm text-muted-foreground">{unit}</span>
    </div>
  );
});
OdometerReadout.displayName = "OdometerReadout";

export { OdometerReadout };
