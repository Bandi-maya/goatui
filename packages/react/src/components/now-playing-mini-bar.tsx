"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NowPlayingMiniBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  track: string;
  artist: string;
  playing: boolean;
  /** Position in seconds. */
  position: number;
  /** Length in seconds. */
  duration: number;
  onPlayPause?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const B = "flex h-10 w-10 items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A mini player bar. The track and artist, previous and next with chevrons, a play or pause button whose label changes, a progress bar and the time as 1:05 of 3:40. The parent keeps the clock. */
const NowPlayingMiniBar = React.forwardRef<HTMLDivElement, NowPlayingMiniBarProps>(({ track, artist, playing, position, duration, onPlayPause, onPrevious, onNext, className, ...props }, ref) => {
  const pct = Math.max(0, Math.min(100, (position / Math.max(1, duration)) * 100));
  return (
    <div ref={ref} role="group" aria-label="Now playing" className={cn("w-full max-w-md rounded-md border-2 border-foreground bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{track}</p><p className="truncate text-xs text-muted-foreground">{artist}</p></div>
        <button type="button" onClick={onPrevious} aria-label="Previous track" className={B}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4.5L7 10l5.5 5.5" /></svg></button>
        <button type="button" onClick={onPlayPause} aria-label={playing ? "Pause" : "Play"} className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">{playing ? <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" /> : <path d="M6 3.5l11 6.5-11 6.5z" />}</svg></button>
        <button type="button" onClick={onNext} aria-label="Next track" className={B}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></button>
      </div>
      <div role="progressbar" aria-label="Track progress" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={Math.min(position, duration)} aria-valuetext={`${mmss(position)} of ${mmss(duration)}`} className="mt-2 h-1.5 rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{mmss(position)}</span><span>{mmss(duration)}</span></p>
    </div>
  );
});
NowPlayingMiniBar.displayName = "NowPlayingMiniBar";

export { NowPlayingMiniBar };
