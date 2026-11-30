"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WindDownStep { id: string; label: string; /** Minutes before bedtime. */ minutesBefore: number }

export interface WindDownStepsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bedtime as HH:MM. Step times are worked out from it. */
  bedtime: string;
  steps: readonly WindDownStep[];
  checked?: readonly string[];
  defaultChecked?: readonly string[];
  onCheckedChange?: (ids: string[]) => void;
}

const clock = (t: string, minus: number) => { const [h, m] = t.split(":").map(Number); const x = (((h * 60 + m - minus) % 1440) + 1440) % 1440; return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`; };

/** A bedtime wind-down plan. Steps are placed at clock times counted back from bedtime, earliest first, each with a native checkbox. Done steps are ticked and struck through, and the header says what is left. */
const WindDownSteps = React.forwardRef<HTMLDivElement, WindDownStepsProps>(({ bedtime, steps, checked, defaultChecked = [], onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>([...defaultChecked]), done = checked ? [...checked] : inner;
  const sorted = [...steps].sort((a, b) => b.minutesBefore - a.minutesBefore), left = sorted.filter((s) => !done.includes(s.id)).length;
  const toggle = (id: string) => { const n = done.includes(id) ? done.filter((x) => x !== id) : [...done, id]; setInner(n); onCheckedChange?.(n); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p aria-live="polite" className="text-sm font-semibold text-foreground">Bedtime {bedtime}<span className="ml-2 text-xs font-normal text-muted-foreground">{left === 0 ? "Ready for bed" : `${left} of ${sorted.length} steps left`}</span></p>
      <ul className="mt-2 flex flex-col gap-1">
        {sorted.map((s) => {
          const on = done.includes(s.id);
          return (
            <li key={s.id}><label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-border px-2 hover:bg-muted">
              <input type="checkbox" checked={on} onChange={() => toggle(s.id)} className="peer sr-only" />
              <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-background peer-checked:bg-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{on && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              <span className="w-12 shrink-0 text-xs font-semibold tabular-nums text-foreground">{clock(bedtime, s.minutesBefore)}</span>
              <span className={cn("flex-1 text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{s.label}</span>
            </label></li>
          );
        })}
      </ul>
    </div>
  );
});
WindDownSteps.displayName = "WindDownSteps";

export { WindDownSteps };
