"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VisitorLimitChipProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Visitors in the room now. */
  current: number;
  /** Most visitors allowed at once. */
  limit: number;
}

/** A visitor limit chip. One dot per allowed place, filled for each visitor in the room, and a state in words (1 of 2 visitors, 1 more welcome or 2 of 2 visitors, room is full). */
const VisitorLimitChip = React.forwardRef<HTMLDivElement, VisitorLimitChipProps>(({ current, limit, className, ...props }, ref) => {
  const full = current >= limit, over = current > limit;
  const word = over ? `${current} of ${limit} visitors, over the limit` : full ? `${current} of ${limit} visitors, room is full` : `${current} of ${limit} visitors, ${limit - current} more welcome`;
  return (
    <div ref={ref} role="status" className={cn("inline-flex max-w-full items-center gap-2 rounded-md border-2 bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground", full ? "border-foreground" : "border-dashed border-foreground", className)} {...props}>
      <span aria-hidden className="flex shrink-0 gap-1">{Array.from({ length: Math.max(limit, current) }, (_, i) => <span key={i} className={cn("h-3 w-3 rounded-full border-2 border-foreground", i < current && "bg-foreground")} />)}</span>
      <span className="min-w-0 break-words">{word}</span>
    </div>
  );
});
VisitorLimitChip.displayName = "VisitorLimitChip";

export { VisitorLimitChip };
