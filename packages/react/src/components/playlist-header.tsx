"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface PlaylistHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  owner?: string;
  trackCount?: number;
  /** Up to 4 cover images stacked. */
  coverUrls?: string[];
  /** e.g. "3 h 12 min". */
  totalLength?: string;
  onPlay?: () => void;
}

/** Playlist header: stacked covers, name, owner, counts and a play action. */
export const PlaylistHeader = React.forwardRef<HTMLDivElement, PlaylistHeaderProps>(function PlaylistHeader(
  { className, name, owner, trackCount, coverUrls = [], totalLength, onPlay, ...props }, ref
) {
  const covers = coverUrls.slice(0, 4);
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div aria-hidden="true" className={cn("grid shrink-0 overflow-hidden rounded-lg bg-muted", covers.length > 1 ? "grid-cols-2" : "grid-cols-1", "size-20")}>
        {covers.length > 0 ? covers.map((u, i) => <img key={i} alt="" src={u} className="size-full min-h-0 object-cover" />) : <span className="size-full" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-bold text-foreground">{name}</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">
          {owner}
          {trackCount != null && ` · ${trackCount} tracks`}
          {totalLength && ` · ${totalLength}`}
        </p>
        {onPlay && (
          <button type="button" onClick={onPlay} className={cn("mt-2.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
            Play
          </button>
        )}
      </div>
    </div>
  );
});
