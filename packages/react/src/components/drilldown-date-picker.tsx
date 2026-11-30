"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";
import { MONTHS, WEEKDAYS, monthMatrix, sameDay, startOfDay } from "../lib/dates";

export interface DrilldownDatePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  /** Dates before this day are disabled. */
  minDate?: Date;
  /** Dates after this day are disabled. */
  maxDate?: Date;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
  /** Marks today. Injectable for tests. */
  today?: Date;
  /** Month shown first when nothing is selected. */
  defaultMonth?: Date;
}

type Level = "days" | "months" | "years";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const press = "transition-transform duration-100 active:scale-[0.97]";

/** Zoom navigation: days, months, then years. Tap the title to zoom out, pick a cell to zoom back in. */
const DrilldownDatePicker = React.forwardRef<HTMLDivElement, DrilldownDatePickerProps>(
  ({ value, defaultValue = null, onValueChange, minDate, maxDate, weekStartsOn = 1, today, defaultMonth, className, ...props }, ref) => {
    const now = React.useMemo(() => startOfDay(today ?? new Date()), [today]);
    const [inner, setInner] = React.useState<Date | null>(defaultValue);
    const sel = value === undefined ? inner : value;
    const start = sel ?? defaultMonth ?? now;
    const [view, setView] = React.useState({ y: start.getFullYear(), m: start.getMonth() });
    const [level, setLevel] = React.useState<Level>("days");
    const decadeStart = Math.floor(view.y / 10) * 10 - 1;

    const nav = (d: number) => {
      if (level === "days") setView((v) => { const t = new Date(v.y, v.m + d, 1); return { y: t.getFullYear(), m: t.getMonth() }; });
      else if (level === "months") setView((v) => ({ ...v, y: v.y + d }));
      else setView((v) => ({ ...v, y: v.y + d * 10 }));
    };
    const title = level === "days" ? `${MONTHS[view.m]} ${view.y}` : level === "months" ? String(view.y) : `${decadeStart} - ${decadeStart + 11}`;
    const disabled = (d: Date) => (!!minDate && d < startOfDay(minDate)) || (!!maxDate && d > startOfDay(maxDate));
    const pick = (d: Date) => {
      if (value === undefined) setInner(d);
      onValueChange?.(d);
    };
    const order = weekStartsOn === 1 ? [1, 2, 3, 4, 5, 6, 0] : [0, 1, 2, 3, 4, 5, 6];
    const cell = (on: boolean, isToday: boolean) =>
      cn("grid h-11 w-full place-items-center rounded-full text-sm tabular-nums disabled:opacity-30", press, ring, on ? "bg-primary font-semibold text-primary-foreground" : isToday ? "border border-primary text-foreground [@media(hover:hover)]:hover:bg-muted" : "text-foreground [@media(hover:hover)]:hover:bg-muted");

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
        <div className="flex items-center justify-between gap-1">
          <button type="button" aria-label="Previous" onClick={() => nav(-1)} className={cn("grid h-11 w-11 place-items-center rounded-full [@media(hover:hover)]:hover:bg-muted", press, ring)}><Chevron dir="left" /></button>
          <button type="button" aria-label={level === "years" ? title : `${title}, zoom out`} disabled={level === "years"} onClick={() => setLevel((l) => (l === "days" ? "months" : "years"))} className={cn("min-h-11 rounded-full px-4 text-sm font-semibold text-foreground [@media(hover:hover)]:hover:bg-muted", press, ring)}>{title}</button>
          <button type="button" aria-label="Next" onClick={() => nav(1)} className={cn("grid h-11 w-11 place-items-center rounded-full [@media(hover:hover)]:hover:bg-muted", press, ring)}><Chevron dir="right" /></button>
        </div>
        {level === "days" && (
          <div className="mt-2 grid grid-cols-7 gap-y-1" role="grid" aria-label={title}>
            {order.map((d) => <span key={d} className="grid h-8 place-items-center text-xs text-muted-foreground" aria-hidden>{WEEKDAYS[d][0]}</span>)}
            {monthMatrix(view.y, view.m, weekStartsOn).flat().map((d, i) => {
              if (d === null) return <span key={i} />;
              const date = new Date(view.y, view.m, d);
              return (
                <button key={i} type="button" role="gridcell" disabled={disabled(date)} aria-selected={sameDay(sel, date)} aria-current={sameDay(now, date) ? "date" : undefined} aria-label={date.toDateString()} onClick={() => pick(date)} className={cell(sameDay(sel, date), sameDay(now, date))}>
                  {d}
                </button>
              );
            })}
          </div>
        )}
        {level === "months" && (
          <div className="mt-2 grid grid-cols-3 gap-2">
            {MONTHS.map((mn, i) => (
              <button key={mn} type="button" aria-label={`${mn} ${view.y}`} aria-current={i === now.getMonth() && view.y === now.getFullYear() ? "date" : undefined} onClick={() => { setView((v) => ({ ...v, m: i })); setLevel("days"); }} className={cell(!!sel && sel.getFullYear() === view.y && sel.getMonth() === i, i === now.getMonth() && view.y === now.getFullYear())}>
                {mn.slice(0, 3)}
              </button>
            ))}
          </div>
        )}
        {level === "years" && (
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Array.from({ length: 12 }, (_, i) => decadeStart + i).map((y) => (
              <button key={y} type="button" onClick={() => { setView((v) => ({ ...v, y })); setLevel("months"); }} className={cell(!!sel && sel.getFullYear() === y, y === now.getFullYear())}>
                {y}
              </button>
            ))}
          </div>
        )}
        <p className="mt-2 text-center text-sm text-muted-foreground" aria-live="polite">
          {sel ? sel.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "No date selected"}
        </p>
      </div>
    );
  }
);
DrilldownDatePicker.displayName = "DrilldownDatePicker";

export { DrilldownDatePicker };
