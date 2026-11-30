"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MatchReportCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  homeTeam?: string;
  awayTeam?: string;
  homeScore?: number;
  awayScore?: number;
  stats?: { label: string; home: string; away: string }[];
  manOfTheMatch?: string;
}

const DEMO_STATS = [
  { label: "Possession", home: "58%", away: "42%" },
  { label: "Shots (on target)", home: "14 (6)", away: "9 (3)" },
  { label: "Expected goals", home: "1.8", away: "0.7" },
];

/** Match report card: final score, key match stats and player of the match. */
export const MatchReportCard = React.forwardRef<HTMLDivElement, MatchReportCardProps>(function MatchReportCard(
  { className, homeTeam = "Northgate FC", awayTeam = "Harbor United", homeScore = 2, awayScore = 1, stats = DEMO_STATS, manOfTheMatch = "Marco Estève", ...props }, ref
) {
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{homeTeam}</p>
        <p className="shrink-0 rounded-lg bg-muted px-2.5 py-1 text-base font-bold tabular-nums text-foreground">
          {homeScore}-{awayScore}
        </p>
        <p className="min-w-0 flex-1 break-words text-right text-sm font-semibold text-foreground">{awayTeam}</p>
      </div>
      <p className="mt-0.5 text-center text-[10px] uppercase tracking-wide text-muted-foreground">Full time</p>
      <dl className="mt-3 space-y-1.5">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-xs">
            <dd className="w-14 shrink-0 text-right tabular-nums text-foreground">{s.home}</dd>
            <dt className="min-w-0 flex-1 break-words text-center text-muted-foreground">{s.label}</dt>
            <dd className="w-14 shrink-0 tabular-nums text-foreground">{s.away}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 break-words border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
        Player of the match: <span className="font-medium text-foreground">{manOfTheMatch}</span>
      </p>
    </article>
  );
});
