"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BracketMatchTileProps extends React.HTMLAttributes<HTMLDivElement> {
  round?: string;
  topTeam?: string;
  bottomTeam?: string;
  topScore?: number;
  bottomScore?: number;
  topSeed?: number;
  bottomSeed?: number;
}

/** Tournament bracket match tile: seeds, scores and winner highlight. */
export const BracketMatchTile = React.forwardRef<HTMLDivElement, BracketMatchTileProps>(function BracketMatchTile(
  { className, round = "Semifinal", topTeam = "Sentinels", bottomTeam = "Fnatic", topScore = 2, bottomScore = 1, topSeed = 1, bottomSeed = 4, ...props }, ref
) {
  const topWon = topScore > bottomScore;
  return (
    <div ref={ref} className={cn("w-full max-w-[220px] overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      <p className="border-b border-border bg-muted px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{round}</p>
      {[
        { name: topTeam, score: topScore, seed: topSeed, won: topWon },
        { name: bottomTeam, score: bottomScore, seed: bottomSeed, won: !topWon },
      ].map((t, i) => (
        <div key={t.name} className={cn("flex items-center gap-2 px-3 py-2", i === 0 && "border-b border-border", t.won && "bg-success/5")}>
          <span className="w-4 shrink-0 text-[10px] tabular-nums text-muted-foreground">#{t.seed}</span>
          <span className={cn("min-w-0 flex-1 break-words text-sm", t.won ? "font-semibold text-foreground" : "text-muted-foreground")}>{t.name}</span>
          <span className={cn("shrink-0 text-sm font-semibold tabular-nums", t.won ? "text-foreground" : "text-muted-foreground")}>{t.score}</span>
          {t.won && (
            <svg viewBox="0 0 24 24" className="size-3 shrink-0 fill-success" aria-label="Winner"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
          )}
        </div>
      ))}
    </div>
  );
});
