"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PillsRemainingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Medicine name and strength text. */
  medicine: string;
  /** Pills left in the bottle. */
  remaining: number;
  /** Pills taken each day. */
  perDay: number;
  /** Pills in a full bottle, for the bar. */
  full: number;
}

/** A pills remaining tile. A big count, the days it lasts in words (About 12 days left), a bar against a full bottle and a Refill soon mark when seven days or fewer remain. */
const PillsRemainingTile = React.forwardRef<HTMLDivElement, PillsRemainingTileProps>(({ medicine, remaining, perDay, full, className, ...props }, ref) => {
  const days = perDay > 0 ? Math.floor(remaining / perDay) : 0;
  const soon = days <= 7;
  const pct = Math.min(100, Math.round((remaining / Math.max(1, full)) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-4", soon ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-start justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{medicine}</p>{soon && <p role="status" className="shrink-0 rounded-md border-2 border-foreground bg-foreground px-1.5 py-0.5 text-xs font-semibold text-background">Refill soon</p>}</div>
      <p className="mt-2 text-4xl font-bold tabular-nums text-foreground">{remaining}<span className="ml-1.5 text-sm font-semibold">{remaining === 1 ? "pill left" : "pills left"}</span></p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={full} aria-valuenow={Math.min(remaining, full)} aria-label="Pills left in the bottle" className="mt-3 h-2.5 overflow-hidden rounded-md bg-muted"><div className="h-full rounded-md bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1.5 text-xs font-semibold text-foreground">At {perDay} a day, about {days} {days === 1 ? "day" : "days"} left</p>
    </div>
  );
});
PillsRemainingTile.displayName = "PillsRemainingTile";

export { PillsRemainingTile };
