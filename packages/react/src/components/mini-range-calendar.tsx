"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { addMonths, fmtDate, monthGrid, weekdayNames } from "../lib/cal-utils";

export interface DateRange {
  start?: string;
  end?: string;
}
export interface MiniRangeCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  month?: string;
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange) => void;
  today?: string;
  weekStart?: 0 | 1;
  locale?: string;
}

/** Compact month for picking a date range. The first click sets the start, the second the end (swapped if earlier), and hovering previews the span. */
const MiniRangeCalendar = React.forwardRef<HTMLDivElement, MiniRangeCalendarProps>(
  ({ month, defaultMonth, onMonthChange, value, defaultValue = {}, onValueChange, today, weekStart = 0, locale = "en-US", className, ...props }, ref) => {
    const range = value ?? undefined;
    const [inner, setInner] = React.useState<DateRange>(defaultValue);
    const [m, setM] = React.useState(defaultMonth ?? (defaultValue.start ?? today ?? "2026-01").slice(0, 7));
    const [hover, setHover] = React.useState<string | undefined>();
    const cur = range ?? inner;
    const mon = month ?? m;
    const setMonth = (x: string) => { setM(x); onMonthChange?.(x); };
    const set = (r: DateRange) => { setInner(r); onValueChange?.(r); };
    const click = (d: string) => {
      if (!cur.start || cur.end) set({ start: d });
      else set(d < cur.start ? { start: d, end: cur.start } : { start: cur.start, end: d });
    };
    const preview = cur.start && !cur.end && hover ? (hover < cur.start ? { start: hover, end: cur.start } : { start: cur.start, end: hover }) : cur;
    const lo = preview.start; const hi = preview.end ?? preview.start;
    const days = monthGrid(mon, weekStart);
    const nav = "grid size-7 place-items-center rounded-md text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <div ref={ref} className={cn("w-64 rounded-lg border border-border bg-card p-2 text-card-foreground", className)} {...props}>
        <div className="mb-1 flex items-center justify-between">
          <button type="button" aria-label="Previous month" className={nav} onClick={() => setMonth(addMonths(mon, -1))}>‹</button>
          <span aria-live="polite" className="text-sm font-medium">{fmtDate(`${mon}-01`, { month: "long", year: "numeric" }, locale)}</span>
          <button type="button" aria-label="Next month" className={nav} onClick={() => setMonth(addMonths(mon, 1))}>›</button>
        </div>
        <div role="grid" className="grid grid-cols-7 text-center" onMouseLeave={() => setHover(undefined)}>
          {weekdayNames(weekStart, locale, "narrow").map((n, i) => <div key={i} role="columnheader" className="py-1 text-[10px] text-muted-foreground">{n}</div>)}
          {days.map((d) => {
            const out = d.slice(0, 7) !== mon;
            const edge = d === lo || d === hi;
            const mid = !!lo && !!hi && d > lo && d < hi;
            return (
              <button key={d} type="button" role="gridcell" data-date={d} data-edge={edge || undefined} data-in-range={mid || undefined} aria-selected={edge || mid} aria-current={d === today ? "date" : undefined}
                aria-label={fmtDate(d, { weekday: "long", month: "long", day: "numeric" }, locale)} onClick={() => click(d)} onMouseEnter={() => setHover(d)} onFocus={() => setHover(d)}
                className={cn("h-8 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", out && "text-muted-foreground/50", mid && "bg-primary/15", edge && "rounded-md bg-primary text-primary-foreground", d === today && !edge && "font-semibold text-primary", !edge && !mid && "rounded-md hover:bg-muted")}>
                {Number(d.slice(8))}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
MiniRangeCalendar.displayName = "MiniRangeCalendar";
export { MiniRangeCalendar };
