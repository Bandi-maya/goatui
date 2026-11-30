"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AudioLevelCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  track?: string;
  /** Peak level in dBFS, negative. */
  peakDb?: number;
  /** Integrated loudness in LUFS, negative. */
  lufs?: number;
}

/** Audio level check row: peak and loudness for a track, flagged hot, low or fine. */
export const AudioLevelCheckRow = React.forwardRef<HTMLDivElement, AudioLevelCheckRowProps>(function AudioLevelCheckRow(
  { className, track = "Host mic", peakDb = -6.2, lufs = -17.8, ...props }, ref
) {
  const state = peakDb > -1 ? "hot" : lufs < -22 ? "low" : "ok";
  const tone = state === "hot" ? "bg-destructive text-destructive" : state === "low" ? "bg-warning text-warning" : "bg-success text-success";
  const label = state === "hot" ? "Clipping risk" : state === "low" ? "Too quiet" : "Good level";
  const pct = Math.max(0, Math.min(100, ((peakDb + 40) / 40) * 100));
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-medium text-foreground">{track}</p>
        <p className={cn("shrink-0 text-xs font-medium", tone.split(" ")[1])}>{label}</p>
      </div>
      <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted" role="meter" aria-valuenow={peakDb} aria-valuemin={-40} aria-valuemax={0} aria-label={`${track} peak ${peakDb} dB`}>
        <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", tone.split(" ")[0])} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs tabular-nums text-muted-foreground">Peak {peakDb} dB · {lufs} LUFS</p>
    </div>
  );
});
