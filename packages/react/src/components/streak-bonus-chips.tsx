"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface StreakDay { id: string; /** Day label such as "M". */ label: string; done: boolean; /** Bonus points for this day. */ bonus?: number; today?: boolean }
export interface StreakBonusChipsProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  days: StreakDay[];
  /** Current streak length. */
  streak: number;
}

/** Row of day chips for a streak, with the bonus a day pays. */
export const StreakBonusChips = React.forwardRef<HTMLDivElement, StreakBonusChipsProps>(({ days, streak, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2", className)} {...props}>
    <span className="text-sm font-semibold text-foreground">{label ?? "Streak"}: <span className="tabular-nums">{streak}</span> {streak === 1 ? "day" : "days"}</span>
    <ul className="m-0 flex list-none gap-1.5 p-0">
      {days.map((d) => (
        <li key={d.id} aria-current={d.today ? "date" : undefined} className={cn("grid flex-1 justify-items-center gap-0.5 rounded-xl border px-1 py-2", d.done ? "border-primary bg-primary/10" : "border-border bg-card", d.today && "ring-2 ring-ring")}>
          <span className="text-[11px] font-medium text-muted-foreground">{d.label}</span>
          <span aria-hidden className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[11px]", d.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{d.done ? "\u2713" : ""}</span>
          <span className="text-[11px] font-semibold tabular-nums text-foreground">{d.bonus ? `+${d.bonus}` : "\u00a0"}</span>
          <span className="sr-only">{d.done ? "done" : "not done"}{d.bonus ? `, bonus ${d.bonus} points` : ""}</span>
        </li>
      ))}
    </ul>
  </div>
));
StreakBonusChips.displayName = "StreakBonusChips";
