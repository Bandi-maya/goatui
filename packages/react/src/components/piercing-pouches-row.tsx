"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingPouchesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sterile pouches ready on the shelf. */
  ready: number;
  /** Pouches used today. */
  used: number;
}


/** A sterile pouches row. A grid of pouches, solid for ready and an outline for used, and a line in words (Pouches 14 ready, 3 used). Counts are props from the desk, display only, nothing is advised. */
const PiercingPouchesRow = React.forwardRef<HTMLDivElement, PiercingPouchesRowProps>(({ ready, used, className, ...props }, ref) => {
  const total = Math.min(ready + used, 40);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-6 w-4 rounded-md border-2 border-foreground", i < ready ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pouches ${ready} ready, ${used} used`}</p>
    </div>
  );
});
PiercingPouchesRow.displayName = "PiercingPouchesRow";

export { PiercingPouchesRow };
