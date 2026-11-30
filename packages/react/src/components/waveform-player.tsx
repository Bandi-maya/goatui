"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, focusRing, formatTime, usePlayback } from "../lib/media-utils";

export interface WaveformPlayerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  title: string;
  duration: number;
  /** Bar heights from 0 to 1. */
  peaks: readonly number[];
  time?: number;
  defaultTime?: number;
  onTimeChange?: (time: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  autoAdvance?: boolean;
}

/** A player whose waveform is the seek bar. Arrow keys seek 5 seconds. */
const WaveformPlayer = React.forwardRef<HTMLDivElement, WaveformPlayerProps>(
  ({ title, duration, peaks, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, autoAdvance, className, ...props }, ref) => {
    const p = usePlayback({ duration, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, autoAdvance });
    const frac = duration ? p.time / duration : 0;
    const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      if (r.width > 0) p.seek(((e.clientX - r.left) / r.width) * duration);
    };
    const onKey = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); p.seek(p.time + 5); }
      if (e.key === "ArrowLeft") { e.preventDefault(); p.seek(p.time - 5); }
      if (e.key === "Home") p.seek(0);
      if (e.key === "End") p.seek(duration);
    };
    return (
      <div ref={ref} className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground shadow-md", className)} {...props}>
        <IconButton icon={p.playing ? "pause" : "play"} label={p.playing ? "Pause" : "Play"} tone="solid" onClick={p.toggle} />
        <div className="min-w-0 flex-1">
          <strong className="block truncate text-xs">{title}</strong>
          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={Math.round(p.time)}
            aria-valuetext={`${formatTime(p.time)} of ${formatTime(duration)}`}
            onPointerDown={onPointer}
            onKeyDown={onKey}
            className={cn("flex h-11 cursor-pointer items-center gap-px rounded", focusRing)}
          >
            {peaks.map((h, i) => (
              <i key={i} className={cn("w-full rounded-full", (i + 0.5) / peaks.length <= frac ? "bg-primary" : "bg-border")} style={{ height: `${Math.max(8, Math.min(1, h) * 100)}%` }} />
            ))}
          </div>
        </div>
        <span className="w-10 text-right text-[11px] tabular-nums text-muted-foreground">{formatTime(p.time)}</span>
      </div>
    );
  }
);
WaveformPlayer.displayName = "WaveformPlayer";

export { WaveformPlayer };
