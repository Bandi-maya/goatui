"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MONTHS, addDays, dateKey, sameDay } from "../lib/dates";

export interface HeatmapCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Calendar year to show. Defaults to the current year. */
  year?: number;
  /** Activity count by day, keyed YYYY-MM-DD. Missing days count as 0. */
  data: Readonly<Record<string, number>>;
  /** Counts at or above each threshold map to levels 1 to 4. */
  thresholds?: readonly [number, number, number, number];
  /** Selected day (controlled). */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null, count: number) => void;
  /** Noun for the aria labels, e.g. "contributions". */
  unit?: string;
}

const LEVEL_CLASS = ["bg-muted", "bg-primary/20", "bg-primary/45", "bg-primary/70", "bg-primary"] as const;
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background";

/** Level 0 to 4 for a count. */
export function heatLevel(count: number, thresholds: readonly [number, number, number, number] = [1, 3, 6, 10]): number {
  let l = 0;
  thresholds.forEach((t, i) => { if (count >= t) l = i + 1; });
  return l;
}

/** A year of activity as week columns. Select a day to read its count. Level colours come from the primary token. */
const HeatmapCalendar = React.forwardRef<HTMLDivElement, HeatmapCalendarProps>(
  ({ year, data, thresholds, value, defaultValue = null, onValueChange, unit = "contributions", className, ...props }, ref) => {
    const y = year ?? new Date().getFullYear();
    const [inner, setInner] = React.useState<Date | null>(defaultValue);
    const sel = value === undefined ? inner : value;
    const { weeks, labels } = React.useMemo(() => {
      const first = new Date(y, 0, 1);
      const start = addDays(first, -((first.getDay() + 6) % 7)); // back to Monday
      const weeks: { date: Date; inYear: boolean }[][] = [];
      const labels: { col: number; text: string }[] = [];
      let prev = -1;
      for (let w = 0; w < 53; w++) {
        const col = Array.from({ length: 7 }, (_, d) => { const date = addDays(start, w * 7 + d); return { date, inYear: date.getFullYear() === y }; });
        const head = col.find((c) => c.inYear);
        if (head && head.date.getMonth() !== prev) { labels.push({ col: w, text: MONTHS[head.date.getMonth()].slice(0, 3) }); prev = head.date.getMonth(); }
        weeks.push(col);
      }
      return { weeks, labels };
    }, [y]);
    const count = (d: Date) => data[dateKey(d)] ?? 0;
    const fmt = (d: Date) => d.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
    const choose = (d: Date) => {
      if (value === undefined) setInner(d);
      onValueChange?.(d, count(d));
    };
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
        <div className="mb-2 flex items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-foreground">Activity {y}</span>
          <span className="text-muted-foreground" aria-live="polite">{sel ? `${count(sel)} on ${fmt(sel)}` : "Select a day"}</span>
        </div>
        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-max">
            <div className="relative ml-8 h-4 text-[11px] text-muted-foreground" aria-hidden>
              {labels.map((l) => <span key={l.col} className="absolute" style={{ left: l.col * 15 }}>{l.text}</span>)}
            </div>
            <div className="flex">
              <div className="grid w-8 grid-rows-7 text-[11px] text-muted-foreground" aria-hidden style={{ gridTemplateRows: "repeat(7, 13px)", rowGap: 2 }}>
                <span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /><span />
              </div>
              <div className="flex gap-[2px]">
                {weeks.map((col, w) => (
                  <div key={w} className="grid gap-[2px]" style={{ gridTemplateRows: "repeat(7, 13px)" }}>
                    {col.map(({ date, inYear }) =>
                      inYear ? (
                        <button key={dateKey(date)} type="button" aria-label={`${fmt(date)}: ${count(date)} ${unit}`} aria-pressed={sameDay(sel, date)} data-level={heatLevel(count(date), thresholds)} onClick={() => choose(date)} className={cn("relative h-[13px] w-[13px] rounded-[3px] after:absolute after:-inset-[1px] after:content-['']", LEVEL_CLASS[heatLevel(count(date), thresholds)], ring, sameDay(sel, date) && "outline outline-2 outline-offset-1 outline-foreground")} />
                      ) : (
                        <span key={dateKey(date)} aria-hidden />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-muted-foreground" aria-hidden>
          <span>Less</span>
          {LEVEL_CLASS.map((c) => <span key={c} className={cn("h-[13px] w-[13px] rounded-[3px]", c)} />)}
          <span>More</span>
        </div>
      </div>
    );
  }
);
HeatmapCalendar.displayName = "HeatmapCalendar";

export { HeatmapCalendar };
