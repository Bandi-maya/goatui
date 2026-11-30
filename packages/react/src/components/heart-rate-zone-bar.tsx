"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HeartRateZoneBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Minutes spent in zones 1 to 5, in order. */
  minutes: readonly [number, number, number, number, number];
  /** Current heart rate. Needs maxHr. Marks the zone you are in. */
  bpm?: number;
  maxHr?: number;
}

const NAMES = ["Warm up", "Fat burn", "Aerobic", "Threshold", "Max"];
const FILL = ["bg-foreground/10", "bg-foreground/25", "bg-foreground/45", "bg-foreground/70", "bg-foreground"];
/** Zone from share of max rate: under 60 percent is zone 1, then 70, 80 and 90. */
export const zoneForBpm = (bpm: number, maxHr: number) => { const s = bpm / maxHr; return s < 0.6 ? 0 : s < 0.7 ? 1 : s < 0.8 ? 2 : s < 0.9 ? 3 : 4; };

/** Time in five heart rate zones as one bar. Segment width is the minutes, each segment carries its zone number, and the legend gives the zone name and minutes, so zones read by label and density, not by colour. */
const HeartRateZoneBar = React.forwardRef<HTMLDivElement, HeartRateZoneBarProps>(({ minutes, bpm, maxHr, className, ...props }, ref) => {
  const total = minutes.reduce((a, b) => a + b, 0), now = bpm && maxHr ? zoneForBpm(bpm, maxHr) : null;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between"><p className="text-sm font-semibold text-foreground">Heart rate zones</p>{now !== null && <p aria-live="polite" className="text-sm text-foreground"><span className="tabular-nums font-semibold">{bpm} bpm</span>, zone {now + 1} {NAMES[now]}</p>}</div>
      <div role="img" aria-label={`${total} minutes. ${minutes.map((m, i) => `Zone ${i + 1} ${NAMES[i]} ${m} minutes`).join(". ")}`} className="mt-2 flex h-9 overflow-hidden rounded-md border border-foreground">
        {minutes.map((m, i) => m > 0 && <span key={i} style={{ flexGrow: m }} className={cn("flex min-w-6 items-center justify-center border-r border-foreground text-xs font-bold last:border-r-0", FILL[i], i >= 3 ? "text-background" : "text-foreground", now === i && "outline outline-2 -outline-offset-4 outline-background")}>Z{i + 1}</span>)}
      </div>
      <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-0.5 sm:grid-cols-2">{minutes.map((m, i) => <li key={i} className="flex items-center gap-2 text-xs text-foreground"><span aria-hidden className={cn("h-3 w-3 shrink-0 rounded-[2px] border border-foreground", FILL[i])} /><span className="flex-1">Z{i + 1} {NAMES[i]}</span><span className="tabular-nums text-muted-foreground">{m} min</span></li>)}</ul>
    </div>
  );
});
HeartRateZoneBar.displayName = "HeartRateZoneBar";

export { HeartRateZoneBar };
