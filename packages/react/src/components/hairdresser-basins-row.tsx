"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserBasinsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shampoo basins with their state. */
  basins: HairdresserBasin[];
}

export interface HairdresserBasin {
  id: string;
  /** Basin as written. */
  label: string;
  /** True when a client is at the basin. */
  inUse: boolean;
}

/** A shampoo basins row. A basin shape for each one, filled with the words in use or an outline with the word free, and a line in words (Basins 3, 2 in use, 1 free). States are props from the desk, nothing is advised. */
const HairdresserBasinsRow = React.forwardRef<HTMLDivElement, HairdresserBasinsRowProps>(({ basins, className, ...props }, ref) => {
  const n = basins.filter((b) => b.inUse).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{basins.map((b) => (<li key={b.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><svg viewBox="0 0 28 20" className="h-6 w-9" fill={b.inUse ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"><path d="M3 5h22a11 11 0 0 1-22 0z" /></svg><span>{b.label}</span><span className="font-semibold">{b.inUse ? "in use" : "free"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{basins.length === 0 ? "Basins none listed" : `Basins ${basins.length}, ${n} in use, ${basins.length - n} free`}</p>
    </div>
  );
});
HairdresserBasinsRow.displayName = "HairdresserBasinsRow";

export { HairdresserBasinsRow };
