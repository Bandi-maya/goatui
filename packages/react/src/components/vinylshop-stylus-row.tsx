"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VinylshopStylusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours played on the stylus. */
  hours: number;
  /** Rated hours, set by the parent. */
  rated: number;
}


/** A stylus hours row. A bar filled to the hours played with a tall mark at the rated hours, and a line in words (Stylus 320 of 500 hours). Hours are props from the counter, display only, nothing is advised. */
const VinylshopStylusRow = React.forwardRef<HTMLDivElement, VinylshopStylusRowProps>(({ hours, rated, className, ...props }, ref) => {
  const max = Math.max(hours, rated, 1) * 1.15;
  const past = hours > rated;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="relative h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(hours / max) * 100}%` }} /><span className="absolute -bottom-1.5 -top-1.5 border-l-4 border-foreground" style={{ left: `${(rated / max) * 100}%` }} /></span>
        <span className="shrink-0">{`${hours} h`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{past ? `Stylus ${hours} hours, ${hours - rated} past the ${rated} rated` : `Stylus ${hours} of ${rated} hours`}</p>
    </div>
  );
});
VinylshopStylusRow.displayName = "VinylshopStylusRow";

export { VinylshopStylusRow };
