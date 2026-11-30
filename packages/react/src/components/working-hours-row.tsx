"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface WorkingHours {
  enabled: boolean;
  /** "09:00" 24h. */
  start: string;
  /** "17:00" 24h. */
  end: string;
}

export interface WorkingHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  day?: string;
  value?: WorkingHours;
  onChange?: (value: WorkingHours) => void;
  /** Minute step for the generated time options. Default 30. */
  step?: number;
}

function timeOptions(step: number): string[] {
  const out: string[] = [];
  for (let m = 0; m < 24 * 60; m += step) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

/** Working hours editor row for one weekday: toggle plus start/end selects. */
export const WorkingHoursRow = React.forwardRef<HTMLDivElement, WorkingHoursRowProps>(function WorkingHoursRow(
  { className, day = "Monday", value = { enabled: true, start: "09:00", end: "17:00" }, onChange, step = 30, ...props }, ref
) {
  const options = React.useMemo(() => timeOptions(step), [step]);
  const set = (patch: Partial<WorkingHours>) => onChange?.({ ...value, ...patch });
  const selectCls = cn(
    "rounded-md border border-border bg-background px-2 py-1 font-mono text-[12px] tabular-nums text-foreground disabled:opacity-50",
    FOCUS_RING
  );
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 py-1.5", className)} {...props}>
      <button
        type="button"
        role="switch"
        aria-checked={value.enabled}
        aria-label={`${day} working day`}
        onClick={() => set({ enabled: !value.enabled })}
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none",
          value.enabled ? "bg-primary" : "bg-muted",
          FOCUS_RING
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-primary-foreground shadow transition-transform duration-150 ease-out motion-reduce:transition-none",
            value.enabled ? "translate-x-4.5" : "translate-x-0.5"
          )}
        />
      </button>
      <span className={cn("w-24 shrink-0 text-sm font-medium", value.enabled ? "text-foreground" : "text-muted-foreground")}>{day}</span>
      <div className="flex items-center gap-1.5">
        <select aria-label={`${day} start`} disabled={!value.enabled} value={value.start} onChange={(e) => set({ start: e.target.value })} className={selectCls}>
          {options.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <span aria-hidden="true" className="text-muted-foreground">
          &ndash;
        </span>
        <select aria-label={`${day} end`} disabled={!value.enabled} value={value.end} onChange={(e) => set({ end: e.target.value })} className={selectCls}>
          {options.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      {!value.enabled && <span className="text-xs text-muted-foreground">Day off</span>}
    </div>
  );
});
