"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconButton, formatTime } from "../lib/media-utils";

export interface EpisodeItem {
  id: string;
  title: string;
  /** Length in seconds. */
  duration: number;
  date?: string;
  played?: boolean;
}

export interface EpisodeListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children" | "onPlay" | "onPause"> {
  episodes: readonly EpisodeItem[];
  currentId?: string;
  playing?: boolean;
  onPlay?: (id: string) => void;
  onPause?: (id: string) => void;
}

/** A podcast episode list. The current row shows pause while playing. */
const EpisodeList = React.forwardRef<HTMLUListElement, EpisodeListProps>(({ episodes, currentId, playing = false, onPlay, onPause, className, ...props }, ref) => (
  <ul ref={ref} aria-label="Episodes" className={cn("w-full max-w-[420px] divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
    {episodes.map((ep) => {
      const current = ep.id === currentId;
      const active = current && playing;
      return (
        <li key={ep.id} aria-current={current ? "true" : undefined} className={cn("flex items-center gap-2 px-2 py-1", current && "bg-muted")}>
          <IconButton icon={active ? "pause" : "play"} label={`${active ? "Pause" : "Play"} ${ep.title}`} onClick={() => (active ? onPause?.(ep.id) : onPlay?.(ep.id))} />
          <div className="min-w-0 flex-1">
            <strong className={cn("block truncate text-sm", ep.played && !current && "text-muted-foreground")}>{ep.title}</strong>
            <span className="text-xs text-muted-foreground">{[ep.date, formatTime(ep.duration)].filter(Boolean).join(" · ")}{ep.played ? " · Played" : ""}</span>
          </div>
        </li>
      );
    })}
  </ul>
));
EpisodeList.displayName = "EpisodeList";

export { EpisodeList };
