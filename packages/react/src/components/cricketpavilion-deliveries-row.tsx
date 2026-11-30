"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CricketpavilionDeliveriesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Balls bowled in the over, in order. */
  balls: CricketpavilionBall[];
}

export interface CricketpavilionBall {
  id: string;
  /** Outcome as written, such as 4 or a dot. */
  label: string;
  /** Runs off the ball. */
  runs: number;
  /** Whether a wicket fell on the ball. */
  wicket?: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A ball by ball row. A round mark for each delivery with the outcome inside, a wicket drawn solid, and a line in words (Deliveries 5 balls, 7 runs, 1 wicket). Outcomes are props from the desk, nothing is advised. */
const CricketpavilionDeliveriesRow = React.forwardRef<HTMLDivElement, CricketpavilionDeliveriesRowProps>(({ balls, className, ...props }, ref) => {
  const runs = balls.reduce((a, b) => a + b.runs, 0);
  const w = balls.filter((b) => b.wicket).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex gap-1.5">{balls.map((b) => (<li key={b.id} className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground text-xs font-bold tabular-nums", b.wicket ? "bg-foreground text-card" : "text-foreground")}>{b.wicket ? "W" : b.label}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Deliveries ${plural(balls.length, "ball")}, ${plural(runs, "run")}, ${plural(w, "wicket")}`}</p>
    </div>
  );
});
CricketpavilionDeliveriesRow.displayName = "CricketpavilionDeliveriesRow";

export { CricketpavilionDeliveriesRow };
