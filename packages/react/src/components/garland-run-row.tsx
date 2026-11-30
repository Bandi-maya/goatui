"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandRunRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tables that get a runner. */
  tables: number;
  /** Length of one runner in metres. */
  runnerMetres: number;
  /** Metres in one roll of greenery. */
  rollMetres: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const num = (n: number) => Number(n.toFixed(1));

/** A runner greenery row. The length the tables need, the rolls to cover it and the metres left over, in words (10 tables at 2.4 m need 24 m, 3 rolls of 10 m, 6 m spare). One cell for each roll. Lengths are props from the plan, nothing is advised. */
const GarlandRunRow = React.forwardRef<HTMLDivElement, GarlandRunRowProps>(({ tables, runnerMetres, rollMetres, className, ...props }, ref) => {
  const need = tables * runnerMetres;
  const rolls = rollMetres > 0 ? Math.ceil(need / rollMetres - 1e-9) : 0;
  const spare = rolls * rollMetres - need;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(30, rolls) }, (_, i) => <span key={i} className="block h-4 w-8 rounded-md border-2 border-foreground bg-foreground" />)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${plural(tables, "table")} at ${num(runnerMetres)} m need ${num(need)} m, ${plural(rolls, "roll")} of ${num(rollMetres)} m, ${num(spare)} m spare`}</p>
    </div>
  );
});
GarlandRunRow.displayName = "GarlandRunRow";

export { GarlandRunRow };
