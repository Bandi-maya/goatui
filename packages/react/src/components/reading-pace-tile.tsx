"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Sparkline } from "../lib/stat-shared";

export interface ReadingPaceTileProps extends React.HTMLAttributes<HTMLDivElement> {
  book?: string;
  pagesLeft?: number;
  pagesPerDay?: number;
  /** Pages read per day over the last days. */
  recent?: { value: number }[];
}

/** Reading pace tile: forecast finish date from current pace. */
export const ReadingPaceTile = React.forwardRef<HTMLDivElement, ReadingPaceTileProps>(function ReadingPaceTile(
  { className, book = "The Name of the Wind", pagesLeft = 250, pagesPerDay = 28, recent = [{ value: 12 }, { value: 30 }, { value: 22 }, { value: 40 }, { value: 18 }, { value: 35 }, { value: 28 }], ...props }, ref
) {
  const days = pagesPerDay > 0 ? Math.ceil(pagesLeft / pagesPerDay) : 0;
  const finish = new Date();
  finish.setDate(finish.getDate() + days);
  const finishLabel = finish.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{book}</p>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <div>
          <p className="text-2xl font-semibold tabular-nums text-foreground">{pagesPerDay}<span className="text-sm font-normal text-muted-foreground"> pages/day</span></p>
          <p className="text-xs text-muted-foreground">{pagesLeft} pages left &middot; finish around <span className="font-medium text-foreground">{finishLabel}</span></p>
        </div>
        <Sparkline data={recent} className="h-8 w-20 shrink-0 text-primary" />
      </div>
    </div>
  );
});
