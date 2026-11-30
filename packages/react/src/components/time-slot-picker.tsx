"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TimeSlot {
  day: string; // e.g. "Mon 1"
  time: string; // e.g. "10:00"
}

export interface TimeSlotPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  title?: string;
  daysAhead?: number;
  slots?: string[];
  onSelect?: (slot: TimeSlot) => void;
}

const DEFAULT_SLOTS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

const dayLabel = (d: Date) => ({
  id: d.toISOString().slice(0, 10),
  dow: d.toLocaleDateString("en-IN", { weekday: "short" }),
  dom: String(d.getDate()),
  full: d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" }),
});

const TimeSlotPicker = React.forwardRef<HTMLDivElement, TimeSlotPickerProps>(
  ({ className, title = "Pick a slot", daysAhead = 5, slots = DEFAULT_SLOTS, onSelect, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const days = React.useMemo(
      () => Array.from({ length: daysAhead }, (_, i) => dayLabel(new Date(Date.now() + (i + 1) * 864e5))),
      [daysAhead]
    );
    const [day, setDay] = React.useState(days[0].id);
    const [time, setTime] = React.useState<string | null>(null);
    const active = days.find((d) => d.id === day) ?? days[0];

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1" role="radiogroup" aria-label="Choose a day">
          {days.map((d) => (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={day === d.id}
              onClick={() => { setDay(d.id); setTime(null); }}
              className={cn(
                "flex min-h-11 min-w-14 shrink-0 flex-col items-center justify-center rounded-md border px-2 py-1.5 transition-colors",
                day === d.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span className="text-[10px] font-semibold uppercase">{d.dow}</span>
              <span className="text-sm font-bold tabular-nums">{d.dom}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={`Times for ${active.full}`}>
          {slots.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={time === t}
              onClick={() => {
                setTime(t);
                onSelect?.({ day: active.full, time: t });
              }}
              className={cn(
                "relative flex min-h-11 items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors",
                time === t ? "border-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted"
              )}
            >
              {time === t && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "goat-tsp-slot"}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-primary"
                />
              )}
              <span className="relative">{t}</span>
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-[11px] text-muted-foreground" aria-live="polite">
          {time ? `Selected: ${active.full} at ${time}` : `Showing times for ${active.full}`}
        </p>
      </div>
    );
  }
);
TimeSlotPicker.displayName = "TimeSlotPicker";

export { TimeSlotPicker };
