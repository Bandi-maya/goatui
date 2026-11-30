"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FantasyBreakdown {
  label: string;
  pts: number;
}

const DEFAULT_BREAKDOWN: FantasyBreakdown[] = [
  { label: "Goal", pts: 8 },
  { label: "Assist", pts: 5 },
  { label: "Clean sheet", pts: 4 },
  { label: "Yellow", pts: -1 },
];

/** Fantasy points earned by a pick, with per-action breakdown. */
export interface FantasyPointsTileProps extends React.HTMLAttributes<HTMLDivElement> {
  player?: string;
  totalPts?: number;
  breakdown?: FantasyBreakdown[];
  rankLabel?: string;
}

export const FantasyPointsTile = React.forwardRef<HTMLDivElement, FantasyPointsTileProps>(
  function FantasyPointsTile(
    {
      className,
      player = "Chhangte",
      totalPts = 16,
      breakdown = DEFAULT_BREAKDOWN,
      rankLabel = "top 8% this round",
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">Fantasy pick</p>
            <h4 className="font-serif text-lg text-foreground">{player}</h4>
          </div>
          <div className="text-right">
            <p className="font-serif text-2xl text-primary tabular-nums">{totalPts}</p>
            <p className="text-[10px] text-muted-foreground">pts</p>
          </div>
        </div>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-2.5 space-y-1.5">
          {breakdown.map((b) => (
            <li key={b.label} className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{b.label}</span>
              <span className={cn("font-medium tabular-nums", b.pts < 0 ? "text-destructive" : "text-foreground")}>
                {b.pts > 0 ? `+${b.pts}` : b.pts}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-[11px] text-success">{rankLabel}</p>
      </div>
    );
  }
);

export default FantasyPointsTile;
