"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MiniPlayerBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  show: string;
  playing?: boolean;
  /** Played share from 0 to 1. */
  progress?: number;
  onPlayToggle?: () => void;
  onSkipBack?: () => void;
  onSkipForward?: () => void;
  /** Press the text area to expand the full player. */
  onExpand?: () => void;
}

/** A compact player docked at the bottom. Title area expands the full player, with skip back 15, play or pause and skip forward 30, and a thin progress line across the top edge. */
const MiniPlayerBar = React.forwardRef<HTMLDivElement, MiniPlayerBarProps>(({ title, show, playing = false, progress = 0, onPlayToggle, onSkipBack, onSkipForward, onExpand, className, ...props }, ref) => {
  const skip = (label: string, n: string, onClick?: () => void, d?: string) => <button type="button" aria-label={label} onClick={onClick} className={cn("relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-foreground active:scale-[0.92]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg><span aria-hidden className="absolute text-[9px] font-semibold tabular-nums">{n}</span></button>;
  return (
    <div ref={ref} role="region" aria-label="Now playing" className={cn("relative w-full max-w-xl overflow-hidden rounded-md border border-border bg-card", className)} {...props}>
      <div role="progressbar" aria-label="Episode progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} className="absolute inset-x-0 top-0 h-1 bg-muted"><div className="h-full bg-foreground" style={{ width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }} /></div>
      <div className="flex items-center gap-1 px-2 pb-1 pt-2">
        <button type="button" onClick={onExpand} aria-label={`Open player: ${title}`} className={cn("flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-md px-1 text-left", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
          <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-foreground bg-muted text-xs font-semibold text-foreground">{show.slice(0, 2).toUpperCase()}</span>
          <span className="min-w-0"><span className="block truncate text-sm font-semibold text-foreground">{title}</span><span className="block truncate text-xs text-muted-foreground">{show}</span></span>
        </button>
        {skip("Skip back 15 seconds", "15", onSkipBack, "M4 12a8 8 0 108-8H8M8 1l-3 3 3 3")}
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={onPlayToggle} className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-foreground text-background active:scale-[0.94]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{playing ? <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="currentColor"><rect x="5" y="4" width="3.5" height="12" /><rect x="11.5" y="4" width="3.5" height="12" /></svg> : <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="currentColor"><path d="M6 4l10 6-10 6z" /></svg>}</button>
        {skip("Skip forward 30 seconds", "30", onSkipForward, "M20 12a8 8 0 11-8-8h4M16 1l3 3-3 3")}
      </div>
    </div>
  );
});
MiniPlayerBar.displayName = "MiniPlayerBar";

export { MiniPlayerBar };
