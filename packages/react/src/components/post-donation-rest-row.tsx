"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PostDonationRestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Minutes of rest left. Zero means done. Supplied by the parent's clock. */
  minutesLeft: number;
  /** Total rest minutes the drive asks for. */
  totalMinutes: number;
}

/** A post donation rest timer row. Minutes left in large type with a bar, a state in words (Rest for 8 more min, Rest done) and a fixed line to have a drink and a snack. The parent keeps the clock. */
const PostDonationRestRow = React.forwardRef<HTMLDivElement, PostDonationRestRowProps>(({ minutesLeft, totalMinutes, className, ...props }, ref) => {
  const done = minutesLeft <= 0;
  const pct = Math.max(0, Math.min(100, Math.round(((totalMinutes - Math.max(0, minutesLeft)) / Math.max(1, totalMinutes)) * 100)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", done ? "border-success" : "border-primary", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-3xl font-bold tabular-nums text-foreground">{Math.max(0, minutesLeft)}<span className="ml-1 text-sm font-semibold">min</span></p><p role="status" className="text-sm font-semibold text-foreground">{done ? "Rest done, take your time getting up" : `Rest for ${minutesLeft} more min`}</p></div>
      <div role="progressbar" aria-label="Rest time elapsed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-2 h-2.5 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs text-muted-foreground">Have a drink and a snack while you rest.</p>
    </div>
  );
});
PostDonationRestRow.displayName = "PostDonationRestRow";

export { PostDonationRestRow };
