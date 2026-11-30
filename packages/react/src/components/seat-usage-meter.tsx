"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { OgUsers } from "./org-extras-shared";

export interface SeatUsageMeterProps {
  used?: number;
  total?: number;
  /** Show the upgrade nudge at or above this fraction. */
  nudgeAt?: number;
  onUpgrade?: () => void;
  className?: string;
}

const SeatUsageMeter = React.forwardRef<HTMLDivElement, SeatUsageMeterProps>(
  ({ used = 12, total = 15, nudgeAt = 0.8, onUpgrade, className }, ref) => {
    const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0;
    const nearFull = total > 0 && used / total >= nudgeAt;

    return (
      <div ref={ref} className={cn("rounded-xl border border-border bg-card p-4", className)}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground"><OgUsers /></span>
            <h3 className="text-sm font-semibold text-foreground">Seats</h3>
          </div>
          <span className="text-xs text-muted-foreground" data-testid="seat-count">{used} of {total} used</span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={used}
          aria-label="Seat usage"
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn("h-full rounded-full", nearFull ? "bg-destructive" : "bg-primary")}
            style={{ width: `${pct}%` }}
          />
        </div>
        {nearFull && onUpgrade ? (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2">
            <p className="text-[11px] text-muted-foreground">Almost out of seats.</p>
            <button
              type="button"
              onClick={onUpgrade}
              className="shrink-0 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              Upgrade plan
            </button>
          </div>
        ) : null}
      </div>
    );
  },
);
SeatUsageMeter.displayName = "SeatUsageMeter";
export { SeatUsageMeter };
