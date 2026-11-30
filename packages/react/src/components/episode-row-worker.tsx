"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface EpisodeRowPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  /** e.g. "Nov 24". */
  date?: string;
  /** e.g. "42 min". */
  duration?: string;
  played?: boolean;
  /** 0-1 for partially played. */
  progress?: number;
  onPlay?: () => void;
}

/** Episode row: a podcast episode with played state and partial-progress bar. */
export const EpisodeRowWorker = React.forwardRef<HTMLDivElement, EpisodeRowPropsWorker>(function EpisodeRowWorker(
  { className, title, date, duration, played = false, progress, onPlay, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("text-sm", played ? "text-muted-foreground" : "font-semibold text-foreground")}>{title}</p>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
          {date}
          {date && duration && " · "}
          {played ? "Played" : duration}
        </p>
        {!played && progress != null && progress > 0 && (
          <div role="progressbar" aria-label={`${title ?? "Episode"} progress`} aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
            <div aria-hidden="true" style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }} className="h-full rounded-full bg-primary" />
          </div>
        )}
      </div>
      {onPlay && (
        <button type="button" aria-label={played ? `Replay ${title ?? "episode"}` : `Play ${title ?? "episode"}`} onClick={onPlay} className={cn("flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3.5 1.8v8.4c0 .7.8 1.2 1.4.8l6-4.2c.5-.4.5-1.2 0-1.6l-6-4.2c-.6-.4-1.4.1-1.4.8Z" /></svg>
        </button>
      )}
    </div>
  );
});
