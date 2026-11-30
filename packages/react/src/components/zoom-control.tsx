"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export const ZOOM_STEPS = [10, 25, 50, 75, 100, 150, 200, 400, 800] as const;

export interface ZoomControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Zoom in percent. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (percent: number) => void;
  steps?: readonly number[];
  /** Adds a Fit button that calls this. */
  onFit?: () => void;
}

/** Zoom out, readout (click for 100%) and zoom in. Buttons walk the step list, so 130% goes to 150% in and 100% out. */
const ZoomControl = React.forwardRef<HTMLDivElement, ZoomControlProps>(({ value, defaultValue = 100, onValueChange, steps = ZOOM_STEPS, onFit, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const sorted = [...steps].sort((a, b) => a - b);
  const set = (n: number) => { if (value === undefined) setInner(n); onValueChange?.(n); };
  const next = sorted.find((s) => s > v);
  const prev = [...sorted].reverse().find((s) => s < v);
  const btn = "flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg px-2 text-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="group" aria-label="Zoom" className={cn("inline-flex items-center gap-0.5 rounded-xl border border-border bg-card p-0.5", className)} {...props}>
      <button type="button" aria-label="Zoom out" disabled={prev === undefined} onClick={() => prev !== undefined && set(prev)} className={btn}>−</button>
      <button type="button" aria-label={`Zoom ${v}%, press to reset to 100%`} onClick={() => set(100)} className={cn(btn, "w-14 tabular-nums")}>{v}%</button>
      <button type="button" aria-label="Zoom in" disabled={next === undefined} onClick={() => next !== undefined && set(next)} className={btn}>+</button>
      {onFit && <button type="button" onClick={onFit} className={cn(btn, "text-xs")}>Fit</button>}
    </div>
  );
});
ZoomControl.displayName = "ZoomControl";

export { ZoomControl };
