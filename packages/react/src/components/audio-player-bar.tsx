"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";
import { PlayGlyph, PauseGlyph, PrevGlyph, NextGlyph } from "./transport-icons";

export interface AudioPlayerBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  artist: string;
  playing: boolean;
  /** Current time in seconds. */
  position: number;
  /** Length in seconds. */
  duration: number;
  onPlayingChange?: (playing: boolean) => void;
  onSeek?: (seconds: number) => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

/** Bottom player bar: title, transport buttons and a seek slider with times. Fully driven by props, it never plays audio itself. */
const AudioPlayerBar = React.forwardRef<HTMLDivElement, AudioPlayerBarProps>(({ title, artist, playing, position, duration, onPlayingChange, onSeek, onPrevious, onNext, className, ...props }, ref) => {
  const btn = "flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-transform active:scale-[0.96] hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} role="region" aria-label="Audio player" className={cn("flex flex-col gap-2 rounded-md border border-border bg-card p-3 sm:flex-row sm:items-center sm:gap-4", className)} {...props}>
      <div className="min-w-0 sm:w-48"><p className="truncate text-sm font-medium text-foreground">{title}</p><p className="truncate text-xs text-muted-foreground">{artist}</p></div>
      <div className="flex items-center justify-center gap-1">
        <button type="button" aria-label="Previous track" onClick={onPrevious} className={btn}><PrevGlyph /></button>
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => onPlayingChange?.(!playing)} className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{playing ? <PauseGlyph /> : <PlayGlyph />}</button>
        <button type="button" aria-label="Next track" onClick={onNext} className={btn}><NextGlyph /></button>
      </div>
      <div className="flex flex-1 items-center gap-2 text-xs tabular-nums text-muted-foreground">
        <span>{formatTime(position)}</span>
        <input type="range" aria-label="Seek" min={0} max={duration} step={1} value={Math.min(position, duration)} aria-valuetext={`${formatTime(position)} of ${formatTime(duration)}`} onChange={(e) => onSeek?.(Number(e.target.value))} className="h-6 flex-1 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
});
AudioPlayerBar.displayName = "AudioPlayerBar";

export { AudioPlayerBar };
