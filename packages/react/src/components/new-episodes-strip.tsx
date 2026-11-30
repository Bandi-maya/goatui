"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NewEpisode {
  id: string;
  show: string;
  title: string;
  isNew: boolean;
}

const DEFAULT_EPISODES: NewEpisode[] = [
  { id: "e1", show: "Builder's Diary", title: "Ep 142", isNew: true },
  { id: "e2", show: "Cricket Weekly", title: "Ep 88", isNew: true },
  { id: "e3", show: "Tamil Tech Talk", title: "Ep 41", isNew: false },
  { id: "e4", show: "Money Matters", title: "Ep 203", isNew: true },
];

/** Horizontal strip of show circles with NEW badges for fresh episodes. */
export interface NewEpisodesStripProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  episodes?: NewEpisode[];
  onSelect?: (id: string) => void;
}

export const NewEpisodesStrip = React.forwardRef<HTMLDivElement, NewEpisodesStripProps>(
  function NewEpisodesStrip(
    { className, episodes = DEFAULT_EPISODES, onSelect, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="px-1 text-xs font-medium uppercase tracking-[0.06em] text-muted-foreground">
          New episodes
        </p>
        <div className="mt-2 flex gap-3 overflow-x-auto pb-1">
          {episodes.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => onSelect?.(e.id)}
              className="flex w-16 shrink-0 flex-col items-center gap-1"
            >
              <span className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-sm font-semibold text-foreground",
                    e.isNew ? "from-primary/40 to-warning/30 ring-2 ring-primary" : "from-border to-border"
                  )}
                >
                  {e.show.charAt(0)}
                </span>
                {e.isNew && (
                  <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1 py-0.5 text-[8px] font-bold text-primary-foreground">
                    NEW
                  </span>
                )}
              </span>
              <span className="w-full truncate text-center text-[10px] text-muted-foreground">
                {e.show}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }
);

export default NewEpisodesStrip;
