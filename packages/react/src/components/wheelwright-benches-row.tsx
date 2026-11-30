"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightBenchesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Benches in use. */
  inUse: number;
  /** Benches in the shop. */
  benches: number;
}


/** A benches row. A bench with two legs for each bench, with a block on top for one in use and a bare top for a free one, and a line in words (Benches 3 of 5 in use). Counts are props from the shop, display only, nothing is advised. */
const WheelwrightBenchesRow = React.forwardRef<HTMLDivElement, WheelwrightBenchesRowProps>(({ inUse, benches, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(benches, 10) }, (_, i) => (<li key={i} className="flex w-12 flex-col items-center"><span className={cn("mb-0.5 block h-4 w-6 rounded-sm border-2 border-foreground", i < inUse ? "bg-foreground" : "border-transparent")} /><span className="block h-1.5 w-full rounded-sm bg-foreground" /><span className="flex w-full justify-between px-1"><span className="block h-4 w-1 bg-foreground" /><span className="block h-4 w-1 bg-foreground" /></span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Benches ${inUse} of ${benches} in use`}</p>
    </div>
  );
});
WheelwrightBenchesRow.displayName = "WheelwrightBenchesRow";

export { WheelwrightBenchesRow };
