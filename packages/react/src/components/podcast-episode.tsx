"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface PodcastChapter {
  title: string;
  /** Start time in seconds. */
  at: number;
}

export interface PodcastEpisodeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  show: string;
  title: string;
  guest?: string;
  /** Length in seconds. */
  duration: number;
  chapters?: readonly PodcastChapter[];
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onSeek?: (seconds: number) => void;
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** An episode row with play/pause, a progress bar and chapter jumps. */
const PodcastEpisode = React.forwardRef<HTMLDivElement, PodcastEpisodeProps>(
  ({ show, title, guest, duration, chapters = [], playing, defaultPlaying = false, onPlayingChange, onSeek, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultPlaying);
    const on = playing ?? inner;
    const [pos, setPos] = React.useState(0);
    React.useEffect(() => {
      if (!on) return;
      const id = window.setInterval(() => setPos((p) => (p + 0.5) % duration), 500);
      return () => window.clearInterval(id);
    }, [on, duration]);
    const pct = useSpring((pos / duration) * 100, { stiffness: 200, damping: 28 });
    return (
      <div ref={ref} className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="size-14 shrink-0 rounded-xl bg-primary/15" />
          <div className="min-w-0 flex-1">
            <span className="block truncate text-[11px] text-muted-foreground">{show}</span>
            <strong className="block truncate">{title}</strong>
            {guest ? <span className="block truncate text-xs text-muted-foreground">{guest}</span> : null}
          </div>
          <button
            type="button"
            aria-pressed={on}
            aria-label={on ? "Pause" : "Play"}
            onClick={() => {
              if (playing === undefined) setInner(!on);
              onPlayingChange?.(!on);
            }}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {on ? "II" : "▶"}
          </button>
        </div>
        <div
          role="progressbar"
          aria-label="Episode progress"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={Math.floor(pos)}
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary"
        >
          <i className="block h-full bg-primary" style={{ width: `${pct.toFixed(2)}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground">
          <span>{fmt(pos)}</span>
          <span>-{fmt(duration - pos)}</span>
        </div>
        {chapters.length ? (
          <div className="mt-3 flex flex-col">
            {chapters.map((c) => (
              <button
                type="button"
                key={c.title}
                onClick={() => {
                  setPos(c.at);
                  onSeek?.(c.at);
                }}
                className={cn(
                  "flex min-h-11 items-center justify-between rounded-lg px-2 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  pos >= c.at ? "font-semibold text-foreground" : "text-muted-foreground"
                )}
              >
                <span>{c.title}</span>
                <time className="text-xs tabular-nums">{fmt(c.at)}</time>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
);
PodcastEpisode.displayName = "PodcastEpisode";

export { PodcastEpisode };
