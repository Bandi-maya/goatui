"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NowPlayingBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  artist?: string;
  coverUrl?: string;
  playing?: boolean;
  /** 0-1. */
  progress?: number;
  /** e.g. "1:24 / 3:45". */
  timeLine?: string;
  onTogglePlay?: () => void;
  onNext?: () => void;
}

/** Now playing bar: track, progress and transport controls pinned to the bottom of a player. */
export const NowPlayingBar = React.forwardRef<HTMLDivElement, NowPlayingBarProps>(function NowPlayingBar(
  { className, title, artist, coverUrl, playing = false, progress = 0, timeLine, onTogglePlay, onNext, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-3">
        {coverUrl ? <img alt="" src={coverUrl} className="size-10 shrink-0 rounded-md bg-muted object-cover" /> : <div aria-hidden="true" className="size-10 shrink-0 rounded-md bg-muted" />}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          {artist && <p className="truncate text-xs text-muted-foreground">{artist}</p>}
        </div>
        {onTogglePlay && (
          <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={onTogglePlay} className={cn("flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
            {playing ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.8" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" /></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3.5 1.8v8.4c0 .7.8 1.2 1.4.8l6-4.2c.5-.4.5-1.2 0-1.6l-6-4.2c-.6-.4-1.4.1-1.4.8Z" /></svg>
            )}
          </button>
        )}
        {onNext && (
          <button type="button" aria-label="Next track" onClick={onNext} className={cn("flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted motion-reduce:transition-none", FOCUS_RING)}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M2 3.2v7.6c0 .6.7 1 1.2.7L9 7.7c.4-.3.4-1 0-1.3L3.2 2.5c-.5-.3-1.2 0-1.2.7Z" /><rect x="10" y="2.5" width="2" height="9" rx="1" /></svg>
          </button>
        )}
      </div>
      <div className="mt-2.5 flex items-center gap-2">
        <div role="progressbar" aria-label={`${title ?? "Track"} progress`} aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <div aria-hidden="true" style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }} className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out motion-reduce:transition-none" />
        </div>
        {timeLine && <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{timeLine}</span>}
      </div>
    </div>
  );
});
