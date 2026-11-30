"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightSeasoningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Months the timber has seasoned. */
  seasoned: number;
  /** Months needed. */
  needed: number;
}


/** A timber seasoning row. A cell for each month needed in rows of twelve, solid with a tick for a month seasoned and an outline for one to go, and a line in words (Seasoning 14 of 24 months). Counts are props from the yard, display only, nothing is advised. */
const WheelwrightSeasoningRow = React.forwardRef<HTMLDivElement, WheelwrightSeasoningRowProps>(({ seasoned, needed, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-12 gap-1">{Array.from({ length: Math.min(needed, 48) }, (_, i) => (<li key={i} className={cn("flex h-5 items-center justify-center rounded-sm border-2 border-foreground", i < seasoned ? "bg-foreground text-background" : "bg-card")}>{i < seasoned ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Seasoning ${seasoned} of ${needed} months`}</p>
    </div>
  );
});
WheelwrightSeasoningRow.displayName = "WheelwrightSeasoningRow";

export { WheelwrightSeasoningRow };
