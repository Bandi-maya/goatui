"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoldQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  author?: string;
  position?: number;
  totalHolds?: number;
  copiesInCirculation?: number;
  estimatedWait?: string;
}

/** Hold queue position row: your place in line for a title with estimated wait. */
export const HoldQueueRow = React.forwardRef<HTMLDivElement, HoldQueueRowProps>(function HoldQueueRow(
  {
    className,
    title = "The Clockwork Orchard",
    author = "D. Okafor",
    position = 3,
    totalHolds = 12,
    copiesInCirculation = 4,
    estimatedWait = "about 3 weeks",
    ...props
  },
  ref
) {
  const pct = totalHolds > 0 ? Math.round(((totalHolds - position) / totalHolds) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold tabular-nums text-primary" aria-hidden="true">
          #{position}
        </span>
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{title}</p>
          <p className="break-words text-xs text-muted-foreground">{author} · {copiesInCirculation} copies in circulation</p>
        </div>
        <p className="shrink-0 text-right text-xs text-muted-foreground">
          of {totalHolds} holds<br />wait {estimatedWait}
        </p>
      </div>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={position}
        aria-valuemin={1}
        aria-valuemax={totalHolds}
        aria-label={`Hold position ${position} of ${totalHolds}`}
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});
