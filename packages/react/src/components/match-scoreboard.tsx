"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScoreRow { id: string; name: string; kills: number; deaths: number; assists: number; /** Team id. */ team: string; isYou?: boolean }
export interface ScoreTeam { id: string; name: string; score: number }
export interface MatchScoreboardProps extends React.HTMLAttributes<HTMLDivElement> {
  teams: readonly ScoreTeam[];
  players: readonly ScoreRow[];
  /** Match clock, already formatted. */
  clock?: string;
}

/** Two-team scoreboard. A header with team scores, then a table per team sorted by kills with KDA. The winner is named in text. */
const MatchScoreboard = React.forwardRef<HTMLDivElement, MatchScoreboardProps>(({ teams, players, clock, className, ...props }, ref) => {
  const top = Math.max(...teams.map((t) => t.score));
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-around border-b border-border p-3 text-center">
        {teams.map((t) => <div key={t.id}><p className="text-xs text-muted-foreground">{t.name}{t.score === top ? " · Leading" : ""}</p><p className="text-3xl font-semibold tabular-nums text-foreground">{t.score}</p></div>)}
        {clock && <p className="text-sm tabular-nums text-muted-foreground">{clock}</p>}
      </div>
      {teams.map((t) => (
        <table key={t.id} className="w-full text-sm"><caption className="sr-only">{t.name}</caption>
          <thead><tr className="text-[11px] uppercase tracking-wide text-muted-foreground"><th scope="col" className="px-3 py-1.5 text-left font-medium">{t.name}</th><th scope="col" className="w-10 text-right font-medium">K</th><th scope="col" className="w-10 text-right font-medium">D</th><th scope="col" className="w-10 pr-3 text-right font-medium">A</th></tr></thead>
          <tbody>{[...players].filter((p) => p.team === t.id).sort((a, b) => b.kills - a.kills).map((p) => <tr key={p.id} className={cn("border-t border-border tabular-nums", p.isYou && "bg-muted")}><th scope="row" className="px-3 py-2 text-left font-normal text-foreground">{p.name}{p.isYou && <span className="ml-1 text-xs text-muted-foreground">(you)</span>}</th><td className="text-right text-foreground">{p.kills}</td><td className="text-right text-foreground">{p.deaths}</td><td className="pr-3 text-right text-foreground">{p.assists}</td></tr>)}</tbody>
        </table>
      ))}
    </div>
  );
});
MatchScoreboard.displayName = "MatchScoreboard";

export { MatchScoreboard };
