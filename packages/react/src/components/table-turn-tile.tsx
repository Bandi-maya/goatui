"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TableTurnTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Average minutes from seat to leave. */
  average: number;
  /** Target minutes. */
  target: number;
  /** Tables turned today. */
  turns: number;
  /** Tables seated now. */
  seated: number;
  /** Tables in the room. */
  tables: number;
}

/** A table turn time tile. The average in minutes, how far from the target in words (5 min over, on target, 3 min under), the turns so far, and a row of table squares with seated ones filled and counted. */
const TableTurnTile = React.forwardRef<HTMLDivElement, TableTurnTileProps>(({ average, target, turns, seated, tables, className, ...props }, ref) => {
  const d = average - target, msg = d === 0 ? "On target" : d > 0 ? `${d} min over target` : `${-d} min under target`;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Table turn time</p>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{average}<span className="ml-1 text-sm font-normal text-muted-foreground">min</span></p>
      <p className="text-sm font-semibold text-foreground">{d > 0 && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{msg}</p>
      <p className="text-xs text-muted-foreground">{turns} turns today, target {target} min</p>
      <div className="mt-3 flex flex-wrap gap-1" role="img" aria-label={`${seated} of ${tables} tables seated`}>{Array.from({ length: tables }, (_, i) => <span key={i} className={cn("h-5 w-5 rounded-sm border-2 border-foreground", i < seated ? "bg-foreground" : "border-dashed")} />)}</div>
      <p className="mt-1 text-xs text-foreground">{seated} of {tables} tables seated</p>
    </div>
  );
});
TableTurnTile.displayName = "TableTurnTile";

export { TableTurnTile };
