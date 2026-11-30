"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlagRolloutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Flag key, such as checkout.new-flow. */
  flagKey: string;
  description?: string;
  enabled?: boolean;
  defaultEnabled?: boolean;
  /** Percent of users, 0 to 100. */
  rollout?: number;
  defaultRollout?: number;
  /** Environment label, such as production. */
  environment?: string;
  onEnabledChange?: (enabled: boolean) => void;
  onRolloutChange?: (percent: number) => void;
}

/** A feature flag row. A switch turns the flag on, and a slider sets the share of users from 0 to 100 in steps of 5. When the flag is off the slider is disabled and the row says Off. */
const FlagRolloutRow = React.forwardRef<HTMLDivElement, FlagRolloutRowProps>(({ flagKey, description, enabled, defaultEnabled = false, rollout, defaultRollout = 0, environment, onEnabledChange, onRolloutChange, className, ...props }, ref) => {
  const [e, setE] = React.useState(defaultEnabled), [r, setR] = React.useState(defaultRollout), on = enabled ?? e, pct = rollout ?? r, id = React.useId();
  return (
    <div ref={ref} className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-border bg-card px-3 py-2", className)} {...props}>
      <div className="min-w-0 flex-1 basis-48">
        <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><code className="truncate">{flagKey}</code>{environment && <span className="rounded-[4px] border border-border px-1 text-[10px] font-medium uppercase text-muted-foreground">{environment}</span>}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        <label htmlFor={`${id}-s`} className="sr-only">Rollout percent for {flagKey}</label>
        <input id={`${id}-s`} type="range" min={0} max={100} step={5} disabled={!on} value={pct} onChange={(ev) => { const n = Number(ev.target.value); setR(n); onRolloutChange?.(n); }} className={cn("h-11 w-32 accent-foreground disabled:opacity-40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} />
        <span className="w-24 text-right text-sm tabular-nums text-foreground">{on ? `${pct}% of users` : "Off"}</span>
        <button type="button" role="switch" aria-checked={on} aria-label={`Enable ${flagKey}`} onClick={() => { setE(!on); onEnabledChange?.(!on); }} className={cn("relative h-7 w-12 shrink-0 rounded-md border-2 border-foreground", on ? "bg-foreground" : "bg-card", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
          <span aria-hidden className={cn("absolute top-0.5 h-4 w-4 rounded-[3px] transition-all duration-200 motion-reduce:transition-none", on ? "left-6 bg-background" : "left-0.5 bg-foreground")} />
        </button>
      </div>
    </div>
  );
});
FlagRolloutRow.displayName = "FlagRolloutRow";

export { FlagRolloutRow };
