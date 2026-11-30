"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";
import { PlayGlyph, PauseGlyph } from "./transport-icons";

export interface EpisodeShowCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  show: string;
  title: string;
  summary: string;
  /** Display date such as "Nov 24". */
  date: string;
  /** Length in seconds. */
  duration: number;
  /** Seconds already heard. */
  heard?: number;
  playing?: boolean;
  onPlayingChange?: (p: boolean) => void;
}

/** Podcast episode with show, date, a two-line summary and a play button that says how much is left. A thin bar marks what you have heard. */
const EpisodeShowCard = React.forwardRef<HTMLDivElement, EpisodeShowCardProps>(({ show, title, summary, date, duration, heard = 0, playing = false, onPlayingChange, className, ...props }, ref) => {
  const left = duration - heard, done = left <= 0;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-xs text-muted-foreground">{show} · {date}</p>
      <h3 className="mt-0.5 text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{summary}</p>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" aria-label={`${playing ? "Pause" : "Play"} ${title}`} onClick={() => onPlayingChange?.(!playing)} className="flex h-10 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{playing ? <PauseGlyph className="h-4 w-4" /> : <PlayGlyph className="h-4 w-4" />}{done ? "Played" : heard > 0 ? "Resume" : "Play"}</button>
        <span className="text-xs tabular-nums text-muted-foreground">{done ? formatTime(duration) : `${Math.ceil(left / 60)} min left`}</span>
        {heard > 0 && <div role="progressbar" aria-label="Heard" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.min(heard, duration)} className="h-1 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full bg-foreground" style={{ width: `${Math.min(heard / duration, 1) * 100}%` }} /></div>}
      </div>
    </div>
  );
});
EpisodeShowCard.displayName = "EpisodeShowCard";

export { EpisodeShowCard };
