"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassMiniCalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Selected date. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  /** Month shown first. Defaults to the selected date, else today. */
  defaultMonth?: Date;
  /** Marks today. Defaults to the current date. */
  today?: Date;
  /** First day of the week, 0 = Sunday. Default 1 (Monday). */
  weekStartsOn?: 0 | 1;
  locale?: string;
}

const same = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Month grid on a glass lens. Arrow buttons change the month, days are buttons with aria-pressed. */
export function GlassMiniCalendar({ value, defaultValue = null, onValueChange, defaultMonth, today, weekStartsOn = 1, locale = "en-US", className, ...props }: GlassMiniCalendarProps) {
  const [picked, setPicked] = useControllable<Date | null>(value, defaultValue, (d) => d && onValueChange?.(d));
  const now = React.useMemo(() => today ?? new Date(), [today]);
  const [month, setMonth] = React.useState(() => { const b = defaultMonth ?? picked ?? now; return new Date(b.getFullYear(), b.getMonth(), 1); });
  const first = month.getDay();
  const offset = (first - weekStartsOn + 7) % 7;
  const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const title = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month);
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2023, 0, 1 + ((i + weekStartsOn) % 7))).slice(0, 2));
  const step = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const nav = cn("grid min-h-11 min-w-11 place-items-center rounded-full", glassFocus);
  return (
    <GlassSurface radius={22} className={cn("inline-block w-full max-w-xs p-3", className)} {...props}>
      <div className="mb-1 flex items-center justify-between">
        <button type="button" className={nav} aria-label="Previous month" onClick={() => step(-1)}>
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3"><path d="M6.5 1.5 3 5l3.5 3.5" /></svg>
        </button>
        <strong className="text-sm" aria-live="polite">{title}</strong>
        <button type="button" className={nav} aria-label="Next month" onClick={() => step(1)}>
          <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3"><path d="M3.5 1.5 7 5 3.5 8.5" /></svg>
        </button>
      </div>
      <div className="grid grid-cols-7 text-center text-[11px] text-white/60" aria-hidden="true">
        {weekdays.map((d, i) => <span key={i}>{d}</span>)}
      </div>
      <div className="grid grid-cols-7 place-items-center" role="group" aria-label={title}>
        {Array.from({ length: offset }, (_, i) => <span key={"b" + i} />)}
        {Array.from({ length: count }, (_, i) => i + 1).map((d) => {
          const date = new Date(month.getFullYear(), month.getMonth(), d);
          const on = !!picked && same(picked, date);
          const isToday = same(now, date);
          return (
            <button
              key={d}
              type="button"
              aria-pressed={on}
              aria-label={new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date) + (isToday ? " (today)" : "")}
              onClick={() => setPicked(date)}
              className={cn("grid size-11 place-items-center rounded-full text-sm", glassFocus, on ? "bg-white font-semibold text-black" : "hover:bg-white/15", isToday && !on && "ring-1 ring-white/60")}
            >
              {d}
            </button>
          );
        })}
      </div>
    </GlassSurface>
  );
}
