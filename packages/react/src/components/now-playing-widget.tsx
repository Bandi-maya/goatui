"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NowPlayingWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  title: string;
  artist: string;
  /** Position and length in seconds. */
  position: number;
  duration: number;
  playing?: boolean;
  defaultPlaying?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const Ic = ({ d }: { d: string }) => <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor"><path d={d} /></svg>;

/** A home screen music tile. A cover block, title and artist, a thin progress line with elapsed and total time, and previous, play or pause, and next buttons. The play button toggles its own label. */
const NowPlayingWidget = React.forwardRef<HTMLDivElement, NowPlayingWidgetProps>(({ title, artist, position, duration, playing, defaultPlaying = false, onPlayingChange, onPrevious, onNext, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPlaying), on = playing ?? inner;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-3">
        <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border-2 border-foreground"><svg viewBox="0 0 20 20" className="h-6 w-6 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 15V5l8-2v10" /><circle cx="6" cy="15" r="2" /><circle cx="14" cy="13" r="2" /></svg></span>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{title}</p><p className="truncate text-xs text-muted-foreground">{artist}</p><p className="text-xs font-semibold text-foreground">{on ? "Playing" : "Paused"}</p></div>
      </div>
      <div role="progressbar" aria-label="Track progress" aria-valuemin={0} aria-valuemax={duration} aria-valuenow={position} className="mt-2 h-1.5 overflow-hidden rounded-sm border border-foreground"><div className="h-full bg-foreground" style={{ width: `${Math.min(100, (position / Math.max(duration, 1)) * 100)}%` }} /></div>
      <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground"><span>{clock(position)}</span><span>{clock(duration)}</span></div>
      <div className="mt-1 flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous track" onClick={onPrevious} className={cn("flex h-11 w-11 items-center justify-center rounded-md text-foreground", focus)}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4.5L7 10l5.5 5.5" /></svg></button>
        <button type="button" aria-label={on ? "Pause" : "Play"} onClick={() => { setInner(!on); onPlayingChange?.(!on); }} className={cn("flex h-12 w-12 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-background", focus)}>{on ? <Ic d="M5 4h4v12H5zM11 4h4v12h-4z" /> : <Ic d="M6 4l10 6-10 6z" />}</button>
        <button type="button" aria-label="Next track" onClick={onNext} className={cn("flex h-11 w-11 items-center justify-center rounded-md text-foreground", focus)}><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7.5 4.5L13 10l-5.5 5.5" /></svg></button>
      </div>
    </div>
  );
});
NowPlayingWidget.displayName = "NowPlayingWidget";

export { NowPlayingWidget };
