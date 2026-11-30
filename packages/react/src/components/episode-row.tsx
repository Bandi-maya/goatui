"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface EpisodeRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** 1-based episode number. */
  number: number;
  title: string;
  /** e.g. "42 min". */
  runtime: string;
  synopsis?: string;
  watched?: boolean;
  onPlay?: () => void;
}

/** Episode list row: number, title, runtime, synopsis and a watched tick. */
const EpisodeRow = React.forwardRef<HTMLElement, EpisodeRowProps>(
  ({ className, "aria-label": ariaLabel, number, title, runtime, synopsis, watched = false, onPlay, ...props }, ref) => {
    const body = (
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <span aria-hidden className="w-6 shrink-0 text-center text-base tabular-nums text-muted-foreground">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <p className={cn("min-w-0 flex-1 truncate text-sm font-medium", watched ? "text-muted-foreground" : "text-foreground")}>{title}</p>
            <p className="shrink-0 text-xs tabular-nums text-muted-foreground">{runtime}</p>
          </div>
          {synopsis && <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{synopsis}</p>}
        </div>
        {watched ? (
          <span aria-label="Watched" className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
            <IconCheck size={13} />
          </span>
        ) : (
          <span aria-hidden className="size-6 shrink-0" />
        )}
      </div>
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", className)} {...props}>
        {onPlay ? (
          <button type="button" onClick={onPlay} className="block w-full text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {body}
          </button>
        ) : (
          body
        )}
      </section>
    );
  }
);
EpisodeRow.displayName = "EpisodeRow";

export { EpisodeRow };
