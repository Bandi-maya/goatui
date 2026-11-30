"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudySummaryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  reviewed?: number;
  /** 0-100 accuracy. */
  accuracy?: number;
  minutes?: number;
  againCount?: number;
}

/** Study session summary tile: cards reviewed, accuracy, minutes, again count. */
export const StudySummaryTile = React.forwardRef<HTMLDivElement, StudySummaryTileProps>(function StudySummaryTile(
  { className, reviewed = 52, accuracy = 86, minutes = 14, againCount = 7, ...props }, ref
) {
  const stats = [
    { label: "Reviewed", value: String(reviewed) },
    { label: "Accuracy", value: `${accuracy}%` },
    { label: "Minutes", value: String(minutes) },
    { label: "Again", value: String(againCount) },
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">Session complete</p>
      <div className="mt-2 grid grid-cols-4 gap-2 text-center">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-muted px-1 py-2">
            <p className="text-base font-semibold tabular-nums text-foreground">{s.value}</p>
            <p className="break-words text-[9px] font-semibold uppercase text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 break-words text-xs text-muted-foreground">
        {againCount > 0 ? `${againCount} cards will come back soon for another pass.` : "Nothing came back for another pass."}
      </p>
    </div>
  );
});
