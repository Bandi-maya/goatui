"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RolloutPercentStepperTileProps extends Base {
  /** 1 to 100. */
  percent: number;
  /** Step size, default 10. */
  step?: number;
  onPercentChange: (percent: number) => void;
  disabled?: boolean;
}

/** Staged rollout percent with minus and plus. Stays between 1 and 100. */
export const RolloutPercentStepperTile = React.forwardRef<HTMLDivElement, RolloutPercentStepperTileProps>(({ percent, step = 10, onPercentChange, disabled, className, label, ...props }, ref) => {
  const b = "grid h-10 w-10 shrink-0 appearance-none place-items-center rounded-full border border-border bg-card p-0 text-lg font-semibold text-foreground hover:bg-muted disabled:opacity-40 active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const p = Math.min(100, Math.max(1, Math.round(percent)));
  return (
    <div ref={ref} role="group" aria-label={label ?? "Rollout percentage"} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Rollout"}</p>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" disabled={disabled || p <= 1} onClick={() => onPercentChange(Math.max(1, p - step))} aria-label="Lower rollout" className={b}>{"\u2212"}</button>
        <p className="m-0 min-w-0 flex-1 text-center text-2xl font-bold tabular-nums text-foreground" aria-live="polite">{p}%</p>
        <button type="button" disabled={disabled || p >= 100} onClick={() => onPercentChange(Math.min(100, p + step))} aria-label="Raise rollout" className={b}>+</button>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden><div className="h-full rounded-full bg-primary" style={{ width: `${p}%` }} /></div>
    </div>
  );
});
RolloutPercentStepperTile.displayName = "RolloutPercentStepperTile";
