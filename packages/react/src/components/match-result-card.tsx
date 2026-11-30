"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/game-utils";

export interface MatchSide {
  name: string;
  score: number;
}

export interface MatchResultCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  home: MatchSide;
  away: MatchSide;
  /** For example "Ascent, 32 min". */
  detail?: string;
  /** For example "Grand final". */
  stage?: string;
}

/** A finished match with both scores. The winner is marked in words. */
const MatchResultCard = React.forwardRef<HTMLDivElement, MatchResultCardProps>(({ home, away, detail, stage, className, ...props }, ref) => {
  const winner = home.score === away.score ? null : home.score > away.score ? "home" : "away";
  const row = (side: MatchSide, key: "home" | "away") => (
    <div className={cn("flex items-center justify-between gap-3", winner && winner !== key && "text-muted-foreground")}>
      <span className="min-w-0 truncate text-sm font-semibold">{side.name}{winner === key ? <span className="ml-2 text-xs font-bold text-success">Winner</span> : null}</span>
      <span className="text-2xl font-bold tabular-nums">{side.score}</span>
    </div>
  );
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
      <span className="text-xs text-muted-foreground">{[stage, "Final"].filter(Boolean).join(" · ")}</span>
      <div className="mt-2 space-y-1">{row(home, "home")}{row(away, "away")}</div>
      {!winner ? <p className="mt-1 text-xs font-semibold text-muted-foreground">Draw</p> : null}
      {detail ? <p className="mt-2 text-xs text-muted-foreground">{detail}</p> : null}
    </div>
  );
});
MatchResultCard.displayName = "MatchResultCard";

export { MatchResultCard };
