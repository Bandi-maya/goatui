"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NapTimerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elapsedMin?: number;
  averageNapMin?: number;
  startedAt?: string;
  onWake?: () => void;
}

/** Nap timer card: elapsed nap time against the baby's average nap. */
export const NapTimerCard = React.forwardRef<HTMLDivElement, NapTimerCardProps>(function NapTimerCard(
  { className, elapsedMin = 42, averageNapMin = 75, startedAt = "1:15 PM", onWake, ...props }, ref
) {
  const hrs = Math.floor(elapsedMin / 60);
  const mins = elapsedMin % 60;
  const over = elapsedMin > averageNapMin;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4 text-center", className)} {...props}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Nap started {startedAt}</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{hrs > 0 ? `${hrs}h ` : ""}{mins}m</p>
      <p className={cn("mt-0.5 text-xs", over ? "font-medium text-warning" : "text-muted-foreground")}>
        {over ? `${elapsedMin - averageNapMin}m past the usual nap` : `usual nap is about ${averageNapMin}m`}
      </p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={averageNapMin} aria-valuenow={Math.min(elapsedMin, averageNapMin)} aria-label="Nap elapsed vs average" className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", over ? "bg-warning" : "bg-primary")} style={{ width: `${Math.min(100, (elapsedMin / averageNapMin) * 100)}%` }} />
      </div>
      <button type="button" onClick={onWake} className={cn("mt-3 w-full rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
        Baby woke up
      </button>
    </div>
  );
});
