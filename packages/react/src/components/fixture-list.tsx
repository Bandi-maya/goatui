"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FixtureItem { id: string; /** Group heading such as "Sat 30 Nov". */ day: string; time: string; home: string; away: string; homeScore?: number; awayScore?: number; live?: boolean }
export interface FixtureListProps extends React.HTMLAttributes<HTMLDivElement> {
  fixtures: readonly FixtureItem[];
  /** Only show fixtures that include this team. */
  team?: string;
  onFixtureSelect?: (id: string) => void;
}

/** Fixtures grouped by day. Played games show the score, others the time. Pass team to follow one club. */
const FixtureList = React.forwardRef<HTMLDivElement, FixtureListProps>(({ fixtures, team, onFixtureSelect, className, ...props }, ref) => {
  const rows = team ? fixtures.filter((f) => f.home === team || f.away === team) : fixtures;
  const days = Array.from(new Set(rows.map((f) => f.day)));
  if (!rows.length) return <div ref={ref} className={cn("rounded-md border border-border bg-card p-4 text-center text-sm text-muted-foreground", className)} {...props}>No fixtures.</div>;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {days.map((d) => (
        <section key={d}><h3 className="border-b border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">{d}</h3>
          <ul>{rows.filter((f) => f.day === d).map((f) => { const played = f.homeScore != null && f.awayScore != null; return (
            <li key={f.id} className="border-b border-border last:border-b-0"><button type="button" onClick={() => onFixtureSelect?.(f.id)} className="grid min-h-12 w-full grid-cols-[1fr_4.5rem_1fr] items-center gap-2 px-3 text-sm hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className={cn("truncate text-right text-foreground", f.home === team && "font-semibold")}>{f.home}</span>
              <span className="text-center tabular-nums">{played ? <span className="font-semibold text-foreground">{f.homeScore} - {f.awayScore}</span> : <span className="text-muted-foreground">{f.time}</span>}{f.live && <span className="block text-[10px] font-semibold text-foreground">LIVE</span>}</span>
              <span className={cn("truncate text-left text-foreground", f.away === team && "font-semibold")}>{f.away}</span>
            </button></li>); })}</ul>
        </section>))}
    </div>
  );
});
FixtureList.displayName = "FixtureList";

export { FixtureList };
