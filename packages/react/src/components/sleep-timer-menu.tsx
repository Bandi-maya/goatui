"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useRovingKeys } from "./creative-utils";

/** Minutes, "end" for end of episode, or null for off. */
export type SleepTimerValue = number | "end" | null;

export interface SleepTimerMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Minute options. "End of episode" and "Off" are always added. */
  minutes?: readonly number[];
  value?: SleepTimerValue;
  defaultValue?: SleepTimerValue;
  onValueChange?: (value: SleepTimerValue) => void;
  /** Seconds left on a running minute timer. Shown under the choices. */
  remainingSeconds?: number;
}

const label = (v: SleepTimerValue) => (v === null ? "Off" : v === "end" ? "End of episode" : `${v} min`);

/** Sleep timer choices as a radio group. Shows time left when a minute timer runs. */
const SleepTimerMenu = React.forwardRef<HTMLDivElement, SleepTimerMenuProps>(({ minutes = [5, 15, 30, 45, 60], value, defaultValue = null, onValueChange, remainingSeconds, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<SleepTimerValue>(defaultValue);
  const v = value === undefined ? inner : value;
  const options: SleepTimerValue[] = [null, ...minutes, "end"];
  const onKeyDown = useRovingKeys({ select: true, vertical: true });
  const left = remainingSeconds !== undefined && typeof v === "number" ? `${Math.floor(remainingSeconds / 60)}:${String(Math.floor(remainingSeconds % 60)).padStart(2, "0")} left` : null;
  return (
    <div ref={ref} className={cn("inline-block rounded-xl border border-border bg-card p-1", className)} {...props}>
      <div role="radiogroup" aria-label="Sleep timer" onKeyDown={onKeyDown} className="flex flex-col">
        {options.map((o) => {
          const on = o === v;
          return (
            <button key={String(o)} type="button" role="radio" aria-checked={on} data-roving tabIndex={on ? 0 : -1} onClick={() => { if (value === undefined) setInner(o); onValueChange?.(o); }}
              className={cn("flex min-h-9 cursor-pointer items-center justify-between gap-6 rounded-lg px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary/10 font-medium" : "hover:bg-muted")}>
              {label(o)}
              {on && <span aria-hidden>✓</span>}
            </button>
          );
        })}
      </div>
      {left && <p role="timer" aria-label="Sleep timer remaining" className="px-3 py-1 text-xs tabular-nums text-muted-foreground">{left}</p>}
    </div>
  );
});
SleepTimerMenu.displayName = "SleepTimerMenu";

export { SleepTimerMenu };
