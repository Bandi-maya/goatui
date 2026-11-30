"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface WeekStripNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Selected day (controlled). */
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date) => void;
  /** 0 = Sunday, 1 = Monday. */
  weekStartsOn?: 0 | 1;
  /** Days that show a dot, as "YYYY-MM-DD" strings. */
  marked?: readonly string[];
  locale?: string;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** One-week day strip with previous and next week chevrons, a today shortcut and optional marker dots. */
const WeekStripNav = React.forwardRef<HTMLElement, WeekStripNavProps>(
  ({ value, defaultValue, onValueChange, weekStartsOn = 1, marked = [], locale = "en-US", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(() => startOfDay(defaultValue ?? new Date()));
    const sel = startOfDay(value ?? inner);
    const offset = (sel.getDay() - weekStartsOn + 7) % 7;
    const start = addDays(sel, -offset);
    const days = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    const today = startOfDay(new Date());
    const fmtDay = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const fmtMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    const isSame = (a: Date, b: Date) => dayKey(a) === dayKey(b);

    const pick = (d: Date) => {
      if (value === undefined) setInner(d);
      onValueChange?.(d);
    };
    const onKey = (e: React.KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      pick(addDays(sel, d));
    };
    const arrow = "inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

    return (
      <nav ref={ref} aria-label="Week" className={cn("w-full max-w-md", className)} {...props}>
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="truncate text-sm font-semibold text-foreground" aria-live="polite">{fmtMonth.format(sel)}</h2>
          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Previous week" onClick={() => pick(addDays(sel, -7))} className={arrow}>
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => pick(today)} className="h-9 rounded-md border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Today
            </button>
            <button type="button" aria-label="Next week" onClick={() => pick(addDays(sel, 7))} className={arrow}>
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div role="group" aria-label="Days" onKeyDown={onKey} className="grid grid-cols-7 gap-1">
          {days.map((d) => {
            const on = isSame(d, sel);
            const mark = marked.includes(dayKey(d));
            return (
              <button
                key={dayKey(d)}
                type="button"
                aria-pressed={on}
                aria-current={isSame(d, today) ? "date" : undefined}
                aria-label={new Intl.DateTimeFormat(locale, { weekday: "long", month: "long", day: "numeric" }).format(d)}
                onClick={() => pick(d)}
                className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md border text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground", !on && isSame(d, today) && "border-foreground text-foreground")}
              >
                <span className="text-[11px] uppercase">{fmtDay.format(d)}</span>
                <span className="text-base font-semibold tabular-nums">{d.getDate()}</span>
                <span aria-hidden className={cn("h-1 w-1 rounded-full", mark ? (on ? "bg-primary-foreground" : "bg-primary") : "bg-transparent")} />
              </button>
            );
          })}
        </div>
      </nav>
    );
  }
);
WeekStripNav.displayName = "WeekStripNav";

export { WeekStripNav };
