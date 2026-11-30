"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeatingTableTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Table name or number. */
  table: string;
  /** Seats at the table, 2 to 12. */
  seats: number;
  /** Guests seated. */
  guests: readonly string[];
}

/** A seating table tile. A round table drawn with one dot per seat (solid when taken, hollow when free), the guest names as a list, and a count in words: 5 of 8 seated, or Full. */
const SeatingTableTile = React.forwardRef<HTMLDivElement, SeatingTableTileProps>(({ table, seats, guests, className, ...props }, ref) => {
  const n = Math.max(2, Math.min(12, seats));
  const taken = Math.min(guests.length, n);
  const full = taken >= n;
  const r = 34;
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-center gap-3 rounded-md border border-border bg-card p-3", className)} {...props}>
      <svg role="img" aria-label={`${table}: ${taken} of ${n} seats taken`} viewBox="0 0 100 100" className="h-24 w-24 shrink-0">
        <circle cx="50" cy="50" r="22" className="fill-muted stroke-border" strokeWidth="1.5" />
        <text x="50" y="54" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">{table.replace(/^Table\s*/i, "")}</text>
        {Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={50 + r * Math.cos(a)} cy={50 + r * Math.sin(a)} r="6" strokeWidth="2" className={i < taken ? "fill-foreground stroke-foreground" : "fill-transparent stroke-foreground"} />; })}
      </svg>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-foreground">{table}</p>
          <span className={cn("whitespace-nowrap rounded-md border-2 px-2 py-0.5 text-xs font-semibold", full ? "border-foreground bg-foreground text-background" : "border-dashed border-foreground text-foreground")}>{full ? "Full" : `${taken} of ${n} seated`}</span>
        </div>
        <ul className="mt-1 text-xs text-muted-foreground">{guests.slice(0, n).map((g) => <li key={g} className="break-words">{g}</li>)}</ul>
      </div>
    </div>
  );
});
SeatingTableTile.displayName = "SeatingTableTile";

export { SeatingTableTile };
