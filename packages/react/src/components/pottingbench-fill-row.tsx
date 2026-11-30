"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchFillRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Litres of mix used. */
  usedL: number;
  /** Litres in the bag. */
  bagL: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A mix bag row. A bar for the bag with the litres used filled and a line in words (Mix 18 of 40 L used, 22 L left, or Mix 45 L used, 5 L over the 40 L bag). The frame turns to the warning token past the bag. Litres are props from the bench, nothing is advised. */
const PottingbenchFillRow = React.forwardRef<HTMLDivElement, PottingbenchFillRowProps>(({ usedL, bagL, className, ...props }, ref) => {
  const over = usedL > bagL;
  const span = Math.max(usedL, bagL, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(usedL / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(bagL / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Mix ${usedL} L used, ${usedL - bagL} L over the ${bagL} L bag` : `Mix ${usedL} of ${bagL} L used, ${bagL - usedL} L left`}</p>
    </div>
  );
});
PottingbenchFillRow.displayName = "PottingbenchFillRow";

export { PottingbenchFillRow };
