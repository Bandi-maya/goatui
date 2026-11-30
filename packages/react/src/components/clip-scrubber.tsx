"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clampNumber, formatTimecode } from "./creative-utils";

export interface ClipMarker { time: number; label: string }

export interface ClipScrubberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Clip length in seconds. */
  duration: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (seconds: number) => void;
  /** Seconds per arrow key. */
  step?: number;
  markers?: readonly ClipMarker[];
}

/** Timeline scrubber for video or audio: a range input with timecodes and labelled markers. Home and End jump to the ends. */
const ClipScrubber = React.forwardRef<HTMLDivElement, ClipScrubberProps>(({ duration, value, defaultValue = 0, onValueChange, step = 0.1, markers = [], className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const t = clampNumber(value ?? inner, 0, Math.max(0, duration));
  const set = (n: number) => { const c = clampNumber(n, 0, duration); if (value === undefined) setInner(c); onValueChange?.(c); };
  const pct = (s: number) => (duration > 0 ? (clampNumber(s, 0, duration) / duration) * 100 : 0);
  return (
    <div ref={ref} className={cn("space-y-1", className)} {...props}>
      <div className="relative h-6">
        <input type="range" aria-label="Playhead" min={0} max={duration} step={step} value={t} aria-valuetext={`${formatTimecode(t, true)} of ${formatTimecode(duration)}`} onChange={(e) => set(Number(e.target.value))} className="absolute inset-0 h-6 w-full cursor-pointer accent-primary" />
        {markers.map((m) => (
          <button key={`${m.time}-${m.label}`} type="button" aria-label={`Jump to ${m.label} at ${formatTimecode(m.time)}`} onClick={() => set(m.time)} style={{ left: `${pct(m.time)}%` }} className="absolute -top-1 size-3 -translate-x-1/2 cursor-pointer rounded-full border-2 border-background bg-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        ))}
      </div>
      <div className="flex justify-between text-xs tabular-nums text-muted-foreground">
        <span>{formatTimecode(t, true)}</span>
        <span>{formatTimecode(duration)}</span>
      </div>
    </div>
  );
});
ClipScrubber.displayName = "ClipScrubber";

export { ClipScrubber };
