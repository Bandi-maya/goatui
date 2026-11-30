"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BracketTeam { name: string; score?: number }
export interface BracketMatch { id: string; a?: BracketTeam; b?: BracketTeam }
export interface BracketRound { name: string; matches: readonly BracketMatch[] }
export interface KnockoutBracketProps extends React.HTMLAttributes<HTMLDivElement> {
  rounds: readonly BracketRound[];
  onMatchSelect?: (id: string) => void;
}

/** Single-elimination bracket in columns. The winner of each match is bold with a tick word for screen readers, and unfilled slots read To be decided. Scrolls sideways on phones. */
const KnockoutBracket = React.forwardRef<HTMLDivElement, KnockoutBracketProps>(({ rounds, onMatchSelect, className, ...props }, ref) => (
  <div ref={ref} className={cn("overflow-x-auto rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex w-max gap-6">
      {rounds.map((r) => (
        <section key={r.name} aria-label={r.name} className="flex w-44 flex-col">
          <h3 className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">{r.name}</h3>
          <ul className="flex flex-1 flex-col justify-around gap-3">
            {r.matches.map((m) => { const w = m.a?.score != null && m.b?.score != null ? (m.a.score > m.b.score ? "a" : m.b.score > m.a.score ? "b" : null) : null;
              const side = (t: BracketTeam | undefined, k: "a" | "b") => <div className={cn("flex items-center justify-between px-2 py-1.5 text-sm", w === k ? "font-semibold text-foreground" : "text-muted-foreground")}><span className="truncate">{t ? t.name : "To be decided"}{w === k && <span className="sr-only"> (winner)</span>}</span><span className="tabular-nums">{t?.score ?? ""}</span></div>;
              return <li key={m.id}><button type="button" onClick={() => onMatchSelect?.(m.id)} className="block w-full overflow-hidden rounded-md border border-border bg-background text-left divide-y divide-border hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{side(m.a, "a")}{side(m.b, "b")}</button></li>; })}
          </ul>
        </section>))}
    </div>
  </div>
));
KnockoutBracket.displayName = "KnockoutBracket";

export { KnockoutBracket };
