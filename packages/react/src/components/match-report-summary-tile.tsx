"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Post-match writeup with the score and scorers, collapsed by default. */
export interface MatchReportSummaryTileProps
  extends React.HTMLAttributes<HTMLDivElement> {
  home?: string;
  away?: string;
  homeScore?: number;
  awayScore?: number;
  scorers?: string[];
  report?: string;
}

export const MatchReportSummaryTile = React.forwardRef<HTMLDivElement, MatchReportSummaryTileProps>(
  function MatchReportSummaryTile(
    {
      className,
      home = "U11 Foxes",
      away = "U11 Kestrels",
      homeScore = 3,
      awayScore = 2,
      scorers = ["Aarav 12'", "Dev 34'", "Vihaan 58'"],
      report = "Two goals down at half-time, the Foxes pressed higher after the break and won it with a late corner. Every player got at least twenty minutes.",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);
    const won = homeScore > awayScore;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Match report</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              won ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {won ? "Win" : homeScore === awayScore ? "Draw" : "Loss"}
          </span>
        </div>
        <p className="mt-2 text-center text-2xl font-semibold tabular-nums text-foreground">
          {home} {homeScore} - {awayScore} {away}
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Scorers: {scorers.join(", ")}
        </p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 w-full rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Hide the report" : "Read the report"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open ? report : "Coach's full writeup is one tap away."}
        </p>
      </div>
    );
  }
);

export default MatchReportSummaryTile;
