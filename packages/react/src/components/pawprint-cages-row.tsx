"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintCagesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Drying cages in use. */
  inUse: number;
  /** Drying cages in the parlour. */
  cages: number;
}


/** A drying cages row. A small cage with bars for each cage, solid for one in use and an outline for a free one, and a line in words (Cages 3 of 8 in use). Counts are props from the floor, display only, nothing is advised. */
const PawprintCagesRow = React.forwardRef<HTMLDivElement, PawprintCagesRowProps>(({ inUse, cages, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-4 gap-1.5">{Array.from({ length: Math.min(cages, 16) }, (_, i) => (<li key={i} className={cn("flex h-10 items-center justify-evenly rounded-md border-2 border-foreground", i < inUse ? "bg-foreground" : "bg-card")}>{[0, 1, 2].map((b) => (<span key={b} className={cn("block h-6 w-0.5", i < inUse ? "bg-background" : "bg-foreground")} />))}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cages ${inUse} of ${cages} in use`}</p>
    </div>
  );
});
PawprintCagesRow.displayName = "PawprintCagesRow";

export { PawprintCagesRow };
