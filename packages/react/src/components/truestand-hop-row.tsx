"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandHopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Up and down reading in millimetres. */
  hopMm: number;
  /** Largest reading that counts as true, in millimetres. */
  limitMm: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const num = (n: number) => Number(n.toFixed(2));

/** A hop row. A rim outline with a dashed true line and the rim drawn off centre by the reading, and a line in words (Hop 0.4 mm, within the 0.5 mm limit, or Hop 0.9 mm, 0.4 mm over the 0.5 mm limit). Readings are props from the stand, nothing is advised. */
const TruestandHopRow = React.forwardRef<HTMLDivElement, TruestandHopRowProps>(({ hopMm, limitMm, className, ...props }, ref) => {
  const over = hopMm > limitMm;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[over ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative mx-auto h-16 w-16"><span className="absolute inset-0 rounded-md border-2 border-dashed border-foreground" /><span className="absolute inset-0 rounded-md border-2 border-foreground bg-muted" style={{ transform: `translateY(${Math.min(hopMm * 8, 12)}px)` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{over ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{over ? `Hop ${num(hopMm)} mm, ${num(hopMm - limitMm)} mm over the ${limitMm} mm limit` : `Hop ${num(hopMm)} mm, within the ${limitMm} mm limit`}</p>
    </div>
  );
});
TruestandHopRow.displayName = "TruestandHopRow";

export { TruestandHopRow };
