"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GameLeaderboardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  rank: number;
  name: string;
  score: number;
  /** Places gained since last update. Negative means lost. */
  change?: number;
  /** Marks the row as the current player. */
  you?: boolean;
}

/** A leaderboard row with a rank change in words and an arrow. */
const GameLeaderboardRow = React.forwardRef<HTMLDivElement, GameLeaderboardRowProps>(({ rank, name, score, change = 0, you, className, ...props }, ref) => {
  const move = change > 0 ? `up ${change}` : change < 0 ? `down ${-change}` : "no change";
  return (
    <div ref={ref} role="group" aria-label={`Rank ${rank}, ${name}${you ? " (you)" : ""}, ${score.toLocaleString("en-US")} points, ${move}`} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-xl border bg-card px-3 py-2 text-card-foreground", you ? "border-primary" : "border-border", className)} {...props}>
      <span aria-hidden="true" className="w-8 text-lg font-bold tabular-nums">{rank}</span>
      <span aria-hidden="true" className="min-w-0 flex-1 truncate text-sm font-semibold">{name}{you ? " (you)" : ""}</span>
      <span aria-hidden="true" className="text-sm tabular-nums">{score.toLocaleString("en-US")}</span>
      <span aria-hidden="true" className={cn("w-12 text-right text-xs font-semibold tabular-nums", change > 0 ? "text-success" : change < 0 ? "text-destructive" : "text-muted-foreground")}>{change > 0 ? `▲ ${change}` : change < 0 ? `▼ ${-change}` : "–"}</span>
    </div>
  );
});
GameLeaderboardRow.displayName = "GameLeaderboardRow";

export { GameLeaderboardRow };
