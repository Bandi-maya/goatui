"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LeagueStandingRowProps extends React.HTMLAttributes<HTMLLIElement> {
  rank: number;
  name: string;
  xp: number;
  /** Whether this row is the learner. */
  you?: boolean;
  /** What happens at the end of the week for this rank. */
  zone?: "promotion" | "safe" | "demotion";
}

const Z = { promotion: "Moves up", safe: "Stays", demotion: "Moves down" };

/** A league row, made for use inside an ordered list. Rank, name, XP, and a zone word (Moves up, Stays, Moves down) with a chevron for up or down. Your own row has a heavy border and a You tag. */
const LeagueStandingRow = React.forwardRef<HTMLLIElement, LeagueStandingRowProps>(({ rank, name, xp, you = false, zone = "safe", className, ...props }, ref) => (
  <li ref={ref} aria-current={you ? "true" : undefined} className={cn("flex min-h-12 w-full max-w-md items-center gap-3 rounded-md border px-3 py-2", you ? "border-2 border-foreground bg-muted" : "border-border", className)} {...props}>
    <span className="w-6 text-center text-sm font-semibold tabular-nums text-foreground">{rank}</span>
    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{name}{you && <span className="ml-2 rounded-md bg-foreground px-1.5 text-xs text-background">You</span>}</span>
    <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">{zone !== "safe" && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={zone === "promotion" ? "M4.5 12.5L10 7l5.5 5.5" : "M4.5 7.5L10 13l5.5-5.5"} /></svg>}{Z[zone]}</span>
    <span className="w-16 shrink-0 text-right text-sm font-semibold tabular-nums text-foreground">{xp} XP</span>
  </li>
));
LeagueStandingRow.displayName = "LeagueStandingRow";

export { LeagueStandingRow };
