"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconFogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Visibility in kilometres, from the station. */
  visibilityKm: number;
  /** Visibility mark in kilometres below which the station counts it as fog. */
  fogBelowKm: number;
  /** True while the fog signal is sounding. */
  signalOn: boolean;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A fog and signal row. The visibility reading, and the state in words (Visibility 8 km, clear, or Visibility 0.6 km, below the 1 km fog mark) with a tick or a cross, and the fog signal in words (Signal sounding, Signal off). The frame turns to the warning token below the mark. Readings and the mark are props from the station, nothing is advised. */
const BeaconFogRow = React.forwardRef<HTMLDivElement, BeaconFogRowProps>(({ visibilityKm, fogBelowKm, signalOn, className, ...props }, ref) => {
  const fog = visibilityKm < fogBelowKm;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[fog ? "warning" : "plain"], className)} {...props}>
      <p role="status" className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{fog ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{fog ? `Visibility ${visibilityKm} km, below the ${fogBelowKm} km fog mark` : `Visibility ${visibilityKm} km, clear`}</p>
      <p className="mt-1 text-xs font-semibold text-foreground">{signalOn ? "Signal sounding" : "Signal off"}</p>
    </div>
  );
});
BeaconFogRow.displayName = "BeaconFogRow";

export { BeaconFogRow };
