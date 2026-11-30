"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HarvestDateChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Days since harvest. 0 is today. */
  daysAgo: number;
}

/** A harvest date chip. Picked today is solid, yesterday and two days are plain, three days or more are dashed, and the words say so (Picked today, Picked 4 days ago). */
const HarvestDateChip = React.forwardRef<HTMLSpanElement, HarvestDateChipProps>(({ daysAgo, className, ...props }, ref) => {
  const d = Math.max(0, Math.round(daysAgo));
  const text = d === 0 ? "Picked today" : d === 1 ? "Picked yesterday" : `Picked ${d} days ago`;
  return (
    <span ref={ref} className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-md border-2 px-2.5 text-sm font-semibold", d === 0 ? "border-foreground bg-foreground text-background" : d <= 2 ? "border-border bg-muted text-foreground" : "border-dashed border-foreground text-foreground", className)} {...props}>
      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4.5" width="14" height="12.5" rx="2" /><path d="M3 8.5h14M7 2.5v3M13 2.5v3" /></svg>
      {text}
    </span>
  );
});
HarvestDateChip.displayName = "HarvestDateChip";

export { HarvestDateChip };
