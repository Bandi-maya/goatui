"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FxCalendar, FxX } from "./forms-extras-shared";

export interface DateRangeValue {
  from: string; // yyyy-mm-dd, "" when unset
  to: string;
}

export interface DateRangeFilterBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (value: DateRangeValue) => void;
  label?: string;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

function presets(): { id: string; label: string; range: () => DateRangeValue }[] {
  return [
    { id: "today", label: "Today", range: () => { const t = iso(new Date()); return { from: t, to: t }; } },
    { id: "7d", label: "Last 7 days", range: () => ({ from: iso(new Date(Date.now() - 6 * 864e5)), to: iso(new Date()) }) },
    { id: "30d", label: "Last 30 days", range: () => ({ from: iso(new Date(Date.now() - 29 * 864e5)), to: iso(new Date()) }) },
  ];
}

const DateRangeFilterBar = React.forwardRef<HTMLDivElement, DateRangeFilterBarProps>(
  ({ className, value, defaultValue = { from: "", to: "" }, onChange, label = "Filter by date range", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [inner, setInner] = React.useState<DateRangeValue>(defaultValue);
    const current = value ?? inner;
    const set = (v: DateRangeValue) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    };
    const activePreset = presets().find((p) => {
      const r = p.range();
      return r.from === current.from && r.to === current.to;
    })?.id;
    const empty = !current.from && !current.to;

    return (
      <div
        ref={ref}
        role="group"
        aria-label={label}
        className={cn(
          "flex w-full max-w-full flex-wrap items-center gap-2 rounded-md border border-border bg-card p-2 shadow-sm",
          className
        )}
        {...props}
      >
        <span className="flex items-center gap-1.5 pl-1 text-muted-foreground">
          <FxCalendar size={14} />
          <span className="text-xs font-semibold text-foreground">Dates</span>
        </span>
        <div className="flex items-center gap-1" role="group" aria-label="Quick ranges">
          {presets().map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={activePreset === p.id}
              onClick={() => set(p.range())}
              className={cn(
                "relative rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors",
                activePreset === p.id ? "text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {activePreset === p.id && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "goat-drf-pill"}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}
              <span className="relative">{p.label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <label className="sr-only" htmlFor="goat-drf-from">From</label>
          <input
            id="goat-drf-from"
            type="date"
            value={current.from}
            max={current.to || undefined}
            onChange={(e) => set({ ...current, from: e.target.value })}
            className="h-8 rounded-md border border-border bg-background px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <span aria-hidden="true">-</span>
          <label className="sr-only" htmlFor="goat-drf-to">To</label>
          <input
            id="goat-drf-to"
            type="date"
            value={current.to}
            min={current.from || undefined}
            onChange={(e) => set({ ...current, to: e.target.value })}
            className="h-8 rounded-md border border-border bg-background px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        {!empty && (
          <button
            type="button"
            onClick={() => set({ from: "", to: "" })}
            aria-label="Clear date range"
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <FxX size={12} />
          </button>
        )}
        <span className="ml-auto hidden text-[11px] text-muted-foreground sm:block" aria-live="polite">
          {empty ? "All dates" : `${current.from || "..."} to ${current.to || "..."}`}
        </span>
      </div>
    );
  }
);
DateRangeFilterBar.displayName = "DateRangeFilterBar";

export { DateRangeFilterBar };
