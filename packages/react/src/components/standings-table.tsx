"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StandingRow { id: string; team: string; played: number; won: number; drawn: number; lost: number; gf: number; ga: number; /** Last results, newest last: W, D or L. */ form?: readonly ("W" | "D" | "L")[] }
export interface StandingsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows: readonly StandingRow[];
  /** Positions from the top that qualify. */
  qualify?: number;
  /** Positions from the bottom that are relegated. */
  relegate?: number;
  /** Points for a win and a draw. */
  points?: { win: number; draw: number };
  highlightId?: string;
}

/** League table. Sorted by points, goal difference then goals for. Zones are marked by a left bar and a word for screen readers. Narrow screens drop the goal columns. */
const StandingsTable = React.forwardRef<HTMLDivElement, StandingsTableProps>(({ rows, qualify = 0, relegate = 0, points = { win: 3, draw: 1 }, highlightId, className, ...props }, ref) => {
  const t = rows.map((r) => ({ ...r, pts: r.won * points.win + r.drawn * points.draw, gd: r.gf - r.ga })).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
  return (
    <div ref={ref} className={cn("overflow-x-auto rounded-md border border-border bg-card", className)} {...props}>
      <table className="w-full text-sm tabular-nums">
        <caption className="sr-only">League standings</caption>
        <thead><tr className="border-b border-border text-xs text-muted-foreground"><th scope="col" className="w-8 py-2 pl-3 text-left font-medium">#</th><th scope="col" className="text-left font-medium">Team</th><th scope="col" className="w-8 text-right font-medium">P</th><th scope="col" className="hidden w-8 text-right font-medium sm:table-cell">W</th><th scope="col" className="hidden w-8 text-right font-medium sm:table-cell">D</th><th scope="col" className="hidden w-8 text-right font-medium sm:table-cell">L</th><th scope="col" className="w-10 text-right font-medium">GD</th><th scope="col" className="w-12 pr-3 text-right font-medium">Pts</th></tr></thead>
        <tbody>{t.map((r, i) => { const zone = i < qualify ? "Qualifies" : i >= t.length - relegate ? "Relegated" : ""; return (
          <tr key={r.id} className={cn("border-b border-border last:border-b-0", r.id === highlightId && "bg-muted")}>
            <td className={cn("py-2 pl-3 text-muted-foreground", zone && "border-l-4 border-l-foreground", zone === "Relegated" && "border-l-muted-foreground")}>{i + 1}{zone && <span className="sr-only"> {zone}</span>}</td>
            <th scope="row" className="py-2 text-left font-medium text-foreground">{r.team}</th>
            <td className="text-right text-foreground">{r.played}</td><td className="hidden text-right text-foreground sm:table-cell">{r.won}</td><td className="hidden text-right text-foreground sm:table-cell">{r.drawn}</td><td className="hidden text-right text-foreground sm:table-cell">{r.lost}</td>
            <td className="text-right text-foreground">{r.gd > 0 ? "+" : ""}{r.gd}</td><td className="pr-3 text-right font-semibold text-foreground">{r.pts}</td>
          </tr>); })}</tbody>
      </table>
      {(qualify > 0 || relegate > 0) && <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">{qualify > 0 && "Solid bar: qualifies. "}{relegate > 0 && "Grey bar: relegated."}</p>}
    </div>
  );
});
StandingsTable.displayName = "StandingsTable";

export { StandingsTable };
