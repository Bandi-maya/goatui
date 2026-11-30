"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface ScoreTickerMatch {
  league: string;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  /** Short status such as "LIVE 67'", "HT" or "FT". */
  status: string;
  live?: boolean;
}

function MatchCard({ m }: { m: ScoreTickerMatch }) {
  return (
    <figure className="mx-2 flex w-44 shrink-0 flex-col gap-1.5 rounded-md border border-border bg-card px-3 py-2.5 shadow-sm">
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[9px] font-medium uppercase tracking-wide text-muted-foreground">{m.league}</span>
        <span className={cn("flex shrink-0 items-center gap-1 text-[9px] font-bold", m.live ? "text-primary" : "text-muted-foreground")}>
          {m.live && <span className="h-1 w-1 animate-pulse rounded-full bg-primary" aria-hidden="true" />}
          {m.status}
        </span>
      </span>
      <span className="flex items-center justify-between text-xs font-semibold text-foreground">
        <span>{m.home}</span>
        <span className="tabular-nums">
          {m.homeScore} - {m.awayScore}
        </span>
        <span>{m.away}</span>
      </span>
    </figure>
  );
}

export interface ScoreTickerMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  matches: readonly ScoreTickerMatch[];
  /** Scroll speed in px/s. Default 50. */
  speed?: number;
  "aria-label": string;
}

/** Live match scores drifting by; hovering holds the track. */
const ScoreTickerMarquee = React.forwardRef<HTMLElement, ScoreTickerMarqueeProps>(
  ({ matches, speed = 50, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <div className="rounded-md border border-border bg-muted/40 py-1">
        <MarqueeTrack speed={speed} fade className="py-1.5">
          {matches.map((m) => (
            <MatchCard key={m.league + m.home + m.away} m={m} />
          ))}
        </MarqueeTrack>
      </div>
    </section>
  )
);
ScoreTickerMarquee.displayName = "ScoreTickerMarquee";

export { ScoreTickerMarquee };
