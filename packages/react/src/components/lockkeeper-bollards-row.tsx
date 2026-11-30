"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockkeeperBollardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bollards in use. */
  inuse: number;
  /** Bollards on the quay. */
  bollards: number;
}


/** A bollards row. A short post for each bollard, solid for one in use and an outline for one free, and a line in words (Bollards 4 of 6 bollards in use). Counts are props from the lock, display only, nothing is advised. */
const LockkeeperBollardsRow = React.forwardRef<HTMLDivElement, LockkeeperBollardsRowProps>(({ inuse, bollards, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(bollards, 24) }, (_, i) => (<li key={i} className={cn("flex h-8 w-4 items-start justify-center rounded-t-full rounded-b-sm border-2 border-foreground", i < inuse ? "bg-foreground" : "bg-card")}><span className="mt-1 block h-0.5 w-3 bg-background" /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bollards ${inuse} of ${bollards} bollards in use`}</p>
    </div>
  );
});
LockkeeperBollardsRow.displayName = "LockkeeperBollardsRow";

export { LockkeeperBollardsRow };
