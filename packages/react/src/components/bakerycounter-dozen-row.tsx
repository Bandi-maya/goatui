"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterDozenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rolls packed in the bag. */
  packed: number;
  /** Rolls in the bag. Defaults to 13, a baker's dozen. */
  size?: number;
}


/** A baker's dozen row. A round roll for each place in the bag, solid when packed and dashed when not, and a line in words (Dozen 9 of 13 packed). The bag size is a prop from the desk, nothing is advised. */
const BakerycounterDozenRow = React.forwardRef<HTMLDivElement, BakerycounterDozenRowProps>(({ packed, size = 13, className, ...props }, ref) => {
  const n = Math.min(packed, size);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(size, 24) }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-full border-2 border-foreground", i < n ? "bg-foreground" : "border-dashed")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n >= size ? `Dozen all ${size} packed` : `Dozen ${n} of ${size} packed`}</p>
    </div>
  );
});
BakerycounterDozenRow.displayName = "BakerycounterDozenRow";

export { BakerycounterDozenRow };
