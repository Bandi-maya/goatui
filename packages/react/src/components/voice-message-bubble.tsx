"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlayIcon, PauseIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface VoiceMessageBubbleProps extends Omit<LoaderBaseProps, "children" | "onSeek"> {
  /** Bar heights from 0 to 1. */
  waveform: number[];
  /** Total seconds. */
  duration: number;
  /** Elapsed seconds. */
  position: number;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
  /** Called with a new position in seconds when a bar is pressed. */
  onSeek?: (seconds: number) => void;
  /** Own messages use the primary color. */
  own?: boolean;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Voice note with play button, waveform progress and time. Playback is controlled: drive position from your audio element. */
export const VoiceMessageBubble = React.forwardRef<HTMLDivElement, VoiceMessageBubbleProps>(
  ({ waveform, duration, position, playing, onPlayingChange, onSeek, own, className, label = "Voice message", ...props }, ref) => {
    const done = duration > 0 ? position / duration : 0;
    return (
      <div ref={ref} role="group" aria-label={label} className={cn("box-border flex w-full max-w-xs items-center gap-3 rounded-2xl px-3 py-2", own ? "bg-primary text-primary-foreground" : "bg-muted text-foreground", className)} {...props}>
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => onPlayingChange(!playing)} className={cn("grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border-0 p-0 transition-transform active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", own ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground")}>
          {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
        </button>
        <div className="flex h-8 min-w-0 flex-1 items-center gap-[2px]" role="slider" aria-label="Seek" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.round(position)} aria-valuetext={`${fmt(position)} of ${fmt(duration)}`} tabIndex={0}
          onKeyDown={(e) => { if (!onSeek) return; if (e.key === "ArrowRight") onSeek(Math.min(duration, position + 2)); if (e.key === "ArrowLeft") onSeek(Math.max(0, position - 2)); }}>
          {waveform.map((h, i) => (
            <button key={i} type="button" tabIndex={-1} aria-hidden="true" onClick={() => onSeek?.(((i + 0.5) / waveform.length) * duration)} className={cn("w-[3px] min-w-0 flex-1 appearance-none rounded-full border-0 p-0 transition-colors", (i + 0.5) / waveform.length <= done ? (own ? "bg-primary-foreground" : "bg-primary") : own ? "bg-primary-foreground/40" : "bg-foreground/25")} style={{ height: `${Math.max(12, h * 100)}%` }} />
          ))}
        </div>
        <span className="shrink-0 text-[11px] tabular-nums opacity-80">{fmt(playing || position > 0 ? position : duration)}</span>
      </div>
    );
  },
);
VoiceMessageBubble.displayName = "VoiceMessageBubble";
