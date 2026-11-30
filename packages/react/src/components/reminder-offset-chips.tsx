"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReminderOffset {
  /** Minutes before. */
  minutes: number;
  label: string;
}

export interface ReminderOffsetChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  offsets?: ReminderOffset[];
  /** Selected minutes. */
  value?: number[];
  defaultValue?: number[];
  onChange?: (minutes: number[]) => void;
}

const DEMO: ReminderOffset[] = [
  { minutes: 5, label: "5m" },
  { minutes: 15, label: "15m" },
  { minutes: 30, label: "30m" },
  { minutes: 60, label: "1h" },
  { minutes: 1440, label: "1d" },
];

/** Reminder offset chips: multi-select minutes before the meeting. */
export const ReminderOffsetChips = React.forwardRef<HTMLDivElement, ReminderOffsetChipsProps>(function ReminderOffsetChips(
  { className, offsets = DEMO, value, defaultValue = [15], onChange, ...props }, ref
) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<number[]>(defaultValue);
  const current = isControlled ? value! : internal;
  const toggle = (m: number) => {
    const next = current.includes(m) ? current.filter((x) => x !== m) : [...current, m].sort((a, b) => a - b);
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };
  return (
    <div ref={ref} role="group" aria-label="Reminder offsets" className={cn("flex w-full flex-wrap gap-1.5", className)} {...props}>
      {offsets.map((o) => {
        const active = current.includes(o.minutes);
        return (
          <button
            key={o.minutes}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(o.minutes)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium tabular-nums transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            {o.label} before
          </button>
        );
      })}
    </div>
  );
});
