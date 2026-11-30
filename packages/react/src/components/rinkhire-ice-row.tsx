"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireIceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes until the ice reopens. */
  reopenMin: number;
  /** Minutes the resurface takes. */
  resurfaceMin: number;
}


/** An ice reopens row. A strip split into cells for the resurface, cleared one at a time as it runs, and a line in words (Ice reopens in 12 of 15 min, or Ice open). Minutes are props from the counter, nothing is advised. */
const RinkhireIceRow = React.forwardRef<HTMLDivElement, RinkhireIceRowProps>(({ reopenMin, resurfaceMin, className, ...props }, ref) => {
  const open = reopenMin <= 0;
  const n = resurfaceMin > 0 ? Math.min(10, Math.round((Math.max(0, resurfaceMin - reopenMin) / resurfaceMin) * 10)) : 10;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-0.5">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 border-y-2 border-foreground", i === 0 && "rounded-l-md border-l-2", i === 9 && "rounded-r-md border-r-2", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{open ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{open ? "Ice open" : `Ice reopens in ${reopenMin} of ${resurfaceMin} min`}</p>
    </div>
  );
});
RinkhireIceRow.displayName = "RinkhireIceRow";

export { RinkhireIceRow };
