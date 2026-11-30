"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeadToHeadBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  homeTeam?: string;
  awayTeam?: string;
  homeWins?: number;
  draws?: number;
  awayWins?: number;
}

/** Head to head comparison bar: historical wins, draws, wins split between two clubs. */
export const HeadToHeadBar = React.forwardRef<HTMLDivElement, HeadToHeadBarProps>(function HeadToHeadBar(
  { className, homeTeam = "Northgate FC", awayTeam = "Harbor United", homeWins = 9, draws = 5, awayWins = 7, ...props }, ref
) {
  const total = homeWins + draws + awayWins;
  const pct = (n: number) => (total > 0 ? (n / total) * 100 : 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <p className="min-w-0 break-words font-medium text-foreground">{homeTeam}</p>
        <p className="shrink-0 text-muted-foreground">Last {total} meetings</p>
        <p className="min-w-0 break-words text-right font-medium text-foreground">{awayTeam}</p>
      </div>
      <div
        className="mt-2 flex h-3 w-full overflow-hidden rounded-full"
        role="img"
        aria-label={`Head to head: ${homeTeam} ${homeWins} wins, ${draws} draws, ${awayTeam} ${awayWins} wins`}
      >
        <div className="h-full bg-primary" style={{ width: `${pct(homeWins)}%` }} />
        <div className="h-full bg-muted-foreground/40" style={{ width: `${pct(draws)}%` }} />
        <div className="h-full bg-warning" style={{ width: `${pct(awayWins)}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-xs tabular-nums">
        <span className="font-semibold text-primary">{homeWins} wins</span>
        <span className="text-muted-foreground">{draws} draws</span>
        <span className="font-semibold text-warning">{awayWins} wins</span>
      </div>
    </div>
  );
});
