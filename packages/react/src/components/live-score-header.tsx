"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Live match score header: teams, score, minute with pulsing LIVE badge. */
export interface LiveScoreHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  homeTeam?: string;
  awayTeam?: string;
  homeScore?: number;
  awayScore?: number;
  minute?: number;
  competition?: string;
}

export const LiveScoreHeader = React.forwardRef<HTMLDivElement, LiveScoreHeaderProps>(
  function LiveScoreHeader(
    {
      className,
      homeTeam = "Chennai City",
      awayTeam = "Bengaluru FC",
      homeScore = 2,
      awayScore = 1,
      minute = 67,
      competition = "ISL",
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
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="uppercase tracking-[0.06em]">{competition}</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-destructive">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-destructive" aria-hidden="true" />
            LIVE {minute}&prime;
          </span>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="text-right">
            <span aria-hidden="true" className="mx-0 ml-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {homeTeam.slice(0, 2).toUpperCase()}
            </span>
            <p className="text-sm font-medium text-foreground">{homeTeam}</p>
          </div>
          <p className="font-serif text-3xl text-foreground tabular-nums">
            {homeScore} - {awayScore}
          </p>
          <div className="text-left">
            <span aria-hidden="true" className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-warning/10 text-xs font-bold text-warning">
              {awayTeam.slice(0, 2).toUpperCase()}
            </span>
            <p className="text-sm font-medium text-foreground">{awayTeam}</p>
          </div>
        </div>
      </div>
    );
  }
);

export default LiveScoreHeader;
