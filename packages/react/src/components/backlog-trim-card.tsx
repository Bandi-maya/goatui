"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Suggestion to trim an overgrown unplayed backlog. */
export interface BacklogTrimCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTrim"> {
  unplayedCount?: number;
  oldestLabel?: string;
  suggestedRemove?: number;
  onTrim?: () => void;
  onKeep?: () => void;
}

export const BacklogTrimCard = React.forwardRef<HTMLDivElement, BacklogTrimCardProps>(
  function BacklogTrimCard(
    {
      className,
      unplayedCount = 84,
      oldestLabel = "from March",
      suggestedRemove = 61,
      onTrim,
      onKeep,
      ...props
    },
    ref
  ) {
    const [done, setDone] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Your queue is piling up</h4>
        {done ? (
          <p role="status" className="mt-2 text-sm text-success tabular-nums">
            Removed {suggestedRemove} old episodes. {unplayedCount - suggestedRemove} remain.
          </p>
        ) : (
          <>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground tabular-nums">{unplayedCount} unplayed episodes</span>,
              oldest {oldestLabel}. Trim everything older than 2 weeks?
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDone(true);
                  onTrim?.();
                }}
                className="flex-1 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground tabular-nums"
              >
                Trim {suggestedRemove} episodes
              </button>
              <button
                type="button"
                onClick={onKeep}
                className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
              >
                Keep all
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default BacklogTrimCard;
