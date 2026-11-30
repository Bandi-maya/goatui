"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProduceSeasonTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Produce name. */
  produce: string;
  /** First month in season, 0 for January to 11 for December. */
  from: number;
  /** Last month in season. May be smaller than from when the season wraps the new year. */
  to: number;
  /** Current month, 0 to 11. */
  month: number;
}

const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A seasonal produce tile. A twelve month strip where in-season months are solid with their initials, and a status in words: In season now, Starts in May or Out of season. */
const ProduceSeasonTile = React.forwardRef<HTMLDivElement, ProduceSeasonTileProps>(({ produce, from, to, month, className, ...props }, ref) => {
  const inSeason = (m: number) => (from <= to ? m >= from && m <= to : m >= from || m <= to);
  const now = inSeason(month);
  let next = month;
  for (let i = 1; i <= 12 && !now; i++) { next = (month + i) % 12; if (inSeason(next)) break; }
  const status = now ? "In season now" : `Starts in ${M[next]}`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-foreground">{produce}</p>
        <span className={cn("rounded-md border-2 px-2 py-0.5 text-xs font-semibold", now ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{status}</span>
      </div>
      <ol className="mt-3 grid grid-cols-12 gap-1" aria-label={`${produce} season: ${M[from]} to ${M[to]}`}>
        {M.map((n, i) => (
          <li key={n} aria-label={`${n}${inSeason(i) ? ", in season" : ", out of season"}${i === month ? ", this month" : ""}`} className={cn("flex h-7 items-center justify-center rounded-md border text-xs font-semibold", inSeason(i) ? "border-foreground bg-foreground text-background" : "border-dashed border-border text-muted-foreground", i === month && "ring-2 ring-ring ring-offset-1")}>{n[0]}</li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground">{M[from]} to {M[to]}</p>
    </div>
  );
});
ProduceSeasonTile.displayName = "ProduceSeasonTile";

export { ProduceSeasonTile };
