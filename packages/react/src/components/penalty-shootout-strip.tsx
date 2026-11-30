"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

export interface ShootoutKick {
  id: string;
  scored: boolean;
}

export interface ShootoutSide {
  team: string;
  kicks: ShootoutKick[];
}

const DEFAULT_HOME: ShootoutSide = {
  team: "Chennai",
  kicks: [
    { id: "h1", scored: true },
    { id: "h2", scored: true },
    { id: "h3", scored: false },
    { id: "h4", scored: true },
  ],
};

const DEFAULT_AWAY: ShootoutSide = {
  team: "Kerala",
  kicks: [
    { id: "a1", scored: true },
    { id: "a2", scored: false },
    { id: "a3", scored: true },
    { id: "a4", scored: false },
  ],
};

/** Penalty shootout strip: per-kick scored/missed dots for both sides. */
export interface PenaltyShootoutStripProps extends React.HTMLAttributes<HTMLDivElement> {
  home?: ShootoutSide;
  away?: ShootoutSide;
}

export const PenaltyShootoutStrip = React.forwardRef<HTMLDivElement, PenaltyShootoutStripProps>(
  function PenaltyShootoutStrip({ className, home = DEFAULT_HOME, away = DEFAULT_AWAY, ...props }, ref) {
    const score = (s: ShootoutSide) => s.kicks.filter((k) => k.scored).length;
    const renderSide = (s: ShootoutSide) => (
      <div className="flex items-center justify-between gap-2">
        <span className="w-14 truncate text-xs font-medium text-foreground">{s.team}</span>
        <span className="flex gap-1.5">
          {s.kicks.map((k) => (
            <span
              key={k.id}
              aria-label={k.scored ? "scored" : "missed"}
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full",
                k.scored ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
              )}
            >
              {k.scored ? <CheckIcon className="h-3 w-3" aria-hidden="true" /> : <XIcon className="h-3 w-3" aria-hidden="true" />}
            </span>
          ))}
        </span>
        <span className="w-4 text-right text-sm font-semibold text-foreground tabular-nums">{score(s)}</span>
      </div>
    );
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          Penalty shootout
        </p>
        <div className="mt-2.5 space-y-2">
          {renderSide(home)}
          {renderSide(away)}
        </div>
      </div>
    );
  }
);

export default PenaltyShootoutStrip;
