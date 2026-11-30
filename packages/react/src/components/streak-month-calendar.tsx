"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StreakMonthCalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Year and zero-based month shown. */
  year: number;
  month: number;
  /** Days of the month (1 to 31) that were completed. */
  done: readonly number[];
  /** Today's day number, outlined. */
  today?: number;
  /** Week starts on Monday when true. */
  mondayFirst?: boolean;
  onDayToggle?: (day: number) => void;
}

/** A month of habit days. Done days are solid, today is outlined, and the current streak and total are written above. Pressing a day toggles it. */
const StreakMonthCalendar = React.forwardRef<HTMLDivElement, StreakMonthCalendarProps>(({ year, month, done, today, mondayFirst = true, onDayToggle, className, ...props }, ref) => {
  const n = new Date(year, month + 1, 0).getDate(), first = (new Date(year, month, 1).getDay() + (mondayFirst ? 6 : 0)) % 7;
  const set = new Set(done); let streak = 0; for (let d = today ?? n; d >= 1; d--) { if (set.has(d)) streak++; else if (d !== today) break; }
  const heads = mondayFirst ? ["M", "T", "W", "T", "F", "S", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
  const name = new Date(year, month, 1).toLocaleString("en", { month: "long" });
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="mb-2 flex items-baseline justify-between"><h3 className="text-sm font-semibold text-foreground">{name} {year}</h3><p className="text-xs tabular-nums text-muted-foreground">{streak} day streak · {done.length} of {n}</p></div>
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">{heads.map((h, i) => <span key={i}>{h}</span>)}</div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {Array.from({ length: first }, (_, i) => <span key={"b" + i} />)}
        {Array.from({ length: n }, (_, i) => { const d = i + 1, on = set.has(d); return <button key={d} type="button" aria-pressed={on} aria-label={`${name} ${d}${on ? ", done" : ""}`} aria-current={d === today ? "date" : undefined} onClick={() => onDayToggle?.(d)} className={cn("flex aspect-square items-center justify-center rounded-md text-xs tabular-nums transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary font-medium text-primary-foreground" : "border border-border text-foreground", d === today && "ring-2 ring-foreground ring-offset-1 ring-offset-card")}>{d}</button>; })}
      </div>
    </div>
  );
});
StreakMonthCalendar.displayName = "StreakMonthCalendar";

export { StreakMonthCalendar };
