"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { PlayGlyph } from "./transport-icons";
import { formatTime } from "../lib/format-time";

export interface PlaylistHeaderPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  owner: string;
  description?: string;
  trackCount: number;
  /** Total length in seconds. */
  totalSeconds: number;
  coverSrc?: string;
  saved?: boolean;
  onPlay?: () => void;
  onShuffle?: () => void;
  onSavedChange?: (saved: boolean) => void;
}

/** Top of a playlist page: cover, title, owner, counts, and Play, Shuffle and Save actions. Stacks on narrow screens. */
const PlaylistHeaderWorker = React.forwardRef<HTMLDivElement, PlaylistHeaderPropsWorker>(({ title, owner, description, trackCount, totalSeconds, coverSrc, saved = false, onPlay, onShuffle, onSavedChange, className, ...props }, ref) => {
  const h = Math.floor(totalSeconds / 3600), m = Math.round((totalSeconds % 3600) / 60);
  return (
    <div ref={ref} className={cn("flex flex-col gap-4 rounded-md border border-border bg-card p-4 sm:flex-row sm:items-end", className)} {...props}>
      <div className="h-36 w-36 shrink-0 overflow-hidden rounded-md border border-border bg-muted">{coverSrc ? <img src={coverSrc} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="flex h-full w-full items-center justify-center text-5xl font-semibold text-muted-foreground">{title[0]}</span>}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Playlist</p>
        <h2 className="truncate text-2xl font-semibold text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        <p className="mt-1 text-xs tabular-nums text-muted-foreground">{owner} · {trackCount} songs · {h ? `${h} hr ` : ""}{m} min</p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={onPlay} className="flex h-10 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><PlayGlyph className="h-4 w-4" />Play</button>
          <button type="button" onClick={onShuffle} className="h-10 rounded-md border border-border px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Shuffle</button>
          <button type="button" aria-pressed={saved} onClick={() => onSavedChange?.(!saved)} className={cn("h-10 rounded-md border px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", saved ? "border-primary bg-muted font-medium text-foreground" : "border-border text-foreground")}>{saved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>
  );
});
PlaylistHeaderWorker.displayName = "PlaylistHeaderWorker";

export { PlaylistHeaderWorker };
