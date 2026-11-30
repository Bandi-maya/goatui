"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface DateRange {
  /** ISO date "YYYY-MM-DD" or "". */
  start: string;
  end: string;
}

export interface DateRangeInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
}

const nights = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

/** Start and end date on native date inputs. The end cannot be before the start, and the span is announced. */
const DateRangeInput = React.forwardRef<HTMLDivElement, DateRangeInputProps>(({ value, defaultValue, onValueChange, min, max, disabled, className, ...props }, ref) => {
  const [v, setV] = useControllable<DateRange>(value, defaultValue ?? { start: "", end: "" }, onValueChange);
  const f = "h-11 rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
  const span = v.start && v.end ? nights(v.start, v.end) : null;
  return (
    <div ref={ref} role="group" aria-label="Date range" className={cn("flex flex-col gap-2", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="date"
          aria-label="Start date"
          min={min}
          max={v.end || max}
          disabled={disabled}
          value={v.start}
          onChange={(e) => setV({ start: e.target.value, end: v.end && e.target.value > v.end ? e.target.value : v.end })}
          className={f}
        />
        <span aria-hidden className="text-muted-foreground">
          to
        </span>
        <input type="date" aria-label="End date" min={v.start || min} max={max} disabled={disabled} value={v.end} onChange={(e) => setV({ ...v, end: e.target.value })} className={f} />
      </div>
      {span !== null && (
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {span === 0 ? "Same day" : `${span} night${span === 1 ? "" : "s"}`}
        </p>
      )}
    </div>
  );
});
DateRangeInput.displayName = "DateRangeInput";
export { DateRangeInput };
