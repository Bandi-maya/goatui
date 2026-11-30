"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GearBatteryCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Item name, for example Camera body or Flash 2. */
  item: string;
  /** Charge in percent. */
  percent: number;
  /** Spare batteries packed. */
  spares: number;
}

/** An equipment battery check row. Item, charge as a number with a bar, spares in words, and a state: Charged (success, 80 percent or more), Top up before the shoot (warning) or Charge now (destructive, under 30 percent). A no-spares line is added when none are packed. */
const GearBatteryCheckRow = React.forwardRef<HTMLDivElement, GearBatteryCheckRowProps>(({ item, percent, spares, className, ...props }, ref) => {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const low = p < 30, ok = p >= 80;
  const word = low ? "Charge now" : ok ? "Charged" : "Top up before the shoot";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", low ? "border-destructive" : ok ? "border-success" : "border-warning", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-sm font-bold tabular-nums text-foreground">{p}%</p></div>
      <div role="progressbar" aria-label={`${item} charge`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={p} className="mt-1.5 h-2 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", low ? "bg-destructive" : ok ? "bg-success" : "bg-warning")} style={{ width: `${p}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{word}</p>
      <p className="text-xs text-muted-foreground">{spares > 0 ? `${spares} ${spares === 1 ? "spare" : "spares"} packed` : "No spare battery packed"}</p>
    </div>
  );
});
GearBatteryCheckRow.displayName = "GearBatteryCheckRow";

export { GearBatteryCheckRow };
