"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayerStatTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  player?: string;
  club?: string;
  positionLabel?: string;
  appearances?: number;
  goals?: number;
  assists?: number;
  rating?: number;
}

/** Player stat tile: season aggregate numbers and average rating. */
export const PlayerStatTile = React.forwardRef<HTMLDivElement, PlayerStatTileProps>(function PlayerStatTile(
  {
    className,
    player = "Marco Estève",
    club = "Northgate FC",
    positionLabel = "Forward",
    appearances = 26,
    goals = 17,
    assists = 6,
    rating = 7.8,
    ...props
  },
  ref
) {
  const stats = [
    { label: "apps", value: appearances },
    { label: "goals", value: goals },
    { label: "assists", value: assists },
  ];
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="break-words text-sm font-semibold text-foreground">{player}</p>
          <p className="break-words text-xs text-muted-foreground">{club} · {positionLabel}</p>
        </div>
        <div className="shrink-0 rounded-lg bg-success/10 px-2 py-1 text-center">
          <p className="text-sm font-semibold tabular-nums text-success">{rating.toFixed(1)}</p>
          <p className="text-[9px] uppercase tracking-wide text-success">avg rating</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-muted px-2 py-1.5 text-center">
            <p className="text-base font-semibold tabular-nums text-foreground">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
});
