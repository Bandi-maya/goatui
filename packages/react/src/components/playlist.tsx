"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, formatTime, useControllable } from "../lib/media-utils";

export interface PlaylistTrack {
  id: string;
  title: string;
  artist?: string;
  duration: number;
}

export interface PlaylistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title: string;
  tracks: readonly PlaylistTrack[];
  currentId?: string;
  onSelect?: (id: string) => void;
  /** Called with the new order after a move up or down. */
  onReorder?: (ids: string[]) => void;
  shuffle?: boolean;
  defaultShuffle?: boolean;
  onShuffleChange?: (shuffle: boolean) => void;
}

/** A playlist with a current track, reorder buttons and a shuffle toggle. */
const Playlist = React.forwardRef<HTMLDivElement, PlaylistProps>(({ title, tracks, currentId, onSelect, onReorder, shuffle, defaultShuffle = false, onShuffleChange, className, ...props }, ref) => {
  const [shuf, setShuf] = useControllable(shuffle, defaultShuffle, onShuffleChange);
  const move = (i: number, d: number) => {
    const ids = tracks.map((t) => t.id);
    const j = i + d;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    onReorder?.(ids);
  };
  const total = tracks.reduce((a, t) => a + t.duration, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-[400px] rounded-2xl border border-border bg-card p-2 text-card-foreground shadow-md", className)} {...props}>
      <div className="flex items-center justify-between gap-2 px-2">
        <div>
          <strong className="block text-sm">{title}</strong>
          <span className="text-xs text-muted-foreground">{tracks.length} tracks · {formatTime(total)}</span>
        </div>
        <IconButton icon="shuffle" label="Shuffle" aria-pressed={shuf} className={shuf ? "bg-primary text-primary-foreground hover:bg-primary" : undefined} onClick={() => setShuf(!shuf)} />
      </div>
      <ol className="mt-1">
        {tracks.map((t, i) => (
          <li key={t.id} aria-current={t.id === currentId ? "true" : undefined} className={cn("flex items-center rounded-lg", t.id === currentId && "bg-muted")}>
            <button type="button" onClick={() => onSelect?.(t.id)} className="flex min-h-11 flex-1 items-center gap-3 rounded-lg px-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="w-5 text-center text-xs tabular-nums text-muted-foreground">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-sm">{t.title}</strong>
                {t.artist ? <span className="block truncate text-xs text-muted-foreground">{t.artist}</span> : null}
              </span>
              <span className="text-xs tabular-nums text-muted-foreground">{formatTime(t.duration)}</span>
            </button>
            {onReorder ? (
              <>
                <IconButton icon="up" label={`Move ${t.title} up`} disabled={i === 0} onClick={() => move(i, -1)} />
                <IconButton icon="down" label={`Move ${t.title} down`} disabled={i === tracks.length - 1} onClick={() => move(i, 1)} />
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
});
Playlist.displayName = "Playlist";

export { Playlist };
