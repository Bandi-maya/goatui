"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp, pad2 } from "../lib/dates";

export interface DurationPreset {
  label: string;
  /** Length in seconds. */
  seconds: number;
}

export interface DurationPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Total length in seconds. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (seconds: number) => void;
  presets?: readonly DurationPreset[];
  /** Largest hour value. */
  maxHours?: number;
  /** Hide the seconds column. */
  hideSeconds?: boolean;
}

const DEFAULT_PRESETS: readonly DurationPreset[] = [
  { label: "15m", seconds: 900 },
  { label: "30m", seconds: 1800 },
  { label: "45m", seconds: 2700 },
  { label: "1h", seconds: 3600 },
  { label: "2h", seconds: 7200 },
];

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const press = "transition-transform duration-100 active:scale-[0.97]";

/** Human text for a length in seconds, e.g. "1 h 30 min". */
export function formatDuration(total: number): string {
  if (total <= 0) return "No duration set";
  const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
  return [h ? `${h} h` : "", m ? `${m} min` : "", s ? `${s} sec` : ""].filter(Boolean).join(" ");
}

function Column({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (v: number) => void }) {
  const scrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture?.(e.pointerId);
    const y0 = e.clientY, v0 = value;
    const move = (ev: PointerEvent) => onChange(clamp(v0 + Math.round((y0 - ev.clientY) / 18), 0, max));
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  const btn = cn("grid h-11 w-11 place-items-center rounded-xl text-lg text-foreground [@media(hover:hover)]:hover:bg-muted disabled:opacity-40", press, ring);
  return (
    <div className="flex flex-col items-center gap-1">
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onChange(clamp(value + 1, 0, max))} className={btn}><span aria-hidden>+</span></button>
      <div
        role="spinbutton"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp") { e.preventDefault(); onChange(clamp(value + 1, 0, max)); }
          if (e.key === "ArrowDown") { e.preventDefault(); onChange(clamp(value - 1, 0, max)); }
        }}
        onPointerDown={scrub}
        className={cn("grid h-14 w-16 cursor-ns-resize touch-none select-none place-items-center rounded-xl bg-muted text-2xl font-semibold tabular-nums text-foreground", ring)}
      >
        {pad2(value)}
      </div>
      <button type="button" aria-label={`Fewer ${label}`} disabled={value <= 0} onClick={() => onChange(clamp(value - 1, 0, max))} className={btn}><span aria-hidden>-</span></button>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

/** A length of time, not a clock time: scrub or step hours, minutes and seconds, or pick a preset. */
const DurationPicker = React.forwardRef<HTMLDivElement, DurationPickerProps>(
  ({ value, defaultValue = 5400, onValueChange, presets = DEFAULT_PRESETS, maxHours = 23, hideSeconds = false, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const total = value ?? inner;
    const max = maxHours * 3600 + 3599;
    const commit = (s: number) => {
      const next = clamp(s, 0, max);
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex justify-center gap-4">
          <Column label="hours" value={h} max={maxHours} onChange={(v) => commit(v * 3600 + m * 60 + s)} />
          <Column label="min" value={m} max={59} onChange={(v) => commit(h * 3600 + v * 60 + s)} />
          {!hideSeconds && <Column label="sec" value={s} max={59} onChange={(v) => commit(h * 3600 + m * 60 + v)} />}
        </div>
        <div role="group" aria-label="Quick durations" className="mt-3 flex flex-wrap justify-center gap-2">
          {presets.map((p) => (
            <button key={p.label} type="button" aria-pressed={total === p.seconds} onClick={() => commit(p.seconds)} className={cn("min-h-11 rounded-full px-4 text-sm font-medium", press, ring, total === p.seconds ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground")}>
              {p.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-foreground" aria-live="polite">{formatDuration(total)}</p>
      </div>
    );
  }
);
DurationPicker.displayName = "DurationPicker";

export { DurationPicker };
