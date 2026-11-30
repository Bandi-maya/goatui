"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseChambersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Chambers in use. */
  inUse: number;
  /** Chambers in the shed. */
  chambers: number;
}


/** A smoking chambers row. An arched door for each chamber with a chimney line, solid for one in use and an outline for a free one, and a line in words (Chambers 2 of 3 in use). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseChambersRow = React.forwardRef<HTMLDivElement, SmokehouseChambersRowProps>(({ inUse, chambers, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(chambers, 8) }, (_, i) => (<li key={i} className="flex flex-col items-center"><span className="block h-2 w-1.5 bg-foreground" /><span className={cn("block h-9 w-9 rounded-t-full border-2 border-foreground", i < inUse ? "bg-foreground" : "bg-card")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Chambers ${inUse} of ${chambers} in use`}</p>
    </div>
  );
});
SmokehouseChambersRow.displayName = "SmokehouseChambersRow";

export { SmokehouseChambersRow };
