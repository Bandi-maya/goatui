"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface RecordingTakeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  take?: number;
  duration?: string;
  /** Waveform bar heights, 0-1. */
  waveform?: number[];
  best?: boolean;
  onPlay?: () => void;
}

/** Recording take row: take number, mini waveform, best-take star, play. */
export const RecordingTakeRow = React.forwardRef<HTMLDivElement, RecordingTakeRowProps>(function RecordingTakeRow(
  { className, take = 3, duration = "2:41", waveform = [0.3, 0.7, 0.5, 0.9, 0.4, 0.8, 0.6, 1, 0.5, 0.7, 0.35, 0.85, 0.6, 0.45, 0.75, 0.55, 0.9, 0.4, 0.65, 0.5], best = false, onPlay, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card px-3 py-2", className)} {...props}>
      <button
        type="button"
        aria-label={`Play take ${take}`}
        onClick={onPlay}
        className={cn("flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground", FOCUS_RING)}
      >
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </button>
      <span className="w-12 shrink-0 text-sm font-medium tabular-nums text-foreground">Take {take}</span>
      <div className="flex h-7 min-w-0 flex-1 items-center gap-[2px]" aria-hidden="true">
        {waveform.map((h, i) => (
          <span key={i} className="w-[3px] shrink-0 rounded-full bg-primary/70" style={{ height: `${Math.max(12, Math.round(h * 100))}%` }} />
        ))}
      </div>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{duration}</span>
      {best && (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-warning/10 px-1.5 py-0.5 text-[10px] font-medium text-warning">
          <svg viewBox="0 0 24 24" className="size-2.5" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>
          Best
        </span>
      )}
    </div>
  );
});
