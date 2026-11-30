"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { formatTime } from "../lib/format-time";

export interface QueueTrack { id: string; title: string; artist: string; duration: number }
export interface PlayQueueProps extends React.HTMLAttributes<HTMLDivElement> {
  nowPlaying?: QueueTrack;
  upNext: readonly QueueTrack[];
  onMove?: (id: string, toIndex: number) => void;
  onRemove?: (id: string) => void;
  onClear?: () => void;
}

/** Now playing plus an Up next list. Rows move up and down with buttons, so reordering works without dragging. */
const PlayQueue = React.forwardRef<HTMLDivElement, PlayQueueProps>(({ nowPlaying, upNext, onMove, onRemove, onClear, className, ...props }, ref) => {
  const mini = "flex h-9 w-9 items-center justify-center rounded-md text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30";
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-3", className)} {...props}>
      {nowPlaying && <><h3 className="text-xs uppercase tracking-wide text-muted-foreground">Now playing</h3><p className="mt-1 text-sm font-medium text-foreground">{nowPlaying.title}</p><p className="text-xs text-muted-foreground">{nowPlaying.artist}</p></>}
      <div className="mt-3 flex items-center justify-between"><h3 className="text-xs uppercase tracking-wide text-muted-foreground">Up next · {upNext.length}</h3>{upNext.length > 0 && <button type="button" onClick={onClear} className="rounded-md px-2 py-1 text-xs text-foreground underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear</button>}</div>
      {upNext.length === 0 ? <p className="py-4 text-center text-sm text-muted-foreground">The queue is empty.</p> : <ol className="mt-1">{upNext.map((t, i) => (
        <li key={t.id} className="flex items-center gap-1 border-t border-border first:border-t-0">
          <span className="w-6 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
          <span className="min-w-0 flex-1 py-2"><span className="block truncate text-sm text-foreground">{t.title}</span><span className="block truncate text-xs text-muted-foreground">{t.artist} · {formatTime(t.duration)}</span></span>
          <button type="button" aria-label={`Move ${t.title} up`} disabled={i === 0} onClick={() => onMove?.(t.id, i - 1)} className={mini}>↑</button>
          <button type="button" aria-label={`Move ${t.title} down`} disabled={i === upNext.length - 1} onClick={() => onMove?.(t.id, i + 1)} className={mini}>↓</button>
          <button type="button" aria-label={`Remove ${t.title}`} onClick={() => onRemove?.(t.id)} className={mini}>×</button>
        </li>))}</ol>}
    </div>
  );
});
PlayQueue.displayName = "PlayQueue";

export { PlayQueue };
