"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WaveformScrubberProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Bar amplitudes 0-1. */
  amplitudes?: number[];
  /** 0-1 playback position. */
  progress?: number;
  /** Called with the new 0-1 position when scrubbed. */
  onSeek?: (progress: number) => void;
}

/** Waveform scrubber: amplitude bars with a played/unplayed split, scrubbable. */
export const WaveformScrubber = React.forwardRef<HTMLDivElement, WaveformScrubberProps>(function WaveformScrubber(
  { className, amplitudes = [], progress = 0, onSeek, ...props }, ref
) {
  const pct = Math.min(Math.max(progress, 0), 1);
  const handle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek(Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1));
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-valuenow={Math.round(pct * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        onClick={handle}
        onKeyDown={(e) => {
          if (!onSeek) return;
          if (e.key === "ArrowRight") onSeek(Math.min(pct + 0.05, 1));
          if (e.key === "ArrowLeft") onSeek(Math.max(pct - 0.05, 0));
        }}
        className={cn("flex h-10 cursor-pointer items-center gap-[2px] rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2")}
      >
        {amplitudes.map((a, i) => (
          <span
            key={i}
            aria-hidden="true"
            style={{ height: `${Math.min(Math.max(a, 0.08), 1) * 100}%` }}
            className={cn("w-[3px] shrink-0 rounded-full transition-colors duration-150 ease-out motion-reduce:transition-none", i / Math.max(1, amplitudes.length) <= pct ? "bg-primary" : "bg-muted-foreground/30")}
          />
        ))}
      </div>
    </div>
  );
});
