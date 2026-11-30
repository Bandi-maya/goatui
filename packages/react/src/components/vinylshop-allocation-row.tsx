"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopAllocationRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Copies reserved for customers. */
  reserved: number;
  /** Copies in the shop's allocation. */
  allocated: number;
}


/** A release allocation row. A cell for each copy in the allocation, solid when reserved and an outline when free, and a line in words (Allocation 8 of 12 copies reserved). Counts are props from the counter, display only, nothing is advised. */
const VinylshopAllocationRow = React.forwardRef<HTMLDivElement, VinylshopAllocationRowProps>(({ reserved, allocated, className, ...props }, ref) => {
  const total = Math.min(allocated, 40);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 w-6 rounded-sm border-2 border-foreground", i < reserved ? "bg-foreground" : "bg-card")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Allocation ${reserved} of ${allocated} ${allocated === 1 ? "copy" : "copies"} reserved`}</p>
    </div>
  );
});
VinylshopAllocationRow.displayName = "VinylshopAllocationRow";

export { VinylshopAllocationRow };
