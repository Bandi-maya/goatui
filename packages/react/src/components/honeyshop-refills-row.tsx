"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopRefillsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Litres left in the refill tap tank. */
  level: number;
  /** Litres the tank holds. */
  capacity: number;
}


/** A refill tank row. A tall tank filled to the litres left with ticks at each quarter, and a line in words (Refills 12 of 20 litres left). Litres are props from the counter, display only, nothing is advised. */
const HoneyshopRefillsRow = React.forwardRef<HTMLDivElement, HoneyshopRefillsRowProps>(({ level, capacity, className, ...props }, ref) => {
  const pct = capacity <= 0 ? 0 : Math.min(100, Math.max(0, (level / capacity) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-end gap-3 text-xs font-bold tabular-nums text-foreground">
        <span className="relative block h-20 w-10 rounded-md border-2 border-foreground"><span className="absolute inset-x-0 bottom-0 block rounded-sm bg-foreground" style={{ height: `${pct}%` }} /></span>
        <span className="flex h-20 flex-col justify-between"><span>{`${capacity} L`}</span><span>{`${level} L left`}</span><span>0 L</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Refills ${level} of ${capacity} litres left`}</p>
    </div>
  );
});
HoneyshopRefillsRow.displayName = "HoneyshopRefillsRow";

export { HoneyshopRefillsRow };
