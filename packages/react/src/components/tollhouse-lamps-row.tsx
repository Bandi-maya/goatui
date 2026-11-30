"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseLampsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lamps lit. */
  lit: number;
  /** Lamps on the span. */
  lamps: number;
}


/** A lamps row. A lamp on a post for each lamp, solid for one lit and an outline for one not lit, and a line in words (Lamps 5 of 6 lit). Counts are props from the log, display only, nothing is advised. */
const TollhouseLampsRow = React.forwardRef<HTMLDivElement, TollhouseLampsRowProps>(({ lit, lamps, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around">{Array.from({ length: Math.min(lamps, 10) }, (_, i) => (<li key={i} className="flex flex-col items-center"><span className={cn("block h-4 w-4 rounded-full border-2 border-foreground", i < lit ? "bg-foreground" : "bg-card")} /><span className="block h-6 w-0.5 bg-foreground" /></li>))}</ul>
      <span aria-hidden className="mt-0 block h-1 rounded-sm bg-foreground" />
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Lamps ${lit} of ${lamps} lit`}</p>
    </div>
  );
});
TollhouseLampsRow.displayName = "TollhouseLampsRow";

export { TollhouseLampsRow };
