"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BountyBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  points: number;
  /** Days left. Leave out for no deadline. */
  daysLeft?: number;
  /** The bounty was given to an answer. */
  awarded?: boolean;
}

/** A bounty marker. Open bounties show a ring with the points and days left, awarded ones a filled tick and the word Awarded, and ending soon adds words, not only colour. */
const BountyBadge = React.forwardRef<HTMLSpanElement, BountyBadgeProps>(({ points, daysLeft, awarded = false, className, ...props }, ref) => {
  const soon = !awarded && daysLeft !== undefined && daysLeft <= 1;
  return (
    <span ref={ref} className={cn("inline-flex items-center gap-1.5 rounded-md border-2 px-2 py-0.5 text-xs", awarded ? "border-foreground bg-foreground text-background" : "border-foreground bg-card text-foreground", className)} {...props}>
      <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{awarded ? <path d="M4 10.5l4 4 8-9" /> : <><circle cx="10" cy="10" r="6.5" /><path d="M10 7v6M7.5 10h5" /></>}</svg>
      <span className="font-semibold tabular-nums">{awarded ? "Awarded" : "Bounty"} {points}<span className="sr-only"> points</span></span>
      {!awarded && daysLeft !== undefined && <span>{soon ? "Ends soon" : `${daysLeft} days left`}</span>}
    </span>
  );
});
BountyBadge.displayName = "BountyBadge";

export { BountyBadge };
