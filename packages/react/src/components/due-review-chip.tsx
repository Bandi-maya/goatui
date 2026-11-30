"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DueReviewChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Words due now. */
  due: number;
  /** Words due later today, optional. */
  later?: number;
}

/** A chip that counts reviews due. It says 12 to review (or Nothing to review, which turns it off), with a later count, and a dot-count style badge that is a number, not a colour. Press to start the review. */
const DueReviewChip = React.forwardRef<HTMLButtonElement, DueReviewChipProps>(({ due, later, className, type = "button", disabled, ...props }, ref) => (
  <button ref={ref} type={type} disabled={disabled ?? due === 0} className={cn("inline-flex min-h-11 items-center gap-2 rounded-md border-2 px-3 text-sm font-semibold disabled:border-dashed disabled:border-muted-foreground disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", due > 0 ? "border-foreground bg-foreground text-background" : "", className)} {...props}>
    <span className="tabular-nums">{due}</span><span>{due === 0 ? "Nothing to review" : due === 1 ? "word to review" : "words to review"}</span>{later !== undefined && later > 0 && <span className="text-xs font-normal opacity-80">+{later} later</span>}
  </button>
));
DueReviewChip.displayName = "DueReviewChip";

export { DueReviewChip };
