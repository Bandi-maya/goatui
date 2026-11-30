"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface AccessibilityFeatureChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  feature?: string;
  available?: boolean;
}

/** Accessibility feature chip: a feature of the bus, such as step free boarding, present or not. */
export const AccessibilityFeatureChip = React.forwardRef<HTMLSpanElement, AccessibilityFeatureChipProps>(function AccessibilityFeatureChip(
  { className, feature = "Step free boarding", available = true, ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", available ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground", className)} {...props}>
      <span className={cn("break-words", available ? "" : "line-through")}>{feature}</span>
      {available ? null : <span className="text-[10px] uppercase tracking-wide">Not on this bus</span>}
    </span>
  );
});
