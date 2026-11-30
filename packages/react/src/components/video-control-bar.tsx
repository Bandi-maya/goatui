"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatClock } from "./audio-utils";

export interface VideoControlBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  playing?: boolean;
  /** Seconds. */
  currentTime?: number;
  duration?: number;
  onPlayPause?: () => void;
  /** Called with seconds while scrubbing or on keys. */
  onSeek?: (seconds: number) => void;
  muted?: boolean;
  onMutedChange?: (muted: boolean) => void;
  fullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
  /** Slot before the fullscreen button: quality, subtitles, speed menus. */
  trailing?: React.ReactNode;
}

/** Player control bar: play, seek, time, mute, trailing slot and fullscreen. The seek bar is a native range, so keys and touch work. */
const VideoControlBar = React.forwardRef<HTMLDivElement, VideoControlBarProps>(({ playing = false, currentTime = 0, duration = 0, onPlayPause, onSeek, muted = false, onMutedChange, fullscreen = false, onFullscreenChange, trailing, className, ...props }, ref) => {
  const btn = "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const t = Math.min(Math.max(0, currentTime), Math.max(0, duration));
  return (
    <div ref={ref} role="group" aria-label="Video controls" className={cn("flex items-center gap-2 rounded-xl border border-border bg-card/90 px-2 py-1 text-card-foreground", className)} {...props}>
      <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={onPlayPause} className={btn}>{playing ? "❚❚" : "▶"}</button>
      <span className="w-12 shrink-0 text-xs tabular-nums">{formatClock(t)}</span>
      <input type="range" aria-label="Seek" min={0} max={duration || 1} step={1} value={t} disabled={!(duration > 0)} aria-valuetext={`${formatClock(t)} of ${formatClock(duration)}`} onChange={(e) => onSeek?.(Number(e.target.value))} className="h-5 min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-not-allowed" />
      <span className="w-12 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{formatClock(duration)}</span>
      {onMutedChange && <button type="button" aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} onClick={() => onMutedChange(!muted)} className={btn}><span aria-hidden>{muted ? "🔇" : "🔊"}</span></button>}
      {trailing}
      {onFullscreenChange && <button type="button" aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"} aria-pressed={fullscreen} onClick={() => onFullscreenChange(!fullscreen)} className={btn}><span aria-hidden>{fullscreen ? "⤡" : "⤢"}</span></button>}
    </div>
  );
});
VideoControlBar.displayName = "VideoControlBar";

export { VideoControlBar };
