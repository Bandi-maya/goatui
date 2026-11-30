"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface MiniPlayerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  artist?: string;
  coverUrl?: string;
  playing?: boolean;
  /** Collapses to artwork + bars only. */
  collapsed?: boolean;
  onTogglePlay?: () => void;
  onExpand?: () => void;
  onCollapse?: () => void;
}

/** Mini player: compact player bar that collapses to artwork plus a state dot. */
export const MiniPlayer = React.forwardRef<HTMLDivElement, MiniPlayerProps>(function MiniPlayer(
  { className, title, artist, coverUrl, playing = false, collapsed = false, onTogglePlay, onExpand, onCollapse, ...props }, ref
) {
  if (collapsed) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        aria-label={`Expand player${title ? `, ${title}` : ""}`}
        onClick={onExpand}
        className={cn("relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-card transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING, className)}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {coverUrl ? <img alt="" src={coverUrl} className="size-full object-cover" /> : <span aria-hidden="true" className="size-full bg-muted" />}
        <span aria-hidden="true" className={cn("absolute bottom-1 right-1 size-2 rounded-full", playing ? "bg-success" : "bg-muted-foreground")} />
      </button>
    );
  }
  return (
    <div ref={ref} className={cn("flex w-full max-w-xs items-center gap-2.5 rounded-full border border-border bg-card p-1.5 text-card-foreground shadow-sm", className)} {...props}>
      {coverUrl ? <img alt="" src={coverUrl} className="size-8 shrink-0 rounded-full bg-muted object-cover" /> : <div aria-hidden="true" className="size-8 shrink-0 rounded-full bg-muted" />}
      <button type="button" onClick={onCollapse} aria-label="Collapse player" className={cn("min-w-0 flex-1 rounded-md text-left", FOCUS_RING)}>
        <p className="truncate text-xs font-semibold text-foreground">{title}</p>
        {artist && <p className="truncate text-[10px] text-muted-foreground">{artist}</p>}
      </button>
      {onTogglePlay && (
        <button type="button" aria-label={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={onTogglePlay} className={cn("flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-150 ease-out active:scale-95 motion-reduce:transition-none", FOCUS_RING)}>
          {playing ? (
            <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx="0.8" /><rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" /></svg>
          ) : (
            <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3.5 1.8v8.4c0 .7.8 1.2 1.4.8l6-4.2c.5-.4.5-1.2 0-1.6l-6-4.2c-.6-.4-1.4.1-1.4.8Z" /></svg>
          )}
        </button>
      )}
    </div>
  );
});
