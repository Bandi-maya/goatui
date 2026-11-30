"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GradeGapTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  subject?: string;
  currentGrade?: string;
  targetGrade?: string;
  pointsNeeded?: number;
  advice?: string;
}

/** Grade target gap tile: current vs target grade with the marks to close. */
export const GradeGapTile = React.forwardRef<HTMLDivElement, GradeGapTileProps>(function GradeGapTile(
  {
    className,
    subject = "Physics",
    currentGrade = "B",
    targetGrade = "A",
    pointsNeeded = 9,
    advice = "Two more marks per long question closes the gap.",
    ...props
  },
  ref
) {
  const onTarget = pointsNeeded <= 0;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{subject}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <span className="rounded-md bg-muted px-2 py-1 text-sm font-bold text-muted-foreground">{currentGrade}</span>
        <svg viewBox="0 0 16 10" className="size-4 shrink-0 text-muted-foreground" fill="none" aria-hidden="true">
          <path d="M1 5h13m-3-3 3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="rounded-md bg-primary/10 px-2 py-1 text-sm font-bold text-primary">{targetGrade}</span>
        <span className={cn("ml-auto text-xs font-semibold tabular-nums", onTarget ? "text-success" : "text-warning")}>
          {onTarget ? "on target" : `${pointsNeeded} marks to close`}
        </span>
      </div>
      <p className="mt-2 break-words text-xs leading-relaxed text-muted-foreground">{advice}</p>
    </div>
  );
});
