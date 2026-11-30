"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopOrdersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Web orders waiting to be packed. */
  waiting: number;
  /** Web orders packed. */
  packed: number;
  /** Web orders posted. */
  posted: number;
}


/** A web orders row. Three tiles with a count each, an outline for waiting, a heavy outline for packed and solid for posted, each with its word, and a line in words (Orders 5 waiting, 3 packed, 8 posted). Counts are props from the counter, display only, nothing is advised. */
const VinylshopOrdersRow = React.forwardRef<HTMLDivElement, VinylshopOrdersRowProps>(({ waiting, packed, posted, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-2 text-xs font-bold tabular-nums">
        <li className="flex flex-col items-center rounded-md border-2 border-foreground bg-card py-2 text-foreground"><span className="text-base">{waiting}</span><span className="font-semibold">waiting</span></li>
        <li className="flex flex-col items-center rounded-md border-4 border-foreground bg-card py-2 text-foreground"><span className="text-base">{packed}</span><span className="font-semibold">packed</span></li>
        <li className="flex flex-col items-center rounded-md border-2 border-foreground bg-foreground py-2 text-background"><span className="text-base">{posted}</span><span className="font-semibold">posted</span></li>
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Orders ${waiting} waiting, ${packed} packed, ${posted} posted`}</p>
    </div>
  );
});
VinylshopOrdersRow.displayName = "VinylshopOrdersRow";

export { VinylshopOrdersRow };
