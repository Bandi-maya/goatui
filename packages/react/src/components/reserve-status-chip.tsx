"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReserveStatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  state: "not-met" | "met" | "none";
  /** Gap to the reserve, shown only when not met and the seller allows it. */
  gap?: number;
  currency?: string;
}

/** The reserve state of a lot as a chip. Not met has a dashed outline and an open square, met has a solid fill and a tick, and no reserve says so. The words always show, and the gap is optional. */
const ReserveStatusChip = React.forwardRef<HTMLSpanElement, ReserveStatusChipProps>(({ state, gap, currency = "$", className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-md border-2 px-2 text-xs font-semibold", state === "not-met" ? "border-dashed border-foreground text-foreground" : state === "met" ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground", className)} {...props}>
    {state === "met" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : state === "not-met" ? <span aria-hidden className="h-2.5 w-2.5 rounded-sm border-2 border-current" /> : null}
    {state === "met" ? "Reserve met" : state === "not-met" ? `Reserve not met${gap ? `, ${currency}${gap.toLocaleString("en-US")} to go` : ""}` : "No reserve"}
  </span>
));
ReserveStatusChip.displayName = "ReserveStatusChip";

export { ReserveStatusChip };
