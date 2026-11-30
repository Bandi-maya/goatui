"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TopScorerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  rank?: number;
  player?: string;
  club?: string;
  goals?: number;
  assists?: number;
  penalties?: number;
}

/** League top scorer row: rank, player, club and goal involvements. */
export const TopScorerRow = React.forwardRef<HTMLDivElement, TopScorerRowProps>(function TopScorerRow(
  { className, rank = 1, player = "Marco Estève", club = "Northgate FC", goals = 17, assists = 6, penalties = 3, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span
        className={cn(
          "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums",
          rank === 1 ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
        )}
        aria-hidden="true"
      >
        {rank}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{player}</p>
        <p className="break-words text-xs text-muted-foreground">{club}{penalties > 0 ? ` · ${penalties} pens` : ""}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold tabular-nums text-foreground">{goals} <span className="text-xs font-normal text-muted-foreground">goals</span></p>
        <p className="text-xs tabular-nums text-muted-foreground">{assists} assists</p>
      </div>
    </div>
  );
});
