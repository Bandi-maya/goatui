"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface TimeInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** 24-hour "HH:MM", or "" when empty. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Minute interval between options. */
  minuteStep?: number;
  /** 12 shows an AM/PM select; the value stays 24-hour. */
  hourCycle?: 12 | 24;
  disabled?: boolean;
  /** Accessible name prefix. */
  label?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Hour, minute and AM/PM selects built on native selects. The value is always "HH:MM". */
const TimeInput = React.forwardRef<HTMLDivElement, TimeInputProps>(
  ({ value, defaultValue = "", onValueChange, minuteStep = 5, hourCycle = 12, disabled, label = "Time", className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const [h24, m] = v ? v.split(":").map(Number) : [NaN, NaN];
    const set = (h: number, mm: number) => setV(`${pad(h)}:${pad(mm)}`);
    const hour12 = Number.isNaN(h24) ? "" : String(h24 % 12 === 0 ? 12 : h24 % 12);
    const pm = !Number.isNaN(h24) && h24 >= 12;
    const sel = "h-11 rounded-xl border border-input bg-background px-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
    const mins = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep);
    return (
      <div ref={ref} role="group" aria-label={label} className={cn("inline-flex items-center gap-1.5", className)} {...props}>
        <select
          aria-label={`${label} hour`}
          disabled={disabled}
          value={hourCycle === 12 ? hour12 : Number.isNaN(h24) ? "" : String(h24)}
          onChange={(e) => {
            const n = Number(e.target.value);
            set(hourCycle === 12 ? (n % 12) + (pm ? 12 : 0) : n, Number.isNaN(m) ? 0 : m);
          }}
          className={sel}
        >
          <option value="" disabled>
            --
          </option>
          {(hourCycle === 12 ? Array.from({ length: 12 }, (_, i) => i + 1) : Array.from({ length: 24 }, (_, i) => i)).map((n) => (
            <option key={n} value={n}>
              {hourCycle === 12 ? n : pad(n)}
            </option>
          ))}
        </select>
        <span aria-hidden>:</span>
        <select aria-label={`${label} minute`} disabled={disabled} value={Number.isNaN(m) ? "" : String(m)} onChange={(e) => set(Number.isNaN(h24) ? 0 : h24, Number(e.target.value))} className={sel}>
          <option value="" disabled>
            --
          </option>
          {mins.map((n) => (
            <option key={n} value={n}>
              {pad(n)}
            </option>
          ))}
        </select>
        {hourCycle === 12 && (
          <select aria-label={`${label} AM or PM`} disabled={disabled} value={pm ? "PM" : "AM"} onChange={(e) => set(((Number.isNaN(h24) ? 0 : h24) % 12) + (e.target.value === "PM" ? 12 : 0), Number.isNaN(m) ? 0 : m)} className={sel}>
            <option>AM</option>
            <option>PM</option>
          </select>
        )}
      </div>
    );
  }
);
TimeInput.displayName = "TimeInput";
export { TimeInput };
