"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BufferTimeStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  /** Minutes. */
  value?: number;
  defaultValue?: number;
  onChange?: (minutes: number) => void;
  step?: number;
  min?: number;
  max?: number;
}

/** Buffer time stepper: minutes of padding around meetings. */
export const BufferTimeStepper = React.forwardRef<HTMLDivElement, BufferTimeStepperProps>(function BufferTimeStepper(
  { className, label = "Buffer between meetings", value, defaultValue = 10, onChange, step = 5, min = 0, max = 60, ...props }, ref
) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const current = isControlled ? value! : internal;
  const set = (v: number) => {
    const next = Math.max(min, Math.min(max, v));
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };
  const btn = cn("flex size-7 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted disabled:opacity-40", FOCUS_RING);
  return (
    <div ref={ref} className={cn("flex w-full max-w-sm items-center justify-between gap-3 rounded-lg border border-border bg-card px-3.5 py-2.5", className)} {...props}>
      <span className="min-w-0 flex-1 truncate text-sm text-foreground">{label}</span>
      <span className="flex shrink-0 items-center gap-1.5">
        <button type="button" aria-label="Decrease buffer" disabled={current <= min} onClick={() => set(current - step)} className={btn}>
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M5 12h14" strokeLinecap="round" />
          </svg>
        </button>
        <span aria-live="polite" className="w-14 text-center text-sm font-medium tabular-nums text-foreground">
          {current} min
        </span>
        <button type="button" aria-label="Increase buffer" disabled={current >= max} onClick={() => set(current + step)} className={btn}>
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </button>
      </span>
    </div>
  );
});
