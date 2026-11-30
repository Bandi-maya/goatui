"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VoiceNoteBubbleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSeek"> {
  /** Bar heights from 0 to 1. */
  bars: readonly number[];
  /** Length in seconds. */
  duration: number;
  /** Played share from 0 to 1. */
  progress?: number;
  playing?: boolean;
  own?: boolean;
  onPlayToggle?: () => void;
  onSeek?: (progress: number) => void;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A voice message with a play button, a bar waveform you can seek with arrow keys or a press, and the time left. Played bars are solid and the rest are outlined. */
const VoiceNoteBubble = React.forwardRef<HTMLDivElement, VoiceNoteBubbleProps>(({ bars, duration, progress = 0, playing = false, own = false, onPlayToggle, onSeek, className, ...props }, ref) => {
  const p = Math.min(Math.max(progress, 0), 1), at = Math.round(p * bars.length);
  const key = (e: React.KeyboardEvent) => { const d = e.key === "ArrowRight" ? 0.05 : e.key === "ArrowLeft" ? -0.05 : 0; if (d) { e.preventDefault(); onSeek?.(Math.min(Math.max(p + d, 0), 1)); } };
  const press = (e: React.MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); if (r.width) onSeek?.(Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1)); };
  return (
    <div ref={ref} className={cn("flex w-64 max-w-full items-center gap-2 rounded-md px-2 py-2", own ? "bg-primary text-primary-foreground" : "bg-muted text-foreground", className)} {...props}>
      <button type="button" aria-label={playing ? "Pause voice message" : "Play voice message"} onClick={onPlayToggle} className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-current active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        {playing ? <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="currentColor"><rect x="5" y="4" width="3.5" height="12" /><rect x="11.5" y="4" width="3.5" height="12" /></svg> : <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="currentColor"><path d="M6 4l10 6-10 6z" /></svg>}
      </button>
      <div role="slider" tabIndex={0} aria-label="Voice message position" aria-valuemin={0} aria-valuemax={Math.round(duration)} aria-valuenow={Math.round(p * duration)} aria-valuetext={`${fmt(p * duration)} of ${fmt(duration)}`} onKeyDown={key} onClick={press} className={cn("flex h-10 flex-1 cursor-pointer items-center gap-[2px] rounded-md", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        {bars.map((b, i) => <span key={i} aria-hidden className={cn("w-[3px] flex-1 rounded-full border border-current", i < at ? "bg-current" : "bg-transparent opacity-70")} style={{ height: `${Math.max(b, 0.12) * 100}%` }} />)}
      </div>
      <span className="w-9 shrink-0 text-right text-xs tabular-nums">{fmt(playing || p > 0 ? duration * (1 - p) : duration)}</span>
    </div>
  );
});
VoiceNoteBubble.displayName = "VoiceNoteBubble";

export { VoiceNoteBubble };
