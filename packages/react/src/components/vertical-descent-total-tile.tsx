"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VerticalDescentTotalTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  metres?: number;
  runs?: number;
  bestRun?: string;
}

/** Vertical descent total tile: the day's vertical metres, run count and best run. */
export const VerticalDescentTotalTile = React.forwardRef<HTMLDivElement, VerticalDescentTotalTileProps>(function VerticalDescentTotalTile(
  { className, metres = 8450, runs = 14, bestRun = "Powder Bowl, 612 m drop", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Vertical today</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{metres.toLocaleString("en-IN")} m</p>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">{runs} runs</p>
      <p className="mt-2 break-words text-sm text-foreground">Best: {bestRun}</p>
    </div>
  );
});
