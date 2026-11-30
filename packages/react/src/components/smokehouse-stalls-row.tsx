"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseStallsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Market stalls listed, soonest first. */
  stalls: SmokehouseStall[];
}

export interface SmokehouseStall {
  id: string;
  /** Stall name. */
  label: string;
  /** Day as written, such as 6 Sep. */
  day: string;
}

/** A market stalls row. A striped awning mark for each listed stall with its name and day, the first solid, and a line in words (Stalls 2 listed, next Fri Market 6 Sep). Days are props from the shed, display only, nothing is advised. */
const SmokehouseStallsRow = React.forwardRef<HTMLDivElement, SmokehouseStallsRowProps>(({ stalls, className, ...props }, ref) => {
  const next = stalls[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold text-foreground">{stalls.map((s, i) => (<li key={s.id} className="flex items-center gap-2"><svg aria-hidden viewBox="0 0 24 16" className="h-4 w-6 shrink-0" fill={i === 0 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 3h20v4a3.3 3.3 0 0 1-6.6 0 3.3 3.3 0 0 1-6.6 0A3.3 3.3 0 0 1 2 7z" /><path d="M4 10v4M20 10v4" /></svg><span className="min-w-0 flex-1 truncate">{s.label}</span><span className="tabular-nums">{s.day}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!next ? "Stalls none listed" : `Stalls ${stalls.length} listed, next ${next.label} ${next.day}`}</p>
    </div>
  );
});
SmokehouseStallsRow.displayName = "SmokehouseStallsRow";

export { SmokehouseStallsRow };
