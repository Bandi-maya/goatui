"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SleepNight { id: string; label: string; hours: number }

export interface SleepDebtMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  nights: readonly SleepNight[];
  /** Hours of sleep needed per night. */
  need?: number;
}

/** Hours owed: the shortfall of every night against the need, never below zero. Extra sleep on one night pays back part of another. */
export const sleepDebt = (nights: readonly SleepNight[], need = 8) => Math.max(0, Math.round(nights.reduce((a, n) => a + (need - n.hours), 0) * 10) / 10);
const level = (d: number) => (d < 1 ? "No debt" : d < 3 ? "Mild debt" : d < 6 ? "Moderate debt" : "High debt");

/** Sleep debt over recent nights. A meter with five steps and the level in words sits on top, and a bar per night shows hours slept against the need with the gap written in minutes. */
const SleepDebtMeter = React.forwardRef<HTMLDivElement, SleepDebtMeterProps>(({ nights, need = 8, className, ...props }, ref) => {
  const debt = sleepDebt(nights, need), steps = Math.min(5, Math.ceil(debt / 2)), top = Math.max(need, ...nights.map((n) => n.hours));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">Sleep debt</p><p aria-live="polite" className="text-sm text-foreground"><span className="text-lg font-semibold tabular-nums">{debt} h</span>, {level(debt)}</p></div>
      <div role="meter" aria-label="Sleep debt" aria-valuemin={0} aria-valuemax={10} aria-valuenow={Math.min(10, debt)} aria-valuetext={`${debt} hours, ${level(debt)}`} className="mt-2 flex gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={cn("h-3 flex-1 rounded-[3px] border-2 border-foreground", i < steps ? "bg-foreground" : "bg-card")} />)}</div>
      <ul className="mt-3 flex flex-col gap-1.5">
        {nights.map((n) => { const gap = Math.round((need - n.hours) * 60); return (
          <li key={n.id} className="grid grid-cols-[2.5rem_1fr_8.5rem] items-center gap-2 text-xs">
            <span className="text-muted-foreground">{n.label}</span>
            <span aria-hidden className="relative h-2.5 rounded-[3px] border border-border"><span style={{ width: `${Math.min(100, (n.hours / top) * 100)}%` }} className="absolute inset-y-0 left-0 rounded-[2px] bg-foreground" /><span style={{ left: `${(need / top) * 100}%` }} className="absolute -inset-y-1 border-l-2 border-dashed border-foreground" /></span>
            <span className="text-right tabular-nums text-foreground">{n.hours} h{gap > 0 ? <span className="font-semibold">, {gap} min short</span> : <span className="text-muted-foreground">, enough</span>}</span>
          </li>); })}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">Needs {need} h a night. Dashed line marks the need.</p>
    </div>
  );
});
SleepDebtMeter.displayName = "SleepDebtMeter";

export { SleepDebtMeter };
