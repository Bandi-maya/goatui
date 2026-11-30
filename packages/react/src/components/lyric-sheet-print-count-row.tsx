"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LyricSheetPrintCountRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  piece?: string;
  printed?: number;
  needed?: number;
}

/** Lyric sheet print count row: copies printed against the copies needed, warning when short. */
export const LyricSheetPrintCountRow = React.forwardRef<HTMLDivElement, LyricSheetPrintCountRowProps>(function LyricSheetPrintCountRow(
  { className, piece = "Christmas carol lyric sheet", printed = 40, needed = 52, ...props }, ref
) {
  const short = Math.max(0, needed - printed);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{piece}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{printed} printed of {needed} needed</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums", short === 0 ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{short === 0 ? "Enough" : `${short} short`}</span>
    </div>
  );
});
