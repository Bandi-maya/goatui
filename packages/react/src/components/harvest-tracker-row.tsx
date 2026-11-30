"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HarvestTrackerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  crop: string;
  /** Picked so far. */
  picked: number;
  /** Expected for the season. */
  expected: number;
  unit?: string;
  /** Last pick as text. */
  lastPick?: string;
  /** Whether it is ripe now. */
  ready?: boolean;
  onLog?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A crop's harvest so far against the season target. The number picked, a bar with the target tick, a Ready to pick tag with a mark when ripe, and a Log pick button. */
const HarvestTrackerRow = React.forwardRef<HTMLDivElement, HarvestTrackerRowProps>(({ crop, picked, expected, unit = "kg", lastPick, ready, onLog, className, ...props }, ref) => {
  const pct = expected > 0 ? Math.min(100, Math.round((picked / expected) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", ready ? "border-foreground border-2" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{crop}{ready && <span className="ml-2 rounded-md border border-foreground px-1.5 text-xs">Ready to pick</span>}</p>
        <p className="shrink-0 text-sm tabular-nums text-foreground"><span className="font-semibold">{picked}</span> of {expected} {unit}</p>
      </div>
      <div role="img" aria-label={`${pct} percent of the season target`} className="mt-2 h-3 overflow-hidden rounded-md border-2 border-foreground"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <div className="mt-2 flex items-center justify-between gap-2"><p className="text-xs text-muted-foreground">{lastPick ? `Last pick ${lastPick}.` : "Nothing picked yet."} {pct}% of target.</p>{onLog && <button type="button" onClick={onLog} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Log pick</button>}</div>
    </div>
  );
});
HarvestTrackerRow.displayName = "HarvestTrackerRow";

export { HarvestTrackerRow };
