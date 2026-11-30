"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseRacksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Racks in use. */
  used: number;
  /** Racks in the shed. */
  racks: number;
}


/** A racks row. A rack frame with bars for each rack, solid for one in use and an outline for a free one, and a line in words (Racks 5 of 8 in use). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseRacksRow = React.forwardRef<HTMLDivElement, SmokehouseRacksRowProps>(({ used, racks, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-4 gap-1.5">{Array.from({ length: Math.min(racks, 16) }, (_, i) => (<li key={i} className={cn("flex h-10 flex-col justify-evenly rounded-md border-2 border-foreground px-1", i < used ? "bg-foreground" : "bg-card")}>{[0, 1, 2].map((b) => (<span key={b} className={cn("block h-0.5 w-full", i < used ? "bg-background" : "bg-foreground")} />))}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Racks ${used} of ${racks} in use`}</p>
    </div>
  );
});
SmokehouseRacksRow.displayName = "SmokehouseRacksRow";

export { SmokehouseRacksRow };
