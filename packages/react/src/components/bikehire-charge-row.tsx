"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireChargeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Battery charge in percent. */
  percent: number;
  /** Range the kiosk lists for this charge in kilometres. */
  rangeKm: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** An e-bike battery row. A battery outline filled to the charge with a nub and a line in words (Battery 62%, 31 km listed range). The charge and range are props from the kiosk, nothing is advised. */
const BikehireChargeRow = React.forwardRef<HTMLDivElement, BikehireChargeRowProps>(({ percent, rangeKm, className, ...props }, ref) => {
  const p = Math.min(100, Math.max(0, Math.round(percent)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center"><span className="h-6 flex-1 overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${p}%` }} /></span><span className="h-3 w-1.5 rounded-r-md border-2 border-l-0 border-foreground bg-foreground" /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Battery ${p}%, ${num(rangeKm)} km listed range`}</p>
    </div>
  );
});
BikehireChargeRow.displayName = "BikehireChargeRow";

export { BikehireChargeRow };
