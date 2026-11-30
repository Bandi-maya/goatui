"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VideoChapter {
  /** 0-100 position on the timeline. */
  at: number;
  label: string;
}

export interface VideoProgressBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** 0-100 played percentage. */
  progress: number;
  /** 0-100 buffered percentage. */
  buffered?: number;
  chapters?: VideoChapter[];
  /** Display times under the bar. */
  currentTime?: string;
  duration?: string;
  onSeek?: (pct: number) => void;
}

/** Video lesson progress bar: played/buffered fills, chapter ticks, keyboard seek. */
const VideoProgressBar = React.forwardRef<HTMLElement, VideoProgressBarProps>(
  ({ className, "aria-label": ariaLabel, progress, buffered, chapters = [], currentTime, duration, onSeek, ...props }, ref) => {
    const clamp = (n: number) => Math.max(0, Math.min(100, n));
    const p = clamp(progress);
    const seekBy = (delta: number) => onSeek?.(clamp(p + delta));
    const click = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width > 0) onSeek?.(clamp(((e.clientX - rect.left) / rect.width) * 100));
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
          <div
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(p)}
            aria-valuetext={currentTime && duration ? `${currentTime} of ${duration}` : undefined}
            tabIndex={0}
            onClick={click}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                seekBy(5);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                seekBy(-5);
              }
            }}
            className="group relative h-2 cursor-pointer rounded-full bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {buffered !== undefined && (
              <div aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-muted-foreground/25" style={{ width: `${clamp(buffered)}%` }} />
            )}
            <div aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${p}%` }} />
            {chapters.map((c) => (
              <span
                key={`${c.at}-${c.label}`}
                aria-hidden
                title={c.label}
                className="absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background"
                style={{ left: `${clamp(c.at)}%` }}
              />
            ))}
            <span
              aria-hidden
              className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary opacity-0 ring-2 ring-background transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
              style={{ left: `${p}%` }}
            />
          </div>
          {(currentTime || duration || chapters.length > 0) && (
            <div className="mt-2 flex items-baseline justify-between gap-2 text-xs tabular-nums text-muted-foreground">
              <span>{currentTime ?? ""}</span>
              {chapters.length > 0 && (
                <span className="hidden min-w-0 flex-1 truncate text-center sm:block">
                  {chapters.map((c) => c.label).join(" · ")}
                </span>
              )}
              <span>{duration ?? ""}</span>
            </div>
          )}
        </div>
      </section>
    );
  }
);
VideoProgressBar.displayName = "VideoProgressBar";

export { VideoProgressBar };
