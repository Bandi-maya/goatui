"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FixtureTeam { name: string; score?: number; /** Short code such as ARS. */ code?: string }
export type FixtureState = "upcoming" | "live" | "final";
export interface FixtureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  home: FixtureTeam;
  away: FixtureTeam;
  state: FixtureState;
  /** Kick-off text for upcoming ("Sat 17:30") or minute text for live ("67'"). */
  when?: string;
  competition?: string;
  venue?: string;
  onOpen?: () => void;
}

/** One match. Teams stacked with scores right, a status line that says Live, Full time or the kick-off, and the winner set in bold. */
const FixtureCard = React.forwardRef<HTMLDivElement, FixtureCardProps>(({ home, away, state, when, competition, venue, onOpen, className, ...props }, ref) => {
  const win = state === "final" && home.score != null && away.score != null ? (home.score > away.score ? "home" : away.score > home.score ? "away" : null) : null;
  const row = (t: FixtureTeam, side: "home" | "away") => (
    <div className="flex items-center gap-2"><span className="flex h-7 w-9 items-center justify-center rounded-md border border-border text-[10px] font-semibold uppercase text-muted-foreground" aria-hidden>{t.code ?? t.name.slice(0, 3)}</span><span className={cn("flex-1 truncate text-sm text-foreground", win === side && "font-semibold")}>{t.name}</span>{state !== "upcoming" && <span className={cn("w-6 text-right text-lg tabular-nums text-foreground", win === side ? "font-semibold" : "font-normal")}>{t.score ?? 0}</span>}</div>
  );
  const status = state === "live" ? `Live ${when ?? ""}` : state === "final" ? "Full time" : when ?? "Upcoming";
  const Body = (
    <>
      <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground"><span className="truncate">{competition}</span><span className={cn("rounded-md px-1.5 py-0.5 tabular-nums", state === "live" ? "bg-primary font-medium text-primary-foreground" : "border border-border")}>{status}</span></div>
      <div className="space-y-1.5">{row(home, "home")}{row(away, "away")}</div>
      {venue && <p className="mt-2 text-xs text-muted-foreground">{venue}</p>}
    </>
  );
  return onOpen ? <div ref={ref} className={className} {...props}><button type="button" onClick={onOpen} className="block w-full rounded-md border border-border bg-card p-3 text-left hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{Body}</button></div> : <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>{Body}</div>;
});
FixtureCard.displayName = "FixtureCard";

export { FixtureCard };
