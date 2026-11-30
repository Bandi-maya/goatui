"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type EpisodeDownloadPodcastWorker = "none" | "downloading" | "downloaded";
export interface EpisodeRowPropsPodcastWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  /** Show name and date text. */
  meta: string;
  /** Length in minutes. */
  minutes: number;
  /** Minutes already played. */
  playedMinutes?: number;
  download?: EpisodeDownloadPodcastWorker;
  /** Download progress from 0 to 1 while downloading. */
  downloadProgress?: number;
  playing?: boolean;
  onPlay?: () => void;
  onDownload?: () => void;
}

/** A podcast episode row. The play button sits left, then title and meta, a played bar with minutes left, and a download button whose icon and words change with its state. */
const EpisodeRowPodcastWorker = React.forwardRef<HTMLDivElement, EpisodeRowPropsPodcastWorker>(({ title, meta, minutes, playedMinutes = 0, download = "none", downloadProgress = 0, playing = false, onPlay, onDownload, className, ...props }, ref) => {
  const left = Math.max(minutes - playedMinutes, 0), done = left === 0, share = Math.min(playedMinutes / minutes, 1);
  const dl = download === "downloaded" ? "Downloaded" : download === "downloading" ? `Downloading, ${Math.round(downloadProgress * 100)} percent` : "Download";
  return (
    <div ref={ref} className={cn("flex items-center gap-3 rounded-md border border-border bg-card p-2", className)} {...props}>
      <button type="button" aria-label={`${playing ? "Pause" : "Play"} ${title}`} onClick={onPlay} className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-foreground active:scale-[0.94]", playing && "bg-foreground text-background", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        {playing ? <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="currentColor"><rect x="5" y="4" width="3.5" height="12" /><rect x="11.5" y="4" width="3.5" height="12" /></svg> : <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="currentColor"><path d="M6 4l10 6-10 6z" /></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-sm text-foreground", done ? "font-normal" : "font-semibold")}>{title}</p>
        <p className="truncate text-xs text-muted-foreground">{meta}</p>
        <div className="mt-1 flex items-center gap-2">
          <div role="progressbar" aria-label="Played" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(share * 100)} className="h-1.5 flex-1 overflow-hidden rounded-md bg-muted"><div className="h-full bg-foreground" style={{ width: `${share * 100}%` }} /></div>
          <span className="w-20 shrink-0 text-right text-xs tabular-nums text-muted-foreground">{done ? "Played" : playedMinutes > 0 ? `${left} min left` : `${minutes} min`}</span>
        </div>
      </div>
      <button type="button" aria-label={dl} disabled={download !== "none"} onClick={onDownload} className={cn("relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92] disabled:opacity-100", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
        {download === "downloading" && <svg viewBox="0 0 36 36" aria-hidden className="absolute inset-0 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" strokeWidth="2.5" className="stroke-muted" /><circle cx="18" cy="18" r="15" fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="currentColor" strokeDasharray={94.2} strokeDashoffset={94.2 * (1 - downloadProgress)} /></svg>}
        <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{download === "downloaded" ? <><circle cx="10" cy="10" r="7.5" /><path d="M6.5 10.2l2.4 2.4 4.6-5" /></> : <><path d="M10 3v10M6 9.5l4 4 4-4M4 17h12" /></>}</svg>
      </button>
    </div>
  );
});
EpisodeRowPodcastWorker.displayName = "EpisodeRowPodcastWorker";

export { EpisodeRowPodcastWorker };
