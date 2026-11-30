"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BellIntervalRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Minutes between bells. */
  minutes?: number;
  defaultMinutes?: number;
  /** Choices offered. */
  options?: readonly number[];
  enabled?: boolean;
  defaultEnabled?: boolean;
  onMinutesChange?: (minutes: number) => void;
  onEnabledChange?: (enabled: boolean) => void;
  onPreview?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A setting for a bell that rings during a sit. A switch turns it on, a radio group picks the gap in minutes, and Hear it plays a preview. The switch shows an on and off mark, not only a colour. */
const BellIntervalRow = React.forwardRef<HTMLDivElement, BellIntervalRowProps>(({ minutes, defaultMinutes = 5, options = [1, 5, 10, 15], enabled, defaultEnabled = true, onMinutesChange, onEnabledChange, onPreview, className, ...props }, ref) => {
  const [m, setM] = React.useState(defaultMinutes), [e, setE] = React.useState(defaultEnabled), min = minutes ?? m, on = enabled ?? e, id = React.useId(), name = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1"><p id={id} className="text-sm font-semibold text-foreground">Interval bell</p><p className="text-xs text-muted-foreground">{on ? `Rings every ${min} ${min === 1 ? "minute" : "minutes"}` : "Off, only the end bell rings"}</p></div>
        <button type="button" role="switch" aria-checked={on} aria-labelledby={id} onClick={() => { setE(!on); onEnabledChange?.(!on); }} className={cn("relative h-8 w-14 shrink-0 rounded-md border-2 border-foreground", on ? "bg-foreground" : "bg-card", focus)}>
          <span aria-hidden className={cn("absolute top-0.5 flex h-5 w-6 items-center justify-center rounded-[4px] transition-all duration-200 motion-reduce:transition-none", on ? "left-7 bg-background text-foreground" : "left-0.5 bg-foreground text-background")}><svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">{on ? <path d="M4 10.5l4 4 8-9" /> : <path d="M5 10h10" />}</svg></span>
        </button>
      </div>
      <fieldset disabled={!on} className="mt-3 flex items-center gap-1.5 disabled:opacity-50">
        <legend className="sr-only">Minutes between bells</legend>
        {options.map((o) => (
          <label key={o} className="flex-1"><input type="radio" name={name} className="peer sr-only" checked={min === o} onChange={() => { setM(o); onMinutesChange?.(o); }} aria-label={`${o} minutes`} /><span className="flex min-h-10 cursor-pointer items-center justify-center rounded-md border-2 border-border text-sm font-semibold tabular-nums text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{o}<span className="ml-0.5 text-xs font-normal">m</span></span></label>
        ))}
        {onPreview && <button type="button" onClick={onPreview} className={cn("ml-1 min-h-10 shrink-0 rounded-md px-2 text-sm text-foreground underline underline-offset-2", focus)}>Hear it</button>}
      </fieldset>
    </div>
  );
});
BellIntervalRow.displayName = "BellIntervalRow";

export { BellIntervalRow };
