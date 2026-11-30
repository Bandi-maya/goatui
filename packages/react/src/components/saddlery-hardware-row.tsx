"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryHardwareRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hardware finishes with the units in stock. */
  finishes: SaddleryFitting[];
}

export interface SaddleryFitting {
  id: string;
  /** Finish as written, such as Brass. */
  label: string;
  /** Units in stock. */
  units: number;
}

/** A buckles and rings row. A line for each finish with the count in stock and a tick, or a cross with the word out, and a line in words (Hardware 2 of 3 finishes in stock). Counts are props from the counter, display only, nothing is advised. */
const SaddleryHardwareRow = React.forwardRef<HTMLDivElement, SaddleryHardwareRowProps>(({ finishes, className, ...props }, ref) => {
  const n = finishes.filter((f) => f.units > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{finishes.map((f) => (<li key={f.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", f.units > 0 ? "bg-foreground text-background" : "bg-card")}>{f.units > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</span><span className="flex-1">{f.label}</span><span>{f.units > 0 ? f.units : "out"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{finishes.length === 0 ? "Hardware none listed" : `Hardware ${n} of ${finishes.length} finishes in stock`}</p>
    </div>
  );
});
SaddleryHardwareRow.displayName = "SaddleryHardwareRow";

export { SaddleryHardwareRow };
