"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";

export interface TrackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  index: number;
  title: string;
  artist: string;
  duration: number;
  playing?: boolean;
  explicit?: boolean;
  liked?: boolean;
  onPlay?: () => void;
  onLikedChange?: (liked: boolean) => void;
}

/** One song row: number (or a playing mark), title, artist, like toggle and length. The number turns into a play button on hover. */
const TrackRow = React.forwardRef<HTMLDivElement, TrackRowProps>(({ index, title, artist, duration, playing = false, explicit, liked = false, onPlay, onLikedChange, className, ...props }, ref) => (
  <div ref={ref} aria-current={playing ? "true" : undefined} className={cn("group flex min-h-14 items-center gap-3 rounded-md px-2 hover:bg-muted/60", playing && "bg-muted", className)} {...props}>
    <button type="button" aria-label={`${playing ? "Playing" : "Play"} ${title}`} onClick={onPlay} className="flex h-10 w-8 items-center justify-center rounded-md text-sm tabular-nums text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {playing ? <span aria-hidden className="flex h-4 items-end gap-0.5"><i className="block w-0.5 bg-foreground" style={{ height: "60%" }} /><i className="block w-0.5 bg-foreground" style={{ height: "100%" }} /><i className="block w-0.5 bg-foreground" style={{ height: "40%" }} /></span> : <><span className="group-hover:hidden">{index}</span><span aria-hidden className="hidden text-foreground group-hover:inline">▶</span></>}
    </button>
    <div className="min-w-0 flex-1"><p className={cn("truncate text-sm font-medium", "text-foreground")}>{title}</p><p className="truncate text-xs text-muted-foreground">{explicit && <span className="mr-1 rounded-sm border border-border px-1 text-[10px]">E</span>}{artist}</p></div>
    <button type="button" aria-pressed={liked} aria-label={liked ? "Remove from liked" : "Like"} onClick={() => onLikedChange?.(!liked)} className="flex h-10 w-10 items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6"><path d="M10 16.5S3 12.4 3 7.8A3.8 3.8 0 0 1 10 6a3.8 3.8 0 0 1 7 1.8c0 4.6-7 8.7-7 8.7z" /></svg></button>
    <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{formatTime(duration)}</span>
  </div>
));
TrackRow.displayName = "TrackRow";

export { TrackRow };
