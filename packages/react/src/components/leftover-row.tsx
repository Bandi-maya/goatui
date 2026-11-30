"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LeftoverRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  dish: string;
  portions: number;
  /** Days since it was cooked. */
  daysOld: number;
  /** Days it stays good in the fridge. */
  keepDays?: number;
  onEat?: () => void;
  onFreeze?: () => void;
  onBin?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A leftover in the fridge. The dish, portions, how old it is, and a verdict in words: Fine, Eat today, or Bin it, with a mark for the last two. The buttons change with the verdict: Eat and Freeze while fine, Eat and Freeze when it is the last day, Bin when it is too old. */
const LeftoverRow = React.forwardRef<HTMLLIElement, LeftoverRowProps>(({ dish, portions, daysOld, keepDays = 3, onEat, onFreeze, onBin, className, ...props }, ref) => {
  const left = keepDays - daysOld, state = left < 0 ? "bin" : left === 0 ? "today" : "fine";
  return (
    <li ref={ref} className={cn("w-full max-w-md rounded-md border bg-card p-3", state === "fine" ? "border-border" : "border-2 border-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{dish}</p><p className="shrink-0 text-xs tabular-nums text-muted-foreground">{portions} portion{portions === 1 ? "" : "s"}</p></div>
      <p className="mt-0.5 text-xs text-muted-foreground">Cooked {daysOld === 0 ? "today" : `${daysOld} day${daysOld === 1 ? "" : "s"} ago`}. <span className="font-semibold text-foreground">{state === "bin" ? <><span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>Past {keepDays} days, bin it</> : state === "today" ? <><span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>Eat today</> : `Fine for ${left} more day${left === 1 ? "" : "s"}`}</span></p>
      <div className="mt-2 flex gap-2">
        {state !== "bin" && onEat && <button type="button" onClick={onEat} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Eat one</button>}
        {state !== "bin" && onFreeze && <button type="button" onClick={onFreeze} className={cn("min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Freeze</button>}
        {state === "bin" && onBin && <button type="button" onClick={onBin} className={cn("min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Bin it</button>}
      </div>
    </li>
  );
});
LeftoverRow.displayName = "LeftoverRow";

export { LeftoverRow };
