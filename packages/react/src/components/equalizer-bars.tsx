"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EqualizerBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Bar levels 0-1; animated when playing. */
  levels?: number[];
  playing?: boolean;
  /** Accessible label, e.g. the track name. */
  label?: string;
}

/** Equalizer bars: animated level bars shown while audio plays. */
export const EqualizerBars = React.forwardRef<HTMLDivElement, EqualizerBarsProps>(function EqualizerBars(
  { className, levels = [0.4, 0.9, 0.6, 1, 0.5], playing = true, label = "Audio playing", ...props }, ref
) {
  return (
    <div ref={ref} role="img" aria-label={playing ? label : `${label} (paused)`} className={cn("flex h-5 items-end gap-[3px]", className)} {...props}>
      {levels.map((v, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ height: `${Math.min(Math.max(v, 0.15), 1) * 100}%` }}
          className={cn(
            "w-[3px] rounded-full bg-primary",
            playing ? "animate-pulse motion-reduce:animate-none" : "opacity-50"
          )}
        />
      ))}
    </div>
  );
});
