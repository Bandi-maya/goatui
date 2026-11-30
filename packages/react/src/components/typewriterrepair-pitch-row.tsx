"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairPitchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Characters per inch, 10 for pica and 12 for elite. */
  cpi: number;
  /** Inches drawn. Defaults to 6. */
  inches?: number;
}


/** A type pitch row. A line of character boxes across the inches with an inch mark between groups, and a line in words (Pitch 12 characters per inch, 72 across 6 inches). Values are props from the bench, display only, nothing is advised. */
const TypewriterrepairPitchRow = React.forwardRef<HTMLDivElement, TypewriterrepairPitchRowProps>(({ cpi, inches = 6, className, ...props }, ref) => {
  const n = Math.min(Math.round(cpi * inches), 96);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-y-1">{Array.from({ length: n }, (_, i) => (<li key={i} className={cn("h-5 rounded-sm border-2 border-foreground bg-card", (i + 1) % cpi === 0 ? "mr-1.5" : "")} style={{ width: `${Math.max(6, Math.min(14, 250 / Math.max(1, cpi * inches)))}px` }} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pitch ${cpi} characters per inch, ${cpi * inches} across ${inches} ${inches === 1 ? "inch" : "inches"}`}</p>
    </div>
  );
});
TypewriterrepairPitchRow.displayName = "TypewriterrepairPitchRow";

export { TypewriterrepairPitchRow };
