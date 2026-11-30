"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { WEEKDAYS, clamp, ordinal } from "../lib/dates";

export type RecurrenceMode = "daily" | "weekly" | "monthly";

export interface RecurrenceRule {
  mode: RecurrenceMode;
  /** Repeat every N days, weeks or months. */
  interval: number;
  /** Weekday indexes for weekly rules. 0 is Monday, 6 is Sunday. */
  weekdays: number[];
  /** Day of month for monthly rules, 1 to 31. */
  monthDay: number;
}

export const DEFAULT_RECURRENCE: RecurrenceRule = { mode: "weekly", interval: 1, weekdays: [0, 2], monthDay: 15 };

const WEEK_NAMES = [...WEEKDAYS.slice(1), WEEKDAYS[0]]; // Monday first

/** Plain-English summary of a rule, e.g. "Repeats every 2 weeks on Mon and Wed". */
export function describeRecurrence(rule: RecurrenceRule): string {
  const { mode, interval: n } = rule;
  if (mode === "daily") return n === 1 ? "Repeats every day" : `Repeats every ${n} days`;
  if (mode === "weekly") {
    const names = [...rule.weekdays].sort((a, b) => a - b).map((d) => WEEK_NAMES[d]);
    const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0] ?? "";
    return `Repeats ${n === 1 ? "every week" : `every ${n} weeks`} on ${list}`;
  }
  return `Repeats ${n === 1 ? "every month" : `every ${n} months`} on the ${ordinal(rule.monthDay)}`;
}

export interface RecurrencePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: RecurrenceRule;
  defaultValue?: RecurrenceRule;
  onValueChange?: (rule: RecurrenceRule) => void;
  /** Largest interval the stepper allows. */
  maxInterval?: number;
}

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const press = "transition-transform duration-100 active:scale-[0.97]";

function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-border bg-background">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(clamp(value - 1, min, max))} className={cn("grid h-11 w-11 place-items-center rounded-l-xl text-lg text-foreground disabled:opacity-40", press, ring)}>
        <span aria-hidden>-</span>
      </button>
      <output aria-label={label} className="min-w-10 text-center text-sm font-semibold tabular-nums text-foreground">{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(clamp(value + 1, min, max))} className={cn("grid h-11 w-11 place-items-center rounded-r-xl text-lg text-foreground disabled:opacity-40", press, ring)}>
        <span aria-hidden>+</span>
      </button>
    </div>
  );
}

/** Builds a repeat rule: mode, interval, weekday chips or month day, and a plain-English summary. */
const RecurrencePicker = React.forwardRef<HTMLDivElement, RecurrencePickerProps>(
  ({ value, defaultValue = DEFAULT_RECURRENCE, onValueChange, maxInterval = 12, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<RecurrenceRule>(defaultValue);
    const rule = value ?? inner;
    const set = (patch: Partial<RecurrenceRule>) => {
      const next = { ...rule, ...patch };
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const unit = rule.mode === "daily" ? "day" : rule.mode === "weekly" ? "week" : "month";
    const toggleDay = (i: number) => {
      const has = rule.weekdays.includes(i);
      if (has && rule.weekdays.length === 1) return; // keep at least one day
      set({ weekdays: has ? rule.weekdays.filter((d) => d !== i) : [...rule.weekdays, i].sort((a, b) => a - b) });
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div role="radiogroup" aria-label="Repeat mode" className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1">
          {(["daily", "weekly", "monthly"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={rule.mode === m} onClick={() => set({ mode: m })} className={cn("min-h-11 rounded-lg text-sm font-medium capitalize", press, ring, rule.mode === m ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}>
              {m}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">Every</span>
          <Stepper label="interval" value={rule.interval} min={1} max={maxInterval} onChange={(v) => set({ interval: v })} />
          <span className="text-sm text-muted-foreground">{rule.interval === 1 ? unit : `${unit}s`}</span>
        </div>
        {rule.mode === "weekly" && (
          <div role="group" aria-label="On weekdays" className="mt-4 flex gap-1">
            {WEEK_NAMES.map((d, i) => (
              <button key={d} type="button" aria-pressed={rule.weekdays.includes(i)} aria-label={d} onClick={() => toggleDay(i)} className={cn("grid h-11 min-w-0 flex-1 place-items-center rounded-full text-xs font-semibold", press, ring, rule.weekdays.includes(i) ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground")}>
                {d[0]}
              </button>
            ))}
          </div>
        )}
        {rule.mode === "monthly" && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">On day</span>
            <Stepper label="day of month" value={rule.monthDay} min={1} max={31} onChange={(v) => set({ monthDay: v })} />
          </div>
        )}
        <p className="mt-4 text-sm text-foreground" aria-live="polite">{describeRecurrence(rule)}</p>
      </div>
    );
  }
);
RecurrencePicker.displayName = "RecurrencePicker";

export { RecurrencePicker };
