"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PastPaperScoreRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  paper?: string;
  takenDate?: string;
  scorePct?: number;
  grade?: string;
  previousPct?: number;
}

/** Past paper score row: one sat paper with percent, grade and trend. */
export const PastPaperScoreRow = React.forwardRef<HTMLDivElement, PastPaperScoreRowProps>(function PastPaperScoreRow(
  {
    className,
    paper = "Maths Paper 2, 2024",
    takenDate = "Sat, 28 Nov",
    scorePct = 68,
    grade = "B",
    previousPct = 61,
    ...props
  },
  ref
) {
  const improved = scorePct >= previousPct;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{paper}</p>
        <p className="break-words text-xs text-muted-foreground">{takenDate}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold tabular-nums text-foreground">
          {scorePct}% <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">{grade}</span>
        </p>
        <p className={cn("text-[10px] tabular-nums", improved ? "text-success" : "text-destructive")}>
          {improved ? "up" : "down"} from {previousPct}%
        </p>
      </div>
    </div>
  );
});
