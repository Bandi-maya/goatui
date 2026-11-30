"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkFramesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Skate aid frames lent. */
  lent: number;
  /** Skate aid frames in the fleet. */
  fleet: number;
}


/** A skate aid frames row. A frame shape for each frame up to twelve, solid when lent and dashed when in, and a line in words (Frames 3 of 8 lent, 5 in, or All 8 frames lent). Counts are props from the desk, display only. */
const IcerinkFramesRow = React.forwardRef<HTMLDivElement, IcerinkFramesRowProps>(({ lent, fleet, className, ...props }, ref) => {
  const l = Math.min(lent, fleet);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5 text-foreground">{Array.from({ length: Math.min(fleet, 12) }, (_, i) => (<svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray={i < l ? undefined : "3 2.5"}><path d="M5 20V8a7 7 0 0 1 14 0v12M5 13h14" strokeLinecap="round" /></svg>))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{l >= fleet ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{l >= fleet ? `All ${fleet} frames lent` : `Frames ${l} of ${fleet} lent, ${fleet - l} in`}</p>
    </div>
  );
});
IcerinkFramesRow.displayName = "IcerinkFramesRow";

export { IcerinkFramesRow };
