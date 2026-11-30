"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearAidBattery {
  id: string;
  /** Side or name, for example Left. */
  side: string;
  /** Days of battery left, from the parent. */
  daysLeft: number;
}

export interface HearBatteryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** One entry per aid. */
  aids: HearAidBattery[];
  /** Battery type as written, for example Size 312. */
  batteryType?: string;
  /** Days a fresh battery lasts, the full bar. Defaults to 7. */
  lifeDays?: number;
  /** Days left at or below which the state is a warning. Defaults to 2. */
  warnAtDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hearing aid battery life row. Each aid has a bar against a fresh battery's days and a state in words (About 5 days left, Replace soon, 2 days left, Replace now) with a frame from the plain, warning and destructive tokens, and a line counts the aids running low. Days are supplied by the parent. */
const HearBatteryRow = React.forwardRef<HTMLDivElement, HearBatteryRowProps>(({ aids, batteryType, lifeDays = 7, warnAtDays = 2, className, ...props }, ref) => {
  const low = aids.filter((a) => a.daysLeft <= warnAtDays).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      {batteryType && <p className="mb-1 text-xs text-muted-foreground">Battery {batteryType}</p>}
      <ul className="flex flex-col gap-2">
        {aids.map((a) => {
          const tone = a.daysLeft <= 0 ? "destructive" : a.daysLeft <= warnAtDays ? "warning" : "plain";
          const word = a.daysLeft <= 0 ? "Replace now" : a.daysLeft <= warnAtDays ? `Replace soon, ${plural(a.daysLeft, "day")} left` : `About ${plural(a.daysLeft, "day")} left`;
          const pct = Math.min(100, Math.max(0, (a.daysLeft / Math.max(1, lifeDays)) * 100));
          return (
            <li key={a.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[tone])}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{a.side}</p><p className="text-xs font-semibold text-foreground">{word}</p></div>
              <div aria-hidden className="mt-2 h-2 w-full overflow-hidden rounded-sm border border-border"><div className="h-full bg-foreground transition-all duration-200 ease-out" style={{ width: `${pct}%` }} /></div>
            </li>
          );
        })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{low === 0 ? "No aid running low" : `${low} of ${aids.length} aids running low`}</p>
    </div>
  );
});
HearBatteryRow.displayName = "HearBatteryRow";

export { HearBatteryRow };
