"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LeagueNightStandingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Team name. */
  team: string;
  /** Position in the table. */
  position: number;
  /** Nights played. */
  played: number;
  /** League points. */
  points: number;
  /** Team average pins per game. */
  average?: number;
  /** Whether this is the viewer's own team. */
  mine?: boolean;
}

const ord = (n: number) => { const t = n % 100; if (t >= 11 && t <= 13) return `${n}th`; return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`; };

/** A league night standing row. Team, the position in words (1st, 2nd, 3rd), nights played, points and the team average. The viewer's own team gets a Your team word and a primary frame. All numbers are props. */
const LeagueNightStandingRow = React.forwardRef<HTMLDivElement, LeagueNightStandingRowProps>(({ team, position, played, points, average, mine = false, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-3", mine ? "border-primary" : "border-border", className)} {...props}>
    <span aria-hidden className="flex h-10 min-w-[2.5rem] shrink-0 items-center justify-center rounded-md border-2 border-border px-1 text-sm font-semibold text-foreground">{position}</span>
    <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{team}</p><p className="text-xs text-muted-foreground">{ord(position)} place, {played} {played === 1 ? "night" : "nights"} played{average !== undefined ? `, average ${average}` : ""}</p>{mine && <p className="text-xs font-semibold text-foreground">Your team</p>}</div>
    <p className="shrink-0 text-right text-sm font-semibold text-foreground">{points} {points === 1 ? "pt" : "pts"}</p>
  </div>
));
LeagueNightStandingRow.displayName = "LeagueNightStandingRow";

export { LeagueNightStandingRow };
