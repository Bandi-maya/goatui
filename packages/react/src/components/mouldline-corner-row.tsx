"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineCornerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gap measured at each corner in millimetres. */
  gaps: number[];
  /** Widest gap in millimetres that counts as joined. */
  limitMm: number;
}


/** A corner join row. One cell per corner with the gap in millimetres and Joined with a tick or Gap with a cross and a dashed outline, and a line in words (1 of 4 corners over the 0.5 mm limit, or All 4 corners within the limit). Gaps are props from the bench, nothing is advised. */
const MouldlineCornerRow = React.forwardRef<HTMLDivElement, MouldlineCornerRowProps>(({ gaps, limitMm, className, ...props }, ref) => {
  const bad = gaps.filter((g) => g > limitMm).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {gaps.map((g, i) => { const o = g > limitMm; return (
          <li key={i} className={cn("rounded-md border-2 bg-card p-3", o ? "border-dashed border-warning" : "border-border")}>
            <span className="block text-xs text-muted-foreground">{`Corner ${i + 1}`}</span>
            <span className="block text-sm font-semibold text-foreground">{`${g} mm`}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o ? "Gap" : "Joined"}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{bad === 0 ? `All ${gaps.length} corners within the ${limitMm} mm limit` : `${bad} of ${gaps.length} corners over the ${limitMm} mm limit`}</p>
    </div>
  );
});
MouldlineCornerRow.displayName = "MouldlineCornerRow";

export { MouldlineCornerRow };
