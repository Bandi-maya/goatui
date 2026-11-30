"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell, money } from "../lib/np-utils";

export interface FundraiserTeam {
  id: string;
  name: string;
  raised: number;
}

export interface FundraiserLeaderboardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  teams: readonly FundraiserTeam[];
  /** Id of the team to mark as yours. */
  highlightId?: string;
  currency?: string;
  title?: string;
}

/** Teams ranked by amount raised. Ties share a rank. */
const FundraiserLeaderboard = React.forwardRef<HTMLDivElement, FundraiserLeaderboardProps>(({ teams, highlightId, currency = "$", title = "Team leaderboard", className, ...props }, ref) => {
  const sorted = [...teams].sort((a, b) => b.raised - a.raised);
  const top = Math.max(1, sorted[0]?.raised ?? 1);
  const rank = (i: number): number => (i > 0 && sorted[i].raised === sorted[i - 1].raised ? rank(i - 1) : i + 1);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <strong className="text-sm">{title}</strong>
      <ol className="mt-3 space-y-3">
        {sorted.map((t, i) => (
          <li key={t.id} className={cn("flex gap-3", t.id === highlightId && "font-semibold")}>
            <span className="w-5 text-sm tabular-nums text-muted-foreground">{rank(i)}</span>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between text-sm"><span className="truncate">{t.name}{t.id === highlightId ? " (your team)" : ""}</span><span className="tabular-nums">{money(t.raised, currency)}</span></div>
              <Meter value={t.raised} max={top} label={`${t.name} raised`} className="mt-1" />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
});
FundraiserLeaderboard.displayName = "FundraiserLeaderboard";

export { FundraiserLeaderboard };
