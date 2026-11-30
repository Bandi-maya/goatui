"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BatteryFlow = "charging" | "discharging" | "idle";

export interface HomeBatteryTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Charge, 0 to 100. */
  percent: number;
  /** Capacity in kWh. */
  capacityKwh: number;
  flow: BatteryFlow;
  /** Power in kW for the flow. */
  kw?: number;
  /** Average home draw in kW, for the backup time. */
  homeKw?: number;
}

/** A home battery. A cell drawn as segments with the percent and the kWh stored, the flow in words with an arrow (up for charging, down for discharging, a dash for idle), and a backup time when the home draw is known. */
const HomeBatteryTile = React.forwardRef<HTMLDivElement, HomeBatteryTileProps>(({ percent, capacityKwh, flow, kw, homeKw, className, ...props }, ref) => {
  const p = Math.max(0, Math.min(100, percent)), stored = (capacityKwh * p) / 100, steps = Math.round(p / 10), hours = homeKw && homeKw > 0 ? stored / homeKw : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 bg-card p-3", p <= 15 ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">Battery</p>
        <p className="flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{flow === "charging" ? <path d="M10 16V4M5 9l5-5 5 5" /> : flow === "discharging" ? <path d="M10 4v12M5 11l5 5 5-5" /> : <path d="M5 10h10" />}</svg>{flow === "charging" ? "Charging" : flow === "discharging" ? "Discharging" : "Idle"}{kw !== undefined && flow !== "idle" ? ` ${kw.toFixed(1)} kW` : ""}</p></div>
      <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{p}%<span className="text-sm font-normal text-muted-foreground"> {stored.toFixed(1)} of {capacityKwh} kWh</span></p>
      <div role="img" aria-label={`${p} percent charged`} className="mt-2 flex items-center gap-0.5"><div className="flex flex-1 gap-0.5 rounded-md border-2 border-foreground p-0.5">{Array.from({ length: 10 }, (_, i) => <span key={i} className={cn("h-4 flex-1 rounded-sm", i < steps ? "bg-foreground" : "bg-transparent")} />)}</div><span aria-hidden className="h-3 w-1 rounded-r-sm bg-foreground" /></div>
      {hours !== undefined && <p className="mt-2 text-xs text-muted-foreground">About {hours < 10 ? hours.toFixed(1) : Math.round(hours)} hours of backup at {homeKw!.toFixed(1)} kW.</p>}
      {p <= 15 && <p className="text-xs font-semibold text-foreground">Low charge.</p>}
    </div>
  );
});
HomeBatteryTile.displayName = "HomeBatteryTile";

export { HomeBatteryTile };
