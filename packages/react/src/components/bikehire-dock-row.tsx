"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireDockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bikes in the docks. */
  bikes: number;
  /** Docks at the kiosk. */
  docks: number;
}


/** A kiosk dock row. One cell per dock, filled when a bike sits in it and dashed when empty, and a line in words (Dock 7 of 12 bikes, 5 empty, or Dock full, 12 bikes). Counts are props from the kiosk, nothing is advised. */
const BikehireDockRow = React.forwardRef<HTMLDivElement, BikehireDockRowProps>(({ bikes, docks, className, ...props }, ref) => {
  const b = Math.min(bikes, docks);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: docks }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < b ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{b >= docks ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{b >= docks ? `Dock full, ${docks} bikes` : `Dock ${b} of ${docks} bikes, ${docks - b} empty`}</p>
    </div>
  );
});
BikehireDockRow.displayName = "BikehireDockRow";

export { BikehireDockRow };
