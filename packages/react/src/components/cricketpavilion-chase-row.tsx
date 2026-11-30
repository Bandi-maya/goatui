"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionChaseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Runs to win. */
  target: number;
  /** Runs scored so far. */
  scored: number;
  /** Balls left in the innings. */
  ballsLeft: number;
}


/** A run chase row. Three cells for the target, the runs still needed and the balls left, and a line in words (Chase need 54 from 36 balls, or Chase target reached). Numbers are props from the desk, nothing is advised. */
const CricketpavilionChaseRow = React.forwardRef<HTMLDivElement, CricketpavilionChaseRowProps>(({ target, scored, ballsLeft, className, ...props }, ref) => {
  const need = Math.max(0, target - scored);
  const cell = (k: string, v: number, solid?: boolean) => (<div className={cn("flex-1 rounded-md border-2 border-foreground px-2 py-1 text-center", solid ? "bg-foreground text-card" : "text-foreground")}><p className="text-base font-bold tabular-nums">{v}</p><p className="text-xs font-semibold">{k}</p></div>);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1.5">{cell("target", target)}{cell("need", need, true)}{cell("balls left", ballsLeft)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{need === 0 ? "Chase target reached" : `Chase need ${need} from ${ballsLeft} balls`}</p>
    </div>
  );
});
CricketpavilionChaseRow.displayName = "CricketpavilionChaseRow";

export { CricketpavilionChaseRow };
