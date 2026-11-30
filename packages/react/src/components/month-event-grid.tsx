"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";
import { addDays, addMonths, arrowDelta, fmtDate, monthGrid, weekdayNames } from "../lib/cal-utils";

export interface MonthEvent {
  id: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  tone?: GoatTone;
  title?: string;
}

export interface MonthEventGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Month shown, YYYY-MM. */
  month: string;
  onMonthChange?: (month: string) => void;
  events?: MonthEvent[];
  /** Selected date. */
  value?: string;
  onValueChange?: (date: string) => void;
  /** Date to mark as today. Not read from the clock so server and client agree. */
  today?: string;
  weekStart?: 0 | 1;
  locale?: string;
  /** Dots shown per day before a count is used. */
  maxDots?: number;
}

/** Month grid with a row of event dots under each day. Arrow keys move between days, and each day reads out its event count. */
const MonthEventGrid = React.forwardRef<HTMLDivElement, MonthEventGridProps>(
  ({ month, onMonthChange, events = [], value, onValueChange, today, weekStart = 0, locale = "en-US", maxDots = 3, className, ...props }, ref) => {
    const days = monthGrid(month, weekStart);
    const names = weekdayNames(weekStart, locale);
    const grid = React.useRef<HTMLDivElement | null>(null);
    const by = new Map<string, MonthEvent[]>();
    events.forEach((e) => by.set(e.date, [...(by.get(e.date) ?? []), e]));
    const inMonth = (d: string) => d.slice(0, 7) === month.slice(0, 7);
    const tabbable = value && days.includes(value) ? value : inMonth(today ?? "") && today ? today : `${month.slice(0, 7)}-01`;
    const key = (e: React.KeyboardEvent, d: string) => {
      const delta = arrowDelta(e.key);
      if (!delta) return;
      e.preventDefault();
      const next = addDays(d, delta);
      if (!inMonth(next)) onMonthChange?.(next.slice(0, 7));
      requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus());
    };
    const nav = "grid size-8 place-items-center rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <div ref={ref} className={cn("rounded-lg border border-border bg-card p-3 text-card-foreground", className)} {...props}>
        <div className="mb-2 flex items-center justify-between">
          <h3 aria-live="polite" className="text-sm font-semibold">{fmtDate(`${month.slice(0, 7)}-01`, { month: "long", year: "numeric" }, locale)}</h3>
          <div className="flex gap-1">
            <button type="button" aria-label="Previous month" className={nav} onClick={() => onMonthChange?.(addMonths(month, -1))}>‹</button>
            <button type="button" aria-label="Next month" className={nav} onClick={() => onMonthChange?.(addMonths(month, 1))}>›</button>
          </div>
        </div>
        <div ref={grid} role="grid" aria-label={fmtDate(`${month.slice(0, 7)}-01`, { month: "long", year: "numeric" }, locale)} className="grid grid-cols-7 gap-px text-center">
          {names.map((n) => <div key={n} role="columnheader" className="py-1 text-xs text-muted-foreground">{n}</div>)}
          {days.map((d) => {
            const list = by.get(d) ?? [];
            const sel = d === value;
            const label = `${fmtDate(d, { weekday: "long", month: "long", day: "numeric" }, locale)}${list.length ? `, ${list.length} event${list.length > 1 ? "s" : ""}` : ""}`;
            return (
              <button key={d} type="button" role="gridcell" data-date={d} data-today={d === today || undefined} aria-selected={sel} aria-current={d === today ? "date" : undefined} aria-label={label}
                tabIndex={d === tabbable ? 0 : -1} onClick={() => onValueChange?.(d)} onKeyDown={(e) => key(e, d)}
                className={cn("flex h-11 flex-col items-center justify-center gap-0.5 rounded-md text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", !inMonth(d) && "text-muted-foreground/50", d === today && !sel && "font-semibold text-primary", sel && "bg-primary text-primary-foreground hover:bg-primary")}>
                <span>{Number(d.slice(8))}</span>
                <span aria-hidden className="flex h-1.5 items-center gap-0.5">
                  {list.slice(0, maxDots).map((e) => <span key={e.id} className="size-1.5 rounded-full" style={{ background: sel ? "currentColor" : tone(e.tone ?? "primary") }} />)}
                  {list.length > maxDots ? <span className="text-[9px] leading-none">+</span> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);
MonthEventGrid.displayName = "MonthEventGrid";
export { MonthEventGrid };
