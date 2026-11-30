"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BloodType = "A" | "B" | "AB" | "O";

export interface BloodGroupChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** ABO type. */
  type: BloodType;
  /** Rhesus positive or negative. */
  positive: boolean;
}

/** A donor blood group chip. The group in large type, for example O-, with the full words next to it (O negative) and the sign drawn as a plus or minus mark. The label reads in full for screen readers. */
const BloodGroupChip = React.forwardRef<HTMLSpanElement, BloodGroupChipProps>(({ type, positive, className, ...props }, ref) => (
  <span ref={ref} aria-label={`Blood group ${type} ${positive ? "positive" : "negative"}`} className={cn("inline-flex max-w-full items-center gap-2 rounded-md border-2 border-primary bg-card px-2 py-1", className)} {...props}>
    <span aria-hidden className="text-lg font-bold text-foreground">{type}{positive ? "+" : "-"}</span>
    <span aria-hidden className="text-xs font-semibold text-foreground">{type} {positive ? "positive" : "negative"}</span>
  </span>
));
BloodGroupChip.displayName = "BloodGroupChip";

export { BloodGroupChip };
