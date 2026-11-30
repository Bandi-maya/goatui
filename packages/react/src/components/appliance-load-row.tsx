"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ApplianceState = "on" | "standby" | "off";

export interface ApplianceLoadRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  name: string;
  /** Energy today in kWh. */
  kwh: number;
  /** Total home energy today in kWh, for the share bar. */
  totalKwh: number;
  state: ApplianceState;
  /** Draw right now in watts. */
  watts?: number;
}

const WORD: Record<ApplianceState, string> = { on: "On", standby: "Standby", off: "Off" };

/** An appliance in the day's list. Name, kWh today, a bar for its share of the home total with the percent, and the state in words. Standby with a draw shows Draining so waste stands out. */
const ApplianceLoadRow = React.forwardRef<HTMLLIElement, ApplianceLoadRowProps>(({ name, kwh, totalKwh, state, watts, className, ...props }, ref) => {
  const pct = totalKwh > 0 ? Math.round((kwh / totalKwh) * 100) : 0, drain = state === "standby" && (watts ?? 0) > 0;
  return (
    <li ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{name}</p><p className="shrink-0 text-sm tabular-nums text-foreground"><span className="font-semibold">{kwh.toFixed(1)}</span> kWh</p></div>
      <div role="img" aria-label={`${pct} percent of home use`} className="mt-1.5 h-2 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${Math.min(100, pct)}%` }} /></div>
      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-muted-foreground"><span>{pct}% of home use</span><span className={cn(drain && "rounded-md border border-foreground px-1 font-semibold text-foreground")}>{drain ? `Draining ${watts} W` : `${WORD[state]}${state === "on" && watts !== undefined ? `, ${watts} W` : ""}`}</span></div>
    </li>
  );
});
ApplianceLoadRow.displayName = "ApplianceLoadRow";

export { ApplianceLoadRow };
