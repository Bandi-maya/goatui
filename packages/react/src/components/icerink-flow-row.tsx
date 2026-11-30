"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IcerinkFlowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Skating direction shown. */
  direction: "clockwise" | "anticlockwise" | "free";
}


/** A skating direction row. A round arrow around the rink for clockwise or anticlockwise, or a dashed ring for free skate, with the word beside it, and a line in words (Flow clockwise, or Flow anticlockwise, or Flow free skate). The direction is a prop from the desk, display only. */
const IcerinkFlowRow = React.forwardRef<HTMLDivElement, IcerinkFlowRowProps>(({ direction, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 flex items-center gap-3 border-border", className)} {...props}>
    <svg aria-hidden viewBox="0 0 40 40" className={cn("h-10 w-10 shrink-0 text-foreground", direction === "anticlockwise" ? "-scale-x-100" : "")} fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6a14 14 0 1 1-14 14" strokeDasharray={direction === "free" ? "3 4" : undefined} strokeLinecap="round" />{direction === "free" ? null : <path d="M2 14l4 6 6-4" strokeLinecap="round" strokeLinejoin="round" />}</svg>
    <p role="status" className="text-sm font-bold text-foreground">{direction === "free" ? "Flow free skate" : `Flow ${direction}`}</p>
  </div>
));
IcerinkFlowRow.displayName = "IcerinkFlowRow";

export { IcerinkFlowRow };
