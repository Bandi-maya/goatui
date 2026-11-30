"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AlarmWindowValue { time: string; windowMinutes: number }

export interface SmartAlarmWindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: AlarmWindowValue;
  defaultValue?: AlarmWindowValue;
  windows?: readonly number[];
  onValueChange?: (value: AlarmWindowValue) => void;
}

const minus = (t: string, m: number) => { const [h, mm] = t.split(":").map(Number); const x = (((h * 60 + mm - m) % 1440) + 1440) % 1440; return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A smart alarm picker. Choose the latest wake time and how long before it the alarm may go off, then read the result as a sentence with both clock times. */
const SmartAlarmWindow = React.forwardRef<HTMLDivElement, SmartAlarmWindowProps>(({ value, defaultValue = { time: "07:00", windowMinutes: 20 }, windows = [10, 20, 30], onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner, id = React.useId(), name = React.useId();
  const set = (n: AlarmWindowValue) => { setInner(n); onValueChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
      <label htmlFor={id} className="text-sm font-semibold text-foreground">Wake me by</label>
      <input id={id} type="time" value={cur.time} onChange={(e) => e.target.value && set({ ...cur, time: e.target.value })} className={cn("mt-1 h-12 w-full rounded-md border border-border bg-background px-3 text-2xl font-semibold tabular-nums text-foreground", focus)} />
      <fieldset className="mt-3"><legend className="text-xs text-muted-foreground">Window before that</legend>
        <div className="mt-1 flex gap-1.5">{windows.map((w) => <label key={w} className="flex-1"><input type="radio" name={name} className="peer sr-only" checked={cur.windowMinutes === w} onChange={() => set({ ...cur, windowMinutes: w })} aria-label={`${w} minutes`} /><span className="flex min-h-10 cursor-pointer items-center justify-center rounded-md border-2 border-border text-sm font-semibold tabular-nums text-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{w} min</span></label>)}</div>
      </fieldset>
      <p aria-live="polite" className="mt-3 text-sm text-foreground">Rings between <span className="font-semibold tabular-nums">{minus(cur.time, cur.windowMinutes)}</span> and <span className="font-semibold tabular-nums">{cur.time}</span>, in your lightest sleep.</p>
    </div>
  );
});
SmartAlarmWindow.displayName = "SmartAlarmWindow";

export { SmartAlarmWindow };
