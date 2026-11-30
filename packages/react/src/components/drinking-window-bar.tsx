"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DrinkingWindowBarProps extends Base {
  /** First year to drink. */
  from: number;
  /** Last year to drink. */
  to: number;
  /** Current year, passed in. */
  now: number;
  /** Range shown, for example 2020 to 2045. */
  min: number;
  max: number;
}

/** Bar showing when a bottle is best to drink, with a marker for now. The state is written as a word. */
export const DrinkingWindowBar = React.forwardRef<HTMLDivElement, DrinkingWindowBarProps>(({ from, to, now, min, max, className, label, ...props }, ref) => {
  const span = Math.max(1, max - min);
  const pos = (y: number) => Math.min(100, Math.max(0, ((y - min) / span) * 100));
  const state = now < from ? `Opens ${from}` : now > to ? `Past ${to}` : "Drink now";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><span className="text-sm font-semibold text-foreground">{label ?? "Drinking window"}</span><span className="text-xs font-semibold text-foreground">{state}</span></div>
      <div className="relative mt-3 h-2 rounded-full bg-muted" role="img" aria-label={`Best from ${from} to ${to}. ${state}.`}>
        <span className="absolute top-0 h-2 rounded-full bg-primary" style={{ left: `${pos(from)}%`, width: `${pos(to) - pos(from)}%` }} />
        <span className="absolute -top-1 h-4 w-0.5 rounded bg-foreground" style={{ left: `${pos(now)}%` }} />
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-muted-foreground"><span>{min}</span><span>{from} to {to}</span><span>{max}</span></div>
    </div>
  );
});
DrinkingWindowBar.displayName = "DrinkingWindowBar";
