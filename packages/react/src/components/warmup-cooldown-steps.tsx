"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MoveStep { id: string; label: string; seconds: number }

export interface WarmupCooldownStepsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "defaultChecked"> {
  warmup: readonly MoveStep[];
  cooldown: readonly MoveStep[];
  /** Ids of finished steps. */
  checked?: readonly string[];
  defaultChecked?: readonly string[];
  onCheckedChange?: (ids: string[]) => void;
}

const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ""}` : `${s} s`);

/** Two timed groups of steps, Warm up and Cool down, each with native checkboxes and a time. Done steps are struck through and ticked, and the header says how many are done and how much time is left. */
const WarmupCooldownSteps = React.forwardRef<HTMLDivElement, WarmupCooldownStepsProps>(({ warmup, cooldown, checked, defaultChecked = [], onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>([...defaultChecked]), done = checked ? [...checked] : inner, name = React.useId();
  const all = [...warmup, ...cooldown], left = all.filter((s) => !done.includes(s.id)).reduce((a, s) => a + s.seconds, 0);
  const toggle = (id: string) => { const n = done.includes(id) ? done.filter((x) => x !== id) : [...done, id]; setInner(n); onCheckedChange?.(n); };
  const group = (title: string, steps: readonly MoveStep[], key: string) => (
    <fieldset key={key} className="mt-3 first:mt-0">
      <legend className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}, {fmt(steps.reduce((a, s) => a + s.seconds, 0))}</legend>
      <ul className="mt-1 flex flex-col gap-1">
        {steps.map((s) => {
          const on = done.includes(s.id);
          return (
            <li key={s.id}><label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-border px-2 hover:bg-muted">
              <input type="checkbox" name={`${name}${key}`} checked={on} onChange={() => toggle(s.id)} className="peer sr-only" />
              <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-background peer-checked:bg-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">{on && <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
              <span className={cn("flex-1 text-sm", on ? "text-muted-foreground line-through" : "text-foreground")}>{s.label}</span>
              <span className="text-xs tabular-nums text-muted-foreground">{fmt(s.seconds)}</span>
            </label></li>
          );
        })}
      </ul>
    </fieldset>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p aria-live="polite" className="mb-2 text-sm font-semibold text-foreground">{all.length - all.filter((s) => !done.includes(s.id)).length} of {all.length} done<span className="ml-2 text-xs font-normal text-muted-foreground">{left === 0 ? "All finished" : `${fmt(left)} left`}</span></p>
      {group("Warm up", warmup, "w")}
      {group("Cool down", cooldown, "c")}
    </div>
  );
});
WarmupCooldownSteps.displayName = "WarmupCooldownSteps";

export { WarmupCooldownSteps };
