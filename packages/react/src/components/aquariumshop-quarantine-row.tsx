"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopQuarantineRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days the fish have been in quarantine. */
  days: number;
  /** Shop minimum days, set by the parent. */
  minimum: number;
}


/** A quarantine days row. A cell for each day up to the minimum, solid for days gone with a heavy outline on the last minimum day, and a line in words (Quarantine 9 of 14 days). Days are props from the counter, display only, nothing is advised. */
const AquariumshopQuarantineRow = React.forwardRef<HTMLDivElement, AquariumshopQuarantineRowProps>(({ days, minimum, className, ...props }, ref) => {
  const total = Math.min(Math.max(days, minimum), 30);
  const past = days > minimum;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-0.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 w-5 rounded-md border-2 border-foreground", i < days ? "bg-foreground" : "bg-card", i + 1 === minimum && "border-4")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{past ? `Quarantine ${days} days, ${days - minimum} past the ${minimum} minimum` : `Quarantine ${days} of ${minimum} days`}</p>
    </div>
  );
});
AquariumshopQuarantineRow.displayName = "AquariumshopQuarantineRow";

export { AquariumshopQuarantineRow };
