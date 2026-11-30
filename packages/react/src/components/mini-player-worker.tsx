"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, usePlayback } from "../lib/media-utils";

export interface MiniPlayerPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  title: string;
  artist?: string;
  duration: number;
  art?: React.ReactNode;
  time?: number;
  defaultTime?: number;
  onTimeChange?: (time: number) => void;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onClose?: () => void;
  autoAdvance?: boolean;
}

/** A slim now-playing bar with a progress line. Dock it to the bottom of a screen. */
const MiniPlayerWorker = React.forwardRef<HTMLDivElement, MiniPlayerPropsWorker>(
  ({ title, artist, duration, art, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, onClose, autoAdvance, className, ...props }, ref) => {
    const p = usePlayback({ duration, time, defaultTime, onTimeChange, playing, defaultPlaying, onPlayingChange, autoAdvance });
    const pct = duration ? Math.min(100, (p.time / duration) * 100) : 0;
    return (
      <div ref={ref} role="region" aria-label="Now playing" className={cn("relative w-full max-w-[380px] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-lg", className)} {...props}>
        <div className="flex items-center gap-3 px-3 py-2">
          <div aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-secondary">{art ?? "♪"}</div>
          <div className="min-w-0 flex-1">
            <strong className="block truncate text-sm">{title}</strong>
            {artist ? <span className="block truncate text-xs text-muted-foreground">{artist}</span> : null}
          </div>
          <IconButton icon={p.playing ? "pause" : "play"} label={p.playing ? "Pause" : "Play"} onClick={p.toggle} />
          {onClose ? <IconButton icon="close" label="Close player" onClick={onClose} /> : null}
        </div>
        <div role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.round(p.time)} className="h-0.5 w-full bg-border">
          <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
        </div>
      </div>
    );
  }
);
MiniPlayerWorker.displayName = "MiniPlayerWorker";

export { MiniPlayerWorker };
