"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, SeekBar, formatTime, usePlayback } from "../lib/media-utils";

export interface AudioPlayerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  title: string;
  artist?: string;
  /** Total length in seconds. */
  duration: number;
  art?: React.ReactNode;
  time?: number;
  defaultTime?: number;
  onTimeChange?: (time: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  /** Set to false when the host drives `time` itself. */
  autoAdvance?: boolean;
}

/** A compact audio player card with transport controls and a seek bar. */
const AudioPlayer = React.forwardRef<HTMLDivElement, AudioPlayerProps>(
  ({ title, artist, duration, art, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, onPrevious, onNext, autoAdvance, className, ...props }, ref) => {
    const p = usePlayback({ duration, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, autoAdvance });
    return (
      <div ref={ref} role="group" aria-label={`Audio player: ${title}`} className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-secondary text-lg">{art ?? "♪"}</div>
          <div className="min-w-0">
            <strong className="block truncate text-sm">{title}</strong>
            {artist ? <span className="block truncate text-xs text-muted-foreground">{artist}</span> : null}
          </div>
        </div>
        <SeekBar label="Seek" value={p.time} max={duration} onChange={p.seek} className="mt-2" />
        <div className="flex justify-between text-[11px] tabular-nums text-muted-foreground">
          <span>{formatTime(p.time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        <div className="mt-1 flex items-center justify-center gap-2">
          <IconButton icon="prev" label="Previous track" onClick={onPrevious} disabled={!onPrevious} />
          <IconButton icon={p.playing ? "pause" : "play"} label={p.playing ? "Pause" : "Play"} tone="solid" className="size-14" onClick={p.toggle} />
          <IconButton icon="next" label="Next track" onClick={onNext} disabled={!onNext} />
        </div>
      </div>
    );
  }
);
AudioPlayer.displayName = "AudioPlayer";

export { AudioPlayer };
