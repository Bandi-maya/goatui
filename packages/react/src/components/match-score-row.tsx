"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface MatchScoreRowProps extends React.HTMLAttributes<HTMLDivElement> {
  homeTeam?: string;
  awayTeam?: string;
  homeScore?: number;
  awayScore?: number;
  status?: "live" | "final" | "upcoming";
  meta?: string;
}

/** Match scoreboard row: team marks, scores and live/final status. */
export const MatchScoreRow = React.forwardRef<HTMLDivElement, MatchScoreRowProps>(function MatchScoreRow(
  { className, homeTeam = "Sentinels", awayTeam = "Fnatic", homeScore = 9, awayScore = 7, status = "live", meta = "Map 2 - Ascent", ...props }, ref
) {
  const homeWon = status === "final" && homeScore > awayScore;
  const awayWon = status === "final" && awayScore > homeScore;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <InitialsAvatar name={homeTeam} size={28} className="shrink-0 rounded-md" />
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm", homeWon ? "font-semibold text-foreground" : "text-foreground")}>{homeTeam}</p>
        <p className="break-words text-[10px] text-muted-foreground">{meta}</p>
      </div>
      <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">{homeScore}</span>
      <div className="flex shrink-0 flex-col items-center px-1">
        {status === "live" ? (
          <span className="flex items-center gap-1 text-[10px] font-semibold uppercase text-destructive">
            <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-destructive motion-reduce:animate-none" />
            Live
          </span>
        ) : (
          <span className="text-[10px] font-medium uppercase text-muted-foreground">{status}</span>
        )}
      </div>
      <span className="shrink-0 text-base font-semibold tabular-nums text-foreground">{awayScore}</span>
      <div className="min-w-0 flex-1 text-right">
        <p className={cn("break-words text-sm", awayWon ? "font-semibold text-foreground" : "text-foreground")}>{awayTeam}</p>
      </div>
      <InitialsAvatar name={awayTeam} size={28} className="shrink-0 rounded-md" />
    </div>
  );
});
